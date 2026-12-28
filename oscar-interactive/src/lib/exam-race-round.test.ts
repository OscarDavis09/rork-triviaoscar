import { describe, expect, it } from "vitest";
import {
  EXAM_RACE_QUESTIONS_PER_ROUND,
  selectExamRaceRound,
  selectIncorrectQuestions,
} from "./exam-race-round";

const questions = Array.from({ length: 25 }, (_, index) => ({
  id: `q-${index + 1}`,
  question: `Question ${index + 1}`,
}));

describe("Exam Race round selection", () => {
  it("uses ten questions per race by default", () => {
    expect(EXAM_RACE_QUESTIONS_PER_ROUND).toBe(10);
    expect(selectExamRaceRound(questions, [], () => 0.999999)).toHaveLength(10);
  });

  it("selects unseen questions before any previously seen question", () => {
    const seen = questions.slice(0, 20).map((question) => question.id);
    const round = selectExamRaceRound(questions, seen, () => 0.999999);
    expect(round.map((question) => question.id)).toEqual([
      "q-21", "q-22", "q-23", "q-24", "q-25",
    ]);
  });

  it("does not refill a nearly exhausted bank with repeats", () => {
    const seen = questions.slice(0, 23).map((question) => question.id);
    const round = selectExamRaceRound(questions, seen, () => 0.999999);
    expect(round.map((question) => question.id)).toEqual(["q-24", "q-25"]);
  });

  it("starts a new shuffled cycle only after every question has been seen", () => {
    const seen = questions.map((question) => question.id);
    const round = selectExamRaceRound(questions, seen, () => 0.999999);
    expect(round).toHaveLength(10);
    expect(round.every((question) => questions.includes(question))).toBe(true);
  });

  it("returns no questions for an empty bank", () => {
    expect(selectExamRaceRound([], [])).toEqual([]);
  });

  it("supports stable question text as the fallback identity", () => {
    const textOnly = [{ question: "Unique text question" }];
    expect(selectExamRaceRound(textOnly, ["Unique text question"])).toEqual(textOnly);
  });

  it("never repeats a question across consecutive rounds before the bank is exhausted", () => {
    const first = selectExamRaceRound(questions, [], () => 0.999999);
    const second = selectExamRaceRound(
      questions,
      first.map((question) => question.id),
      () => 0.999999,
    );
    const third = selectExamRaceRound(
      questions,
      [...first, ...second].map((question) => question.id),
      () => 0.999999,
    );
    const played = [...first, ...second, ...third].map((question) => question.id);
    expect(new Set(played).size).toBe(25);
    expect(third).toHaveLength(5);
  });


  it("returns only incorrect and unanswered questions for a retry round", () => {
    const sample = questions.slice(0, 5);
    const missed = selectIncorrectQuestions(sample, [true, false, true, false]);
    expect(missed.map((question) => question.id)).toEqual(["q-2", "q-4", "q-5"]);
  });

  it("returns no retry questions when every answer was correct", () => {
    expect(selectIncorrectQuestions(questions.slice(0, 3), [true, true, true])).toEqual([]);
  });

});
