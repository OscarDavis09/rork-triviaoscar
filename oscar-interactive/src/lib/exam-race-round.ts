export type RoundQuestion = {
  id?: string;
  question: string;
};

export const EXAM_RACE_QUESTIONS_PER_ROUND = 10;

/**
 * Select a short, shuffled race from questions the player has not seen yet.
 * If fewer than a full round remain, use only those remaining questions.
 * Start a fresh shuffled cycle only after every available question was seen.
 */
export function selectExamRaceRound<T extends RoundQuestion>(
  available: readonly T[],
  seenKeys: readonly string[],
  random: () => number = Math.random,
  roundSize = EXAM_RACE_QUESTIONS_PER_ROUND,
): T[] {
  if (available.length === 0 || roundSize <= 0) return [];

  const seen = new Set(seenKeys);
  const unseen = available.filter((item) => !seen.has(item.id || item.question));
  const pool = [...(unseen.length > 0 ? unseen : available)];

  for (let index = pool.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [pool[index], pool[randomIndex]] = [pool[randomIndex], pool[index]];
  }

  return pool.slice(0, Math.min(roundSize, pool.length));
}


/** Return only questions the player answered incorrectly or left unanswered. */
export function selectIncorrectQuestions<T>(
  questions: readonly T[],
  answers: readonly boolean[],
): T[] {
  return questions.filter((_, index) => answers[index] !== true);
}
