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

export default function UseStateCounterPage() {
  return (
    <div>
      <Link to="/" className="text-indigo-600 hover:underline mb-4 inline-block">
        &larr; 모든 강의 보기
      </Link>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        useState: 기본 카운터
      </h2>
      <p className="mt-2 text-gray-600 mb-6">
        가장 기본적인 Hook인 useState를 사용하여 카운터를 만들어봅니다.
      </p>
      <HookTraceSandpack
        id="usestate-counter"
        initialFiles={{ "/App.tsx": code }}
      />
    </div>
  );
}
