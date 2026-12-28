import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_PHYSICS_7408_QUESTIONS, AQA_ALEVEL_PHYSICS_7408_QUESTION_COUNT } from "./aqa-alevel-physics-7408";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA A-level Physics 7408",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(AQA_ALEVEL_PHYSICS_7408_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_ALEVEL_PHYSICS_7408_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_ALEVEL_PHYSICS_7408_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the principal A-level Physics domains",()=>{
  expect(new Set(AQA_ALEVEL_PHYSICS_7408_QUESTIONS.map(q=>q.topic))).toEqual(new Set(["Measurements and mechanics","Particles and radiation","Waves","Electricity","Fields and astrophysics","Thermal physics"]));
 });
 it("has valid answer options and specification metadata",()=>{
  for(const q of AQA_ALEVEL_PHYSICS_7408_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Physics",examBoard:"AQA",specificationCode:"7408",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 7408");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_ALEVEL_PHYSICS_7408_QUESTIONS,{qualification:"A-level",subject:"Physics",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
