import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS, PEARSON_GCSE_PHYSICS_1PH0_QUESTION_COUNT } from "./pearson-gcse-physics-1ph0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE Physics 1PH0",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(PEARSON_GCSE_PHYSICS_1PH0_QUESTION_COUNT).toBe(100);
  expect(new Set(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers all fifteen specification topics",()=>{
  expect(new Set(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS.map(q=>q.topic)).size).toBe(15);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Physics",examBoard:"Pearson Edexcel",specificationCode:"1PH0",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length, q.id).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Pearson 1PH0");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS,{qualification:"GCSE",subject:"Physics",examBoard:"Pearson Edexcel"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
