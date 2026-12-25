import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";

export const germanA1Lesson3: LessonContent = {
  id: "lesson-3",
  courseId: "german-a1",
  title: "The German alphabet",
  unitTitle: "First steps",
  introduction:
    "Discover the 26 letters of the German alphabet, learn how to pronounce them and explore the special characters that make German unique.",

  vocabulary: germanA1Vocabulary.filter(
    (item) =>
      item.courseId === "german-a1" &&
      item.lessonId === "lesson-3",
  ),

  explanations: [
    {
      title: "The German alphabet",
      subtitle: "26 familiar letters",
      description:
        "German uses the same 26 basic letters as English, but many letter names sound different. Pay special attention to J, V, W and Z.",
      example:
        "J sounds like the English Y, V is called Fau, W is called Veh, and Z is called Tsett.",
    },
    {
      title: "German vowels",
      subtitle: "A, E, I, O and U",
      description:
        "German vowels have clear, consistent sounds. A is pronounced ah, E is pronounced eh, I is pronounced ee, O is pronounced oh, and U is pronounced oo.",
      example: "A wie Apfel. I wie Insel. U wie Uhr.",
    },
    {
      title: "The umlauts: Ä, Ö and Ü",
      subtitle: "Three special vowel characters",
      description:
        "German has three additional vowel characters called umlauts. Ä sounds similar to the vowel in 'bed'. For Ö, shape your lips as if saying O while trying to say E. For Ü, shape your lips as if saying U while trying to say EE.",
      example: "Ä wie Äpfel. Ö wie Österreich. Ü wie über.",
    },
    {
      title: "The Eszett: ß",
      subtitle: "The sharp S",
      description:
        "The character ß is called Eszett or sharp S. It represents an 'ss' sound. It is not a separate letter of the basic 26-letter alphabet, but it is an important part of German spelling.",
      example: "Straße means street. The ß sounds like a double S.",
    },
    {
      title: "Spelling words in German",
      subtitle: "Buchstabieren",
      description:
        "When spelling a word, pronounce each letter separately using its German letter name. This is useful when giving your name, email address or other personal information.",
      example: "Anna: A – N – N – A.",
    },
  ],

  questions: [
    {
      prompt: "How is the German letter W pronounced?",
      options: ["weh", "veh", "fau", "yot"],
      correct: 1,
      explanation:
        "The German letter W is called Veh. Its name begins with a V-like sound.",
    },
    {
      prompt: "Which German letter is pronounced like the English Y sound?",
      options: ["J", "V", "Z", "X"],
      correct: 0,
      explanation:
        "The German letter J is called Yot and sounds like the English Y.",
    },
    {
      prompt: "Which three characters are German umlauts?",
      options: [
        "Ä, Ö and Ü",
        "A, O and U",
        "Ä, ß and Ü",
        "Ö, W and Ü",
      ],
      correct: 0,
      explanation:
        "The three German umlaut characters are Ä, Ö and Ü.",
    },
    {
      prompt: 'What sound does the character "ß" represent?',
      options: [
        "A hard K sound",
        "A double S sound",
        "A Z sound",
        "A soft G sound",
      ],
      correct: 1,
      explanation:
        "The Eszett (ß) represents the same sound as ss, as in Straße.",
    },
    {
      prompt: 'How do you spell "Anna" using German letter names?',
      options: [
        "A – M – M – A",
        "A – N – N – A",
        "E – N – N – E",
        "A – H – H – A",
      ],
      correct: 1,
      explanation:
        "Anna is spelled A – N – N – A. Each letter is pronounced using its German letter name.",
    },
    {
      prompt: "How many basic letters are in the German alphabet?",
      options: ["24", "26", "29", "30"],
      correct: 1,
      explanation:
        "The basic German alphabet has 26 letters. Ä, Ö, Ü and ß are additional characters used in German.",
    },
  ],

  reminder:
    "Remember these important differences: J sounds like English Y, W sounds like English V, and V often sounds like English F in native German words. The umlauts Ä, Ö and Ü are distinct characters, and ß represents the same sound as ss.",

  completionMessage:
    "You now know the German alphabet, its letter names and the special characters used in German spelling. You're ready to start spelling simple German words!",
};