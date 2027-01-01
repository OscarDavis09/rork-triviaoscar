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

export const EXAM_RACE_TARGET_PER_BANK = 100;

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
  const uniqueIds = new Set(matching.map((question) => question.id.trim()));
  const uniqueQuestionText = new Set(matching.map((question) => question.question.trim()));
  const verified = matching.filter(
    (question) =>
      question.id.trim().length > 0 &&
      question.question.trim().length > 0 &&
      question.answers.length === 4 &&
      new Set(question.answers.map((answer) => answer.trim())).size === 4 &&
      question.correctAnswerIndex >= 0 &&
      question.correctAnswerIndex < 4 &&
      question.explanation.trim().length > 0 &&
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
    uniqueQuestionText: uniqueQuestionText.size,
    verified: verified.length,
    target: EXAM_RACE_TARGET_PER_BANK,
    ready: uniqueIds.size >= EXAM_RACE_TARGET_PER_BANK &&
      uniqueQuestionText.size >= EXAM_RACE_TARGET_PER_BANK &&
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

/** Rotate options while preserving the correct answer after a sample is selected. */
function rebalanceSampleAnswerPositions(questions: ExamRaceQuestion[]): ExamRaceQuestion[] {
  return questions.map((question, index) => {
    const shift = index % 4;
    const answers = [
      ...question.answers.slice(shift),
      ...question.answers.slice(0, shift),
    ] as [string, string, string, string];
    return {
      ...question,
      answers,
      correctAnswerIndex: ((question.correctAnswerIndex - shift + 4) % 4) as 0 | 1 | 2 | 3,
    };
  });
}

/**
 * Select one balanced sample across interleaved question families.
 * Input order must be variant-major: all families for variant 1, then all
 * families for variant 2, and so on. This is used by the generated GCSE maths and English Language
 * banks, which produce 10 variants per family in that order.
 */
export function selectBalancedQuestionFamilySample(
  questions: ExamRaceQuestion[],
  familyCount: number,
  variantsPerFamily: number,
  target = EXAM_RACE_TARGET_PER_BANK,
): ExamRaceQuestion[] {
  if (
    !Number.isInteger(familyCount) || familyCount < 1 ||
    !Number.isInteger(variantsPerFamily) || variantsPerFamily < 1 ||
    !Number.isInteger(target) || target < 1 ||
    questions.length !== familyCount * variantsPerFamily ||
    target > questions.length
  ) {
    throw new Error("Question-family sample dimensions do not match the generated bank.");
  }

  const basePerFamily = Math.floor(target / familyCount);
  const extraFamilies = target % familyCount;
  const sampled: ExamRaceQuestion[] = [];

  for (let familyIndex = 0; familyIndex < familyCount; familyIndex += 1) {
    const familySampleCount = basePerFamily + (familyIndex < extraFamilies ? 1 : 0);
    for (let sampleIndex = 0; sampleIndex < familySampleCount; sampleIndex += 1) {
      const variantIndex = Math.floor(sampleIndex * variantsPerFamily / familySampleCount);
      const question = questions[variantIndex * familyCount + familyIndex];
      if (!question) {
        throw new Error("Question-family sample referenced a missing generated question.");
      }
      sampled.push(question);
    }
  }

  if (sampled.length !== target) {
    throw new Error("Question-family sample did not produce the requested number of questions.");
  }
  return rebalanceSampleAnswerPositions(sampled);
}

/**
 * Select a deterministic, evenly spaced 100-question sample from a larger
 * generated bank and rebalance answer positions after sampling.
 */
export function selectHundredQuestionSample(
  questions: ExamRaceQuestion[],
): ExamRaceQuestion[] {
  const sampled = questions.filter((_, index) => index % 4 === 0).slice(0, 100);
  return rebalanceSampleAnswerPositions(sampled);
}
