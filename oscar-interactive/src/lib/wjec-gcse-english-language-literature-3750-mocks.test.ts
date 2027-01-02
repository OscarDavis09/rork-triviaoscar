import { describe, expect, it } from "vitest";
import { WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS } from "./wjec-gcse-english-language-literature-3750-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("WJEC GCSE English Language and Literature 3750QD written-unit mocks", () => {
  it("provides the three written examination units with the correct duration and tariffs", () => {
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "3750QD · Unit 1","3750QD · Unit 4b","3750QD · Unit 6"
    ]);
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.map(paper=>paper.paperNumber)).toEqual([1,4,6]);
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.every(paper=>paper.durationMinutes===90)).toBe(true);
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.map(paper=>paper.maximumMarks)).toEqual([60,60,80]);
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.every(paper=>paper.tier==="Not applicable")).toBe(true);
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("supports one-of-two writing choices in each written unit", () => {
    for(const paper of WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS){
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.optionalQuestionGroups?.[0].questionIds).toHaveLength(2);
      expect(selectMockBlueprintQuestions(paper,{[paper.optionalQuestionGroups![0].id]:[]})).toBeNull();
    }
  });

  it("keeps all three written-unit structures and marks intact", () => {
    const [unit1,unit4b,unit6]=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS;
    expect(unit1.questions.filter(question=>question.topic!=="Creative writing"&&question.topic!=="Creative non-fiction").reduce((sum,q)=>sum+q.marks,0)).toBe(45);
    expect(unit4b.questions.filter(question=>question.topic!=="Creative writing").reduce((sum,q)=>sum+q.marks,0)).toBe(45);
    expect(unit6.questions.filter(question=>question.topic!=="Non-fiction writing").reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    expect(getMockBlueprintQuestionCount(unit1)).toBe(5);
    expect(getMockBlueprintQuestionCount(unit4b)).toBe(4);
    expect(getMockBlueprintQuestionCount(unit6)).toBe(5);
  });

  it("uses original practice stimuli and clearly distinguishes them from official anthology texts", () => {
    const [unit1,,unit6]=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS;
    expect(unit1.sourceMaterial?.[0].text).toContain("not a poem from the WJEC anthology");
    expect(unit6.sourceMaterial?.[0].text).toContain("not a text from the WJEC anthology");
    expect(unit1.sourceMaterial?.[1].text).toContain("original practice material");
    expect(unit6.sourceMaterial?.[1].text).toContain("original practice material");
  });

  it("keeps the non-exam assessment Units 2, 3 and 5 separate", () => {
    expect(WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.every(paper=>[1,4,6].includes(paper.paperNumber))).toBe(true);
  });

  it("has unique question IDs and detailed indicative guidance", () => {
    const questions=WJEC_GCSE_ENGLISH_LANGUAGE_LITERATURE_DOUBLE_AWARD_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>80)).toBe(true);
  });
});
