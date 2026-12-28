// Editable game wording: defaults live here in code; owner edits made on the hidden /edit page
// The gameCopy group also supplies shared labels for tabs, statistics, awards, rankings and confirmation dialogs.
import { QUESTIONS } from "@/game/bank";
import type { Question } from "@/game/trivia";
// are stored on the server and merged over these defaults.
export type ContentJsonValue = string | number | boolean | null | ContentJsonValue[] | { [key: string]: ContentJsonValue };

export type SiteContentData = {
  gameTitle: string;
  dailyTitle: string;
  dailyButtonText: string;
  dailyDoneText: string;
  categoriesHeading: string;
  categoriesHint: string;
  footerLine: string;
  aboutHeading: string;
  aboutPara1: string;
  aboutPara2: string;
  howHeading: string;
  howPara: string;
  progressHeading: string;
  progressPara: string;
  gameCopy: Record<string, string>;
  gameData: { [key: string]: ContentJsonValue };
  questionBank: Question[];
};

export const DEFAULT_CONTENT: SiteContentData = {
  gameTitle: "Oscar\u2019s Trivia",
  dailyTitle: "Daily\nChallenge",
  dailyButtonText: "Play tonight\u2019s 10",
  dailyDoneText: "correct. Back tomorrow.",
  categoriesHeading: "Your categories",
  categoriesHint: "Tap to choose. Daily Challenge always mixes everything.",
  footerLine: "15 seconds a question \u00b7 speed and streak bonuses \u00b7",
  aboutHeading: "About Oscar\u2019s Trivia",
  aboutPara1:
    "Oscar\u2019s Trivia is a free game-show trivia game you play in your browser \u2014 no downloads, no account and nothing to install. Oscar the owl hosts every show from a dark theatre stage, with marquee lights, sound effects and confetti. The built-in bank has",
  aboutPara2:
    "hand-written questions with an explanation after every answer, across 22 categories: General Knowledge, History, Geography, Science, Sport, Music, Movies & TV, Business, Politics, Food & Drink, Celebrity & Entertainment, Nature, Books, Art & Design, Myths & Legends, British Life, Words, Technology, Video Games, Space, Transport and Inventions. You are shown questions you have not seen before until you have been through your chosen categories. Each category has easy, medium and hard questions, so a game can mix everything or focus on just your favourite subjects.",
  howHeading: "How to play",
  howPara:
    "You get four answers and 15 seconds per question. Correct answers score base points for the difficulty (100 to 200), plus a speed bonus of up to 100 points for answering quickly and a streak bonus of 25 points for each consecutive correct answer after your first. After every question the correct answer is revealed with a short \u201cDid you know?\u201d explanation. Classic mode is 10 questions from easy to hard. Endless ends at your first wrong answer or timeout. Survival gives you three lives while the clock tightens at higher levels. The Daily Challenge is the same 10 questions for everyone on that date, with one scored attempt per day.",
  progressHeading: "Progress, badges and rankings",
  progressPara:
    "Your high scores, accuracy by category, daily streak and 14 achievement badges are saved in this browser on your device, so they are still here next visit. The Stats tab shows your accuracy and average answering time, Awards tracks every badge, and Ranks lists your best scores in each mode. Online leaderboards are planned for a later version.",
  gameCopy: {
    categoriesHeading: "Your categories", categoriesHint: "Tap to choose. Daily Challenge always mixes everything.",
    noScores: "No scores yet", finishMode: "Finish a game to take first place.", bestScores: "Your best scores in this browser. Online rankings are not available yet.",
    question: "Question", level: "Level", leaveGame: "Leave game", noQuestions: "No questions found", tryMixing: "Try mixing all the categories.",
    correct: "Correct!", timeUp: "Time’s up!", notQuite: "Not quite", didYouKnow: "Did you know?", seeScore: "See your score", nextQuestion: "Next question",
    newBest: "New personal best", flawless: "A flawless show", tonightScore: "Tonight’s score", bravo: "Bravo!", curtainCall: "Curtain call",
    correctLabel: "correct", bestStreak: "best streak", average: "average", badgeUnlocked: "Badge unlocked", playAgain: "Play again", shareScore: "Share score", copied: "Copied to clipboard", backToStage: "Back to stage",
    returnMain: "Return to main page", leaveTitle: "Leave the game?", leaveDaily: "This uses up today's attempt. Your score so far is kept.",
    leaveOther: "Your score so far is kept.", keepPlaying: "Keep playing", leaveButton: "Leave",
    resetTitle: "Reset all progress?", resetBody: "Scores, stats and badges will be cleared. Today's Daily Challenge attempt is kept.",
    cancel: "Cancel", resetButton: "Reset", tabPlay: "Play", tabStats: "Stats", tabAwards: "Awards", tabRanks: "Ranks",
    statsTitle: "Stats", gamesPlayed: "Games played", correctAnswers: "Correct answers", dayStreak: "Day streak",
    bestAnswerStreak: "Best answer streak", averageTime: "Average time", bestSurvivalLevel: "Best Survival level",
    playToSeeAccuracy: "Play a game to see your accuracy", accuracyOver: "accuracy over", notPlayed: "Not played",
    soundEffects: "Sound effects", vibration: "Vibration", resetAllProgress: "Reset all progress",
    silentSwitch: "Sounds respect your device silent switch where the browser allows it.",
    awardsTitle: "Awards", badgesUnlocked: "badges unlocked", unlocked: "Unlocked",
    ranksTitle: "Ranks", modeLabel: "Mode",
    finishModePrompt: "Finish a", toTakeFirst: "game to take first place.",
    startStreak: "Start a streak", dayStreakLabel: "day streak", pointsLabel: "points",
    gameModes: "Game modes", mixAll: "Mix all", bestLabel: "Best", streakLabel: "streak", questionsLabel: "questions",
    suddenDeath: "Sudden death", levelLabel: "Level", livesLabel: "lives", lifeLeft: "1 life left", livesLeft: "lives left",
    secondsLeft: "seconds left", scoreLabel: "Score", correctCountLabel: "correct",
    answerPoints: "answer", speedPoints: "speed", streakPoints: "streak",
    difficultyLabel: "Difficulty", difficultyEasy: "Easy", difficultyMedium: "Medium", difficultyHard: "Hard",
    answerLabel: "Answer", correctAnswerAria: "Correct answer", wrongAnswerAria: "Your answer, wrong",
    shareIntro: "I scored", inMode: "in", youReachedLevel: "You reached level",
  },
  gameData: {
    categories: {
      general: { title: "General Knowledge", short: "General" }, history: { title: "History", short: "History" },
      geography: { title: "Geography", short: "Geography" }, science: { title: "Science", short: "Science" },
      sport: { title: "Sport", short: "Sport" }, music: { title: "Music", short: "Music" },
      screen: { title: "Movies & TV", short: "Movies & TV" }, business: { title: "Business", short: "Business" },
      politics: { title: "Politics", short: "Politics" }, food: { title: "Food & Drink", short: "Food" },
      celebrity: { title: "Celebrity & Entertainment", short: "Celebrity" }, nature: { title: "Nature & Animals", short: "Nature" },
      literature: { title: "Books & Literature", short: "Books" }, art: { title: "Art & Design", short: "Art" },
      mythology: { title: "Myths & Legends", short: "Myths" }, britain: { title: "British Life", short: "Britain" },
      words: { title: "Words & Language", short: "Words" }, technology: { title: "Technology", short: "Tech" },
      gaming: { title: "Video Games", short: "Gaming" }, space: { title: "Space", short: "Space" },
      transport: { title: "Cars & Transport", short: "Transport" }, inventions: { title: "Inventions & Discoveries", short: "Inventions" },
    },
    modes: {
      classic: { title: "Classic", rules: "10 questions, easy to hard" },
      endless: { title: "Endless", rules: "One wrong answer ends it" },
      daily: { title: "Daily Challenge", rules: "Tonight's 10, one attempt" },
      survival: { title: "Survival", rules: "Three lives, faster clock" },
    },
    achievements: {
      debut: { title: "Opening Night", detail: "Finish your first game" },
      quickThinker: { title: "Quick Thinker", detail: "5 correct answers within 3 seconds in one game" },
      hotStreak: { title: "Hot Streak", detail: "Answer 5 in a row" },
      unstoppable: { title: "Unstoppable", detail: "Answer 10 in a row" },
      perfectTen: { title: "Perfect Ten", detail: "Score 10/10 in Classic or Daily" },
      bigScore: { title: "Headliner", detail: "Score 2,000 points in one game" },
      marathon: { title: "Marathon Mind", detail: "20 correct in one Endless run" },
      survivor: { title: "Survivor", detail: "Reach level 5 in Survival" },
      dailyDebut: { title: "Tonight's Guest", detail: "Finish a Daily Challenge" },
      threeNights: { title: "Encore", detail: "Play 3 days in a row" },
      fullWeek: { title: "Full Week Run", detail: "Play 7 days in a row" },
      century: { title: "Century", detail: "100 correct answers" },
      scholar: { title: "Scholar", detail: "500 correct answers" },
      allRounder: { title: "All-Rounder", detail: "A correct answer in all 22 categories" },
    },
  },
  questionBank: QUESTIONS,
};

export function mergeContent(overrides: unknown): SiteContentData {
  if (typeof overrides !== "object" || overrides === null || Array.isArray(overrides)) return { ...DEFAULT_CONTENT };
  const out: SiteContentData = { ...DEFAULT_CONTENT };
  const rec = overrides as Record<string, unknown>;
  (Object.keys(DEFAULT_CONTENT) as (keyof SiteContentData)[]).forEach((key) => {
    const v = rec[key];
    if (typeof v === "string") (out as Record<string, unknown>)[key] = v;
    else if (key === "questionBank" && Array.isArray(v)) {
      out.questionBank = v as Question[];
    }
    else if (key === "gameData" && typeof v === "object" && v !== null && !Array.isArray(v)) {
      out.gameData = { ...DEFAULT_CONTENT.gameData };
      for (const [groupKey, groupValue] of Object.entries(v)) {
        const baseGroup = out.gameData[groupKey];
        if (typeof groupValue === "object" && groupValue !== null && !Array.isArray(groupValue) && typeof baseGroup === "object" && baseGroup !== null && !Array.isArray(baseGroup)) {
          out.gameData[groupKey] = { ...baseGroup, ...groupValue } as ContentJsonValue;
        }
      }
    }
    else if (key === "gameCopy" && typeof v === "object" && v !== null && !Array.isArray(v)) {
      out.gameCopy = { ...DEFAULT_CONTENT.gameCopy };
      for (const [copyKey, copyValue] of Object.entries(v)) if (typeof copyValue === "string" && copyKey in out.gameCopy) out.gameCopy[copyKey] = copyValue;
    }
  });
  return out;
}
