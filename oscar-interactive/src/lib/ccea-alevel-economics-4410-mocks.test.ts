import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_ECONOMICS_MOCKS } from "./ccea-alevel-economics-4410-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("CCEA GCE Economics 4410 unit mocks", () => {
  it("contains the four AS/A2 units with the correct unitised structure and tariffs", () => {
    expect(CCEA_ALEVEL_ECONOMICS_MOCKS).toHaveLength(4);
    const expected = [
      { unit: "AS 1", duration: 90, marks: 80 },
      { unit: "AS 2", duration: 90, marks: 80 },
      { unit: "A2 1", duration: 120, marks: 90 },
      { unit: "A2 2", duration: 120, marks: 90 },
    ];
    for (const [index, paper] of CCEA_ALEVEL_ECONOMICS_MOCKS.entries()) {
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Economics");
      expect(paper.specificationCode).toBe("4410");
      expect(paper.title).toContain(expected[index].unit);
      expect(paper.durationMinutes).toBe(expected[index].duration);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
  });

  it("keeps the essay choice optional and totals each selected route correctly", () => {
    for (const paper of CCEA_ALEVEL_ECONOMICS_MOCKS) {
      const group = paper.optionalQuestionGroups?.[0];
      expect(group).toBeDefined();
      expect(group?.requiredCount).toBe(1);
      const selected = selectMockBlueprintQuestions(paper, { [group!.id]: [group!.questionIds[0]] });
      expect(selected).not.toBeNull();
      expect(selected?.reduce((sum, question) => sum + question.marks, 0)).toBe(paper.maximumMarks);
      expect(selectMockBlueprintQuestions(paper, {})).toBeNull();
      expect(getMockBlueprintQuestionCount(paper)).toBe(3);
    }
  });

  it("uses unique identifiers and complete question guidance across all four units", () => {
    const ids = CCEA_ALEVEL_ECONOMICS_MOCKS.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of CCEA_ALEVEL_ECONOMICS_MOCKS) for (const question of paper.questions) {
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
    }
  });
});
