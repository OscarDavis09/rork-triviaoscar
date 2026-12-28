import { describe, expect, it } from "vitest";
import {
  PEARSON_GCSE_MATHS_1MA1_QUESTIONS,
  PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT,
} from "./gcse-maths-pearson-1ma1";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE Maths 1MA1 question bank", () => {
  it("contains 400 uniquely identified and uniquely worded questions", () => {
    const occurrences = new Map<string, string[]>();
    for (const question of PEARSON_GCSE_MATHS_1MA1_QUESTIONS) {
      occurrences.set(question.question, [...(occurrences.get(question.question) ?? []), question.id]);
    }
    const duplicates = [...occurrences.entries()].filter(([, ids]) => ids.length > 1);
    expect(duplicates).toEqual([]);
    expect(PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT).toBe(400);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.question)).size).toBe(400);
  });

  it("tags every question to Pearson Edexcel GCSE Mathematics 1MA1", () => {
    for (const question of PEARSON_GCSE_MATHS_1MA1_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "Maths",
        examBoard: "Pearson Edexcel",
        specificationCode: "1MA1",
      });
      expect(question.specificationVersion).toContain("Issue 2");
      expect(question.specificationReference).toContain("Pearson 1MA1");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
      expect(question.answers[question.correctAnswerIndex]).toBeTruthy();
    }
  });

  it("covers all six Pearson GCSE Mathematics content areas", () => {
    expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map((q) => q.topic))).toEqual(new Set([
      "Number",
      "Algebra",
      "Ratio, proportion and rates of change",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]));
  });

  it("keeps the generated Higher-tier set distinct and balanced", () => {
    expect(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.filter((q) => q.tier === "Higher")).toHaveLength(60);
    expect(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.filter((q) => q.tier === "Foundation")).toHaveLength(340);
  });

  it("rotates the correct answer position evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("checks one worked example from each of the additional 20 question families", () => {
    const questions = PEARSON_GCSE_MATHS_1MA1_QUESTIONS;
    const expectedAnswers = [
      "9", "1400", "6", "3/4", "22", "6", "x > 3", "6, 3", "3", "15",
      "4", "75", "12", "5π", "-3, 4", "0.6", "1/3", "12", "6", "4",
    ];
    for (const [offset, expected] of expectedAnswers.entries()) {
      const question = questions[offset + 20];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });

  it("passes the common bank integrity gate", () => {
    expect(getVerifiedBankStatus(PEARSON_GCSE_MATHS_1MA1_QUESTIONS, {
      qualification: "GCSE",
      subject: "Maths",
      examBoard: "Pearson Edexcel",
    }).ready).toBe(true);
  });

  it("checks one worked example from every question family", () => {
    const questions = PEARSON_GCSE_MATHS_1MA1_QUESTIONS;
    const expectedAnswers = [
      "85", "12", "12", "1.3 × 10^4", "6x + 5",
      "4", "3x + 9", "3n − 1", "(x + 2)(x + 3)", "9",
      "28", "6", "20", "88", "60", "20", "2/5", "9/64", "5", "12",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      expect(questions[index].answers[questions[index].correctAnswerIndex]).toBe(expected);
    }
  });
});
