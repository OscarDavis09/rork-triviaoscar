export type MarkableExamQuestion = {
  id: string;
  marks: number;
  type: string;
  correctAnswerIndex?: number;
};

/** Multiple-choice items are key-marked; written answers are never keyword-guessed. */
export function markExamQuestion(
  question: MarkableExamQuestion,
  answer: string,
  selfAwardedMark?: number,
): number {
  if (question.type === "mcq") {
    return answer.trim() !== "" && Number(answer) === question.correctAnswerIndex ? question.marks : 0;
  }
  if (!answer.trim() || selfAwardedMark === undefined || !Number.isFinite(selfAwardedMark)) return 0;
  return Math.max(0, Math.min(question.marks, Math.floor(selfAwardedMark)));
}

export function markExamPaper(
  questions: MarkableExamQuestion[],
  answers: Record<string, string>,
  selfAwardedMarks: Record<string, number> = {},
): { awarded: number; maximum: number; assessedMaximum: number; percentage: number | null } {
  const maximum = questions.reduce((total, question) => total + question.marks, 0);
  const awarded = questions.reduce(
    (total, question) => total + markExamQuestion(question, answers[question.id] ?? "", selfAwardedMarks[question.id]),
    0,
  );
  const assessedMaximum = questions.reduce((total, question) => {
    const answer = answers[question.id] ?? "";
    const selfMark = selfAwardedMarks[question.id];
    const assessed = question.type === "mcq" || !answer.trim() || (selfMark !== undefined && Number.isFinite(selfMark));
    return total + (assessed ? question.marks : 0);
  }, 0);
  const percentage = maximum > 0 && assessedMaximum === maximum ? Math.round((awarded / maximum) * 100) : null;
  return { awarded, maximum, assessedMaximum, percentage };
}

/** Count whitespace-separated words without treating empty input as one word. */
export function countWords(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Calculate time remaining from an absolute deadline so closed/background tabs cannot pause an exam. */
export function getRemainingExamSeconds(deadlineAt: number, now: number): number {
  return Math.max(0, Math.ceil((deadlineAt - now) / 1000));
}

export type WrittenAssessmentStatus = "unanswered" | "awaiting-self-assessment" | "self-assessed";

/** Describe written-response assessment accurately, including unanswered questions. */
export function getWrittenAssessmentStatus(answer: string, selfAwardedMark?: number): WrittenAssessmentStatus {
  if (!answer.trim()) return "unanswered";
  if (selfAwardedMark === undefined || !Number.isFinite(selfAwardedMark)) return "awaiting-self-assessment";
  return "self-assessed";
}
