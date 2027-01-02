import { describe, expect, it } from "vitest";
import { CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS, CCEA_GCSE_RELIGIOUS_STUDIES_4610_UNIT_PAIRING_RULES } from "./ccea-gcse-religious-studies-4610-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("CCEA GCSE Religious Studies 4610 unit mocks",()=>{
  it("registers all nine units, including the two alternative Unit 2 routes",()=>{
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS).toHaveLength(10);
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS.map(p=>p.specificationCode)).toEqual([
      "4610/GRE11","4610/GRE21","4610/GRE22","4610/GRE31","4610/GRE41",
      "4610/GRE51","4610/GRE61","4610/GRE71","4610/GRE81","4610/GRE91"
    ]);
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS.every(p=>p.durationMinutes===90 && p.maximumMarks===100)).toBe(true);
  });
  it("matches the 60-mark compulsory section and 40-mark best-two optional section",()=>{
    for(const paper of CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS){
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.requiredCount).toBe(2);
      expect(group?.questionSets).toHaveLength(3);
      for(const ids of group?.questionSets??[]){
        expect(ids).toHaveLength(2);
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
      }
      expect(paper.questions.filter(q=>!group?.questionIds.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    }
  });
  it("records the prohibited Full Course pairings and the Unit 2 alternative routes",()=>{
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_UNIT_PAIRING_RULES.prohibitedGroups).toEqual([
      ["1","2C","2P","3"],["3","4","5"]
    ]);
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_UNIT_PAIRING_RULES.note).toContain("Short Course candidates choose one unit");
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS.find(p=>p.specificationCode==="4610/GRE21")?.title).toContain("Catholic");
    expect(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS.find(p=>p.specificationCode==="4610/GRE22")?.title).toContain("Protestant");
  });
  it("provides distinct questions, guidance and complete section choice routes",()=>{
    for(const paper of CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions).toHaveLength(7);
      expect(paper.questions.every(q=>q.prompt.trim().length>30 && q.guidance.trim().length>50)).toBe(true);
      expect(paper.topics).toHaveLength(4);
    }
  });
  it("registers the CCEA Religious Studies unit bank",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD.CCEA?.["Religious Studies"]).toEqual(CCEA_GCSE_RELIGIOUS_STUDIES_4610_MOCKS);
  });
});
