import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lesson2 } from "@/features/learning/data/lessons/german-a1-lesson-2";

export default function SecondLessonPage() {
  return (
    <AppShell>
      <LessonAccessGuard lessonId="lesson-2">
        <LessonPlayer lesson={germanA1Lesson2} />
      </LessonAccessGuard>
    </AppShell>
  );
}
