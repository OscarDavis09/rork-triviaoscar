import { describe, expect, it } from "vitest";
import { PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS } from "./pearson-edexcel-gcse-english-literature-1et0-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel GCSE English Literature 1ET0 full mock papers",()=>{
 it("matches the two closed-book paper durations and 80-mark tariffs",()=>{
  expect(PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["1ET0/01","1ET0/02"]);
  expect(PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([105,135]);
  expect(PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([80,80]);
  expect(PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>p.board==="Pearson Edexcel"&&p.subject==="English Literature"&&p.tier==="Not applicable")).toBe(true);
  expect(PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===80)).toBe(true);
 });
 it("models Paper 1 as one Shakespeare response and one post-1914 text essay",()=>{
  const p=PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS[0];
  const [shakespeare,modern]=p.optionalQuestionGroups??[];
  expect(shakespeare?.requiredCount).toBe(1);
  expect(shakespeare?.questionIds).toHaveLength(6);
  expect(modern?.requiredCount).toBe(1);
  expect(modern?.questionIds).toHaveLength(12);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(selectMockBlueprintQuestions(p,{
   [shakespeare!.id]:["pearson-1et0-p1-shakespeare-macbeth"],
   [modern!.id]:["pearson-1et0-p1-modern-inspector-calls"]
  })?.map(q=>q.marks)).toEqual([40,40]);
  expect(selectMockBlueprintQuestions(p,{[shakespeare!.id]:["pearson-1et0-p1-shakespeare-macbeth"]})).toBeNull();
 });
 it("models Paper 2 as one novel, one anthology collection and compulsory unseen comparison",()=>{
  const p=PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS[1];
  const [novel,poetry]=p.optionalQuestionGroups??[];
  expect(novel?.requiredCount).toBe(1);
  expect(novel?.questionIds).toHaveLength(7);
  expect(poetry?.requiredCount).toBe(1);
  expect(poetry?.questionIds).toHaveLength(4);
  expect(p.questions.find(q=>q.id==="pearson-1et0-p2-unseen")?.marks).toBe(20);
  expect(getMockBlueprintQuestionCount(p)).toBe(3);
  const selected=selectMockBlueprintQuestions(p,{
   [novel!.id]:["pearson-1et0-p2-novel-christmas-carol"],
   [poetry!.id]:["pearson-1et0-p2-poetry-belonging"]
  });
  expect(selected?.map(q=>q.marks)).toEqual([40,20,20]);
  expect(selectMockBlueprintQuestions(p,{[novel!.id]:["pearson-1et0-p2-novel-christmas-carol"]})).toBeNull();
 });
 it("covers all six Shakespeare texts, twelve post-1914 texts, seven novels and four poetry clusters",()=>{
  const [p1,p2]=PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS;
  expect(p1.questions.filter(q=>q.topic==="Shakespeare")).toHaveLength(6);
  expect(p1.questions.filter(q=>q.topic==="Post-1914 literature")).toHaveLength(12);
  expect(p2.questions.filter(q=>q.topic==="Nineteenth-century novel")).toHaveLength(7);
  expect(p2.questions.filter(q=>q.topic==="Anthology poetry comparison")).toHaveLength(4);
  expect(["Relationships","Conflict","Time and Place","Belonging"].every(cluster=>p2.questions.some(q=>q.title.includes(cluster)))).toBe(true);
  for(const poem of ["My Last Duchess","Exposure","London","The Émigrée"]) expect(p2.questions.some(q=>q.prompt.includes(poem))).toBe(true);
 });
 it("provides two original unseen poems and is transparent about set-text extracts",()=>{
  const [p1,p2]=PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS;
  expect(p1.sourceMaterial?.[0].text).toContain("does not reproduce copyrighted");
  expect(p2.sourceMaterial?.[0].text).toContain("does not reproduce copyrighted");
  expect(p2.sourceMaterial?.some(s=>s.title==="Original unseen poem A · The key")).toBe(true);
  expect(p2.sourceMaterial?.some(s=>s.title==="Original unseen poem B · New address")).toBe(true);
 });
 it("has unique IDs, valid mark tariffs and detailed indicative guidance",()=>{
  const questions=PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
  expect(questions.every(q=>q.prompt.trim().length>60&&q.guidance.trim().length>80)).toBe(true);
 });
});
