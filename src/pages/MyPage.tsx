import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { User, Lock, Save } from "lucide-react";

export default function MyPage() {
  const { profile, updateProfile, updatePassword } = useAuth();
  const [nickname, setNickname] = useState(profile?.nickname || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleUpdateNickname = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setMessage({ type: "error", text: "닉네임을 입력해주세요." });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error } = await updateProfile(nickname.trim());

    if (error) {
      setMessage({ type: "error", text: error });
    } else {
      setMessage({
        type: "success",
        text: "닉네임이 성공적으로 변경되었습니다.",
      });
    }

    setLoading(false);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password) {
      setMessage({ type: "error", text: "새 비밀번호를 입력해주세요." });
      return;
    }

    if (password !== confirmPassword) {
      setMessage({ type: "error", text: "비밀번호가 일치하지 않습니다." });
      return;
    }

    if (password.length < 6) {
      setMessage({
        type: "error",
        text: "비밀번호는 최소 6자 이상이어야 합니다.",
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error } = await updatePassword(password);

    if (error) {
      setMessage({ type: "error", text: error });
    } else {
      setMessage({
        type: "success",
        text: "비밀번호가 성공적으로 변경되었습니다.",
      });
      setPassword("");
      setConfirmPassword("");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">마이페이지</h1>
            <p className="text-gray-600 mt-1">
              프로필 정보를 수정하고 비밀번호를 변경할 수 있습니다.
            </p>
          </div>

          <div className="p-6 space-y-8">
            {/* 메시지 표시 */}
            {message && (
              <div
                className={`p-4 rounded-md ${
                  message.type === "success"
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-red-100 text-red-700 border border-red-300"
                }`}
              >
                {message.text}
              </div>
            )}

            {/* 닉네임 변경 섹션 */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  닉네임 변경
                </h2>
              </div>

              <form onSubmit={handleUpdateNickname} className="space-y-4">
                <div>
                  <label
                    htmlFor="nickname"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    닉네임
                  </label>
                  <input
                    id="nickname"
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="새로운 닉네임을 입력하세요"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-indigo-400"
                >
                  <Save className="w-4 h-4" />
                  {loading ? "저장 중..." : "닉네임 저장"}
                </button>
              </form>
            </div>

            {/* 비밀번호 변경 섹션 */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lock className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  비밀번호 변경
                </h2>
              </div>

              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    새 비밀번호
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="새로운 비밀번호를 입력하세요"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    비밀번호 확인
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="비밀번호를 다시 입력하세요"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:bg-red-400"
                >
                  <Lock className="w-4 h-4" />
                  {loading ? "변경 중..." : "비밀번호 변경"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
