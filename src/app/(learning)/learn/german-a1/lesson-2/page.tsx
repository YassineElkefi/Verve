
import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { germanA1Lesson2 } from "@/features/learning/data/lessons/german-a1-lesson-2";

export default function FirstLessonPage() {
  return (
    <AppShell>
      <LessonPlayer lesson={germanA1Lesson2} />
    </AppShell>
  );
}
