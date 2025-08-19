import HookTraceSandpack from "../../components/HookTraceSandpack";
import { Link } from "react-router-dom";

const code = `import { useState } from "react";

export default function App() {
  const [user, setUser] = useState({ name: "Alice", age: 25 });

  const handleAgeUp = () => {
    // 올바른 상태 업데이트: 새 객체를 생성하여 상태를 변경합니다.
    setUser({ ...user, age: user.age + 1 });
  };

  const handleNameChange = (e) => {
    setUser({ ...user, name: e.target.value });
  };

  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <input type="text" value={user.name} onChange={handleNameChange} />
      <button onClick={handleAgeUp}>Age Up</button>
    </div>
  );
}
`;

export default function ObjectStatePage() {
  return (
    <div>
      <Link to="/learn" className="text-indigo-600 hover:underline mb-4 inline-block">
        &larr; 모든 강의 보기
      </Link>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        객체(Object)를 State로 다루기
      </h2>
      <p className="mt-2 text-gray-600 mb-6">
        React에서 객체를 state로 다룰 때는 불변성을 유지하는 것이 중요합니다. 
        State를 직접 수정하는 대신, 항상 새로운 객체를 생성하여 상태를 업데이트해야 합니다.
      </p>
      <HookTraceSandpack
        id="object-state"
        initialFiles={{ "/App.tsx": code }}
      />
    </div>
  );
}
