import { AppShell } from "@/components/layout/app-shell";
import { FirstGermanLesson } from "@/features/learning/components/first-german-lesson";

export default function FirstLessonPage() {
  return (
    <AppShell>
      <FirstGermanLesson />
    </AppShell>
  );
}