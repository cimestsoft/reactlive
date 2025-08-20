import type { ReactNode } from "react";
import LessonSidebar from "./LessonSidebar";

interface LessonLayoutProps {
  children: ReactNode;
}

export default function LessonLayout({ children }: LessonLayoutProps) {
  return (
    <div className="flex">
      {/* 좌측 사이드바 */}
      <LessonSidebar />

      {/* 메인 콘텐츠 영역 */}
      <div className="flex-1 ml-80 pt-6">
        <div className="max-w-4xl mx-auto px-6 py-8">{children}</div>
      </div>
    </div>
  );
}
