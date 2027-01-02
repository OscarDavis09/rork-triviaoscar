import { describe, expect, it } from "vitest";
import { AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS } from "./aqa-gcse-combined-science-trilogy-mocks";
import { AQA_GCSE_FULL_MOCKS } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("AQA GCSE Combined Science: Trilogy 8464", () => {
  it("includes all six papers at both Foundation and Higher tier", () => {
    expect(AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS).toHaveLength(12);
    for(const subject of ["Biology","Chemistry","Physics"]){
      for(const paperNumber of [1,2]){
        const pair=AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS.filter(p=>p.subject=== "Combined Science" && p.title.startsWith(subject) && p.paperNumber===paperNumber);
        expect(pair).toHaveLength(2);
        expect(pair.map(p=>p.tier).sort()).toEqual(["Foundation","Higher"]);
        for(const paper of pair){
          expect(paper.board).toBe("AQA");
          expect(paper.qualification).toBe("GCSE");
          expect(paper.specificationCode).toBe("8464");
          expect(paper.maximumMarks).toBe(70);
          expect(paper.durationMinutes).toBe(75);
          expect(paper.calculatorAllowed).toBe(true);
          expect(getMockBlueprintMaximumMarks(paper)).toBe(70);
          expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(70);
          expect(paper.questions).toHaveLength(7);
        }
      }
    }
  });

  it("covers the correct topic groups across all six components", () => {
    const topicChecks=[
      ["Biology",1,["Cell biology","Organisation","Infection and response","Bioenergetics"]],
      ["Biology",2,["Homeostasis and response","Inheritance, variation and evolution","Ecology"]],
      ["Chemistry",1,["Atomic structure and the periodic table","Bonding, structure and properties of matter","Quantitative chemistry","Chemical changes","Energy changes"]],
      ["Chemistry",2,["The rate and extent of chemical change","Organic chemistry","Chemical analysis","Chemistry of the atmosphere","Using resources"]],
      ["Physics",1,["Energy","Electricity","Particle model of matter","Atomic structure"]],
      ["Physics",2,["Forces","Waves","Magnetism and electromagnetism"]],
    ] as const;
    for(const [subject,paperNumber,topics] of topicChecks){
      const paper=AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS.find(p=>p.title.startsWith(subject) && p.paperNumber===paperNumber && p.tier==="Foundation");
      expect(paper?.topics).toEqual(topics);
    }
  });

  it("keeps Foundation and Higher questions distinct and validates every question", () => {
    const ids=AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const question of paper.questions){
        expect(question.id.trim().length).toBeGreaterThan(0);
        expect(question.prompt.trim().length).toBeGreaterThan(0);
        expect(question.guidance.trim().length).toBeGreaterThan(20);
        expect(Number.isInteger(question.marks)).toBe(true);
        expect(question.marks).toBeGreaterThan(0);
      }
    }
    const foundation=AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS.find(p=>p.title.startsWith("Biology")&&p.paperNumber===1&&p.tier==="Foundation");
    const higher=AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS.find(p=>p.title.startsWith("Biology")&&p.paperNumber===1&&p.tier==="Higher");
    expect(foundation?.questions[0].prompt).not.toContain("Higher tier:");
    expect(higher?.questions[0].prompt).toContain("Higher tier:");
  });

  it("registers Combined Science separately from the three single-science GCSEs", () => {
    expect(AQA_GCSE_FULL_MOCKS["Combined Science"]).toHaveLength(12);
    expect(AQA_GCSE_FULL_MOCKS.Biology).toHaveLength(2);
    expect(AQA_GCSE_FULL_MOCKS.Chemistry).toHaveLength(2);
    expect(AQA_GCSE_FULL_MOCKS.Physics).toHaveLength(2);
  });
});
