import { describe, expect, it } from "vitest";
import { OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS } from "./ocr-gcse-combined-science-a-j250-mocks";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Combined Science A Gateway J250",()=>{
  it("includes all six papers at both tiers with the published tariff and duration",()=>{
    expect(OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS).toHaveLength(12);
    expect(OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3,4,5,6,7,8,9,10,11,12]);
    expect(OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS.map(p=>p.tier)).toEqual([
      "Foundation","Foundation","Foundation","Foundation","Foundation","Foundation",
      "Higher","Higher","Higher","Higher","Higher","Higher",
    ]);
    for(const paper of OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Combined Science A (Gateway)");
      expect(paper.specificationCode).toBe("J250");
      expect(paper.maximumMarks).toBe(60);
      expect(paper.durationMinutes).toBe(70);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    }
  });

  it("matches the 10-mark objective and 50-mark structured-response split",()=>{
    for(const paper of OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS){
      const objective=paper.questions.filter(q=>q.type==="mcq");
      const structured=paper.questions.filter(q=>q.type!=="mcq");
      expect(objective).toHaveLength(5);
      expect(objective.reduce((sum,q)=>sum+q.marks,0)).toBe(10);
      expect(structured.reduce((sum,q)=>sum+q.marks,0)).toBe(50);
      for(const q of objective){
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });

  it("covers the six Gateway topic blocks and practical skills",()=>{
    const expected=[
      ["B1 Cell level systems","B2 Scaling up","B3 Organism level systems","CS7 Practical skills"],
      ["B4 Community level systems","B5 Genes, inheritance and selection","B6 Global challenges","CS7 Practical skills"],
      ["C1 Particles","C2 Elements, compounds and mixtures","C3 Chemical reactions","CS7 Practical skills"],
      ["C4 Predicting and identifying reactions and products","C5 Monitoring and controlling chemical reactions","C6 Global challenges","CS7 Practical skills"],
      ["P1 Matter","P2 Forces","P3 Electricity and magnetism","CS7 Practical skills"],
      ["P4 Waves and radioactivity","P5 Energy","P6 Global challenges","CS7 Practical skills"],
    ];
    for(let i=0;i<6;i++){
      expect(OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS[i].topics).toEqual(expected[i]);
      expect(OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS[i+6].topics).toEqual(expected[i]);
    }
  });

  it("registers J250 separately from the single-science GCSE mocks",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["Combined Science A (Gateway)"]).toHaveLength(12);
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Biology).toBeDefined();
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Chemistry).toBeDefined();
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Physics).toBeDefined();
  });

  it("keeps identifiers unique and supplies complete prompts and indicative guidance",()=>{
    const questions=OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const q of questions){
      expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
      expect(q.guidance.trim().length,q.id).toBeGreaterThan(20);
    }
  });
});
