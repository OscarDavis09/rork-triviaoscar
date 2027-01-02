import { describe, expect, it } from "vitest";
import { WJEC_GCSE_CHEMISTRY_MOCKS } from "./wjec-gcse-chemistry-3410-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Chemistry 3410 written examination mocks", () => {
  it("provides Unit 1 and Unit 2 at both tiers with correct exam conditions", () => {
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "3410QS · 3410U1","3410QS · 3410UA","3410QS · 3410U2","3410QS · 3410UB"
    ]);
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.map(paper=>paper.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>paper.durationMinutes===105)).toBe(true);
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>paper.maximumMarks===80)).toBe(true);
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>paper.calculatorAllowed===true)).toBe(true);
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===80)).toBe(true);
  });

  it("contains eight structured questions and complete indicative guidance in each paper", () => {
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===8)).toBe(true);
    const questions=WJEC_GCSE_CHEMISTRY_MOCKS.flatMap(paper=>paper.questions);
    expect(questions.every(question=>question.marks===10)).toBe(true);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>50)).toBe(true);
  });

  it("covers the current Unit 1 and Unit 2 content areas", () => {
    const unit1=WJEC_GCSE_CHEMISTRY_MOCKS.filter(paper=>paper.paperNumber===1);
    const unit2=WJEC_GCSE_CHEMISTRY_MOCKS.filter(paper=>paper.paperNumber===2);
    expect(unit1.every(paper=>paper.topics.includes("Acids and salts"))).toBe(true);
    expect(unit2.every(paper=>paper.topics.includes("Organic chemistry"))).toBe(true);
    expect(unit2.every(paper=>paper.topics.includes("Rates of reaction"))).toBe(true);
  });

  it("keeps the updated Unit 3 practical assessment separate from the written mock catalogue", () => {
    expect(WJEC_GCSE_CHEMISTRY_MOCKS.every(paper=>paper.paperNumber===1||paper.paperNumber===2)).toBe(true);
  });
});
