import { describe, expect, it } from "vitest";
import { CCEA_GCSE_BIOLOGY_MOCKS } from "./ccea-gcse-biology-1010-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Biology 1010 written-unit mock papers", () => {
  it("provides Foundation and Higher papers for Units 1, 2 and Unit 3 Booklet B", () => {
    expect(CCEA_GCSE_BIOLOGY_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "1010 · GBL11","1010 · GBL12","1010 · GBL21","1010 · GBL22","1010 · GBL32","1010 · GBL34"
    ]);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.map(paper=>paper.tier)).toEqual([
      "Foundation","Higher","Foundation","Higher","Foundation","Higher"
    ]);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.map(paper=>paper.durationMinutes)).toEqual([75,75,90,90,60,60]);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.map(paper=>paper.maximumMarks)).toEqual([75,75,90,90,70,70]);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("contains compulsory structured questions with matching mark totals", () => {
    expect(CCEA_GCSE_BIOLOGY_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===6)).toBe(true);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.flatMap(paper=>paper.questions).every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.flatMap(paper=>paper.questions).every(question=>question.guidance.trim().length>45)).toBe(true);
  });

  it("covers the prescribed practical skills in Booklet B with original datasets", () => {
    const practicals=CCEA_GCSE_BIOLOGY_MOCKS.filter(paper=>paper.specificationCode.includes("GBL32")||paper.specificationCode.includes("GBL34"));
    expect(practicals).toHaveLength(2);
    expect(practicals.every(paper=>paper.sourceMaterial?.length===3)).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Osmosis")))).toBe(true);
    expect(practicals.every(paper=>paper.questions.some(question=>question.title.includes("Potometer")))).toBe(true);
  });

  it("keeps the supervised laboratory Booklet A separate from the online written mock catalogue", () => {
    expect(CCEA_GCSE_BIOLOGY_MOCKS.every(paper=>!paper.title.includes("Booklet A"))).toBe(true);
    expect(CCEA_GCSE_BIOLOGY_MOCKS.every(paper=>paper.specificationCode!=="1010 · GBL31"&&paper.specificationCode!=="1010 · GBL33")).toBe(true);
  });
});
