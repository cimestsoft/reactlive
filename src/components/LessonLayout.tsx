import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import LessonSidebar from "./LessonSidebar";
import { useCompletedLessons, useToggleLessonCompletion } from "../api/lessons";
import { lessons } from "../lessons";

interface LessonLayoutProps {
  children: ReactNode;
}

export default function LessonLayout({ children }: LessonLayoutProps) {
  const { data: completedLessons, isLoading: isLoadingLessons } = useCompletedLessons();
  const { mutate: toggleCompletion, isPending: isToggling } = useToggleLessonCompletion();
  const location = useLocation();

  const currentLessonId = location.pathname.split("/").pop() || "";
  const currentLesson = lessons.find(l => l.id === currentLessonId);

  const completedSlugs = new Set(completedLessons?.map(l => l.lesson_slug));
  const isCompleted = completedSlugs.has(currentLessonId);

  const handleToggleCompletion = () => {
    if (currentLessonId) {
      toggleCompletion({ lessonSlug: currentLessonId, isCompleted });
    }
  };

  return (
    <div className="flex">
      <LessonSidebar completedSlugs={completedSlugs} />

      <div className="flex-1 ml-80 pt-6">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {children}
          {currentLesson && (
            <div className="mt-12 pt-6 border-t">
              <button
                onClick={handleToggleCompletion}
                disabled={isToggling || isLoadingLessons}
                className={`w-full py-3 px-4 rounded-md font-semibold text-white transition-colors ${
                  isCompleted
                    ? "bg-gray-400 hover:bg-gray-500"
                    : "bg-indigo-600 hover:bg-indigo-700"
                } disabled:bg-gray-300`}
              >
                {isToggling 
                  ? "Updating..." 
                  : isCompleted 
                  ? "Mark as Incomplete" 
                  : "Mark as Complete"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
