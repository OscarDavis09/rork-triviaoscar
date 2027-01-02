import { describe, expect, it } from "vitest";
import { CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS } from "./ccea-gcse-english-language-interim-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("CCEA GCSE English Language 5030 interim specification mocks", () => {
  it("provides the two current written examination units with correct timings and tariffs", () => {
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "5030 · Interim · GEX11","5030 · Interim · GEX31"
    ]);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.durationMinutes===105)).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.maximumMarks===150)).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.tier==="Not applicable")).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===150)).toBe(true);
  });

  it("matches the five-task Unit 1 structure and 87-mark writing task", () => {
    const unit1=CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS[0];
    expect(unit1.paperNumber).toBe(1);
    expect(unit1.questions.map(question=>question.marks)).toEqual([87,10,18,17,18]);
    expect(getMockBlueprintQuestionCount(unit1)).toBe(5);
    expect(unit1.sourceMaterial).toHaveLength(3);
  });

  it("offers one of two writing choices in Unit 3 and keeps the 62-mark reading section compulsory", () => {
    const unit3=CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS[1];
    const group=unit3.optionalQuestionGroups?.[0];
    expect(unit3.paperNumber).toBe(3);
    expect(group?.requiredCount).toBe(1);
    expect(group?.questionIds).toHaveLength(2);
    expect(unit3.questions.map(question=>question.marks)).toEqual([88,88,20,21,21]);
    expect(getMockBlueprintQuestionCount(unit3)).toBe(4);
    const selected=selectMockBlueprintQuestions(unit3,{[group!.id]:["ccea-el-u3-writing-creative"]});
    expect(selected?.map(question=>question.id)).toEqual(["ccea-el-u3-writing-creative","ccea-el-u3-q2","ccea-el-u3-q3","ccea-el-u3-q4"]);
    expect(selectMockBlueprintQuestions(unit3,{[group!.id]:[]})).toBeNull();
  });

  it("keeps the current Unit 2 Speaking and Listening controlled assessment out of the timed mock catalogue", () => {
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.paperNumber!==2)).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.specificationCode.includes("GEX"))).toBe(true);
  });

  it("uses original source material and globally unique question identifiers", () => {
    const questions=CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(CCEA_GCSE_ENGLISH_LANGUAGE_INTERIM_MOCKS.every(paper=>paper.sourceMaterial?.every(source=>source.text.trim().length>100))).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>80)).toBe(true);
  });
});
