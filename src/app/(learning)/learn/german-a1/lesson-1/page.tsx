import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lesson1 } from "@/features/learning/data/lessons/german-a1-lesson-1";

export default function FirstLessonPage() {
  return (
    <AppShell>
      <LessonAccessGuard lessonId="lesson-1">
        <LessonPlayer lesson={germanA1Lesson1} />
      </LessonAccessGuard>
    </AppShell>
  );
}
