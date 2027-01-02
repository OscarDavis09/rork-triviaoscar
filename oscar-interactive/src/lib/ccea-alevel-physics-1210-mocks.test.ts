import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_PHYSICS_MOCKS } from "./ccea-alevel-physics-1210-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCE Physics 1210 unit mocks", () => {
  it("covers all six assessment units and splits the practical units into their two components", () => {
    expect(CCEA_ALEVEL_PHYSICS_MOCKS).toHaveLength(8);
    const expected = [
      { title: "AS 1", duration: 105, marks: 100 },
      { title: "AS 2", duration: 105, marks: 100 },
      { title: "AS 3A", duration: 60, marks: 40 },
      { title: "AS 3B", duration: 60, marks: 50 },
      { title: "A2 1", duration: 120, marks: 100 },
      { title: "A2 2", duration: 120, marks: 100 },
      { title: "A2 3A", duration: 60, marks: 40 },
      { title: "A2 3B", duration: 60, marks: 50 },
    ];
    for (const [index, paper] of CCEA_ALEVEL_PHYSICS_MOCKS.entries()) {
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Physics");
      expect(paper.specificationCode).toBe("1210");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.title).toContain(expected[index].title);
      expect(paper.durationMinutes).toBe(expected[index].duration);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(getMockBlueprintQuestionCount(paper)).toBe(paper.questions.length);
    }
  });

  it("labels practical components as simulated and keeps their limitations explicit", () => {
    for (const index of [2, 6]) {
      const paper = CCEA_ALEVEL_PHYSICS_MOCKS[index];
      expect(paper.questionTypes).toContain("Simulated practical-skills tasks");
      expect(paper.sourceMaterial?.some(source => source.text.toLowerCase().includes("cannot assess") || source.text.toLowerCase().includes("cannot replace"))).toBe(true);
    }
  });

  it("covers both written practical-data papers with appropriate data analysis content", () => {
    for (const index of [3, 7]) {
      const paper = CCEA_ALEVEL_PHYSICS_MOCKS[index];
      expect(paper.questionTypes).toContain("Data analysis and uncertainty");
      expect(paper.questions.some(question => question.topic.toLowerCase().includes("uncertainty"))).toBe(true);
      expect(paper.questions.some(question => question.topic.toLowerCase().includes("graph") || question.topic.toLowerCase().includes("data"))).toBe(true);
    }
  });

  it("uses unique identifiers and complete guidance across every component", () => {
    const ids = CCEA_ALEVEL_PHYSICS_MOCKS.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of CCEA_ALEVEL_PHYSICS_MOCKS) for (const question of paper.questions) {
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
    }
  });
});
