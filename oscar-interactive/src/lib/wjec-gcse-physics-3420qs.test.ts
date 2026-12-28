import { describe, expect, it } from "vitest";
import { WJEC_GCSE_PHYSICS_3420QS_QUESTIONS, WJEC_GCSE_PHYSICS_3420QS_QUESTION_COUNT } from "./wjec-gcse-physics-3420qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("WJEC GCSE Physics 3420QS",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(WJEC_GCSE_PHYSICS_3420QS_QUESTION_COUNT).toBe(100);
  expect(new Set(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the main specification areas and practical skills",()=>{
  expect(new Set(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS.map(q=>q.topic)).size).toBe(8);
  expect(new Set(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS.map(q=>q.subtopic)).size).toBeGreaterThan(8);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of WJEC_GCSE_PHYSICS_3420QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Physics",examBoard:"WJEC",specificationCode:"3420QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("WJEC 3420QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS,{qualification:"GCSE",subject:"Physics",examBoard:"WJEC"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
