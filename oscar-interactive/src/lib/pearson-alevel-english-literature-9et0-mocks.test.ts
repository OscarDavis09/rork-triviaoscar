import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./pearson-alevel-english-literature-9et0-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level English Literature 9ET0 full written papers",()=>{
 it("matches the three externally examined paper durations and mark totals",()=>{
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([135,75,135]);
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([60,40,60]);
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>p.specificationCode==="9ET0"&&p.qualification==="A-level"&&p.board==="Pearson Edexcel"&&p.subject==="English Literature")).toBe(true);
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("requires one studied Shakespeare play and one studied other drama text on Paper 1",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[0];
  const [shakespeare,other]=p.optionalQuestionGroups??[];
  expect(shakespeare?.requiredCount).toBe(1);
  expect(shakespeare?.questionIds).toHaveLength(16);
  expect(other?.requiredCount).toBe(1);
  expect(other?.questionIds).toHaveLength(16);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  const selected=selectMockBlueprintQuestions(p,{
   [shakespeare!.id]:["pearson-9et0-p1-sh-hamlet"],
   [other!.id]:["pearson-9et0-p1-dr-sweat"]
  });
  expect(selected?.map(q=>q.id)).toEqual(["pearson-9et0-p1-sh-hamlet","pearson-9et0-p1-dr-sweat"]);
  expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
 });
 it("offers all six prescribed prose themes as one 40-mark comparative essay on Paper 2",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[1];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(12);
  expect(p.questions.every(q=>q.marks===40)).toBe(true);
  expect(getMockBlueprintQuestionCount(p)).toBe(1);
  expect(p.sourceMaterial?.[0].text).toContain("At least one of the two texts must be pre-1900");
 });
 it("requires one post-2000 comparative poetry question and one studied period/poet question on Paper 3",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[2];
  const [sectionA,sectionB]=p.optionalQuestionGroups??[];
  expect(sectionA?.requiredCount).toBe(1);
  expect(sectionA?.questionIds).toHaveLength(2);
  expect(sectionB?.requiredCount).toBe(1);
  expect(sectionB?.questionIds).toHaveLength(12);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(p.sourceMaterial?.[0].text).toContain("The Map Room");
  const selected=selectMockBlueprintQuestions(p,{
   [sectionA!.id]:["pearson-9et0-p3-a-memory"],
   [sectionB!.id]:["pearson-9et0-p3-b-romantic"]
  });
  expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
  expect(selectMockBlueprintQuestions(p,{[sectionA!.id]:["pearson-9et0-p3-a-memory"]})).toBeNull();
 });
 it("keeps the 60-mark comparative coursework NEA separate from timed papers",()=>{
  expect(PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>!p.title.includes("Non-examination assessment"))).toBe(true);
 });
 it("has unique IDs and detailed original essay prompts and marking guidance",()=>{
  const all=PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>70)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>100)).toBe(true);
 });
});
