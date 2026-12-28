import { describe, expect, it } from "vitest";
import { OCR_GCSE_PHYSICS_J249_J259_QUESTIONS, OCR_GCSE_PHYSICS_J249_J259_QUESTION_COUNT } from "./ocr-gcse-physics-j249-j259";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE Physics J249/J259",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_GCSE_PHYSICS_J249_J259_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers forces, energy, electricity, magnetism, waves, radioactivity, matter and practical physics",()=>{
  expect(new Set(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_GCSE_PHYSICS_J249_J259_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Physics",examBoard:"OCR",specificationCode:"J249/J259",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR J249/J259");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS,{qualification:"GCSE",subject:"Physics",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
