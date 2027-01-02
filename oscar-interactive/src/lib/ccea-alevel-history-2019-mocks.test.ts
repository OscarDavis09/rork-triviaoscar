import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { CCEA_ALEVEL_HISTORY_2019_AS1_MOCKS, CCEA_ALEVEL_HISTORY_2019_AS2_MOCKS, CCEA_ALEVEL_HISTORY_2019_A21_MOCKS, CCEA_ALEVEL_HISTORY_2019_A22_MOCKS, CCEA_ALEVEL_HISTORY_2019_MOCKS, CCEA_ALEVEL_HISTORY_2019_RULES } from "./ccea-alevel-history-2019-mocks";

describe("CCEA GCE History 2019",()=>{
  it("registers every option across the four assessment units",()=>{
    expect(CCEA_ALEVEL_HISTORY_2019_AS1_MOCKS).toHaveLength(5);
    expect(CCEA_ALEVEL_HISTORY_2019_AS2_MOCKS).toHaveLength(18);
    expect(CCEA_ALEVEL_HISTORY_2019_A21_MOCKS).toHaveLength(5);
    expect(CCEA_ALEVEL_HISTORY_2019_A22_MOCKS).toHaveLength(4);
    expect(CCEA_ALEVEL_HISTORY_2019_MOCKS).toHaveLength(32);
    for(const paper of CCEA_ALEVEL_HISTORY_2019_MOCKS){
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("History");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.questions.every(q=>q.prompt.trim().length>35 && q.guidance.trim().length>50)).toBe(true);
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it("provides substantial option-specific constructed sources and interpretations",()=>{
    for(const paper of [...CCEA_ALEVEL_HISTORY_2019_AS1_MOCKS,...CCEA_ALEVEL_HISTORY_2019_A22_MOCKS]){
      expect(paper.sourceMaterial?.length).toBeGreaterThanOrEqual(3);
      for(const source of paper.sourceMaterial??[]){
        expect(source.text).toContain("Original constructed");
        expect(source.text).toContain(paper.topics[0]);
        expect(source.text.split(/\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(75);
      }
    }
  });
  it("matches AS 1's 10-mark short response, 20-mark source and 30-mark interpretations structure",()=>{
    for(const paper of CCEA_ALEVEL_HISTORY_2019_AS1_MOCKS){
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(60);
      expect(paper.questions.map(q=>q.marks)).toEqual([10,10,20,30]);
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.sourceMaterial).toHaveLength(3);
      expect(paper.sourceMaterial?.[0].text).toContain("not an authentic historical document");
      expect(paper.sourceMaterial?.slice(1).every(s=>s.text.includes("not a quotation from a published historian"))).toBe(true);
    }
  });
  it("provides all three complete two-question pairings for each AS 2 option",()=>{
    for(let option=1;option<=6;option++){
      const routes=CCEA_ALEVEL_HISTORY_2019_AS2_MOCKS.filter(p=>p.specificationCode.startsWith("CCEA-HISTORY-AS2-O"+option+"-"));
      expect(routes).toHaveLength(3);
      for(const paper of routes){
        expect(paper.durationMinutes).toBe(90);
        expect(paper.maximumMarks).toBe(60);
        expect(paper.questions.map(q=>q.marks)).toEqual([8,22,8,22]);
        expect(paper.optionalQuestionGroups).toBeUndefined();
      }
    }
  });
  it("matches A2 1's 75-minute, 40-mark synoptic essay choice",()=>{
    for(const paper of CCEA_ALEVEL_HISTORY_2019_A21_MOCKS){
      expect(paper.durationMinutes).toBe(75);
      expect(paper.maximumMarks).toBe(40);
      expect(paper.questions.map(q=>q.marks)).toEqual([40,40]);
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.questionTypes.some(t=>t.includes("synoptic essay"))).toBe(true);
    }
  });
  it("matches A2 2's source, interpretations and essay structure",()=>{
    for(const paper of CCEA_ALEVEL_HISTORY_2019_A22_MOCKS){
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.questions.map(q=>q.marks)).toEqual([15,20,25,20,20]);
      expect(paper.questions[0].prompt).toContain("How valuable is Source 1");
      expect(paper.questions[1].prompt).toContain("Source 1 and Source 2");
      expect(paper.questions[1].prompt).toContain("How far do the sources support the view");
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.sourceMaterial).toHaveLength(4);
      expect(paper.sourceMaterial?.slice(0,2).every(s=>s.text.includes("not an authentic historical document"))).toBe(true);
      expect(paper.sourceMaterial?.slice(2).every(s=>s.text.includes("not a quotation from a published historian"))).toBe(true);
    }
  });
  it("records the AS/A2 weightings and registers CCEA History",()=>{
    expect(CCEA_ALEVEL_HISTORY_2019_RULES.required).toContain("One option from each");
    expect(CCEA_ALEVEL_HISTORY_2019_RULES.assessment.as1.weighting).toBe(20);
    expect(CCEA_ALEVEL_HISTORY_2019_RULES.assessment.as2.weighting).toBe(20);
    expect(CCEA_ALEVEL_HISTORY_2019_RULES.assessment.a21.weighting).toBe(20);
    expect(CCEA_ALEVEL_HISTORY_2019_RULES.assessment.a22.weighting).toBe(40);
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.CCEA.History).toEqual(CCEA_ALEVEL_HISTORY_2019_MOCKS);
  });
});
