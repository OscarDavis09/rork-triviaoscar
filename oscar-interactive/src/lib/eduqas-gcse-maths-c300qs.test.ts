import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_MATHS_C300QS_QUESTIONS, EDUQAS_GCSE_MATHS_C300QS_QUESTION_COUNT } from "./eduqas-gcse-maths-c300qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Eduqas GCSE Mathematics C300QS",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(EDUQAS_GCSE_MATHS_C300QS_QUESTION_COUNT).toBe(100);
  expect(new Set(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers six maths areas and separates tiers",()=>{
  expect(new Set(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.map(q=>q.topic)).size).toBe(6);
  expect(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.filter(q=>q.tier==="Foundation")).toHaveLength(70);
  expect(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.filter(q=>q.tier==="Higher")).toHaveLength(30);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of EDUQAS_GCSE_MATHS_C300QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Maths",examBoard:"Eduqas",specificationCode:"C300QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Eduqas C300QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS,{qualification:"GCSE",subject:"Maths",examBoard:"Eduqas"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
