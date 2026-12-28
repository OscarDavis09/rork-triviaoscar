import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS, PEARSON_ALEVEL_MATHS_9MA0_QUESTION_COUNT } from "./pearson-alevel-maths-9ma0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel A-level Mathematics 9MA0",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(PEARSON_ALEVEL_MATHS_9MA0_QUESTION_COUNT).toBe(100);
  expect(new Set(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers pure mathematics, statistics and mechanics",()=>{
  expect(new Set(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS.map(q=>q.topic))).toEqual(new Set(["Pure mathematics","Statistics and mechanics"]));
 });
 it("has valid options and Pearson specification metadata",()=>{
  for(const q of PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Maths",examBoard:"Pearson Edexcel",specificationCode:"9MA0",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Pearson Edexcel 9MA0");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS,{qualification:"A-level",subject:"Maths",examBoard:"Pearson Edexcel"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
