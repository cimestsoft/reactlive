import HookTraceSandpack from "../components/HookTraceSandpack";

export default function PlaygroundPage() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <span className="text-indigo-600 font-bold text-lg">🚀</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              React Playground
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              자유롭게 실험하고 배우세요
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-indigo-900 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 bg-indigo-600 rounded text-white text-xs flex items-center justify-center">
              💻
            </span>
            실시간 코드 실행환경
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-indigo-800">실시간 Hook 상태 추적</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-indigo-800">즉시 결과 확인</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-indigo-800">TypeScript 지원</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-indigo-800">React DevTools 브릿지</span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-amber-900 mb-2 flex items-center gap-2">
            <span className="text-amber-600">💡</span>
            활용 팁
          </h4>
          <ul className="text-amber-800 text-sm space-y-1">
            <li>• 왼쪽 패널에서 실시간으로 Hook 상태를 확인하세요</li>
            <li>• useState, useEffect, useRef 등 다양한 Hook을 실험해보세요</li>
            <li>• 코드를 수정하면 즉시 결과가 반영됩니다</li>
            <li>• 복잡한 상태 관리 패턴도 시도해보세요</li>
          </ul>
        </div>

        <HookTraceSandpack />
      </section>
    </div>
  );
}
