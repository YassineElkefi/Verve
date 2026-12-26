export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface CourseLesson {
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
  lessons: CourseLesson[];
}

export interface CourseCurriculum {
  id: string;
  language: string;
  languageCode: string;
  flag: string;
  level: CefrLevel;
  title: string;
  description: string;
  units: CourseUnit[];
}

