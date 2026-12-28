/**
 * Exam Race coverage catalogue.
 *
 * This is the source of truth for the agreed expansion scope. A combination
 * is NOT playable as board-specific revision until its own specification has
 * been checked and its 400-question bank passes getVerifiedBankStatus().
 *
 * WJEC and Eduqas are kept separate: they are distinct qualifications/routes.
 * The catalogue intentionally records the requested matrix without claiming
 * every board offers every subject/qualification combination.
 */
import type { ExamRaceBoard, ExamRaceQualification } from "@/lib/exam-race-question-bank";

export const EXAM_RACE_SUBJECTS = [
  "Maths",
  "English Language",
  "English Literature",
  "Biology",
  "Chemistry",
  "Physics",
] as const;

export type ExamRaceSubject = (typeof EXAM_RACE_SUBJECTS)[number];

export const EXAM_RACE_BOARDS: readonly ExamRaceBoard[] = [
  "AQA",
  "Pearson Edexcel",
  "OCR",
  "WJEC",
  "Eduqas",
  "CCEA",
];

export const EXAM_RACE_QUALIFICATIONS: readonly ExamRaceQualification[] = [
  "GCSE",
  "A-level",
];

export type ExamRaceCatalogStatus =
  | "ready"
  | "in-progress"
  | "awaiting-specification-review";

export type ExamRaceCatalogEntry = {
  qualification: ExamRaceQualification;
  subject: ExamRaceSubject;
  examBoard: ExamRaceBoard;
  targetQuestions: 400;
  status: ExamRaceCatalogStatus;
  specificationCode?: string;
};

/**
 * All requested combinations are tracked. Only AQA GCSE Maths is marked
 * ready because it is the only currently implemented and verified bank.
 * Remaining combinations require qualification availability and specification
 * verification before any board-specific questions can be released.
 */
export const EXAM_RACE_BANK_CATALOG: readonly ExamRaceCatalogEntry[] =
  EXAM_RACE_QUALIFICATIONS.flatMap((qualification) =>
    EXAM_RACE_SUBJECTS.flatMap((subject) =>
      EXAM_RACE_BOARDS.map((examBoard) => {
        const isExistingBank =
          qualification === "GCSE" &&
          subject === "Maths" &&
          examBoard === "AQA";

        return {
          qualification,
          subject,
          examBoard,
          targetQuestions: 400 as const,
          status: isExistingBank
            ? ("ready" as const)
            : ("awaiting-specification-review" as const),
          ...(isExistingBank ? { specificationCode: "8300" } : {}),
        };
      }),
    ),
  );

export const EXAM_RACE_CATALOG_TOTAL =
  EXAM_RACE_BANK_CATALOG.length;

export const EXAM_RACE_CATALOG_READY =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.status === "ready").length;

export const EXAM_RACE_CATALOG_REMAINING =
  EXAM_RACE_CATALOG_TOTAL - EXAM_RACE_CATALOG_READY;

export function getExamRaceCatalogEntry(
  qualification: ExamRaceQualification,
  subject: string,
  examBoard: ExamRaceBoard,
) {
  return EXAM_RACE_BANK_CATALOG.find(
    (entry) =>
      entry.qualification === qualification &&
      entry.subject === subject &&
      entry.examBoard === examBoard,
  );
}
