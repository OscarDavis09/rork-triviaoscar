import { describe, expect, it } from "vitest";
import { CCEA_GCSE_PHYSICS_MOCKS } from "./ccea-gcse-physics-1210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Physics 1210 written-unit mock papers", () => {
  it("provides Foundation and Higher versions of Units 1, 2 and Unit 3 Booklet B", () => {
    expect(CCEA_GCSE_PHYSICS_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "1210 · GPY11","1210 · GPY12","1210 · GPY21","1210 · GPY22","1210 · GPY32","1210 · GPY34"
    ]);
    expect(CCEA_GCSE_PHYSICS_MOCKS.map(paper=>paper.tier)).toEqual([
      "Foundation","Higher","Foundation","Higher","Foundation","Higher"
    ]);
    expect(CCEA_GCSE_PHYSICS_MOCKS.map(paper=>paper.durationMinutes)).toEqual([75,90,75,90,60,75]);
    expect(CCEA_GCSE_PHYSICS_MOCKS.map(paper=>paper.maximumMarks)).toEqual([80,100,80,100,70,70]);
    expect(CCEA_GCSE_PHYSICS_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("contains six compulsory structured questions per paper with complete mark totals", () => {
    expect(CCEA_GCSE_PHYSICS_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===6)).toBe(true);
    expect(CCEA_GCSE_PHYSICS_MOCKS.flatMap(paper=>paper.questions).every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(CCEA_GCSE_PHYSICS_MOCKS.flatMap(paper=>paper.questions).every(question=>question.guidance.trim().length>45)).toBe(true);
  });

  it("includes original practical datasets and written practical-context questions", () => {
    const practicals=CCEA_GCSE_PHYSICS_MOCKS.filter(paper=>paper.specificationCode.includes("GPY32")||paper.specificationCode.includes("GPY34"));
    expect(practicals).toHaveLength(2);
    expect(practicals.every(paper=>paper.sourceMaterial?.length===3)).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Spring")))).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Ramp")))).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Resistance")))).toBe(true);
  });

  it("keeps supervised Booklet A laboratory tasks separate from online written mocks", () => {
    expect(CCEA_GCSE_PHYSICS_MOCKS.every(paper=>!paper.title.includes("Booklet A"))).toBe(true);
    expect(CCEA_GCSE_PHYSICS_MOCKS.every(paper=>paper.specificationCode!=="1210 · GPY31"&&paper.specificationCode!=="1210 · GPY33")).toBe(true);
  });
});
