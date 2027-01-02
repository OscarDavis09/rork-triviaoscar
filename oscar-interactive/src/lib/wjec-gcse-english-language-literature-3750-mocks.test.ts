import { describe, expect, it } from "vitest";
import { WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS } from "./wjec-gcse-english-language-literature-3750-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("WJEC GCSE English Language and Literature 3750 written units",()=>{
 it("contains the common unit, all Single/Double Award Motivations text routes and Unit 6",()=>{
  expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.map(p=>p.specificationCode)).toEqual([
   "3750U1","3750UA","3750UB","3750UC","3750UD","3750UE","3750UF","3750UG","3750UH","3750UJ","3750UK","3750UL","3750U6"
  ]);
  expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.filter(p=>p.paperNumber===1)).toHaveLength(1);
  expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.filter(p=>p.paperNumber===4)).toHaveLength(11);
  expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.filter(p=>p.paperNumber===6)).toHaveLength(1);
 });
 it("matches official written-unit timings and mark totals",()=>{
  for(const p of WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS){
   expect(p.durationMinutes).toBe(90);
   expect(p.maximumMarks).toBe(p.paperNumber===6?80:60);
   expect(getMockBlueprintMaximumMarks(p)).toBe(p.maximumMarks);
   expect(p.tier).toBe("Not applicable");
  }
 });
 it("keeps the non-examination assessment units out of the timed mock catalogue",()=>{
  expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.some(p=>["3750U2","3750U3","3750U5"].includes(p.specificationCode))).toBe(false);
 });
 it("includes original unseen poem and non-fiction sources",()=>{
  const unit1=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.find(p=>p.specificationCode==="3750U1")!;
  const unit6=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.find(p=>p.specificationCode==="3750U6")!;
  expect(unit1.sourceMaterial?.[0].text.length).toBeGreaterThan(100);
  expect(unit6.sourceMaterial?.length).toBe(2);
  expect(unit6.sourceMaterial?.every(s=>s.text.length>500)).toBe(true);
 });
 it("has unique question IDs and substantive indicative guidance",()=>{
  const qs=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>45)).toBe(true);
 });
});
