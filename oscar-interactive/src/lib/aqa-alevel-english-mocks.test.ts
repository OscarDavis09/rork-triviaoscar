import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_ENGLISH_FULL_MOCKS } from "./aqa-alevel-english-mocks";

describe("AQA A-level English full mock papers", () => {
  it("provides two full English Language papers with the correct timing and marks", () => {
    const papers = AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.specificationCode === "7702");
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.maximumMarks)).toEqual([100, 100]);
    expect(papers.every(paper => paper.durationMinutes === 150)).toBe(true);
    expect(papers[0].questions.map(question => question.marks)).toEqual([25, 25, 20, 30]);
    expect(papers[1].questions.map(question => question.marks)).toEqual([30, 40, 30]);
  });

  it("provides two English Literature A papers with the correct assessment structure", () => {
    const papers = AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.specificationCode === "7712");
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.maximumMarks)).toEqual([75, 75]);
    expect(papers.map(paper => paper.durationMinutes)).toEqual([180, 150]);
    expect(papers.every(paper => paper.questions.map(question => question.marks).join(",") === "25,25,25")).toBe(true);
  });

  it("provides both AQA English Literature specifications with their distinct paper formats", () => {
    const literatureB = AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.specificationCode === "7717");
    expect(literatureB).toHaveLength(2);
    expect(literatureB.map(paper => paper.maximumMarks)).toEqual([75, 75]);
    expect(literatureB.map(paper => paper.durationMinutes)).toEqual([150, 180]);
    expect(literatureB[0].questions.map(question => question.marks)).toEqual([25, 25, 25]);
    expect(literatureB[1].questions.map(question => question.marks)).toEqual([25, 25, 25]);
    expect(literatureB[1].sourceMaterial).toHaveLength(1);
  });

  it("contains original source material, extended responses and indicative guidance", () => {
    expect(AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.specificationCode !== "7717" || paper.paperNumber === 2).every(paper => paper.sourceMaterial && paper.sourceMaterial.length > 0)).toBe(true);
    const questions = AQA_ALEVEL_ENGLISH_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 60)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 60)).toBe(true);
    expect(questions.every(question => question.type === "long")).toBe(true);
  });
});
