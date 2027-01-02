import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_BUSINESS_MOCKS } from "./eduqas-gcse-business-c510-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE Business C510 mocks",()=>{
 it("matches Business Dynamics and Business Considerations timings and tariffs",()=>{
  expect(EDUQAS_GCSE_BUSINESS_MOCKS.map(p=>p.specificationCode)).toEqual(["C510 · U1","C510 · U2"]);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS.map(p=>p.durationMinutes)).toEqual([120,90]);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS.map(p=>p.maximumMarks)).toEqual([100,60]);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS.every(p=>p.tier==="Not applicable"&&getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("covers all six subject content areas in both components",()=>{
  const areas=["Business activity","Influences on business","Business operations","Finance","Marketing","Human resources"];
  for(const p of EDUQAS_GCSE_BUSINESS_MOCKS)for(const area of areas)expect(p.topics).toContain(area);
 });
 it("includes original case-study stimulus and data-response material",()=>{
  expect(EDUQAS_GCSE_BUSINESS_MOCKS[0].sourceMaterial?.length).toBe(2);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS[1].sourceMaterial?.length).toBe(1);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS[0].questions.reduce((s,q)=>s+q.marks,0)).toBe(100);
  expect(EDUQAS_GCSE_BUSINESS_MOCKS[1].questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
 });
 it("contains calculations and contextual evaluation guidance",()=>{
  const qs=EDUQAS_GCSE_BUSINESS_MOCKS.flatMap(p=>p.questions);
  expect(qs.some(q=>q.type==="calculation")).toBe(true);
  expect(qs.some(q=>q.guidance.includes("Level 3"))).toBe(true);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
 });
});
