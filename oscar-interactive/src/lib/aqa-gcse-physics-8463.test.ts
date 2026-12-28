import { describe, expect, it } from "vitest";
import { AQA_GCSE_PHYSICS_8463_QUESTIONS, AQA_GCSE_PHYSICS_8463_QUESTION_COUNT } from "./aqa-gcse-physics-8463";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA GCSE Physics 8463",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(AQA_GCSE_PHYSICS_8463_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_GCSE_PHYSICS_8463_QUESTIONS.map(q=>q.id)).size).toBe(100);
  const duplicates = AQA_GCSE_PHYSICS_8463_QUESTIONS.filter((q,index,all)=>all.findIndex(other=>other.question===q.question)!==index).map(q=>`${q.id}: ${q.question}`);
  expect(duplicates, duplicates.join(" || ")).toEqual([]);
  expect(new Set(AQA_GCSE_PHYSICS_8463_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers all eight specification topics",()=>{
  expect(new Set(AQA_GCSE_PHYSICS_8463_QUESTIONS.map(q=>q.topic)).size).toBe(8);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of AQA_GCSE_PHYSICS_8463_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Physics",examBoard:"AQA",specificationCode:"8463",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 8463");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_GCSE_PHYSICS_8463_QUESTIONS,{qualification:"GCSE",subject:"Physics",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
