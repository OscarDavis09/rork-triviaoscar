import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS } from "./eduqas-alevel-business-a510-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas A-level Business A510QS full mock components",()=>{
 it("matches the three published 2-hour-15-minute, 80-mark components",()=>{
  expect(EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["A510QS/C1","A510QS/C2","A510QS/C3"]);
  expect(EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.durationMinutes===135&&p.maximumMarks===80)).toBe(true);
  expect(EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.board==="Eduqas"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===80)).toBe(true);
 });
 it("models Component 1 short-answer, quantitative and case-based data-response sections",()=>{
  const p=EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS[0];
  expect(getMockBlueprintQuestionCount(p)).toBe(10);
  expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(p.questions.find(q=>q.id==="eduqas-bus-c1-q3")?.guidance).toContain("£7,750");
  expect(p.sourceMaterial?.[0].text).toContain("fictional");
 });
 it("models Component 2 with forecasting, ratios and investment appraisal",()=>{
  const p=EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS[1];
  expect(getMockBlueprintQuestionCount(p)).toBe(7);
  expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(p.questions.filter(q=>q.type==="calculation")).toHaveLength(4);
  expect(p.questions.find(q=>q.id==="eduqas-bus-c2-q4")?.guidance).toContain("NPV=£19.37k");
  expect(p.sourceMaterial?.[0].text).toContain("fictional");
 });
 it("models Component 3 as a compulsory 50-mark case study and one selected 30-mark essay",()=>{
  const p=EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS[2],group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
  expect(getMockBlueprintMaximumMarks(p)).toBe(80);
  const selected=selectMockBlueprintQuestions(p,{[group!.id]:["eduqas-bus-c3-essay-globalisation"]});
  expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(selected?.map(q=>q.id)).toContain("eduqas-bus-c3-essay-globalisation");
  expect(selectMockBlueprintQuestions(p,{})).toBeNull();
 });
 it("uses unique question IDs and detailed indicative marking guidance",()=>{
  const all=EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>30&&q.guidance.trim().length>60)).toBe(true);
 });
});
