import { describe, expect, it } from "vitest";
import { AQA_GCSE_HISTORY_8145_MOCKS } from "./aqa-gcse-history-8145-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [paper1, paper2] = AQA_GCSE_HISTORY_8145_MOCKS;

describe("AQA GCSE History 8145 full mock papers", () => {
  it("matches the two-paper assessment structure and published paper tariffs", () => {
    expect(AQA_GCSE_HISTORY_8145_MOCKS).toHaveLength(2);
    for (const paper of AQA_GCSE_HISTORY_8145_MOCKS) {
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("History");
      expect(paper.specificationCode).toMatch(/^8145\//);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(84);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(84);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
    expect(paper1.topics).toContain("Germany, 1890–1945: Democracy and dictatorship");
    expect(paper2.topics).toContain("Britain: Power and the people, c1170 to the present day");
  });

  it("offers every Paper 1 option as a complete, correctly tariffed route", () => {
    const [periodChoice, worldChoice] = paper1.optionalQuestionGroups ?? [];
    expect(periodChoice?.questionSets).toHaveLength(4);
    expect(worldChoice?.questionSets).toHaveLength(5);
    expect(periodChoice?.requiredCount).toBe(6);
    expect(worldChoice?.requiredCount).toBe(4);

    for (const set of periodChoice?.questionSets ?? []) {
      const selected = selectMockBlueprintQuestions(paper1, {
        [periodChoice!.id]: set,
        [worldChoice!.id]: worldChoice!.questionSets![0],
      });
      expect(selected?.filter(question => set.includes(question.id)).reduce((sum, question) => sum + question.marks, 0)).toBe(40);
    }
    for (const set of worldChoice?.questionSets ?? []) {
      const selected = selectMockBlueprintQuestions(paper1, {
        [periodChoice!.id]: periodChoice!.questionSets![0],
        [worldChoice!.id]: set,
      });
      expect(selected?.filter(question => set.includes(question.id)).reduce((sum, question) => sum + question.marks, 0)).toBe(44);
    }
  });

  it("offers every Paper 2 option as a complete, correctly tariffed route", () => {
    const [thematicChoice, britishChoice] = paper2.optionalQuestionGroups ?? [];
    expect(thematicChoice?.questionSets).toHaveLength(3);
    expect(britishChoice?.questionSets).toHaveLength(4);
    expect(thematicChoice?.requiredCount).toBe(4);
    expect(britishChoice?.requiredCount).toBe(4);

    for (const set of thematicChoice?.questionSets ?? []) {
      const selected = selectMockBlueprintQuestions(paper2, {
        [thematicChoice!.id]: set,
        [britishChoice!.id]: britishChoice!.questionSets![0],
      });
      expect(selected?.filter(question => set.includes(question.id)).reduce((sum, question) => sum + question.marks, 0)).toBe(44);
    }
    for (const set of britishChoice?.questionSets ?? []) {
      const selected = selectMockBlueprintQuestions(paper2, {
        [thematicChoice!.id]: thematicChoice!.questionSets![0],
        [britishChoice!.id]: set,
      });
      expect(selected?.filter(question => set.includes(question.id)).reduce((sum, question) => sum + question.marks, 0)).toBe(40);
    }
  });

  it("preserves the AQA question sequence, source skills and extended-response tariffs", () => {
    expect(paper1.questions.some(question => question.marks === 12 && question.prompt.includes("How far do you agree?"))).toBe(true);
    expect(paper1.questions.some(question => question.marks === 20 && question.spagMarks === 4)).toBe(true);
    expect(paper2.questions.some(question => question.marks === 8 && question.prompt.includes("How useful is this source for an enquiry"))).toBe(true);
    expect(paper2.questions.some(question => question.marks === 20 && question.spagMarks === 4)).toBe(true);
    expect(paper2.questions.some(question => question.prompt.includes("2027 – The Spanish Armada") && question.prompt.includes("2028 – Kenilworth Castle"))).toBe(true);
    expect(paper2.questions.some(question => question.prompt.includes("2027 – The Battle of Hastings") && question.prompt.includes("2028 – The White Tower"))).toBe(true);
  });

  it("labels constructed practice sources clearly and keeps identifiers unique", () => {
    for (const paper of AQA_GCSE_HISTORY_8145_MOCKS) {
      const ids = paper.questions.map(question => question.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(question => question.prompt.trim().length > 0 && question.guidance.trim().length > 20)).toBe(true);
      expect(paper.sourceMaterial?.every(source => source.text.includes("independently written") || source.text.includes("constructed"))).toBe(true);
    }
  });

  it("registers the papers in the AQA GCSE catalogue", () => {
    expect(GCSE_FULL_MOCKS_BY_BOARD.AQA?.History).toEqual(AQA_GCSE_HISTORY_8145_MOCKS);
  });
});
