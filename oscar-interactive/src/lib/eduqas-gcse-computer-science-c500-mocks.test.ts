import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS } from "./eduqas-gcse-computer-science-c500-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE Computer Science C500 mocks",()=>{
 it("matches the written and on-screen component formats",()=>{
  expect(EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS.map(p=>p.specificationCode)).toEqual(["C500 · U10","C500 · U20"]);
  expect(EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS.map(p=>p.durationMinutes)).toEqual([105,120]);
  expect(EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS.map(p=>p.maximumMarks)).toEqual([100,80]);
  expect(EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS.every(p=>p.tier==="Not applicable"&&p.calculatorAllowed===false&&getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("covers theory and computational programming content",()=>{
  const c1=EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS[0],c2=EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS[1];
  expect(c1.topics).toContain("Hardware and computer architecture");
  expect(c1.topics).toContain("Cyber security and data management");
  expect(c1.questions.some(q=>q.prompt.includes("SQL"))).toBe(true);
  expect(c2.questions.filter(q=>q.prompt.includes("Python")||q.prompt.includes("pseudocode")).length).toBeGreaterThanOrEqual(4);
  expect(c2.sourceMaterial?.length).toBe(1);
 });
 it("has complete mark totals and detailed indicative guidance",()=>{
  for(const p of EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS)expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(p.maximumMarks);
  const qs=EDUQAS_GCSE_COMPUTER_SCIENCE_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>45)).toBe(true);
 });
});
