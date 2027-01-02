import { describe, expect, it } from "vitest";
import { OCR_GCSE_CHEMISTRY_A_MOCKS } from "./ocr-gcse-chemistry-a-j248-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("OCR Gateway GCSE Chemistry A J248 full mock papers", () => {
 it("contains the correct Foundation and Higher papers",()=>{
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS.map(p=>p.specificationCode)).toEqual(["J248/01","J248/03","J248/02","J248/04"]);
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90&&getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("matches OCR's 15-mark multiple-choice and 75-mark structured sections",()=>{
  for(const p of OCR_GCSE_CHEMISTRY_A_MOCKS){
   expect(p.questions.filter(q=>q.type==="mcq").reduce((s,q)=>s+q.marks,0)).toBe(15);
   expect(p.questions.filter(q=>q.type!=="mcq").reduce((s,q)=>s+q.marks,0)).toBe(75);
   expect(getMockBlueprintQuestionCount(p)).toBe(p.questions.length);
   expect(p.questions.some(q=>q.marks===6&&q.guidance.includes("Level 3"))).toBe(true);
  }
 });
 it("separates C1-C3 from C4-C6 and marks synoptic papers",()=>{
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS[0].topics).toContain("C1 Particles");
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS[1].topics).toContain("C3 Chemical reactions");
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS[2].topics).toContain("Synoptic C1–C3");
  expect(OCR_GCSE_CHEMISTRY_A_MOCKS[3].topics).toContain("C6 Global challenges");
 });
 it("has unique question IDs, valid MCQ keys and detailed guidance",()=>{
  const qs=OCR_GCSE_CHEMISTRY_A_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>40)).toBe(true);
  expect(qs.filter(q=>q.type==="mcq").every(q=>q.options?.length===4&&q.correctAnswerIndex!==undefined)).toBe(true);
 });
});
