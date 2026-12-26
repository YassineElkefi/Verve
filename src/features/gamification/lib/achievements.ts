import type { LearningProgress } from "@/features/progress/types/progress";

export type AchievementMetric =
  | "lessons"
  | "unlockedWords"
  | "masteredWords"
  | "reviews"
  | "streak"
  | "xp";

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  category: string;
  metric: AchievementMetric;
  target: number;
  icon: "book" | "sparkles" | "brain" | "repeat" | "flame" | "zap";
}

export interface AchievementMetrics {
  lessons: number;
  unlockedWords: number;
  masteredWords: number;
  reviews: number;
  streak: number;
  xp: number;
}

export interface AchievementStatus extends AchievementDefinition {
  current: number;
  percentage: number;
  unlockedAt: string | null;
}

export interface UnlockedAchievement {
  id: string;
  unlockedAt: string;
}

export const ACHIEVEMENTS: readonly AchievementDefinition[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your first lesson.",
    category: "Lessons",
    metric: "lessons",
    target: 1,
    icon: "book",
  },
  {
    id: "dedicated-learner",
    name: "Dedicated Learner",
    description: "Complete 10 lessons.",
    category: "Lessons",
    metric: "lessons",
    target: 10,
    icon: "book",
  },
  {
    id: "word-collector",
    name: "Word Collector",
    description: "Unlock 50 vocabulary words.",
    category: "Vocabulary",
    metric: "unlockedWords",
    target: 50,
    icon: "sparkles",
  },
  {
    id: "memory-master",
    name: "Memory Master",
    description: "Master 25 vocabulary words.",
    category: "Vocabulary",
    metric: "masteredWords",
    target: 25,
    icon: "brain",
  },
  {
    id: "review-rookie",
    name: "Review Rookie",
    description: "Review 10 vocabulary cards.",
    category: "Revision",
    metric: "reviews",
    target: 10,
    icon: "repeat",
  },
  {
    id: "consistent",
    name: "Consistent",
    description: "Reach a 3-day learning streak.",
    category: "Streak",
    metric: "streak",
    target: 3,
    icon: "flame",
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "Reach a 7-day learning streak.",
    category: "Streak",
    metric: "streak",
    target: 7,
    icon: "flame",
  },
  {
    id: "rising-star",
    name: "Rising Star",
    description: "Earn 500 XP.",
    category: "XP",
    metric: "xp",
    target: 500,
    icon: "zap",
  },
];

export function getAchievementMetrics(
  progress: LearningProgress,
  unlockedWords: number,
  masteredWords: number,
  streak: number,
): AchievementMetrics {
  return {
    lessons: progress.completedLessons.length,
    unlockedWords,
    masteredWords,
    reviews: progress.activities.filter(
      (activity) => activity.type === "vocabulary_reviewed",
    ).length,
    streak,
    xp: progress.totalXp,
  };
}

export function getAchievementStatuses(
  metrics: AchievementMetrics,
  unlocked: readonly UnlockedAchievement[],
): AchievementStatus[] {
  const unlockedAtById = new Map(
    unlocked.map(({ id, unlockedAt }) => [id, unlockedAt]),
  );

  return ACHIEVEMENTS.map((achievement) => {
    const current = Math.max(0, metrics[achievement.metric]);

    return {
      ...achievement,
      current: Math.min(current, achievement.target),
      percentage: Math.min(100, (current / achievement.target) * 100),
      unlockedAt: unlockedAtById.get(achievement.id) ?? null,
    };
  });
}

export function getEligibleAchievementIds(
  metrics: AchievementMetrics,
): string[] {
  return ACHIEVEMENTS.filter(
    (achievement) => metrics[achievement.metric] >= achievement.target,
  ).map((achievement) => achievement.id);
}
