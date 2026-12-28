import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS, WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTION_COUNT } from "./wjec-alevel-english-literature-1720qs";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("WJEC A-level English Literature 1720QS",()=>{
 it("contains 100 uniquely identified and worded questions",()=>{
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTION_COUNT).toBe(100);
  expect(new Set(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS.map(q=>q.id)).size).toBe(100);
  expect(new Set(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS.map(q=>q.question)).size).toBe(100);
 });
 it("covers form, narrative, drama, context and interpretation",()=>{
  expect(new Set(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS.map(q=>q.topic)).size).toBe(9);
 });
 it("has valid options and WJEC specification metadata",()=>{
  for(const q of WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS){
   expect(q).toMatchObject({qualification:"A-level",subject:"English Literature",examBoard:"WJEC",specificationCode:"1720QS",originalityChecked:true});
   expect(q.answers).toHaveLength(4);
   expect(new Set(q.answers).size).toBe(4);
   expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
   expect(q.correctAnswerIndex).toBeLessThan(4);
   expect(q.explanation.length).toBeGreaterThan(10);
   expect(q.learningObjective.length).toBeGreaterThan(0);
   expect(q.specificationReference).toContain("WJEC 1720QS");
  }
 });
 it("passes the common 100-question readiness gate",()=>{
  expect(getVerifiedBankStatus(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS,{qualification:"A-level",subject:"English Literature",examBoard:"WJEC"})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});
 });
});
