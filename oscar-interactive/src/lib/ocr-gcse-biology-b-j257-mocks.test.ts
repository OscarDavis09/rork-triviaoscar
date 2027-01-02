import { describe, expect, it } from "vitest";
import { OCR_GCSE_BIOLOGY_B_MOCKS } from "./ocr-gcse-biology-b-j257-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("OCR Twenty First Century GCSE Biology B J257 mocks",()=>{
 it("contains Breadth and Depth papers at both tiers with correct assessment details",()=>{
  expect(OCR_GCSE_BIOLOGY_B_MOCKS.map(p=>p.specificationCode)).toEqual(["J257/01","J257/02","J257/03","J257/04"]);
  expect(OCR_GCSE_BIOLOGY_B_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Foundation","Higher","Higher"]);
  expect(OCR_GCSE_BIOLOGY_B_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90&&getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("covers all eight Biology B chapters across both papers",()=>{
  const chapters=["B1 You and your genes","B2 Keeping healthy","B3 Living together – food and ecosystems","B4 Using food and controlling growth","B5 The human body – staying alive","B6 Life on Earth – past, present and future","B7 Ideas about Science","B8 Practical Skills"];
  for(const p of OCR_GCSE_BIOLOGY_B_MOCKS)for(const chapter of chapters)expect(p.topics).toContain(chapter);
 });
 it("keeps Breadth free of level-of-response essays and gives Depth two six-mark LOR questions",()=>{
  for(const p of [OCR_GCSE_BIOLOGY_B_MOCKS[0],OCR_GCSE_BIOLOGY_B_MOCKS[2]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3"))).toHaveLength(0);
  for(const p of [OCR_GCSE_BIOLOGY_B_MOCKS[1],OCR_GCSE_BIOLOGY_B_MOCKS[3]])expect(p.questions.filter(q=>q.marks===6&&q.guidance.includes("Level 3")).length).toBeGreaterThanOrEqual(2);
 });
 it("has unique IDs and complete question guidance",()=>{
  const qs=OCR_GCSE_BIOLOGY_B_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(OCR_GCSE_BIOLOGY_B_MOCKS.every(p=>getMockBlueprintQuestionCount(p)===p.questions.length)).toBe(true);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>40)).toBe(true);
 });
});
