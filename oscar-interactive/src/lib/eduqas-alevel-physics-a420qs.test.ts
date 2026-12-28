import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS, EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTION_COUNT } from "./eduqas-alevel-physics-a420qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Eduqas A-level Physics A420QS",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTION_COUNT).toBe(100);
  expect(new Set(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers mechanics, waves, electricity, fields, particles, thermal and quantum physics",()=>{
  expect(new Set(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS.map(q=>q.topic)).size).toBe(7);
 });
 it("has valid options and Eduqas specification metadata",()=>{
  for(const q of EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Physics",examBoard:"Eduqas",specificationCode:"A420QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Eduqas A420QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS,{qualification:"A-level",subject:"Physics",examBoard:"Eduqas"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
