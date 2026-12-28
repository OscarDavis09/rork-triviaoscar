import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS, PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTION_COUNT } from "./pearson-gcse-english-literature-1et0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE English Literature 1ET0",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTION_COUNT).toBe(100);
  expect(new Set(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the main qualification components and skills",()=>{
  expect(new Set(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS.map(q=>q.topic)).size).toBe(4);
  expect(new Set(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS.map(q=>q.subtopic)).size).toBeGreaterThan(8);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"English Literature",examBoard:"Pearson Edexcel",specificationCode:"1ET0",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size, q.id).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("Pearson 1ET0");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS,{qualification:"GCSE",subject:"English Literature",examBoard:"Pearson Edexcel"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
