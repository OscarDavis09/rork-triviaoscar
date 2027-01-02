import { describe, expect, it } from "vitest";
import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";
import { AQA_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./aqa-alevel-maths-7357-mocks";
import { AQA_ALEVEL_SCIENCE_FULL_MOCKS } from "./aqa-alevel-science-mocks";
import { AQA_ALEVEL_ENGLISH_FULL_MOCKS } from "./aqa-alevel-english-mocks";
import { AQA_ALEVEL_BUSINESS_FULL_MOCKS } from "./aqa-alevel-business-7132-mocks";
import { CCEA_ALEVEL_BUSINESS_MOCKS } from "./ccea-alevel-business-studies-3210-mocks";
import { CCEA_ALEVEL_BIOLOGY_MOCKS } from "./ccea-alevel-biology-mocks";
import { CCEA_ALEVEL_CHEMISTRY_MOCKS } from "./ccea-alevel-chemistry-mocks";
import { PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./pearson-alevel-maths-9ma0-mocks";
import { PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS } from "./pearson-alevel-biology-9bi0-mocks";
import { PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS } from "./pearson-alevel-chemistry-physics-mocks";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./pearson-alevel-english-language-9en0-mocks";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./pearson-alevel-english-literature-9et0-mocks";
import { PEARSON_ALEVEL_BUSINESS_FULL_MOCKS } from "./pearson-alevel-business-9bs0-mocks";
import { OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS } from "./ocr-alevel-maths-h240-mocks";
import { OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS } from "./ocr-alevel-maths-h640-mocks";
import { OCR_ALEVEL_SCIENCE_FULL_MOCKS } from "./ocr-alevel-science-mocks";
import { OCR_ALEVEL_ENGLISH_FULL_MOCKS } from "./ocr-alevel-english-mocks";
import { OCR_ALEVEL_BUSINESS_FULL_MOCKS } from "./ocr-alevel-business-h431-mocks";
import { WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./wjec-alevel-maths-1300qs-mocks";
import { WJEC_ALEVEL_BUSINESS_MOCKS } from "./wjec-alevel-business-mocks";
import { WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS } from "./wjec-alevel-biology-1400qs-mocks";
import { WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS } from "./wjec-alevel-chemistry-physics-1420-1410-mocks";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./wjec-alevel-english-language-1700qs-mocks";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./wjec-alevel-english-literature-1720qs-mocks";
import { EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS } from "./eduqas-alevel-physics-a420qs-mocks";
import { EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS } from "./eduqas-alevel-chemistry-a410qs-mocks";
import { EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS } from "./eduqas-alevel-biology-a400qs-mocks";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./eduqas-alevel-english-language-a700qs-mocks";
import { EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS } from "./eduqas-alevel-business-a510-mocks";

const catalogue: OriginalMockBlueprint[] = [
  ...AQA_ALEVEL_MATHEMATICS_FULL_MOCKS, ...AQA_ALEVEL_SCIENCE_FULL_MOCKS, ...AQA_ALEVEL_ENGLISH_FULL_MOCKS, ...AQA_ALEVEL_BUSINESS_FULL_MOCKS,
  ...CCEA_ALEVEL_BUSINESS_MOCKS, ...CCEA_ALEVEL_BIOLOGY_MOCKS, ...CCEA_ALEVEL_CHEMISTRY_MOCKS,
  ...PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS, ...PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS, ...PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS,
  ...PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS, ...PEARSON_ALEVEL_BUSINESS_FULL_MOCKS,
  ...OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS, ...OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS, ...OCR_ALEVEL_SCIENCE_FULL_MOCKS, ...OCR_ALEVEL_ENGLISH_FULL_MOCKS, ...OCR_ALEVEL_BUSINESS_FULL_MOCKS,
  ...WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS, ...WJEC_ALEVEL_BUSINESS_MOCKS, ...WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS, ...WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS,
  ...WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS,
  ...EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS, ...EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS, ...EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS,
  ...EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS,
];

describe("A-level full mock catalogue integrity", () => {
  it("contains registered A-level papers with complete specification metadata", () => {
    expect(catalogue.length).toBeGreaterThan(0);
    for (const paper of catalogue) {
      expect(paper.qualification, paper.id).toBe("A-level");
      expect(["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"], paper.id).toContain(paper.board);
      expect(paper.id.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.subject.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationCode.trim().length, paper.id).toBeGreaterThan(0);
      expect(paper.specificationReferenceUrl, paper.id).toMatch(/^https:\/\//);
      expect(Number.isInteger(paper.durationMinutes) && paper.durationMinutes > 0, paper.id).toBe(true);
      expect(Number.isInteger(paper.maximumMarks) && paper.maximumMarks > 0, paper.id).toBe(true);
      expect(paper.topics.length, paper.id).toBeGreaterThan(0);
      expect(paper.questionTypes.length, paper.id).toBeGreaterThan(0);
    }
  });
  it("keeps each imported collection registered to its declared exam board", () => {
    const collections: { board: string; papers: OriginalMockBlueprint[] }[] = [
      { board: "AQA", papers: [...AQA_ALEVEL_MATHEMATICS_FULL_MOCKS, ...AQA_ALEVEL_SCIENCE_FULL_MOCKS, ...AQA_ALEVEL_ENGLISH_FULL_MOCKS, ...AQA_ALEVEL_BUSINESS_FULL_MOCKS] },
      { board: "CCEA", papers: [...CCEA_ALEVEL_BUSINESS_MOCKS, ...CCEA_ALEVEL_BIOLOGY_MOCKS, ...CCEA_ALEVEL_CHEMISTRY_MOCKS] },
      { board: "Pearson Edexcel", papers: [...PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS, ...PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS, ...PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS, ...PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS, ...PEARSON_ALEVEL_BUSINESS_FULL_MOCKS] },
      { board: "OCR", papers: [...OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS, ...OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS, ...OCR_ALEVEL_SCIENCE_FULL_MOCKS, ...OCR_ALEVEL_ENGLISH_FULL_MOCKS, ...OCR_ALEVEL_BUSINESS_FULL_MOCKS] },
      { board: "WJEC", papers: [...WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS, ...WJEC_ALEVEL_BUSINESS_MOCKS, ...WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS, ...WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS, ...WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS] },
      { board: "Eduqas", papers: [...EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS, ...EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS, ...EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS, ...EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS, ...EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS] },
    ];
    for (const collection of collections) {
      expect(collection.papers.length, collection.board).toBeGreaterThan(0);
      for (const paper of collection.papers) expect(paper.board, paper.id).toBe(collection.board);
    }
  });
  it("uses unique paper and question identifiers across all A-level catalogues", () => {
    const paperIds = catalogue.map(paper => paper.id);
    expect(new Set(paperIds).size).toBe(paperIds.length);
    const questionIds = catalogue.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });
  it("keeps every question usable and every MCQ answer key structurally valid", () => {
    for (const paper of catalogue) for (const question of paper.questions) {
      expect(question.id.trim().length, question.id).toBeGreaterThan(0);
      expect(question.title.trim().length, question.id).toBeGreaterThan(0);
      expect(question.topic.trim().length, question.id).toBeGreaterThan(0);
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
      if (question.type === "mcq") {
        expect(question.options?.length, question.id).toBe(4);
        expect(question.options?.every(option => option.trim().length > 0), question.id).toBe(true);
        expect(new Set(question.options).size, question.id).toBe(4);
        expect(Number.isInteger(question.correctAnswerIndex), question.id).toBe(true);
        expect(question.correctAnswerIndex, question.id).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex, question.id).toBeLessThan(4);
      }
    }
  });
  it("matches paper mark tariffs and validates optional routes", () => {
    for (const paper of catalogue) {
      expect(paper.questions.length, paper.id).toBeGreaterThan(0);
      expect(getMockBlueprintMaximumMarks(paper), paper.id).toBe(paper.maximumMarks);
      expect(getMockBlueprintQuestionCount(paper), paper.id).toBeGreaterThan(0);
      for (const group of paper.optionalQuestionGroups ?? []) {
        expect(group.id.trim().length, paper.id).toBeGreaterThan(0);
        expect(new Set(group.questionIds).size, group.id).toBe(group.questionIds.length);
        expect(group.questionIds.every(id => paper.questions.some(question => question.id === id)), group.id).toBe(true);
        expect(Number.isInteger(group.requiredCount) && group.requiredCount > 0 && group.requiredCount <= group.questionIds.length, group.id).toBe(true);
      }
    }
  });
});
