import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS, PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTION_COUNT } from "./pearson-alevel-chemistry-9ch0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel A-level Chemistry 9CH0",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTION_COUNT).toBe(100);
  expect(new Set(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers atomic, physical, inorganic, organic and analytical chemistry",()=>{
  expect(new Set(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS.map(q=>q.topic)).size).toBe(9);
 });
 it("has valid options and Pearson specification metadata",()=>{
  for(const q of PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Chemistry",examBoard:"Pearson Edexcel",specificationCode:"9CH0",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Pearson Edexcel 9CH0");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS,{qualification:"A-level",subject:"Chemistry",examBoard:"Pearson Edexcel"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
