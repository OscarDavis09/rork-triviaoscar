import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS, OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTION_COUNT } from "./ocr-alevel-english-language-h470";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR A-level English Language H470",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the five language levels, acquisition, variation, media, change and research",()=>{
  expect(new Set(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"English Language",examBoard:"OCR",specificationCode:"H470",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR H470");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS,{qualification:"A-level",subject:"English Language",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
