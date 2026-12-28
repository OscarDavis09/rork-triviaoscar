import { describe, expect, it } from "vitest";
import { OCR_GCSE_MATHS_J560_SPEC } from "./ocr-gcse-maths-j560-spec";

describe("OCR GCSE Maths J560 specification map", () => {
  it("identifies the exact qualification and tier structure", () => {
    expect(OCR_GCSE_MATHS_J560_SPEC).toMatchObject({
      qualification: "GCSE",
      subject: "Maths",
      examBoard: "OCR",
      specificationCode: "J560",
      tiers: ["Foundation", "Higher"],
    });
  });

  it("records the six-paper tier structure accurately", () => {
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.papersPerTier).toBe(3);
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.marksPerPaper).toBe(100);
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.durationMinutes).toBe(90);
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.foundationPapers).toHaveLength(3);
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.higherPapers).toHaveLength(3);
    expect(OCR_GCSE_MATHS_J560_SPEC.assessment.allTopicsCanAppearOnAnyPaper).toBe(true);
  });

  it("covers all twelve official topic areas", () => {
    expect(OCR_GCSE_MATHS_J560_SPEC.topicAreas).toHaveLength(12);
    expect(new Set(OCR_GCSE_MATHS_J560_SPEC.topicAreas.map((topic) => topic.id)).size).toBe(12);
    for (const topic of OCR_GCSE_MATHS_J560_SPEC.topicAreas) {
      expect(topic.title.trim().length).toBeGreaterThan(0);
      expect(topic.contentAreas.length).toBeGreaterThan(0);
    }
  });

  it("keeps OCR's published content weightings internally consistent", () => {
    const foundation = OCR_GCSE_MATHS_J560_SPEC.contentWeightings.Foundation;
    const higher = OCR_GCSE_MATHS_J560_SPEC.contentWeightings.Higher;
    expect(foundation.number + foundation.algebra + foundation.ratioProportionRates + foundation.geometryMeasures + foundation.statisticsAndProbabilityCombined).toBe(100);
    expect(higher.number + higher.algebra + higher.ratioProportionRates + higher.geometryMeasures + higher.statisticsAndProbabilityCombined).toBe(100);
    expect(OCR_GCSE_MATHS_J560_SPEC.contentWeightings.tolerancePercentagePoints).toBe(3);
  });
});
