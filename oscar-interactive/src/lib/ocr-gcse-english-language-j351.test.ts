import { describe, expect, it } from "vitest";
import { OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS, OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTION_COUNT } from "./ocr-gcse-english-language-j351";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS 100-question bank", () => {
  it("contains exactly 100 uniquely identified and uniquely worded questions", () => {
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTION_COUNT).toBe(100);
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS).toHaveLength(100);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.id)).size).toBe(100);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.question)).size).toBe(100);
  });
  it("keeps complete metadata, four distinct answers and a valid answer index", () => {
    for (const q of OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS) {
      expect(q.id.trim()).not.toBe("");
      expect(q.specificationCode.trim()).not.toBe("");
      expect(q.specificationVersion.trim()).not.toBe("");
      expect(q.topic.trim()).not.toBe("");
      expect(q.subtopic.trim()).not.toBe("");
      expect(q.question.trim().length).toBeGreaterThan(10);
      expect(q.answers).toHaveLength(4);
      expect(new Set(q.answers).size).toBe(4);
      expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswerIndex).toBeLessThan(4);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
      expect(q.learningObjective.trim()).not.toBe("");
      expect(q.specificationReference.trim()).not.toBe("");
      expect(q.originalityChecked).toBe(true);
    }
  });
  it("passes the shared 100-question readiness gate", () => {
    const first = OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS[0];
    expect(getVerifiedBankStatus(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS, {
      qualification: first.qualification,
      subject: first.subject,
      examBoard: first.examBoard,
    })).toMatchObject({ total: 100, unique: 100, uniqueQuestionText: 100, verified: 100, target: 100, ready: true });
  });
  it("retains breadth across topics, skill families and answer positions", () => {
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.topic)).size).toBeGreaterThan(1);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.subtopic)).size).toBeGreaterThan(10);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.correctAnswerIndex))).toEqual(new Set([0, 1, 2, 3]));
  });
});
