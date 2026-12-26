export interface LessonCompletion {
  courseId: string;
  lessonId: string;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  completedAt: string;
}

export type LearningActivity =
  | {
      id: string;
      type: "lesson_completed";
      courseId: string;
      lessonId: string;
      score: number;
      totalQuestions: number;
      xpEarned: number;
      occurredAt: string;
    }
  | {
      id: string;
      type: "vocabulary_reviewed";
      vocabularyId: string;
      occurredAt: string;
    };

export interface LearningProgress {
  completedLessons: LessonCompletion[];
  activities: LearningActivity[];
  totalXp: number;
  lastActivityAt: string | null;
}

export type NewLearningActivity =
  | Omit<Extract<LearningActivity, { type: "lesson_completed" }>, "id" | "occurredAt"> & {
      occurredAt?: string;
    }
  | Omit<Extract<LearningActivity, { type: "vocabulary_reviewed" }>, "id" | "occurredAt"> & {
      occurredAt?: string;
    };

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
  createActivity(activity: NewLearningActivity): LearningActivity;
  recordActivity(activity: NewLearningActivity): LearningActivity;
  subscribe(listener: () => void): () => void;
  getSnapshot(): { progress: LearningProgress; isLoading: boolean };
  getServerSnapshot(): { progress: LearningProgress; isLoading: boolean };
}