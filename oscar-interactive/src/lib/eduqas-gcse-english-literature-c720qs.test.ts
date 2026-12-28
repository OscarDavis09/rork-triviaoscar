import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS, EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTION_COUNT } from "./eduqas-gcse-english-literature-c720qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Eduqas GCSE English Literature C720QS",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTION_COUNT).toBe(100);
  expect(new Set(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers ten literary components and analytical skills",()=>{
  expect(new Set(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"English Literature",examBoard:"Eduqas",specificationCode:"C720QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Eduqas C720QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS,{qualification:"GCSE",subject:"English Literature",examBoard:"Eduqas"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
