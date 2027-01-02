import { describe, expect, it } from "vitest";
import { AQA_GCSE_ECONOMICS_MOCKS } from "./aqa-gcse-economics-8136-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("AQA GCSE Economics 8136 full mocks", () => {
  it("contains both 80-mark, 1-hour-45-minute papers", () => {
    expect(AQA_GCSE_ECONOMICS_MOCKS).toHaveLength(2);
    for(const [index,paper] of AQA_GCSE_ECONOMICS_MOCKS.entries()){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Economics");
      expect(paper.specificationCode).toBe(["8136/1","8136/2"][index]);
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
    }
  });

  it("matches the 10-MCQ, Section A and five-question Section B structure", () => {
    for(const paper of AQA_GCSE_ECONOMICS_MOCKS){
      const mcqs=paper.questions.filter(q=>q.type==="mcq");
      expect(mcqs).toHaveLength(10);
      expect(mcqs.every(q=>q.marks===1)).toBe(true);
      expect(paper.questions.filter(q=>q.title.includes("Section B"))).toHaveLength(5);
      expect(paper.questions.slice(10,13).reduce((s,q)=>s+q.marks,0)).toBe(30);
      expect(paper.questions.slice(13).reduce((s,q)=>s+q.marks,0)).toBe(40);
      expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
    }
  });

  it("pins every Paper 1 and Paper 2 multiple-choice answer", () => {
    const expected=[
      ["The next best alternative forgone","Labour","Resources are limited relative to wants","It rises","Price inelastic","A fall in production costs","Street lighting","A cost imposed on a third party by production","Profit maximisation","One dominant supplier in the market"],
      ["The value of final output produced within a country","A sustained increase in the general price level","The number of people actively seeking and available for work but without a job","Borrowing becomes more expensive","Payments for imports and income/transfers out exceed receipts","Income tax","An increase in real GDP","Increasing interest rates","A tax taking a higher proportion of income as income rises","A medium of exchange"],
    ];
    for(const [index,paper] of AQA_GCSE_ECONOMICS_MOCKS.entries()){
      const mcqs=paper.questions.filter(q=>q.type==="mcq");
      expect(mcqs.map(q=>q.options?.[q.correctAnswerIndex??-1])).toEqual(expected[index]);
      for(const q of mcqs){
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });

  it("pins calculation results and provides original source material", () => {
    const all=AQA_GCSE_ECONOMICS_MOCKS.flatMap(p=>p.questions);
    const guidance=(id:string)=>all.find(q=>q.id===id)?.guidance??"";
    expect(guidance("aqa-gcecon-p1-q11")).toContain("−0.5");
    expect(guidance("aqa-gcecon-p1-q15")).toContain("£1,000");
    expect(guidance("aqa-gcecon-p2-q11")).toContain("3%");
    expect(guidance("aqa-gcecon-p2-q15")).toContain("5%");
    for(const paper of AQA_GCSE_ECONOMICS_MOCKS){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const q of paper.questions){
        expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
        expect(q.guidance.trim().length,q.id).toBeGreaterThan(0);
      }
    }
  });

  it("uses unique question IDs across both papers", () => {
    const ids=AQA_GCSE_ECONOMICS_MOCKS.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
