import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS, OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTION_COUNT } from "./ocr-alevel-chemistry-h432-h433";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR A-level Chemistry H432/H433",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers atomic, physical, inorganic, organic, analytical and practical chemistry",()=>{
  expect(new Set(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Chemistry",examBoard:"OCR",specificationCode:"H432/H433",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR H432/H433");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS,{qualification:"A-level",subject:"Chemistry",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
