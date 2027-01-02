import { describe, expect, it } from "vitest";
import { WJEC_GCSE_BUSINESS_3160_MOCKS } from "./wjec-gcse-business-3160-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Business 3160 written examination mocks",()=>{
 it("matches the new Made-for-Wales specification's two written papers",()=>{
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.map(p=>p.specificationCode)).toEqual(["3160U10-1","3160U30-1"]);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.map(p=>p.durationMinutes)).toEqual([75,75]);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.map(p=>p.maximumMarks)).toEqual([60,60]);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.every(p=>p.board==="WJEC"&&p.subject==="Business"&&p.tier==="Not applicable")).toBe(true);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===60)).toBe(true);
 });
 it("contains 12 compulsory questions with the 60-mark tariff for each paper",()=>{
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.every(p=>getMockBlueprintQuestionCount(p)===12)).toBe(true);
  for(const p of WJEC_GCSE_BUSINESS_3160_MOCKS) expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.flatMap(p=>p.questions).every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>50)).toBe(true);
 });
 it("covers Unit 1 business fundamentals and enterprise concepts with applied material",()=>{
  const p=WJEC_GCSE_BUSINESS_3160_MOCKS[0];
  expect(p.topics).toContain("Business fundamentals");
  expect(p.topics).toContain("Enterprise and sustainability");
  expect(p.sourceMaterial).toHaveLength(2);
  expect(p.questions.some(q=>q.title.includes("Break-even"))).toBe(true);
 });
 it("covers Unit 3 growth, external influences, finance, HR and production",()=>{
  const p=WJEC_GCSE_BUSINESS_3160_MOCKS[1];
  for(const topic of ["Business growth","External factors","Financial strategies for success","Human resources strategies for success","Methods of production"]) expect(p.topics).toContain(topic);
  expect(p.sourceMaterial).toHaveLength(3);
  expect(p.questions.some(q=>q.guidance.includes("40%"))).toBe(true);
  expect(p.questions.some(q=>q.guidance.includes("2:1"))).toBe(true);
 });
 it("keeps Units 2 and 4 non-examination assessments separate from timed written mocks",()=>{
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.every(p=>p.paperNumber===1||p.paperNumber===3)).toBe(true);
  expect(WJEC_GCSE_BUSINESS_3160_MOCKS.every(p=>!p.title.includes("Key Business Considerations")&&!p.title.includes("Business Creation"))).toBe(true);
 });
});
