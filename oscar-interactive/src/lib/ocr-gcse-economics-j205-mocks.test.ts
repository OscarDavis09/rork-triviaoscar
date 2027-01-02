import { describe, expect, it } from "vitest";
import { OCR_GCSE_ECONOMICS_J205_MOCKS } from "./ocr-gcse-economics-j205-mocks";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Economics J205 full mock papers", () => {
  it("exposes both compulsory 80-mark, 90-minute components", () => {
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS).toHaveLength(2);
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS.map(p => p.specificationCode)).toEqual(["J205", "J205"]);
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS.map(p => p.maximumMarks)).toEqual([80, 80]);
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS.map(p => p.durationMinutes)).toEqual([90, 90]);
    for (const paper of OCR_GCSE_ECONOMICS_J205_MOCKS) {
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Economics");
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(paper.sourceMaterial).toHaveLength(3);
    }
  });

  it("matches OCR's 20-MCQ and three-case-study paper architecture", () => {
    for (const paper of OCR_GCSE_ECONOMICS_J205_MOCKS) {
      const mcqs = paper.questions.filter(q => q.type === "mcq");
      const written = paper.questions.filter(q => q.type !== "mcq");
      expect(mcqs).toHaveLength(20);
      expect(mcqs.reduce((sum, q) => sum + q.marks, 0)).toBe(20);
      expect(written).toHaveLength(12);
      expect(written.reduce((sum, q) => sum + q.marks, 0)).toBe(60);
      for (const caseNumber of [1, 2, 3]) {
        const caseQuestions = written.filter(q => q.id.includes(`-c${caseNumber}-`));
        expect(caseQuestions.map(q => q.marks)).toEqual([2, 4, 6, 8]);
        expect(caseQuestions.reduce((sum, q) => sum + q.marks, 0)).toBe(20);
      }
    }
  });

  it("pins all numerical answers and MCQ answer-key validity", () => {
    const questions = OCR_GCSE_ECONOMICS_J205_MOCKS.flatMap(p => p.questions);
    const guidance = (id: string) => questions.find(q => q.id === id)?.guidance ?? "";
    expect(guidance("ocr-j205-p1-mcq08")).toContain("2");
    expect(guidance("ocr-j205-p1-c1-q3")).toContain("15%");
    expect(guidance("ocr-j205-p1-c2-q3")).toContain("£600");
    expect(guidance("ocr-j205-p1-c3-q3")).toContain("£824");
    expect(guidance("ocr-j205-p2-mcq17")).toContain("£20bn");
    expect(guidance("ocr-j205-p2-c1-q3")).toContain("5%");
    expect(guidance("ocr-j205-p2-c2-q3")).toContain("£200,000");
    expect(guidance("ocr-j205-p2-c3-q3")).toContain("3%");
    for (const question of questions.filter(q => q.type === "mcq")) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswerIndex).toBeLessThan(4);
    }
    expect(new Set(questions.map(q => q.id)).size).toBe(questions.length);
  });

  it("covers both specification components and is registered for student selection", () => {
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS[0].topics).toEqual(expect.arrayContaining([
      "Introduction to economics", "The basic economic problem", "The role of markets and money", "Financial markets",
    ]));
    expect(OCR_GCSE_ECONOMICS_J205_MOCKS[1].topics).toEqual(expect.arrayContaining([
      "Economic objectives and the role of government", "Government policies", "International trade and the global economy", "Globalisation",
    ]));
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Economics).toHaveLength(2);
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Economics?.map(p => p.specificationCode)).toEqual(["J205", "J205"]);
  });
});
