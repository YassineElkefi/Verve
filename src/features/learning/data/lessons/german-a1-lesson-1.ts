
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";

export const germanA1Lesson1: LessonContent = {
  id: "lesson-1",
  courseId: "german-a1",
  title: "Hallo! Greetings and introductions",
  unitTitle: "First steps",
  introduction:
    "Learn how to greet people in German and understand when to use formal and informal expressions.",

  vocabulary: germanA1Vocabulary.filter(
    (item) =>
      item.courseId === "german-a1" &&
      item.lessonId === "lesson-1",
  ),

  explanations: [
    {
      title: "Hallo",
      subtitle: "Informal · Any time",
      description:
        "A friendly and common greeting. Use it with friends, family and people you know.",
      example: "Hallo, Anna!",
    },
    {
      title: "Guten Morgen",
      subtitle: "Morning",
      description:
        "Used in the morning, generally until around midday.",
      example: "Guten Morgen, Herr Müller.",
    },
    {
      title: "Guten Tag",
      subtitle: "Formal · During the day",
      description:
        "A polite daytime greeting, especially useful when meeting someone you don't know.",
      example: "Guten Tag!",
    },
    {
      title: "Guten Abend",
      subtitle: "Evening",
      description: "Used to greet someone in the evening.",
      example: "Guten Abend, Frau Schmidt.",
    },
    {
      title: "Tschüss / Auf Wiedersehen",
      subtitle: "Goodbye",
      description:
        "Tschüss is informal. Auf Wiedersehen is more formal.",
      example: "Tschüss! Bis bald!",
    },
  ],

  questions: [
    {
      prompt: 'What does "Guten Morgen" mean?',
      options: ["Good evening", "Good morning", "Goodbye", "Good night"],
      correct: 1,
      explanation:
        '"Guten Morgen" is used to greet someone in the morning. Morgen means morning.',
    },
    {
      prompt: 'Which expression means "Goodbye" in a formal situation?',
      options: ["Hallo", "Tschüss", "Auf Wiedersehen", "Guten Tag"],
      correct: 2,
      explanation:
        '"Auf Wiedersehen" is the formal way to say goodbye. Tschüss is more casual.',
    },
    {
      prompt: "You meet a friend. What is the most natural greeting?",
      options: ["Auf Wiedersehen", "Hallo", "Guten Abend", "Danke"],
      correct: 1,
      explanation:
        '"Hallo" is a friendly, everyday greeting. It works in most casual situations.',
    },
    {
      prompt: 'Complete the expression: "Guten ____" (Good evening)',
      options: ["Morgen", "Tag", "Abend", "Nacht"],
      correct: 2,
      explanation:
        '"Guten Abend" means good evening. "Gute Nacht" is usually said when someone is going to sleep.',
    },
  ],

  completionMessage:
    "You now know several everyday German greetings and when to use them.",
  reminder:
    'In German, formal greetings often use titles and surnames. For example, "Guten Tag, Herr Müller." With friends, simply saying "Hallo!" is perfectly natural.',
};
