import { describe, expect, it } from "vitest";
import { buildExamResultCsv } from "./exam-simulator-export";

describe("exam result CSV export", () => {
  it("includes paper metadata and a question-by-question marking record", () => {
    const csv = buildExamResultCsv({
      paperTitle: "Biology · Paper 1",
      board: "Pearson Edexcel",
      subject: "Biology",
      specificationCode: "1BI0/1H",
      tier: "Higher",
      durationMinutes: 105,
      maximumMarks: 100,
      awardedMarks: 76,
      percentage: 76,
    }, [{
      number: 1,
      title: "Question 1",
      topic: "Cells",
      prompt: "Describe the function of the nucleus.",
      maximumMarks: 4,
      awardedMarks: 3,
      markingMethod: "Self-assessed",
      selfAwardedMark: 3,
      response: "It contains DNA.",
      guidance: "Explain how DNA controls cell activities.",
    }]);

    expect(csv).toContain('"Exam board","Pearson Edexcel"');
    expect(csv).toContain('"Self-assessed percentage","76%"');
    expect(csv).toContain('"Question number","Question title","Topic"');
    expect(csv).toContain('"It contains DNA."');
    expect(csv).toContain('"3"');
  });

  it("escapes commas, quotes and line breaks without breaking the CSV", () => {
    const csv = buildExamResultCsv({
      paperTitle: 'Paper "A", Section 1',
      board: "OCR",
      subject: "English Language",
      durationMinutes: 120,
      maximumMarks: 80,
      awardedMarks: 0,
      percentage: null,
    }, [{
      number: 1,
      title: "Question 1",
      topic: "Reading",
      prompt: "Explain the writer's effect.",
      maximumMarks: 4,
      awardedMarks: 0,
      markingMethod: "Unanswered",
      response: 'First line, then "quoted" words\nSecond line',
      guidance: "Use evidence, then explain the effect.",
    }]);

    expect(csv).toContain('"Paper ""A"", Section 1"');
    expect(csv).toContain('"First line, then ""quoted"" words\nSecond line"');
    expect(csv).toContain('"Self-assessed percentage","Not yet available"');
  });

  it("neutralises spreadsheet formulas in student-entered text", () => {
    const csv = buildExamResultCsv({
      paperTitle: "Practice",
      board: "AQA",
      subject: "Business",
      durationMinutes: 105,
      maximumMarks: 90,
      awardedMarks: 0,
      percentage: null,
    }, [{
      number: 1,
      title: "Question 1",
      topic: "Finance",
      prompt: "Give one example.",
      maximumMarks: 2,
      awardedMarks: 0,
      markingMethod: "Unanswered",
      response: "=HYPERLINK(\"https://example.com\")",
      guidance: "+1 for a valid example.",
    }]);

    expect(csv).toContain("'=HYPERLINK");
    expect(csv).toContain("'+1 for a valid example.");
  });
});
