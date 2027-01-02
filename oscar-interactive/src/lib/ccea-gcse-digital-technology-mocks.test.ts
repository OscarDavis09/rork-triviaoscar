import { describe, expect, it } from "vitest";
import { CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS, CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS } from "./ccea-gcse-digital-technology-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Digital Technology routes", () => {
  it("keeps the common core and the two route-specific written papers separate", () => {
    expect(CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS.map(p => p.specificationCode)).toEqual(["2650/1 · Multimedia route","2650/2"]);
    expect(CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS.map(p => p.specificationCode)).toEqual(["2650/1 · Programming route","2650/4"]);
    expect(CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS[0].subject).toBe("Digital Technology (Multimedia)");
    expect(CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS[0].subject).toBe("Digital Technology (Programming)");
    expect(CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS[0].questions[0].id).not.toBe(CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS[0].questions[0].id);
  });

  it("matches written unit durations and marks", () => {
    for (const [paper, duration, marks] of [
      [CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS[0],60,90],
      [CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS[1],90,120],
      [CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS[1],90,120],
    ] as const) {
      expect(paper.durationMinutes).toBe(duration);
      expect(paper.maximumMarks).toBe(marks);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(marks);
      expect(paper.tier).toBe("Not applicable");
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(marks);
    }
  });

  it("excludes the controlled-assessment practice units from timed written papers", () => {
    const all=[...CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS,...CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS];
    expect(all.every(p=>p.paperNumber!==3 && p.paperNumber!==5)).toBe(true);
  });
});
