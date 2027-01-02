import { describe, expect, it } from "vitest";
import { OCR_GCSE_PSYCHOLOGY_J203_MOCKS } from "./ocr-gcse-psychology-j203-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Psychology J203 mock components", () => {
  it("registers both compulsory 90-mark, 90-minute components", () => {
    expect(OCR_GCSE_PSYCHOLOGY_J203_MOCKS.map(paper => paper.specificationCode)).toEqual(["J203/01", "J203/02"]);
    expect(OCR_GCSE_PSYCHOLOGY_J203_MOCKS.every(paper => paper.durationMinutes === 90 && paper.maximumMarks === 90)).toBe(true);
    expect(OCR_GCSE_PSYCHOLOGY_J203_MOCKS.every(paper => paper.tier === "Not applicable")).toBe(true);
    expect(OCR_GCSE_PSYCHOLOGY_J203_MOCKS.every(paper => getMockBlueprintMaximumMarks(paper) === 90)).toBe(true);
  });

  it("covers the component-specific topics and includes research methods on both papers", () => {
    const [one, two] = OCR_GCSE_PSYCHOLOGY_J203_MOCKS;
    expect(one.topics).toEqual(expect.arrayContaining(["Criminal psychology", "Development", "Psychological problems", "Research methods"]));
    expect(two.topics).toEqual(expect.arrayContaining(["Social influence", "Memory", "Sleep and dreaming", "Research methods"]));
    expect(one.questions.some(question => question.topic === "Research methods")).toBe(true);
    expect(two.questions.some(question => question.topic === "Research methods")).toBe(true);
  });

  it("has unique question identifiers, substantive guidance and question marks totalling 90", () => {
    const questions = OCR_GCSE_PSYCHOLOGY_J203_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    for (const paper of OCR_GCSE_PSYCHOLOGY_J203_MOCKS) {
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(90);
      expect(paper.questions.every(question => question.guidance.length > 50)).toBe(true);
      expect(paper.sourceMaterial?.every(source => source.text.length > 250)).toBe(true);
    }
  });
});
