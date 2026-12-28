import { describe, expect, it } from "vitest";
import { AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS, AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTION_COUNT } from "./aqa-gcse-english-literature-8702";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA GCSE English Literature 8702",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the main exam components and analytical skills",()=>{
  expect(new Set(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS.map(q=>q.topic)).size).toBe(9);
  expect(new Set(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS.map(q=>q.subtopic)).size).toBeGreaterThan(8);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"English Literature",examBoard:"AQA",specificationCode:"8702",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 8702");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS,{qualification:"GCSE",subject:"English Literature",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
