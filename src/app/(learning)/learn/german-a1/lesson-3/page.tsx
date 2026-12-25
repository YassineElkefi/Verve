import { AppShell } from "@/components/layout/app-shell";
import { LessonPlayer } from "@/features/learning/components/lesson-player";
import { germanA1Lesson3 } from "@/features/learning/data/lessons/german-a1-lesson-3";

export default function ThirdLessonPage() {
  return (
    <AppShell>
      <LessonPlayer lesson={germanA1Lesson3} />
    </AppShell>
  );
}