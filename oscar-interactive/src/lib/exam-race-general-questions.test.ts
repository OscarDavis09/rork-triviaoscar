import { describe, expect, it } from "vitest";
import { GENERAL_EXAM_RACE_QUESTIONS, getEditableGeneralExamRaceBank } from "./exam-race-general-questions";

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

describe("editable general Exam Race bank", () => {
  it("uses edited question wording and answer choices", () => {
    const edited = GENERAL_EXAM_RACE_QUESTIONS.map((question, index) => index === 0
      ? { ...question, question: "Edited general question", answers: ["A", "B", "C", "D"] }
      : question);
    const result = getEditableGeneralExamRaceBank(edited);
    expect(result[0]?.question).toBe("Edited general question");
    expect(result[0]?.answers).toEqual(["A", "B", "C", "D"]);
  });

  it("merges sparse saved edits over unchanged general questions", () => {
    const sparse = GENERAL_EXAM_RACE_QUESTIONS.map((_, index) => index === 0 ? { question: "Sparse general edit" } : null);
    const result = getEditableGeneralExamRaceBank(sparse);
    expect(result[0]?.question).toBe("Sparse general edit");
    expect(result[1]?.question).toBe(GENERAL_EXAM_RACE_QUESTIONS[1]?.question);
  });

  it("falls back to defaults if an edited general question is invalid", () => {
    const malformed = GENERAL_EXAM_RACE_QUESTIONS.map((question, index) => index === 0
      ? { ...question, correct: 7 }
      : question);
    expect(getEditableGeneralExamRaceBank(malformed)).toBe(GENERAL_EXAM_RACE_QUESTIONS);
  });
});
