import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_BIOLOGY_7402_QUESTIONS, AQA_ALEVEL_BIOLOGY_7402_QUESTION_COUNT } from "./aqa-alevel-biology-7402";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA A-level Biology 7402",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(AQA_ALEVEL_BIOLOGY_7402_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the principal A-level Biology content areas",()=>{
  expect(new Set(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS.map(q=>q.topic)).size).toBeGreaterThanOrEqual(10);
 });
 it("has valid answer options and specification metadata",()=>{
  for(const q of AQA_ALEVEL_BIOLOGY_7402_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Biology",examBoard:"AQA",specificationCode:"7402",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 7402");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS,{qualification:"A-level",subject:"Biology",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
