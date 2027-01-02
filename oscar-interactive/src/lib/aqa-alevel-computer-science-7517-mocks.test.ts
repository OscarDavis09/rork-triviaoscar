import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS, AQA_ALEVEL_COMPUTER_SCIENCE_7517_COMPONENT_RULES } from "./aqa-alevel-computer-science-7517-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("AQA A Level Computer Science 7517 mock papers",()=>{
  const [paper1,paper2]=AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS;
  it("matches the two 2.5-hour, 100-mark written papers and 40% weightings",()=>{
    expect(AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS).toHaveLength(2);
    for(const paper of AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS){
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("Computer Science");
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.calculatorAllowed).toBe(false);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
    }
    expect(paper1.specificationCode).toBe("7517/1A–1E");
    expect(paper2.specificationCode).toBe("7517/2");
  });
  it("offers all four Paper 1 programming language routes",()=>{
    const group=paper1.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(4);
    expect(paper1.topics).toContain("Theory of computation");
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(10);
      const selected=selectMockBlueprintQuestions(paper1,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
      expect(selected?.filter(q=>q.title.includes("Programming task")).length).toBe(4);
    }
    expect(paper1.sourceMaterial?.map(s=>s.title)).toEqual(["C# · Programming option","Java · Programming option","Python · Programming option","VB.NET · Programming option"]);
  });
  it("covers the full Paper 2 computing principles syllabus",()=>{
    expect(paper2.questions).toHaveLength(10);
    expect(paper2.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    expect(paper2.topics).toEqual([
      "Fundamentals of data representation","Fundamentals of computer systems",
      "Fundamentals of computer organisation and architecture","Consequences of uses of computing",
      "Fundamentals of communication and networking","Fundamentals of databases","Big Data",
      "Fundamentals of functional programming"
    ]);
    expect(paper2.questions.some(q=>q.topic==="Big Data" && q.marks===15)).toBe(true);
  });
  it("identifies the 75-mark practical project as NEA rather than a written paper",()=>{
    expect(AQA_ALEVEL_COMPUTER_SCIENCE_7517_COMPONENT_RULES.nea).toContain("75-mark non-exam assessment");
    expect(AQA_ALEVEL_COMPUTER_SCIENCE_7517_COMPONENT_RULES.required).toContain("40% of A Level");
  });
  it("keeps all route IDs unique and registers AQA A Level Computer Science",()=>{
    for(const paper of AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.["Computer Science"]).toEqual(AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS);
  });
});
