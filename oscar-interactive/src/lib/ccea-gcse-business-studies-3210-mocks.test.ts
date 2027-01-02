import { describe, expect, it } from "vitest";
import { CCEA_GCSE_BUSINESS_STUDIES_MOCKS } from "./ccea-gcse-business-studies-3210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Business Studies 3210 written-unit mock papers",()=>{
 it("provides Unit 1 and Unit 2 as 90-minute, 90-mark external examinations",()=>{
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.map(p=>p.specificationCode)).toEqual(["3210 · GBU11","3210 · GBU21"]);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.map(p=>p.durationMinutes)).toEqual([90,90]);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.map(p=>p.maximumMarks)).toEqual([90,90]);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.every(p=>p.board==="CCEA"&&p.subject==="Business"&&p.tier==="Not applicable")).toBe(true);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("contains three compulsory 30-mark case-study questions in each unit",()=>{
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.every(p=>getMockBlueprintQuestionCount(p)===3)).toBe(true);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.every(p=>p.questions.map(q=>q.marks)).toEqual([30,30,30])).toBe(true);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.flatMap(p=>p.questions).every(q=>q.prompt.trim().length>100&&q.guidance.trim().length>120)).toBe(true);
 });
 it("covers Unit 1 creating a business, marketing and operations",()=>{
  const p=CCEA_GCSE_BUSINESS_STUDIES_MOCKS[0];
  expect(p.topics).toEqual(["Creating a Business","Marketing","Business Operations"]);
  expect(p.sourceMaterial).toHaveLength(3);
  expect(p.questions.map(q=>q.topic)).toEqual(["Creating a Business","Marketing","Business Operations"]);
 });
 it("covers Unit 2 human resources, business growth and finance calculations",()=>{
  const p=CCEA_GCSE_BUSINESS_STUDIES_MOCKS[1];
  expect(p.topics).toEqual(["Human Resources","Business Growth","Finance"]);
  expect(p.sourceMaterial).toHaveLength(3);
  expect(p.questions[2].guidance).toContain("£670");
  expect(p.questions[2].guidance).toContain("500 units");
 });
 it("keeps Unit 3 Planning a Business controlled assessment outside the timed mock catalogue",()=>{
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.every(p=>p.paperNumber===1||p.paperNumber===2)).toBe(true);
  expect(CCEA_GCSE_BUSINESS_STUDIES_MOCKS.some(p=>p.title.includes("Planning a Business"))).toBe(false);
 });
});
