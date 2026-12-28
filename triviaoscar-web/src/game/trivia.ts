import { QUESTIONS } from "./bank";

export type CategoryId =
  | "general" | "history" | "geography" | "science" | "sport" | "music"
  | "screen" | "business" | "politics" | "food" | "celebrity" | "nature" | "literature"
  | "art" | "mythology" | "britain" | "words" | "technology" | "gaming" | "space"
  | "transport" | "inventions";

export interface CategoryDef { id: CategoryId; title: string; short: string; color: string }

const ALL_CATEGORIES: CategoryDef[] = [
  { id: "general", title: "General Knowledge", short: "General", color: "#0FB5A6" },
  { id: "history", title: "History", short: "History", color: "#D98E04" },
  { id: "geography", title: "Geography", short: "Geography", color: "#F0474C" },
  { id: "science", title: "Science", short: "Science", color: "#1E95E0" },
  { id: "sport", title: "Sport", short: "Sport", color: "#73B504" },
  { id: "music", title: "Music", short: "Music", color: "#EC2F7B" },
  { id: "screen", title: "Movies & TV", short: "Movies & TV", color: "#8250D6" },
  { id: "business", title: "Business", short: "Business", color: "#05A45A" },
  { id: "politics", title: "Politics", short: "Politics", color: "#5566E8" },
  { id: "food", title: "Food & Drink", short: "Food", color: "#F2711C" },
  { id: "celebrity", title: "Celebrity & Entertainment", short: "Celebrity", color: "#D6489C" },
  { id: "nature", title: "Nature & Animals", short: "Nature", color: "#3E9E5C" },
  { id: "literature", title: "Books & Literature", short: "Books", color: "#A8663B" },
  { id: "art", title: "Art & Design", short: "Art", color: "#C0447A" },
  { id: "mythology", title: "Myths & Legends", short: "Myths", color: "#8A6FD1" },
  { id: "britain", title: "British Life", short: "Britain", color: "#C8373F" },
  { id: "words", title: "Words & Language", short: "Words", color: "#2F8F9D" },
  { id: "technology", title: "Technology", short: "Tech", color: "#3D7BD9" },
  { id: "gaming", title: "Video Games", short: "Gaming", color: "#9A4FC4" },
  { id: "space", title: "Space", short: "Space", color: "#4656A8" },
  { id: "transport", title: "Cars & Transport", short: "Transport", color: "#C76A1E" },
  { id: "inventions", title: "Inventions & Discoveries", short: "Inventions", color: "#B38B12" },
];
/** Only categories that already have questions are offered. */
export const CATEGORIES: CategoryDef[] = ALL_CATEGORIES.filter((c) => QUESTIONS.some((q) => q.category === c.id));
export const categoryById = (id: CategoryId): CategoryDef =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export type GameModeId = "classic" | "endless" | "daily" | "survival";
export interface ModeDef { id: GameModeId; title: string; rules: string; color: string; limit: number | null }
export const MODES: ModeDef[] = [
  { id: "classic", title: "Classic", rules: "10 questions, easy to hard", color: "#E0A11B", limit: 10 },
  { id: "endless", title: "Endless", rules: "One wrong answer ends it", color: "#7B3FD1", limit: null },
  { id: "daily", title: "Daily Challenge", rules: "Tonight's 10, one attempt", color: "#F4C453", limit: 10 },
  { id: "survival", title: "Survival", rules: "Three lives, faster clock", color: "#EE4245", limit: null },
];
export const modeById = (id: GameModeId): ModeDef => MODES.find((m) => m.id === id) ?? MODES[0];

export interface Question {
  id: string; category: CategoryId; difficulty: number;
  text: string; answers: string[]; explanation: string;
}
export interface PresentedQuestion { question: Question; options: string[]; correctIndex: number }

/* ---------------- Rules ---------------- */
export const BASE_TIME = 15;
export const SURVIVAL_LIVES = 3;
export const basePoints = (difficulty: number): number => 50 + difficulty * 50;
export const speedBonus = (remaining: number, limit: number): number =>
  Math.round(100 * Math.max(0, Math.min(1, remaining / limit)));
export const streakBonus = (streak: number): number => Math.min(Math.max(streak - 1, 0), 6) * 25;
export const survivalLevel = (answered: number): number => Math.floor(answered / 4) + 1;
export function timeLimitFor(mode: GameModeId, answered: number): number {
  if (mode !== "survival") return BASE_TIME;
  const level = survivalLevel(answered);
  return Math.max(8, BASE_TIME - Math.max(0, level - 3));
}
export function difficultyFor(mode: GameModeId, index: number): number {
  switch (mode) {
    case "classic": case "daily": return index < 4 ? 1 : index < 7 ? 2 : 3;
    case "endless": return index < 5 ? 1 : index < 12 ? 2 : 3;
    case "survival": { const l = survivalLevel(index); return l === 1 ? 1 : l <= 3 ? 2 : 3; }
  }
}

/* ---------------- Random helpers ---------------- */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function present(q: Question, rand: () => number): PresentedQuestion {
  const options = shuffle(q.answers, rand);
  return { question: q, options, correctIndex: options.indexOf(q.answers[0]) };
}

export function dayKey(date: Date): string {
  const p = (n: number): string => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}
export function dayNumber(date: Date): number {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(utc / 86_400_000);
}

/** The same ten questions for everyone on a given date. */
export function dailySet(date: Date, questionBank: readonly Question[] = QUESTIONS): PresentedQuestion[] {
  const day = dayNumber(date);
  const rand = mulberry32(day * 2654435761 + 97);
  const picked: Question[] = [];
  for (const [difficulty, count] of [[1, 4], [2, 3], [3, 3]] as const) {
    const pool = shuffle(questionBank.filter((q) => q.difficulty === difficulty), mulberry32(difficulty * 7919 + 13));
    if (pool.length === 0) continue;
    const start = (day * count) % pool.length;
    for (let i = 0; i < count; i++) picked.push(pool[(start + i) % pool.length]);
  }
  return picked.map((q) => present(q, rand));
}

const pickOne = <T,>(list: readonly T[]): T | undefined => list[Math.floor(Math.random() * list.length)];

/**
 * Never-seen questions always come first. Only when the chosen categories are used up
 * does a question come back, starting with the ones seen longest ago.
 * `seen` is ordered oldest first.
 */
export function nextQuestion(
  mode: GameModeId, index: number, categories: ReadonlySet<CategoryId>,
  used: ReadonlySet<string>, seen: readonly string[], questionBank: readonly Question[] = QUESTIONS,
): PresentedQuestion | null {
  const inCats = questionBank.filter((q) => categories.has(q.category));
  let available = inCats.filter((q) => !used.has(q.id));
  if (available.length === 0) available = inCats;
  const lastSeen = new Map(seen.map((id, i) => [id, i] as const));
  let pool = available.filter((q) => !lastSeen.has(q.id));
  if (pool.length === 0) {
    const oldest = [...available].sort((a, b) => (lastSeen.get(a.id) ?? 0) - (lastSeen.get(b.id) ?? 0));
    pool = oldest.slice(0, Math.max(1, Math.ceil(oldest.length / 4)));
  }
  const wanted = difficultyFor(mode, index);
  const level = pool.filter((q) => q.difficulty === wanted);
  if (level.length > 0) pool = level;
  // Pick a category first, avoiding ones already used in this game, so games stay varied.
  const usedCount = new Map<CategoryId, number>();
  for (const q of questionBank) if (used.has(q.id)) usedCount.set(q.category, (usedCount.get(q.category) ?? 0) + 1);
  const cats = [...new Set(pool.map((q) => q.category))];
  const fewest = Math.min(...cats.map((c) => usedCount.get(c) ?? 0));
  const category = pickOne(cats.filter((c) => (usedCount.get(c) ?? 0) === fewest));
  const chosen = pickOne(pool.filter((q) => q.category === category));
  return chosen ? present(chosen, Math.random) : null;
}

/** Moves a question to the newest end of the seen history. */
export function markSeen(input: PlayerData, id: string): PlayerData {
  if (input.seenIDs[input.seenIDs.length - 1] === id) return input;
  return { ...input, seenIDs: [...input.seenIDs.filter((s) => s !== id), id] };
}

/** Upgrades data saved by earlier versions of the game. */
export function migrateData(data: PlayerData): PlayerData {
  const seenIDs = data.seenIDs.length > 0 ? data.seenIDs : [...new Set(data.recentIDs ?? [])];
  // Players who had all 11 original categories mixed should get the new ones too.
  const hadAll = data.catVersion < 2 && data.selected.length >= 11;
  const selected = hadAll ? CATEGORIES.map((c) => c.id) : data.selected;
  return { ...data, seenIDs, selected, catVersion: 2, recentIDs: [] };
}

/* ---------------- Achievements ---------------- */
export type AchievementId =
  | "debut" | "quickThinker" | "hotStreak" | "unstoppable" | "perfectTen" | "bigScore"
  | "marathon" | "survivor" | "dailyDebut" | "threeNights" | "fullWeek" | "century" | "scholar" | "allRounder";
export interface AchievementDef { id: AchievementId; title: string; detail: string; goal: number }
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "debut", title: "Opening Night", detail: "Finish your first game", goal: 1 },
  { id: "quickThinker", title: "Quick Thinker", detail: "5 correct answers within 3 seconds in one game", goal: 5 },
  { id: "hotStreak", title: "Hot Streak", detail: "Answer 5 in a row", goal: 5 },
  { id: "unstoppable", title: "Unstoppable", detail: "Answer 10 in a row", goal: 10 },
  { id: "perfectTen", title: "Perfect Ten", detail: "Score 10/10 in Classic or Daily", goal: 10 },
  { id: "bigScore", title: "Headliner", detail: "Score 2,000 points in one game", goal: 2000 },
  { id: "marathon", title: "Marathon Mind", detail: "20 correct in one Endless run", goal: 20 },
  { id: "survivor", title: "Survivor", detail: "Reach level 5 in Survival", goal: 5 },
  { id: "dailyDebut", title: "Tonight's Guest", detail: "Finish a Daily Challenge", goal: 1 },
  { id: "threeNights", title: "Encore", detail: "Play 3 days in a row", goal: 3 },
  { id: "fullWeek", title: "Full Week Run", detail: "Play 7 days in a row", goal: 7 },
  { id: "century", title: "Century", detail: "100 correct answers", goal: 100 },
  { id: "scholar", title: "Scholar", detail: "500 correct answers", goal: 500 },
  { id: "allRounder", title: "All-Rounder", detail: "A correct answer in all 22 categories", goal: 22 },
];
export const achievementById = (id: AchievementId): AchievementDef =>
  ACHIEVEMENTS.find((a) => a.id === id) ?? ACHIEVEMENTS[0];

/* ---------------- Saved player data ---------------- */
export interface Tally { answered: number; correct: number }
export interface ScoreEntry { id: string; mode: GameModeId; score: number; correct: number; answered: number; date: string }
export interface DailyRecord { score: number; marks: boolean[] }
export interface PlayerData {
  gamesPlayed: number;
  totals: Tally; totalSeconds: number; bestStreak: number;
  bestEndlessRun: number; bestSurvivalLevel: number;
  byCategory: Partial<Record<CategoryId, Tally>>;
  scores: ScoreEntry[];
  daily: Record<string, DailyRecord>;
  playDays: string[];
  unlocked: Partial<Record<AchievementId, string>>;
  progress: Partial<Record<AchievementId, number>>;
  recentIDs: string[];
  seenIDs: string[];
  catVersion: number;
  selected: CategoryId[];
  soundOn: boolean; hapticsOn: boolean;
}
export function emptyData(): PlayerData {
  return {
    gamesPlayed: 0, totals: { answered: 0, correct: 0 }, totalSeconds: 0, bestStreak: 0,
    bestEndlessRun: 0, bestSurvivalLevel: 0, byCategory: {}, scores: [], daily: {},
    playDays: [], unlocked: {}, progress: {}, recentIDs: [], seenIDs: [], catVersion: 2,
    selected: CATEGORIES.map((c) => c.id), soundOn: true, hapticsOn: true,
  };
}
export const cloneData = (d: PlayerData): PlayerData => JSON.parse(JSON.stringify(d)) as PlayerData;

export function dayStreak(data: PlayerData, on: Date = new Date()): number {
  const has = (d: Date): boolean => data.playDays.includes(dayKey(d));
  const day = new Date(on); day.setHours(0, 0, 0, 0);
  if (!has(day)) day.setDate(day.getDate() - 1);
  let count = 0;
  while (has(day)) { count++; day.setDate(day.getDate() - 1); }
  return count;
}

function applyUnlock(data: PlayerData, values: Partial<Record<AchievementId, number>>): AchievementId[] {
  const newly: AchievementId[] = [];
  for (const a of ACHIEVEMENTS) {
    const v = values[a.id];
    if (v === undefined || data.unlocked[a.id]) continue;
    data.progress[a.id] = Math.max(data.progress[a.id] ?? 0, v);
    if (v >= a.goal) { data.unlocked[a.id] = new Date().toISOString(); newly.push(a.id); }
  }
  return newly;
}

export function achievementProgress(data: PlayerData, id: AchievementId): number {
  const def = achievementById(id);
  if (data.unlocked[id]) return def.goal;
  return Math.min(data.progress[id] ?? 0, def.goal);
}

export interface RecordResult { data: PlayerData; unlocked: AchievementId[] }
export function recordAnswer(
  input: PlayerData, q: Question, correct: boolean, seconds: number, streak: number, fastCorrect: number,
): RecordResult {
  const data = cloneData(input);
  data.totals.answered += 1;
  if (correct) data.totals.correct += 1;
  data.totalSeconds += seconds;
  const tally = data.byCategory[q.category] ?? { answered: 0, correct: 0 };
  tally.answered += 1;
  if (correct) tally.correct += 1;
  data.byCategory[q.category] = tally;
  data.bestStreak = Math.max(data.bestStreak, streak);
  const today = dayKey(new Date());
  if (!data.playDays.includes(today)) data.playDays.push(today);
  const days = dayStreak(data);
  const unlocked = applyUnlock(data, {
    quickThinker: fastCorrect, hotStreak: streak, unstoppable: streak,
    threeNights: days, fullWeek: days, century: data.totals.correct, scholar: data.totals.correct,
    allRounder: Object.values(data.byCategory).filter((t) => t && t.correct > 0).length,
  });
  return { data, unlocked };
}

export function recordFinish(
  input: PlayerData, mode: GameModeId, score: number, correct: number, answered: number, level: number,
): RecordResult {
  const data = cloneData(input);
  data.gamesPlayed += 1;
  data.scores.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    mode, score, correct, answered, date: new Date().toISOString(),
  });
  data.scores = MODES.flatMap((m) =>
    data.scores.filter((s) => s.mode === m.id).sort((a, b) => b.score - a.score).slice(0, 20));
  if (mode === "endless") data.bestEndlessRun = Math.max(data.bestEndlessRun, correct);
  if (mode === "survival") data.bestSurvivalLevel = Math.max(data.bestSurvivalLevel, level);
  const values: Partial<Record<AchievementId, number>> = { debut: 1, bigScore: score };
  if (mode === "classic" || mode === "daily") values.perfectTen = correct;
  if (mode === "endless") values.marathon = correct;
  if (mode === "survival") values.survivor = level;
  if (mode === "daily" && answered === 10) values.dailyDebut = 1;
  const unlocked = applyUnlock(data, values);
  return { data, unlocked };
}

export function bestScore(data: PlayerData, mode: GameModeId): number {
  const list = data.scores.filter((s) => s.mode === mode).sort((a, b) => b.score - a.score);
  return list[0]?.score ?? 0;
}
export const fmt = (n: number): string => n.toLocaleString("en-GB");
