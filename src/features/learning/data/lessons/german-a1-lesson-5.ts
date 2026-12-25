
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";

const reviewWords = new Set([
  "Hallo",
  "Wie heißt du?",
  "Ich heiße ...",
  "Wie heißen Sie?",
  "J",
  "W",
  "Ä",
  "Ö",
  "Ü",
  "ß",
  "eins",
  "fünf",
  "zehn",
  "zwölf",
  "sechzehn",
  "siebzehn",
  "zwanzig",
]);

export const germanA1Lesson5: LessonContent = {
  id: "lesson-5",
  courseId: "german-a1",
  title: "First steps review",
  unitTitle: "First steps",

  introduction:
    "It's time to put everything together! Review greetings, introductions, the German alphabet and numbers from zero to twenty. Take your time, recall what you've learned and see how much progress you've made.",

  vocabulary: germanA1Vocabulary.filter(
    (item) =>
      item.courseId === "german-a1" &&
      ["lesson-1", "lesson-2", "lesson-3", "lesson-4"].includes(
        item.lessonId,
      ) &&
      reviewWords.has(item.german),
  ),

  explanations: [
    {
      title: "Greetings and introductions",
      subtitle: "Say hello and introduce yourself",
      description:
        "Use Hallo for a friendly, informal greeting. Guten Morgen, Guten Tag and Guten Abend are useful greetings throughout the day. To introduce yourself, say Ich heiße ... or Mein Name ist ...",
      example:
        "Hallo! Ich heiße Anna. Freut mich! — Hello! My name is Anna. Nice to meet you!",
    },
    {
      title: "Formal and informal German",
      subtitle: "Du or Sie?",
      description:
        "Use Wie heißt du? when speaking informally to friends, family or people you know well. Use Wie heißen Sie? in formal situations, for example when speaking to someone you don't know or in a professional setting.",
      example:
        "Informal: Wie heißt du? — What's your name?\nFormal: Wie heißen Sie? — What's your name?",
    },
    {
      title: "The German alphabet",
      subtitle: "Remember the important differences",
      description:
        "German uses 26 basic letters, with three additional vowel characters called umlauts: Ä, Ö and Ü. The letter J sounds like the English Y, W sounds like the English V, and V often sounds like F in native German words. The character ß represents the same sound as ss.",
      example:
        "J = Y sound\nW = V sound\nV = often F sound\nß = ss sound",
    },
    {
      title: "Numbers from 0 to 20",
      subtitle: "Count and recognize patterns",
      description:
        "Most numbers from thirteen to nineteen combine a unit with zehn. Remember the two special spellings: sechzehn (16) and siebzehn (17). Twenty is zwanzig.",
      example:
        "13 = dreizehn\n16 = sechzehn\n17 = siebzehn\n20 = zwanzig",
    },
    {
      title: "Put everything together",
      subtitle: "Use German in everyday situations",
      description:
        "You can now greet someone, introduce yourself, spell simple words and use basic numbers. Try combining these skills in short conversations.",
      example:
        "Hallo! Ich heiße Max. Ich bin zwanzig Jahre alt. — Hello! My name is Max. I am twenty years old.",
    },
  ],

  questions: [
    {
      prompt: 'Which greeting means "Good morning"?',
      options: [
        "Guten Abend",
        "Guten Morgen",
        "Auf Wiedersehen",
        "Tschüss",
      ],
      correct: 1,
      explanation:
        "Guten Morgen means Good morning. Guten Abend means Good evening.",
    },
    {
      prompt: 'How do you ask a friend "What is your name?"',
      options: [
        "Wie heißen Sie?",
        "Wie heißt du?",
        "Ich heiße ...",
        "Mein Name ist ...",
      ],
      correct: 1,
      explanation:
        "Wie heißt du? is the informal way to ask someone's name.",
    },
    {
      prompt: 'What does "Freut mich!" mean?',
      options: [
        "Good morning!",
        "See you later!",
        "Nice to meet you!",
        "What's your name?",
      ],
      correct: 2,
      explanation:
        "Freut mich! is a common expression meaning Nice to meet you!",
    },
    {
      prompt: "Which German letter sounds like the English Y?",
      options: ["V", "W", "J", "Z"],
      correct: 2,
      explanation:
        "The German letter J is called Jot and sounds like the English Y.",
    },
    {
      prompt: "Which set contains all three German umlauts?",
      options: [
        "Ä, Ö and Ü",
        "A, E and I",
        "Ä, ß and Ü",
        "Ö, W and Z",
      ],
      correct: 0,
      explanation:
        "The three German umlauts are Ä, Ö and Ü.",
    },
    {
      prompt: 'What does the German character "ß" represent?',
      options: [
        "A hard K sound",
        "An ss sound",
        "A Z sound",
        "A W sound",
      ],
      correct: 1,
      explanation:
        "Eszett (ß) represents the same sound as ss.",
    },
    {
      prompt: 'How do you say "eleven" in German?',
      options: ["Elf", "Eins", "Zwölf", "Zehn"],
      correct: 0,
      explanation: "Elf means eleven.",
    },
    {
      prompt: 'Which spelling is correct for "sixteen"?',
      options: [
        "Sechszehn",
        "Sechzehn",
        "Sechszig",
        "Sechsieben",
      ],
      correct: 1,
      explanation:
        "Sechzehn is correct. The final s in sechs is dropped.",
    },
    {
      prompt: 'What is the German word for "twenty"?',
      options: ["Zwölf", "Zehn", "Zwanzig", "Zwei"],
      correct: 2,
      explanation: "Zwanzig means twenty.",
    },
    {
      prompt: 'What does "Ich bin zwanzig Jahre alt" mean?',
      options: [
        "My name is twenty.",
        "I have twenty books.",
        "I am twenty years old.",
        "It is twenty o'clock.",
      ],
      correct: 2,
      explanation:
        "Ich bin zwanzig Jahre alt means I am twenty years old.",
    },
  ],

  reminder:
    "Before finishing, remember the essentials: du is informal and Sie is formal; J sounds like Y; W sounds like V; Ä, Ö and Ü are umlauts; ß represents ss; and the special number spellings are sechzehn and siebzehn.",

  completionMessage:
    "Excellent work! You've completed your first German learning unit. You can now greet people, introduce yourself, recognize the German alphabet and count from zero to twenty. You're ready for the next stage of your German journey!",
};
