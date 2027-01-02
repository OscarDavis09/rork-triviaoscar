import { describe, expect, it } from "vitest";
import { PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_1, PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_2, PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3, PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_RULES, PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS } from "./pearson-edexcel-alevel-politics-9pl0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("Pearson Edexcel A-level Politics 9PL0 mocks",()=>{
  it("registers all three compulsory components and all component options",()=>{
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_1).toHaveLength(1);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_2).toHaveLength(5);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3).toHaveLength(2);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS).toHaveLength(8);
    for(const paper of PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Politics");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(84);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(84);
    }
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_1[0].specificationCode).toBe("9PL0/01");
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_2.every(p=>p.specificationCode==="9PL0/02")).toBe(true);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3.map(p=>p.specificationCode)).toEqual(["9PL0/3A","9PL0/3B"]);
  });
  it("uses the 30+30+24 assessment structure for Papers 1 and 2",()=>{
    for(const paper of [...PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_1,...PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_2]){
      expect(paper.questions.map(q=>q.marks)).toEqual([30,30,30,30,24,24]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,1,1]);
      expect(paper.optionalQuestionGroups?.map(g=>g.questionIds.length)).toEqual([2,2,2]);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.sourceMaterial?.every(s=>s.text.includes("Original constructed practice source"))).toBe(true);
      const selections=Object.fromEntries(paper.optionalQuestionGroups!.map(g=>[g.id,[g.questionIds[0]]]));
      const selected=selectMockBlueprintQuestions(paper,selections);
      expect(selected?.map(q=>q.marks)).toEqual([30,30,24]);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(84);
    }
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_2.map(p=>p.topics[4])).toEqual(["Anarchism","Ecologism","Feminism","Multiculturalism","Nationalism"]);
  });
  it("uses the 12+12+60 assessment structure for USA and Global Paper 3",()=>{
    for(const paper of PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3){
      expect(paper.questions.map(q=>q.marks)).toEqual([12,12,12,30,30,30]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,2]);
      expect(paper.optionalQuestionGroups?.map(g=>g.questionIds.length)).toEqual([2,3]);
      const groups=paper.optionalQuestionGroups!;
      const selected=selectMockBlueprintQuestions(paper,{[groups[0].id]:[groups[0].questionIds[1]],[groups[1].id]:groups[1].questionIds.slice(0,2)});
      expect(selected?.map(q=>q.marks)).toEqual([12,12,30,30]);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(84);
    }
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3[0].questionTypes.some(t=>t.includes("USA"))).toBe(true);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_PAPER_3[1].questionTypes.some(t=>t.includes("Global"))).toBe(true);
  });
  it("records entry rules and registers the full option set in the A-level catalogue",()=>{
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_RULES.entry).toContain("All three components are compulsory");
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_RULES.nonCoreOptions).toHaveLength(5);
    expect(PEARSON_EDEXCEL_ALEVEL_POLITICS_9PL0_RULES.comparativeOptions).toEqual(["USA (9PL0/3A)","Global (9PL0/3B)"]);
    expect(ALEVEL_FULL_MOCKS_BY_BOARD["Pearson Edexcel"].Politics).toEqual(PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS);
    for(const paper of PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>60 && q.guidance.trim().length>60)).toBe(true);
    }
  });
});
