import { describe, expect, it } from "vitest";
import { PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS, PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_RULES } from "./pearson-edexcel-gcse-religious-studies-a-1ra0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Pearson Edexcel GCSE Religious Studies A 1RA0 mocks",()=>{
  const [paper1,paper2,paper3,paper4]=PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS;
  it("registers Papers 1–4 with the correct duration and tariff",()=>{
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS).toHaveLength(4);
    expect([paper1.durationMinutes,paper2.durationMinutes,paper3.durationMinutes,paper4.durationMinutes]).toEqual([105,50,50,50]);
    expect([paper1.maximumMarks,paper2.maximumMarks,paper3.maximumMarks,paper4.maximumMarks]).toEqual([102,51,51,51]);
    expect([paper1.specificationCode,paper2.specificationCode,paper3.specificationCode,paper4.specificationCode]).toEqual(["1RA0/1A–1C","1RA0/2A–2G","1RA0/3A–3C","1RA0/4A–4B"]);
    for(const paper of PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.subject).toBe("Religious Studies A");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("offers all three Paper 1 religion options and preserves the 6 SPaG marks",()=>{
    const group=paper1.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(16);
      const selected=selectMockBlueprintQuestions(paper1,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(102);
      expect(selected?.filter(q=>q.spagMarks===3)).toHaveLength(2);
    }
  });
  it("offers all seven Paper 2 second religions with 51 marks and 3 SPaG",()=>{
    const group=paper2.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(7);
    expect(paper2.topics).toEqual(["Catholic Christianity","Christianity","Islam","Buddhism","Hinduism","Judaism","Sikhism"]);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(8);
      const selected=selectMockBlueprintQuestions(paper2,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(51);
      expect(selected?.filter(q=>q.spagMarks===3)).toHaveLength(1);
    }
  });
  it("offers Philosophy and Ethics for the Paper 1 religion and the alternative Textual Studies options",()=>{
    const g3=paper3.optionalQuestionGroups?.[0];
    const g4=paper4.optionalQuestionGroups?.[0];
    expect(g3?.questionSets).toHaveLength(3);
    expect(g4?.questionSets).toHaveLength(2);
    expect(paper3.topics).toEqual(["Arguments for the Existence of God","Religious Teachings on Relationships and Families in the 21st Century"]);
    expect(paper4.topics).toEqual(["Mark's Gospel","The Qur'an"]);
    for(const [paper,group] of [[paper3,g3],[paper4,g4]] as const){
      for(const ids of group?.questionSets??[]){
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(51);
        expect(selected?.filter(q=>q.spagMarks===3)).toHaveLength(1);
      }
    }
  });
  it("records course-entry rules, unique IDs and catalogue registration",()=>{
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_RULES.required).toContain("either Paper 3 or Paper 4");
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_RULES.paper2).toContain("cannot be combined");
    expect(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_RULES.paper3).toContain("same religion as Paper 1");
    for(const paper of PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.["Religious Studies A"]).toEqual(PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS);
  });
});
