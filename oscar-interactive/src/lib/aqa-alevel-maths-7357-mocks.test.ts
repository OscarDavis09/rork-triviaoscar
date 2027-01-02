import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./aqa-alevel-maths-7357-mocks";

describe("AQA A-level Mathematics 7357 original full mock papers", () => {
  it("provides all three two-hour, 100-mark papers", () => {
    expect(AQA_ALEVEL_MATHEMATICS_FULL_MOCKS).toHaveLength(3);
    for (const paper of AQA_ALEVEL_MATHEMATICS_FULL_MOCKS) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("AQA");
      expect(paper.specificationCode).toBe("7357");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.questions.reduce((total, question) => total + question.marks, 0)).toBe(100);
    }
  });

  it("covers pure mathematics on Papers 1 and 2 and statistics/mechanics on Paper 3", () => {
    expect(AQA_ALEVEL_MATHEMATICS_FULL_MOCKS[0].topics).toContain("Differentiation");
    expect(AQA_ALEVEL_MATHEMATICS_FULL_MOCKS[1].topics).toContain("Integration");
    expect(AQA_ALEVEL_MATHEMATICS_FULL_MOCKS[2].topics).toContain("Statistical hypothesis testing");
    expect(AQA_ALEVEL_MATHEMATICS_FULL_MOCKS[2].topics).toContain("Kinematics");
  });

  it("uses unique question IDs and includes substantive written or calculation responses", () => {
    const questions = AQA_ALEVEL_MATHEMATICS_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 35)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 35)).toBe(true);
    expect(questions.some(question => question.type === "long" && question.marks >= 8)).toBe(true);
  });
});
