import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import * as t from "@babel/types";

export interface StateVariable {
  name: string;
  kind: "state" | "reducer" | "custom-hook";
  hookName?: string; // 커스텀 훅 이름 (useMyHook 등)
  children?: StateVariable[]; // 커스텀 훅의 경우 하위 state들
}

/**
 * JavaScript/TypeScript 코드에서 useState, useReducer 호출을 찾아 상태 변수 이름을 추출합니다.
 * default export 컴포넌트가 실제로 호출하는 hook만 실행 순서대로 추출합니다.
 *
 * 지원하는 패턴:
 * - const [count, setCount] = useState(0)
 * - const myState = useState('')
 * - 커스텀 훅 내부의 useState/useReducer 호출 (실제로 호출되는 경우만)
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

    // 1. 모든 함수와 그들의 hook을 수집
    const functionsMap = new Map<string, StateVariable[]>();
    const stateVariables: StateVariable[] = [];

    // 2. 모든 함수에서 hook 선언을 수집
    traverse(ast, {
      // 함수 선언 및 화살표 함수 처리
      enter(path) {
        let functionName: string | null = null;
        let functionBody: t.Statement[] | null = null;

        // 함수 선언 (function MyComponent() {})
        if (t.isFunctionDeclaration(path.node) && path.node.id) {
          functionName = path.node.id.name;
          functionBody = path.node.body.body;
        }
        // 변수 선언의 화살표 함수 (const useMyHook = () => {})
        else if (
          t.isVariableDeclarator(path.node) &&
          t.isIdentifier(path.node.id) &&
          t.isArrowFunctionExpression(path.node.init)
        ) {
          functionName = path.node.id.name;
          const body = path.node.init.body;
          if (t.isBlockStatement(body)) {
            functionBody = body.body;
          }
        }

        if (functionName && functionBody) {
          const hooks = extractHooksFromStatements(functionBody, functionName);
          functionsMap.set(functionName, hooks);
        }
      },
    });

    // 3. default export 함수 찾기
    let defaultExportName: string | null = null;
    traverse(ast, {
      ExportDefaultDeclaration(path) {
        if (
          t.isFunctionDeclaration(path.node.declaration) &&
          path.node.declaration.id
        ) {
          defaultExportName = path.node.declaration.id.name;
        } else if (t.isIdentifier(path.node.declaration)) {
          defaultExportName = path.node.declaration.name;
        }
      },
    });

    // 4. default export 함수에서 실제로 호출되는 hook들을 순서대로 수집
    if (defaultExportName) {
      // default export 컴포넌트의 AST를 다시 순회하여 hook 호출 순서 파악
      traverse(ast, {
        enter(path) {
          // default export 함수 찾기
          let isDefaultExportFunction = false;

          if (
            t.isFunctionDeclaration(path.node) &&
            path.node.id?.name === defaultExportName
          ) {
            isDefaultExportFunction = true;
          } else if (
            t.isVariableDeclarator(path.node) &&
            t.isIdentifier(path.node.id) &&
            path.node.id.name === defaultExportName &&
            t.isArrowFunctionExpression(path.node.init)
          ) {
            isDefaultExportFunction = true;
          }

          if (isDefaultExportFunction) {
            // 이 함수 내에서 hook 호출을 순서대로 수집
            path.traverse({
              CallExpression(callPath) {
                if (t.isIdentifier(callPath.node.callee)) {
                  const calleeName = callPath.node.callee.name;

                  // 직접 useState/useReducer 호출
                  if (
                    calleeName === "useState" ||
                    calleeName === "useReducer"
                  ) {
                    // 이 호출에 해당하는 변수 선언 찾기
                    const variableDeclarator = callPath.findParent(
                      (p) =>
                        t.isVariableDeclarator(p.node) &&
                        p.node.init === callPath.node
                    );

                    if (
                      variableDeclarator &&
                      t.isVariableDeclarator(variableDeclarator.node)
                    ) {
                      const hookVariable = extractHookFromDeclarator(
                        variableDeclarator.node,
                        calleeName === "useState" ? "state" : "reducer"
                      );
                      if (hookVariable) {
                        stateVariables.push(hookVariable);
                      }
                    }
                  }
                  // 커스텀 훅 호출
                  else if (
                    calleeName.startsWith("use") &&
                    calleeName !== "useState" &&
                    calleeName !== "useReducer" &&
                    functionsMap.has(calleeName)
                  ) {
                    // 커스텀 훅의 hook들을 트리 구조로 추가
                    const customHooks = functionsMap.get(calleeName)!;
                    const customHookNode: StateVariable = {
                      name: calleeName,
                      kind: "custom-hook",
                      children: customHooks.map((hook) => ({
                        ...hook,
                        hookName: calleeName, // 부모 훅 이름 설정
                      })),
                    };
                    stateVariables.push(customHookNode);
                  }
                }
              },
            });

            // 한 번만 처리하고 종료
            path.stop();
          }
        },
      });
    }

    return stateVariables;
  } catch (error) {
    console.error("코드 파싱 중 오류:", error);
    return [];
  }
}

// 함수 본문에서 hook 선언들을 추출하는 헬퍼 함수
function extractHooksFromStatements(
  statements: t.Statement[],
  functionName: string
): StateVariable[] {
  const hooks: StateVariable[] = [];

  for (const stmt of statements) {
    if (t.isVariableDeclaration(stmt)) {
      for (const declarator of stmt.declarations) {
        if (t.isCallExpression(declarator.init)) {
          const hookType = getHookType(declarator.init);
          if (hookType) {
            const hookVariable = extractHookFromDeclarator(
              declarator,
              hookType,
              functionName
            );
            if (hookVariable) {
              hooks.push(hookVariable);
            }
          }
        }
      }
    }
  }

  return hooks;
}

// hook 타입 확인 헬퍼 함수
function getHookType(
  callExpression: t.CallExpression
): "state" | "reducer" | null {
  if (t.isIdentifier(callExpression.callee)) {
    if (callExpression.callee.name === "useState") {
      return "state";
    } else if (callExpression.callee.name === "useReducer") {
      return "reducer";
    }
  }
  return null;
}

// 변수 선언자에서 hook 정보 추출 헬퍼 함수
function extractHookFromDeclarator(
  declarator: t.VariableDeclarator,
  hookType: "state" | "reducer",
  hookName?: string
): StateVariable | null {
  const id = declarator.id;

  // 커스텀 훅 이름 설정 (default export가 아닌 경우에만)
  const customHookName =
    hookName &&
    hookName.startsWith("use") &&
    hookName !== "useState" &&
    hookName !== "useReducer"
      ? hookName
      : undefined;

  if (t.isArrayPattern(id)) {
    // const [count, setCount] = useState(0) 패턴
    const firstElement = id.elements[0];
    if (firstElement && t.isIdentifier(firstElement)) {
      return {
        name: firstElement.name,
        kind: hookType,
        hookName: customHookName,
      };
    }
  } else if (t.isIdentifier(id)) {
    // const myState = useState('') 패턴
    return {
      name: id.name,
      kind: hookType,
      hookName: customHookName,
    };
  }

  return null;
}
