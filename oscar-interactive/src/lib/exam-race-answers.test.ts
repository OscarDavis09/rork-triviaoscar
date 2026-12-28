import { describe, expect, it } from "vitest";
import { shuffleQuestionAnswers } from "./exam-race-answers";

describe("Exam Race answer shuffling", () => {
  it("moves answer options while keeping the correct answer attached", () => {
    const question = {
      question: "What is 6 × 7?",
      answers: ["42", "36", "48", "40"],
      correct: 0,
    };
    const shuffled = shuffleQuestionAnswers(question, () => 0);
    expect(shuffled.answers).toEqual(["36", "48", "40", "42"]);
    expect(shuffled.answers[shuffled.correct]).toBe("42");
  });

  it("does not mutate the original question", () => {
    const question = { answers: ["A", "B", "C", "D"], correct: 2 };
    const original = [...question.answers];
    shuffleQuestionAnswers(question, () => 0);
    expect(question.answers).toEqual(original);
  });

  it("preserves every option exactly once", () => {
    const question = { answers: ["A", "B", "C", "D"], correct: 3 };
    const shuffled = shuffleQuestionAnswers(question, () => 0.37);
    expect([...shuffled.answers].sort()).toEqual(["A", "B", "C", "D"]);
    expect(shuffled.answers[shuffled.correct]).toBe("D");
  });
});
