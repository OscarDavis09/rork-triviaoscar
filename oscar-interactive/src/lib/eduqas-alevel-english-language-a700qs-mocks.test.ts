import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./eduqas-alevel-english-language-a700qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas A-level English Language A700QS full component mocks",()=>{
 it("matches the three written component durations and mark tariffs",()=>{
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([120,135,105]);
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([120,120,80]);
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.specificationCode==="A700QS"&&p.qualification==="A-level"&&p.board==="Eduqas"&&p.subject==="English Language")).toBe(true);
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models Component 1 as compulsory spoken analysis plus one of three language-issues essays",()=>{
  const p=EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[0];
  const group=p.optionalQuestionGroups?.[0];
  expect(p.questions[0].marks).toBe(60);
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(p.sourceMaterial).toHaveLength(3);
  expect(p.questions[0].prompt).toContain("two transcripts");
  expect(selectMockBlueprintQuestions(p,{[group!.id]:["eduqas-a700-c1-b-power"]})).toHaveLength(2);
 });
 it("models Component 2 as 20-mark historical short tasks, 60-mark comparison and 40-mark contemporary analysis",()=>{
  const p=EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[1];
  expect(p.questions.map(q=>q.marks)).toEqual([20,60,40]);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(120);
  expect(p.sourceMaterial).toHaveLength(4);
  const historical=p.sourceMaterial?.[0].text??"";
  for(const token of ["olde","publique","shew","hath","them selues"]){
   expect(historical).toContain(token);
  }
  expect(p.questions[2].prompt).toContain("twenty-first century");
 });
 it("models Component 3 as a choice of two stimulus-based writing and commentary tasks",()=>{
  const p=EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[2];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(2);
  expect(p.questions.every(q=>q.marks===80)).toBe(true);
  expect(p.sourceMaterial).toHaveLength(2);
  expect(p.questions.every(q=>q.prompt.includes("30)")&&q.prompt.includes("20)"))).toBe(true);
  expect(selectMockBlueprintQuestions(p,{[group!.id]:["eduqas-a700-c3-choice-a"]})?.[0].marks).toBe(80);
 });
 it("keeps Component 4 Language and Identity NEA outside the timed mock catalogue",()=>{
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.paperNumber>=1&&p.paperNumber<=3)).toBe(true);
  expect(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.some(p=>p.title.includes("Language and Identity"))).toBe(false);
 });
 it("has unique IDs and detailed original questions and marking guidance",()=>{
  const all=EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>70)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>100)).toBe(true);
 });
});
