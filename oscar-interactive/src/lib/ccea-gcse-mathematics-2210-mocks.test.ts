import { describe, expect, it } from "vitest";
import { CCEA_GCSE_MATHEMATICS_MOCKS } from "./ccea-gcse-mathematics-2210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Mathematics 2210 full mock catalogue", () => {
  it("contains all four assessment units and all eight completion-test papers", () => {
    expect(CCEA_GCSE_MATHEMATICS_MOCKS).toHaveLength(12);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.slice(0,4).map(paper => paper.specificationCode)).toEqual([
      "2210 · M1 / GMC11","2210 · M2 / GMC21","2210 · M3 / GMC31","2210 · M4 / GMC41"
    ]);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.slice(0,4).map(paper => paper.durationMinutes)).toEqual([105,105,120,120]);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.slice(4).map(paper => paper.specificationCode)).toEqual([
      "2210 · M5 Paper 1 / GMC51/GMC52","2210 · M5 Paper 2 / GMC51/GMC52",
      "2210 · M6 Paper 1 / GMC61/GMC62","2210 · M6 Paper 2 / GMC61/GMC62",
      "2210 · M7 Paper 1 / GMC71/GMC72","2210 · M7 Paper 2 / GMC71/GMC72",
      "2210 · M8 Paper 1 / GMC81/GMC82","2210 · M8 Paper 2 / GMC81/GMC82"
    ]);
  });

  it("matches the Foundation/Higher tiers, durations and calculator rules", () => {
    const [m1,m2,m3,m4,m5a,m5b,m6a,m6b,m7a,m7b,m8a,m8b]=CCEA_GCSE_MATHEMATICS_MOCKS;
    expect([m1.tier,m2.tier,m3.tier,m4.tier]).toEqual(["Foundation","Foundation","Higher","Higher"]);
    expect([m1.calculatorAllowed,m2.calculatorAllowed,m3.calculatorAllowed,m4.calculatorAllowed]).toEqual([true,true,true,true]);
    expect([m5a.tier,m5b.tier,m6a.tier,m6b.tier]).toEqual(["Foundation","Foundation","Foundation","Foundation"]);
    expect([m7a.tier,m7b.tier,m8a.tier,m8b.tier]).toEqual(["Higher","Higher","Higher","Higher"]);
    expect([m5a.durationMinutes,m5b.durationMinutes,m6a.durationMinutes,m6b.durationMinutes]).toEqual([60,60,60,60]);
    expect([m7a.durationMinutes,m7b.durationMinutes,m8a.durationMinutes,m8b.durationMinutes]).toEqual([75,75,75,75]);
    expect([m5a.calculatorAllowed,m5b.calculatorAllowed,m6a.calculatorAllowed,m6b.calculatorAllowed]).toEqual([false,true,false,true]);
    expect([m7a.calculatorAllowed,m7b.calculatorAllowed,m8a.calculatorAllowed,m8b.calculatorAllowed]).toEqual([false,true,false,true]);
  });

  it("has internally consistent marks, substantial questions and unique IDs", () => {
    const questions=CCEA_GCSE_MATHEMATICS_MOCKS.flatMap(paper=>paper.questions);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.slice(0,4).every(paper=>getMockBlueprintQuestionCount(paper)===8)).toBe(true);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.slice(4).every(paper=>getMockBlueprintQuestionCount(paper)===6)).toBe(true);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>10)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>30)).toBe(true);
  });

  it("includes worked reasoning for proof, vectors, trigonometry and iterative methods", () => {
    const m3=CCEA_GCSE_MATHEMATICS_MOCKS.find(paper=>paper.specificationCode.includes("M3"))!;
    expect(m3.questions.find(question=>question.title.includes("Probability and algebraic proof"))?.guidance).toContain("3(n+1)");
    const m4=CCEA_GCSE_MATHEMATICS_MOCKS.find(paper=>paper.specificationCode.includes("M4"))!;
    expect(m4.questions.find(question=>question.title.includes("Functions and iteration"))?.guidance).toContain("x1=4.000");
    const m8=CCEA_GCSE_MATHEMATICS_MOCKS.find(paper=>paper.specificationCode.includes("M8")&&paper.specificationCode.includes("Paper 2"))!;
    expect(m8.questions.find(question=>question.title.includes("Indirect proportion"))?.guidance).toContain("y=72/x²");
    expect(m8.questions.find(question=>question.title.includes("Gradient at a point"))?.guidance).toContain("instantaneous rate of change");
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.flatMap(paper=>paper.questions).some(question=>/normal distribution|differentiat|variance/i.test(question.prompt))).toBe(false);
  });
});
