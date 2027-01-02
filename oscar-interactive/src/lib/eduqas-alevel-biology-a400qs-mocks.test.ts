import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS } from "./eduqas-alevel-biology-a400qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas A-level Biology A400QS full mock components",()=>{
 it("matches the three official 2-hour, 100-mark components",()=>{
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([120,120,120]);
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([100,100,100]);
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.every(p=>p.specificationCode==="A400QS"&&p.qualification==="A-level"&&p.board==="Eduqas"&&p.subject==="Biology")).toBe(true);
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===100)).toBe(true);
 });
 it("covers Energy for Life with compulsory structured questions",()=>{
  const p=EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS[0];
  expect(p.questions).toHaveLength(6);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
  for(const topic of ["Importance of ATP","Photosynthesis","Respiration","Microbiology","Population size and ecosystems","Human impact on the environment"]){
   expect(p.topics).toContain(topic);
  }
 });
 it("covers Continuity of Life including inheritance, evolution and applications",()=>{
  const p=EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS[1];
  expect(p.questions).toHaveLength(7);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
  for(const topic of ["DNA replication and cell division","Sexual reproduction in humans","Sexual reproduction in plants","Inheritance","Variation and evolution","Applications of reproduction and genetics"]){
   expect(p.topics).toContain(topic);
  }
 });
 it("models Component 3 as 80 compulsory marks plus one 20-mark option",()=>{
  const p=EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS[2];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
  expect(p.questions.filter(q=>!group!.questionIds.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(80);
  const selected=selectMockBlueprintQuestions(p,{[group!.id]:["eduqas-bio-c3-option-immunology"]});
  expect(selected).toHaveLength(6);
  expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
  expect(selectMockBlueprintQuestions(p,{})).toBeNull();
 });
 it("has unique IDs, original source material and detailed indicative guidance",()=>{
  const all=EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>55)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>55)).toBe(true);
  expect(EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS.every(p=>p.sourceMaterial?.length)).toBe(true);
 });
});
