import { Link } from "react-router-dom";
import { lessons } from "../lessons";
import { useCompletedLessons } from "../api/lessons";
import { CheckCircle } from "lucide-react";

export default function LearnPage() {
  const { data: completedLessons, isLoading } = useCompletedLessons();

  const completedSlugs = new Set(completedLessons?.map(l => l.lesson_slug));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        React Hooks 배우기
      </h2>
      <p className="mt-2 text-gray-600">
        다양한 React Hook의 사용법을 인터랙티브한 예제와 함께 배워보세요.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const isCompleted = completedSlugs.has(lesson.id);
          return (
            <Link
              key={lesson.id}
              to={lesson.path}
              className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md hover:bg-gray-100 relative"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {lesson.title}
              </h3>
              <p className="mt-2 text-gray-600">{lesson.description}</p>
              {isCompleted && (
                <CheckCircle className="w-6 h-6 text-green-500 absolute top-4 right-4" />
              )}
            </Link>
          )
        })}
      </div>
    </div>
  );
}
