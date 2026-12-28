import { describe, expect, it } from "vitest";
import { OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS, OCR_GCSE_CHEMISTRY_J248_J258_QUESTION_COUNT } from "./ocr-gcse-chemistry-j248-j258";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE Chemistry J248/J258",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_GCSE_CHEMISTRY_J248_J258_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers particles, bonding, reactions, electrolysis, rates, metals, organic and environmental chemistry",()=>{
  expect(new Set(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Chemistry",examBoard:"OCR",specificationCode:"J248/J258",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR J248/J258");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS,{qualification:"GCSE",subject:"Chemistry",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
