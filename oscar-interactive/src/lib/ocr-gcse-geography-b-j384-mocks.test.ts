import { describe, expect, it } from "vitest";
import { OCR_GCSE_GEOGRAPHY_B_MOCKS } from "./ocr-gcse-geography-b-j384-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Geography B J384 current-specification mock papers", () => {
  it("contains all three compulsory components with the current 2027-assessment timings and marks", () => {
    expect(OCR_GCSE_GEOGRAPHY_B_MOCKS).toHaveLength(3);
    const expected = [{ marks: 70, minutes: 90 }, { marks: 70, minutes: 90 }, { marks: 60, minutes: 90 }];
    for (const [index, paper] of OCR_GCSE_GEOGRAPHY_B_MOCKS.entries()) {
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("J384");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(paper.optionalQuestionGroups ?? []).toHaveLength(0);
      expect(paper.questions.reduce((sum, question) => sum + (question.spagMarks ?? 0), 0)).toBe(3);
    }
  });

  it("covers all eight compulsory topics and both physical and human fieldwork components", () => {
    expect(OCR_GCSE_GEOGRAPHY_B_MOCKS[0].topics).toEqual([
      "Global hazards", "Changing climate", "Distinctive landscapes", "Sustaining ecosystems",
      "Physical geography fieldwork", "Geographical skills",
    ]);
    expect(OCR_GCSE_GEOGRAPHY_B_MOCKS[1].topics).toEqual([
      "Urban futures", "Dynamic development", "UK in the 21st century", "Resource reliance",
      "Human geography fieldwork", "Geographical skills",
    ]);
    expect(OCR_GCSE_GEOGRAPHY_B_MOCKS[0].questions.filter(q => q.topic === "Physical geography fieldwork")).toHaveLength(2);
    expect(OCR_GCSE_GEOGRAPHY_B_MOCKS[1].questions.filter(q => q.topic === "Human geography fieldwork")).toHaveLength(2);
    for (const paper of OCR_GCSE_GEOGRAPHY_B_MOCKS.slice(0, 2)) {
      for (const topic of paper.topics.slice(0, 4)) {
        expect(paper.questions.some(question => question.topic === topic), topic).toBe(true);
      }
    }
    const developmentGuidance = OCR_GCSE_GEOGRAPHY_B_MOCKS[1].questions.find(q => q.id === "ocr-ggeo-b-p2-q5")?.guidance ?? "";
    expect(developmentGuidance).toContain("debt relief");
    expect(developmentGuidance).toContain("dependency");
  });

  it("matches the 70-mark component structures and includes SPaG within each paper tariff", () => {
    for (const paper of OCR_GCSE_GEOGRAPHY_B_MOCKS.slice(0, 2)) {
      expect(paper.questions.map(q => q.marks)).toEqual([1, 6, 8, 1, 6, 8, 1, 6, 8, 1, 6, 8, 6, 4]);
      expect(paper.questions.reduce((sum, q) => sum + q.marks, 0)).toBe(70);
      expect(paper.questions.filter(q => q.spagMarks === 3)).toHaveLength(1);
    }
  });

  it("matches the 60-mark synoptic decision-making exercise and current 6-/12-mark extended tariffs", () => {
    const paper = OCR_GCSE_GEOGRAPHY_B_MOCKS[2];
    expect(paper.questions.map(q => q.marks)).toEqual([6, 6, 6, 6, 6, 6, 12, 12]);
    expect(paper.questions.reduce((sum, q) => sum + q.marks, 0)).toBe(60);
    expect(paper.questions.filter(q => q.topic === "Decision-making exercise")).toHaveLength(4);
    expect(paper.questions.find(q => q.id === "ocr-ggeo-b-p3-q8")?.spagMarks).toBe(3);
    expect(paper.questions.some(q => q.type === "calculation")).toBe(true);
  });

  it("pins exact numerical answers and unique question identifiers", () => {
    const all = OCR_GCSE_GEOGRAPHY_B_MOCKS.flatMap(paper => paper.questions);
    const guidance = (id: string) => all.find(q => q.id === id)?.guidance ?? "";
    expect(guidance("ocr-ggeo-b-p3-q1")).toContain("3.6 km");
    expect(guidance("ocr-ggeo-b-p3-q2")).toContain("1,600 visitors per day");
    expect(guidance("ocr-ggeo-b-p3-q2")).toContain("900 visitors");
    expect(guidance("ocr-ggeo-b-p3-q3")).toContain("60%");
    expect(guidance("ocr-ggeo-b-p1-q12")).toContain("95");
    expect(guidance("ocr-ggeo-b-p2-q6")).toContain("three relevant SDGs");
    const ids = all.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of OCR_GCSE_GEOGRAPHY_B_MOCKS) {
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for (const source of paper.sourceMaterial ?? []) expect(source.text.trim().length).toBeGreaterThan(50);
      for (const question of paper.questions) {
        expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });
});
