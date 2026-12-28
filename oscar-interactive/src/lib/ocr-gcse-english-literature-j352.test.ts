import { describe, expect, it } from "vitest";
import { OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS, OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTION_COUNT } from "./ocr-gcse-english-literature-j352";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE English Literature J352",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the main exam components and literary skills",()=>{
  expect(new Set(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS.map(q=>q.topic)).size).toBe(8);
  expect(new Set(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS.map(q=>q.subtopic)).size).toBeGreaterThan(8);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"English Literature",examBoard:"OCR",specificationCode:"J352",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR J352");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS,{qualification:"GCSE",subject:"English Literature",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
