import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { WJEC_ALEVEL_ECONOMICS_2520_MOCKS, WJEC_ALEVEL_ECONOMICS_2520_RULES } from "./wjec-alevel-economics-2520-mocks";

describe("WJEC GCE Economics 2520/1520 full mocks",()=>{
 it("registers all four externally assessed units in the WJEC A-level catalogue",()=>{
  expect(WJEC_ALEVEL_ECONOMICS_2520_MOCKS).toHaveLength(4);
  expect(ALEVEL_FULL_MOCKS_BY_BOARD.WJEC.Economics).toEqual(WJEC_ALEVEL_ECONOMICS_2520_MOCKS);
  expect(WJEC_ALEVEL_ECONOMICS_2520_RULES.assessment.unit1.weighting).toBe(15);
  expect(WJEC_ALEVEL_ECONOMICS_2520_RULES.assessment.unit2.weighting).toBe(25);
  expect(WJEC_ALEVEL_ECONOMICS_2520_RULES.assessment.unit3.weighting).toBe(30);
  expect(WJEC_ALEVEL_ECONOMICS_2520_RULES.assessment.unit4.weighting).toBe(30);
  for(const paper of WJEC_ALEVEL_ECONOMICS_2520_MOCKS){
   expect(paper.board).toBe("WJEC");
   expect(paper.subject).toBe("Economics");
   expect(paper.qualification).toBe("A-level");
   expect(paper.specificationReferenceUrl).toContain("wjec.co.uk");
   expect(paper.tier).toBe("Not applicable");
  }
 });
 it("matches the published Unit 1 and Unit 2 timings, marks and question structures",()=>{
  const u1=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[0];
  expect(u1.specificationCode).toBe("2520U10-1");
  expect(u1.durationMinutes).toBe(75);
  expect(u1.maximumMarks).toBe(55);
  expect(u1.questions).toHaveLength(19);
  expect(u1.questions.slice(0,15).every(q=>q.type==="mcq" && q.marks===1 && q.options?.length===5 && q.correctAnswerIndex!==undefined)).toBe(true);
  expect(u1.questions.slice(15).map(q=>q.marks)).toEqual([4,12,10,14]);
  expect(getMockBlueprintMaximumMarks(u1)).toBe(55);
  const u2=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[1];
  expect(u2.specificationCode).toBe("2520U20-1");
  expect(u2.durationMinutes).toBe(120);
  expect(u2.maximumMarks).toBe(80);
  expect(u2.questions.map(q=>q.marks)).toEqual([2,10,8,8,12,4,4,10,10,12]);
  expect(getMockBlueprintMaximumMarks(u2)).toBe(80);
  expect(u2.sourceMaterial).toHaveLength(2);
 });
 it("matches Unit 3's two-section data-response paper",()=>{
  const u3=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[2];
  expect(u3.specificationCode).toBe("1520U30-1");
  expect(u3.durationMinutes).toBe(120);
  expect(u3.maximumMarks).toBe(80);
  expect(u3.questions.map(q=>q.marks)).toEqual([6,6,8,10,10,4,6,10,10,10]);
  expect(getMockBlueprintMaximumMarks(u3)).toBe(80);
  expect(u3.questions).toHaveLength(10);\n  expect(u3.questions.slice(0,5).reduce((sum,q)=>sum+q.marks,0)).toBe(40);\n  expect(u3.questions.slice(5).reduce((sum,q)=>sum+q.marks,0)).toBe(40);\n  expect(u3.sourceMaterial).toHaveLength(2);
  expect(u3.sourceMaterial?.[0].text).toContain("Case study 1");
  expect(u3.sourceMaterial?.[0].text).toContain("Case study 5");
  expect(u3.sourceMaterial?.[1].text).toContain("Singapore");\n  expect(u3.sourceMaterial?.[1].text).toContain("CPTPP");\n  expect(u3.questions[9].prompt).toContain("tariff diagram");
 });
 it("checks the numerical working embedded in the Unit 3 practice guidance",()=>{
  const u3=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[2];
  expect(u3.questions[3].guidance).toContain("£1,062,000");
  expect(u3.questions[3].guidance).toContain("£354,000");
  expect(u3.questions[3].guidance).toContain("£6,000 decrease");
  expect(u3.questions[5].guidance).toContain("$89,492");
 });
 it("models Unit 4 as one complete 30-mark question in each of three sections",()=>{
  const u4=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[3];
  expect(u4.specificationCode).toBe("1520U40-1");
  expect(u4.durationMinutes).toBe(150);
  expect(u4.maximumMarks).toBe(90);
  expect(u4.questions).toHaveLength(12);
  expect(u4.optionalQuestionGroups).toHaveLength(3);
  expect(u4.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([2,2,2]);
  expect(u4.optionalQuestionGroups?.every(g=>g.questionSets?.length===2 && g.questionSets.every(set=>set.length===2))).toBe(true);
  expect(getMockBlueprintMaximumMarks(u4)).toBe(90);
  expect(u4.sourceMaterial).toBeUndefined();
 });
 it("selects exactly one complete 30-mark question from each Unit 4 section",()=>{
  const u4=WJEC_ALEVEL_ECONOMICS_2520_MOCKS[3];
  for(const optionIndex of [0,1]){
   const selections=Object.fromEntries((u4.optionalQuestionGroups??[]).map(group=>[group.id,group.questionSets?.[optionIndex]??[]]));
   const selected=selectMockBlueprintQuestions(u4,selections);
   expect(selected).not.toBeNull();
   expect(selected).toHaveLength(6);
   expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
   for(const group of u4.optionalQuestionGroups??[]){
    expect(selected?.filter(q=>group.questionIds.includes(q.id))).toHaveLength(2);
   }
  }
 });
 it("keeps question identifiers unique and all question guidance populated",()=>{
  const questions=WJEC_ALEVEL_ECONOMICS_2520_MOCKS.flatMap(p=>p.questions);
  expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
  for(const question of questions){
   expect(question.prompt.trim().length).toBeGreaterThan(35);
   expect(question.guidance.trim().length).toBeGreaterThan(25);
   expect(question.marks).toBeGreaterThan(0);
  }
 });
});
