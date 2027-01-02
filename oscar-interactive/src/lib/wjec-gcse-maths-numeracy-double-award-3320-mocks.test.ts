import { describe, expect, it } from "vitest";
import { WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS } from "./wjec-gcse-maths-numeracy-double-award-3320-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Mathematics and Numeracy Double Award 3320QD mocks", () => {
  it("provides all three units at Foundation and Higher tiers with correct exam conditions", () => {
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "3320QD · 3320U1","3320QD · 3320UA","3320QD · 3320U2","3320QD · 3320UB","3320QD · 3320U3","3320QD · 3320UC"
    ]);
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.map(paper=>paper.tier)).toEqual([
      "Foundation","Higher","Foundation","Higher","Foundation","Higher"
    ]);
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.map(paper=>paper.durationMinutes)).toEqual([90,105,90,105,105,120]);
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.map(paper=>paper.maximumMarks)).toEqual([65,80,65,80,75,90]);
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.map(paper=>paper.calculatorAllowed)).toEqual([true,true,false,false,true,true]);
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("contains complete structured papers with unique questions and worked guidance", () => {
    expect(WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===6)).toBe(true);
    const questions=WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>50)).toBe(true);
  });

  it("keeps the non-calculator unit distinct from the financial and calculator-allowed units", () => {
    const units=WJEC_GCSE_MATHEMATICS_NUMERACY_DOUBLE_AWARD_MOCKS;
    expect(units[0].calculatorAllowed).toBe(true);
    expect(units[2].calculatorAllowed).toBe(false);
    expect(units[4].calculatorAllowed).toBe(true);
    expect(units[0].topics).toContain("Financial mathematics and numeracy");
    expect(units[2].topics).toContain("Algebra");
    expect(units[4].topics).toContain("Statistics and probability");
  });
});
