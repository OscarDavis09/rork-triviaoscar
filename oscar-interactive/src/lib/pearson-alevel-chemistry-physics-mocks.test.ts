import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS } from "./pearson-alevel-chemistry-physics-mocks";

describe("Pearson Edexcel A-level Chemistry and Physics full mock papers", () => {
  it("matches the three-paper timing and mark structure for both subjects", () => {
    for (const subject of ["Chemistry", "Physics"]) {
      const papers = PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.filter(paper => paper.subject === subject);
      expect(papers).toHaveLength(3);
      expect(papers.map(paper => paper.durationMinutes)).toEqual([105, 105, 150]);
      expect(papers.map(paper => paper.maximumMarks)).toEqual([90, 90, 120]);
      expect(papers.every(paper => paper.board === "Pearson Edexcel" && paper.qualification === "A-level")).toBe(true);
      for (const paper of papers) {
        expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(paper.maximumMarks);
      }
    }
  });

  it("supplies the data required for Chemistry Paper 2 kinetics and activation-energy calculations", () => {
    const paper = PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.find(item => item.subject === "Chemistry" && item.paperNumber === 2)!;
    expect(paper.sourceMaterial).toHaveLength(2);
    expect(paper.questions[2].prompt).toContain("Sources A and B");
    expect(paper.sourceMaterial?.[0].text).toContain("Experiment 3");
    expect(paper.sourceMaterial?.[1].text).toContain("330 K");
  });

  it("keeps Chemistry Paper 3 practical assessment at half of the paper", () => {
    const paper = PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.find(item => item.subject === "Chemistry" && item.paperNumber === 3)!;
    expect(paper.questions[0].marks + paper.questions[1].marks).toBe(60);
    expect(paper.questions[2].marks + paper.questions[3].marks).toBe(60);
    expect(paper.sourceMaterial).toHaveLength(2);
    expect(paper.sourceMaterial?.[1].text).toContain("Route B");
  });

  it("includes practical and synoptic assessment in Physics Paper 3", () => {
    const paper = PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.find(item => item.subject === "Physics" && item.paperNumber === 3)!;
    expect(paper.questions[0].marks + paper.questions[1].marks).toBe(60);
    expect(paper.questions[2].marks + paper.questions[3].marks).toBe(60);
    expect(paper.sourceMaterial).toHaveLength(1);
    expect(paper.topics).toContain("Practical skills");
    expect(paper.topics).toContain("Synoptic physics");
  });

  it("contains unique question IDs and substantial prompts and marking guidance", () => {
    const questions = PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(questions).toHaveLength(24);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 70)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 70)).toBe(true);
  });
});
