import { describe, expect, it } from "vitest";
import { OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS } from "./ocr-gcse-english-literature-j352-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("OCR GCSE English Literature J352 full component mocks",()=>{
 it("matches the two closed-text 120-minute, 80-mark components",()=>{
  expect(OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["J352/01","J352/02"]);
  expect(OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS.every(p=>p.durationMinutes===120&&p.maximumMarks===80&&p.tier==="Not applicable")).toBe(true);
  expect(OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS.every(p=>p.board==="OCR"&&p.subject==="English Literature")).toBe(true);
  expect(OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===80)).toBe(true);
 });
 it("models Component 01 as a modern text comparison plus one nineteenth-century novel",()=>{
  const p=OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS[0];
  const [modern,novel]=p.optionalQuestionGroups??[];
  expect(modern?.requiredCount).toBe(1);
  expect(modern?.questionIds).toHaveLength(6);
  expect(novel?.requiredCount).toBe(1);
  expect(novel?.questionIds).toHaveLength(6);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(selectMockBlueprintQuestions(p,{
   [modern!.id]:["ocr-j352-c1-modern-inspector-calls"],
   [novel!.id]:["ocr-j352-c1-novel-christmas-carol"]
  })?.map(q=>q.marks)).toEqual([40,40]);
  expect(p.sourceMaterial?.filter(s=>s.title.toLowerCase().includes("unseen")).length).toBe(6);
 });
 it("models Component 02 as one poetry cluster plus one Shakespeare play",()=>{
  const p=OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS[1];
  const [poetry,shakespeare]=p.optionalQuestionGroups??[];
  expect(poetry?.requiredCount).toBe(1);
  expect(poetry?.questionIds).toHaveLength(3);
  expect(shakespeare?.requiredCount).toBe(1);
  expect(shakespeare?.questionIds).toHaveLength(4);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(selectMockBlueprintQuestions(p,{
   [poetry!.id]:["ocr-j352-c2-poetry-conflict"],
   [shakespeare!.id]:["ocr-j352-c2-shakespeare-macbeth"]
  })?.map(q=>q.marks)).toEqual([40,40]);
  expect(p.sourceMaterial?.filter(s=>s.title.includes("Original unseen poem")).length).toBe(3);
 });
 it("covers the current six modern texts, six nineteenth-century novels, three clusters and four Shakespeare plays",()=>{
  const [p1,p2]=OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS;
  expect(p1.questions.filter(q=>q.topic==="Modern prose or drama")).toHaveLength(6);
  expect(p1.questions.filter(q=>q.topic==="Nineteenth-century prose")).toHaveLength(6);
  expect(p2.questions.filter(q=>q.topic==="Poetry across time")).toHaveLength(3);
  expect(p2.questions.filter(q=>q.topic==="Shakespeare")).toHaveLength(4);
  for(const poem of ["Flirtation","Papa-T","Equilibrium"]) expect(p2.questions.some(q=>q.prompt.includes(poem))).toBe(true);
 });
 it("is transparent about copyrighted set-text extracts and supplies original unseen texts",()=>{
  const [p1,p2]=OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS;
  expect(p1.sourceMaterial?.some(s=>s.title==="Set-text extract note")).toBe(true);
  expect(p2.sourceMaterial?.some(s=>s.title==="Set-text extract note")).toBe(true);
  expect(p1.sourceMaterial?.every(s=>!s.text.includes("©"))).toBe(true);
  expect(p2.sourceMaterial?.filter(s=>s.title.includes("Original unseen poem")).every(s=>s.text.trim().length>80)).toBe(true);
 });
 it("has unique IDs and substantive prompts and guidance",()=>{
  const all=OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>60&&q.guidance.trim().length>100)).toBe(true);
 });
});
