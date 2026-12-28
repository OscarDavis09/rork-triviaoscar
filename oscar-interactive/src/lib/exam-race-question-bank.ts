/**
 * Exam Race question-bank data contract.
 *
 * Every board-specific question must be original, checked against the
 * relevant published specification, and carry traceable metadata.
 * Keep general revision questions separate from board-specific banks.
 */

export type ExamRaceQualification = "GCSE" | "A-level";
export type ExamRaceBoard =
  | "AQA"
  | "Pearson Edexcel"
  | "OCR"
  | "WJEC"
  | "Eduqas"
  | "CCEA";
export type ExamRaceTier = "Foundation" | "Higher" | "Not applicable";
export type ExamRaceDifficulty = "Foundation" | "Standard" | "Challenging";

export type ExamRaceQuestion = {
  /** Stable unique ID; do not use the question wording as the identity. */
  id: string;
  qualification: ExamRaceQualification;
  subject: string;
  examBoard: ExamRaceBoard;
  specificationCode: string;
  specificationVersion: string;
  topic: string;
  subtopic: string;
  tier: ExamRaceTier;
  difficulty: ExamRaceDifficulty;
  questionType: "multiple-choice";
  question: string;
  answers: [string, string, string, string];
  correctAnswerIndex: 0 | 1 | 2 | 3;
  explanation: string;
  learningObjective: string;
  /** Short description of the specification section used to verify alignment. */
  specificationReference: string;
  /** Must be original wording, not copied from a past paper or mark scheme. */
  originalityChecked: boolean;
};

export type ExamRaceBankKey = {
  qualification: ExamRaceQualification;
  subject: string;
  examBoard: ExamRaceBoard;
};

export const EXAM_RACE_TARGET_PER_BANK = 400;

/** A bank is eligible for board-specific play only when it is complete. */
export function getVerifiedBankStatus(
  questions: ExamRaceQuestion[],
  key: ExamRaceBankKey,
) {
  const matching = questions.filter(
    (question) =>
      question.qualification === key.qualification &&
      question.subject === key.subject &&
      question.examBoard === key.examBoard,
  );
  const uniqueIds = new Set(matching.map((question) => question.id));
  const verified = matching.filter(
    (question) =>
      question.id.trim().length > 0 &&
      question.specificationCode.trim().length > 0 &&
      question.specificationVersion.trim().length > 0 &&
      question.topic.trim().length > 0 &&
      question.subtopic.trim().length > 0 &&
      question.learningObjective.trim().length > 0 &&
      question.specificationReference.trim().length > 0 &&
      question.originalityChecked,
  );

  return {
    total: matching.length,
    unique: uniqueIds.size,
    verified: verified.length,
    target: EXAM_RACE_TARGET_PER_BANK,
    ready: uniqueIds.size >= EXAM_RACE_TARGET_PER_BANK &&
      verified.length >= EXAM_RACE_TARGET_PER_BANK,
  };
}

/** Persist exposure separately for each exact board/subject/qualification bank. */
export function getSeenQuestionStorageKey(key: ExamRaceBankKey) {
  return [
    "exam-race-seen-v2",
    key.qualification,
    key.subject,
    key.examBoard,
  ].join(":");
}

/** Prioritise unseen IDs, then shuffle the selected pool for each new race. */
export function selectUnseenQuestions<T extends { id: string }>(
  questions: T[],
  seenIds: string[],
  random: () => number = Math.random,
): T[] {
  const seen = new Set(seenIds);
  const unseen = questions.filter((question) => !seen.has(question.id));
  const pool = [...(unseen.length > 0 ? unseen : questions)];

  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]];
  }

  return pool;
}
