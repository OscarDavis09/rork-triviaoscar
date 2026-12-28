export type ExamRaceScoreBreakdown = {
  total: number;
  base: number;
  speedBonus: number;
  streakBonus: number;
};

export function calculateExamRaceScore(
  correct: boolean,
  timeLeft: number,
  currentStreak: number,
): ExamRaceScoreBreakdown {
  if (!correct) {
    return { total: 0, base: 0, speedBonus: 0, streakBonus: 0 };
  }

  const safeTimeLeft = Math.min(30, Math.max(0, timeLeft));
  const base = 500;
  const speedBonus = Math.round((safeTimeLeft / 30) * 500);
  const streakBonus = Math.min(Math.max(0, currentStreak) * 50, 250);

  return {
    total: base + speedBonus + streakBonus,
    base,
    speedBonus,
    streakBonus,
  };
}
