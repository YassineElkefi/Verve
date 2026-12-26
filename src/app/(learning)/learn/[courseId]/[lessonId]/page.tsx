import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import {
  getRegisteredCourse,
  registeredCourses,
} from "@/features/learning/data/course-registry";

export const instant = false;

export function generateStaticParams() {
  return Object.values(registeredCourses).flatMap(({ curriculum, lessonContent }) =>
    Object.keys(lessonContent).map((lessonId) => ({
      courseId: curriculum.id,
      lessonId,
    })),
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  const course = getRegisteredCourse(courseId);
  const lesson = course?.lessonContent[lessonId];

  if (!lesson) {
    notFound();
  }

  return (
    <AppShell>
      <LessonAccessGuard courseId={courseId} lessonId={lessonId}>
        <LessonPlayer
          lesson={lesson}
          languageName={course.curriculum.language}
        />
      </LessonAccessGuard>
    </AppShell>
  );
}
