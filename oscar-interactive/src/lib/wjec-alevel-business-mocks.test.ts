import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_BUSINESS_MOCKS } from "./wjec-alevel-business-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("WJEC GCE A-level Business four-unit mock suite",()=>{
 it("matches the published unit durations and mark tariffs",()=>{
  expect(WJEC_ALEVEL_BUSINESS_MOCKS.map(p=>p.specificationCode)).toEqual([
   "601/5238/2 · Unit 1","601/5238/2 · Unit 2","601/5238/2 · Unit 3","601/5238/2 · Unit 4"
  ]);
  expect(WJEC_ALEVEL_BUSINESS_MOCKS.map(p=>p.durationMinutes)).toEqual([75,120,135,135]);
  expect(WJEC_ALEVEL_BUSINESS_MOCKS.map(p=>p.maximumMarks)).toEqual([60,80,80,80]);
  expect(WJEC_ALEVEL_BUSINESS_MOCKS.every(p=>p.board==="WJEC"&&p.subject==="Business"&&p.qualification==="A-level")).toBe(true);
  expect(WJEC_ALEVEL_BUSINESS_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models Unit 1 short-answer and structured start-up assessment",()=>{
  const p=WJEC_ALEVEL_BUSINESS_MOCKS[0];
  expect(getMockBlueprintQuestionCount(p)).toBe(8);
  expect(p.topics).toEqual(expect.arrayContaining(["Enterprise","Business plans","Markets and market research","Business structure","Business location","Business finance","Business revenue and costs"]));
  expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
  expect(p.sourceMaterial?.[0].text).toContain("fictional");
 });
 it("provides data-response contexts and quantitative work for Unit 2",()=>{
  const p=WJEC_ALEVEL_BUSINESS_MOCKS[1];
  expect(p.sourceMaterial).toHaveLength(2);
  expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(p.questions.filter(q=>q.type==="calculation")).toHaveLength(2);
  expect(p.questions.find(q=>q.id==="wjec-bus-u2-q3")?.prompt).toContain("operating profit margin");
  expect(p.questions.find(q=>q.id==="wjec-bus-u2-q3")?.guidance).toContain("8%");
  expect(getMockBlueprintQuestionCount(p)).toBe(7);
 });
 it("covers A2 strategic analysis and investment appraisal in Unit 3",()=>{
  const p=WJEC_ALEVEL_BUSINESS_MOCKS[2];
  expect(p.sourceMaterial?.[0].text).toContain("fictional");
  expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(p.questions.some(q=>q.title.includes("moving average"))).toBe(false);
  expect(p.questions.some(q=>q.title.includes("Decision-making"))).toBe(true);
  expect(p.questions.find(q=>q.id==="wjec-bus-u3-q6")?.guidance).toContain("ARR=£30k/£300k×100=10%");
  expect(p.questions.some(q=>q.title.includes("Strategic recommendation"))).toBe(true);
 });
 it("requires exactly one of three essays in Unit 4 while preserving an 80-mark paper",()=>{
  const p=WJEC_ALEVEL_BUSINESS_MOCKS[3],group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(3);
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
  expect(getMockBlueprintMaximumMarks(p)).toBe(80);
  const selected=selectMockBlueprintQuestions(p,{[group!.id]:["wjec-bus-u4-essay-global"]});
  expect(selected?.map(q=>q.id)).toContain("wjec-bus-u4-essay-global");
  expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(80);
  expect(selectMockBlueprintQuestions(p,{})).toBeNull();
 });
 it("uses unique identifiers and substantive indicative guidance throughout",()=>{
  const all=WJEC_ALEVEL_BUSINESS_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>30&&q.guidance.trim().length>60)).toBe(true);
 });
});
