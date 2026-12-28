import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_MATHS_1MA1_SPEC as spec } from "./pearson-gcse-maths-1ma1-spec";

describe("Pearson Edexcel GCSE Maths 1MA1 specification map", () => {
  it("identifies the correct qualification and specification", () => {
    expect(spec).toMatchObject({
      qualification: "GCSE",
      subject: "Maths",
      examBoard: "Pearson Edexcel",
      specificationCode: "1MA1",
      specificationIssue: "Issue 2, June 2015",
    });
  });

  it("covers all five Pearson topic-weighting headings", () => {
    expect(spec.topicAreas.map((topic) => topic.title)).toEqual([
      "Number",
      "Algebra",
      "Ratio, proportion and rates of change",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]);
  });

  it("preserves the published tier weighting ranges", () => {
    expect(spec.topicAreas.map((topic) => topic.foundationWeightingPercent)).toEqual([
      [22, 28], [17, 23], [22, 28], [12, 18], [12, 18], [12, 18],
    ]);
    expect(spec.topicAreas.map((topic) => topic.higherWeightingPercent)).toEqual([
      [12, 18], [27, 33], [17, 23], [17, 23], [12, 18], [12, 18],
    ]);
  });

  it("records the three-paper assessment structure", () => {
    expect(spec.assessment).toMatchObject({
      papers: 3,
      durationMinutes: 90,
      marksPerPaper: 80,
      paper1: "Non-calculator",
      paper2: "Calculator",
      paper3: "Calculator",
      allContentCanAppearOnAllPapers: true,
    });
  });
});
