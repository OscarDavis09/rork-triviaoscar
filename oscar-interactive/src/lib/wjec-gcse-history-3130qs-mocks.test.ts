import { describe, expect, it } from "vitest";
import { WJEC_GCSE_HISTORY_3130QS_UNIT_1_MOCKS, WJEC_GCSE_HISTORY_3130QS_UNIT_3_MOCKS, WJEC_GCSE_HISTORY_3130QS_MOCKS, WJEC_GCSE_HISTORY_3130QS_RULES } from "./wjec-gcse-history-3130qs-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("WJEC GCSE History 3130QS mocks",()=>{
  it("registers all six Welsh-history and six world-history option routes",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_UNIT_1_MOCKS).toHaveLength(6);
    expect(WJEC_GCSE_HISTORY_3130QS_UNIT_3_MOCKS).toHaveLength(6);
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS).toHaveLength(12);
    expect(WJEC_GCSE_HISTORY_3130QS_UNIT_1_MOCKS.map(p=>p.topics[0])).toEqual(WJEC_GCSE_HISTORY_3130QS_RULES.unit1.options.map(o=>o.title));
    expect(WJEC_GCSE_HISTORY_3130QS_UNIT_3_MOCKS.map(p=>p.topics[0])).toEqual(WJEC_GCSE_HISTORY_3130QS_RULES.unit3.options.map(o=>o.title));
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.tier).toBe("Not applicable");
      expect(paper.specificationCode).toContain("3130");
    }
  });
  it("matches the 3130QS written-unit tariff and exact question mix",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3130QS_UNIT_1_MOCKS){
      expect(paper.paperNumber).toBe(1);
      expect(paper.questions.map(q=>q.marks)).toEqual([1,1,1,1,1,10,5,15,5,20]);
      expect(paper.questions.slice(0,5).every(q=>q.type==="mcq" && q.options?.length===4 && q.correctAnswerIndex!==undefined)).toBe(true);
      expect(paper.questions[5].prompt).toContain("Explain why");
      expect(paper.questions[7].prompt).toContain("How valuable is Item 1");
      expect(paper.questions[9].prompt).toContain("Items 2 and 3");
      expect(paper.optionalQuestionGroups).toBeUndefined();
      expect(paper.sourceMaterial).toHaveLength(3);
    }
    for(const paper of WJEC_GCSE_HISTORY_3130QS_UNIT_3_MOCKS){
      expect(paper.paperNumber).toBe(3);
      expect(paper.questions.map(q=>q.marks)).toEqual([5,10,5,15,5,20]);
      expect(paper.questions[3].prompt).toContain("Compare and contrast Items 1 and 2");
      expect(paper.questions[5].prompt).toContain("Evaluate the view in Item 3");
      expect(paper.sourceMaterial).toHaveLength(3);
    }
  });
  it("keeps the two NEA units out of the timed mock catalogue",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit2.assessment).toBe("On-screen NEA");
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit4.assessment).toBe("NEA");
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit2.durationMinutes).toBe(180);
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit4.durationMinutes).toBe(255);
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS.every(p=>p.paperNumber===1||p.paperNumber===3)).toBe(true);
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC.History.filter(p=>p.specificationCode.startsWith("3130QS"))).toEqual(WJEC_GCSE_HISTORY_3130QS_MOCKS);
  });
  it("uses unique original questions and clearly labelled constructed source material",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>25 && q.guidance.trim().length>20)).toBe(true);
      expect(paper.sourceMaterial?.every(s=>s.text.includes("original practice material"))).toBe(true);
    }
  });
});
