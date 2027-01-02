import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./pearson-alevel-geography-9ge0-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level Geography 9GE0 full mock papers", () => {
  it("contains the three written papers with the correct marks, durations and calculator rules", () => {
    expect(PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS).toHaveLength(3);
    const expected = [{ marks: 105, minutes: 135 }, { marks: 105, minutes: 135 }, { marks: 70, minutes: 135 }];
    for (const [index, paper] of PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS.entries()) {
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("9GE0");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      expect(paper.questionTypes.join(" ")).toContain("Separate NEA");
    }
  });

  it("models the Paper 1 landscape option as two mutually exclusive complete 40-mark routes", () => {
    const paper = PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS[0];
    const group = paper.optionalQuestionGroups?.[0];
    expect(group?.requiredCount).toBe(4);
    expect(group?.questionSets).toHaveLength(2);
    expect(group?.questionSets?.map(set => set.map(id => paper.questions.find(q => q.id === id)?.marks))).toEqual([
      [6, 6, 8, 20],
      [6, 6, 8, 20],
    ]);
    expect(group?.questionSets?.map(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0))).toEqual([40, 40]);
    expect(paper.questions.filter(q => q.topic === "Glaciated landscapes and change")).toHaveLength(4);
    expect(paper.questions.filter(q => q.topic === "Coastal landscapes and change")).toHaveLength(4);
  });

  it("models both independent Paper 2 optional choices with equal complete bundles", () => {
    const paper = PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS[1];
    expect(paper.optionalQuestionGroups).toHaveLength(2);
    for (const [index, expected] of [[0, 35], [1, 38]] as const) {
      const group = paper.optionalQuestionGroups?.[index];
      expect(group?.requiredCount).toBe(4);
      expect(group?.questionSets).toHaveLength(2);
      expect(group?.questionSets?.every(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0) === expected)).toBe(true);
    }
    expect(paper.optionalQuestionGroups?.[0].questionSets?.map(set => set.map(id => paper.questions.find(q => q.id === id)?.marks))).toEqual([
      [3, 6, 6, 20],
      [3, 6, 6, 20],
    ]);
    expect(paper.optionalQuestionGroups?.[1].questionSets?.map(set => set.map(id => paper.questions.find(q => q.id === id)?.marks))).toEqual([
      [4, 6, 8, 20],
      [4, 6, 8, 20],
    ]);
  });

  it("matches the Paper 3 compulsory synoptic tariff and 15-minute resource-reading allowance", () => {
    const paper = PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS[2];
    expect(paper.questions.map(q => q.marks)).toEqual([4, 2, 2, 4, 8, 8, 18, 24]);
    expect(paper.questions.reduce((sum, q) => sum + q.marks, 0)).toBe(70);
    expect(paper.questionTypes.join(" ")).toContain("15 minutes");
    expect(paper.topics).toEqual(expect.arrayContaining(["Players", "Attitudes and actions", "Futures and uncertainties"]));
  });

  it("pins the key calculations and chi-squared interpretation", () => {
    const all = PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS.flatMap(paper => paper.questions);
    const guidance = (id: string) => all.find(q => q.id === id)?.guidance ?? "";
    expect(guidance("pearson-geo-p1-q1a-i")).toContain("7.1");
    expect(guidance("pearson-geo-p1-q1a-ii")).toContain("2,700");
    expect(guidance("pearson-geo-p1-q1a-iii")).toContain("3,200");
    expect(guidance("pearson-geo-p3-q2a-i")).toContain("20.0");
    expect(guidance("pearson-geo-p3-q2a-ii")).toContain("27.5");
    expect(guidance("pearson-geo-p3-q2b")).toContain("99%");
    const ids = all.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS) {
      for (const question of paper.questions) {
        expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });
});
