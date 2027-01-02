import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS } from "./eduqas-alevel-physics-a420qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas A-level Physics A420QS full mock components",()=>{
 it("matches the three published component durations and tariffs",()=>{
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.map(p=>p.specificationCode)).toEqual(["A420QS","A420QS","A420QS"]);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([135,120,135]);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([100,100,120]);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.every(p=>p.qualification==="A-level"&&p.board==="Eduqas"&&p.subject==="Physics")).toBe(true);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models Component 1 as 80 marks of Newtonian Physics and a compulsory 20-mark comprehension",()=>{
  const p=EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS[0];
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
  expect(p.questions.find(q=>q.id==="eduqas-phy-c1-comprehension")?.marks).toBe(20);
  expect(p.sourceMaterial?.[0].text).toContain("traction motors as generators");
  expect(getMockBlueprintQuestionCount(p)).toBe(8);
 });
 it("covers Electricity and the Universe in the compulsory Component 2 paper",()=>{
  const p=EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS[1];
  expect(p.questions).toHaveLength(6);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
  for(const topic of ["Conduction of electricity","D.C. circuits","Capacitance","Solids under stress","Electrostatic and gravitational fields","Using radiation to investigate stars","Orbits and the wider Universe"]){
   expect(p.topics).toContain(topic);
  }
 });
 it("requires exactly one of the four official Component 3 options",()=>{
  const p=EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS[2];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(4);
  expect(p.questions.filter(q=>group!.questionIds.includes(q.id))).toHaveLength(4);
  expect(getMockBlueprintQuestionCount(p)).toBe(6);
  const selected=selectMockBlueprintQuestions(p,{[group!.id]:["eduqas-phy-c3-option-med"]});
  expect(selected).not.toBeNull();
  expect(selected).toHaveLength(6);
  expect(selected?.some(q=>q.id==="eduqas-phy-c3-option-med")).toBe(true);
  expect(selected?.some(q=>q.id==="eduqas-phy-c3-option-ac")).toBe(false);
  expect(selectMockBlueprintQuestions(p,{})).toBeNull();
 });
 it("has unique IDs, detailed original questions and full guidance",()=>{
  const all=EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>60)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>80)).toBe(true);
  expect(EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS.every(p=>p.sourceMaterial?.length)).toBe(true);
 });
});
