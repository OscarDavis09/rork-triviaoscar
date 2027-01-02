import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS } from "./eduqas-gcse-geography-a-b-mocks";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE Geography A (C111QS) and B (C112QS)", () => {
  it("includes all six components with the published marks and timings", () => {
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS).toHaveLength(6);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS.map(p=>p.specificationCode)).toEqual([
      "C111QS","C111QS","C111QS","C112QS","C112QS","C112QS",
    ]);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS.map(p=>p.maximumMarks)).toEqual([88,88,76,100,76,76]);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS.map(p=>p.durationMinutes)).toEqual([90,90,90,105,90,90]);
    for(const paper of EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS){
      expect(paper.board).toBe("Eduqas");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.tier).toBe("Not applicable");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
  });

  it("validates both mutually exclusive option routes on each Geography A written component", () => {
    for(const paper of EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS.slice(0,2)){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.requiredCount).toBe(4);
      expect(group?.questionSets).toHaveLength(2);
      const tariffs=group?.questionSets?.map(set=>set.reduce((sum,id)=>sum+(paper.questions.find(q=>q.id===id)?.marks??0),0));
      expect(tariffs).toEqual([32,32]);
      const first=group?.questionSets?.[0]??[];
      const second=group?.questionSets?.[1]??[];
      const selectedFirst=selectMockBlueprintQuestions(paper,{[group!.id]:first});
      const selectedSecond=selectMockBlueprintQuestions(paper,{[group!.id]:second});
      expect(selectedFirst?.reduce((sum,q)=>sum+q.marks,0)).toBe(88);
      expect(selectedSecond?.reduce((sum,q)=>sum+q.marks,0)).toBe(88);
      expect(selectMockBlueprintQuestions(paper,{[group!.id]:[]})).toBeNull();
    }
  });

  it("covers the distinct content and format of all six components", () => {
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[0].topics).toEqual(expect.arrayContaining([
      "Landscapes and physical processes","Rural-urban links","Tectonic landscapes and hazards","Coastal hazards and management",
    ]));
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[1].topics).toEqual(expect.arrayContaining([
      "Weather, climate and ecosystems","Development and resource issues","Social development issues","Environmental challenges",
    ]));
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[2].topics).toEqual(expect.arrayContaining([
      "Fieldwork methodology","Fieldwork representation and analysis","Geographical conceptual frameworks","Applied geographical decision making",
    ]));
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[3].questions.map(q=>q.marks)).toEqual([32,32,36]);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[3].questions[2].spagMarks).toBe(4);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[4].questions.reduce((s,q)=>s+q.marks,0)).toBe(76);
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[5].questions.reduce((s,q)=>s+q.marks,0)).toBe(76);
  });

  it("registers both Eduqas geography specifications for student selection", () => {
    const papers=GCSE_FULL_MOCKS_BY_BOARD.Eduqas?.Geography??[];
    expect(papers).toHaveLength(6);
    expect(papers.map(p=>p.specificationCode)).toEqual(["C111QS","C111QS","C111QS","C112QS","C112QS","C112QS"]);
  });

  it("keeps question IDs unique and numerical answer guidance accurate", () => {
    const all=EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS.flatMap(p=>p.questions);
    expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
    const g=(id:string)=>all.find(q=>q.id===id)?.guidance??"";
    expect(EDUQAS_GCSE_GEOGRAPHY_A_B_MOCKS[0].sourceMaterial?.[0].text).toContain("18 m³/s");
    expect(g("eduqas-gcse-geo-b-c1-q3")).toContain("SPaG");
    for(const q of all){
      expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
      expect(q.guidance.trim().length,q.id).toBeGreaterThan(20);
    }
  });
});
