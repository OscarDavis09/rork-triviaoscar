import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_BUSINESS_MOCKS } from "./ccea-alevel-business-studies-3210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCE A-level Business Studies 3210 mock units",()=>{
 it("matches all four published external assessment units",()=>{
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.map(p=>p.specificationCode)).toEqual(["3210 · AS 1","3210 · AS 2","3210 · A2 1","3210 · A2 2"]);
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.map(p=>p.durationMinutes)).toEqual([90,90,120,120]);
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.map(p=>p.maximumMarks)).toEqual([80,80,90,90]);
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.every(p=>p.board==="CCEA"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models each AS unit with two compulsory unseen structured case studies",()=>{
  for(const p of CCEA_ALEVEL_BUSINESS_MOCKS.slice(0,2)){
   expect(p.sourceMaterial).toHaveLength(2);
   expect(getMockBlueprintQuestionCount(p)).toBe(8);
   expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
  }
 });
 it("models A2 1 as five compulsory questions with quantitative strategy work",()=>{
  const p=CCEA_ALEVEL_BUSINESS_MOCKS[2];
  expect(getMockBlueprintQuestionCount(p)).toBe(5);
  expect(p.questions.map(q=>q.marks)).toEqual([10,15,20,20,25]);
  expect(p.questions.filter(q=>q.type==="calculation")).toHaveLength(3);
  expect(p.questions.find(q=>q.id==="ccea-bus-a21-q5")?.guidance).toContain("2.38 years");
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
 });
 it("models A2 2 as six compulsory structured data-response questions",()=>{
  const p=CCEA_ALEVEL_BUSINESS_MOCKS[3];
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
  expect(p.questions.map(q=>q.marks)).toEqual([10,12,14,16,18,20]);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
 });
 it("uses unique identifiers and case-specific indicative guidance",()=>{
  const all=CCEA_ALEVEL_BUSINESS_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>30&&q.guidance.trim().length>60)).toBe(true);
  expect(CCEA_ALEVEL_BUSINESS_MOCKS.every(p=>p.sourceMaterial?.every(s=>s.text.includes("fictional")))).toBe(true);
 });
});
