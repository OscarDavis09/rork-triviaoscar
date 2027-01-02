import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS } from "./wjec-alevel-biology-1400qs-mocks";

describe("WJEC A-level Biology 1400QS full mock units", () => {
  it("matches all five unit mark totals and examination timings", () => {
    expect(WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS.map(unit => unit.maximumMarks)).toEqual([80, 80, 90, 90, 20, 30]);
    expect(WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS.map(unit => unit.durationMinutes)).toEqual([90, 90, 120, 120, 120, 60]);
    for (const unit of WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS) {
      expect(unit.board).toBe("WJEC");
      expect(unit.qualification).toBe("A-level");
      expect(unit.subject).toBe("Biology");
      expect(unit.specificationCode).toBe("1400QS");
      expect(unit.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(unit.maximumMarks);
    }
  });

  it("preserves the Unit 4 70-mark core and 20-mark optional section", () => {
    const unit = WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS[3];
    expect(unit.questions.slice(0, 3).reduce((sum, question) => sum + question.marks, 0)).toBe(70);
    expect(unit.questions[3].marks).toBe(20);
    expect(unit.questions[3].prompt).toContain("Choose ONE option");
  });

  it("keeps the two Unit 5 practical tasks separate and correctly timed", () => {
    const experimental = WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS[4];
    const analysis = WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS[5];
    expect(experimental.paperNumber).toBe(5);
    expect(analysis.paperNumber).toBe(5);
    expect(experimental.id).not.toBe(analysis.id);
    expect(experimental.durationMinutes).toBe(120);
    expect(analysis.durationMinutes).toBe(60);
    expect(experimental.maximumMarks).toBe(20);
    expect(analysis.maximumMarks).toBe(30);
    expect(analysis.sourceMaterial).toHaveLength(1);
  });

  it("has unique question IDs and substantial prompts and marking guidance", () => {
    const questions = WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS.flatMap(unit => unit.questions);
    expect(questions).toHaveLength(17);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 70)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 70)).toBe(true);
  });
});
