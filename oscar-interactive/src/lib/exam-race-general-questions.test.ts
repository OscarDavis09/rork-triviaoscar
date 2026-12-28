import { describe, expect, it } from "vitest";
import { GENERAL_EXAM_RACE_QUESTIONS } from "./exam-race-general-questions";

const subjects = ["Maths", "English", "Biology", "Chemistry", "Physics"] as const;
const levels = ["GCSE", "A-level"] as const;

describe("General Exam Race revision bank", () => {
  it("contains 100 questions, with ten for each level and subject combination", () => {
    expect(GENERAL_EXAM_RACE_QUESTIONS).toHaveLength(100);
    for (const level of levels) {
      for (const subject of subjects) {
        expect(
          GENERAL_EXAM_RACE_QUESTIONS.filter(
            (question) => question.level === level && question.subject === subject,
          ),
        ).toHaveLength(10);
      }
    }
  });

  it("uses unique question wording", () => {
    const wordings = GENERAL_EXAM_RACE_QUESTIONS.map((question) => question.question);
    expect(new Set(wordings).size).toBe(100);
  });

  it("has four distinct options, valid answers and explanations for every question", () => {
    for (const question of GENERAL_EXAM_RACE_QUESTIONS) {
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
      expect(question.correct).toBeGreaterThanOrEqual(0);
      expect(question.correct).toBeLessThan(4);
      expect(question.explanation.trim().length).toBeGreaterThan(0);
    }
  });
});
