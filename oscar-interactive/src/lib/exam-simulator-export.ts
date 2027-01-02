export type ExamResultCsvMetadata = {
  paperTitle: string;
  board: string;
  subject: string;
  specificationCode?: string;
  tier?: string;
  durationMinutes: number;
  maximumMarks: number;
  awardedMarks: number;
  percentage: number | null;
};

export type ExamResultCsvQuestion = {
  number: number;
  title: string;
  topic: string;
  prompt: string;
  maximumMarks: number;
  awardedMarks: number;
  markingMethod: string;
  selfAwardedMark?: number;
  response: string;
  guidance: string;
};

function csvCell(value: string | number | undefined): string {
  let text = value === undefined ? "" : String(value);
  // Prevent spreadsheet formula injection from free-text student responses.
  if (typeof value === "string" && /^[\s]*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

export function buildExamResultCsv(
  metadata: ExamResultCsvMetadata,
  questions: ExamResultCsvQuestion[],
): string {
  const rows: (string | number | undefined)[][] = [
    ["Exam", metadata.paperTitle],
    ["Exam board", metadata.board],
    ["Subject", metadata.subject],
    ["Specification", metadata.specificationCode],
    ["Tier", metadata.tier],
    ["Duration (minutes)", metadata.durationMinutes],
    ["Maximum marks", metadata.maximumMarks],
    ["Marks awarded", metadata.awardedMarks],
    ["Self-assessed percentage", metadata.percentage === null ? "Not yet available" : metadata.percentage + "%"],
    [],
    ["Question number", "Question title", "Topic", "Question prompt", "Maximum marks", "Marks awarded", "Marking method", "Self-awarded mark", "Student response", "Indicative marking guidance"],
    ...questions.map(question => [
      question.number,
      question.title,
      question.topic,
      question.prompt,
      question.maximumMarks,
      question.awardedMarks,
      question.markingMethod,
      question.selfAwardedMark,
      question.response,
      question.guidance,
    ]),
  ];
  return rows.map(row => row.map(csvCell).join(",")).join("\r\n");
}
