import HookTraceSandpack from "./components/HookTraceSandpack";

export default function DevtoolsHookDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-100">
            React DevTools Hook Bridge
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          Sandpack + React DevTools Hook Bridge
        </h1>
        <p className="mt-2 text-gray-600">
          내부 코드를 수정하지 않고, React DevTools 글로벌 훅을 주입하여
          Sandpack의 기본 내보내기 컴포넌트(이름과 무관)의 첫 번째{" "}
          <code className="font-mono bg-gray-100 px-1 rounded">useState</code>{" "}
          값을 읽어옵니다.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            단순한 카운터 예제
          </h2>
          <HookTraceSandpack />
        </section>
      </main>
    </div>
  );
}
