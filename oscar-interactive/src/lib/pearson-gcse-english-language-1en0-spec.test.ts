import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC } from "./pearson-gcse-english-language-1en0-spec";

describe("Pearson GCSE English Language 1EN0 specification map", () => {
  it("identifies the correct untiered qualification", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC).toMatchObject({
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "Pearson Edexcel",
      specificationCode: "1EN0",
      specificationVersion: "Issue 6, August 2024",
    });
  });

  it("records the two papers and their weighting, duration and marks", () => {
    const papers = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC.assessments;
    expect(papers.paper1).toMatchObject({ code: "1EN0/01", durationMinutes: 105, marks: 64, weightingPercent: 40 });
    expect(papers.paper2).toMatchObject({ code: "1EN0/02", durationMinutes: 125, marks: 96, weightingPercent: 60 });
    expect(papers.paper1.reading.questionMarks.reduce((a, b) => a + b, 0)).toBe(24);
    expect(papers.paper2.reading.questionMarks.reduce((a, b) => a + b, 0)).toBe(56);
    expect(papers.paper1.reading.marks + papers.paper1.writing.marks).toBe(64);
    expect(papers.paper2.reading.marks + papers.paper2.writing.marks).toBe(96);
  });

  it("distinguishes 19th-century fiction from linked modern non-fiction", () => {
    const papers = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC.assessments;
    expect(papers.paper1.reading.source).toContain("19th-century fiction");
    expect(papers.paper1.writing.linkedToReadingTheme).toBe(true);
    expect(papers.paper2.reading.sources[0]).toContain("20th- or 21st-century non-fiction");
    expect(papers.paper2.writing.permittedTextTypes).toContain("Review");
  });

  it("keeps spoken language as a separate zero-weighted endorsement", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC.assessments.spokenLanguage).toMatchObject({
      weightingPercent: 0,
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction", "Not Classified"],
    });
  });

  it("checks the published assessment-objective weightings, allowing for rounding", () => {
    const ao = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC.assessmentObjectives;
    const total = Object.values(ao).reduce((sum, objective) => sum + objective.weightingPercent, 0);
    expect(total).toBeCloseTo(100, 0);
    expect(total).toBe(100.1);
  });
});
