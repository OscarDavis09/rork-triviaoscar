import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS } from "./pearson-alevel-biology-9bi0-mocks";

describe("Pearson Edexcel A-level Biology B 9BI0 full mock papers", () => {
  it("matches all three published paper durations and mark totals", () => {
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS).toHaveLength(3);
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS.map(paper => paper.durationMinutes)).toEqual([105, 105, 150]);
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS.map(paper => paper.maximumMarks)).toEqual([90, 90, 120]);
    for (const paper of PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.subject).toBe("Biology");
      expect(paper.specificationCode).toBe("9BI0");
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(paper.maximumMarks);
    }
  });

  it("keeps the subject content focus of Papers 1, 2 and 3", () => {
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[0].topics).toContain("Microbiology");
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[1].topics).toContain("Control systems");
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[1].topics).toContain("Ecosystems");
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[2].topics).toContain("Practical skills");
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[2].topics).toContain("Synoptic biology");
    expect(PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS[2].sourceMaterial).toHaveLength(1);
  });

  it("has unique IDs and substantive written prompts and guidance", () => {
    const questions = PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions).toHaveLength(12);
    expect(questions.every(question => question.prompt.trim().length > 70)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 70)).toBe(true);
  });
});
