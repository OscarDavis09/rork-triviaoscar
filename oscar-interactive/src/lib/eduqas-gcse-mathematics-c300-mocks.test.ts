import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_MATHEMATICS_MOCKS } from "./eduqas-gcse-mathematics-c300-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE Mathematics C300 full mock papers", () => {
  it("provides both components at both tiers with the correct exam conditions", () => {
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "C300 · Component 1 · Foundation","C300 · Component 1 · Higher",
      "C300 · Component 2 · Foundation","C300 · Component 2 · Higher"
    ]);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.map(paper=>paper.durationMinutes)).toEqual([135,135,135,135]);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.map(paper=>paper.maximumMarks)).toEqual([120,120,120,120]);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.map(paper=>paper.calculatorAllowed)).toEqual([false,false,true,true]);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.map(paper=>paper.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===120)).toBe(true);
  });

  it("contains eight structured multi-part questions per full 120-mark paper", () => {
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===8)).toBe(true);
    expect(EDUQAS_GCSE_MATHEMATICS_MOCKS.every(paper=>paper.questions.every(question=>question.marks===15))).toBe(true);
    const questions=EDUQAS_GCSE_MATHEMATICS_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>50)).toBe(true);
  });

  it("keeps non-calculator and calculator component content distinct", () => {
    const nonCalculator=EDUQAS_GCSE_MATHEMATICS_MOCKS.filter(paper=>paper.paperNumber===1);
    const calculator=EDUQAS_GCSE_MATHEMATICS_MOCKS.filter(paper=>paper.paperNumber===2);
    expect(nonCalculator.every(paper=>paper.calculatorAllowed===false)).toBe(true);
    expect(calculator.every(paper=>paper.calculatorAllowed===true)).toBe(true);
    expect(nonCalculator.every(paper=>paper.topics.includes("Algebra"))).toBe(true);
    expect(calculator.every(paper=>paper.topics.includes("Statistics"))).toBe(true);
  });
});
