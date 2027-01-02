import { describe, expect, it } from "vitest";
import { PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS, PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_RULES } from "./pearson-edexcel-gcse-religious-studies-b-1rb0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Pearson Edexcel GCSE Religious Studies B 1RB0 mocks",()=>{
  it("registers all three Areas of Study with the correct assessment tariff",()=>{
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS).toHaveLength(3);
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS.map(p=>p.durationMinutes)).toEqual([105,105,105]);
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS.map(p=>p.maximumMarks)).toEqual([102,102,102]);
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS.map(p=>p.specificationCode)).toEqual(["1RB0/1A–1G","1RB0/2A–2G","1RB0/3A–3G"]);
    for(const paper of PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.subject).toBe("Religious Studies B");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(102);
      expect(paper.topics).toHaveLength(4);
    }
  });
  it("offers all seven religion options for every Area of Study",()=>{
    for(const paper of PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionSets).toHaveLength(7);
      for(const ids of group?.questionSets??[]){
        expect(ids).toHaveLength(16);
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(102);
        expect(selected?.filter(q=>q.spagMarks===3)).toHaveLength(2);
        const spagQuestions=selected?.filter(q=>q.spagMarks===3).map(q=>q.title)??[];
        expect(spagQuestions.some(title=>title.includes("Question 1"))).toBe(true);
        expect(spagQuestions.some(title=>title.includes("Question 3"))).toBe(true);
        expect(spagQuestions.some(title=>title.includes("Question 2"))).toBe(false);
        expect(spagQuestions.some(title=>title.includes("Question 4"))).toBe(false);
      }
    }
  });
  it("covers the correct four sections in each Area of Study",()=>{
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS[0].topics).toEqual(["Beliefs","Marriage and the Family","Living the Religious Life","Matters of Life and Death"]);
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS[1].topics).toEqual(["Beliefs","Crime and Punishment","Living the Religious Life","Peace and Conflict"]);
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS[2].topics).toEqual(["Beliefs","Philosophy of Religion","Living the Religious Life","Equality"]);
  });
  it("records different-religion entry rules and catalogue registration",()=>{
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_RULES.required).toContain("different religion");
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_RULES.prohibited).toContain("cannot be combined");
    for(const paper of PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.["Religious Studies B"]).toEqual(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS);
  });
});
