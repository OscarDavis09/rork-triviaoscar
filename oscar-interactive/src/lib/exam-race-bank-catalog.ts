/**
 * Exam Race coverage catalogue.
 *
 * Availability confirmation and bank readiness are deliberately separate:
 * an official specification can exist while its 100-question bank is still
 * being researched, written and quality-checked.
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
  targetQuestions: 100;
  status: ExamRaceCatalogStatus;
  /** Official qualification codes confirmed on the awarding body's site. */
  specificationCodes: readonly string[];
  availability: "confirmed" | "awaiting-confirmation" | "not-offered";
};

type CombinationKey = `${ExamRaceQualification}|${ExamRaceSubject}|${ExamRaceBoard}`;

/**
 * Official current qualification listings checked so far.
 * Where an awarding body offers more than one specification route (e.g.
 * OCR Biology A/B), all confirmed codes are recorded rather than silently
 * choosing one. A question bank still needs route-specific content review.
 */
const CONFIRMED_SPECIFICATIONS: Partial<Record<CombinationKey, readonly string[]>> = {
  "GCSE|Maths|AQA": ["8300"],
  "GCSE|English Language|AQA": ["8700"],
  "GCSE|English Literature|AQA": ["8702"],
  "GCSE|Biology|AQA": ["8461"],
  "GCSE|Chemistry|AQA": ["8462"],
  "GCSE|Physics|AQA": ["8463"],
  "A-level|Maths|AQA": ["7357"],
  "A-level|English Language|AQA": ["7702"],
  "A-level|English Literature|AQA": ["7712", "7717"],
  "A-level|Biology|AQA": ["7402"],
  "A-level|Chemistry|AQA": ["7405"],
  "A-level|Physics|AQA": ["7408"],

  "GCSE|Maths|OCR": ["J560"],
  "GCSE|English Language|OCR": ["J351"],
  "GCSE|English Literature|OCR": ["J352"],
  "GCSE|Biology|OCR": ["J247", "J257"],
  "GCSE|Chemistry|OCR": ["J248", "J258"],
  "GCSE|Physics|OCR": ["J249", "J259"],
  "A-level|Maths|OCR": ["H240", "H640"],
  "A-level|English Language|OCR": ["H470"],
  "A-level|English Literature|OCR": ["H472"],
  "A-level|Biology|OCR": ["H420", "H422"],
  "A-level|Chemistry|OCR": ["H432", "H433"],
  "A-level|Physics|OCR": ["H556", "H557"],

  "GCSE|Maths|Pearson Edexcel": ["1MA1"],
  "GCSE|English Language|Pearson Edexcel": ["1EN0", "1EN2"],
  "GCSE|English Literature|Pearson Edexcel": ["1ET0"],
  "GCSE|Biology|Pearson Edexcel": ["1BI0"],
  "GCSE|Chemistry|Pearson Edexcel": ["1CH0"],
  "GCSE|Physics|Pearson Edexcel": ["1PH0"],
  "A-level|Maths|Pearson Edexcel": ["9MA0"],
  "A-level|English Language|Pearson Edexcel": ["9EN0"],
  "A-level|English Literature|Pearson Edexcel": ["9ET0"],
  "A-level|Biology|Pearson Edexcel": ["9BI0", "9BN0"],
  "A-level|Chemistry|Pearson Edexcel": ["9CH0"],
  "A-level|Physics|Pearson Edexcel": ["9PH0"],

  "A-level|Maths|WJEC": ["1300QS"],
  "A-level|English Language|WJEC": ["1700QS"],
  "A-level|English Literature|WJEC": ["1720QS"],
  "A-level|Biology|WJEC": ["1400QS"],
  "A-level|Chemistry|WJEC": ["1410QS"],
  "A-level|Physics|WJEC": ["1420QS"],
  "GCSE|Maths|WJEC": ["3320QD"],
  "GCSE|Biology|WJEC": ["3400QS"],
  "GCSE|Chemistry|WJEC": ["3410QS"],
  "GCSE|Physics|WJEC": ["3420QS"],

  "GCSE|Maths|Eduqas": ["C300QS"],
  "GCSE|English Language|Eduqas": ["C700QS"],
  "GCSE|English Literature|Eduqas": ["C720QS"],
  "A-level|English Language|Eduqas": ["A700QS"],
  "A-level|English Literature|Eduqas": ["A720QS"],
  "A-level|Biology|Eduqas": ["A400QS"],
  "A-level|Chemistry|Eduqas": ["A410QS"],
  "A-level|Physics|Eduqas": ["A420QS"],
};

/**
 * Routes explicitly absent from the current Eduqas subject catalogue checked
 * for this register. Keep these distinct from combinations still awaiting
 * verification; they are not simply unfinished banks.
 */
const NOT_OFFERED: readonly CombinationKey[] = [
  "GCSE|Biology|Eduqas",
  "GCSE|Chemistry|Eduqas",
  "GCSE|Physics|Eduqas",
  "A-level|Maths|Eduqas",
];

/**
 * These banks currently combine separate awarding-body specifications.
 * Keep them out of board-specific play until each route has its own reviewed bank.
 */
const ROUTE_SPECIFIC_REVIEW_REQUIRED: readonly CombinationKey[] = [
  "GCSE|Biology|OCR",
  "GCSE|Chemistry|OCR",
  "GCSE|Physics|OCR",
  "A-level|Maths|OCR",
  "A-level|Biology|OCR",
  "A-level|Chemistry|OCR",
  "A-level|Physics|OCR",
  "A-level|English Literature|AQA",
  "A-level|Biology|Pearson Edexcel",
];

export const EXAM_RACE_BANK_CATALOG: readonly ExamRaceCatalogEntry[] =
  EXAM_RACE_QUALIFICATIONS.flatMap((qualification) =>
    EXAM_RACE_SUBJECTS.flatMap((subject) =>
      EXAM_RACE_BOARDS.map((examBoard) => {
        const key = `${qualification}|${subject}|${examBoard}` as CombinationKey;
        const specificationCodes = CONFIRMED_SPECIFICATIONS[key] ?? [];
        const isNotOffered = NOT_OFFERED.includes(key);
        const needsRouteSplit = ROUTE_SPECIFIC_REVIEW_REQUIRED.includes(key);
        const isExistingBank =
          (qualification === "GCSE" && subject === "Biology" && examBoard === "AQA") ||
          (qualification === "GCSE" && subject === "Chemistry" && examBoard === "AQA") ||
          (qualification === "GCSE" && subject === "Physics" && examBoard === "AQA") ||
          (qualification === "GCSE" && subject === "English Literature" && examBoard === "AQA") ||
          (qualification === "GCSE" && subject === "English Literature" && examBoard === "OCR") ||
          (qualification === "GCSE" && subject === "Biology" && examBoard === "OCR") ||
          (qualification === "GCSE" && subject === "Chemistry" && examBoard === "OCR") ||
          (qualification === "GCSE" && subject === "Physics" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "English Language" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "Biology" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "Chemistry" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "Physics" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "Maths" && examBoard === "OCR") ||
          (qualification === "A-level" && subject === "English Literature" && examBoard === "OCR") ||
          (qualification === "GCSE" && subject === "Biology" && examBoard === "WJEC") ||
          (qualification === "GCSE" && subject === "Chemistry" && examBoard === "WJEC") ||
          (qualification === "GCSE" && subject === "Physics" && examBoard === "WJEC") ||
          (qualification === "GCSE" && subject === "Maths" && examBoard === "WJEC") ||
          (qualification === "GCSE" && subject === "Maths" && examBoard === "Eduqas") ||
          (qualification === "GCSE" && subject === "English Language" && examBoard === "Eduqas") ||
          (qualification === "GCSE" && subject === "English Literature" && examBoard === "Eduqas") ||
          (qualification === "A-level" && subject === "Biology" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "Chemistry" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "Physics" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "Maths" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "English Language" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "English Literature" && examBoard === "AQA") ||
          (qualification === "A-level" && subject === "Maths" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "Biology" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "Chemistry" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "Physics" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "English Language" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "English Literature" && examBoard === "WJEC") ||
          (qualification === "A-level" && subject === "Biology" && examBoard === "Eduqas") ||
          (qualification === "A-level" && subject === "Chemistry" && examBoard === "Eduqas") ||
          (qualification === "A-level" && subject === "Physics" && examBoard === "Eduqas") ||
          (qualification === "A-level" && subject === "Chemistry" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "Physics" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "Biology" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "Maths" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "English Language" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "English Literature" && examBoard === "Pearson Edexcel") ||
          (qualification === "A-level" && subject === "English Language" && examBoard === "Eduqas") ||
          (qualification === "A-level" && subject === "English Literature" && examBoard === "Eduqas") ||
          (qualification === "GCSE" &&
            subject === "Maths" &&
            (examBoard === "AQA" || examBoard === "Pearson Edexcel" || examBoard === "OCR")) ||
          (qualification === "GCSE" && subject === "English Language" && examBoard === "Pearson Edexcel") ||
          (qualification === "GCSE" && subject === "Biology" && examBoard === "Pearson Edexcel") ||
          (qualification === "GCSE" && subject === "Chemistry" && examBoard === "Pearson Edexcel") ||
          (qualification === "GCSE" && subject === "Physics" && examBoard === "Pearson Edexcel") ||
          (qualification === "GCSE" && subject === "English Literature" && examBoard === "Pearson Edexcel") ||
          (qualification === "GCSE" && subject === "English Language" && (examBoard === "AQA" || examBoard === "OCR"));

        return {
          qualification,
          subject,
          examBoard,
          targetQuestions: 100 as const,
          status: isExistingBank
            ? needsRouteSplit
              ? ("in-progress" as const)
              : ("ready" as const)
            : ("awaiting-specification-review" as const),
          specificationCodes,
          availability: specificationCodes.length > 0
            ? ("confirmed" as const)
            : isNotOffered
              ? ("not-offered" as const)
              : ("awaiting-confirmation" as const),
        };
      }),
    ),
  );

export const EXAM_RACE_CATALOG_TOTAL = EXAM_RACE_BANK_CATALOG.length;

export const EXAM_RACE_CATALOG_NOT_OFFERED =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.availability === "not-offered").length;

export const EXAM_RACE_CATALOG_ELIGIBLE =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.availability === "confirmed").length;

export const EXAM_RACE_CATALOG_AWAITING_CONFIRMATION =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.availability === "awaiting-confirmation").length;

export const EXAM_RACE_CATALOG_READY =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.status === "ready").length;

export const EXAM_RACE_CATALOG_REMAINING =
  EXAM_RACE_CATALOG_ELIGIBLE - EXAM_RACE_CATALOG_READY;

export const EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED =
  EXAM_RACE_BANK_CATALOG.filter((entry) => entry.availability === "confirmed").length;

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
