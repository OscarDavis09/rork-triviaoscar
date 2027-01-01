import { describe, expect, it } from "vitest";
import { AQA_GCSE_CHEMISTRY_8462_QUESTIONS, AQA_GCSE_CHEMISTRY_8462_QUESTION_COUNT } from "./aqa-gcse-chemistry-8462";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA GCSE Chemistry 8462",()=>{
 it("contains 100 uniquely identified and uniquely worded questions",()=>{
  expect(AQA_GCSE_CHEMISTRY_8462_QUESTION_COUNT).toBe(100);
  expect(new Set(AQA_GCSE_CHEMISTRY_8462_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(AQA_GCSE_CHEMISTRY_8462_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers all ten specification topics",()=>{
  expect(new Set(AQA_GCSE_CHEMISTRY_8462_QUESTIONS.map(q=>q.topic)).size).toBe(10);
 });
 it("has four distinct options and complete specification metadata",()=>{
  for(const q of AQA_GCSE_CHEMISTRY_8462_QUESTIONS){
   expect(q).toMatchObject({qualification:"GCSE",subject:"Chemistry",examBoard:"AQA",specificationCode:"8462",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("AQA 8462");
  }
 });
 it("names the element in every percentage-by-mass question and verifies the calculation",()=>{
  const cases:[string,string,string][]=[
   ["H₂O","hydrogen","11.1%"],["CO₂","carbon","27.3%"],["MgO","magnesium","60%"],
   ["NaCl","sodium","39.3%"],["CaCO₃","calcium","40%"],["CH₄","carbon","75%"],
   ["NH₃","nitrogen","82.4%"],["CaO","calcium","71.4%"],["Al₂O₃","aluminium","52.9%"],
   ["H₂SO₄","hydrogen","2%"],
  ];
  for(const [formula,element,answer] of cases){
   const question=AQA_GCSE_CHEMISTRY_8462_QUESTIONS.find(q=>q.question.includes(formula));
   expect(question).toBeDefined();
   expect(question!.question).toContain(`contributed by ${element}?`);
   expect(question!.answers[question!.correctAnswerIndex]).toBe(answer);
  }
 });
 it("states the conditions for equilibrium pressure shifts and reaction completion",()=>{
  const pressure=AQA_GCSE_CHEMISTRY_8462_QUESTIONS.find(q=>q.question.includes("increasing pressure"));
  expect(pressure).toBeDefined();
  expect(pressure!.question).toContain("different numbers of gas molecules");
  expect(pressure!.answers[pressure!.correctAnswerIndex]).toContain("fewer gas molecules");
  const completion=AQA_GCSE_CHEMISTRY_8462_QUESTIONS.find(q=>q.question.includes("completion of an irreversible reaction"));
  expect(completion).toBeDefined();
  expect(completion!.answers[completion!.correctAnswerIndex]).toContain("reactants have been used up");
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(AQA_GCSE_CHEMISTRY_8462_QUESTIONS,{qualification:"GCSE",subject:"Chemistry",examBoard:"AQA"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
