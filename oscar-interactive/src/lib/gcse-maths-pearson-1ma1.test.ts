import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_MATHS_1MA1_QUESTIONS, PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT } from "./gcse-maths-pearson-1ma1";
import { getVerifiedBankStatus } from "./exam-race-question-bank";
describe("PEARSON_GCSE_MATHS_1MA1_QUESTIONS",()=>{
 it("contains 100 unique questions",()=>{expect(PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT).toBe(100);expect(PEARSON_GCSE_MATHS_1MA1_QUESTIONS).toHaveLength(100);expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map(q=>q.id)).size).toBe(100);expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map(q=>q.question)).size).toBe(100);});
 it("has valid metadata and four distinct options",()=>{for(const q of PEARSON_GCSE_MATHS_1MA1_QUESTIONS){expect(q.specificationCode.trim()).not.toBe("");expect(q.topic.trim()).not.toBe("");expect(q.subtopic.trim()).not.toBe("");expect(q.answers).toHaveLength(4);expect(new Set(q.answers).size).toBe(4);expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);expect(q.correctAnswerIndex).toBeLessThan(4);expect(q.explanation.trim().length).toBeGreaterThan(10);expect(q.originalityChecked).toBe(true);}});
 it("passes the 100-question readiness gate",()=>{const q=PEARSON_GCSE_MATHS_1MA1_QUESTIONS[0];expect(getVerifiedBankStatus(PEARSON_GCSE_MATHS_1MA1_QUESTIONS,{qualification:q.qualification,subject:q.subject,examBoard:q.examBoard})).toMatchObject({total:100,unique:100,uniqueQuestionText:100,verified:100,target:100,ready:true});});
 it("retains topic and answer-position variety",()=>{expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map(q=>q.topic)).size).toBeGreaterThan(1);expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map(q=>q.subtopic)).size).toBeGreaterThan(5);expect(new Set(PEARSON_GCSE_MATHS_1MA1_QUESTIONS.map(q=>q.correctAnswerIndex))).toEqual(new Set([0,1,2,3]));});
});
