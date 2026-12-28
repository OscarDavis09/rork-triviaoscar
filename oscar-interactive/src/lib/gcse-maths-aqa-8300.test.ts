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
    expect(positions.size).toBe(4);
  });

  it("tags every question to AQA GCSE Mathematics 8300 with revision metadata", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      expect(question.qualification).toBe("GCSE");
      expect(question.subject).toBe("Maths");
      expect(question.examBoard).toBe("AQA");
      expect(question.specificationCode).toBe("8300");
      expect(question.topic.length).toBeGreaterThan(0);
      expect(question.subtopic.length).toBeGreaterThan(0);
      expect(question.learningObjective.length).toBeGreaterThan(0);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });
});
