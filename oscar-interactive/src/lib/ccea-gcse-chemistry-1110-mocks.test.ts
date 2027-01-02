import { describe, expect, it } from "vitest";
import { CCEA_GCSE_CHEMISTRY_MOCKS } from "./ccea-gcse-chemistry-1110-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Chemistry 1110 written-unit mock papers", () => {
  it("provides Foundation and Higher versions for Units 1, 2 and Unit 3 Booklet B", () => {
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "1110 · GCM11","1110 · GCM12","1110 · GCM21","1110 · GCM22","1110 · GCM32","1110 · GCM34"
    ]);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.tier)).toEqual([
      "Foundation","Higher","Foundation","Higher","Foundation","Higher"
    ]);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.durationMinutes)).toEqual([60,75,75,90,60,60]);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.maximumMarks)).toEqual([60,80,80,100,70,70]);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("has six compulsory structured questions per written unit with complete mark totals", () => {
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===6)).toBe(true);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.flatMap(paper=>paper.questions).every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.flatMap(paper=>paper.questions).every(question=>question.guidance.trim().length>45)).toBe(true);
  });

  it("includes original practical datasets and written practical-context assessment", () => {
    const practicals=CCEA_GCSE_CHEMISTRY_MOCKS.filter(paper=>paper.specificationCode.includes("GCM32")||paper.specificationCode.includes("GCM34"));
    expect(practicals).toHaveLength(2);
    expect(practicals.every(paper=>paper.sourceMaterial?.length===3)).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Titration")))).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Rate")))).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Electrolysis")))).toBe(true);
  });

  it("keeps supervised Booklet A laboratory tasks separate from the online written mocks", () => {
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.every(paper=>!paper.title.includes("Booklet A"))).toBe(true);
    expect(CCEA_GCSE_CHEMISTRY_MOCKS.every(paper=>paper.specificationCode!=="1110 · GCM31"&&paper.specificationCode!=="1110 · GCM33")).toBe(true);
  });
});
