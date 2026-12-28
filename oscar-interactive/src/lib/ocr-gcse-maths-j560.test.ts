import { describe, expect, it } from "vitest";
import {
  OCR_GCSE_MATHS_J560_QUESTIONS,
  OCR_GCSE_MATHS_J560_QUESTION_COUNT,
} from "./ocr-gcse-maths-j560";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE Maths J560 question bank", () => {
  it("contains exactly 400 uniquely identified and uniquely worded questions", () => {
    expect(OCR_GCSE_MATHS_J560_QUESTION_COUNT).toBe(400);
    expect(new Set(OCR_GCSE_MATHS_J560_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(OCR_GCSE_MATHS_J560_QUESTIONS.map((q) => q.question)).size).toBe(400);
  });

  it("tags every question to OCR GCSE Mathematics J560", () => {
    for (const question of OCR_GCSE_MATHS_J560_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "Maths",
        examBoard: "OCR",
        specificationCode: "J560",
      });
      expect(question.specificationVersion).toContain("J560");
      expect(question.specificationReference).toContain("OCR J560");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
    }
  });

  it("follows the OCR-weighted topic allocation across all twelve topic areas", () => {
    const counts = new Map<string, number>();
    for (const question of OCR_GCSE_MATHS_J560_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    expect(counts.get("Number operations and integers")).toBe(20);
    expect(counts.get("Fractions, decimals and percentages")).toBe(30);
    expect(counts.get("Indices and surds")).toBe(20);
    expect(counts.get("Approximation and estimation")).toBe(20);
    expect(counts.get("Algebra")).toBe(70);
    expect(counts.get("Graphs of equations and functions")).toBe(20);
    expect(counts.get("Ratio, proportion and rates of change")).toBe(100);
    expect(counts.get("Basic geometry")).toBe(20);
    expect(counts.get("Congruence and similarity")).toBe(10);
    expect(counts.get("Mensuration")).toBe(30);
    expect(counts.get("Probability")).toBe(30);
    expect(counts.get("Statistics")).toBe(30);
  });

  it("contains the intended Foundation and Higher split", () => {
    expect(OCR_GCSE_MATHS_J560_QUESTIONS.filter((q) => q.tier === "Foundation")).toHaveLength(340);
    expect(OCR_GCSE_MATHS_J560_QUESTIONS.filter((q) => q.tier === "Higher")).toHaveLength(60);
  });

  it("rotates correct-answer positions evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(OCR_GCSE_MATHS_J560_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("passes the common board-specific bank integrity gate", () => {
    expect(getVerifiedBankStatus(OCR_GCSE_MATHS_J560_QUESTIONS, {
      qualification: "GCSE",
      subject: "Maths",
      examBoard: "OCR",
    }).ready).toBe(true);
  });

  it("checks one worked example from every question family", () => {
    const expectedAnswers = [
      "5", "12", "7/10", "0.12", "24", "1.2 × 10^4", "11.45", "3√2", "1400", "6x + 3",
      "x² + 4x + 4", "(2x + 2)(x + 4)", "5", "x ≥ 3", "5, 4", "4n − 1", "3", "19", "2:3", "6",
      "32", "4", "8", "12", "103.5", "330", "9", "Pack B", "42°", "120.00°",
      "28", "16π", "3, -4", "0.6", "3/5", "1/3", "1/6", "2.22", "6", "6",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      const question = OCR_GCSE_MATHS_J560_QUESTIONS[index];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });
});
