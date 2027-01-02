import { describe, expect, it } from "vitest";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

const catalogue = Object.entries(ALEVEL_FULL_MOCKS_BY_BOARD).flatMap(([board, subjects]) =>
  Object.entries(subjects).flatMap(([subject, papers]) => papers.map(paper => ({ board, subject, paper }))),
);

describe("A-level full mock catalogue integrity and availability", () => {
  it("registers every paper under its correct board, subject and qualification", () => {
    expect(catalogue.length).toBeGreaterThan(0);
    for (const { board, subject, paper } of catalogue) {
      expect(paper.board, paper.id).toBe(board);
      expect(paper.subject, paper.id).toBe(subject);
      expect(paper.qualification, paper.id).toBe("A-level");
      expect(paper.id.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationCode.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationReferenceUrl, paper.id).toMatch(/^https:\/\//);
      expect(Number.isInteger(paper.durationMinutes) && paper.durationMinutes > 0, paper.id).toBe(true);
      expect(Number.isInteger(paper.maximumMarks) && paper.maximumMarks > 0, paper.id).toBe(true);
      expect(paper.topics.length, paper.id).toBeGreaterThan(0);
      expect(paper.questionTypes.length, paper.id).toBeGreaterThan(0);
    }
  });

  it("exposes the complete AQA A-level Economics 7136 three-paper set", () => {
    const economics = ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.Economics ?? [];
    expect(economics).toHaveLength(3);
    expect(economics.map(paper => paper.specificationCode)).toEqual(["7136", "7136", "7136"]);
    expect(economics.map(paper => paper.maximumMarks)).toEqual([80, 80, 80]);
  });

  it("exposes all four CCEA A-level Economics 4410 units", () => {
    const economics = ALEVEL_FULL_MOCKS_BY_BOARD.CCEA?.Economics ?? [];
    expect(economics).toHaveLength(4);
    expect(economics.map(paper => paper.specificationCode)).toEqual(["4410", "4410", "4410", "4410"]);
    expect(economics.map(paper => paper.maximumMarks)).toEqual([80, 80, 90, 90]);
  });

  it("exposes all four CCEA A-level Mathematics 2210 units", () => {
    const mathematics = ALEVEL_FULL_MOCKS_BY_BOARD.CCEA?.Mathematics ?? [];
    expect(mathematics).toHaveLength(4);
    expect(mathematics.map(paper => paper.maximumMarks)).toEqual([100, 70, 150, 100]);
    expect(mathematics.map(paper => paper.durationMinutes)).toEqual([105, 75, 150, 90]);
  });

  it("exposes all written and practical-data components of CCEA A-level Physics", () => {
    const physics = ALEVEL_FULL_MOCKS_BY_BOARD.CCEA?.Physics ?? [];
    expect(physics).toHaveLength(8);
    expect(physics.map(paper => paper.maximumMarks)).toEqual([100, 100, 40, 50, 100, 100, 40, 50]);
    expect(physics.map(paper => paper.durationMinutes)).toEqual([105, 105, 60, 60, 120, 120, 60, 60]);
  });

  it("exposes all three OCR A-level Economics H460 papers", () => {
    const economics = ALEVEL_FULL_MOCKS_BY_BOARD.OCR?.Economics ?? [];
    expect(economics).toHaveLength(3);
    expect(economics.map(paper => paper.specificationCode)).toEqual(["H460", "H460", "H460"]);
    expect(economics.map(paper => paper.maximumMarks)).toEqual([80, 80, 80]);
    expect(economics.map(paper => paper.durationMinutes)).toEqual([120, 120, 120]);
  });

  it("exposes all four WJEC A-level Sociology 1200QS units", () => {
    const sociology = ALEVEL_FULL_MOCKS_BY_BOARD.WJEC?.Sociology ?? [];
    expect(sociology).toHaveLength(4);
    expect(sociology.map(paper => paper.specificationCode)).toEqual(["1200QS", "1200QS", "1200QS", "1200QS"]);
    expect(sociology.map(paper => paper.maximumMarks)).toEqual([60, 90, 70, 100]);
    expect(sociology.map(paper => paper.durationMinutes)).toEqual([75, 120, 120, 135]);
  });

  it("exposes all three Eduqas A-level Sociology A200QS components", () => {
    const sociology = ALEVEL_FULL_MOCKS_BY_BOARD.Eduqas?.Sociology ?? [];
    expect(sociology).toHaveLength(3);
    expect(sociology.map(paper => paper.specificationCode)).toEqual(["A200QS", "A200QS", "A200QS"]);
    expect(sociology.map(paper => paper.maximumMarks)).toEqual([120, 60, 120]);
    expect(sociology.map(paper => paper.durationMinutes)).toEqual([150, 105, 150]);
  });

  it("exposes all three OCR A-level Sociology H580 papers", () => {
    const sociology = ALEVEL_FULL_MOCKS_BY_BOARD.OCR?.Sociology ?? [];
    expect(sociology).toHaveLength(3);
    expect(sociology.map(paper => paper.specificationCode)).toEqual(["H580", "H580", "H580"]);
    expect(sociology.map(paper => paper.maximumMarks)).toEqual([90, 105, 105]);
    expect(sociology.map(paper => paper.durationMinutes)).toEqual([90, 135, 135]);
  });

  it("exposes all three Pearson Edexcel A-level Psychology 9PS0 papers with current timings", () => {
    const psychology = ALEVEL_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.Psychology ?? [];
    expect(psychology).toHaveLength(3);
    expect(psychology.map(paper => paper.specificationCode)).toEqual(["9PS0", "9PS0", "9PS0"]);
    expect(psychology.map(paper => paper.maximumMarks)).toEqual([90, 90, 80]);
    expect(psychology.map(paper => paper.durationMinutes)).toEqual([135, 135, 120]);
  });

  it("exposes all three Pearson Edexcel A-level Economics A 9EC0 papers", () => {
    const economics = ALEVEL_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.Economics ?? [];
    expect(economics).toHaveLength(3);
    expect(economics.map(paper => paper.specificationCode)).toEqual(["9EC0", "9EC0", "9EC0"]);
    expect(economics.map(paper => paper.maximumMarks)).toEqual([100, 100, 100]);
    expect(economics.map(paper => paper.durationMinutes)).toEqual([120, 120, 120]);
  });

  it("exposes both AQA A-level Geography 7037 written papers", () => {
    const geography = ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.Geography ?? [];
    expect(geography).toHaveLength(2);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["7037", "7037"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([120, 120]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([150, 150]);
  });

  it("exposes all three Pearson Edexcel A-level Geography 9GE0 written papers", () => {
    const geography = ALEVEL_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.Geography ?? [];
    expect(geography).toHaveLength(3);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["9GE0", "9GE0", "9GE0"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([105, 105, 70]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([135, 135, 135]);
    expect(geography.map(paper => getMockBlueprintMaximumMarks(paper))).toEqual([105, 105, 70]);

    const paper1Landscape = geography[0].optionalQuestionGroups?.[0];
    expect(paper1Landscape?.questionSets?.map(set => set.map(id => geography[0].questions.find(q => q.id === id)?.marks))).toEqual([
      [6, 6, 8, 20],
      [6, 6, 8, 20],
    ]);

    const paper2Places = geography[1].optionalQuestionGroups?.[0];
    const paper2GlobalDevelopment = geography[1].optionalQuestionGroups?.[1];
    expect(paper2Places?.questionSets?.map(set => set.map(id => geography[1].questions.find(q => q.id === id)?.marks))).toEqual([
      [3, 6, 6, 20],
      [3, 6, 6, 20],
    ]);
    expect(paper2GlobalDevelopment?.questionSets?.map(set => set.map(id => geography[1].questions.find(q => q.id === id)?.marks))).toEqual([
      [4, 6, 8, 20],
      [4, 6, 8, 20],
    ]);
    expect(geography[2].questions.map(q => q.marks)).toEqual([4, 2, 2, 4, 8, 8, 18, 24]);
    expect(geography[2].topics).toContain("Players");
    expect(geography[2].topics).toContain("Attitudes and actions");
    expect(geography[2].topics).toContain("Futures and uncertainties");
  });

  it("exposes all three OCR A-level Geography H481 written papers and every optional route", () => {
    const geography = ALEVEL_FULL_MOCKS_BY_BOARD.OCR?.Geography ?? [];
    expect(geography).toHaveLength(3);
    expect(geography.map(paper => paper.specificationCode)).toEqual(["H481", "H481", "H481"]);
    expect(geography.map(paper => paper.maximumMarks)).toEqual([66, 66, 108]);
    expect(geography.map(paper => paper.durationMinutes)).toEqual([90, 90, 150]);
    expect(geography.map(paper => getMockBlueprintMaximumMarks(paper))).toEqual([66, 66, 108]);

    const physical = geography[0];
    const landscapeChoice = physical.optionalQuestionGroups?.[0];
    expect(landscapeChoice?.requiredCount).toBe(5);
    expect(landscapeChoice?.questionSets?.map(set => set.map(id => physical.questions.find(q => q.id === id)?.marks))).toEqual([
      [8, 2, 4, 3, 16],
      [8, 2, 4, 3, 16],
      [8, 2, 4, 3, 16],
    ]);
    expect(physical.questions.filter(q => q.id.startsWith("ocr-alevel-geo-p1-q4")).map(q => q.marks)).toEqual([4, 3, 10, 16]);

    const human = geography[1];
    expect(human.questions.filter(q => q.id.startsWith("ocr-alevel-geo-p2-q1")).map(q => q.marks)).toEqual([3, 8, 6, 16]);
    expect(human.optionalQuestionGroups?.[0].questionSets?.map(set => set.map(id => human.questions.find(q => q.id === id)?.marks))).toEqual([
      [2, 3, 4, 8],
      [2, 3, 4, 8],
    ]);
    expect(human.optionalQuestionGroups?.[1].questionSets?.map(set => set.map(id => human.questions.find(q => q.id === id)?.marks))).toEqual([
      [16],
      [16],
    ]);

    const debates = geography[2];
    expect(debates.optionalQuestionGroups?.[0].questionSets).toHaveLength(10);
    expect(debates.optionalQuestionGroups?.[0].requiredCount).toBe(8);
    expect(debates.optionalQuestionGroups?.[0].questionSets?.every(set =>
      set.length === 8 && set.reduce((sum, id) => sum + (debates.questions.find(q => q.id === id)?.marks ?? 0), 0) === 108
    )).toBe(true);
    for (const topic of ["Climate change", "Disease dilemmas", "Exploring oceans", "Future of food", "Hazardous Earth"]) {
      expect(debates.questions.filter(q => q.topic === topic)).toHaveLength(16);
    }
    for (const paper of geography) expect(paper.questionTypes.join(" ")).toContain("Separate NEA");
  });

  it("exposes all three updated AQA A-level Psychology 7182 papers", () => {
    const psychology = ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.Psychology ?? [];
    expect(psychology).toHaveLength(3);
    expect(psychology.map(paper => paper.maximumMarks)).toEqual([96, 96, 96]);
    expect(psychology.map(paper => paper.durationMinutes)).toEqual([120, 120, 120]);
  });

  it("exposes all three AQA A-level Sociology 7192 papers", () => {
    const sociology = ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.Sociology ?? [];
    expect(sociology).toHaveLength(3);
    expect(sociology.map(paper => paper.maximumMarks)).toEqual([80, 80, 80]);
    expect(sociology.map(paper => paper.durationMinutes)).toEqual([120, 120, 120]);
  });

  it("has no empty advertised board-subject collections or incorrect board mappings", () => {
    for (const [board, subjects] of Object.entries(ALEVEL_FULL_MOCKS_BY_BOARD)) {
      expect(Object.keys(subjects).length, board).toBeGreaterThan(0);
      for (const [subject, papers] of Object.entries(subjects)) {
        expect(papers.length, board + " " + subject).toBeGreaterThan(0);
        for (const paper of papers) {
          expect(paper.board, paper.id).toBe(board);
          expect(paper.subject, paper.id).toBe(subject);
        }
      }
    }
  });

  it("uses unique paper and question identifiers across the exposed A-level catalogue", () => {
    const paperIds = catalogue.map(({ paper }) => paper.id);
    expect(new Set(paperIds).size).toBe(paperIds.length);
    const questionIds = catalogue.flatMap(({ paper }) => paper.questions.map(question => question.id));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });

  it("keeps every question usable and every MCQ answer key structurally valid", () => {
    for (const { paper } of catalogue) for (const question of paper.questions) {
      expect(question.id.trim().length, question.id).toBeGreaterThan(0);
      expect(question.title.trim().length, question.id).toBeGreaterThan(0);
      expect(question.topic.trim().length, question.id).toBeGreaterThan(0);
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
      if (question.type === "mcq") {
        const expectedOptionCount = (question.id.startsWith("wjec-econ-u1-") || question.id.startsWith("eduqas-econ-c1-")) ? 5 : 4;
        expect(question.options?.length, question.id).toBe(expectedOptionCount);
        expect(question.options?.every(option => option.trim().length > 0), question.id).toBe(true);
        expect(new Set(question.options).size, question.id).toBe(expectedOptionCount);
        expect(Number.isInteger(question.correctAnswerIndex), question.id).toBe(true);
        expect(question.correctAnswerIndex, question.id).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex, question.id).toBeLessThan(question.options?.length ?? 0);
      }
    }
  });

  it("matches paper mark tariffs and validates optional routes", () => {
    for (const { paper } of catalogue) {
      expect(paper.questions.length, paper.id).toBeGreaterThan(0);
      expect(getMockBlueprintMaximumMarks(paper), paper.id).toBe(paper.maximumMarks);
      expect(getMockBlueprintQuestionCount(paper), paper.id).toBeGreaterThan(0);
      for (const group of paper.optionalQuestionGroups ?? []) {
        expect(group.id.trim().length, paper.id).toBeGreaterThan(0);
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
