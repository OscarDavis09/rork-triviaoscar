import { describe, expect, it } from "vitest";
import {
  EXAM_RACE_BANK_CATALOG,
  EXAM_RACE_CATALOG_REMAINING,
  EXAM_RACE_CATALOG_READY,
  EXAM_RACE_CATALOG_TOTAL,
  EXAM_RACE_CATALOG_ELIGIBLE,
  EXAM_RACE_CATALOG_NOT_OFFERED,
  EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED,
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
    expect(EXAM_RACE_BANK_CATALOG.every((entry) => entry.targetQuestions === 100)).toBe(true);
  });

  it("keeps each combination unique", () => {
    const keys = EXAM_RACE_BANK_CATALOG.map(
      ({ qualification, subject, examBoard }) =>
        [qualification, subject, examBoard].join("|"),
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("keeps specification codes and availability flags consistent", () => {
    for (const entry of EXAM_RACE_BANK_CATALOG) {
      if (entry.availability === "confirmed") {
        expect(entry.specificationCodes.length).toBeGreaterThan(0);
      } else {
        expect(entry.specificationCodes).toEqual([]);
      }
    }
  });

  it("does not treat legacy WJEC GCSE English routes as current separate qualifications", () => {
    expect(getExamRaceCatalogEntry("GCSE", "English Language", "WJEC")?.availability)
      .toBe("awaiting-confirmation");
    expect(getExamRaceCatalogEntry("GCSE", "English Literature", "WJEC")?.availability)
      .toBe("awaiting-confirmation");
  });

  it("marks explicitly unavailable Eduqas routes separately from unverified routes", () => {
    for (const subject of ["Biology", "Chemistry", "Physics"]) {
      expect(getExamRaceCatalogEntry("GCSE", subject, "Eduqas")?.availability)
        .toBe("not-offered");
    }
    expect(getExamRaceCatalogEntry("A-level", "Maths", "Eduqas")?.availability)
      .toBe("not-offered");
    expect(getExamRaceCatalogEntry("A-level", "English Language", "CCEA")?.availability)
      .toBe("awaiting-confirmation");
  });

  it("holds combined specification routes back until their banks are separated", () => {
    const heldBack: Array<["GCSE" | "A-level", string, "AQA" | "Pearson Edexcel" | "OCR"]> = [
      ["GCSE", "Biology", "OCR"],
      ["GCSE", "Chemistry", "OCR"],
      ["GCSE", "Physics", "OCR"],
      ["A-level", "Maths", "OCR"],
      ["A-level", "Biology", "OCR"],
      ["A-level", "Chemistry", "OCR"],
      ["A-level", "Physics", "OCR"],
      ["A-level", "English Literature", "AQA"],
      ["A-level", "Biology", "Pearson Edexcel"],
    ];
    for (const [qualification, subject, board] of heldBack) {
      expect(getExamRaceCatalogEntry(qualification, subject, board)?.status).toBe("in-progress");
    }
  });

  it("separates confirmed qualification availability from bank readiness", () => {
    expect(EXAM_RACE_CATALOG_READY).toBe(45);
    expect(EXAM_RACE_CATALOG_REMAINING).toBe(9);
    expect(EXAM_RACE_CATALOG_NOT_OFFERED).toBe(4);
    expect(EXAM_RACE_CATALOG_ELIGIBLE).toBe(54);
    expect(EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED).toBe(54);

    expect(getExamRaceCatalogEntry("GCSE", "Maths", "AQA")).toMatchObject({
      specificationCodes: ["8300"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("GCSE", "Maths", "Pearson Edexcel")).toMatchObject({
      specificationCodes: ["1MA1"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("GCSE", "Maths", "OCR")).toMatchObject({
      specificationCodes: ["J560"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("GCSE", "English Language", "AQA")).toMatchObject({
      specificationCodes: ["8700"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("GCSE", "English Language", "Pearson Edexcel")).toMatchObject({
      specificationCodes: ["1EN0", "1EN2"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("GCSE", "English Language", "OCR")).toMatchObject({
      specificationCodes: ["J351"],
      availability: "confirmed",
      status: "ready",
    });
    expect(getExamRaceCatalogEntry("A-level", "English Literature", "AQA")?.specificationCodes)
      .toEqual(["7712", "7717"]);
    expect(getExamRaceCatalogEntry("A-level", "Maths", "OCR")?.specificationCodes)
      .toEqual(["H240", "H640"]);
    expect(getExamRaceCatalogEntry("GCSE", "Biology", "OCR")?.specificationCodes)
      .toEqual(["J247", "J257"]);
    expect(getExamRaceCatalogEntry("GCSE", "Biology", "CCEA")?.availability)
      .toBe("awaiting-confirmation");
    expect(getExamRaceCatalogEntry("GCSE", "Maths", "Pearson Edexcel")?.specificationCodes)
      .toEqual(["1MA1"]);
    expect(getExamRaceCatalogEntry("GCSE", "Maths", "WJEC")?.specificationCodes)
      .toEqual(["3320QD"]);
    expect(getExamRaceCatalogEntry("A-level", "Biology", "Pearson Edexcel")?.specificationCodes)
      .toEqual(["9BI0", "9BN0"]);
    expect(getExamRaceCatalogEntry("A-level", "Physics", "WJEC")?.specificationCodes)
      .toEqual(["1420QS"]);
    expect(getExamRaceCatalogEntry("GCSE", "Maths", "Eduqas")?.specificationCodes)
      .toEqual(["C300QS"]);
    expect(getExamRaceCatalogEntry("A-level", "Biology", "Eduqas")?.specificationCodes)
      .toEqual(["A400QS"]);
    expect(getExamRaceCatalogEntry("GCSE", "Biology", "Eduqas")?.availability)
      .toBe("not-offered");
    expect(getExamRaceCatalogEntry("GCSE", "English Language", "WJEC")?.availability)
      .toBe("awaiting-confirmation");
  });
});
