import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS, EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_COMPONENT_RULES } from "./eduqas-alevel-computer-science-a500qs-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("Eduqas A Level Computer Science A500QS mock papers",()=>{
  const [component1,component2]=EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS;
  it("registers both 2-hour-45-minute, 100-mark written components",()=>{
    expect(EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS).toHaveLength(2);
    for(const paper of EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS){
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("Eduqas");
      expect(paper.subject).toBe("Computer Science");
      expect(paper.durationMinutes).toBe(165);
      expect(paper.maximumMarks).toBe(100);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
    }
    expect(component1.specificationCode).toBe("A500U10-1");
    expect(component2.specificationCode).toBe("A500U20-1");
  });
  it("covers Programming and System Development with the correct 100-mark tariff",()=>{
    expect(component1.questions).toHaveLength(10);
    expect(component1.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    expect(component1.topics).toContain("Data structures");
    expect(component1.topics).toContain("Boolean logic");
    expect(component1.topics).toContain("Human-computer interaction");
    expect(component1.topics).toContain("Computing, society and the law");
  });
  it("covers Computer Architecture, Data, Communication and Applications",()=>{
    expect(component2.questions).toHaveLength(10);
    expect(component2.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    expect(component2.topics).toContain("Computer architecture and assembly language");
    expect(component2.topics).toContain("Networks and data transmission");
    expect(component2.topics).toContain("Databases and distributed systems");
    expect(component2.topics).toContain("Data security and integrity");
  });
  it("identifies the programmed solution as a 100-mark NEA, not a timed paper",()=>{
    expect(EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_COMPONENT_RULES.nea).toContain("100-mark non-exam assessment");
    expect(EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_COMPONENT_RULES.nea).toContain("prototype");
    expect(EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_COMPONENT_RULES.required).toContain("40% of the qualification");
  });
  it("keeps question IDs unique and registers Eduqas A Level Computer Science",()=>{
    for(const paper of EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.Eduqas?.["Computer Science"]).toEqual(EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS);
  });
});
