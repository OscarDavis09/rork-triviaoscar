import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_BUSINESS_FULL_MOCKS } from "./ocr-alevel-business-h431-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("OCR A-level Business H431 full mock papers",()=>{
 it("matches the final H431 assessment series with three 2-hour, 80-mark papers",()=>{
  expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["H431/01","H431/02","H431/03"]);
  expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.durationMinutes===120&&p.maximumMarks===80)).toBe(true);
  expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.board==="OCR"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===80)).toBe(true);
  expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.sourceMaterial?.[0].text.includes("final assessment opportunity in summer 2027"))).toBe(true);
 });
 it("models Paper 1 with 15 MCQs and 65 marks of local-business resource-booklet response",()=>{
  const p=OCR_ALEVEL_BUSINESS_FULL_MOCKS[0];
  expect(p.questions.filter(q=>q.type==="mcq")).toHaveLength(15);
  expect(p.questions.filter(q=>q.type==="mcq").reduce((n,q)=>n+q.marks,0)).toBe(15);
  expect(p.questions.filter(q=>q.type!=="mcq").reduce((n,q)=>n+q.marks,0)).toBe(65);
  expect(p.questions.reduce((n,q)=>n+q.marks,0)).toBe(80);
  expect(getMockBlueprintQuestionCount(p)).toBe(21);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Local business case study"))).toBe(true);
 });
 it("models Paper 2 with 20 marks of short answers and 60 marks of extended resource-booklet response",()=>{
  const p=OCR_ALEVEL_BUSINESS_FULL_MOCKS[1];
  expect(p.questions.slice(0,4).reduce((n,q)=>n+q.marks,0)).toBe(20);
  expect(p.questions.slice(4).reduce((n,q)=>n+q.marks,0)).toBe(60);
  expect(p.questions.map(q=>q.marks)).toEqual([5,5,5,5,15,20,25]);
  expect(p.sourceMaterial?.some(s=>s.title.includes("UK business case study"))).toBe(true);
 });
 it("models Paper 3 as an 80-mark global business resource-booklet paper",()=>{
  const p=OCR_ALEVEL_BUSINESS_FULL_MOCKS[2];
  expect(p.questions.map(q=>q.marks)).toEqual([5,10,10,15,20,20]);
  expect(p.questions.reduce((n,q)=>n+q.marks,0)).toBe(80);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Global business case study"))).toBe(true);
  expect(p.questions.some(q=>q.type==="calculation")).toBe(true);
 });
 it("covers all seven OCR H431 areas of study",()=>{
  for(const topic of ["Business objectives and strategic decisions","External influences facing businesses","Marketing and marketing strategies","Operational strategy","Human resources","Accounting and financial considerations","The global environment of business"]) {
   expect(OCR_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.topics.includes(topic))).toBe(true);
  }
 });
 it("has unique IDs and substantive indicative guidance",()=>{
  const all=OCR_ALEVEL_BUSINESS_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>15)).toBe(true);
 });
});
