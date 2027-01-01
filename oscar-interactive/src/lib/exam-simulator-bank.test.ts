import { describe, expect, it } from "vitest";
import {
  buildExamSimulatorQuestionSet,
  getVerifiedExamSimulatorBank,
} from "./exam-simulator-bank";

describe("Exam Simulator verified paper banks", () => {
  it("only exposes complete, verified specification banks", () => {
    const biology = getVerifiedExamSimulatorBank("GCSE", "AQA", "Biology");
    expect(biology).not.toBeNull();
    expect(biology?.specificationCode).toBe("8461");
    expect(biology?.questions).toHaveLength(100);

    expect(getVerifiedExamSimulatorBank("GCSE", "CCEA", "Biology")).toBeNull();
    expect(getVerifiedExamSimulatorBank("A-level", "AQA", "Business")).toBeNull();
  });

  it("builds three deterministic, non-overlapping 30-question sets", () => {
    const bank = getVerifiedExamSimulatorBank("GCSE", "AQA", "Biology");
    expect(bank).not.toBeNull();
    if (!bank) return;

    const first = buildExamSimulatorQuestionSet(bank, "Not applicable", 1);
    const second = buildExamSimulatorQuestionSet(bank, "Not applicable", 2);
    const third = buildExamSimulatorQuestionSet(bank, "Not applicable", 3);
    expect(first).toHaveLength(30);
    expect(second).toHaveLength(30);
    expect(third).toHaveLength(30);

    const ids = [...first!, ...second!, ...third!].map((question) => question.id);
    expect(new Set(ids).size).toBe(90);
    expect(buildExamSimulatorQuestionSet(bank, "Not applicable", 1)?.map((q) => q.id))
      .toEqual(first?.map((q) => q.id));
  });

  it("rejects invalid paper numbers and insufficient tier pools", () => {
    const bank = getVerifiedExamSimulatorBank("GCSE", "AQA", "Biology");
    expect(bank).not.toBeNull();
    if (!bank) return;
    expect(buildExamSimulatorQuestionSet(bank, "Not applicable", 0)).toBeNull();
    expect(buildExamSimulatorQuestionSet(bank, "Not applicable", 4)).toBeNull();
    expect(buildExamSimulatorQuestionSet(bank, "Not applicable", 1, 101)).toBeNull();
  });

  it("keeps each generated item answerable and traceable to a specification", () => {
    const bank = getVerifiedExamSimulatorBank("A-level", "AQA", "Biology");
    expect(bank).not.toBeNull();
    if (!bank) return;
    const paper = buildExamSimulatorQuestionSet(bank, "Not applicable", 1);
    expect(paper).toHaveLength(30);
    for (const question of paper!) {
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
      expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswerIndex).toBeLessThan(4);
      expect(question.specificationCode).toBe("7402");
      expect(question.specificationReference.length).toBeGreaterThan(0);
    }
  });
});
