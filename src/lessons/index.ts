export const lessons = [
  {
    id: "usestate-counter",
    title: "useState: 기본 카운터",
    description: "가장 기본적인 Hook인 useState를 사용하여 카운터를 만들어봅니다.",
    initialFiles: {
      "/App.tsx": `import { useState } from "react";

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
`,
    },
  },
  {
    id: "custom-hook-input",
    title: "커스텀 Hook: 입력 필드 관리",
    description: "여러 입력 필드를 관리하는 커스텀 Hook을 만들어 코드의 재사용성을 높여봅니다.",
    initialFiles: {
      "/App.tsx": `import { useState } from "react";

const useInput = (initialValue) => {
  const [value, setValue] = useState(initialValue);
  const handleChange = (e) => setValue(e.target.value);
  return { value, onChange: handleChange };
}

export default function App() {
  const nameInput = useInput("Alice");
  const emailInput = useInput("alice@example.com");

  return (
    <div>
      <label>
        Name:
        <input {...nameInput} />
      </label>
      <br />
      <label>
        Email:
        <input {...emailInput} />
      </label>
      <p>Name: {nameInput.value}</p>
      <p>Email: {emailInput.value}</p>
    </div>
  );
}
`,
    },
  },
];
