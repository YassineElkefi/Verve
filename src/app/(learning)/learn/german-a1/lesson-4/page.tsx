
import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { LessonAccessGuard } from "@/features/learning/components/lesson-access-guard";
import { germanA1Lesson4 } from "@/features/learning/data/lessons/german-a1-lesson-4";

export default function FourthLessonPage() {
  return (
    <AppShell>
      <LessonAccessGuard lessonId="lesson-4">
        <LessonPlayer lesson={germanA1Lesson4} />
      </LessonAccessGuard>
    </AppShell>
  );
}
