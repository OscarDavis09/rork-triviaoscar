import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./wjec-alevel-maths-1300qs-mocks";

describe("WJEC A-level Mathematics 1300QS full mock units", () => {
  it("matches the four official unit timings and raw mark totals", () => {
    expect(WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS.map(unit => unit.durationMinutes)).toEqual([150, 105, 150, 105]);
    expect(WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS.map(unit => unit.maximumMarks)).toEqual([120, 75, 120, 80]);
    for (const unit of WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS) {
      expect(unit.board).toBe("WJEC");
      expect(unit.qualification).toBe("A-level");
      expect(unit.subject).toBe("Mathematics");
      expect(unit.specificationCode).toBe("1300QS");
      expect(unit.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(unit.maximumMarks);
    }
  });

  it("keeps Unit 2 and Unit 4 applied section splits accurate", () => {
    const unit2 = WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS[1];
    expect(unit2.questions.slice(0, 4).reduce((sum, question) => sum + question.marks, 0)).toBe(40);
    expect(unit2.questions.slice(4).reduce((sum, question) => sum + question.marks, 0)).toBe(35);
    const unit4 = WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS[3];
    expect(unit4.questions.slice(0, 4).reduce((sum, question) => sum + question.marks, 0)).toBe(40);
    expect(unit4.questions.slice(4).reduce((sum, question) => sum + question.marks, 0)).toBe(40);
    expect(unit2.sourceMaterial).toHaveLength(1);
    expect(unit4.sourceMaterial).toHaveLength(1);
  });

  it("checks corrected exact results and unique question IDs", () => {
    const questions = WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS.flatMap(unit => unit.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions).toHaveLength(35);
    expect(questions.every(question => question.prompt.trim().length > 35)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 35)).toBe(true);
    expect(WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS[0].questions[3].guidance).toContain("n=25");
    expect(WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS[2].questions[0].guidance).toContain("ln(27/2)");
  });
});
