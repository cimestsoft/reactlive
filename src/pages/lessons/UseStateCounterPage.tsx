import HookTraceSandpack from "../../components/HookTraceSandpack";
import { Link } from "react-router-dom";

const code = `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  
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
`;

const codeToggle = `import { useState } from "react";

export default function App() {
  const [isOn, setIsOn] = useState(false);
  return (
    <div style={{ fontFamily: "sans-serif", lineHeight: 1.6 }}>
      <h2>Toggle (boolean)</h2>
      <button onClick={() => setIsOn((v) => !v)}>
        {isOn ? "ON" : "OFF"}
      </button>
      <p>현재 상태: {String(isOn)}</p>
    </div>
  );
}
`;

const codeInput = `import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <div style={{ fontFamily: "sans-serif", lineHeight: 1.6 }}>
      <h2>Controlled input</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름을 입력하세요"
      />
      <p>글자 수: {name.length}</p>
    </div>
  );
}
`;

export default function UseStateCounterPage() {
  return (
    <div>
      <Link
        to="/learn"
        className="text-indigo-600 hover:underline mb-4 inline-block"
      >
        &larr; 모든 강의 보기
      </Link>

      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        useState: 기본 개념 & 예제
      </h2>
      <p className="mt-2 text-gray-600 mb-6">
        useState는 컴포넌트 내부에서 값(상태)을 보관하고, 그 값이 바뀌면 UI를
        다시 그리게 해주는 가장 기본 Hook입니다.
      </p>

      <div className="rounded-md border border-indigo-100 bg-indigo-50 p-4 text-indigo-900 mb-6">
        <h3 className="font-semibold">학습 목표</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>useState의 시그니처와 동작 이해</li>
          <li>함수형 업데이트 패턴 익히기</li>
          <li>문자열/불린/객체 상태 다루기</li>
        </ul>
      </div>

      <section className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">useState란?</h3>
          <p className="mt-2 text-gray-600">
            <code className="bg-gray-100 px-1 py-0.5 rounded">
              const [state, setState] = useState(initialValue)
            </code>{" "}
            형태로 사용합니다. setState를 호출하면 React가 다음 렌더링을
            예약하고, 새 상태값으로 UI를 갱신합니다.
          </p>
          <ul className="mt-2 text-gray-600 list-disc pl-5 space-y-1">
            <li>
              <span className="font-medium">초깃값</span>: 처음 렌더에서만
              사용됩니다.
            </li>
            <li>
              <span className="font-medium">함수형 업데이트</span>: 이전 값에
              기반해 계산할 땐{" "}
              <code className="bg-gray-100 px-1 py-0.5 rounded">
                setState(prev =&gt; next)
              </code>
              를 권장합니다.
            </li>
            <li>
              <span className="font-medium">재렌더링</span>: setState가 호출되면
              해당 컴포넌트만 다시 렌더됩니다.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            예제 1: 기본 카운터
          </h3>
          <p className="mt-1 text-gray-600">
            숫자 상태와 함수형 업데이트(이전 값 기반)를 사용하는 가장 단순한
            예제입니다.
          </p>
          <HookTraceSandpack
            id="usestate-counter"
            initialFiles={{ "/App.tsx": code }}
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            예제 2: 토글 (불린)
          </h3>
          <p className="mt-1 text-gray-600">
            불린 상태를 토글하는 방법을 익혀봅니다.
          </p>
          <HookTraceSandpack
            id="usestate-toggle"
            initialFiles={{ "/App.tsx": codeToggle }}
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            예제 3: 입력값 제어 (문자열)
          </h3>
          <p className="mt-1 text-gray-600">
            입력값을 상태로 관리하는 "컨트롤드 인풋" 패턴입니다.
          </p>
          <HookTraceSandpack
            id="usestate-input"
            initialFiles={{ "/App.tsx": codeInput }}
          />
        </div>
      </section>
    </div>
  );
}
