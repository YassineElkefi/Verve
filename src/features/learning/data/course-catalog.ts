import type { CefrLevel } from "@/features/learning/types/course";

export type { CefrLevel } from "@/features/learning/types/course";

export interface CatalogCourse {
  id: string;
  language: string;
  flag: string;
  level: CefrLevel;
  title: string;
  description: string;
  lessonCount: number;
  accent: string;
}

export const courseCatalog: CatalogCourse[] = [
  {
    id: "german-a1",
    language: "German",
    flag: "🇩🇪",
    level: "A1",
    title: "German for beginners",
    description: "Start with greetings, introductions and everyday conversations.",
    lessonCount: 20,
    accent: "#10b981",
  },
  {
    id: "german-a2",
    language: "German",
    flag: "🇩🇪",
    level: "A2",
    title: "German essentials",
    description: "Build confidence with routines, travel, shopping and past events.",
    lessonCount: 24,
    accent: "#14b8a6",
  },
  {
    id: "german-b1",
    language: "German",
    flag: "🇩🇪",
    level: "B1",
    title: "Everyday German",
    description: "Discuss experiences, opinions and plans in longer conversations.",
    lessonCount: 28,
    accent: "#38bdf8",
  },
  {
    id: "german-b2",
    language: "German",
    flag: "🇩🇪",
    level: "B2",
    title: "Confident German",
    description: "Understand complex ideas and express yourself with precision.",
    lessonCount: 32,
    accent: "#6366f1",
  },
  {
    id: "german-c1",
    language: "German",
    flag: "🇩🇪",
    level: "C1",
    title: "Advanced German",
    description: "Master nuanced language, formal writing and spontaneous speech.",
    lessonCount: 36,
    accent: "#a855f7",
  },
  {
    id: "german-c2",
    language: "German",
    flag: "🇩🇪",
    level: "C2",
    title: "German mastery",
    description: "Refine near-native fluency across academic and professional contexts.",
    lessonCount: 40,
    accent: "#ec4899",
  },
  {
    id: "spanish-a1",
    language: "Spanish",
    flag: "🇪🇸",
    level: "A1",
    title: "Spanish for beginners",
    description: "Meet people, navigate everyday situations and build core vocabulary.",
    lessonCount: 20,
    accent: "#f59e0b",
  },
  {
    id: "french-a1",
    language: "French",
    flag: "🇫🇷",
    level: "A1",
    title: "French for beginners",
    description: "Learn essential phrases for social and practical conversations.",
    lessonCount: 20,
    accent: "#3b82f6",
  },
  {
    id: "italian-a1",
    language: "Italian",
    flag: "🇮🇹",
    level: "A1",
    title: "Italian for beginners",
    description: "Build a warm, practical foundation for everyday Italian.",
    lessonCount: 20,
    accent: "#22c55e",
  },
  {
    id: "russian-a1",
    language: "Russian",
    flag: "🇷🇺",
    level: "A1",
    title: "Russian for beginners",
    description: "Learn Cyrillic, everyday phrases and practical first conversations.",
    lessonCount: 20,
    accent: "#60a5fa",
  },
  {
    id: "english-a1",
    language: "English",
    flag: "🇬🇧",
    level: "A1",
    title: "English for beginners",
    description: "Practice introductions, requests and essential daily language.",
    lessonCount: 20,
    accent: "#ef4444",
  },
];

