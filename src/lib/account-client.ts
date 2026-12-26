import { achievementRepository } from "@/features/gamification/lib/achievement-repository";
import { progressRepository } from "@/features/progress/lib/progress-repository";
import { preferencesRepository } from "@/features/settings/lib/preferences-repository";

export function resetAccountData(): void {
  progressRepository.resetForAccountChange();
  preferencesRepository.resetForAccountChange();
  achievementRepository.resetForAccountChange();
}
