import { parse } from "@babel/parser";
import traverse, { NodePath } from "@babel/traverse";
import * as t from "@babel/types";

export interface StateVariable {
  name: string;
  kind: "state" | "reducer";
  hookName?: string; // 커스텀 훅 이름 (useMyHook 등)
}

/**
 * JavaScript/TypeScript 코드에서 useState, useReducer 호출을 찾아 상태 변수 이름을 추출합니다.
 *
 * 지원하는 패턴:
 * - const [count, setCount] = useState(0)
 * - const myState = useState('')
 * - 커스텀 훅 내부의 useState/useReducer 호출
 */
export function extractStateVariables(code: string): StateVariable[] {
  try {
    const ast = parse(code, {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
      allowImportExportEverywhere: true,
      allowAwaitOutsideFunction: true,
      allowReturnOutsideFunction: true,
      allowUndeclaredExports: true,
      strictMode: false,
    });

    const stateVariables: StateVariable[] = [];

    traverse(ast, {
      // 최상위 레벨 및 함수 내부의 변수 선언 처리
      VariableDeclarator(path: NodePath<t.VariableDeclarator>) {
        const init = path.node.init;

        if (!init || !t.isCallExpression(init)) return;

        // useState, useReducer 호출인지 확인
        let hookType: "state" | "reducer" | null = null;
        if (t.isIdentifier(init.callee)) {
          if (init.callee.name === "useState") {
            hookType = "state";
          } else if (init.callee.name === "useReducer") {
            hookType = "reducer";
          }
        }

        if (!hookType) return;

        // 현재 함수의 이름을 찾아서 커스텀 훅인지 확인
        let hookName: string | undefined;
        const parent = path.getFunctionParent();
        if (parent && t.isFunctionDeclaration(parent.node) && parent.node.id) {
          const funcName = parent.node.id.name;
          if (
            funcName.startsWith("use") &&
            funcName !== "useState" &&
            funcName !== "useReducer"
          ) {
            hookName = funcName;
          }
        } else if (parent && t.isArrowFunctionExpression(parent.node)) {
          // const useMyHook = () => {} 형태 확인
          const grandParent = parent.parentPath;
          if (
            t.isVariableDeclarator(grandParent?.node) &&
            t.isIdentifier(grandParent.node.id)
          ) {
            const funcName = grandParent.node.id.name;
            if (
              funcName.startsWith("use") &&
              funcName !== "useState" &&
              funcName !== "useReducer"
            ) {
              hookName = funcName;
            }
          }
        }

        // 변수 이름 추출
        const id = path.node.id;
        if (t.isArrayPattern(id)) {
          // const [count, setCount] = useState(0) 패턴
          const firstElement = id.elements[0];
          if (firstElement && t.isIdentifier(firstElement)) {
            stateVariables.push({
              name: firstElement.name,
              kind: hookType,
              hookName,
            });
          }
        } else if (t.isIdentifier(id)) {
          // const myState = useState('') 패턴
          stateVariables.push({
            name: id.name,
            kind: hookType,
            hookName,
          });
        }
      },
    });

    return stateVariables;
  } catch (error) {
    console.error("코드 파싱 중 오류:", error);
    return [];
  }
}
