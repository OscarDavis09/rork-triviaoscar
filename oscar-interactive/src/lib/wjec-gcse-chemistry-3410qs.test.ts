import { describe, expect, it } from "vitest";
import { WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS, WJEC_GCSE_CHEMISTRY_3410QS_QUESTION_COUNT } from "./wjec-gcse-chemistry-3410qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("WJEC GCSE Chemistry 3410QS",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(WJEC_GCSE_CHEMISTRY_3410QS_QUESTION_COUNT).toBe(100);
  expect(new Set(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers all ten chemistry topic areas",()=>{
  expect(new Set(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Chemistry",examBoard:"WJEC",specificationCode:"3410QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("WJEC 3410QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS,{qualification:"GCSE",subject:"Chemistry",examBoard:"WJEC"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
