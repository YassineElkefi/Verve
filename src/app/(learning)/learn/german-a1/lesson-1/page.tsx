
import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { germanA1Lesson1 } from "@/features/learning/data/lessons/german-a1-lesson-1";

export default function FirstLessonPage() {
  return (
    <AppShell>
      <LessonPlayer lesson={germanA1Lesson1} />
    </AppShell>
  );
}
