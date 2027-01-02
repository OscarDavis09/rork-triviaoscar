import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS } from "./eduqas-gcse-english-language-c700-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE English Language C700 mocks",()=>{
 it("matches the two single-tier component structures",()=>{
  expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.map(p=>p.specificationCode)).toEqual(["C700 · U1","C700 · U2"]);
  expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.map(p=>p.durationMinutes)).toEqual([105,120]);
  expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(p=>p.tier==="Not applicable"&&p.maximumMarks===80&&getMockBlueprintMaximumMarks(p)===80)).toBe(true);
 });
 it("has the correct reading/writing mark split and original unseen sources",()=>{
  const [c1,c2]=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS;
  expect(c1.questions.slice(0,4).reduce((s,q)=>s+q.marks,0)).toBe(40);
  expect(c1.questions[4].marks).toBe(40);
  expect(c2.questions.slice(0,4).reduce((s,q)=>s+q.marks,0)).toBe(40);
  expect(c2.questions.slice(4).reduce((s,q)=>s+q.marks,0)).toBe(40);
  expect(c1.sourceMaterial?.length).toBe(1);
  expect(c2.sourceMaterial?.length).toBe(2);
 });
 it("allocates 20% of qualification marks to SPaG across the writing tasks",()=>{
  const spag=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.flatMap(p=>p.questions).reduce((s,q)=>s+(q.spagMarks??0),0);
  expect(spag).toBe(32);
 });
 it("has original source text and detailed indicative marking guidance",()=>{
  const qs=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.guidance.trim().length>45)).toBe(true);
  expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(p=>p.sourceMaterial?.every(s=>s.text.length>500))).toBe(true);
 });
});
