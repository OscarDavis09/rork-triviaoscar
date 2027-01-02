import { describe, expect, it } from "vitest";
import { WJEC_GCSE_PHYSICS_MOCKS } from "./wjec-gcse-physics-3420-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Physics 3420 written examination mocks", () => {
  it("provides Unit 1 and Unit 2 at both tiers with correct paper conditions", () => {
    expect(WJEC_GCSE_PHYSICS_MOCKS.map(paper=>paper.specificationCode)).toEqual([
      "3420QS · 3420U1","3420QS · 3420UA","3420QS · 3420U2","3420QS · 3420UB"
    ]);
    expect(WJEC_GCSE_PHYSICS_MOCKS.map(paper=>paper.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>paper.durationMinutes===105)).toBe(true);
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>paper.maximumMarks===80)).toBe(true);
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>paper.calculatorAllowed===true)).toBe(true);
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===80)).toBe(true);
  });

  it("contains eight structured questions with ten marks each and unique identifiers", () => {
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>getMockBlueprintQuestionCount(paper)===8)).toBe(true);
    const questions=WJEC_GCSE_PHYSICS_MOCKS.flatMap(paper=>paper.questions);
    expect(questions.every(question=>question.marks===10)).toBe(true);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>50)).toBe(true);
  });

  it("covers electricity and energy in Unit 1 and forces, waves and space in Unit 2", () => {
    const unit1=WJEC_GCSE_PHYSICS_MOCKS.filter(paper=>paper.paperNumber===1);
    const unit2=WJEC_GCSE_PHYSICS_MOCKS.filter(paper=>paper.paperNumber===2);
    expect(unit1.every(paper=>paper.topics.includes("Electricity and circuits"))).toBe(true);
    expect(unit2.every(paper=>paper.topics.includes("Motion"))).toBe(true);
    expect(unit2.every(paper=>paper.topics.includes("Space physics"))).toBe(true);
  });

  it("keeps the updated Unit 3 Practical Assessment separate from the written mock catalogue", () => {
    expect(WJEC_GCSE_PHYSICS_MOCKS.every(paper=>paper.paperNumber===1||paper.paperNumber===2)).toBe(true);
  });
});
