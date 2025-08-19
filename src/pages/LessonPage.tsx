import { useParams, Link } from "react-router-dom";
import HookTraceSandpack from "../components/HookTraceSandpack";
import { lessons } from "../lessons";

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-red-600">Lesson not found!</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">
          Go back to lessons
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="text-indigo-600 hover:underline mb-4 inline-block">
        &larr; 모든 강의 보기
      </Link>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        {lesson.title}
      </h2>
      <p className="mt-2 text-gray-600 mb-6">{lesson.description}</p>
      <HookTraceSandpack id={lesson.id} initialFiles={lesson.initialFiles} />
    </div>
  );
}
