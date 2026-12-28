import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS, OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTION_COUNT } from "./ocr-alevel-english-literature-h472";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR A-level English Literature H472",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers assessment objectives, close reading, drama, poetry, prose, context, comparison and NEA",()=>{
  expect(new Set(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"English Literature",examBoard:"OCR",specificationCode:"H472",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR H472");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS,{qualification:"A-level",subject:"English Literature",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
