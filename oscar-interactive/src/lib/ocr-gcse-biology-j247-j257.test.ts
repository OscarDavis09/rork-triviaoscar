import { describe, expect, it } from "vitest";
import { OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS, OCR_GCSE_BIOLOGY_J247_J257_QUESTION_COUNT } from "./ocr-gcse-biology-j247-j257";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE Biology J247/J257",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_GCSE_BIOLOGY_J247_J257_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers the main OCR GCSE Biology A and B content areas",()=>{
  expect(new Set(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Biology",examBoard:"OCR",specificationCode:"J247/J257",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR J247/J257");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS,{qualification:"GCSE",subject:"Biology",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
