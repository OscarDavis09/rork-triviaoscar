import { describe, expect, it } from "vitest";
import { countWords, getRemainingExamSeconds, getWrittenAssessmentStatus, markExamPaper, markExamQuestion } from "./exam-simulator-marking";

describe("Exam Simulator written-response marking", () => {
  it("marks multiple-choice responses against the stored answer key", () => {
    const question = { id: "mcq-1", marks: 2, type: "mcq", correctAnswerIndex: 2 };
    expect(markExamQuestion(question, "2")).toBe(2);
    expect(markExamQuestion(question, "1")).toBe(0);
    expect(markExamQuestion(question, "")).toBe(0);
  });

  it("awards the configured mark value for a correct multi-mark objective item", () => {
    const question = { id: "mcq-2", marks: 3, type: "mcq", correctAnswerIndex: 0 };
    expect(markExamQuestion(question, "0")).toBe(3);
    expect(markExamQuestion(question, "1")).toBe(0);
  });

  it("never guesses written marks from keywords or answer length", () => {
    const question = { id: "essay-1", marks: 12, type: "long" };
    expect(markExamQuestion(question, "A detailed answer containing many relevant words")).toBe(0);
    expect(markExamQuestion(question, "A short answer", 7)).toBe(7);
  });

  it("clamps self-awarded marks to the question maximum", () => {
    const question = { id: "written-1", marks: 6, type: "calculation" };
    expect(markExamQuestion(question, "working shown", 99)).toBe(6);
    expect(markExamQuestion(question, "working shown", -2)).toBe(0);
    expect(markExamQuestion(question, "working shown", 3.8)).toBe(3);
  });

  it("does not publish a percentage while written responses remain unassessed", () => {
    const questions = [
      { id: "a", marks: 1, type: "mcq", correctAnswerIndex: 1 },
      { id: "b", marks: 9, type: "long" },
    ];
    expect(markExamPaper(questions, { a: "1", b: "A written response" }))
      .toEqual({ awarded: 1, maximum: 10, assessedMaximum: 1, percentage: null });
  });


  it("treats unanswered written questions as zero when a timed paper is submitted", () => {
    const questions = [
      { id: "a", marks: 2, type: "mcq", correctAnswerIndex: 0 },
      { id: "b", marks: 8, type: "long" },
    ];
    expect(markExamPaper(questions, { a: "0", b: "" }))
      .toEqual({ awarded: 2, maximum: 10, assessedMaximum: 10, percentage: 20 });
  });

  it("does not count invalid self-assessment values as assessed marks", () => {
    const questions = [{ id: "essay", marks: 10, type: "long" }];
    expect(markExamPaper(questions, { essay: "A response" }, { essay: Number.NaN }))
      .toEqual({ awarded: 0, maximum: 10, assessedMaximum: 0, percentage: null });
    expect(markExamPaper(questions, { essay: "A response" }, { essay: Number.POSITIVE_INFINITY }))
      .toEqual({ awarded: 0, maximum: 10, assessedMaximum: 0, percentage: null });
  });

  it("calculates saved paper totals and percentages consistently", () => {
    const questions = [
      { id: "a", marks: 1, type: "mcq", correctAnswerIndex: 1 },
      { id: "b", marks: 9, type: "long" },
    ];
    expect(markExamPaper(questions, { a: "1", b: "A written response" }, { b: 6 }))
      .toEqual({ awarded: 7, maximum: 10, assessedMaximum: 10, percentage: 70 });
  });
});

describe("Exam Simulator response word count", () => {
  it("counts words in written responses and handles empty input", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("   \n  ")).toBe(0);
    expect(countWords("one two three")).toBe(3);
    expect(countWords("  one\n two   three ")).toBe(3);
    expect(countWords("one, two!")).toBe(2);
  });
});

describe("Exam Simulator deadline timing", () => {
  it("rounds up partial seconds and never returns negative time", () => {
    expect(getRemainingExamSeconds(12_500, 10_000)).toBe(3);
    expect(getRemainingExamSeconds(10_999, 10_000)).toBe(1);
    expect(getRemainingExamSeconds(9_999, 10_000)).toBe(0);
  });
});

describe("written-response assessment status", () => {
  it("distinguishes unanswered, awaiting assessment and self-assessed responses", () => {
    expect(getWrittenAssessmentStatus("")).toBe("unanswered");
    expect(getWrittenAssessmentStatus("   ")).toBe("unanswered");
    expect(getWrittenAssessmentStatus("A response")).toBe("awaiting-self-assessment");
    expect(getWrittenAssessmentStatus("A response", 0)).toBe("self-assessed");
  });
});
