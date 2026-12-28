import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS, AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTION_COUNT } from "./aqa-alevel-english-language-7702";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA A-level English Language 7702",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers language acquisition, diversity, change and investigation",()=>{
  expect(new Set(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS.map(q=>q.topic))).toEqual(new Set(["Language, the individual and society","Language diversity and change","Language investigation"]));
 });
 it("has valid options and specification metadata",()=>{
  for(const q of AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"English Language",examBoard:"AQA",specificationCode:"7702",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 7702");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS,{qualification:"A-level",subject:"English Language",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
