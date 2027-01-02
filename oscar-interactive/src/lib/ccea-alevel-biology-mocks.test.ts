import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_BIOLOGY_MOCKS } from "./ccea-alevel-biology-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCE A-level Biology written and practical-data units",()=>{
 it("matches all six units' duration and written mark tariffs",()=>{
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.map(p=>p.specificationCode)).toEqual([
   "CCEA GCE Biology · AS 1","CCEA GCE Biology · AS 2","CCEA GCE Biology · AS 3 · Written paper",
   "CCEA GCE Biology · A2 1","CCEA GCE Biology · A2 2","CCEA GCE Biology · A2 3 · Written paper"
  ]);
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.map(p=>p.durationMinutes)).toEqual([90,90,60,135,135,75]);
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.map(p=>p.maximumMarks)).toEqual([75,75,50,100,100,60]);
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.every(p=>p.board==="CCEA"&&p.subject==="Biology"&&p.qualification==="A-level")).toBe(true);
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("provides compulsory structured theory papers for AS 1 and AS 2",()=>{
  for(const p of CCEA_ALEVEL_BIOLOGY_MOCKS.slice(0,2)){
   expect(getMockBlueprintQuestionCount(p)).toBe(6);
   expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(75);
  }
 });
 it("covers the written data-analysis components without pretending to assess laboratory practicals",()=>{
  const as3=CCEA_ALEVEL_BIOLOGY_MOCKS[2],a23=CCEA_ALEVEL_BIOLOGY_MOCKS[5];
  expect(as3.sourceMaterial).toHaveLength(3);
  expect(a23.sourceMaterial).toHaveLength(3);
  expect(as3.questions.reduce((s,q)=>s+q.marks,0)).toBe(50);
  expect(a23.questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS.every(p=>!p.title.includes("laboratory practical assessment"))).toBe(true);
 });
 it("includes synoptic A2 content and valid written mark totals",()=>{
  for(const p of CCEA_ALEVEL_BIOLOGY_MOCKS.slice(3,5)){
   expect(getMockBlueprintQuestionCount(p)).toBe(6);
   expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(100);
  }
  expect(CCEA_ALEVEL_BIOLOGY_MOCKS[4].questions.some(q=>q.topic==="Population genetics")).toBe(true);
 });
 it("uses unique question identifiers and detailed indicative guidance",()=>{
  const all=CCEA_ALEVEL_BIOLOGY_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>35&&q.guidance.trim().length>60)).toBe(true);
 });
});
