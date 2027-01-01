import { EXAM_RACE_BANK_CATALOG } from "./exam-race-bank-catalog";
import { getVerifiedBankStatus, type ExamRaceQuestion, type ExamRaceQualification, type ExamRaceBoard } from "./exam-race-question-bank";
import { EXAM_RACE_QUESTION_BANKS } from "./exam-race-question-banks";

export type VerifiedExamSimulatorBank = {
  key: string;
  questions: ExamRaceQuestion[];
  specificationCode: string;
  bankSubject: string;
};

export function getVerifiedExamSimulatorBank(
  qualification: ExamRaceQualification,
  examBoard: ExamRaceBoard,
  subject: string,
): VerifiedExamSimulatorBank | null {
  const bankSubject = subject === "Mathematics" ? "Maths" : subject;
  const catalog = EXAM_RACE_BANK_CATALOG.find((entry) =>
    entry.qualification === qualification &&
    entry.examBoard === examBoard &&
    entry.subject === bankSubject
  );
  if (!catalog || catalog.status !== "ready" || catalog.availability !== "confirmed") return null;

  const match = Object.entries(EXAM_RACE_QUESTION_BANKS).find(([, questions]) =>
    questions.length > 0 &&
    questions[0].qualification === qualification &&
    questions[0].examBoard === examBoard &&
    questions[0].subject === bankSubject
  );
  if (!match) return null;

  const [key, questions] = match;
  const status = getVerifiedBankStatus(questions, {
    qualification,
    subject: bankSubject,
    examBoard,
  });
  if (!status.ready) return null;

  return {
    key,
    questions,
    specificationCode: questions[0].specificationCode,
    bankSubject,
  };
}

function seededShuffle<T>(items: T[], seedText: string): T[] {
  let seed = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    seed = Math.imul(seed ^ seedText.charCodeAt(i), 16777619);
  }
  const output = [...items];
  let state = seed >>> 0;
  for (let i = output.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}

/** Build deterministic, non-overlapping 30-question revision sets from a verified bank. */
export function buildExamSimulatorQuestionSet(
  bank: VerifiedExamSimulatorBank,
  tier: string,
  paperNumber: number,
  questionCount = 30,
): ExamRaceQuestion[] | null {
  if (!Number.isInteger(paperNumber) || paperNumber < 1 || paperNumber > 3) return null;
  if (!Number.isInteger(questionCount) || questionCount < 1) return null;
  const eligible = bank.questions.filter((question) =>
    tier === "Not applicable" ||
    question.tier === "Not applicable" ||
    question.tier === tier
  );
  if (eligible.length < paperNumber * questionCount) return null;
  const ordered = seededShuffle(eligible, [bank.key, tier].join("|"));
  return ordered.slice((paperNumber - 1) * questionCount, paperNumber * questionCount);
}
