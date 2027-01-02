import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_BUSINESS_FULL_MOCKS } from "./aqa-alevel-business-7132-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA A-level Business 7132 full mock papers",()=>{
 it("matches the 2027 7132 specification's three 2-hour, 100-mark papers",()=>{
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["7132/1","7132/2","7132/3"]);
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([120,120,120]);
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([100,100,100]);
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.board==="AQA"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===100)).toBe(true);
  expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.sourceMaterial?.[0].text.includes("2027 examination series"))).toBe(true);
 });
 it("models Paper 1 with 15 MCQs, 35 short-answer marks and two separately selected 25-mark essays",()=>{
  const p=AQA_ALEVEL_BUSINESS_FULL_MOCKS[0];
  const mcqs=p.questions.filter(q=>q.type==="mcq");
  const short=p.questions.filter(q=>q.id.includes("-s"));
  expect(mcqs).toHaveLength(15);
  expect(mcqs.reduce((sum,q)=>sum+q.marks,0)).toBe(15);
  expect(short.reduce((sum,q)=>sum+q.marks,0)).toBe(35);
  expect(mcqs.find(q=>q.id.endsWith("mcq15"))?.correctAnswerIndex).toBe(0);
  const [sectionC,sectionD]=p.optionalQuestionGroups??[];
  expect(sectionC?.questionIds).toHaveLength(2);
  expect(sectionD?.questionIds).toHaveLength(2);
  expect(getMockBlueprintQuestionCount(p)).toBe(24);
  const selected=selectMockBlueprintQuestions(p,{
   [sectionC!.id]:["aqa-bus7132-p1-essay-c1"],
   [sectionD!.id]:["aqa-bus7132-p1-essay-d2"]
  });
  expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
 });
 it("models Paper 2 as three compulsory data-response questions totalling 100 marks",()=>{
  const p=AQA_ALEVEL_BUSINESS_FULL_MOCKS[1];
  expect(p.questions).toHaveLength(3);
  expect(p.questions.map(q=>q.marks)).toEqual([33,33,34]);
  expect(p.sourceMaterial?.filter(s=>s.title.startsWith("Data response")).length).toBe(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(3);
 });
 it("models Paper 3 as one compulsory case study followed by six synoptic questions",()=>{
  const p=AQA_ALEVEL_BUSINESS_FULL_MOCKS[2];
  expect(p.questions).toHaveLength(6);
  expect(p.questions.map(q=>q.marks)).toEqual([10,12,14,16,20,28]);
  expect(p.sourceMaterial?.some(s=>s.title.includes("Case study"))).toBe(true);
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
 });
 it("covers all ten AQA A-level Business content areas",()=>{
  for(const topic of ["What is business?","Managers, leadership and decision making","Decision making to improve marketing performance","Decision making to improve operational performance","Decision making to improve financial performance","Decision making to improve human resource performance","Analysing the strategic position of a business","Choosing strategic direction","Strategic methods: how to pursue strategies","Managing strategic change"]) {
   expect(AQA_ALEVEL_BUSINESS_FULL_MOCKS.every(p=>p.topics.includes(topic))).toBe(true);
  }
 });
 it("uses unique IDs and substantive indicative guidance",()=>{
  const all=AQA_ALEVEL_BUSINESS_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>35&&q.guidance.trim().length>20)).toBe(true);
 });
});
