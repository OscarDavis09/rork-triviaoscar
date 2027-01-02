import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { CCEA_ALEVEL_HISTORY_4010_A21_MOCKS, CCEA_ALEVEL_HISTORY_4010_A22_MOCKS, CCEA_ALEVEL_HISTORY_4010_AS1_MOCKS, CCEA_ALEVEL_HISTORY_4010_AS2_MOCKS, CCEA_ALEVEL_HISTORY_4010_MOCKS, CCEA_ALEVEL_HISTORY_4010_RULES } from "./ccea-alevel-history-4010-mocks";

describe("CCEA GCE History 4010 full mock coverage",()=>{
 it("registers all 20 options across the four units",()=>{
  expect(CCEA_ALEVEL_HISTORY_4010_AS1_MOCKS).toHaveLength(5);
  expect(CCEA_ALEVEL_HISTORY_4010_AS2_MOCKS).toHaveLength(18);
  expect(CCEA_ALEVEL_HISTORY_4010_A21_MOCKS).toHaveLength(5);
  expect(CCEA_ALEVEL_HISTORY_4010_A22_MOCKS).toHaveLength(4);
  expect(CCEA_ALEVEL_HISTORY_4010_MOCKS).toHaveLength(32);
  expect(CCEA_ALEVEL_HISTORY_4010_RULES.restriction.allowed).toBe(false);
  expect(CCEA_ALEVEL_HISTORY_4010_RULES.restriction.as2Option).toBe(3);
  expect(CCEA_ALEVEL_HISTORY_4010_RULES.restriction.a21Option).toBe(2);
  for(const paper of CCEA_ALEVEL_HISTORY_4010_MOCKS){
   expect(paper.board).toBe("CCEA");
   expect(paper.qualification).toBe("A-level");
   expect(paper.subject).toBe("History");
   expect(paper.specificationCode.startsWith("4010/") || paper.specificationCode.startsWith("CCEA-HISTORY-AS2-")).toBe(true);
   expect(paper.tier).toBe("Not applicable");
  }
 });
 it("matches the published duration, weighting and mark tariff for every unit",()=>{
  for(const paper of CCEA_ALEVEL_HISTORY_4010_AS1_MOCKS){
   expect(paper.durationMinutes).toBe(90);
   expect(paper.maximumMarks).toBe(60);
   expect(paper.questions.map(q=>q.marks)).toEqual([10,10,20,30]);
   expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
   expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
   expect(paper.sourceMaterial).toHaveLength(3);
  }
  for(let option=1;option<=6;option++){
   const variants=CCEA_ALEVEL_HISTORY_4010_AS2_MOCKS.filter(paper=>paper.specificationCode.startsWith("CCEA-HISTORY-AS2-O"+option+"-"));
   expect(variants).toHaveLength(3);
   for(const paper of variants){
    expect(paper.durationMinutes).toBe(90);
    expect(paper.maximumMarks).toBe(60);
    expect(paper.questions.map(q=>q.marks)).toEqual([8,22,8,22]);
    expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
    expect(paper.optionalQuestionGroups).toBeUndefined();
   }
  }
  for(const paper of CCEA_ALEVEL_HISTORY_4010_A21_MOCKS){
   expect(paper.durationMinutes).toBe(75);
   expect(paper.maximumMarks).toBe(40);
   expect(paper.questions.map(q=>q.marks)).toEqual([40,40]);
   expect(getMockBlueprintMaximumMarks(paper)).toBe(40);
  }
  for(const paper of CCEA_ALEVEL_HISTORY_4010_A22_MOCKS){
   expect(paper.durationMinutes).toBe(150);
   expect(paper.maximumMarks).toBe(80);
   expect(paper.questions.map(q=>q.marks)).toEqual([15,20,25,20,20]);
   expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
   expect(paper.sourceMaterial).toHaveLength(4);
   expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
  }
 });
 it("provides original, option-specific source and interpretation extracts",()=>{
  for(const paper of [...CCEA_ALEVEL_HISTORY_4010_AS1_MOCKS,...CCEA_ALEVEL_HISTORY_4010_A22_MOCKS]){
   expect(paper.sourceMaterial?.length).toBeGreaterThanOrEqual(3);
   for(const source of paper.sourceMaterial??[]){
    expect(source.text).toContain("Original constructed");
    expect(source.text).toContain(paper.topics[0]);
    expect(source.text.split(/\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(75);
   }
  }
 });
});
