import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC } from "./pearson-gcse-english-language-1en2-spec";

describe("Pearson GCSE English Language 2.0 1EN2 specification map", () => {
  it("identifies 1EN2 as a separate Pearson qualification route", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC).toMatchObject({
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "Pearson Edexcel",
      specificationCode: "1EN2",
      specificationVersion: "Issue 3, October 2025",
    });
  });

  it("records two equally weighted 80-mark, 115-minute papers", () => {
    const papers = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC.assessments;
    expect(papers.paper1).toMatchObject({ code: "1EN2/01", durationMinutes: 115, marks: 80, weightingPercent: 50 });
    expect(papers.paper2).toMatchObject({ code: "1EN2/02", durationMinutes: 115, marks: 80, weightingPercent: 50 });
    expect(papers.paper1.reading.marks + papers.paper1.writing.marks).toBe(80);
    expect(papers.paper2.reading.marks + papers.paper2.writing.marks).toBe(80);
  });

  it("distinguishes 19th-century non-fiction from contemporary paired texts", () => {
    const papers = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC.assessments;
    expect(papers.paper1.reading.sources[0]).toContain("19th-century non-fiction");
    expect(papers.paper1.writing.permittedTextTypes).toContain("Formal email");
    expect(papers.paper2.reading.sources[0]).toContain("one fiction and one literary non-fiction");
    expect(papers.paper2.reading.includesSynthesisQuestion).toBe(true);
    expect(papers.paper2.reading.includesComparisonQuestion).toBe(true);
    expect(papers.paper2.writing.promptsMayInclude).toContain("A visual stimulus");
  });

  it("keeps spoken language as a separate endorsement", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC.assessments.spokenLanguage).toMatchObject({
      code: "1EN2/03",
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction"],
    });
  });
});
