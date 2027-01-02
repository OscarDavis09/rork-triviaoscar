import { describe, expect, it } from "vitest";
import { OCR_GCSE_PHYSICS_B_MOCKS } from "./ocr-gcse-physics-b-j259-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR Twenty First Century GCSE Physics B J259 mocks",()=>{
 it("contains the four Breadth and Depth routes at both tiers",()=>{
  expect(OCR_GCSE_PHYSICS_B_MOCKS.map(p=>p.specificationCode)).toEqual(["J259/01","J259/02","J259/03","J259/04"]);
  expect(OCR_GCSE_PHYSICS_B_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Foundation","Higher","Higher"]);
  expect(OCR_GCSE_PHYSICS_B_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90&&getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("covers all eight Physics B chapters on every paper",()=>{
  const chapters=["P1 Radiation and waves","P2 Sustainable energy","P3 Electric circuits","P4 Explaining motion","P5 Radioactive materials","P6 Matter – models and explanations","P7 Ideas about Science","P8 Practical Skills"];
  for(const p of OCR_GCSE_PHYSICS_B_MOCKS)for(const chapter of chapters)expect(p.topics).toContain(chapter);
 });
 it("keeps Breadth without level-of-response essays and includes two six-mark LOR questions on Depth",()=>{
  for(const p of [OCR_GCSE_PHYSICS_B_MOCKS[0],OCR_GCSE_PHYSICS_B_MOCKS[2]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3"))).toHaveLength(0);
  for(const p of [OCR_GCSE_PHYSICS_B_MOCKS[1],OCR_GCSE_PHYSICS_B_MOCKS[3]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3")).length).toBeGreaterThanOrEqual(2);
 });
 it("has unique question identifiers and substantial guidance",()=>{
  const qs=OCR_GCSE_PHYSICS_B_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>40)).toBe(true);
 });
});
