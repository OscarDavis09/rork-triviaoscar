import { describe, expect, it } from "vitest";
import { AQA_GCSE_ENGLISH_LITERATURE_MOCKS } from "./aqa-gcse-english-literature-8702-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA GCSE English Literature 8702 full mock papers",()=>{
 it("matches the two compulsory papers' durations and raw mark totals",()=>{
  expect(AQA_GCSE_ENGLISH_LITERATURE_MOCKS.map(p=>p.specificationCode)).toEqual(["8702/1","8702/2"]);
  expect(AQA_GCSE_ENGLISH_LITERATURE_MOCKS.map(p=>p.durationMinutes)).toEqual([105,135]);
  expect(AQA_GCSE_ENGLISH_LITERATURE_MOCKS.map(p=>p.maximumMarks)).toEqual([64,96]);
  expect(AQA_GCSE_ENGLISH_LITERATURE_MOCKS.every(p=>p.board==="AQA"&&p.subject==="English Literature"&&p.qualification==="GCSE")).toBe(true);
  expect(AQA_GCSE_ENGLISH_LITERATURE_MOCKS.map(getMockBlueprintMaximumMarks)).toEqual([64,96]);
 });
 it("offers all six Shakespeare and seven 19th-century novel routes in Paper 1",()=>{
  const p=AQA_GCSE_ENGLISH_LITERATURE_MOCKS[0];
  const [plays,novels]=p.optionalQuestionGroups??[];
  expect(plays?.requiredCount).toBe(1);
  expect(plays?.questionIds).toHaveLength(6);
  expect(novels?.requiredCount).toBe(1);
  expect(novels?.questionIds).toHaveLength(7);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(selectMockBlueprintQuestions(p,{[plays!.id]:["aqa-lit-p1-sh-macbeth"],[novels!.id]:["aqa-lit-p1-nov-christmas-carol"]})?.reduce((s,q)=>s+q.marks,0)).toBe(64);
  expect(selectMockBlueprintQuestions(p,{[plays!.id]:["aqa-lit-p1-sh-macbeth"]})).toBeNull();
  expect(p.sourceMaterial).toHaveLength(13);
  expect(p.sourceMaterial?.every(s=>s.text.includes("independently"))).toBe(true);
 });
 it("offers all 12 current modern set texts with two question alternatives each",()=>{
  const p=AQA_GCSE_ENGLISH_LITERATURE_MOCKS[1];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(24);
  for(const prefix of ["inspector-calls","blood-brothers","princess-hustler","dna","leave-taking","taste-honey","lord-flies","telling-tales","animal-farm","anita-me","pigeon-english","my-name-leon"]){
   expect(group?.questionIds.filter(id=>id.includes(prefix))).toHaveLength(2);
  }
 });
 it("models poetry-cluster choice and both unseen poetry questions in Paper 2",()=>{
  const p=AQA_GCSE_ENGLISH_LITERATURE_MOCKS[1];
  const modern=p.optionalQuestionGroups?.[0],poetry=p.optionalQuestionGroups?.[1];
  expect(poetry?.requiredCount).toBe(1);
  expect(poetry?.questionIds).toHaveLength(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(4);
  const selected=selectMockBlueprintQuestions(p,{[modern!.id]:["aqa-lit-p2-modern-inspector-calls-1"],[poetry!.id]:["aqa-lit-p2-poetry-power"]});
  expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(96);
  expect(selected?.map(q=>q.id)).toContain("aqa-lit-p2-unseen-1");
  expect(selected?.map(q=>q.id)).toContain("aqa-lit-p2-unseen-2");
  expect(p.sourceMaterial?.filter(s=>s.title.includes("Original practice poem"))).toHaveLength(3);
 });
 it("keeps all identifiers unique and provides substantive guidance",()=>{
  const all=AQA_GCSE_ENGLISH_LITERATURE_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>35&&q.guidance.trim().length>70)).toBe(true);
 });
});
