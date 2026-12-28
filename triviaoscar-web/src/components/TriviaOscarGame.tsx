import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, Award, BadgeCheck, Brain, Briefcase, Calendar, ChartColumn, Check, CheckCircle2, Clapperboard,
  Crown, Drama, FlaskConical, Flame, Globe, GraduationCap, Heart, Infinity as InfinityIcon,
  Landmark, Lightbulb, Medal, Megaphone, Music, Play, Repeat, RotateCcw, Share2, Shield,
  Shuffle, Sparkles, Star, Timer, Trophy, Users, UtensilsCrossed, Vibrate, Volume2, VolumeX,
  X, XCircle, Zap, type LucideIcon, BookOpen, Car, Cog, Cpu, Flag, Gamepad2, Languages, Leaf, Palette, Rocket, Wand2,
} from "lucide-react";
import { QUESTIONS } from "@/game/bank";
import { markSeen, migrateData,
  ACHIEVEMENTS, BASE_TIME, CATEGORIES, MODES, SURVIVAL_LIVES,
  achievementById, achievementProgress, bestScore, categoryById, cloneData, dailySet, dayKey,
  dayStreak, emptyData, fmt, modeById, nextQuestion, recordAnswer,
  recordFinish, speedBonus, streakBonus, survivalLevel, timeLimitFor, basePoints,
  type AchievementId, type CategoryId, type GameModeId, type PlayerData,
  type PresentedQuestion,
} from "@/game/trivia";

import { DEFAULT_CONTENT, type SiteContentData as GameContentData } from "@/lib/content";

const STORAGE_KEY = "triviaoscar.web.v1";

function gameDataText(content: GameContentData, group: string, id: string, field: string, fallback: string): string {
  const groups = content.gameData?.[group];
  if (!groups || typeof groups !== "object" || Array.isArray(groups)) return fallback;
  const item = (groups as Record<string, unknown>)[id];
  if (!item || typeof item !== "object" || Array.isArray(item)) return fallback;
  const value = (item as Record<string, unknown>)[field];
  return typeof value === "string" ? value : fallback;
}
const MAIN_PAGE_URL = "https://oscarinteractive.com/";
const LETTERS = ["A", "B", "C", "D"];

const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  general: Brain, history: Landmark, geography: Globe, science: FlaskConical, sport: Trophy,
  music: Music, screen: Clapperboard, business: Briefcase, politics: Megaphone,
  food: UtensilsCrossed, celebrity: Star, nature: Leaf, literature: BookOpen, art: Palette,
  mythology: Wand2, britain: Flag, words: Languages, technology: Cpu, gaming: Gamepad2,
  space: Rocket, transport: Car, inventions: Cog,
};
const MODE_ICON: Record<GameModeId, LucideIcon> = {
  classic: Play, endless: InfinityIcon, daily: Calendar, survival: Zap,
};
const ACHIEVEMENT_ICON: Record<AchievementId, LucideIcon> = {
  debut: Drama, quickThinker: Zap, hotStreak: Flame, unstoppable: Shield, perfectTen: BadgeCheck,
  bigScore: Sparkles, marathon: InfinityIcon, survivor: Heart, dailyDebut: Calendar,
  threeNights: Repeat, fullWeek: Calendar, century: Medal, scholar: GraduationCap, allRounder: Globe,
};

type Phase = "question" | "reveal" | "finished";
interface Outcome { chosen: number | null; isCorrect: boolean; base: number; speed: number; streakBonus: number; seconds: number; points: number }
interface GameResult {
  mode: GameModeId; score: number; correct: number; answered: number; bestStreak: number;
  averageSeconds: number; level: number; isNewBest: boolean; unlocked: AchievementId[];
}
interface GameState {
  mode: GameModeId; phase: Phase; index: number; score: number; streak: number; lives: number;
  marks: boolean[]; current: PresentedQuestion | null; outcome: Outcome | null;
  timeLimit: number; deadline: number; used: string[]; daily: PresentedQuestion[];
  bestStreak: number; totalSeconds: number; fastCorrect: number; previousBest: number;
  result: GameResult | null;
}

function loadData(): PlayerData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyData();
    const parsed = JSON.parse(raw) as Partial<PlayerData>;
    return migrateData({ ...emptyData(), catVersion: 1, ...parsed, totals: { answered: 0, correct: 0, ...(parsed.totals ?? {}) } });
  } catch { return emptyData(); }
}

export default function TriviaOscarGame({ content }: { content?: GameContentData }) {
  const c = content ?? DEFAULT_CONTENT;
  const questionBank = c.questionBank?.length ? c.questionBank : QUESTIONS;
  const [data, setData] = useState<PlayerData>(() => emptyData());
  const [tab, setTab] = useState<"play" | "stats" | "awards" | "ranks">("play");
  const [game, setGame] = useState<GameState | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const dataRef = useRef(data);
  const unlockedRef = useRef<AchievementId[]>([]);
  const lastTickRef = useRef<number>(99);
  const audioRef = useRef<Partial<Record<string, HTMLAudioElement>>>({});

  useEffect(() => { const d = loadData(); setData(d); dataRef.current = d; }, []);
  useEffect(() => { dataRef.current = data; }, [data]);

  const persist = useCallback((next: PlayerData) => {
    dataRef.current = next;
    setData(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  }, []);

  const playSound = useCallback((name: "correct" | "wrong" | "tick" | "fanfare") => {
    if (!dataRef.current.soundOn) return;
    try {
      audioRef.current[name] ??= new Audio(`/sounds/${name}.wav`);
      const a = audioRef.current[name];
      if (a) { a.currentTime = 0; void a.play().catch(() => undefined); }
    } catch { /* audio unavailable */ }
  }, []);

  const buzz = useCallback((pattern: number | number[]) => {
    if (!dataRef.current.hapticsOn) return;
    try { navigator.vibrate?.(pattern); } catch { /* unsupported */ }
  }, []);

  // Remember each question as soon as it is shown, so it is not repeated even if the player leaves.
  const shownId = game?.phase === "question" ? game.current?.question.id : undefined;
  useEffect(() => {
    if (!shownId) return;
    const next = markSeen(dataRef.current, shownId);
    if (next !== dataRef.current) persist(next);
  }, [shownId, persist]);

  /* ---------- starting a game ---------- */
  const loadAt = useCallback((g: GameState, index: number): GameState => {
    const timeLimit = timeLimitFor(g.mode, index);
    let current: PresentedQuestion | null = null;
    if (g.mode === "daily") {
      current = g.daily[index] ?? null;
    } else {
      const cats = new Set<CategoryId>(dataRef.current.selected.length > 0 ? dataRef.current.selected : CATEGORIES.map((c) => c.id));
      current = nextQuestion(g.mode, index, cats, new Set(g.used), dataRef.current.seenIDs, questionBank);
    }
    return {
      ...g, index, current, outcome: null, phase: "question", timeLimit,
      deadline: Date.now() + timeLimit * 1000,
      used: current ? [...g.used, current.question.id] : g.used,
    };
  }, []);

  const startGame = useCallback((mode: GameModeId) => {
    const d = dataRef.current;
    const today = new Date();
    if (mode === "daily" && d.daily[dayKey(today)]) return;
    unlockedRef.current = [];
    lastTickRef.current = 99;
    const base: GameState = {
      mode, phase: "question", index: 0, score: 0, streak: 0, lives: SURVIVAL_LIVES,
      marks: [], current: null, outcome: null, timeLimit: BASE_TIME, deadline: 0,
      used: [], daily: mode === "daily" ? dailySet(today, questionBank) : [],
      bestStreak: 0, totalSeconds: 0, fastCorrect: 0,
      previousBest: bestScore(d, mode), result: null,
    };
    if (mode === "daily") {
      const next = cloneData(d);
      if (!next.daily[dayKey(today)]) next.daily[dayKey(today)] = { score: 0, marks: [] };
      persist(next);
    }
    buzz(15);
    setGame(loadAt(base, 0));
    setNow(Date.now());
  }, [buzz, loadAt, persist, questionBank]);

  /* ---------- answering ---------- */
  const finishGame = useCallback((g: GameState): GameState => {
    if (g.result) return { ...g, phase: "finished" };
    const answered = g.marks.length;
    const correct = g.marks.filter(Boolean).length;
    const finalLevel = survivalLevel(Math.max(0, answered - 1));
    const { data: nextData, unlocked } = recordFinish(dataRef.current, g.mode, g.score, correct, answered, finalLevel);
    persist(nextData);
    unlockedRef.current = [...unlockedRef.current, ...unlocked.filter((u) => !unlockedRef.current.includes(u))];
    const result: GameResult = {
      mode: g.mode, score: g.score, correct, answered, bestStreak: g.bestStreak,
      averageSeconds: answered > 0 ? g.totalSeconds / answered : 0, level: finalLevel,
      isNewBest: g.score > g.previousBest && g.score > 0, unlocked: [...unlockedRef.current],
    };
    return { ...g, phase: "finished", result };
  }, [persist]);

  const answer = useCallback((choice: number | null) => {
    setGame((g) => {
      if (!g || g.phase !== "question" || !g.current) return g;
      const remainingMs = Math.max(0, g.deadline - Date.now());
      const chosen = remainingMs > 0 ? choice : null;
      const left = remainingMs / 1000;
      const correct = chosen === g.current.correctIndex;
      const seconds = Math.max(0, g.timeLimit - left);
      const streak = correct ? g.streak + 1 : 0;
      const outcome: Outcome = {
        chosen, isCorrect: correct,
        base: correct ? basePoints(g.current.question.difficulty) : 0,
        speed: correct ? speedBonus(left, g.timeLimit) : 0,
        streakBonus: correct ? streakBonus(streak) : 0,
        seconds, points: 0,
      };
      outcome.points = outcome.base + outcome.speed + outcome.streakBonus;

      const fastCorrect = g.fastCorrect + (correct && seconds <= 3 ? 1 : 0);
      const recorded = recordAnswer(dataRef.current, g.current.question, correct, seconds, streak, fastCorrect);
      persist(recorded.data);
      unlockedRef.current = [...unlockedRef.current, ...recorded.unlocked.filter((u) => !unlockedRef.current.includes(u))];

      const marks = [...g.marks, correct];
      const score = g.score + outcome.points;
      if (g.mode === "daily") {
        const next = cloneData(dataRef.current);
        next.daily[dayKey(new Date())] = { score, marks };
        persist(next);
      }
      // feedback after state settles below via timeout-free direct call
      queueMicrotask(() => { playSound(correct ? "correct" : "wrong"); buzz(correct ? 25 : [40, 30, 40]); });
      return {
        ...g, phase: "reveal" as Phase, outcome, marks, score, streak, fastCorrect,
        lives: !correct && g.mode === "survival" ? g.lives - 1 : g.lives,
        bestStreak: Math.max(g.bestStreak, streak), totalSeconds: g.totalSeconds + seconds,
      };
    });
  }, [buzz, persist, playSound]);
  const answerRef = useRef(answer);
  useEffect(() => { answerRef.current = answer; }, [answer]);

  const isLast = useCallback((g: GameState): boolean => {
    const limit = modeById(g.mode).limit;
    if (limit !== null) return g.index + 1 >= limit;
    if (g.mode === "endless") return g.outcome?.isCorrect === false;
    return g.lives <= 0;
  }, []);

  const advance = useCallback(() => {
    buzz(12);
    setGame((g) => {
      if (!g || g.phase !== "reveal") return g;
      if (isLast(g)) {
        queueMicrotask(() => playSound("fanfare"));
        return finishGame(g);
      }
      lastTickRef.current = 99;
      return loadAt(g, g.index + 1);
    });
    setNow(Date.now());
  }, [buzz, finishGame, isLast, loadAt, playSound]);

  /* ---------- countdown ---------- */
  useEffect(() => {
    if (!game || game.phase !== "question") return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= game.deadline) { window.clearInterval(id); answerRef.current(null); return; }
      const remaining = Math.ceil((game.deadline - t) / 1000);
      if (remaining <= 5 && remaining >= 1 && remaining !== lastTickRef.current) {
        lastTickRef.current = remaining;
        playSound("tick"); buzz(8);
      }
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game?.phase, game?.index, game?.deadline]);

  /* ---------- category selection ---------- */
  const mixingAll = data.selected.length === CATEGORIES.length;
  const toggleCategory = (id: CategoryId) => {
    const next = cloneData(dataRef.current);
    if (mixingAll) next.selected = [id];
    else if (next.selected.includes(id)) next.selected = next.selected.filter((c) => c !== id);
    else next.selected = [...next.selected, id];
    if (next.selected.length === 0) next.selected = CATEGORIES.map((c) => c.id);
    persist(next); buzz(10);
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#0F0C14] text-[#F7F1E3]">
      <StageBackdrop />
      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="px-4 pt-3">
          <a href={MAIN_PAGE_URL} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-[#F7F1E3] transition hover:bg-white/10 active:scale-95">
            <ArrowLeft className="h-4 w-4" />{c.gameCopy.returnMain || "Return to main page"}
          </a>
        </div>
        {game ? (
          <GameScreen
            game={game} now={now} onAnswer={(i) => answer(i)} onAdvance={advance}
            onClose={() => setConfirmQuit(true)}
            onPlayAgain={game.mode === "daily" ? null : () => startGame(game.mode)}
            gameTitle={c.gameTitle} copy={c.gameCopy} content={c}
            onDone={() => { setGame(null); setConfirmQuit(false); }}
          />
        ) : (
          <>
            <main className="px-4 pb-28 pt-4">
              {tab === "play" && (
                <Home content={c} data={data} onPlay={startGame} onToggle={toggleCategory}
                  onMixAll={() => { const n = cloneData(dataRef.current); n.selected = CATEGORIES.map((c) => c.id); persist(n); buzz(10); }} />
              )}
              {tab === "stats" && <Stats content={c} copy={c.gameCopy} data={data} onReset={() => setConfirmReset(true)} onToggleSound={(v) => { const n = cloneData(dataRef.current); n.soundOn = v; persist(n); }} onToggleHaptics={(v) => { const n = cloneData(dataRef.current); n.hapticsOn = v; persist(n); }} />}
              {tab === "awards" && <Awards content={c} copy={c.gameCopy} data={data} />}
              {tab === "ranks" && <Ranks content={c} copy={c.gameCopy} data={data} />}
            </main>
            <TabBar tab={tab} setTab={setTab} copy={c.gameCopy} />
          </>
        )}
      </div>

      {confirmQuit && game && (
        <Modal title={c.gameCopy.leaveTitle || "Leave the game?"} onClose={() => setConfirmQuit(false)}>
          <p className="text-sm text-[#A39DB0]">
            {game.mode === "daily"
              ? (c.gameCopy.leaveDaily || "This uses up today's attempt. Your score so far is kept.")
              : (c.gameCopy.leaveOther || "Your score so far is kept.")}
          </p>
          <div className="mt-5 flex gap-3">
            <button type="button" onClick={() => setConfirmQuit(false)} className="flex-1 rounded-full border border-white/15 px-4 py-3 font-semibold hover:bg-white/5">{c.gameCopy.keepPlaying || "Keep playing"}</button>
            <button type="button" className="flex-1 rounded-full bg-[#FF5A5F] px-4 py-3 font-semibold text-white"
              onClick={() => {
                setConfirmQuit(false);
                if (game.marks.length === 0) setGame(null);
                else setGame((g) => (g ? finishGame(g) : g));
              }}>{c.gameCopy.leaveButton || "Leave"}</button>
          </div>
        </Modal>
      )}

      {confirmReset && (
        <Modal title={c.gameCopy.resetTitle || "Reset all progress?"} onClose={() => setConfirmReset(false)}>
          <p className="text-sm text-[#A39DB0]">{c.gameCopy.resetBody || "Scores, stats and badges will be cleared. Today's Daily Challenge attempt is kept."}</p>
          <div className="mt-5 flex gap-3">
            <button type="button" onClick={() => setConfirmReset(false)} className="flex-1 rounded-full border border-white/15 px-4 py-3 font-semibold hover:bg-white/5">{c.gameCopy.cancel || "Cancel"}</button>
            <button type="button" className="flex-1 rounded-full bg-[#FF5A5F] px-4 py-3 font-semibold text-white"
              onClick={() => {
                const fresh = emptyData();
                fresh.selected = dataRef.current.selected;
                fresh.seenIDs = dataRef.current.seenIDs;
                fresh.soundOn = dataRef.current.soundOn; fresh.hapticsOn = dataRef.current.hapticsOn;
                const today = dayKey(new Date());
                if (dataRef.current.daily[today]) fresh.daily[today] = dataRef.current.daily[today];
                persist(fresh); setConfirmReset(false);
              }}>{c.gameCopy.resetButton || "Reset"}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ============================== shared UI ============================== */
function StageBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <img src="/images/stage.png" alt="" className="h-[46vh] w-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F0C14]/70 to-[#0F0C14]" />
    </div>
  );
}

function IconTile({ icon: Icon, color, size = 64, dim = false }: { icon: LucideIcon; color: string; size?: number; dim?: boolean }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-[28%] text-white shadow-lg"
      style={{
        width: size, height: size, opacity: dim ? 0.4 : 1,
        background: `linear-gradient(180deg, color-mix(in srgb, ${color} 78%, white), ${color} 55%, color-mix(in srgb, ${color} 82%, black))`,
      }}>
      <Icon style={{ width: size * 0.46, height: size * 0.46 }} strokeWidth={2.4} />
    </span>
  );
}

function GoldButton({ children, onClick, className = "" }: { children: React.ReactNode; onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick}
      className={`rounded-full bg-gradient-to-b from-[#FFD876] to-[#EDAE33] px-6 py-3.5 font-headline font-bold text-[#0F0C14] shadow-[0_4px_0_#C98F22] transition active:translate-y-[3px] active:shadow-[0_1px_0_#C98F22] ${className}`}>
      {children}
    </button>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[20px] border border-white/10 bg-[#1C1826]/95 shadow-xl ${className}`}>{children}</div>;
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <Card className="w-full max-w-sm p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/15"><X className="h-5 w-5" /></button>
        </div>
        {children}
      </Card>
    </div>
  );
}

function Confetti() {
  const [pieces] = useState(() => Array.from({ length: 70 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2.2 + Math.random() * 0.8,
    width: 6 + Math.random() * 4, height: 8 + Math.random() * 8,
    color: ["#F4C453", "#FFE3A1", "#C98F22", "#35D49A", "#F7F1E3"][i % 5],
    round: Math.random() > 0.5,
  })));
  const [show, setShow] = useState(true);
  useEffect(() => { const id = window.setTimeout(() => setShow(false), 3200); return () => window.clearTimeout(id); }, []);
  if (!show || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span key={i} className="confetti-piece absolute -top-6"
          style={{
            left: `${p.left}%`, width: p.width, height: p.height, background: p.color,
            borderRadius: p.round ? "50%" : 2, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
          }} />
      ))}
    </div>
  );
}

function TabBar({ tab, setTab, copy }: { tab: string; setTab: (t: "play" | "stats" | "awards" | "ranks") => void; copy: Record<string, string> }) {
  const items: { id: "play" | "stats" | "awards" | "ranks"; label: string; icon: LucideIcon }[] = [
    { id: "play", label: copy.tabPlay || "Play", icon: Play },
    { id: "stats", label: copy.tabStats || "Stats", icon: ChartColumn },
    { id: "awards", label: copy.tabAwards || "Awards", icon: Award },
    { id: "ranks", label: copy.tabRanks || "Ranks", icon: Users },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[560px] border-t border-white/10 bg-[#17121F]/95 backdrop-blur" aria-label="Main">
      <div className="grid grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon; const active = tab === it.id;
          return (
            <button key={it.id} type="button" onClick={() => setTab(it.id)} aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold transition active:scale-95 ${active ? "text-[#F4C453]" : "text-[#A39DB0] hover:text-white"}`}>
              <Icon className="h-6 w-6" />{it.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* ============================== Home ============================== */
function Home({ content, data, onPlay, onToggle, onMixAll }: {
  content: GameContentData; data: PlayerData; onPlay: (m: GameModeId) => void; onToggle: (c: CategoryId) => void; onMixAll: () => void;
}) {
  const today = new Date();
  const streak = dayStreak(data, today);
  const record = data.daily[dayKey(today)];
  const mixingAll = data.selected.length === CATEGORIES.length;
  const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dateLabel = `${WEEKDAYS[today.getDay()]} ${today.getDate()} ${MONTHS[today.getMonth()]}`;
  const tileDetail = (mode: GameModeId): string => {
    if (mode === "classic") return bestScore(data, "classic") > 0 ? `${content.gameCopy.bestLabel || "Best"} ${fmt(bestScore(data, "classic"))}` : `10 ${content.gameCopy.questionsLabel || "questions"}`;
    if (mode === "endless") return data.bestEndlessRun > 0 ? `${content.gameCopy.bestLabel || "Best"} ${data.bestEndlessRun}` : (content.gameCopy.suddenDeath || "Sudden death");
    return data.bestSurvivalLevel > 0 ? `${content.gameCopy.levelLabel || "Level"} ${data.bestSurvivalLevel}` : `3 ${content.gameCopy.livesLabel || "lives"}`;
  };
  return (
    <div className="space-y-5">
      <header className="flex items-start justify-between gap-3 pt-1">
        <div>
          <h1 className="text-3xl font-black tracking-tight">{content.gameTitle}</h1>
          <div className="mt-1.5 h-[3px] w-[120px] rounded bg-gradient-to-r from-[#FFD876] to-[#EDAE33]" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C98F22]/25 px-3 py-2 text-sm font-semibold text-[#F4C453]">
          <Flame className="h-4 w-4" />{streak === 0 ? (content.gameCopy.startStreak || "Start a streak") : `${streak} ${content.gameCopy.dayStreakLabel || "day streak"}`}
        </span>
      </header>

      <section className="relative overflow-hidden rounded-3xl border border-[#F4C453]/35 p-5"
        style={{ background: "radial-gradient(120% 140% at 90% 0%, #5A3A14 0%, #1C1217 60%)" }}>
        <div className="relative z-10 max-w-[62%]">
          <h2 className="whitespace-pre-line text-[34px] font-extrabold leading-[1.05]">{content.dailyTitle}</h2>
          <p className="mt-2 text-sm font-medium text-[#A39DB0]">{dateLabel}</p>
          <div className="mt-4">
            {record ? (
              <div>
                <p className="inline-flex items-center gap-1.5 font-headline font-bold text-[#35D49A]"><CheckCircle2 className="h-5 w-5" />{fmt(record.score)} {content.gameCopy.pointsLabel || "points"}</p>
                <p className="mt-1 text-xs text-[#A39DB0]">{record.marks.filter(Boolean).length}/10 {content.dailyDoneText}</p>
              </div>
            ) : (
              <GoldButton onClick={() => onPlay("daily")}>{content.dailyButtonText}</GoldButton>
            )}
          </div>
        </div>
        <img src="/images/owl_present.png" alt="" aria-hidden="true"
          className="absolute -right-3 bottom-0 h-[230px] w-[200px] object-contain object-bottom" />
      </section>

      <section className="grid grid-cols-3 gap-2.5" aria-label={content.gameCopy.gameModes || "Game modes"}>
        {(["classic", "endless", "survival"] as GameModeId[]).map((mode) => {
          const def = modeById(mode); const Icon = MODE_ICON[mode];
          const modeTitle = gameDataText(content, "modes", mode, "title", def.title);
          const modeRules = gameDataText(content, "modes", mode, "rules", def.rules);
          return (
            <button key={mode} type="button" onClick={() => onPlay(mode)} title={modeRules}
              className="transition hover:-translate-y-0.5 active:scale-95">
              <Card className="p-3 text-center">
                <span className="flex justify-center"><IconTile icon={Icon} color={def.color} size={48} /></span>
                <span className="mt-2 block truncate text-[15px] font-bold">{modeTitle}</span>
                <span className="block truncate text-xs text-[#A39DB0]">{tileDetail(mode)}</span>
              </Card>
            </button>
          );
        })}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{content.gameCopy?.categoriesHeading || content.categoriesHeading}</h2>
          <button type="button" onClick={onMixAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C98F22]/25 px-3 py-2 text-sm font-semibold text-[#F4C453] transition active:scale-95">
            <Shuffle className="h-4 w-4" />{mixingAll ? `Mixing all ${CATEGORIES.length}` : `Mix all ${CATEGORIES.length}`}
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {CATEGORIES.map((c) => {
            const on = data.selected.includes(c.id);
            const picked = on && !mixingAll;
            return (
              <button key={c.id} type="button" onClick={() => onToggle(c.id)} aria-pressed={on} aria-label={gameDataText(content, "categories", c.id, "title", c.title)}
                className="flex flex-col items-center gap-1.5 transition active:scale-90">
                <span className={picked ? "rounded-[26%] ring-[3px] ring-[#F4C453] ring-offset-2 ring-offset-[#0F0C14]" : ""}>
                  <IconTile icon={CATEGORY_ICON[c.id]} color={c.color} dim={!on} />
                </span>
                <span className={`max-w-full truncate text-xs font-semibold ${on ? "" : "text-[#A39DB0]"}`}>{gameDataText(content, "categories", c.id, "short", c.short)}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-[#A39DB0]">{content.categoriesHint}</p>
      </section>

      <p className="flex items-center gap-2 pt-1 text-xs text-[#A39DB0]">
        <Timer className="h-4 w-4 shrink-0" /> {content.footerLine} {content.questionBank?.length ?? QUESTIONS.length} questions
      </p>

      <section className="space-y-3 border-t border-white/10 pt-5 text-[15px] leading-relaxed text-[#CFC9DC]" aria-label={content.aboutHeading}>
        <h2 className="text-xl font-bold text-white">{content.aboutHeading}</h2>
        <p>
          {content.aboutPara1} {content.questionBank?.length ?? QUESTIONS.length} {content.aboutPara2}</p>
        <h2 className="pt-1 text-xl font-bold text-white">{content.howHeading}</h2>
        <p>
          {content.howPara}</p>
        <h2 className="pt-1 text-xl font-bold text-white">{content.progressHeading}</h2>
        <p>
          {content.progressPara}</p>
      </section>
    </div>
  );
}

/* ============================== Stats ============================== */
function Toggle({ label, icon: Icon, on, onChange }: { label: string; icon: LucideIcon; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-1">
      <span className="inline-flex items-center gap-2 font-medium"><Icon className="h-5 w-5 text-[#F4C453]" />{label}</span>
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden="true" className={`relative h-7 w-12 rounded-full transition ${on ? "bg-[#EDAE33]" : "bg-white/15"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-6" : "left-1"}`} />
      </span>
    </label>
  );
}

function Stats({ data, onReset, onToggleSound, onToggleHaptics, copy, content }: {
  data: PlayerData; onReset: () => void; onToggleSound: (v: boolean) => void; onToggleHaptics: (v: boolean) => void; copy: Record<string, string>; content: GameContentData;
}) {
  const accuracy = data.totals.answered > 0 ? Math.round((data.totals.correct / data.totals.answered) * 100) : null;
  const avg = data.totals.answered > 0 ? (data.totalSeconds / data.totals.answered).toFixed(1) + "s" : "—";
  const figures: [string, string][] = [
    [(copy.gamesPlayed || "Games played"), String(data.gamesPlayed)], [(copy.correctAnswers || "Correct answers"), String(data.totals.correct)],
    [(copy.dayStreak || "Day streak"), String(dayStreak(data))], [(copy.bestAnswerStreak || "Best answer streak"), String(data.bestStreak)],
    [(copy.averageTime || "Average time"), avg], [(copy.bestSurvivalLevel || "Best Survival level"), String(data.bestSurvivalLevel)],
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{copy.statsTitle || "Stats"}</h1>
      <Card className="p-5 text-center">
        <p className="bg-gradient-to-b from-[#FFD876] to-[#EDAE33] bg-clip-text font-serif text-7xl font-bold text-transparent">
          {accuracy === null ? "—" : `${accuracy}%`}
        </p>
        <p className="mt-1 text-sm text-[#A39DB0]">
          {accuracy === null ? (copy.playToSeeAccuracy || "Play a game to see your accuracy") : `${copy.accuracyOver || "accuracy over"} ${data.totals.answered} questions`}
        </p>
      </Card>
      <div className="grid grid-cols-2 gap-2.5">
        {figures.map(([label, value]) => (
          <Card key={label} className="p-3.5">
            <p className="font-mono text-xl font-bold tabular-nums">{value}</p>
            <p className="text-xs text-[#A39DB0]">{label}</p>
          </Card>
        ))}
      </div>
      <Card className="space-y-3.5 p-4">
        {CATEGORIES.map((c) => {
          const t = data.byCategory[c.id] ?? { answered: 0, correct: 0 };
          const pct = t.answered > 0 ? Math.round((t.correct / t.answered) * 100) : 0;
          return (
            <div key={c.id} className="flex items-center gap-3">
              <IconTile icon={CATEGORY_ICON[c.id]} color={c.color} size={36} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-semibold">{gameDataText(content, "categories", c.id, "title", c.title)}</span>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#A39DB0]">
                    {t.answered > 0 ? `${pct}% · ${t.correct}/${t.answered}` : (copy.notPlayed || "Not played")}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: c.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </Card>
      <Card className="space-y-2 p-4">
        <Toggle label={copy.soundEffects || "Sound effects"} icon={Volume2} on={data.soundOn} onChange={onToggleSound} />
        <Toggle label={copy.vibration || "Vibration"} icon={Vibrate} on={data.hapticsOn} onChange={onToggleHaptics} />
        <div className="border-t border-white/10 pt-3">
          <button type="button" onClick={onReset} className="w-full py-1 text-center font-semibold text-[#FF5A5F] hover:underline">{copy.resetAllProgress || "Reset all progress"}</button>
        </div>
      </Card>
      <p className="flex items-center gap-2 text-xs text-[#A39DB0]"><VolumeX className="h-4 w-4" /> {copy.silentSwitch || "Sounds respect your device silent switch where the browser allows it."}</p>
    </div>
  );
}

/* ============================== Awards ============================== */
function MedalBadge({ id, unlocked, size = 72 }: { id: AchievementId; unlocked: boolean; size?: number }) {
  const Icon = ACHIEVEMENT_ICON[id];
  const label = id === "fullWeek" ? "7" : id === "century" ? "100" : null;
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full border-[3px] text-white"
      style={{
        width: size, height: size,
        borderColor: unlocked ? "#C98F22" : "rgba(255,255,255,0.12)",
        background: unlocked ? "linear-gradient(180deg,#FFD876,#EDAE33)" : "rgba(255,255,255,0.07)",
        color: unlocked ? "#0F0C14" : "#A39DB0",
      }}>
      {label ? <span className="text-lg font-black">{label}</span> : <Icon style={{ width: size * 0.42, height: size * 0.42 }} strokeWidth={2.4} />}
    </span>
  );
}

function Awards({ data, copy, content }: { data: PlayerData; copy: Record<string, string>; content: GameContentData }) {
  const count = ACHIEVEMENTS.filter((a) => data.unlocked[a.id]).length;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{copy.awardsTitle || "Awards"}</h1>
      <p className="text-sm text-[#A39DB0]">{count} of {ACHIEVEMENTS.length} {copy.badgesUnlocked || "badges unlocked"}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const unlocked = Boolean(data.unlocked[a.id]);
          const progress = achievementProgress(data, a.id);
          return (
            <Card key={a.id} className="flex flex-col items-center p-3.5 text-center">
              <MedalBadge id={a.id} unlocked={unlocked} />
              <p className="mt-2 font-bold leading-tight">{gameDataText(content, "achievements", a.id, "title", a.title)}</p>
              <p className="mt-1 min-h-10 text-xs leading-snug text-[#A39DB0]">{gameDataText(content, "achievements", a.id, "detail", a.detail)}</p>
              {unlocked ? (
                <p className="text-xs font-bold text-[#F4C453]">{copy.unlocked || "Unlocked"}</p>
              ) : (
                <>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-[#EDAE33]" style={{ width: `${Math.min(100, (progress / a.goal) * 100)}%` }} />
                  </div>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[#A39DB0]">{fmt(progress)} / {fmt(a.goal)}</p>
                </>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ============================== Ranks ============================== */
function Ranks({ data, copy, content }: { data: PlayerData; copy: Record<string, string>; content: GameContentData }) {
  const [mode, setMode] = useState<GameModeId>("classic");
  const entries = useMemo(() =>
    data.scores.filter((s) => s.mode === mode).sort((a, b) => b.score - a.score).slice(0, 10), [data, mode]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{copy.ranksTitle || "Ranks"}</h1>
      <div className="grid grid-cols-4 gap-1 rounded-full bg-white/5 p-1" role="tablist" aria-label={copy.modeLabel || "Mode"}>
        {MODES.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
            className={`rounded-full px-1 py-2 text-[13px] font-semibold transition active:scale-95 ${mode === m.id ? "bg-[#EDAE33] text-[#0F0C14]" : "text-[#A39DB0] hover:text-white"}`}>
            {gameDataText(content, "modes", m.id, "title", m.id === "daily" ? "Daily" : m.title)}
          </button>
        ))}
      </div>
      {entries.length === 0 ? (
        <Card className="p-8 text-center">
          <Trophy className="mx-auto h-10 w-10 text-[#F4C453]" />
          <p className="mt-3 font-bold">{copy.noScores || "No scores yet"}</p>
          <p className="mt-1 text-sm text-[#A39DB0]">{copy.finishModePrompt || "Finish a"} {gameDataText(content, "modes", mode, "title", modeById(mode).title)} {copy.toTakeFirst || "game to take first place."}</p>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {entries.map((e, i) => (
            <Card key={e.id} className="flex items-center gap-3.5 p-3.5">
              <span className={`flex w-8 shrink-0 items-center justify-center font-serif text-2xl font-bold ${i === 0 ? "text-[#F4C453]" : "text-[#A39DB0]"}`}>
                {i === 0 ? <Crown className="h-6 w-6" /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {new Date(e.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}{" "}
                  <span className="font-normal text-[#A39DB0]">{new Date(e.date).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                </span>
                <span className="block text-xs text-[#A39DB0]">{e.correct}/{e.answered} {copy.correctCountLabel || "correct"}</span>
              </span>
              <span className="font-mono text-lg font-bold tabular-nums text-[#F4C453]">{fmt(e.score)}</span>
            </Card>
          ))}
        </div>
      )}
      <p className="pt-1 text-center text-sm text-[#A39DB0]">{copy.bestScores || "Your best scores in this browser. Online rankings are not available yet."}</p>
    </div>
  );
}

/* ============================== Game ============================== */
function GameHeader({ game, onClose, copy }: { game: GameState; onClose: () => void; copy: Record<string, string> }) {
  const def = modeById(game.mode);
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <button type="button" onClick={onClose} aria-label={copy.leaveGame || "Leave game"}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1C1826] transition hover:bg-white/10 active:scale-90">
        <X className="h-5 w-5" />
      </button>
      {def.limit !== null ? (
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{game.index + 1} of {def.limit}</p>
          <div className="mt-1 flex gap-[3px]" aria-hidden="true">
            {Array.from({ length: def.limit }, (_, i) => (
              <span key={i} className="h-1.5 flex-1 rounded-full"
                style={{ background: i < game.marks.length ? (game.marks[i] ? "#F4C453" : "#FF5A5F") : "rgba(255,255,255,0.18)" }} />
            ))}
          </div>
        </div>
      ) : game.mode === "survival" ? (
        <div className="flex flex-1 items-center gap-1" aria-label={`${copy.levelLabel || "Level"} ${survivalLevel(game.index)}, ${game.lives} ${copy.livesLeft || "lives left"}`}>
          <span className="mr-1 text-sm font-semibold">{copy.levelLabel || "Level"} {survivalLevel(game.index)}</span>
          {Array.from({ length: SURVIVAL_LIVES }, (_, i) => (
            <Heart key={i} className={`h-5 w-5 ${i < game.lives ? "fill-[#FF5A5F] text-[#FF5A5F]" : "text-white/25"}`} />
          ))}
        </div>
      ) : (
        <p className="flex-1 text-sm font-semibold">{copy.question || "Question"} {game.index + 1}</p>
      )}
      <p className="shrink-0 font-mono text-lg font-bold tabular-nums text-[#F4C453]" aria-label={`${copy.scoreLabel || "Score"} ${game.score}`}>{fmt(game.score)}</p>
    </div>
  );
}

function CountdownRing({ remaining, limit, copy }: { remaining: number; limit: number; copy: Record<string, string> }) {
  const bulbs = 20;
  const lit = Math.max(0, Math.ceil((remaining / limit) * bulbs));
  const urgent = remaining <= 5;
  const color = urgent ? "#FF5A5F" : "#F4C453";
  const size = 158;
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }} role="img" aria-label={`${Math.ceil(remaining)} ${copy.secondsLeft || "seconds left"}`}>
      {Array.from({ length: bulbs }, (_, i) => {
        const on = i < lit;
        return (
          <span key={i} aria-hidden="true" className="absolute left-1/2 top-1/2 rounded-full"
            style={{
              width: size * 0.09, height: size * 0.09,
              background: on ? color : "#3A3138",
              boxShadow: on ? `0 0 10px ${color}` : "none",
              transform: `translate(-50%,-50%) rotate(${(i / bulbs) * 360}deg) translateY(-${size * 0.45}px)`,
            }} />
        );
      })}
      <span className={`absolute inset-0 grid place-items-center font-mono text-5xl font-bold tabular-nums ${urgent ? "text-[#FF5A5F]" : ""}`}>
        {Math.max(0, Math.ceil(remaining))}
      </span>
    </div>
  );
}

type RowState = "open" | "correct" | "wrong" | "dimmed";
function AnswerRow({ index, text, state, compact = false, shake = false, copy = {} }: { index: number; text: string; state: RowState; compact?: boolean; shake?: boolean; copy?: Record<string, string> }) {
  const accent = state === "correct" ? "#35D49A" : state === "wrong" ? "#FF5A5F" : "#F4C453";
  const marked = state === "correct" || state === "wrong";
  return (
    <div className={`flex w-full items-center gap-3.5 rounded-[20px] border px-4 text-left ${compact ? "py-2.5" : "py-3.5"} ${shake ? "shake" : ""}`}
      style={{
        background: marked ? `color-mix(in srgb, ${accent} 14%, #1C1826)` : "#1C1826",
        borderColor: marked ? accent : "rgba(255,255,255,0.08)",
        borderWidth: marked ? 1.5 : 1, opacity: state === "dimmed" ? 0.6 : 1,
      }}>
      <span aria-hidden="true" className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] font-headline font-bold"
        style={{ background: state === "dimmed" ? "rgba(255,255,255,0.12)" : accent, color: state === "dimmed" ? "#F7F1E3" : "#0F0C14" }}>
        {LETTERS[index % 4]}
      </span>
      <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">{text}</span>
      {state === "correct" && <CheckCircle2 className="h-7 w-7 shrink-0 text-[#35D49A]" aria-label={copy.correctAnswerAria || "Correct answer"} />}
      {state === "wrong" && <XCircle className="h-7 w-7 shrink-0 text-[#FF5A5F]" aria-label={copy.wrongAnswerAria || "Your answer, wrong"} />}
    </div>
  );
}

function CategoryChip({ category, streak, content, copy }: { category: CategoryId; streak: number; content: GameContentData; copy: Record<string, string> }) {
  const def = categoryById(category); const Icon = CATEGORY_ICON[category];
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-white" style={{ background: def.color }}>
        <Icon className="h-4 w-4" />{categoryById(category).title}
      </span>
      {streak > 1 && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C98F22]/30 px-3.5 py-2 text-sm font-semibold text-[#F4C453]">
          <Flame className="h-4 w-4" />{streak} streak
        </span>
      )}
    </div>
  );
}
function GameScreen({ game, now, onAnswer, onAdvance, onClose, onPlayAgain, onDone, gameTitle, copy, content }: {
  game: GameState; now: number; gameTitle: string; copy: Record<string, string>; content: GameContentData;
  onAnswer: (i: number) => void; onAdvance: () => void; onClose: () => void;
  onPlayAgain: (() => void) | null; onDone: () => void;
}) {
  if (game.phase === "finished" && game.result) {
    return <Results result={game.result} onPlayAgain={onPlayAgain} onDone={onDone} gameTitle={gameTitle} copy={copy} content={content} />;
  }
  const current = game.current;
  if (!current) {
    return (
      <div className="grid min-h-[60dvh] place-items-center px-4 text-center">
        <div>
          <p className="text-lg font-bold">{copy.noQuestions || "No questions found"}</p>
          <p className="mt-1 text-sm text-[#A39DB0]">{copy.tryMixing || "Try mixing all the categories."}</p>
          <GoldButton className="mt-4" onClick={onDone}>{copy.backToStage || "Back to stage"}</GoldButton>
        </div>
      </div>
    );
  }
  const remaining = Math.max(0, (game.deadline - now) / 1000);
  const outcome = game.outcome;

  return (
    <div key={game.phase === "question" ? game.index : "reveal"} className="q-enter">
      <GameHeader game={game} onClose={onClose} copy={copy} />
      <main className="space-y-3.5 px-4 pb-4 pt-2">
        {game.phase === "question" ? (
          <>
            <CountdownRing remaining={remaining} limit={game.timeLimit} copy={copy} />
            <CategoryChip category={current.question.category} streak={game.streak} content={content} copy={copy} />
            <p className="sr-only">{copy.difficultyLabel || "Difficulty"} {current.question.difficulty} of 3</p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[1, 2, 3].map((d) => (
                <span key={d} className={`h-1.5 flex-1 rounded-full ${d <= current.question.difficulty ? "bg-[#F4C453]" : "bg-white/15"}`} />
              ))}
              <span className="ml-1 text-xs text-[#A39DB0]">{[copy.difficultyEasy || "Easy", copy.difficultyMedium || "Medium", copy.difficultyHard || "Hard"][current.question.difficulty - 1]}</span>
            </div>
            <h2 className="text-[22px] font-bold leading-snug">{current.question.text}</h2>
            <div className="space-y-2.5 pt-1">
              {current.options.map((option, i) => (
                <button key={`${game.index}-${i}`} type="button" onClick={() => onAnswer(i)}
                  className="block w-full text-left transition hover:border-[#F4C453]/60 active:scale-[0.98]" aria-label={`${copy.answerLabel || "Answer"} ${LETTERS[i]}: ${option}`}>
                  <AnswerRow index={i} text={option} state="open" copy={copy} />
                </button>
              ))}
            </div>
          </>
        ) : outcome ? (
          <Reveal game={game} current={current} outcome={outcome} onAdvance={onAdvance} copy={copy} />
        ) : null}
      </main>
    </div>
  );
}

function Reveal({ game, current, outcome, onAdvance, copy }: {
  game: GameState; current: PresentedQuestion; outcome: Outcome; onAdvance: () => void; copy: Record<string, string>;
}) {
  const stateFor = (i: number): RowState =>
    i === current.correctIndex ? "correct" : i === outcome.chosen ? "wrong" : "dimmed";
  const limit = modeById(game.mode).limit;
  const breakdown = [`${outcome.base} ${copy.answerPoints || "answer"}`, `+${outcome.speed} ${copy.speedPoints || "speed"}`,
    ...(outcome.streakBonus > 0 ? [`+${outcome.streakBonus} ${copy.streakPoints || "streak"}`] : [])].join("   ");
  return (
    <div className="relative">
      {outcome.isCorrect && <Confetti />}
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <h2 className={`pop text-3xl font-extrabold leading-tight ${outcome.isCorrect ? "" : "text-[#FF5A5F]"}`}>
            {outcome.isCorrect ? (copy.correct || "Correct!") : outcome.chosen === null ? (copy.timeUp || "Time’s up!") : (copy.notQuite || "Not quite")}
          </h2>
          <p className={`pop font-serif text-6xl font-bold leading-none ${outcome.isCorrect ? "text-[#F4C453]" : "text-[#A39DB0]"}`}>+{outcome.points}</p>
          {outcome.isCorrect ? (
            <p className="mt-2 text-[13px] font-semibold">{breakdown}</p>
          ) : game.mode === "survival" ? (
            <p className="mt-2 text-[13px] font-semibold text-[#A39DB0]">{game.lives === 1 ? (copy.lifeLeft || "1 life left") : `${game.lives} ${copy.livesLeft || "lives left"}`}</p>
          ) : null}
        </div>
        <img src={outcome.isCorrect ? "/images/owl_applaud.png" : "/images/owl_present.png"} alt="" aria-hidden="true"
          className="h-[130px] w-[120px] shrink-0 object-contain object-bottom" style={outcome.isCorrect ? undefined : { filter: "saturate(0.5)" }} />
      </div>
      <div className="mt-3 space-y-2.5">
        {current.options.map((option, i) => (
          <AnswerRow key={i} index={i} text={option} state={stateFor(i)} compact copy={copy}
            shake={i === outcome.chosen && !outcome.isCorrect} />
        ))}
      </div>
      <Card className="mt-4 p-4">
        <p className="flex items-center gap-2 font-headline font-bold text-[#F4C453]"><Lightbulb className="h-5 w-5" />{copy.didYouKnow || "Did you know?"}</p>
        <p className="mt-2 text-[15px] leading-relaxed">{current.question.explanation}</p>
      </Card>
      <div className="pt-4">
        <GoldButton onClick={onAdvance} className="w-full">
          {limit !== null && game.index + 1 >= limit ? (copy.seeScore || "See your score") : (copy.nextQuestion || "Next question")}
        </GoldButton>
      </div>
    </div>
  );
}

function Results({ result, onPlayAgain, onDone, gameTitle, copy, content }: { result: GameResult; onPlayAgain: (() => void) | null; onDone: () => void; gameTitle: string; copy: Record<string, string>; content: GameContentData }) {
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    let raf = 0; const start = performance.now() + 300;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / 1000));
      setShown(Math.round(result.score * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [result.score]);

  const headline = result.isNewBest ? (copy.newBest || "New personal best")
    : result.answered > 0 && result.correct === result.answered ? (copy.flawless || "A flawless show")
    : result.mode === "daily" ? (copy.tonightScore || "Tonight’s score")
    : result.correct >= result.answered * 0.6 ? (copy.bravo || "Bravo!") : (copy.curtainCall || "Curtain call");
  const shareText = `${copy.shareIntro || "I scored"} ${fmt(result.score)} ${copy.inMode || "in"} ${gameTitle} ${gameDataText(content, "modes", result.mode, "title", modeById(result.mode).title)}: ${result.correct}/${result.answered} ${copy.correctCountLabel || "correct"}.`;

  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: gameTitle, text: shareText }); return; }
      await navigator.clipboard.writeText(shareText);
      setCopied(true); window.setTimeout(() => setCopied(false), 2000);
    } catch { /* cancelled */ }
  };

  const stats: { icon: LucideIcon; color: string; value: string; label: string }[] = [
    { icon: Check, color: "#35D49A", value: `${result.correct}/${result.answered}`, label: copy.correctLabel || "correct" },
    { icon: Flame, color: "#F2711C", value: String(result.bestStreak), label: copy.bestStreak || "best streak" },
    { icon: Timer, color: "#9D6CF0", value: `${result.averageSeconds.toFixed(1)}s`, label: copy.average || "average" },
  ];

  return (
    <div className="relative px-4 pb-6 pt-2">
      {(result.isNewBest || result.unlocked.length > 0) && <Confetti />}
      <img src="/images/owl_applaud.png" alt="" aria-hidden="true" className="mx-auto h-[220px] w-auto object-contain" />
      <h2 className="text-center text-2xl font-bold">{headline}</h2>
      <p className="mt-1 text-center font-serif text-[76px] font-bold leading-none text-[#F4C453]" aria-label={`Score ${result.score}`}>
        {fmt(shown)}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-3 text-center">
              <Icon className="mx-auto h-6 w-6" style={{ color: s.color }} />
              <p className="mt-1 font-mono text-lg font-bold tabular-nums">{s.value}</p>
              <p className="text-xs text-[#A39DB0]">{s.label}</p>
            </Card>
          );
        })}
      </div>
      {result.mode === "survival" && <p className="mt-3 text-center font-headline font-semibold text-[#A39DB0]">{copy.youReachedLevel || "You reached level"} {result.level}</p>}
      <div className="mt-3 space-y-2.5">
        {result.unlocked.map((id) => (
          <Card key={id} className="flex items-center gap-4 p-3.5">
            <MedalBadge id={id} unlocked size={58} />
            <div>
              <p className="text-sm text-[#A39DB0]">{copy.badgeUnlocked || "Badge unlocked"}</p>
              <p className="text-lg font-bold leading-tight">{achievementById(id).title}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-5 space-y-2">
        {onPlayAgain && (
          <GoldButton onClick={onPlayAgain} className="flex w-full items-center justify-center gap-2">
            <Play className="h-5 w-5 fill-current" />{copy.playAgain || "Play again"}
          </GoldButton>
        )}
        <button type="button" onClick={() => void share()}
          className="mx-auto flex items-center gap-2 py-2 font-semibold text-[#F4C453] hover:underline">
          <Share2 className="h-5 w-5" />{copied ? (copy.copied || "Copied to clipboard") : (copy.shareScore || "Share score")}
        </button>
        <button type="button" onClick={onDone}
          className="flex w-full items-center justify-center gap-2 rounded-full py-2.5 font-headline font-bold hover:bg-white/5">
          <RotateCcw className="h-5 w-5" />{copy.backToStage || "Back to stage"}
        </button>
      </div>
    </div>
  );
}

