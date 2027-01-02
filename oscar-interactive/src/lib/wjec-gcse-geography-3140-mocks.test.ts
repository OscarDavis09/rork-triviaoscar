import { describe, expect, it } from "vitest";
import { WJEC_GCSE_GEOGRAPHY_3140_MOCKS } from "./wjec-gcse-geography-3140-mocks";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Geography 3140 (Made for Wales) component practice", () => {
  it("includes all four compulsory components and their published assessment tariffs", () => {
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS).toHaveLength(4);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS.map(p => p.specificationCode)).toEqual(["3140QS","3140QS","3140QS","3140QS"]);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS.map(p => p.maximumMarks)).toEqual([90,90,90,60]);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS.map(p => p.durationMinutes)).toEqual([90,420,90,360]);
    for (const paper of WJEC_GCSE_GEOGRAPHY_3140_MOCKS) {
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.tier).toBe("Not applicable");
      expect(paper.questionTypes.join(" ")).toContain("not available to centres in England");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
  });

  it("covers all Unit 1 and Unit 3 specification themes", () => {
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[0].topics).toEqual(expect.arrayContaining([
      "Drainage basin and rivers","Changing coastlines","Migration","Settlement change","Geographical skills",
    ]));
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[2].topics).toEqual(expect.arrayContaining([
      "The geography of inequality","The highs and lows of our weather","Wild weather","Continual climate change","Managing global challenges",
    ]));
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[0].questions.filter(q => q.type === "mcq")).toHaveLength(10);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[2].questions.filter(q => q.type === "mcq")).toHaveLength(10);
  });

  it("checks the authored practice tariffs total correctly and every objective key is valid", () => {
    for (const paper of [WJEC_GCSE_GEOGRAPHY_3140_MOCKS[0],WJEC_GCSE_GEOGRAPHY_3140_MOCKS[2]]) {
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
      for (const q of paper.questions.filter(q=>q.type==="mcq")) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[1].questions.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[2].questions.reduce((sum,q)=>sum+q.marks,0)).toBe(90);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[3].questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[1].questions).toHaveLength(6);
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[3].questions).toHaveLength(6);
  });

  it("covers all six stages of the Unit 2 enquiry and the Unit 4 sustainability decision process", () => {
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[1].topics).toEqual(expect.arrayContaining([
      "Planning an enquiry","Locating and sampling","Collecting evidence","Processing and presenting evidence",
      "Analysing and applying evidence","Drawing conclusions","Evaluating techniques",
    ]));
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[3].topics).toEqual(expect.arrayContaining([
      "The concept of sustainability","Using evidence to identify issues","Potential benefits of proposed solutions",
      "Potential negative impacts of proposed solutions","Sustainability impact assessment","Decision making",
    ]));
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[1].questionTypes.join(" ")).toContain("excluding fieldwork");
    expect(WJEC_GCSE_GEOGRAPHY_3140_MOCKS[3].questionTypes.join(" ")).toContain("real WJEC Resource Packs");
  });

  it("registers the new Made for Wales specification without replacing existing WJEC geography content", () => {
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC?.Geography).toHaveLength(4);
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC?.Geography?.map(p=>p.specificationCode)).toEqual(["3140QS","3140QS","3140QS","3140QS"]);
  });

  it("uses unique identifiers and supplies meaningful indicative guidance", () => {
    const all = WJEC_GCSE_GEOGRAPHY_3140_MOCKS.flatMap(p=>p.questions);
    expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
    for (const question of all) {
      expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length,question.id).toBeGreaterThan(20);
    }
    const g=(id:string)=>all.find(q=>q.id===id)?.guidance??"";
    expect(g("wjec-gcse-geo-u1-c1-q3")).toContain("50%");
    expect(g("wjec-gcse-geo-u1-c3-q3")).toContain("15%");
    expect(g("wjec-gcse-geo-u3-c1-q3")).toContain("2.5");
    expect(g("wjec-gcse-geo-u3-c2-q3")).toContain("90 mm");
    expect(g("wjec-gcse-geo-u3-c4-q3")).toContain("25%");
  });
});
