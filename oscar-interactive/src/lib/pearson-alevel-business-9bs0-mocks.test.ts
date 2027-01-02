import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_BUSINESS_FULL_MOCKS } from "./pearson-alevel-business-9bs0-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level Business 9BS0 full mock papers",()=>{
 it("matches three 2-hour, 100-mark papers and their weightings",()=>{
  expect(PEARSON_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["9BS0/01","9BS0/02","9BS0/03"]);
  expect(PEARSON_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.durationMinutes===120&&p.maximumMarks===100)).toBe(true);
  expect(PEARSON_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.board==="Pearson Edexcel"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(PEARSON_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===100)).toBe(true);
 });
 it("models Paper 1 as two compulsory 50-mark data-response sections on Themes 1 and 4",()=>{
  const p=PEARSON_ALEVEL_BUSINESS_FULL_MOCKS[0];
  expect(p.questions).toHaveLength(12);
  expect(p.questions.slice(0,6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.questions.slice(6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.topics).toEqual(["Theme 1 · Marketing and people","Theme 4 · Global business"]);
  expect(getMockBlueprintQuestionCount(p)).toBe(12);
 });
 it("models Paper 2 as two compulsory 50-mark data-response sections on Themes 2 and 3",()=>{
  const p=PEARSON_ALEVEL_BUSINESS_FULL_MOCKS[1];
  expect(p.questions).toHaveLength(12);
  expect(p.questions.slice(0,6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.questions.slice(6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.topics).toEqual(["Theme 2 · Managing business activities","Theme 3 · Business decisions and strategy"]);
 });
 it("models Paper 3 as a synoptic two-section paper based on a pre-release-style context",()=>{
  const p=PEARSON_ALEVEL_BUSINESS_FULL_MOCKS[2];
  expect(p.questions).toHaveLength(12);
  expect(p.questions.slice(0,6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.questions.slice(6).reduce((n,q)=>n+q.marks,0)).toBe(50);
  expect(p.topics).toHaveLength(4);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Pre-release context"))).toBe(true);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Unseen source A"))).toBe(true);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Unseen source B"))).toBe(true);
 });
 it("includes extended 20-mark evaluation in every section and calculation tasks",()=>{
  for(const p of PEARSON_ALEVEL_BUSINESS_FULL_MOCKS) {
   expect(p.questions.filter(q=>q.marks===20)).toHaveLength(2);
   expect(p.questions.some(q=>q.type==="calculation")).toBe(true);
  }
 });
 it("has unique question IDs and detailed indicative guidance",()=>{
  const all=PEARSON_ALEVEL_BUSINESS_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>35&&q.guidance.trim().length>45)).toBe(true);
 });
});
