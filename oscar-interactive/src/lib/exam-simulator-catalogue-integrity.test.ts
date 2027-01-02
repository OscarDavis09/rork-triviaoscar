import { describe, expect, it } from "vitest";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

type CataloguePaper = {
  id: string;
  title: string;
  qualification: "GCSE" | "A-level";
  board: string;
  subject: string;
  specificationCode: string;
  specificationReferenceUrl: string;
  durationMinutes: number;
  maximumMarks: number;
  topics: string[];
  questions: Array<{
    id: string;
    title: string;
    prompt: string;
    marks: number;
    guidance: string;
    type: "short" | "long" | "calculation" | "mcq";
    options?: [string, string, string, string];
    correctAnswerIndex?: number;
    topic: string;
  }>;
};

const catalogues = [
  { qualification: "GCSE" as const, boards: GCSE_FULL_MOCKS_BY_BOARD },
  { qualification: "A-level" as const, boards: ALEVEL_FULL_MOCKS_BY_BOARD },
];

const registeredPapers = catalogues.flatMap(({ qualification, boards }) =>
  Object.entries(boards).flatMap(([board, subjects]) =>
    Object.entries(subjects).flatMap(([subject, papers]) =>
      papers.map(paper => ({
        qualification,
        board,
        subject,
        paper: paper as CataloguePaper,
      })),
    ),
  ),
);

describe("full mock catalogue integrity", () => {
  it("registers non-empty subject and paper collections for every listed board", () => {
    for (const { qualification, boards } of catalogues) {
      expect(Object.keys(boards).length, qualification).toBeGreaterThan(0);
      for (const [board, subjects] of Object.entries(boards)) {
        expect(Object.keys(subjects).length, `${qualification} ${board} subjects`).toBeGreaterThan(0);
        for (const [subject, papers] of Object.entries(subjects)) {
          expect(papers.length, `${qualification} ${board} ${subject} papers`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("keeps paper metadata consistent with its catalogue registration", () => {
    for (const { qualification, board, subject, paper } of registeredPapers) {
      const context = `${qualification} / ${board} / ${subject} / ${paper.id}`;
      expect(paper.id.trim(), context).not.toBe("");
      expect(paper.title.trim(), context).not.toBe("");
      expect(paper.qualification, context).toBe(qualification);
      expect(paper.board, context).toBe(board);
      expect(paper.subject === subject || paper.subject.includes(subject), context).toBe(true);
      expect(paper.specificationCode.trim(), context).not.toBe("");
      expect(paper.specificationReferenceUrl, context).toMatch(/^https:\/\//);
      expect(Number.isInteger(paper.durationMinutes) && paper.durationMinutes > 0, context).toBe(true);
      expect(Number.isInteger(paper.maximumMarks) && paper.maximumMarks > 0, context).toBe(true);
      expect(paper.topics.length, context).toBeGreaterThan(0);
      expect(paper.questions.length, context).toBeGreaterThan(0);
    }
  });

  it("has positive question tariffs and exact paper mark totals", () => {
    for (const { qualification, board, subject, paper } of registeredPapers) {
      const context = `${qualification} / ${board} / ${subject} / ${paper.id}`;
      const awardedMarks = getMockBlueprintMaximumMarks(paper);
      expect(awardedMarks, context).toBe(paper.maximumMarks);

      for (const question of paper.questions) {
        expect(Number.isInteger(question.marks) && question.marks > 0, `${context} / ${question.id} tariff`).toBe(true);
      }
    }
  });

  it("uses unique paper and question identifiers within each qualification and board", () => {
    for (const { qualification, boards } of catalogues) {
      for (const [board, subjects] of Object.entries(boards)) {
        const paperIds: string[] = [];
        const questionIds: string[] = [];
        for (const papers of Object.values(subjects)) {
          for (const paper of papers) {
            paperIds.push(paper.id);
            questionIds.push(...paper.questions.map(question => question.id));
          }
        }
        expect(new Set(paperIds).size, `${qualification} / ${board} paper IDs`).toBe(paperIds.length);
        expect(new Set(questionIds).size, `${qualification} / ${board} question IDs`).toBe(questionIds.length);
      }
    }
  });

  it("provides complete prompts, guidance and valid multiple-choice answer keys", () => {
    for (const { qualification, board, subject, paper } of registeredPapers) {
      const context = `${qualification} / ${board} / ${subject} / ${paper.id}`;
      for (const question of paper.questions) {
        const questionContext = `${context} / ${question.id}`;
        expect(question.id.trim(), questionContext).not.toBe("");
        expect(question.title.trim(), questionContext).not.toBe("");
        expect(question.prompt.trim(), questionContext).not.toBe("");
        expect(question.guidance.trim(), questionContext).not.toBe("");
        expect(question.topic.trim(), questionContext).not.toBe("");

        if (question.type === "mcq") {
          expect(question.options?.length, questionContext).toBe(4);
          expect(Number.isInteger(question.correctAnswerIndex), questionContext).toBe(true);
          expect(question.correctAnswerIndex, questionContext).toBeGreaterThanOrEqual(0);
          expect(question.correctAnswerIndex, questionContext).toBeLessThan(4);
          expect(question.options?.every(option => option.trim().length > 0), questionContext).toBe(true);
        }
      }
    }
  });
});
