import { describe, expect, it } from "vitest";
import { CCEA_GCSE_HISTORY_4010_MOCKS } from "./ccea-gcse-history-4010-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("CCEA GCSE History 4010 mock papers",()=>{
  const [unit1,unit2]=CCEA_GCSE_HISTORY_4010_MOCKS;
  it("matches the two-unit assessment structure, duration and weighting",()=>{
    expect(CCEA_GCSE_HISTORY_4010_MOCKS).toHaveLength(2);
    expect(unit1.durationMinutes).toBe(105);
    expect(unit1.maximumMarks).toBe(80);
    expect(unit2.durationMinutes).toBe(75);
    expect(unit2.maximumMarks).toBe(60);
    for(const paper of CCEA_GCSE_HISTORY_4010_MOCKS){
      expect(paper.board).toBe("CCEA");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect(paper.specificationCode).toContain("4010");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("provides all four permitted Unit 1 combinations with 80 marks each",()=>{
    const group=unit1.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(4);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(10);
      const selected=selectMockBlueprintQuestions(unit1,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
      expect(ids.some(id=>id.includes("depth-nazi"))).not.toBe(ids.some(id=>id.includes("depth-usa")));
      expect(ids.some(id=>id.includes("local-ni1920"))).not.toBe(ids.some(id=>id.includes("local-ni1965")));
    }
  });
  it("covers all four options and the compulsory International Relations outline study",()=>{
    expect(unit1.topics).toHaveLength(4);
    expect(unit2.topics).toHaveLength(6);
    expect(unit2.questions).toHaveLength(6);
    expect(unit2.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    expect(unit2.topics).toContain("New tensions emerge, 1991–2003");
    expect(unit2.questions.some(q=>q.topic==="International Relations, 1945–2003" && q.marks===16)).toBe(true);
  });
  it("includes source analysis, interpretation and extended writing practice",()=>{
    const all=[...unit1.questions,...unit2.questions];
    expect(all.some(q=>/Source A|Source B|Source C/.test(q.prompt))).toBe(true);
    expect(unit2.questions.some(q=>/interpretations/i.test(q.title))).toBe(true);
    expect(all.some(q=>q.marks>=16 && q.type==="long")).toBe(true);
    for(const q of all){
      expect(q.id.trim()).not.toBe("");
      expect(q.prompt.trim().length).toBeGreaterThan(20);
      expect(q.guidance.trim().length).toBeGreaterThan(30);
    }
  });
  it("keeps identifiers unique and registers CCEA History",()=>{
    for(const paper of CCEA_GCSE_HISTORY_4010_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.CCEA?.History).toEqual(CCEA_GCSE_HISTORY_4010_MOCKS);
  });
});
