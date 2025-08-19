import { Routes, Route, Link, useLocation } from "react-router-dom";
import MainPage from "./pages/MainPage";
import LessonPage from "./pages/LessonPage";
import PlaygroundPage from "./pages/PlaygroundPage";

export default function ReactLearningApp() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-100">
              React Learning Platform
            </span>
          </Link>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          React 학습 플랫폼
        </h1>
        <p className="mt-2 text-gray-600">
          인터랙티브한 코드 에디터와 실시간 Hook 추적으로 React를 배워보세요.
        </p>

        {/* 탭 네비게이션 */}
        <div className="mt-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <Link
              to="/"
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                location.pathname.startsWith("/learn") || location.pathname === "/"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Lessons
            </Link>
            <Link
              to="/playground"
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                location.pathname === "/playground"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Playground
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/learn/:lessonId" element={<LessonPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
        </Routes>
      </main>
    </div>
  );
}
