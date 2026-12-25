import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lesson3 } from "@/features/learning/data/lessons/german-a1-lesson-3";

export default function ThirdLessonPage() {
  return (
    <AppShell>
      <LessonAccessGuard lessonId="lesson-3">
        <LessonPlayer lesson={germanA1Lesson3} />
      </LessonAccessGuard>
    </AppShell>
  );
}
