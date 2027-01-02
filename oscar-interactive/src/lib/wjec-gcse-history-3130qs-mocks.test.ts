import { describe, expect, it } from "vitest";
import { WJEC_GCSE_HISTORY_3130QS_MOCKS, WJEC_GCSE_HISTORY_3130QS_RULES } from "./wjec-gcse-history-3130qs-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("WJEC GCSE History 3130QS written unit mocks",()=>{
  const unit1=WJEC_GCSE_HISTORY_3130QS_MOCKS.filter(p=>p.specificationCode==="3130U1");
  const unit3=WJEC_GCSE_HISTORY_3130QS_MOCKS.filter(p=>p.specificationCode==="3130U3");
  it("registers six topic-specific routes for each of the two written units",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS).toHaveLength(12);
    expect(unit1).toHaveLength(6);
    expect(unit3).toHaveLength(6);
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect([1,3]).toContain(paper.paperNumber);
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(selectMockBlueprintQuestions(paper,{})).toHaveLength(4);
      expect(paper.questions.map(q=>q.marks)).toEqual([10,15,15,20]);
    }
    expect(new Set(WJEC_GCSE_HISTORY_3130QS_MOCKS.map(p=>p.id)).size).toBe(12);
  });
  it("covers all six official Welsh history and all six world history options",()=>{
    expect(unit1.map(p=>p.title)).toEqual(expect.arrayContaining([
      expect.stringContaining("1.1"),expect.stringContaining("1.2"),expect.stringContaining("1.3"),
      expect.stringContaining("1.4"),expect.stringContaining("1.5"),expect.stringContaining("1.6")
    ]));
    expect(unit3.map(p=>p.title)).toEqual(expect.arrayContaining([
      expect.stringContaining("3.1"),expect.stringContaining("3.2"),expect.stringContaining("3.3"),
      expect.stringContaining("3.4"),expect.stringContaining("3.5"),expect.stringContaining("3.6")
    ]));
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      expect(paper.topics).toHaveLength(1);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.sourceMaterial?.[0].text).toContain("not an authentic historical document");
      expect(paper.sourceMaterial?.[1].text).toContain("not an authentic historian quotation");
      expect(paper.questions[2].prompt).toContain("Item A");
      expect(paper.questions[3].prompt).toContain("Item B");
    }
  });
  it("preserves the medieval, early modern and modern spread across Units 1–3",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.permittedWrittenOptionPairs).toHaveLength(24);
    for(const [unit1Code,unit3Code] of WJEC_GCSE_HISTORY_3130QS_RULES.permittedWrittenOptionPairs){
      const era1=WJEC_GCSE_HISTORY_3130QS_RULES.unit1Eras.find(([code])=>code===unit1Code)?.[1];
      const era3=WJEC_GCSE_HISTORY_3130QS_RULES.unit3Eras.find(([code])=>code===unit3Code)?.[1];
      expect(era1).toBeDefined();
      expect(era3).toBeDefined();
      expect(era1).not.toBe(era3);
    }
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit2Options).toHaveLength(6);
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.periodRule).toContain("one medieval, one early modern and one modern");
  });
  it("does not present Unit 2 or Unit 4 NEAs as timed mock examinations",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS.every(p=>p.paperNumber===1||p.paperNumber===3)).toBe(true);
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.required).toContain("Units 2 and 4 are NEA");
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit4Rule).toContain("must not overlap");
  });
  it("keeps question IDs unique and registers WJEC GCSE History",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>40 && q.guidance.trim().length>50)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC?.History).toEqual(WJEC_GCSE_HISTORY_3130QS_MOCKS);
  });
});
