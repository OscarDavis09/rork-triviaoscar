import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./pearson-alevel-maths-9ma0-mocks";

describe("Pearson Edexcel A-level Mathematics 9MA0 full mock papers", () => {
  it("provides all three compulsory two-hour, 100-mark papers", () => {
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS).toHaveLength(3);
    for (const paper of PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.subject).toBe("Mathematics");
      expect(paper.specificationCode).toBe("9MA0");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.calculatorAllowed).toBe(true);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
    }
  });

  it("states the correct domain for a finite positive-integer binomial expansion", () => {
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[0].questions[0].guidance).toContain("all real values of x");
  });

  it("checks selected exact mathematical results in the indicative guidance", () => {
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[0].questions[2].guidance).toContain("y=(x−1)/3");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[0].questions[7].guidance).toContain("3x+4y−27=0");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[1].questions[8].guidance).toContain("outside");
  });

  it("keeps pure mathematics on Papers 1 and 2 and statistics/mechanics on Paper 3", () => {
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[0].topics).toContain("Differentiation");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[1].topics).toContain("Integration");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[2].topics).toContain("Statistical distributions");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[2].topics).toContain("Kinematics");
    expect(PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS[2].sourceMaterial).toHaveLength(1);
  });

  it("uses unique IDs and substantial worked-response prompts and guidance", () => {
    const questions = PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions).toHaveLength(30);
    expect(questions.every(question => question.prompt.trim().length > 45)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 45)).toBe(true);
  });
});
