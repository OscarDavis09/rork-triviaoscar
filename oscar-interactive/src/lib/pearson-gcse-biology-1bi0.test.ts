import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS, PEARSON_GCSE_BIOLOGY_1BI0_QUESTION_COUNT } from "./pearson-gcse-biology-1bi0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE Biology 1BI0", () => {
  it("contains 100 uniquely identified and uniquely worded questions", () => {
    expect(PEARSON_GCSE_BIOLOGY_1BI0_QUESTION_COUNT).toBe(100);
    expect(new Set(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS.map(q => q.id)).size).toBe(100);
    expect(new Set(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS.map(q => q.question)).size).toBe(100);
  });
  it("covers all nine specification topics", () => {
    expect(new Set(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS.map(q => q.topic)).size).toBe(9);
  });
  it("has four distinct options, valid answers and complete learning metadata", () => {
    for (const q of PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS) {
      expect(q).toMatchObject({qualification:"GCSE",subject:"Biology",examBoard:"Pearson Edexcel",specificationCode:"1BI0",originalityChecked:true});
      expect(q.answers).toHaveLength(4);
      expect(new Set(q.answers).size).toBe(4);
      expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswerIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(10);
      expect(q.learningObjective.length).toBeGreaterThan(0);
      expect(q.specificationReference).toContain("Pearson 1BI0");
    }
  });
  it("passes the common 100-question readiness gate", () => {
    expect(getVerifiedBankStatus(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS,{qualification:"GCSE",subject:"Biology",examBoard:"Pearson Edexcel"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
  });
});
