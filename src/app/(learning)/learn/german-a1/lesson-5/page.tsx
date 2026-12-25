import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lesson5 } from "@/features/learning/data/lessons/german-a1-lesson-5";

export default function FifthLessonPage() {
  return (
    <AppShell>
      <LessonAccessGuard lessonId="lesson-5">
        <LessonPlayer lesson={germanA1Lesson5} />
      </LessonAccessGuard>
    </AppShell>
  );
}
