import { describe, expect, it } from "vitest";
import { WJEC_GCSE_MATHS_3320QD_QUESTIONS, WJEC_GCSE_MATHS_3320QD_QUESTION_COUNT } from "./wjec-gcse-maths-3320qd";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("WJEC GCSE Mathematics and Numeracy 3320QD",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(WJEC_GCSE_MATHS_3320QD_QUESTION_COUNT).toBe(100);
  expect(new Set(WJEC_GCSE_MATHS_3320QD_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(WJEC_GCSE_MATHS_3320QD_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers six maths areas and separates tiers",()=>{
  expect(new Set(WJEC_GCSE_MATHS_3320QD_QUESTIONS.map(q=>q.topic)).size).toBe(6);
  expect(WJEC_GCSE_MATHS_3320QD_QUESTIONS.filter(q=>q.tier==="Foundation")).toHaveLength(70);
  expect(WJEC_GCSE_MATHS_3320QD_QUESTIONS.filter(q=>q.tier==="Higher")).toHaveLength(30);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of WJEC_GCSE_MATHS_3320QD_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Maths",examBoard:"WJEC",specificationCode:"3320QD",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation, q.id).toBeTruthy();
   expect(q.explanation.length, q.id).toBeGreaterThan(10);
   expect(q.learningObjective, q.id).toBeTruthy();
   expect(q.learningObjective.length, q.id).toBeGreaterThan(0);
   expect(q.specificationReference, q.id).toContain("WJEC 3320QD");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(WJEC_GCSE_MATHS_3320QD_QUESTIONS,{qualification:"GCSE",subject:"Maths",examBoard:"WJEC"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
