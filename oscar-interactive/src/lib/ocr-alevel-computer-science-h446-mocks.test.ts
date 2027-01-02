import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS, OCR_ALEVEL_COMPUTER_SCIENCE_H446_COMPONENT_RULES } from "./ocr-alevel-computer-science-h446-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("OCR A Level Computer Science H446 mock papers",()=>{
  const [paper1,paper2]=OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS;
  it("matches both written components' marks, duration, weighting and calculator rules",()=>{
    expect(OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS).toHaveLength(2);
    for(const paper of OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS){
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("OCR");
      expect(paper.subject).toBe("Computer Science");
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(140);
      expect(paper.calculatorAllowed).toBe(false);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(140);
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
    }
    expect(paper1.specificationCode).toBe("H446/01");
    expect(paper2.specificationCode).toBe("H446/02");
    expect(paper1.paperNumber).toBe(1);
    expect(paper2.paperNumber).toBe(2);
  });
  it("covers the full Computer Systems content and its 140-mark paper",()=>{
    expect(paper1.topics).toHaveLength(5);
    expect(paper1.questions).toHaveLength(12);
    expect(paper1.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(140);
    expect(paper1.topics.join(" ")).toContain("Legal, moral, cultural and ethical issues");
    expect(paper1.questions.some(q=>q.marks===20 && q.type==="long")).toBe(true);
  });
  it("covers Section A and the scenario-based Section B in Algorithms and Programming",()=>{
    expect(paper2.topics).toHaveLength(3);
    expect(paper2.questions).toHaveLength(10);
    expect(paper2.questions.slice(0,6).reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    expect(paper2.questions.slice(6).reduce((sum,q)=>sum+q.marks,0)).toBe(80);
    expect(paper2.sourceMaterial?.[0].text).toContain("regional public library");
    expect(paper2.questions.some(q=>/pseudocode/i.test(q.prompt))).toBe(true);
    expect(paper2.questions.some(q=>q.marks===30)).toBe(true);
  });
  it("identifies the Programming Project as NEA rather than a timed written paper",()=>{
    expect(OCR_ALEVEL_COMPUTER_SCIENCE_H446_COMPONENT_RULES.nonExam).toContain("non-exam assessment");
    expect(OCR_ALEVEL_COMPUTER_SCIENCE_H446_COMPONENT_RULES.nonExam).toContain("analysis (10), design (15), development and testing (25), and evaluation and documentation (20)");
    expect(OCR_ALEVEL_COMPUTER_SCIENCE_H446_COMPONENT_RULES.required).toContain("H446/03 or H446/04");
  });
  it("keeps question IDs unique and registers OCR A Level Computer Science",()=>{
    for(const paper of OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.OCR?.["Computer Science"]).toEqual(OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS);
  });
});
