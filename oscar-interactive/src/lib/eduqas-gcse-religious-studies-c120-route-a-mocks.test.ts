import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS } from "./eduqas-gcse-religious-studies-c120-route-a-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Eduqas GCSE Religious Studies C120 Route A mock papers",()=>{
  const [component1,component2,component3]=EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS;
  it("registers all three compulsory Route A components with correct durations and tariffs",()=>{
    expect(EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS).toHaveLength(3);
    expect([component1.durationMinutes,component2.durationMinutes,component3.durationMinutes]).toEqual([120,60,60]);
    expect([component1.maximumMarks,component2.maximumMarks,component3.maximumMarks]).toEqual([126,66,60]);
    expect([component1.specificationCode,component2.specificationCode,component3.specificationCode]).toEqual(["C120U10","C120U20","C120U30"]);
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS){
      expect(paper.board).toBe("Eduqas");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Religious Studies");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("covers all four compulsory Component 1 themes and the 6 SPaG marks",()=>{
    expect(component1.topics).toEqual(["Issues of Relationships","Issues of Life and Death","Issues of Good and Evil","Issues of Human Rights"]);
    expect(component1.questions).toHaveLength(16);
    expect(component1.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(126);
    expect(component1.questions.filter(q=>q.spagMarks===6)).toHaveLength(1);
    expect(component1.questions.filter(q=>q.title.includes("Part (d)"))).toHaveLength(4);
  });
  it("covers Christianity beliefs and practices in Component 2 with SPaG",()=>{
    expect(component2.questions).toHaveLength(8);
    expect(component2.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(66);
    expect(component2.questions.filter(q=>q.spagMarks===6)).toHaveLength(1);
    expect(component2.topics).toEqual(["Christian beliefs and teachings","Christian practices"]);
  });
  it("offers all five world faith options for Component 3 without SPaG",()=>{
    const group=component3.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(5);
    expect(component3.topics).toEqual(["Buddhism","Hinduism","Islam","Judaism","Sikhism"]);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(8);
      const selected=selectMockBlueprintQuestions(component3,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
      expect(selected?.every(q=>q.spagMarks===undefined)).toBe(true);
    }
  });
  it("uses unique IDs, substantial guidance and registers the Route A mock set",()=>{
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.Eduqas?.["Religious Studies"]).toEqual(EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS);
  });
});
