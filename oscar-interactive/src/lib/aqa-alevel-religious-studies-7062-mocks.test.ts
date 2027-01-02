import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_1, AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_2, AQA_ALEVEL_RELIGIOUS_STUDIES_7062_RULES, AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS } from "./aqa-alevel-religious-studies-7062-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("AQA A-level Religious Studies 7062 mocks",()=>{
  const component1=AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_1[0];
  it("registers the two compulsory components with the correct published assessment structure",()=>{
    expect(AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_1).toHaveLength(1);
    expect(AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_2).toHaveLength(5);
    expect(AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS).toHaveLength(6);
    for(const paper of AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Religious Studies");
      expect(paper.durationMinutes).toBe(180);
      expect(paper.maximumMarks).toBe(100);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
    }
    expect(component1.specificationCode).toBe("7062/1");
    expect(AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_2.map(p=>p.specificationCode)).toEqual(["7062/2A","7062/2B","7062/2C","7062/2D","7062/2E"]);
  });
  it("covers both compulsory sections of Component 1 with four 10+15 mark question pairs",()=>{
    expect(component1.questions).toHaveLength(8);
    expect(component1.questions.map(q=>q.marks)).toEqual([10,15,10,15,10,15,10,15]);
    expect(component1.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    expect(component1.questionTypes[1]).toContain("two compulsory two-part questions");
    expect(component1.questionTypes[2]).toContain("two compulsory two-part questions");
  });
  it("offers the five current Component 2 faith options and the two synoptic choices",()=>{
    expect(AQA_ALEVEL_RELIGIOUS_STUDIES_7062_RULES.options).toEqual([
      {code:"2A",name:"Buddhism"},{code:"2B",name:"Christianity"},{code:"2C",name:"Hinduism"},{code:"2D",name:"Islam"},{code:"2E",name:"Judaism"}
    ]);
    for(const paper of AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_2){
      expect(paper.questions).toHaveLength(8);
      expect(paper.questions.slice(0,4).map(q=>q.marks)).toEqual([10,15,10,15]);
      expect(paper.optionalQuestionGroups).toHaveLength(2);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,1]);
      expect(paper.optionalQuestionGroups?.every(g=>g.questionIds.length===2)).toBe(true);
      expect(paper.topics).toContain("Religion and religious pluralism");
    }
  });
  it("selects one dialogue question from each optional section and preserves the 100-mark total",()=>{
    for(const paper of AQA_ALEVEL_RELIGIOUS_STUDIES_7062_COMPONENT_2){
      const groups=paper.optionalQuestionGroups!;
      const selections=Object.fromEntries(groups.map(g=>[g.id,[g.questionIds[0]]]));
      const selected=selectMockBlueprintQuestions(paper,selections);
      expect(selected).not.toBeNull();
      expect(selected?.length).toBe(6);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    }
  });
  it("includes sources, meaningful guidance and catalogue registration",()=>{
    for(const paper of AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS){
      expect(paper.sourceMaterial?.length).toBeGreaterThanOrEqual(2);
      expect(paper.questions.every(q=>q.prompt.trim().length>50 && q.guidance.trim().length>50)).toBe(true);
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.AQA["Religious Studies"]).toEqual(AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS);
  });
});
