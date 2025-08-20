import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Code } from "lucide-react";
import MainPage from "./pages/MainPage";
import PlaygroundPage from "./pages/PlaygroundPage";
import LessonRoutes from "./routes/LessonRoutes";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import MyPage from "./pages/MyPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";
import { supabase } from "./utils/supabaseClient";

export default function ReactLearningApp() {
  const location = useLocation();
  const { user, profile } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-white" />
            </div>
            <Link to="/" className="text-xl font-bold text-gray-900">
              ReactLive
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/learn"
              className={`transition-colors ${
                location.pathname.startsWith("/learn")
                  ? "text-gray-900 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Learn
            </Link>
            <Link
              to="/playground"
              className={`transition-colors ${
                location.pathname === "/playground"
                  ? "text-gray-900 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Playground
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  to="/mypage"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  {profile?.nickname || "사용자"}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-gray-900">
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/" element={<MainPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/learn/*" element={<LessonRoutes />} />
            <Route path="/mypage" element={<MyPage />} />
          </Route>
          <Route
            path="/playground"
            element={
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <PlaygroundPage />
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
