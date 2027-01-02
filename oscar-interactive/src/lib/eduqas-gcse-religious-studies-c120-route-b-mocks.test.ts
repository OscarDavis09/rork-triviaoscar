import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS } from "./eduqas-gcse-religious-studies-c120-route-b-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Eduqas GCSE Religious Studies C120 Route B mock papers",()=>{
  const [component1,component2,component3]=EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS;
  it("registers all three Route B components with the published tariffs and durations",()=>{
    expect(EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS).toHaveLength(3);
    expect([component1.durationMinutes,component2.durationMinutes,component3.durationMinutes]).toEqual([90,90,60]);
    expect([component1.maximumMarks,component2.maximumMarks,component3.maximumMarks]).toEqual([96,96,60]);
    expect([component1.specificationCode,component2.specificationCode,component3.specificationCode]).toEqual(["C120RB-C1","C120RB-C2","C120RB-C3"]);
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS){
      expect(paper.board).toBe("Eduqas");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Religious Studies Route B");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("covers Foundational Catholic Theology and Applied Catholic Theology",()=>{
    expect(component1.topics).toEqual(["Origins and Meaning","Good and Evil"]);
    expect(component2.topics).toEqual(["Life and Death","Sin and Forgiveness"]);
    for(const paper of [component1,component2]){
      expect(paper.questions).toHaveLength(8);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(96);
      expect(paper.questions.filter(q=>q.spagMarks===6)).toHaveLength(1);
      expect(paper.questions.filter(q=>q.title.includes("Part (d)"))).toHaveLength(2);
    }
  });
  it("covers the compulsory Judaism component without SPaG",()=>{
    expect(component3.topics).toEqual(["Jewish beliefs and teachings","Jewish practices"]);
    expect(component3.questions).toHaveLength(8);
    expect(component3.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    expect(component3.questions.every(q=>q.spagMarks===undefined)).toBe(true);
  });
  it("uses unique question IDs, meaningful guidance and registers Route B separately",()=>{
    for(const paper of EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.Eduqas?.["Religious Studies Route B"]).toEqual(EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS);
  });
});
