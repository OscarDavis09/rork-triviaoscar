import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_SCIENCE_FULL_MOCKS } from "./aqa-alevel-science-mocks";

describe("AQA A-level science full mock papers", () => {
  it("provides three full papers for each science subject", () => {
    for (const subject of ["Biology", "Chemistry", "Physics"]) {
      const papers = AQA_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === subject);
      expect(papers).toHaveLength(3);
      expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2, 3]);
    }
  });

  it("matches the intended AQA paper durations and mark totals", () => {
    const expected: Record<string, number[]> = {
      Biology: [91, 91, 78],
      Chemistry: [105, 105, 90],
      Physics: [85, 85, 80],
    };
    for (const paper of AQA_ALEVEL_SCIENCE_FULL_MOCKS) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("AQA");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(expected[paper.subject][paper.paperNumber - 1]);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(paper.maximumMarks);
    }
  });

  it("has unique question IDs and substantive prompts and marking guidance", () => {
    const questions = AQA_ALEVEL_SCIENCE_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.length).toBe(111);
    expect(questions.every(question => question.prompt.trim().length > 10)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 15)).toBe(true);
  });

  it("uses 25 one-mark multiple-choice items on AQA Physics Papers 1 and 2", () => {
    for (const paperNumber of [1, 2]) {
      const paper = AQA_ALEVEL_SCIENCE_FULL_MOCKS.find(item => item.subject === "Physics" && item.paperNumber === paperNumber)!;
      const mcqs = paper.questions.filter(question => question.type === "mcq");
      expect(mcqs).toHaveLength(25);
      expect(mcqs.every(question => question.marks === 1 && question.options?.length === 4 && question.correctAnswerIndex !== undefined)).toBe(true);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(85);
    }
  });

  it("uses the 40 practical, 20 cross-specification and 30 MCQ split on AQA Chemistry Paper 3", () => {
    const paper = AQA_ALEVEL_SCIENCE_FULL_MOCKS.find(item => item.subject === "Chemistry" && item.paperNumber === 3)!;
    expect(paper.questions.filter(question => question.type === "mcq")).toHaveLength(30);
    expect(paper.questions.filter(question => question.type === "mcq").reduce((sum, question) => sum + question.marks, 0)).toBe(30);
    expect(paper.maximumMarks).toBe(90);
  });

  it("preserves the AQA Biology Paper 3 structured, data-analysis and essay split", () => {
    const paper = AQA_ALEVEL_SCIENCE_FULL_MOCKS.find(item => item.subject === "Biology" && item.paperNumber === 3)!;
    expect(paper.questions.map(question => question.marks)).toEqual([38, 15, 25]);
    expect(paper.sourceMaterial).toHaveLength(1);
    expect(paper.questions[2].prompt).toContain("Choose ONE essay title");
  });

  it("preserves the AQA Physics Paper 3 practical/data-analysis and option split", () => {
    const paper = AQA_ALEVEL_SCIENCE_FULL_MOCKS.find(item => item.subject === "Physics" && item.paperNumber === 3)!;
    expect(paper.maximumMarks).toBe(80);
    expect(paper.questions[0].marks + paper.questions[1].marks).toBe(45);
    expect(paper.questions[2].marks).toBe(35);
    expect(paper.questions[2].topic).toContain("option");
  });

  it("includes practical/data-analysis assessment and extended responses", () => {
    for (const subject of ["Biology", "Chemistry", "Physics"]) {
      const papers = AQA_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === subject);
      expect(papers.some(paper => paper.topics.some(topic => /practical|data/i.test(topic)))).toBe(true);
      expect(papers.flatMap(paper => paper.questions).some(question => question.type === "long" && question.marks >= 20)).toBe(true);
    }
  });
});
