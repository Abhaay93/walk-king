export type WalkEntry = { date: string; km: number };

export type GameState = {
  targetKm: number;
  targetDays: number;
  startDate: string;
  entries: WalkEntry[];
  defeatedBosses: number[]; // km thresholds
  unlockedAchievements: string[];
  lastLevel: number;
};

export const STORAGE_KEY = "walking-rpg-state-v1";

export const TITLES: { min: number; name: string }[] = [
  { min: 1, name: "Beginner Walker" },
  { min: 10, name: "Path Seeker" },
  { min: 20, name: "Road Warrior" },
  { min: 35, name: "Marathon Beast" },
  { min: 50, name: "Legend" },
];

export const LOCATIONS: { km: number; name: string; emoji: string }[] = [
  { km: 0, name: "Mumbai", emoji: "🌆" },
  { km: 100, name: "Pune", emoji: "🏙️" },
  { km: 300, name: "Goa", emoji: "🌴" },
  { km: 700, name: "Delhi", emoji: "🕌" },
  { km: 1111, name: "Himalaya — Final Boss", emoji: "🏔️" },
];

export const BOSSES: { km: number; name: string; emoji: string; hp: number; color: string }[] = [
  { km: 100, name: "Lazy Demon", emoji: "😈", hp: 100, color: "#ff5de6" },
  { km: 300, name: "Procrastination Titan", emoji: "👹", hp: 300, color: "#ff8c5d" },
  { km: 700, name: "Exhaustion King", emoji: "💀", hp: 700, color: "#5d8cff" },
  { km: 1111, name: "Himalaya Guardian", emoji: "🐉", hp: 1111, color: "#5dffb0" },
];

export type Achievement = {
  id: string;
  name: string;
  desc: string;
  emoji: string;
  check: (s: GameState, total: number) => boolean;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first10", name: "First Steps", desc: "Walk 10 KM total", emoji: "👣", check: (_s, t) => t >= 10 },
  { id: "first100", name: "Century Walker", desc: "Reach 100 KM", emoji: "💯", check: (_s, t) => t >= 100 },
  { id: "first500", name: "Halfway Hero", desc: "Reach 500 KM", emoji: "⚡", check: (_s, t) => t >= 500 },
  { id: "streak7", name: "Week Warrior", desc: "7 day streak", emoji: "🔥", check: (s) => streakOf(s.entries) >= 7 },
  { id: "streak30", name: "Unstoppable", desc: "30 day streak", emoji: "🌟", check: (s) => streakOf(s.entries) >= 30 },
  { id: "big15", name: "Marathon Day", desc: "Walk 15 KM in one day", emoji: "🏃", check: (s) => s.entries.some((e) => e.km >= 15) },
  { id: "big25", name: "Iron Legs", desc: "Walk 25 KM in one day", emoji: "🦾", check: (s) => s.entries.some((e) => e.km >= 25) },
];

export const QUOTES = [
  "Every step is a victory against your past self.",
  "The path of legends begins with a single footprint.",
  "Pain is temporary. Glory is permanent.",
  "You don't rise to the level of your goals — you fall to the level of your systems.",
  "Discipline is the bridge between dreams and reality.",
  "Walk like the world is watching your legend unfold.",
  "The mountain doesn't care how you feel. Climb anyway.",
  "Today's KM is tomorrow's regret avoided.",
];

export function totalKm(s: GameState): number {
  return s.entries.reduce((a, e) => a + e.km, 0);
}

export function xpFromKm(km: number): number {
  return Math.floor(km * 10);
}

export function levelFromXp(xp: number): { level: number; xpInLevel: number; xpForNext: number } {
  // Quadratic curve: level n requires 100 * n * (n+1) / 2 XP cumulative
  let level = 1;
  while (100 * level * (level + 1) * 0.5 <= xp) level++;
  const prevTotal = 100 * (level - 1) * level * 0.5;
  const nextTotal = 100 * level * (level + 1) * 0.5;
  return { level, xpInLevel: xp - prevTotal, xpForNext: nextTotal - prevTotal };
}

export function titleFor(level: number): string {
  let t = TITLES[0].name;
  for (const x of TITLES) if (level >= x.min) t = x.name;
  return t;
}

export function currentLocation(total: number) {
  let cur = LOCATIONS[0];
  for (const l of LOCATIONS) if (total >= l.km) cur = l;
  return cur;
}

export function nextLocation(total: number) {
  return LOCATIONS.find((l) => l.km > total) ?? null;
}

export function currentBoss(total: number, defeated: number[]) {
  return BOSSES.find((b) => !defeated.includes(b.km)) ?? null;
}

export function streakOf(entries: WalkEntry[]): number {
  if (entries.length === 0) return 0;
  const days = new Set(entries.filter((e) => e.km > 0).map((e) => e.date));
  let streak = 0;
  const d = new Date();
  // Allow today missing — count starting from today or yesterday
  if (!days.has(toISO(d))) d.setDate(d.getDate() - 1);
  while (days.has(toISO(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function toISO(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function daysElapsed(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  return Math.max(1, Math.ceil((+now - +start) / 86400000) + 1);
}

export function defaultState(): GameState {
  return {
    targetKm: 0,
    targetDays: 0,
    startDate: toISO(new Date()),
    entries: [],
    defeatedBosses: [],
    unlockedAchievements: [],
    lastLevel: 1,
  };
}