
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";

export const germanA1Lesson4: LessonContent = {
  id: "lesson-4",
  courseId: "german-a1",
  title: "Numbers from 0 to 20",
  unitTitle: "First steps",

  introduction:
    "Learn to count from zero to twenty in German. Discover number patterns, remember a few special spellings and start using numbers in everyday situations.",

  vocabulary: germanA1Vocabulary.filter(
    (item) =>
      item.courseId === "german-a1" &&
      item.lessonId === "lesson-4",
  ),

  explanations: [
    {
      title: "Numbers from 0 to 12",
      subtitle: "Learn the foundations",
      description:
        "The first thirteen numbers are mostly unique words, so it's important to become familiar with each one. Listen carefully to their pronunciation and practise counting aloud.",
      example:
        "null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf.",
    },
    {
      title: "Numbers from 13 to 19",
      subtitle: "A useful pattern",
      description:
        "Most numbers from 13 to 19 are formed by combining the unit number with zehn (ten). For example, drei + zehn becomes dreizehn. There are two important spelling exceptions: sechs becomes sechzehn, and sieben becomes siebzehn.",
      example:
        "dreizehn (13), vierzehn (14), fünfzehn (15), sechzehn (16), siebzehn (17).",
    },
    {
      title: "The number 20",
      subtitle: "Zwanzig",
      description:
        "The German word for twenty is zwanzig. Unlike the numbers from 13 to 19, it does not follow the same formation pattern.",
      example: "zwanzig = twenty (20).",
    },
    {
      title: "Using numbers in everyday life",
      subtitle: "Age, prices and quantities",
      description:
        "Numbers are useful when talking about your age, shopping, counting objects and telling the time. In German, you can use a number directly before a noun to describe a quantity.",
      example:
        "Ich bin zwanzig Jahre alt. — I am twenty years old.\nIch habe drei Bücher. — I have three books.",
    },
    {
      title: "Pay attention to special spellings",
      subtitle: "Sechzehn and siebzehn",
      description:
        "Remember that sechzehn does not contain the full word sechs, and siebzehn does not contain the full word sieben. These shortened forms are important exceptions to the general pattern.",
      example: "sechs → sechzehn\nsieben → siebzehn",
    },
  ],

  questions: [
    {
      prompt: 'What is the German word for "eight"?',
      options: ["Neun", "Acht", "Elf", "Sieben"],
      correct: 1,
      explanation:
        "Acht means eight. Neun is nine, elf is eleven and sieben is seven.",
    },
    {
      prompt: 'How do you say "twelve" in German?',
      options: ["Zehn", "Zwölf", "Zwanzig", "Elf"],
      correct: 1,
      explanation: "Zwölf is the German word for twelve.",
    },
    {
      prompt: 'What is the correct spelling of "sixteen"?',
      options: ["Sechszehn", "Sechzehn", "Sechszig", "Sechsieben"],
      correct: 1,
      explanation:
        "The correct spelling is sechzehn. The final s in sechs is dropped.",
    },
    {
      prompt: 'How do you say "seventeen" in German?',
      options: ["Siebzehn", "Siebenzehn", "Siebzig", "Sieben"],
      correct: 0,
      explanation:
        "Siebzehn is the correct spelling. The final en in sieben is dropped.",
    },
    {
      prompt: 'What does "zwanzig" mean?',
      options: ["Twelve", "Two", "Twenty", "Ten"],
      correct: 2,
      explanation: "Zwanzig means twenty.",
    },
    {
      prompt: 'Complete the sequence: dreizehn, vierzehn, ...',
      options: ["Sechzehn", "Fünfzehn", "Zwölf", "Siebzehn"],
      correct: 1,
      explanation:
        "Fünfzehn means fifteen and comes after vierzehn.",
    },
  ],

  reminder:
    "Remember the two spelling exceptions: sechzehn (16), not sechszehn, and siebzehn (17), not siebenzehn. Also, zwanzig means twenty.",

  completionMessage:
    "Fantastic! You can now count from zero to twenty in German and use numbers in simple everyday situations. Keep practising until the numbers come naturally!",
};
