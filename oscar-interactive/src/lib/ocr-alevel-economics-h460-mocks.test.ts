import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_ECONOMICS_FULL_MOCKS } from "./ocr-alevel-economics-h460-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("OCR A-level Economics H460 full mocks", () => {
  it("contains three 2-hour, 80-mark components", () => {
    expect(OCR_ALEVEL_ECONOMICS_FULL_MOCKS).toHaveLength(3);
    for(const [index,paper] of OCR_ALEVEL_ECONOMICS_FULL_MOCKS.entries()){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Economics");
      expect(paper.specificationCode).toBe("H460");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
    }
  });

  it("matches Microeconomics and Macroeconomics section tariffs", () => {
    for(const paper of OCR_ALEVEL_ECONOMICS_FULL_MOCKS.slice(0,2)){
      expect(paper.questions.slice(0,3).map(q=>q.marks)).toEqual([5,10,15]);
      expect(paper.questions.slice(0,3).reduce((s,q)=>s+q.marks,0)).toBe(30);
      expect(paper.optionalQuestionGroups).toHaveLength(2);
      const selections:Record<string,string[]>={};
      for(const group of paper.optionalQuestionGroups??[]){
        expect(group.questionIds).toHaveLength(2);
        expect(group.questionIds.every(id=>paper.questions.find(q=>q.id===id)?.marks===25)).toBe(true);
        selections[group.id]=[group.questionIds[0]];
      }
      const selected=selectMockBlueprintQuestions(paper,selections);
      expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(80);
      expect(selectMockBlueprintQuestions(paper,{})).toBeNull();
    }
  });

  it("contains exactly 30 MCQs and a 50-mark synoptic data-response section", () => {
    const paper=OCR_ALEVEL_ECONOMICS_FULL_MOCKS[2];
    const mcqs=paper.questions.filter(q=>q.type==="mcq");
    expect(mcqs).toHaveLength(30);
    expect(mcqs.every(q=>q.marks===1)).toBe(true);
    expect(paper.questions.slice(30).map(q=>q.marks)).toEqual([5,10,10,25]);
    expect(paper.questions.slice(30).reduce((s,q)=>s+q.marks,0)).toBe(50);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  });

  it("pins the intended answer text for every Component 3 multiple-choice question", () => {
    const expected=[
      "Scarcity","Land","Productive inefficiency","It rises","Demand is elastic",
      "A fall in production costs","The next best alternative forgone","Monopoly",
      "Interdependence between firms","A third-party cost arising from consumption",
      "Street lighting","To raise its price and reduce consumption",
      "The extra revenue from selling one more unit","The marginal revenue product of labour",
      "Excess supply of labour","The value of final output produced within a country",
      "Aggregate demand rising faster than productive capacity","Reducing government spending",
      "Bank of England Monetary Policy Committee","An initial change in spending causes a larger final change in national income",
      "Payments for imports and income/transfers out exceed receipts","It appreciates",
      "Capital formation and technology transfer","Lower opportunity cost",
      "Retraining programmes","A higher average tax rate as income rises",
      "More capital per worker and better training","Investment in education and skills",
      "A tax taking a larger proportion of income from lower-income households",
      "To protect and promote competitive markets",
    ];
    const mcqs=OCR_ALEVEL_ECONOMICS_FULL_MOCKS[2].questions.filter(q=>q.type==="mcq");
    expect(mcqs.map(q=>q.options?.[q.correctAnswerIndex??-1])).toEqual(expected);
    for(const q of mcqs){
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswerIndex).toBeLessThan(4);
    }
  });

  it("uses unique IDs and complete stimulus, prompts and guidance", () => {
    const papers=OCR_ALEVEL_ECONOMICS_FULL_MOCKS;
    const ids=papers.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const q of paper.questions){
        expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
        expect(q.guidance.trim().length,q.id).toBeGreaterThan(0);
      }
    }
  });
});
