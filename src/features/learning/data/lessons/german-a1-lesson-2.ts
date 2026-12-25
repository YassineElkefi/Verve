
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";

export const germanA1Lesson2: LessonContent = {
  id: "lesson-2",
  courseId: "german-a1",
  title: "Wie heißt du? Asking for names",
  unitTitle: "First steps",

  introduction:
    "Learn how to ask someone's name, introduce yourself and meet new people in German.",

  vocabulary: germanA1Vocabulary.filter(
    (item) =>
      item.courseId === "german-a1" &&
      item.lessonId === "lesson-2",
  ),

  explanations: [
    {
      title: "Wie heißt du?",
      subtitle: "Informal · Asking for a name",
      description:
        "Use this expression when asking someone you know, a friend or someone your age for their name.",
      example: "Hallo! Wie heißt du?",
    },
    {
      title: "Ich heiße ...",
      subtitle: "Introducing yourself",
      description:
        "Use this expression to tell someone your name. Replace the dots with your name.",
      example: "Ich heiße Anna.",
    },
    {
      title: "Wie heißen Sie?",
      subtitle: "Formal · Asking for a name",
      description:
        "This is the polite version of asking someone's name. Use Sie when speaking to strangers or in formal situations.",
      example: "Guten Tag! Wie heißen Sie?",
    },
    {
      title: "Mein Name ist ...",
      subtitle: "Introducing yourself",
      description:
        "Another way to introduce yourself. It is slightly more formal than Ich heiße.",
      example: "Mein Name ist Thomas.",
    },
    {
      title: "Freut mich!",
      subtitle: "Meeting someone",
      description:
        "Use this expression when meeting someone for the first time. It means Nice to meet you!",
      example: "Hallo, ich bin Anna. Freut mich!",
    },
    {
      title: "Ich bin ...",
      subtitle: "Introducing yourself",
      description:
        "You can also use Ich bin followed by your name to introduce yourself.",
      example: "Ich bin Peter.",
    },
  ],

  questions: [
    {
      prompt: 'What does "Wie heißt du?" mean?',
      options: [
        "How are you?",
        "What's your name?",
        "Where are you from?",
        "Goodbye",
      ],
      correct: 1,
      explanation:
        '"Wie heißt du?" is the informal way to ask someone their name.',
    },
    {
      prompt: 'How do you say "My name is Anna" in German?',
      options: [
        "Wie heißt Anna?",
        "Ich bin heißen Anna.",
        "Ich heiße Anna.",
        "Mein du Anna.",
      ],
      correct: 2,
      explanation:
        '"Ich heiße Anna" means "My name is Anna." The verb heißen is used when giving your name.',
    },
    {
      prompt: "You are meeting someone in a formal situation. What should you ask?",
      options: [
        "Wie heißt du?",
        "Wie heißen Sie?",
        "Tschüss!",
        "Ich bin gut.",
      ],
      correct: 1,
      explanation:
        '"Wie heißen Sie?" is the formal and polite way to ask someone\'s name.',
    },
    {
      prompt: 'What does "Freut mich!" mean?',
      options: [
        "Good morning!",
        "What's your name?",
        "Nice to meet you!",
        "See you tomorrow!",
      ],
      correct: 2,
      explanation:
        '"Freut mich!" is a common expression used when meeting someone for the first time.',
    },
    {
      prompt: 'Complete the sentence: "Mein Name ____ Anna."',
      options: ["bin", "heiße", "ist", "du"],
      correct: 2,
      explanation:
        '"Mein Name ist Anna" means "My name is Anna." The correct verb here is ist.',
    },
  ],

  reminder:
    "Remember the difference: du is informal, while Sie is formal. Use Wie heißt du? with friends and Wie heißen Sie? when speaking politely to someone you don't know.",

  completionMessage:
    "You can now ask someone's name, introduce yourself and choose between formal and informal expressions in German.",
};
