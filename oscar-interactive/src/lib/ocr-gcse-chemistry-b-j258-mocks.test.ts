import { describe, expect, it } from "vitest";
import { OCR_GCSE_CHEMISTRY_B_MOCKS } from "./ocr-gcse-chemistry-b-j258-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR Twenty First Century GCSE Chemistry B J258 mocks",()=>{
 it("contains the four Breadth and Depth routes at both tiers",()=>{
  expect(OCR_GCSE_CHEMISTRY_B_MOCKS.map(p=>p.specificationCode)).toEqual(["J258/01","J258/02","J258/03","J258/04"]);
  expect(OCR_GCSE_CHEMISTRY_B_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Foundation","Higher","Higher"]);
  expect(OCR_GCSE_CHEMISTRY_B_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90&&getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("covers all eight Chemistry B chapters on every paper",()=>{
  const chapters=["C1 Air and water","C2 Chemical patterns","C3 Chemicals of the natural environment","C4 Material choices","C5 Chemical analysis","C6 Making useful chemicals","C7 Ideas about Science","C8 Practical Skills"];
  for(const p of OCR_GCSE_CHEMISTRY_B_MOCKS)for(const chapter of chapters)expect(p.topics).toContain(chapter);
 });
 it("keeps Breadth without LOR essays and Depth with at least two six-mark LOR responses",()=>{
  for(const p of [OCR_GCSE_CHEMISTRY_B_MOCKS[0],OCR_GCSE_CHEMISTRY_B_MOCKS[2]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3"))).toHaveLength(0);
  for(const p of [OCR_GCSE_CHEMISTRY_B_MOCKS[1],OCR_GCSE_CHEMISTRY_B_MOCKS[3]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3")).length).toBeGreaterThanOrEqual(2);
 });
 it("has unique IDs and substantive guidance",()=>{
  const qs=OCR_GCSE_CHEMISTRY_B_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>40)).toBe(true);
 });
});
