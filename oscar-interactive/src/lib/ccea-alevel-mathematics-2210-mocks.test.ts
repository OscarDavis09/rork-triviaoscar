import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_MATHEMATICS_MOCKS } from "./ccea-alevel-mathematics-2210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCE Mathematics 2210 unit mocks", () => {
  it("matches the four unit timings and raw mark tariffs", () => {
    expect(CCEA_ALEVEL_MATHEMATICS_MOCKS).toHaveLength(4);
    const expected = [
      { unit: "AS 1", duration: 105, marks: 100 },
      { unit: "AS 2", duration: 75, marks: 70 },
      { unit: "A2 1", duration: 150, marks: 150 },
      { unit: "A2 2", duration: 90, marks: 100 },
    ];
    for (const [index, paper] of CCEA_ALEVEL_MATHEMATICS_MOCKS.entries()) {
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Mathematics");
      expect(paper.specificationCode).toBe("2210");
      expect(paper.title).toContain(expected[index].unit);
      expect(paper.durationMinutes).toBe(expected[index].duration);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(getMockBlueprintQuestionCount(paper)).toBe(paper.questions.length);
    }
  });

  it("preserves mechanics/statistics sections in both applied units", () => {
    for (const index of [1, 3]) {
      const paper = CCEA_ALEVEL_MATHEMATICS_MOCKS[index];
      expect(paper.questions.some(question => question.topic.includes("Mechanics") || ["Kinematics", "Forces and Newton's laws", "Friction and equilibrium", "Calculus in kinematics", "Projectiles", "Moments and statics", "Impulse and momentum"].includes(question.topic))).toBe(true);
      expect(paper.questions.some(question => ["Statistical sampling", "Probability", "Binomial distribution", "Conditional probability", "Normal distribution", "Statistical data and inference"].includes(question.topic))).toBe(true);
    }
  });

  it("uses unique identifiers and complete guidance for all unit questions", () => {
    const ids = CCEA_ALEVEL_MATHEMATICS_MOCKS.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of CCEA_ALEVEL_MATHEMATICS_MOCKS) for (const question of paper.questions) {
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
    }
  });
});
