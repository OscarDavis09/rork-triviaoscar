import { describe, expect, it } from "vitest";

import {
  EXAM_RACE_QUESTION_BANKS,
  getEditableExamRaceQuestionBank,
} from "./exam-race-question-banks";

describe("editable Exam Race question-bank registry", () => {
  it("registers all 55 board-specific banks with 100 questions each", () => {
    expect(Object.keys(EXAM_RACE_QUESTION_BANKS)).toHaveLength(55);
    Object.values(EXAM_RACE_QUESTION_BANKS).forEach((bank) => {
      expect(bank).toHaveLength(100);
      bank.forEach((question) => {
        expect(question.question).toBeTruthy();
        expect(question.answers).toHaveLength(4);
        expect(question.answers.every((answer) => typeof answer === "string")).toBe(true);
        expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex).toBeLessThan(4);
        expect(question.explanation).toBeTruthy();
      });
    });
  });

  it("uses valid edited wording and answer data", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const edited = original.map((question, index) => index === 0
      ? { ...question, question: "Editor test question", explanation: "Editor test explanation" }
      : question);

    const result = getEditableExamRaceQuestionBank(key, { [key]: edited });
    expect(result?.[0]?.question).toBe("Editor test question");
    expect(result?.[0]?.explanation).toBe("Editor test explanation");
  });

  it("merges sparse saved edits over the unchanged bank", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const sparse = original.map((_, index) => index === 0 ? { question: "Sparse saved edit" } : null);
    const result = getEditableExamRaceQuestionBank(key, { [key]: sparse });
    expect(result?.[0]?.question).toBe("Sparse saved edit");
    expect(result?.[1]?.question).toBe(original[1]?.question);
  });

  it("falls back to the original bank if an edited question is malformed", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const malformed = original.map((question, index) => index === 0
      ? { ...question, answers: ["Only one option"], correctAnswerIndex: 9 }
      : question);

    expect(getEditableExamRaceQuestionBank(key, { [key]: malformed })).toBe(original);
  });
});
