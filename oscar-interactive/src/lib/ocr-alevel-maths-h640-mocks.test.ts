import { describe, expect, it } from "vitest";
import { OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS } from "./ocr-alevel-maths-h640-mocks";

describe("OCR A-level Mathematics B (MEI) H640 full mock papers", () => {
  it("matches all three paper timings and mark totals", () => {
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS.map(paper => paper.maximumMarks)).toEqual([100, 100, 75]);
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS.every(paper => paper.durationMinutes === 120)).toBe(true);
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS.every(paper => paper.specificationCode === "H640" && paper.board === "OCR")).toBe(true);
    for (const paper of OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS) {
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(paper.maximumMarks);
    }
  });

  it("includes applied mechanics/statistics content in the first two papers", () => {
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS[0].topics).toContain("Mechanics");
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS[1].topics).toContain("Statistics");
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS[1].sourceMaterial).toHaveLength(1);
    expect(OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS[1].sourceMaterial?.[0].text).toContain("not OCR's prescribed large data set");
  });

  it("preserves the 60-mark pure and 15-mark comprehension structure of Paper 3", () => {
    const paper = OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS[2];
    expect(paper.questions.slice(0, 6).reduce((sum, question) => sum + question.marks, 0)).toBe(60);
    expect(paper.questions.slice(6).reduce((sum, question) => sum + question.marks, 0)).toBe(15);
    expect(paper.questions.slice(6).every(question => question.topic === "Mathematical comprehension")).toBe(true);
    expect(paper.sourceMaterial).toHaveLength(1);
  });

  it("has unique IDs and substantial prompts and marking guidance", () => {
    const questions = OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(questions).toHaveLength(29);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 40)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 40)).toBe(true);
  });
});
