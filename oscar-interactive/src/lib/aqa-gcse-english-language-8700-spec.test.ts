import { describe, expect, it } from "vitest";
import { AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC } from "./aqa-gcse-english-language-8700-spec";

describe("AQA GCSE English Language 8700 specification map", () => {
  it("identifies the correct qualification and specification version", () => {
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC).toMatchObject({
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "AQA",
      specificationCode: "8700",
      specificationVersion: "Version 1.6, March 2026",
    });
  });

  it("records the two equally weighted 105-minute papers", () => {
    const assessments = AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.assessments;
    expect(assessments.paper1.durationMinutes).toBe(105);
    expect(assessments.paper1.marks).toBe(80);
    expect(assessments.paper1.weightingPercent).toBe(50);
    expect(assessments.paper2.durationMinutes).toBe(105);
    expect(assessments.paper2.marks).toBe(80);
    expect(assessments.paper2.weightingPercent).toBe(50);
  });

  it("preserves the reading and writing mark allocations and question structures", () => {
    const assessments = AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.assessments;
    expect(assessments.paper1.reading.marks).toBe(40);
    expect(assessments.paper1.reading.questions.reduce((sum, mark) => sum + mark, 0)).toBe(40);
    expect(assessments.paper1.writing.contentMarks + assessments.paper1.writing.technicalAccuracyMarks).toBe(40);
    expect(assessments.paper2.reading.marks).toBe(40);
    expect(assessments.paper2.reading.questions.reduce((sum, mark) => sum + mark, 0)).toBe(40);
    expect(assessments.paper2.writing.contentMarks + assessments.paper2.writing.technicalAccuracyMarks).toBe(40);
  });

  it("keeps the spoken language endorsement separate from the GCSE grade", () => {
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.assessments.spokenLanguage).toMatchObject({
      endorsement: true,
      contributesToGcseGrade: false,
      assessmentObjectives: ["AO7", "AO8", "AO9"],
    });
  });

  it("covers the five key content strands and all assessment objectives", () => {
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.subjectContent).toHaveLength(5);
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.assessmentObjectives.reading).toEqual(["AO1", "AO2", "AO3", "AO4"]);
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC.assessmentObjectives.writing).toEqual(["AO5", "AO6"]);
  });
});
