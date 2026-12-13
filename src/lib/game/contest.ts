import type { GameProfile } from "./progress";
import { localDay } from "./progress.ts";

export const contestPath = "/game/arcade/?khu=thi";
export function contestUrl(machine: string, level: number) {
  return contestPath + "&may=" + machine + "&man=" + (level + 1);
}

export function scoreKey(machine: string, index: number) {
  return "thpt:arcade:thi-" + machine + "-" + (index + 1);
}

// One best score per puzzle, stored alongside arcade results in v1 saves.
export function scoreChallenge(profile: GameProfile, machine: string, index: number, stars: 1 | 2 | 3, now: Date): GameProfile {
  const key = scoreKey(machine, index);
  const day = localDay(now);
  const previous = profile.arcade[key] ?? 0;
  if (profile.days[day] && previous >= stars) return profile;
  return {
    ...profile,
    days: { ...profile.days, [day]: true },
    arcade: { ...profile.arcade, [key]: Math.max(previous, stars) },
  };
}
