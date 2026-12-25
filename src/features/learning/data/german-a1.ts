export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number;
  type: "lesson" | "practice" | "review";
  status: "available" | "locked";
}

export interface CourseUnit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export const germanA1Course = {
  id: "german-a1",
  language: "German",
  flag: "🇩🇪",
  level: "A1",
  title: "German for beginners",
  description:
    "Build a solid foundation in German. Learn to introduce yourself, communicate in everyday situations, and understand simple conversations.",
  units: [
    {
      id: "unit-1",
      title: "First steps",
      description: "Greetings, introductions and basic expressions.",
      lessons: [
        {
          id: "lesson-1",
          title: "Hallo! Greetings and introductions",
          description: "Say hello, goodbye and introduce yourself.",
          duration: 10,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-2",
          title: "Wie heißt du? Asking for names",
          description: "Ask someone's name and introduce other people.",
          duration: 10,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-3",
          title: "The German alphabet",
          description: "Discover German letters and pronunciation.",
          duration: 12,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-4",
          title: "Numbers from 0 to 20",
          description: "Learn to count and recognize basic numbers.",
          duration: 10,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-5",
          title: "First steps review",
          description: "Practice everything from this unit.",
          duration: 8,
          type: "review",
          status: "available",
        },
      ],
    },
    {
      id: "unit-2",
      title: "About yourself",
      description: "Talk about your identity, nationality and languages.",
      lessons: [
        {
          id: "lesson-6",
          title: "Ich bin ... Introducing yourself",
          description: "Use simple sentences to describe yourself.",
          duration: 12,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-7",
          title: "Countries and nationalities",
          description: "Talk about where you come from.",
          duration: 12,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-8",
          title: "Welche Sprachen sprichst du?",
          description: "Talk about the languages you speak.",
          duration: 10,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-9",
          title: "Personal pronouns",
          description: "Learn ich, du, er, sie, es and more.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-10",
          title: "About yourself review",
          description: "Put your new skills into practice.",
          duration: 10,
          type: "review",
          status: "available",
        },
      ],
    },
    {
      id: "unit-3",
      title: "Everyday life",
      description: "Talk about your routine, family and daily activities.",
      lessons: [
        {
          id: "lesson-11",
          title: "Family and friends",
          description: "Learn vocabulary for people close to you.",
          duration: 12,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-12",
          title: "Days and time",
          description: "Talk about days, dates and simple times.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-13",
          title: "Daily routines",
          description: "Describe what you do every day.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-14",
          title: "Common verbs",
          description: "Discover important everyday German verbs.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-15",
          title: "Everyday life review",
          description: "Review vocabulary and sentence structures.",
          duration: 10,
          type: "review",
          status: "available",
        },
      ],
    },
    {
      id: "unit-4",
      title: "Around town",
      description: "Navigate places, shops and simple interactions.",
      lessons: [
        {
          id: "lesson-16",
          title: "Places in town",
          description: "Learn the names of common places.",
          duration: 12,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-17",
          title: "Asking for directions",
          description: "Ask where something is.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-18",
          title: "Food and drinks",
          description: "Learn essential food and drink vocabulary.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-19",
          title: "At a café",
          description: "Order something using simple German.",
          duration: 15,
          type: "lesson",
          status: "available",
        },
        {
          id: "lesson-20",
          title: "A1 first conversations",
          description: "Bring your first German conversations together.",
          duration: 15,
          type: "review",
          status: "available",
        },
      ],
    },
  ] satisfies CourseUnit[],
};