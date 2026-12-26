import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lessons } from "@/features/learning/data/lessons/german-a1-lessons";

export const instant = false;

export function generateStaticParams() {
  return Object.keys(germanA1Lessons).map((lessonId) => ({ lessonId }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = germanA1Lessons[lessonId];

  if (!lesson) {
    notFound();
  }

  return (
    <AppShell>
      <LessonAccessGuard lessonId={lessonId}>
        <LessonPlayer lesson={lesson} />
      </LessonAccessGuard>
    </AppShell>
  );
}
