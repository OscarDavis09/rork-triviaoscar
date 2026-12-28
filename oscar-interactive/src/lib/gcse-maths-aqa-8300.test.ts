import { describe, expect, it } from "vitest";
import {
  AQA_GCSE_MATHS_QUESTIONS,
  AQA_GCSE_MATHS_QUESTION_COUNT,
} from "./gcse-maths-aqa-8300";

describe("AQA GCSE Maths question bank", () => {
  it("contains exactly 400 uniquely identified and uniquely worded questions", () => {
    expect(AQA_GCSE_MATHS_QUESTION_COUNT).toBe(400);
    expect(new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.id)).size).toBe(400);
    expect(new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.question)).size).toBe(400);
  });

  it("has four distinct answer options and a valid correct-answer index for every question", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
      expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswerIndex).toBeLessThan(4);
    }
  });

  it("rotates correct-answer positions instead of always placing the answer first", () => {
    const positions = new Set(
      AQA_GCSE_MATHS_QUESTIONS.map((question) => question.correctAnswerIndex),
    );
    expect(positions).toEqual(new Set([0, 1, 2, 3]));
    for (const position of positions) {
      expect(AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.correctAnswerIndex === position)).toHaveLength(100);
    }
  });

  it("tags every question to AQA GCSE Mathematics 8300 with revision metadata", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      expect(question.qualification).toBe("GCSE");
      expect(question.subject).toBe("Maths");
      expect(question.examBoard).toBe("AQA");
      expect(question.specificationCode).toBe("8300");
      expect(question.specificationVersion).toContain("checked 28 December 2026");
      expect(question.specificationReference.trim().length).toBeGreaterThan(0);
      expect(["Foundation", "Standard", "Challenging"]).toContain(question.difficulty);
      expect(question.topic.length).toBeGreaterThan(0);
      expect(question.subtopic.length).toBeGreaterThan(0);
      expect(question.learningObjective.length).toBeGreaterThan(0);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("covers all six GCSE Mathematics topic areas", () => {
    const topics = new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.topic));
    expect(topics).toEqual(new Set([
      "Number",
      "Algebra",
      "Ratio, proportion and rates of change",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]));
  });

  it("keeps Foundation and Higher eligibility explicit", () => {
    const foundation = AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.tier === "Foundation");
    const higher = AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.tier === "Higher");
    expect(foundation).toHaveLength(340);
    expect(higher).toHaveLength(60);
    expect(foundation.length + higher.length).toBe(AQA_GCSE_MATHS_QUESTIONS.length);
  });

  it("contains readable, non-empty options and explanations without duplicate options", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      const normalizedAnswers = question.answers.map((answer) => answer.trim().toLocaleLowerCase());
      expect(normalizedAnswers.every(Boolean)).toBe(true);
      expect(new Set(normalizedAnswers).size).toBe(4);
      expect(question.question.trim().length).toBeGreaterThan(10);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.originalityChecked).toBe(true);
    }
  });

});
