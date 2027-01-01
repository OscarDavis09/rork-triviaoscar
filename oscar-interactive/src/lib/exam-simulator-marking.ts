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
    return answer.trim() !== "" && Number(answer) === question.correctAnswerIndex ? 1 : 0;
  }
  if (!answer.trim() || selfAwardedMark === undefined || !Number.isFinite(selfAwardedMark)) return 0;
  return Math.max(0, Math.min(question.marks, Math.floor(selfAwardedMark)));
}

export function markExamPaper(
  questions: MarkableExamQuestion[],
  answers: Record<string, string>,
  selfAwardedMarks: Record<string, number> = {},
): { awarded: number; maximum: number; percentage: number } {
  const maximum = questions.reduce((total, question) => total + question.marks, 0);
  const awarded = questions.reduce(
    (total, question) => total + markExamQuestion(question, answers[question.id] ?? "", selfAwardedMarks[question.id]),
    0,
  );
  return { awarded, maximum, percentage: maximum ? Math.round((awarded / maximum) * 100) : 0 };
}
