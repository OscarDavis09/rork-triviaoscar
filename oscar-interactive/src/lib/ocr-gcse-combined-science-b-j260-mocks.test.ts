import { describe, expect, it } from "vitest";
import { OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS } from "./ocr-gcse-combined-science-b-j260-mocks";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Combined Science B Twenty First Century J260",()=>{
  it("includes all four Foundation and four Higher components at the published tariffs",()=>{
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS).toHaveLength(8);
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3,4,5,6,7,8]);
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS.map(p=>p.tier)).toEqual([
      "Foundation","Foundation","Foundation","Foundation","Higher","Higher","Higher","Higher",
    ]);
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS.map(p=>p.maximumMarks)).toEqual([95,95,95,75,95,95,95,75]);
    for(const paper of OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Combined Science B (Twenty First Century)");
      expect(paper.specificationCode).toBe("J260");
      expect(paper.durationMinutes).toBe(105);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(paper.maximumMarks);
    }
  });

  it("matches the five-objective-question and written-response mark allocation",()=>{
    for(const paper of OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS){
      const objective=paper.questions.filter(q=>q.type==="mcq");
      const written=paper.questions.filter(q=>q.type!=="mcq");
      expect(objective).toHaveLength(5);
      expect(objective.reduce((sum,q)=>sum+q.marks,0)).toBe(10);
      expect(written.reduce((sum,q)=>sum+q.marks,0)).toBe(paper.maximumMarks-10);
      for(const q of objective){
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });

  it("covers the Biology, Chemistry, Physics and synoptic component content",()=>{
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS[0].topics).toEqual(expect.arrayContaining([
      "B1 You and your genes","B2 Keeping healthy","B3 Living together – food and ecosystems",
      "B4 Using food and controlling growth","B5 The human body – staying alive","B6 Life on Earth – past, present and future",
      "BCP7 Ideas about Science","BCP8 Practical Skills",
    ]));
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS[1].topics).toEqual(expect.arrayContaining([
      "C1 Air and water","C2 Chemical patterns","C3 Chemicals of the natural environment",
      "C4 Material choices","C5 Chemical analysis","C6 Making useful chemicals",
    ]));
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS[2].topics).toEqual(expect.arrayContaining([
      "P1 Radiation and waves","P2 Sustainable energy","P3 Electric circuits",
      "P4 Explaining motion","P5 Radioactive materials","P6 Matter – models and explanations",
    ]));
    expect(OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS[3].topics).toEqual(expect.arrayContaining([
      "B1–B6 Biology","C1–C6 Chemistry","P1–P6 Physics","BCP7 Ideas about Science","BCP8 Practical Skills",
    ]));
  });

  it("registers J260 separately from OCR Gateway J250 and single-science subjects",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["Combined Science A (Gateway)"]).toHaveLength(12);
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["Combined Science B (Twenty First Century)"]).toHaveLength(8);
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Biology).toBeDefined();
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Chemistry).toBeDefined();
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.Physics).toBeDefined();
  });

  it("keeps question identifiers unique and supplies indicative guidance",()=>{
    const questions=OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const q of questions){
      expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
      expect(q.guidance.trim().length,q.id).toBeGreaterThan(20);
    }
  });
});
