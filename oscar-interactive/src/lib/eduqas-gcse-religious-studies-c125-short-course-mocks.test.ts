import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS } from "./eduqas-gcse-religious-studies-c125-short-course-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Eduqas GCSE Religious Studies C125 Short Course mock papers",()=>{
  const [component1,component2,component3]=EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS;
  it("registers the three Short Course components with correct durations and marks",()=>{
    expect(EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS).toHaveLength(3);
    expect([component1.durationMinutes,component2.durationMinutes,component3.durationMinutes]).toEqual([60,35,35]);
    expect([component1.maximumMarks,component2.maximumMarks,component3.maximumMarks]).toEqual([63,33,30]);
    expect([component1.specificationCode,component2.specificationCode,component3.specificationCode]).toEqual(["C125QT-U10","C125QT-U20","C125QT-U30"]);
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS){
      expect(paper.board).toBe("Eduqas");
      expect(paper.subject).toBe("Religious Studies Short Course");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("covers both compulsory Component 1 themes and the SPaG allocation",()=>{
    expect(component1.topics).toEqual(["Issues of Relationships","Issues of Life and Death"]);
    expect(component1.questions).toHaveLength(8);
    expect(component1.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(63);
    expect(component1.questions.filter(q=>q.spagMarks===3)).toHaveLength(1);
  });
  it("covers Christianity beliefs and teachings only in Component 2",()=>{
    expect(component2.questions).toHaveLength(4);
    expect(component2.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(33);
    expect(component2.questions.filter(q=>q.spagMarks===3)).toHaveLength(1);
    expect(component2.topics).toEqual(["Christian beliefs and teachings"]);
  });
  it("offers all five world faith options for Component 3 with no SPaG",()=>{
    const group=component3.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(5);
    expect(component3.topics).toEqual(["Buddhism","Hinduism","Islam","Judaism","Sikhism"]);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(component3,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(30);
      expect(selected?.every(q=>q.spagMarks===undefined)).toBe(true);
    }
  });
  it("keeps the Short Course separate from full-course routes and registers it",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD.Eduqas?.["Religious Studies Short Course"]).toEqual(EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS);
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
  });
});
