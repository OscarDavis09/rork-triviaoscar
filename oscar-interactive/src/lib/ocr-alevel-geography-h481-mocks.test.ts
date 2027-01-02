import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./ocr-alevel-geography-h481-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("OCR A-level Geography H481 full mock papers", () => {
  it("contains the three written components with the correct marks and durations", () => {
    expect(OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS).toHaveLength(3);
    const expected = [{ marks: 66, minutes: 90 }, { marks: 66, minutes: 90 }, { marks: 108, minutes: 150 }];
    for (const [index, paper] of OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS.entries()) {
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("H481");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      expect(paper.questionTypes.join(" ")).toContain("Separate NEA");
    }
  });

  it("provides three complete 33-mark landscape options in Physical Systems", () => {
    const paper = OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS[0];
    const group = paper.optionalQuestionGroups?.[0];
    expect(group?.requiredCount).toBe(5);
    expect(group?.questionSets).toHaveLength(3);
    expect(group?.questionSets?.map(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0))).toEqual([33, 33, 33]);
    expect(paper.questions.filter(q => q.topic === "Coastal landscapes")).toHaveLength(5);
    expect(paper.questions.filter(q => q.topic === "Glaciated landscapes")).toHaveLength(5);
    expect(paper.questions.filter(q => q.topic === "Dryland landscapes")).toHaveLength(5);
    expect(paper.questions.filter(q => q.id.startsWith("ocr-alevel-geo-p1-q4")).map(q => q.marks)).toEqual([4, 3, 10, 16]);
  });

  it("models both independent Human Interactions choices with the correct option tariffs", () => {
    const paper = OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS[1];
    expect(paper.questions.filter(q => q.id.startsWith("ocr-alevel-geo-p2-q1")).map(q => q.marks)).toEqual([3, 8, 6, 16]);
    const systems = paper.optionalQuestionGroups?.[0];
    const governance = paper.optionalQuestionGroups?.[1];
    expect(systems?.questionSets?.map(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0))).toEqual([17, 17]);
    expect(governance?.questionSets?.map(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0))).toEqual([16, 16]);
    expect(systems?.questionSets?.map(set => set.map(id => paper.questions.find(q => q.id === id)?.marks))).toEqual([
      [2, 3, 4, 8],
      [2, 3, 4, 8],
    ]);
  });

  it("offers every combination of two of the five Geographical Debates topics", () => {
    const paper = OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS[2];
    const group = paper.optionalQuestionGroups?.[0];
    expect(group?.requiredCount).toBe(8);
    expect(group?.questionSets).toHaveLength(10);
    expect(group?.questionSets?.every(set => set.length === 8)).toBe(true);
    expect(group?.questionSets?.every(set => set.reduce((sum, id) => sum + (paper.questions.find(q => q.id === id)?.marks ?? 0), 0) === 108)).toBe(true);
    expect(getMockBlueprintQuestionCount(paper)).toBe(8);
    expect(paper.questions).toHaveLength(80);
    const firstSet = group?.questionSets?.[0] ?? [];
    expect(firstSet.map(id => paper.questions.find(q => q.id === id)?.marks)).toEqual([3, 3, 6, 6, 12, 12, 33, 33]);
    expect(new Set(paper.questions.map(q => q.id)).size).toBe(80);
    const selected = selectMockBlueprintQuestions(paper, { [group!.id]: firstSet });
    expect(selected?.map(q => q.marks)).toEqual([3, 3, 6, 6, 12, 12, 33, 33]);
  });

  it("pins statistical calculation guidance and unique identifiers", () => {
    const all = OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS.flatMap(paper => paper.questions);
    const guidance = (id: string) => all.find(q => q.id.startsWith(id))?.guidance ?? "";
    expect(guidance("ocr-alevel-geo-p1-q1b-i")).toContain("4.0 m");
    expect(guidance("ocr-alevel-geo-p1-q1b-ii")).toContain("1.35 m");
    expect(guidance("ocr-alevel-geo-p1-q2b-i")).toContain("6.0 cm");
    expect(guidance("ocr-alevel-geo-p1-q2b-ii")).toContain("2.45 cm");
    expect(guidance("ocr-alevel-geo-p1-q3b-i")).toContain("5.0 knots");
    expect(guidance("ocr-alevel-geo-p1-q3b-ii")).toContain("2.83 knots");
    expect(guidance("ocr-alevel-geo-p3-climate-q1")).toContain("420 ppm");
    expect(guidance("ocr-alevel-geo-p3-disease-q1")).toContain("220 cases");
    expect(guidance("ocr-alevel-geo-p3-oceans-q1")).toContain("42%");
    expect(guidance("ocr-alevel-geo-p3-food-q1")).toContain("2,900 kcal");
    expect(guidance("ocr-alevel-geo-p3-hazards-q1")).toContain("$3.2 billion");
    const ids = all.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS) {
      for (const question of paper.questions) {
        expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });
});
