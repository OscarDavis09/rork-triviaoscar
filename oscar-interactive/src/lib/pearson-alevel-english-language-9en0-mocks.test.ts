import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./pearson-alevel-english-language-9en0-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level English Language 9EN0 full written papers",()=>{
 it("matches the three externally examined components",()=>{
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([135,75,105]);
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([60,45,45]);
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.specificationCode==="9EN0"&&p.qualification==="A-level"&&p.board==="Pearson Edexcel"&&p.subject==="English Language")).toBe(true);
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models Paper 1 as two 30-mark comparative responses with linked source pairs",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[0];
  expect(p.questions.map(q=>q.marks)).toEqual([30,30]);
  expect(p.sourceMaterial).toHaveLength(4);
  expect(p.sourceMaterial?.[2].title).toContain("historical-style");
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
 });
 it("models Paper 2 as one 45-mark unseen child-language analysis",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[1];
  expect(p.questions).toHaveLength(1);
  expect(p.questions[0].marks).toBe(45);
  expect(p.sourceMaterial?.[0].text).toContain("goed");
  expect(p.questions[0].guidance).toContain("Do not describe the child's language as deficient");
 });
 it("models Paper 3 as 15-mark unseen analysis and a 30-mark own-investigation evaluation",()=>{
  const p=PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[2];
  expect(p.questions.map(q=>q.marks)).toEqual([15,30]);
  expect(p.sourceMaterial?.[0].text).toContain("not Pearson's annually pre-released subtopic");
  expect(p.questions[1].prompt).toContain("your own language investigation");
 });
 it("keeps the Crafting Language non-exam assessment out of the timed mock catalogue",()=>{
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.some(p=>p.title.includes("Crafting Language"))).toBe(false);
  expect(PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.specificationCode==="9EN0")).toBe(true);
 });
 it("has unique identifiers and sufficiently detailed original guidance",()=>{
  const all=PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>60)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>100)).toBe(true);
 });
});
