import { describe, expect, it } from "vitest";
import {
  EXAM_RACE_BANK_CATALOG,
  EXAM_RACE_CATALOG_REMAINING,
  EXAM_RACE_CATALOG_READY,
  EXAM_RACE_CATALOG_TOTAL,
  EXAM_RACE_SUBJECTS,
  EXAM_RACE_BOARDS,
  EXAM_RACE_QUALIFICATIONS,
  getExamRaceCatalogEntry,
} from "@/lib/exam-race-bank-catalog";

describe("Exam Race bank catalogue", () => {
  it("tracks every requested subject, board and qualification combination", () => {
    expect(EXAM_RACE_CATALOG_TOTAL).toBe(
      EXAM_RACE_SUBJECTS.length *
      EXAM_RACE_BOARDS.length *
      EXAM_RACE_QUALIFICATIONS.length,
    );
    expect(EXAM_RACE_CATALOG_TOTAL).toBe(72);
  });

  it("keeps each combination unique", () => {
    const keys = EXAM_RACE_BANK_CATALOG.map(
      ({ qualification, subject, examBoard }) =>
        [qualification, subject, examBoard].join("|"),
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("marks only the existing verified AQA GCSE Maths bank as ready", () => {
    expect(EXAM_RACE_CATALOG_READY).toBe(1);
    expect(EXAM_RACE_CATALOG_REMAINING).toBe(71);
    expect(
      getExamRaceCatalogEntry("GCSE", "Maths", "AQA")?.specificationCode,
    ).toBe("8300");
    expect(
      getExamRaceCatalogEntry("GCSE", "Biology", "OCR")?.status,
    ).toBe("awaiting-specification-review");
  });
});
