import { describe, expect, it } from "vitest";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

// Some qualifications have an official combined title but are discoverable under a shorter
// student-facing subject label. Keep these exceptions explicit rather than weakening the check.
const subjectAliases: Record<string, string[]> = {
  "WJEC:English Language": ["English Language and Literature"],
};

const catalogue = Object.entries(GCSE_FULL_MOCKS_BY_BOARD).flatMap(([board, subjects]) =>
  Object.entries(subjects).flatMap(([subject, papers]) =>
    papers.map(paper => ({ board, subject, paper })),
  ),
);

describe("GCSE full mock catalogue integrity", () => {
  it("registers every paper under its own board and subject", () => {
    expect(catalogue.length).toBeGreaterThan(0);
    for (const { board, subject, paper } of catalogue) {
      expect(paper.board, paper.id).toBe(board);
      expect([subject, ...(subjectAliases[`${board}:${subject}`] ?? [])], paper.id).toContain(paper.subject);
      expect(paper.qualification, paper.id).toBe("GCSE");
      expect(paper.id.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationCode.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationReferenceUrl, paper.id).toMatch(/^https:\/\//);
      expect(Number.isInteger(paper.durationMinutes) && paper.durationMinutes > 0, paper.id).toBe(true);
      expect(Number.isInteger(paper.maximumMarks) && paper.maximumMarks > 0, paper.id).toBe(true);
    }
  });

  it("exposes all six OCR GCSE Geography A and B components", () => {
    const geography = GCSE_FULL_MOCKS_BY_BOARD.OCR?.Geography ?? [];
    expect(geography).toHaveLength(6);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["J383", "J383", "J383", "J384", "J384", "J384"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([60, 60, 80, 70, 70, 60]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([60, 60, 90, 90, 90, 90]);
  });

  it("exposes all three CCEA GCSE Geography 3910 units", () => {
    const geography = GCSE_FULL_MOCKS_BY_BOARD.CCEA?.Geography ?? [];
    expect(geography).toHaveLength(3);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["3910", "3910", "3910"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([100, 100, 40]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([90, 90, 60]);
  });

  it("exposes all three Pearson Edexcel GCSE Geography A 1GA0 papers with 2026 timings", () => {
    const geography = GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.Geography ?? [];
    expect(geography).toHaveLength(3);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["1GA0/01", "1GA0/02", "1GA0/03"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([94, 94, 64]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([105, 90, 90]);
  });

  it("has unique paper and question identifiers across the entire GCSE catalogue", () => {
    const paperIds = catalogue.map(({ paper }) => paper.id);
    expect(new Set(paperIds).size).toBe(paperIds.length);
    const questionIds = catalogue.flatMap(({ paper }) => paper.questions.map(question => question.id));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });

  it("keeps question marks, prompts and indicative guidance valid", () => {
    for (const { paper } of catalogue) {
      expect(paper.questions.length, paper.id).toBeGreaterThan(0);
      for (const question of paper.questions) {
        expect(question.id.trim().length, question.id).toBeGreaterThan(0);
        expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
        expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
        expect(question.topic.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });

  it("gives every multiple-choice question four usable options and a valid answer key", () => {
    for (const { paper } of catalogue) {
      for (const question of paper.questions) {
        if (question.type !== "mcq") continue;
        expect(question.options?.length, question.id).toBe(4);
        expect(question.options?.every(option => option.trim().length > 0), question.id).toBe(true);
        expect(new Set(question.options).size, question.id).toBe(4);
        expect(Number.isInteger(question.correctAnswerIndex), question.id).toBe(true);
        expect(question.correctAnswerIndex, question.id).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex, question.id).toBeLessThan(4);
      }
    }
  });

  it("matches each declared paper tariff after accounting for optional choices", () => {
    for (const { paper } of catalogue) {
      expect(getMockBlueprintMaximumMarks(paper), paper.id).toBe(paper.maximumMarks);
      expect(getMockBlueprintQuestionCount(paper), paper.id).toBeGreaterThan(0);
      for (const group of paper.optionalQuestionGroups ?? []) {
        expect(new Set(group.questionIds).size, group.id).toBe(group.questionIds.length);
        expect(group.questionIds.every(id => paper.questions.some(question => question.id === id)), group.id).toBe(true);
        expect(Number.isInteger(group.requiredCount) && group.requiredCount > 0 && group.requiredCount <= group.questionIds.length, group.id).toBe(true);
        if (group.questionSets?.length) {
          const flattened = group.questionSets.flat();
          expect(new Set(flattened).size, group.id).toBe(flattened.length);
          expect(new Set(flattened), group.id).toEqual(new Set(group.questionIds));
          const tariffs = group.questionSets.map(set => {
            expect(set).toHaveLength(group.requiredCount);
            return set.reduce((total, id) => total + (paper.questions.find(question => question.id === id)?.marks ?? 0), 0);
          });
          expect(new Set(tariffs).size, group.id).toBe(1);
        }
      }
    }
  });
});
