import { describe, expect, it } from "vitest";
import { OCR_GCSE_PHYSICS_A_MOCKS } from "./ocr-gcse-physics-a-j249-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("OCR Gateway GCSE Physics A J249 full mock papers",()=>{
 it("contains the four correct paper codes, tiers, durations and tariffs",()=>{
  expect(OCR_GCSE_PHYSICS_A_MOCKS.map(p=>p.specificationCode)).toEqual(["J249/01","J249/03","J249/02","J249/04"]);
  expect(OCR_GCSE_PHYSICS_A_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
  expect(OCR_GCSE_PHYSICS_A_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90&&getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("matches the 15-mark multiple-choice and 75-mark structured sections",()=>{
  for(const p of OCR_GCSE_PHYSICS_A_MOCKS){
   expect(p.questions.filter(q=>q.type==="mcq").reduce((s,q)=>s+q.marks,0)).toBe(15);
   expect(p.questions.filter(q=>q.type!=="mcq").reduce((s,q)=>s+q.marks,0)).toBe(75);
   expect(getMockBlueprintQuestionCount(p)).toBe(p.questions.length);
   expect(p.questions.some(q=>q.marks===6&&q.guidance.includes("Level 3"))).toBe(true);
  }
 });
 it("covers the correct topic groups and includes synoptic knowledge on Papers 2 and 4",()=>{
  expect(OCR_GCSE_PHYSICS_A_MOCKS[0].topics).toContain("P1 Matter");
  expect(OCR_GCSE_PHYSICS_A_MOCKS[1].topics).toContain("P4 Magnetism and magnetic fields");
  expect(OCR_GCSE_PHYSICS_A_MOCKS[2].topics).toContain("Synoptic P1–P4");
  expect(OCR_GCSE_PHYSICS_A_MOCKS[3].topics).toContain("P8 Global challenges");
 });
 it("has unique IDs, valid multiple-choice options and detailed guidance",()=>{
  const qs=OCR_GCSE_PHYSICS_A_MOCKS.flatMap(p=>p.questions);
  expect(new Set(qs.map(q=>q.id)).size).toBe(qs.length);
  expect(qs.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>40)).toBe(true);
  expect(qs.filter(q=>q.type==="mcq").every(q=>q.options?.length===4&&q.correctAnswerIndex!==undefined)).toBe(true);
 });
});
