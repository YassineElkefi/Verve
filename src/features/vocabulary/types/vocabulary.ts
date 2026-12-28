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
  | "alphabet"
  | "work"
  | "opinions"
  | "society"
  | "academic"
  | "culture"
  | "grammar";

export interface VocabularyItem {
  id: string;
  courseId: string;
  lessonId: string;
  term: string;
  translation: string;
  languageCode: string;
  pronunciation?: string;
  example: string;
  exampleTranslation: string;
  category: VocabularyCategory;
}