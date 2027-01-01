import { describe, expect, it } from "vitest";

import {
  EXAM_RACE_QUESTION_BANKS,
  getEditableExamRaceQuestionBank,
} from "./exam-race-question-banks";
import { EXAM_RACE_BANK_CATALOG } from "./exam-race-bank-catalog";
import { getVerifiedBankStatus, selectBalancedQuestionFamilySample, type ExamRaceQuestion } from "./exam-race-question-bank";

describe("editable Exam Race question-bank registry", () => {
  it("registers all 55 board-specific banks with 100 questions each", () => {
    expect(Object.keys(EXAM_RACE_QUESTION_BANKS)).toHaveLength(55);
    Object.values(EXAM_RACE_QUESTION_BANKS).forEach((bank) => {
      expect(bank).toHaveLength(100);
      bank.forEach((question) => {
        expect(question.question).toBeTruthy();
        expect(question.answers).toHaveLength(4);
        expect(question.answers.every((answer) => typeof answer === "string")).toBe(true);
        expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex).toBeLessThan(4);
        expect(question.explanation).toBeTruthy();
      });
    });
  });

  it("preserves each correct answer when rotating the balanced family sample", () => {
    const drafts = Array.from({ length: 400 }, (_, index) => {
      const family = index % 40;
      const variant = Math.floor(index / 40);
      return {
        id: `TEST-${family}-${variant}`,
        qualification: "GCSE",
        subject: "Mathematics",
        examBoard: "AQA",
        specificationCode: "8300",
        specificationVersion: "test",
        topic: `Topic ${family}`,
        subtopic: `Family ${family}`,
        tier: "Not applicable",
        difficulty: "Standard",
        questionType: "multiple-choice",
        question: `Question family ${family}, variant ${variant}?`,
        answers: ["correct answer", "wrong one", "wrong two", "wrong three"],
        correctAnswerIndex: 0,
        explanation: "The first option is the correct answer.",
        learningObjective: `Objective ${family}`,
        specificationReference: `Reference ${family}`,
        originalityChecked: true,
      } as ExamRaceQuestion;
    });
    const sample = selectBalancedQuestionFamilySample(drafts, 40, 10);
    expect(sample).toHaveLength(100);
    sample.forEach((question) => {
      expect(question.answers[question.correctAnswerIndex]).toBe("correct answer");
    });
  });

  it("samples all 40 question families in the generated GCSE maths and English Language banks", () => {
    const keys = [
      "gcse-maths-aqa-8300",
      "gcse-maths-pearson-1ma1",
      "ocr-gcse-maths-j560",
      "aqa-gcse-english-language-8700",
      "ocr-gcse-english-language-j351",
      "pearson-gcse-english-language-1en0",
      "pearson-gcse-english-language-1en2",
    ];
    for (const key of keys) {
      const bank = EXAM_RACE_QUESTION_BANKS[key]!;
      const familyKey = (question: typeof bank[number]) =>
        [question.topic, question.subtopic, question.learningObjective, question.specificationReference].join("|");
      const counts = new Map<string, number>();
      for (const question of bank) {
        const family = familyKey(question);
        counts.set(family, (counts.get(family) ?? 0) + 1);
      }
      expect(counts.size, key).toBe(40);
      expect([...counts.values()].filter((count) => count === 2)).toHaveLength(20);
      expect([...counts.values()].filter((count) => count === 3)).toHaveLength(20);
    }
  });

  it("releases only banks mapped to one confirmed specification route", () => {
    const released = EXAM_RACE_BANK_CATALOG.filter((entry) => entry.status === "ready");
    for (const entry of released) {
      const matchingBanks = Object.values(EXAM_RACE_QUESTION_BANKS).filter((bank) =>
        bank[0]?.qualification === entry.qualification &&
        bank[0]?.subject === entry.subject &&
        bank[0]?.examBoard === entry.examBoard,
      );
      expect(matchingBanks.length, `${entry.qualification} ${entry.subject} ${entry.examBoard}`).toBeGreaterThan(0);
      for (const bank of matchingBanks) {
        expect(bank).toHaveLength(100);
        const codes = new Set(bank.map((question) => question.specificationCode));
        expect(codes.size).toBe(1);
        const code = [...codes][0]!;
        expect(entry.specificationCodes).toContain(code);
        expect(code.includes("/") || code.includes(",") || code.includes(";")).toBe(false);
        expect(getVerifiedBankStatus(bank, entry)).toMatchObject({
          total: 100, unique: 100, uniqueQuestionText: 100, verified: 100, ready: true,
        });
      }
    }
  });

  it("does not release the nine banks that currently combine separate specification routes", () => {
    const heldBack = EXAM_RACE_BANK_CATALOG.filter((entry) => entry.status === "in-progress");
    expect(heldBack).toHaveLength(9);
    for (const entry of heldBack) {
      const matchingBanks = Object.values(EXAM_RACE_QUESTION_BANKS).filter((bank) =>
        bank[0]?.qualification === entry.qualification &&
        bank[0]?.subject === entry.subject &&
        bank[0]?.examBoard === entry.examBoard,
      );
      expect(matchingBanks.length).toBeGreaterThan(0);
      expect(matchingBanks.every((bank) =>
        bank.every((question) => question.specificationCode.includes("/")),
      )).toBe(true);
    }
  });

  it("uses valid edited wording and answer data", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const edited = original.map((question, index) => index === 0
      ? { ...question, question: "Editor test question", explanation: "Editor test explanation" }
      : question);

    const result = getEditableExamRaceQuestionBank(key, { [key]: edited });
    expect(result?.[0]?.question).toBe("Editor test question");
    expect(result?.[0]?.explanation).toBe("Editor test explanation");
  });

  it("merges sparse saved edits over the unchanged bank", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const sparse = original.map((_, index) => index === 0 ? { question: "Sparse saved edit" } : null);
    const result = getEditableExamRaceQuestionBank(key, { [key]: sparse });
    expect(result?.[0]?.question).toBe("Sparse saved edit");
    expect(result?.[1]?.question).toBe(original[1]?.question);
  });

  it("falls back to the original bank if an edited question is malformed", () => {
    const key = Object.keys(EXAM_RACE_QUESTION_BANKS)[0]!;
    const original = EXAM_RACE_QUESTION_BANKS[key]!;
    const malformed = original.map((question, index) => index === 0
      ? { ...question, answers: ["Only one option"], correctAnswerIndex: 9 }
      : question);

    expect(getEditableExamRaceQuestionBank(key, { [key]: malformed })).toBe(original);
  });
});
