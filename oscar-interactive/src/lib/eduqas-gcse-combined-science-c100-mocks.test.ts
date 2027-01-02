import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS } from "./eduqas-gcse-combined-science-c100-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE Combined Science C100 component mocks",()=>{
 it("provides four 105-minute, 90-mark components at Foundation and Higher tier",()=>{
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS).toHaveLength(8);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.map(p=>p.paperNumber)).toEqual([1,1,2,2,3,3,4,4]);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Higher","Foundation","Higher","Foundation","Higher","Foundation","Higher"]);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90)).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>p.specificationCode.startsWith("C100 · C"))).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===90)).toBe(true);
 });
 it("contains nine compulsory questions with full mark tariffs for each component",()=>{
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>getMockBlueprintQuestionCount(p)===9)).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>p.questions.reduce((n,q)=>n+q.marks,0)===90)).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.flatMap(p=>p.questions).every(q=>q.prompt.trim().length>25&&q.guidance.trim().length>35)).toBe(true);
 });
 it("covers the distinct biology, chemistry, physics and cross-disciplinary applications components",()=>{
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.filter(p=>p.paperNumber===1).every(p=>p.topics.includes("Cell biology"))).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.filter(p=>p.paperNumber===2).every(p=>p.topics.includes("Atomic structure and the Periodic Table"))).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.filter(p=>p.paperNumber===3).every(p=>p.topics.includes("Forces and motion"))).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.filter(p=>p.paperNumber===4).every(p=>p.topics.includes("Scientific investigation"))).toBe(true);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.filter(p=>p.paperNumber===4).every(p=>p.sourceMaterial?.length===1)).toBe(true);
 });
 it("uses globally unique IDs and calculator-appropriate original assessment content",()=>{
  const questions=EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.flatMap(p=>p.questions);
  expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
  expect(EDUQAS_GCSE_COMBINED_SCIENCE_MOCKS.every(p=>p.calculatorAllowed===true)).toBe(true);
 });
});
