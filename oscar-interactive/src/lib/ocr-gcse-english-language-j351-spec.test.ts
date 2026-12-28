import { describe, expect, it } from "vitest";
import { OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC } from "./ocr-gcse-english-language-j351-spec";

describe("OCR GCSE English Language J351 specification map", () => {
  it("identifies the correct qualification", () => {
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC).toMatchObject({
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "OCR",
      specificationCode: "J351",
    });
  });

  it("records two equally weighted 80-mark, two-hour papers", () => {
    const spec = OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.assessments;
    for (const component of [spec.component01, spec.component02]) {
      expect(component.durationMinutes).toBe(120);
      expect(component.marks).toBe(80);
      expect(component.weightingPercent).toBe(50);
      expect(component.reading.marks).toBe(40);
      expect(component.writing.marks).toBe(40);
    }
  });

  it("distinguishes the non-fiction and literary-prose components", () => {
    const spec = OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.assessments;
    expect(spec.component01.reading.sourcePeriods).toEqual(["19th-century non-fiction", "20th- or 21st-century non-fiction"]);
    expect(spec.component01.writing.formAudiencePurposeSpecified).toBe(true);
    expect(spec.component02.reading.sourcePeriods).toEqual(["20th- or 21st-century prose or literary non-fiction"]);
    expect(spec.component02.writing.possibleForms).toEqual(["Narrative", "Descriptive", "Autobiographical"]);
  });

  it("keeps spoken language as a separate endorsement", () => {
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.assessments.spokenLanguage).toMatchObject({
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction", "Not Classified"],
    });
  });

  it("checks the official AO weighting totals and June 2026 paper-layout changes", () => {
    const ao = OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.assessmentObjectives;
    expect(Object.values(ao).reduce((sum, objective) => sum + objective.weightingPercent, 0)).toBe(100);
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.paperLayoutChanges.effectiveFrom).toBe("June 2026");
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.paperLayoutChanges.component01).toContain("questions 1 and 3");
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC.paperLayoutChanges.component02).toContain("questions 1 to 3");
  });
});
