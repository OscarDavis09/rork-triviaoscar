import { describe, expect, it } from "vitest";
import { CCEA_GCSE_MATHEMATICS_MOCKS } from "./ccea-gcse-mathematics-2210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Mathematics 2210 assessment units M1–M4", () => {
  it("provides all four assessment units with their correct tier, timing and calculator rules", () => {
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.map(paper => paper.specificationCode)).toEqual([
      "2210 · M1 / GMC11","2210 · M2 / GMC21","2210 · M3 / GMC31","2210 · M4 / GMC41"
    ]);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.map(paper => paper.tier)).toEqual([
      "Foundation","Foundation","Higher","Higher"
    ]);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.map(paper => paper.durationMinutes)).toEqual([105,105,120,120]);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.every(paper => paper.calculatorAllowed === true)).toBe(true);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.every(paper => paper.maximumMarks === 100)).toBe(true);
  });

  it("has internally consistent mark totals, substantive written questions and unique IDs", () => {
    const questions = CCEA_GCSE_MATHEMATICS_MOCKS.flatMap(paper => paper.questions);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.every(paper => getMockBlueprintMaximumMarks(paper) === 100)).toBe(true);
    expect(CCEA_GCSE_MATHEMATICS_MOCKS.every(paper => getMockBlueprintQuestionCount(paper) === 8)).toBe(true);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 40)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 45)).toBe(true);
  });

  it("keeps Foundation and Higher content routes distinct", () => {
    const foundation = CCEA_GCSE_MATHEMATICS_MOCKS.filter(paper => paper.tier === "Foundation");
    const higher = CCEA_GCSE_MATHEMATICS_MOCKS.filter(paper => paper.tier === "Higher");
    expect(foundation.map(paper => paper.paperNumber)).toEqual([1,2]);
    expect(higher.map(paper => paper.paperNumber)).toEqual([3,4]);
    expect(foundation.every(paper => !paper.topics.some(topic => topic.includes("Surds")))).toBe(true);
    expect(higher.some(paper => paper.topics.includes("Higher-tier problem solving"))).toBe(true);
  });

  it("includes method-led mark guidance for multi-step and proof questions", () => {
    const m3 = CCEA_GCSE_MATHEMATICS_MOCKS.find(paper => paper.specificationCode.includes("M3"))!;
    const proof = m3.questions.find(question => question.title.includes("Probability and algebraic proof"))!;
    expect(proof.guidance).toContain("Let n,n+1,n+2");
    const m4 = CCEA_GCSE_MATHEMATICS_MOCKS.find(paper => paper.specificationCode.includes("M4"))!;
    expect(m4.questions.find(question => question.title.includes("Functions and iteration"))?.guidance).toContain("x1=2.828");
  });
});
