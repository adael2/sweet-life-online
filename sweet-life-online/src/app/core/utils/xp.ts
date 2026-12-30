/** Total XP needed to reach a level. Same as GameRules.XpForLevel in the API. */
export const xpForLevel = (level: number) => (level - 1) * (level - 1) * 100;

/** Percentage (0-100) of progress within the current level. */
export function levelProgress(totalXp: number, level: number): number {
  const base = xpForLevel(level);
  const span = xpForLevel(level + 1) - base;
  return Math.max(0, Math.min(100, Math.round(((totalXp - base) / span) * 100)));
}