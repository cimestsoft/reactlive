import HookTraceSandpack from "../../components/HookTraceSandpack";
import { Link } from "react-router-dom";

const code = `import { useState } from "react";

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
`;

export default function CustomHookInputPage() {
  return (
    <div>
      <Link
        to="/learn"
        className="text-indigo-600 hover:underline mb-4 inline-block"
      >
        &larr; 모든 강의 보기
      </Link>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        커스텀 Hook: 입력 필드 관리
      </h2>
      <p className="mt-2 text-gray-600 mb-6">
        여러 입력 필드를 관리하는 커스텀 Hook을 만들어 코드의 재사용성을
        높여봅니다.
      </p>
      <HookTraceSandpack
        id="custom-hook-input"
        initialFiles={{ "/App.tsx": code }}
      />
    </div>
  );
}
