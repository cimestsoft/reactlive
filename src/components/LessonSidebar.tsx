import { Link, useLocation } from "react-router-dom";
import { lessons } from "../lessons";
import { CheckCircle } from "lucide-react";

interface LessonSidebarProps {
  completedSlugs: Set<string>;
}

export default function LessonSidebar({ completedSlugs }: LessonSidebarProps) {
  const location = useLocation();

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
      <div className="p-6">
        {/* 모든 강의 보기 버튼 */}
        <Link
          to="/learn"
          className="flex items-center text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-3 py-2 rounded-md transition-colors mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          모든 강의 보기
        </Link>

        {/* 강의 목록 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            강의 목록
          </h3>
          <nav className="space-y-2">
            {lessons.map((lesson, index) => {
              const isActive = location.pathname === lesson.path;
              const isCompleted = completedSlugs.has(lesson.id);
              return (
                <Link
                  key={lesson.id}
                  to={lesson.path}
                  className={`block px-3 py-3 rounded-lg transition-colors relative ${
                    isActive
                      ? "bg-indigo-100 text-indigo-700 border-l-4 border-indigo-500"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <div className="flex items-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 text-xs rounded-full mr-3 flex-shrink-0 ${
                        isActive
                          ? "bg-indigo-500 text-white"
                          : "bg-gray-300 text-gray-600"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="font-medium text-sm flex-1">
                      {lesson.title}
                    </div>
                    {isCompleted && (
                      <CheckCircle className="w-4 h-4 text-green-500 ml-2 flex-shrink-0" />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
