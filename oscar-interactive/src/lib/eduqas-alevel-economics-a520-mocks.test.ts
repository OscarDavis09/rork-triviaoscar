import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS, EDUQAS_ALEVEL_ECONOMICS_A520_RULES } from "./eduqas-alevel-economics-a520-mocks";

describe("Eduqas A level Economics A520 full mock suite",()=>{
 it("registers the three written components of the current A-level qualification",()=>{
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS).toHaveLength(3);
  expect(ALEVEL_FULL_MOCKS_BY_BOARD.Eduqas.Economics).toEqual(EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS);
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_RULES.qualificationCode).toBe("A520QS");
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_RULES.assessment.component1.weighting).toBe(30);
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_RULES.assessment.component2.weighting).toBe(30);
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_RULES.assessment.component3.weighting).toBe(40);
  expect(EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS.every(p=>p.specificationCode.startsWith("A520U"))).toBe(true);
 });
 it("matches Component 1's 20 five-option MCQs and six compulsory structured questions",()=>{
  const paper=EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS[0];
  expect(paper.durationMinutes).toBe(90);
  expect(paper.maximumMarks).toBe(60);
  expect(paper.questions).toHaveLength(26);
  const mcqs=paper.questions.slice(0,20);
  expect(mcqs.every(q=>q.type==="mcq" && q.marks===1 && q.options?.length===5 && q.correctAnswerIndex!==undefined && q.correctAnswerIndex>=0 && q.correctAnswerIndex<5)).toBe(true);
  expect(new Set(mcqs.map(q=>q.id)).size).toBe(20);
  expect(paper.questions.slice(20).map(q=>q.marks)).toEqual([4,7,4,8,8,9]);
  expect(paper.questions.slice(20).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
  expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
 });
 it("matches Component 2's two compulsory 40-mark data responses",()=>{
  const paper=EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS[1];
  expect(paper.durationMinutes).toBe(150);
  expect(paper.maximumMarks).toBe(80);
  expect(paper.questions.map(q=>q.marks)).toEqual([5,5,10,10,10,5,7,10,7,11]);
  expect(paper.questions.slice(0,5).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
  expect(paper.questions.slice(5).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
  expect(paper.sourceMaterial).toHaveLength(2);
  expect(paper.sourceMaterial?.[1].text).toContain("Marginal revenue");
  expect(paper.questions[6].guidance).toContain("£230");
  expect(paper.questions[6].guidance).toContain("30 haircuts per day");
  expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
 });
 it("models Component 3 as one complete 30-mark essay from each of three sections",()=>{
  const paper=EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS[2];
  expect(paper.durationMinutes).toBe(150);
  expect(paper.maximumMarks).toBe(90);
  expect(paper.questions).toHaveLength(12);
  expect(paper.optionalQuestionGroups).toHaveLength(3);
  expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([2,2,2]);
  expect(paper.optionalQuestionGroups?.every(g=>g.questionSets?.length===2 && g.questionSets.every(set=>set.length===2))).toBe(true);
  expect(getMockBlueprintMaximumMarks(paper)).toBe(90);
  const groups=paper.optionalQuestionGroups??[];
  for(const a of groups[0].questionSets??[])for(const b of groups[1].questionSets??[])for(const c of groups[2].questionSets??[]){
   const selected=selectMockBlueprintQuestions(paper,{[groups[0].id]:a,[groups[1].id]:b,[groups[2].id]:c});
   expect(selected).toHaveLength(6);
   expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
  }
 });
 it("keeps all prompts and indicative guidance populated and question IDs unique within each paper",()=>{
  for(const paper of EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS){
   const ids=paper.questions.map(q=>q.id);
   expect(new Set(ids).size).toBe(ids.length);
   for(const question of paper.questions){
    expect(question.prompt.trim().length).toBeGreaterThan(35);
    expect(question.guidance.trim().length).toBeGreaterThan(25);
    expect(question.marks).toBeGreaterThan(0);
   }
  }
 });
});
