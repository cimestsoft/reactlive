import { useEffect, useMemo, useState, useRef } from "react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { extractStateVariables, type StateVariable } from "../utils/codeParser";

// ---- React DevTools Hook bridge that is injected via externalResources ----
function makeBridgeDataUrl(
  componentId: string,
  stateVariables: StateVariable[] = []
) {
  const stateVariablesJson = JSON.stringify(stateVariables);
  const bridge = `
(function () {
  const componentId = '${componentId}';
  const stateVariables = ${stateVariablesJson};
  
  // 컴포넌트별 bridge 설치 상태 체크
  if (window.__BRIDGE_INSTALLED_COMPONENTS__ && window.__BRIDGE_INSTALLED_COMPONENTS__[componentId]) {
    return;
  }
  
  window.__BRIDGE_INSTALLED_COMPONENTS__ = window.__BRIDGE_INSTALLED_COMPONENTS__ || {};
  window.__BRIDGE_INSTALLED_COMPONENTS__[componentId] = true;

  const hook = window.__REACT_DEVTOOLS_GLOBAL_HOOK__ || (window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {});

  function safePost(payload) {
    try { parent.postMessage(payload, '*'); } catch (e) {}
  }

  function readHooksLinkedList(memoizedState) {
    const out = [];
    let cur = memoizedState;
    while (cur) {
      out.push(cur);
      cur = cur.next;
    }
    return out;
  }

  function toDisplayableValue(v) {
    try {
      if (v === undefined) return undefined;
      if (v === null) return null;
      if (typeof v === 'function') return '[function]';
      if (typeof v !== 'object') return v;
      // Shallow clone to avoid cycles; JSON stringify best-effort
      return JSON.parse(JSON.stringify(v));
    } catch (e) {
      try { return String(v); } catch (e2) { return '[unserializable]'; }
    }
  }

  function getTypeName(type) {
    return (type && (type.displayName || type.name)) || '';
  }

  function isKnownWrapperType(type) {
    const name = getTypeName(type);
    if (!name) return false;
    if (name === 'StrictMode' || name === 'Fragment' || name === 'Suspense') return true;
    if (name.endsWith('Provider') || name === 'Provider') return true;
    return false;
  }

  function isFunctionLikeComponentType(type) {
    return (
      typeof type === 'function' ||
      (typeof type === 'object' && type !== null && (type.$$typeof || type.render))
    );
  }

  // Determine the parent fiber under which the default-exported component is mounted
  function getDefaultExportParent(rootFiber) {
    const top = rootFiber && rootFiber.child;
    if (!top) return null;
    return isKnownWrapperType(top.type) ? top : rootFiber;
  }

  // Prefer the first function component with hooks that is a direct child of parentFiber
  function findTopLevelHookComponentUnder(parentFiber) {
    if (!parentFiber) return null;
    let node = parentFiber.child;
    while (node) {
      const type = node.type;
      if (
        node.memoizedState &&
        isFunctionLikeComponentType(type) &&
        !isKnownWrapperType(type)
      ) {
        return node;
      }
      node = node.sibling;
    }
    return null;
  }

  function readStateAndReducerHooks(memoizedStateHead, componentName) {
    const hooks = [];
    const list = readHooksLinkedList(memoizedStateHead);
    
    // 전역 hook 카운터 (모든 컴포넌트의 hook을 순서대로 카운트)
    if (!window.__GLOBAL_HOOK_COUNTER__) {
      window.__GLOBAL_HOOK_COUNTER__ = 0;
    }
    
    for (let i = 0; i < list.length; i++) {
      const hookNode = list[i];
      if (!hookNode) continue;
      const hasQueue = !!hookNode.queue;
      if (!hasQueue) continue; // filter out non-stateful hooks (e.g., useEffect, useRef)
      const memo = hookNode.memoizedState;
      const isReducer = memo && typeof memo === 'object' && memo !== null && 'baseState' in memo;
      const value = isReducer ? memo.baseState : memo;
      
      // 전역 순서를 사용해서 변수 이름 매칭
      const stateVar = stateVariables[window.__GLOBAL_HOOK_COUNTER__];
      const hookName = stateVar ? stateVar.name : 'hook' + (window.__GLOBAL_HOOK_COUNTER__ + 1);
      
      hooks.push({
        name: hookName,
        kind: isReducer ? 'reducer' : 'state',
        value: toDisplayableValue(value),
        hookName: stateVar?.hookName,
      });
      
      window.__GLOBAL_HOOK_COUNTER__++;
    }
    return hooks;
  }

  function buildComponentTree(rootFiber) {
    if (!rootFiber) return [];
    const fiberToNode = new Map();
    const queue = [rootFiber];
    const seen = new Set();

    while (queue.length) {
      const fiber = queue.shift();
      if (!fiber || seen.has(fiber)) continue;
      seen.add(fiber);

      if (fiber.child) queue.push(fiber.child);
      if (fiber.sibling) queue.push(fiber.sibling);

      const type = fiber.type;
      const isFunc = isFunctionLikeComponentType(type);
      if (isFunc && !isKnownWrapperType(type)) {
        const componentName = getTypeName(type) || 'App';
        const hooks = fiber.memoizedState ? readStateAndReducerHooks(fiber.memoizedState, componentName) : [];
        const node = {
          id: Math.random().toString(36).slice(2),
          name: componentName,
          hooks,
          children: [],
        };
        fiberToNode.set(fiber, node);
      }
    }

    const roots = [];
    fiberToNode.forEach((node, fiber) => {
      let parent = fiber.return;
      let parentNode = null;
      while (parent) {
        if (fiberToNode.has(parent)) {
          parentNode = fiberToNode.get(parent);
          break;
        }
        parent = parent.return;
      }
      if (parentNode) parentNode.children.push(node);
      else roots.push(node);
    });

    return roots;
  }

  function scanFiberRoot(rootFiber) {
    if (!rootFiber) return;
    try {
      // 각 스캔 시작 시 hook 카운터 리셋
      window.__GLOBAL_HOOK_COUNTER__ = 0;
      
      const tree = buildComponentTree(rootFiber);
      const payload = { type: 'COMPONENT_TREE_STATE', tree, componentId: '${componentId}' };
      // Deduplicate sends if identical
      const key = JSON.stringify(payload);
      if (window.__last_sent_tree_key__ !== key) {
        window.__last_sent_tree_key__ = key;
        safePost(payload);
      }
    } catch (e) {}
  }

  // 이전 handler를 체인으로 연결
  const originalOnCommitFiberRoot = hook.onCommitFiberRoot;
  hook.onCommitFiberRoot = function (rendererID, root, ...rest) {
    try {
      const current = root?.current || root;
      scanFiberRoot(current);
    } catch (e) {}
    if (typeof originalOnCommitFiberRoot === 'function') {
      try { return originalOnCommitFiberRoot.apply(this, [rendererID, root, ...rest]); } catch (e) {}
    }
  };

  const originalInject = hook.inject;
  hook.inject = function (renderer, ...rest) {
    const id = typeof originalInject === 'function' ? originalInject.apply(this, [renderer, ...rest]) : Math.random();
    // Fallback: try to find a root fiber after initial inject
    setTimeout(() => {
      try {
        const containers = Array.from(document.querySelectorAll('#root, [data-reactroot]'));
        containers.forEach(node => {
          const key = Object.keys(node).find(k => k.startsWith('__reactContainer$') || k.startsWith('__reactFiber$'));
          if (key && node[key]) {
            const fiber = node[key].stateNode?._internalRoot?.current || node[key].return || node[key];
            scanFiberRoot(fiber);
          }
        });
      } catch (e) {}
    }, 1000);
    return id;
  };

  // Kick once after load as an additional fallback
  window.addEventListener('load', function () {
    try {
      const key = Object.keys(document.body).find(k => k.startsWith('__reactContainer$') || k.startsWith('__reactFiber$'));
      if (key && document.body[key]) {
        const fiber = document.body[key];
        scanFiberRoot(fiber);
      }
    } catch (e) {}
  });
})();
`;
  return "data:text/javascript;charset=utf-8," + encodeURIComponent(bridge);
}

export type HookInfo = {
  name: string;
  kind: "state" | "reducer";
  value: unknown;
  hookName?: string; // 커스텀 훅 이름
};
export type TreeNode = {
  id: string;
  name: string;
  hooks: HookInfo[];
  children: TreeNode[];
};

interface HookTraceSandpackProps {
  id?: string;
  initialFiles?: Record<string, string>;
  onTreeUpdate?: (tree: TreeNode[], componentId?: string) => void;
}

// Sandpack 내부에서 코드를 분석하는 컴포넌트
function CodeAnalyzer({
  onStateVariablesUpdate,
}: {
  onStateVariablesUpdate: (variables: StateVariable[]) => void;
}) {
  const { sandpack } = useSandpack();
  const { files } = sandpack;

  useEffect(() => {
    // 모든 파일을 분석해서 state 변수들을 추출
    const allStateVariables: StateVariable[] = [];

    Object.entries(files).forEach(([filePath, file]) => {
      if (
        filePath.endsWith(".js") ||
        filePath.endsWith(".jsx") ||
        filePath.endsWith(".ts") ||
        filePath.endsWith(".tsx")
      ) {
        const variables = extractStateVariables(file.code);
        allStateVariables.push(...variables);
      }
    });

    onStateVariablesUpdate(allStateVariables);
  }, [files, onStateVariablesUpdate]);

  return null; // UI를 렌더링하지 않음
}

export default function HookTraceSandpack({
  id,
  initialFiles,
  onTreeUpdate,
}: HookTraceSandpackProps) {
  const [tree, setTree] = useState<TreeNode[]>([]);
  const [lastAt, setLastAt] = useState<Date | null>(null);
  const [timeAgo, setTimeAgo] = useState("");
  const [stateVariables, setStateVariables] = useState<StateVariable[]>([]);

  // 고유한 컴포넌트 ID 생성
  const componentId = useRef(
    id || `hook-trace-${Math.random().toString(36).slice(2)}`
  ).current;

  const bridgeUrl = useMemo(
    () => makeBridgeDataUrl(componentId, stateVariables),
    [componentId, stateVariables]
  );

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (
        e?.data?.type === "COMPONENT_TREE_STATE" &&
        e.data.componentId === componentId
      ) {
        const newTree = e.data.tree || [];
        // 빈 배열이 오면 기존 상태 유지 (컴포넌트가 있는 상태에서만)
        if (newTree.length === 0 && tree.length > 0) {
          return;
        }
        setTree(newTree);
        setLastAt(new Date());

        // 부모 컴포넌트에 트리 업데이트 알림
        onTreeUpdate?.(newTree, componentId);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [tree, onTreeUpdate, componentId]);

  useEffect(() => {
    if (!lastAt) return;

    const update = () => {
      const seconds = Math.floor(
        (new Date().getTime() - lastAt.getTime()) / 1000
      );
      if (seconds < 60) {
        setTimeAgo(`${seconds}초 전`);
      } else {
        setTimeAgo("1분 이상 전");
      }
    };

    update();
    const intervalId = setInterval(update, 1000);

    return () => clearInterval(intervalId);
  }, [lastAt]);

  function renderTree(nodes: TreeNode[], depth = 0) {
    if (!nodes || !nodes.length) return null;
    return (
      <ul className="space-y-1">
        {nodes.map((n) => (
          <li key={n.id} className="">
            <div className="flex flex-col rounded-md px-2 py-1">
              <div className="flex items-center gap-2">
                <span
                  className="text-sm font-medium text-gray-900"
                  style={{ paddingLeft: depth * 8 }}
                >
                  {n.name}
                </span>
                {n.hooks && n.hooks.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {n.hooks.map((h: HookInfo, index: number) => {
                      // 런타임 hook을 파싱된 변수와 매칭
                      const stateVar = stateVariables[index];
                      const displayName = stateVar ? stateVar.name : h.name;
                      const displayHookName = stateVar?.hookName;

                      return (
                        <span
                          key={h.name}
                          className="rounded bg-indigo-50 text-indigo-700 text-xs px-2 py-0.5"
                          title={
                            displayHookName
                              ? `from ${displayHookName}`
                              : "from App"
                          }
                        >
                          {displayName}:{" "}
                          {typeof h.value === "string"
                            ? h.value
                            : JSON.stringify(h.value)}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
              {n.children && n.children.length > 0 && (
                <div className="mt-1 border-l border-gray-200 ml-2 pl-2">
                  {renderTree(n.children, depth + 1)}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  const defaultFiles = useMemo(
    () => ({
      "/App.tsx": `import { useState } from "react";

const useMyHook = () => {
  const [a, setA] = useState('abc');
  const [b, setB] = useState(10);
}

export default function App() {
  useMyHook();
  const [count, setCount] = useState(0);
  const myState = useState('');
  
  return (
    <div style={{ fontFamily: "sans-serif", lineHeight: 1.6 }}>
      <h2>Counter (useState)</h2>
      <div>
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <span style={{ margin: "0 1em" }}>{count}</span>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
        <button onClick={() => setCount(0)} style={{ marginLeft: "1em" }}>Reset</button>
      </div>
    </div>
  );
}
`,
      ...initialFiles,
    }),
    [initialFiles]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900">컴포넌트 트리</h2>
          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
              <span className="text-sm text-gray-600">상태</span>
              <span className="text-sm text-gray-800">
                {lastAt ? `업데이트: ${timeAgo}` : "대기 중…"}
              </span>
            </div>

            {/* 파싱된 상태 변수들 표시 */}
            <div className="rounded-lg bg-blue-50 px-3 py-2">
              <h3 className="text-xs font-medium text-blue-900 mb-2">
                코드에서 발견된 State 변수들
              </h3>
              <div className="space-y-1">
                {stateVariables.length > 0 ? (
                  stateVariables.map((variable, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-xs"
                    >
                      <span
                        className={`rounded px-2 py-1 ${
                          variable.kind === "state"
                            ? "bg-green-100 text-green-800"
                            : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {variable.name}
                      </span>
                      <span className="text-blue-600">
                        {variable.hookName ? `${variable.hookName}` : "App"}
                      </span>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-blue-600">분석 중...</span>
                )}
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 px-3 py-2">
              <h3 className="text-xs font-medium text-gray-900 mb-2">
                런타임 Hook 정보
              </h3>
              <div className="max-h-72 overflow-auto pr-2">
                {renderTree(tree)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3">
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <SandpackProvider
            options={useMemo(
              () => ({
                externalResources: [bridgeUrl],
                editorHeight: 420,
              }),
              [bridgeUrl]
            )}
            template="react-ts"
            files={defaultFiles}
          >
            <CodeAnalyzer onStateVariablesUpdate={setStateVariables} />
            <SandpackLayout>
              <SandpackCodeEditor showTabs />
              <SandpackPreview />
            </SandpackLayout>
          </SandpackProvider>
        </div>
      </div>
    </div>
  );
}
