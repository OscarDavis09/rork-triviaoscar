import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_MATHS_1MA1_QUESTIONS, PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT } from "./gcse-maths-pearson-1ma1";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("PEARSON_GCSE_MATHS_1MA1_QUESTIONS 100-question bank", () => {
  it("contains exactly 100 uniquely identified and uniquely worded questions", () => {
    expect(PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT).toBe(100);
    expect(PEARSON_GCSE_MATHS_1MA1_QUESTIONS).toHaveLength(100);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.id)).size).toBe(100);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.question)).size).toBe(100);
  });
  it("keeps complete metadata, four distinct answers and a valid answer index", () => {
    for (const q of PEARSON_GCSE_MATHS_1MA1_QUESTIONS) {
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
    const first = PEARSON_GCSE_MATHS_1MA1_QUESTIONS[0];
    expect(getVerifiedBankStatus(PEARSON_GCSE_MATHS_1MA1_QUESTIONS, {
      qualification: first.qualification,
      subject: first.subject,
      examBoard: first.examBoard,
    })).toMatchObject({ total: 100, unique: 100, uniqueQuestionText: 100, verified: 100, target: 100, ready: true });
  });
  it("retains breadth across topics, skill families and answer positions", () => {
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.topic)).size).toBeGreaterThan(1);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.subtopic)).size).toBeGreaterThan(10);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.correctAnswerIndex))).toEqual(new Set([0, 1, 2, 3]));
  });
});
