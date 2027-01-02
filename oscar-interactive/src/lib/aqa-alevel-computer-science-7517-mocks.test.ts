import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS, AQA_ALEVEL_COMPUTER_SCIENCE_7517_COMPONENT_RULES } from "./aqa-alevel-computer-science-7517-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("AQA A-level Computer Science 7517 mock papers",()=>{
  const paper1Routes=AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS.filter(p=>p.paperNumber===1);
  const paper2=AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS.find(p=>p.paperNumber===2)!;
  it("matches the two 2.5-hour, 100-mark written papers and 40% weightings",()=>{
    expect(paper1Routes).toHaveLength(4);
    expect(AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS).toHaveLength(5);
    for(const paper of AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS){
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("Computer Science");
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.calculatorAllowed).toBe(false);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
    }
    expect(paper1Routes.map(p=>p.specificationCode)).toEqual(["7517/1A","7517/1B","7517/1D","7517/1E"]);
    expect(paper2.specificationCode).toBe("7517/2");
  });
  it("provides four separate Paper 1 routes, each with only its own language skeleton",()=>{
    const languages=["C#","Java","Python","VB.NET"];
    for(let i=0;i<paper1Routes.length;i++){
      const paper=paper1Routes[i];
      expect(paper.questions).toHaveLength(10);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
      expect(paper.optionalQuestionGroups).toBeUndefined();
      expect(paper.sourceMaterial).toHaveLength(3);
      expect(paper.sourceMaterial?.[1].title).toBe("Skeleton program · "+languages[i]);
      expect(paper.sourceMaterial?.[1].text.length).toBeGreaterThan(250);
      expect(paper.sourceMaterial?.[1].text).toContain("TODO");
      expect(paper.sourceMaterial?.every(s=>!languages.filter(l=>l!==languages[i]).some(other=>s.text.includes(other)))).toBe(true);
      expect(paper.questions.filter(q=>q.title.includes("Programming task"))).toHaveLength(4);
    }
    expect(paper1Routes.map(p=>p.topics).every(topics=>topics.includes("Theory of computation"))).toBe(true);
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
  it("keeps all route IDs unique and registers AQA A-level Computer Science",()=>{
    for(const paper of AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.AQA?.["Computer Science"]).toEqual(AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS);
  });
});
