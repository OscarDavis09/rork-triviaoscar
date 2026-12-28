import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS, AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTION_COUNT } from "./aqa-alevel-english-literature-7712-7717";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA A-level English Literature 7712/7717",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers literary form, interpretation, context and independent study",()=>{
  expect(new Set(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS.map(q=>q.topic)).size).toBe(9);
 });
 it("has valid options and both AQA Literature route codes",()=>{
  for(const q of AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"English Literature",examBoard:"AQA",specificationCode:"7712/7717",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 7712/7717");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS,{qualification:"A-level",subject:"English Literature",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
