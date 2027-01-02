import { describe, expect, it } from "vitest";
import { OCR_GCSE_BIOLOGY_A_MOCKS } from "./ocr-gcse-biology-a-j247-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("OCR Gateway GCSE Biology A J247 full mock papers", () => {
  it("contains the four official written-paper routes with the correct tier, duration and tariff", () => {
    expect(OCR_GCSE_BIOLOGY_A_MOCKS.map(p=>p.specificationCode)).toEqual(["J247/01","J247/03","J247/02","J247/04"]);
    expect(OCR_GCSE_BIOLOGY_A_MOCKS.map(p=>p.tier)).toEqual(["Foundation","Higher","Foundation","Higher"]);
    expect(OCR_GCSE_BIOLOGY_A_MOCKS.every(p=>p.durationMinutes===105&&p.maximumMarks===90)).toBe(true);
    expect(OCR_GCSE_BIOLOGY_A_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===90)).toBe(true);
  });

  it("provides 15 marks of multiple-choice assessment and 75 marks of structured responses per paper", () => {
    for(const paper of OCR_GCSE_BIOLOGY_A_MOCKS){
      expect(paper.questions.filter(q=>q.type==="mcq").reduce((sum,q)=>sum+q.marks,0)).toBe(15);
      expect(paper.questions.filter(q=>q.type!=="mcq").reduce((sum,q)=>sum+q.marks,0)).toBe(75);
      expect(getMockBlueprintQuestionCount(paper)).toBe(paper.questions.length);
      expect(paper.questions.some(q=>q.marks===6&&q.guidance.includes("Level 3"))).toBe(true);
    }
  });

  it("assesses the correct topic families, with synoptic coverage on Papers 2 and 4", () => {
    const p1=OCR_GCSE_BIOLOGY_A_MOCKS[0],p3=OCR_GCSE_BIOLOGY_A_MOCKS[1];
    const p2=OCR_GCSE_BIOLOGY_A_MOCKS[2],p4=OCR_GCSE_BIOLOGY_A_MOCKS[3];
    expect(p1.topics).toContain("B1 Cell level systems");
    expect(p1.topics).toContain("B7 Practical skills");
    expect(p3.topics).toContain("B3 Organism level systems");
    expect(p2.topics).toContain("B4 Community level systems");
    expect(p2.topics).toContain("Synoptic B1–B3");
    expect(p4.topics).toContain("B6 Global challenges");
    expect(p4.topics).toContain("Synoptic B1–B3");
  });

  it("has unique question IDs and substantive indicative marking guidance", () => {
    const questions=OCR_GCSE_BIOLOGY_A_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    expect(questions.every(q=>q.prompt.trim().length>25)).toBe(true);
    expect(questions.every(q=>q.guidance.trim().length>45)).toBe(true);
    expect(OCR_GCSE_BIOLOGY_A_MOCKS.every(p=>p.questions.filter(q=>q.type==="mcq").every(q=>q.options?.length===4&&q.correctAnswerIndex!==undefined))).toBe(true);
  });
});
