export interface LessonCompletion {
  courseId: string;
  lessonId: string;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  completedAt: string;
}

export interface LearningProgress {
  completedLessons: LessonCompletion[];
  totalXp: number;
  lastActivityAt: string | null;
}

export interface CompleteLessonInput {
  courseId: string;
  lessonId: string;
  score: number;
  totalQuestions: number;
  xpEarned: number;
}

export interface ProgressRepository {
  getProgress(): LearningProgress;
  saveProgress(progress: LearningProgress): void;
}