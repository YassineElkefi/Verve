export type VocabularyCategory =
  | "greetings"
  | "introductions"
  | "languages"
  | "nationality"
  | "pronouns"
  | "numbers"
  | "family"
  | "food"
  | "travel"
  | "daily-life"
  | "alphabet";

export interface VocabularyItem {
  id: string;
  courseId: string;
  lessonId: string;
  german: string;
  english: string;
  pronunciation: string;
  example: string;
  exampleTranslation: string;
  category: VocabularyCategory;
}