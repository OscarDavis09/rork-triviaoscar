import { describe, expect, it } from "vitest";
import { CCEA_GCSE_GEOGRAPHY_MOCKS } from "./ccea-gcse-geography-3910-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("CCEA GCSE Geography 3910 full mock units", () => {
  it("contains all three units with the published mark totals and timings", () => {
    expect(CCEA_GCSE_GEOGRAPHY_MOCKS).toHaveLength(3);
    const expected=[{marks:100,minutes:90},{marks:100,minutes:90},{marks:40,minutes:60}];
    for(const [index,paper] of CCEA_GCSE_GEOGRAPHY_MOCKS.entries()){
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("3910");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("covers all four compulsory themes in Units 1 and 2", () => {
    for(const paper of CCEA_GCSE_GEOGRAPHY_MOCKS.slice(0,2)){
      expect(paper.questions).toHaveLength(4);
      expect(paper.questions.map(q=>q.marks)).toEqual([25,25,25,25]);
      expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(100);
    }
    expect(CCEA_GCSE_GEOGRAPHY_MOCKS[0].topics).toHaveLength(4);
    expect(CCEA_GCSE_GEOGRAPHY_MOCKS[1].topics).toHaveLength(4);
  });

  it("matches the seven-question, 40-mark fieldwork unit", () => {
    const paper=CCEA_GCSE_GEOGRAPHY_MOCKS[2];
    expect(paper.questions.map(q=>q.marks)).toEqual([4,4,6,6,4,4,4,8]);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(40);
    expect(paper.sourceMaterial?.some(source=>source.title.includes("Physical results"))).toBe(true);
    expect(paper.sourceMaterial?.some(source=>source.title.includes("Human investigation"))).toBe(true);
    expect(paper.questions.filter(q=>q.topic==="Physical fieldwork")).toHaveLength(4);
    expect(paper.questions.filter(q=>q.topic==="Human fieldwork")).toHaveLength(4);
  });

  it("pins the exact calculations in the fieldwork and data questions", () => {
    const all=CCEA_GCSE_GEOGRAPHY_MOCKS.flatMap(p=>p.questions);
    const guidance=(id:string)=>all.find(q=>q.id===id)?.guidance??"";
    expect(guidance("ccea-ggeo-u1-rivers")).toContain("4.0 m²");
    expect(guidance("ccea-ggeo-u1-coasts")).toContain("25%");
    expect(guidance("ccea-ggeo-u1-weather")).toContain("11°C");
    expect(guidance("ccea-ggeo-u1-restless")).toContain("1.6");
    expect(guidance("ccea-ggeo-u2-population")).toContain("15%");
    expect(guidance("ccea-ggeo-u2-urban")).toContain("60%");
    expect(guidance("ccea-ggeo-u2-development")).toContain("10%");
    expect(guidance("ccea-ggeo-u2-environment")).toContain("60%");
    expect(guidance("ccea-ggeo-u3-q3")).toContain("1.6 m³/s");
    expect(guidance("ccea-ggeo-u3-q7")).toContain("80%");
    expect(guidance("ccea-ggeo-u3-q8")).toContain("30-percentage-point difference");
  });

  it("uses unique question IDs and complete source-based guidance", () => {
    const papers=CCEA_GCSE_GEOGRAPHY_MOCKS;
    const questions=papers.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const question of paper.questions){
        expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
      }
    }
  });
});
