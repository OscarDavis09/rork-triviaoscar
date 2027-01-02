import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS } from "./ocr-alevel-maths-h240-mocks";

describe("OCR A-level Mathematics A H240 full mock papers", () => {
  it("provides three two-hour, 100-mark papers", () => {
    expect(OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS).toHaveLength(3);
    for (const paper of OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("OCR");
      expect(paper.subject).toBe("Mathematics");
      expect(paper.specificationCode).toBe("H240");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.calculatorAllowed).toBe(true);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
    }
  });

  it("uses the required pure/statistics and pure/mechanics section split", () => {
    const statistics = OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[1];
    const mechanics = OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[2];
    expect(statistics.questions.slice(0, 5).reduce((sum, question) => sum + question.marks, 0)).toBe(50);
    expect(statistics.questions.slice(5).reduce((sum, question) => sum + question.marks, 0)).toBe(50);
    expect(mechanics.questions.slice(0, 5).reduce((sum, question) => sum + question.marks, 0)).toBe(50);
    expect(mechanics.questions.slice(5).reduce((sum, question) => sum + question.marks, 0)).toBe(50);
    expect(statistics.sourceMaterial).toHaveLength(1);
    expect(statistics.sourceMaterial?.[0].text).toContain("original illustrative values");
  });

  it("checks the exact binomial significance result in the statistics paper", () => {
    expect(OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[1].questions[9].guidance).toContain("0.0245");
    expect(OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[1].questions[9].guidance).toContain("reject H0");
  });

  it("checks selected exact results and has unique substantive questions", () => {
    const questions = OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(questions).toHaveLength(30);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 45)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 45)).toBe(true);
    expect(OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[0].questions[2].guidance).toContain("(x−3)²+(y−3.5)²=6.25");
    expect(OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS[0].questions[2].guidance).toContain("tangent y=6");
  });
});
