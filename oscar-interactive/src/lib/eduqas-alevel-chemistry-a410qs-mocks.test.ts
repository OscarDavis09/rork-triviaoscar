import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS } from "./eduqas-alevel-chemistry-a410qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("Eduqas A-level Chemistry A410QS full mock components",()=>{
 it("matches the three official component durations and mark tariffs",()=>{
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3]);
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([150,150,75]);
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([120,120,60]);
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.every(p=>p.specificationCode==="A410QS"&&p.qualification==="A-level"&&p.board==="Eduqas"&&p.subject==="Chemistry")).toBe(true);
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("reproduces Component 1's 15-mark short-answer and 105-mark structured sections",()=>{
  const p=EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS[0];
  const short=p.questions.filter(q=>q.id.includes("-a"));
  expect(short).toHaveLength(5);
  expect(short.reduce((sum,q)=>sum+q.marks,0)).toBe(15);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(120);
  expect(getMockBlueprintQuestionCount(p)).toBe(11);
 });
 it("reproduces Component 2's organic chemistry and analysis content and mark structure",()=>{
  const p=EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS[1];
  expect(p.questions.filter(q=>q.id.includes("-a"))).toHaveLength(5);
  expect(p.questions.filter(q=>q.id.includes("-a")).reduce((sum,q)=>sum+q.marks,0)).toBe(15);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(120);
  for(const topic of ["Alkanes and alkenes","Carbonyl compounds","Organic synthesis","Infrared spectroscopy","NMR and mass spectrometry","Aromatic chemistry","Organic nitrogen compounds"]){
   expect(p.topics).toContain(topic);
  }
 });
 it("keeps Component 3 as a 60-mark practical-context written paper",()=>{
  const p=EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS[2];
  expect(p.durationMinutes).toBe(75);
  expect(p.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
  expect(p.sourceMaterial?.[0].text).toContain("Concordant titres");
  expect(p.topics).toContain("Practical techniques and laboratory safety");
 });
 it("contains unique, sufficiently detailed questions and indicative marking guidance",()=>{
  const all=EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>45)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>30)).toBe(true);
  expect(EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS.every(p=>p.sourceMaterial?.length)).toBe(true);
 });
});
