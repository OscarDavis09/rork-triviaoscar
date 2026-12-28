import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS, OCR_ALEVEL_PHYSICS_H556_H557_QUESTION_COUNT } from "./ocr-alevel-physics-h556-h557";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR A-level Physics H556/H557",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(OCR_ALEVEL_PHYSICS_H556_H557_QUESTION_COUNT).toBe(100);
  expect(new Set(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers foundations, mechanics, energy, waves, electricity, fields, nuclear physics and astrophysics",()=>{
  expect(new Set(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has valid options and OCR specification metadata",()=>{
  for(const q of OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"Physics",examBoard:"OCR",specificationCode:"H556/H557",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("OCR H556/H557");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS,{qualification:"A-level",subject:"Physics",examBoard:"OCR"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
