import HookTraceSandpack from "../components/HookTraceSandpack";

export default function LearnPage() {
  return (
    <div className="space-y-12">
      {/* 개요 섹션 */}
      <section className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <span className="text-blue-600 font-bold text-lg">📘</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            useState Hook 배우기
          </h2>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            useState는 React에서 가장 기본적인 Hook입니다. 함수형 컴포넌트에서
            상태를 관리할 수 있게 해주며, 상태가 변경될 때마다 컴포넌트를 다시
            렌더링합니다.
          </p>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center">
                💡
              </span>
              기본 문법
            </h3>
            <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
              <code className="block font-mono text-sm text-blue-800 font-medium">
                const [state, setState] = useState(initialValue);
              </code>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 bg-green-600 rounded text-white text-xs flex items-center justify-center">
                  S
                </span>
                <h4 className="font-semibold text-green-900">state</h4>
              </div>
              <p className="text-green-700 text-sm leading-relaxed">
                현재 상태 값을 담고 있는 변수입니다. 읽기 전용이며 직접 수정하면
                안 됩니다.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl border-2 border-purple-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 bg-purple-600 rounded text-white text-xs flex items-center justify-center">
                  F
                </span>
                <h4 className="font-semibold text-purple-900">setState</h4>
              </div>
              <p className="text-purple-700 text-sm leading-relaxed">
                상태를 업데이트하는 함수입니다. 이 함수를 호출하면 컴포넌트가
                리렌더링됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 예제 1: 카운터 */}
      <section className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <span className="text-green-600 font-bold text-lg">1️⃣</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              간단한 카운터
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              가장 기본적인 useState 예제
            </p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-green-900 mb-2">🎯 학습 목표</h4>
          <p className="text-green-800 text-sm">
            숫자 타입의 상태를 관리하고, 상태를 증가/감소/리셋하는 방법을
            익혀보세요.
          </p>
        </div>

        <HookTraceSandpack
          id="counter-example"
          initialFiles={{
            "/App.tsx": `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ 
      fontFamily: "sans-serif", 
      lineHeight: 1.6, 
      padding: "20px", 
      textAlign: "center",
      maxWidth: "400px",
      margin: "0 auto"
    }}>
      <h2 style={{ color: "#1f2937", marginBottom: "1.5em" }}>간단한 카운터</h2>
      
      <div style={{ 
        fontSize: "48px", 
        fontWeight: "bold", 
        color: "#059669",
        margin: "1em 0",
        padding: "20px",
        backgroundColor: "#f0fdf4",
        borderRadius: "12px",
        border: "2px solid #bbf7d0"
      }}>
        {count}
      </div>
      
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "1em" }}>
        <button 
          onClick={() => setCount(count - 1)}
          style={{
            padding: "12px 20px",
            fontSize: "18px",
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          −
        </button>
        <button 
          onClick={() => setCount(count + 1)}
          style={{
            padding: "12px 20px",
            fontSize: "18px",
            backgroundColor: "#059669",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          +
        </button>
      </div>
      
      <button 
        onClick={() => setCount(0)}
        style={{
          padding: "8px 16px",
          fontSize: "14px",
          backgroundColor: "#6b7280",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Reset
      </button>
    </div>
  );
}`,
          }}
        />
      </section>

      {/* 예제 2: 텍스트 입력 */}
      <section className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <span className="text-blue-600 font-bold text-lg">2️⃣</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">텍스트 입력</h3>
            <p className="text-gray-600 text-sm mt-1">
              문자열 상태 관리와 폼 입력
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-blue-900 mb-2">🎯 학습 목표</h4>
          <p className="text-blue-800 text-sm">
            문자열 상태를 관리하고, 입력 필드와 상태를 연결하는 방법을
            배워보세요.
          </p>
        </div>

        <HookTraceSandpack
          id="text-input-example"
          initialFiles={{
            "/App.tsx": `import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [name, setName] = useState("React");
  
  return (
    <div style={{ 
      fontFamily: "sans-serif", 
      lineHeight: 1.6, 
      padding: "20px",
      maxWidth: "500px",
      margin: "0 auto"
    }}>
      <h2 style={{ color: "#1f2937", textAlign: "center", marginBottom: "1.5em" }}>
        텍스트 입력 예제
      </h2>
      
      <div style={{ marginBottom: "1.5em" }}>
        <label style={{ display: "block", marginBottom: "0.5em", fontWeight: "600", color: "#374151" }}>
          메시지:
        </label>
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="메시지를 입력하세요"
          style={{ 
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            border: "2px solid #d1d5db",
            borderRadius: "8px",
            outline: "none"
          }}
        />
      </div>
      
      <div style={{ marginBottom: "1.5em" }}>
        <label style={{ display: "block", marginBottom: "0.5em", fontWeight: "600", color: "#374151" }}>
          이름:
        </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          style={{ 
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            border: "2px solid #d1d5db",
            borderRadius: "8px",
            outline: "none"
          }}
        />
      </div>
      
      <div style={{ 
        marginTop: "2em", 
        padding: "20px", 
        backgroundColor: "#f3f4f6", 
        borderRadius: "12px",
        border: "2px solid #e5e7eb"
      }}>
        <h3 style={{ margin: "0 0 10px 0", color: "#374151" }}>실시간 출력:</h3>
        <p style={{ margin: 0, fontSize: "18px", color: "#1f2937" }}>
          안녕하세요, <strong style={{ color: "#3b82f6" }}>{name}</strong>님! 
          {text && (
            <span style={{ color: "#059669" }}>
              <br />메시지: "{text}"
            </span>
          )}
        </p>
      </div>
    </div>
  );
}`,
          }}
        />
      </section>

      {/* 예제 3: 객체 상태 */}
      <section className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            <span className="text-purple-600 font-bold text-lg">3️⃣</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              객체 상태 관리
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              복잡한 데이터 구조 다루기
            </p>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-purple-900 mb-2">🎯 학습 목표</h4>
          <p className="text-purple-800 text-sm">
            객체 상태를 관리하고, 스프레드 연산자를 사용해 불변성을 유지하는
            방법을 배워보세요.
          </p>
        </div>

        <HookTraceSandpack
          id="object-state-example"
          initialFiles={{
            "/App.tsx": `import { useState } from "react";

export default function App() {
  const [user, setUser] = useState({
    name: "김개발",
    age: 25,
    email: "kim@example.com"
  });
  
  const updateName = (newName) => {
    setUser(prevUser => ({
      ...prevUser,
      name: newName
    }));
  };
  
  const updateAge = (newAge) => {
    setUser(prevUser => ({
      ...prevUser,
      age: parseInt(newAge) || 0
    }));
  };
  
  return (
    <div style={{ 
      fontFamily: "sans-serif", 
      lineHeight: 1.6, 
      padding: "20px",
      maxWidth: "600px",
      margin: "0 auto"
    }}>
      <h2 style={{ color: "#1f2937", textAlign: "center", marginBottom: "1.5em" }}>
        사용자 정보 관리
      </h2>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr", 
        gap: "20px", 
        marginBottom: "2em" 
      }}>
        <div>
          <label style={{ display: "block", marginBottom: "0.5em", fontWeight: "600", color: "#374151" }}>
            이름:
          </label>
          <input 
            type="text" 
            value={user.name} 
            onChange={(e) => updateName(e.target.value)}
            style={{ 
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              border: "2px solid #d1d5db",
              borderRadius: "8px",
              outline: "none"
            }}
          />
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5em", fontWeight: "600", color: "#374151" }}>
            나이:
          </label>
          <input 
            type="number" 
            value={user.age} 
            onChange={(e) => updateAge(e.target.value)}
            style={{ 
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              border: "2px solid #d1d5db",
              borderRadius: "8px",
              outline: "none"
            }}
          />
        </div>
      </div>
      
      <div style={{ 
        padding: "24px", 
        backgroundColor: "#f8fafc", 
        borderRadius: "12px",
        border: "2px solid #e2e8f0"
      }}>
        <h3 style={{ margin: "0 0 16px 0", color: "#1e293b", fontSize: "18px" }}>
          📋 현재 사용자 정보
        </h3>
        <div style={{ display: "grid", gap: "8px" }}>
          <p style={{ margin: 0, padding: "8px 12px", backgroundColor: "white", borderRadius: "6px" }}>
            <strong style={{ color: "#7c3aed" }}>이름:</strong> {user.name}
          </p>
          <p style={{ margin: 0, padding: "8px 12px", backgroundColor: "white", borderRadius: "6px" }}>
            <strong style={{ color: "#7c3aed" }}>나이:</strong> {user.age}세
          </p>
          <p style={{ margin: 0, padding: "8px 12px", backgroundColor: "white", borderRadius: "6px" }}>
            <strong style={{ color: "#7c3aed" }}>이메일:</strong> {user.email}
          </p>
        </div>
      </div>
    </div>
  );
}`,
          }}
        />
      </section>
    </div>
  );
}
