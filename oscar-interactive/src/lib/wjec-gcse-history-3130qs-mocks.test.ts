import { describe, expect, it } from "vitest";
import { WJEC_GCSE_HISTORY_3130QS_MOCKS, WJEC_GCSE_HISTORY_3130QS_RULES } from "./wjec-gcse-history-3130qs-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("WJEC GCSE History 3130QS written unit mocks",()=>{
  const [unit1,unit3]=WJEC_GCSE_HISTORY_3130QS_MOCKS;
  it("registers only the two written units with the published assessment tariff",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS).toHaveLength(2);
    expect([unit1.specificationCode,unit3.specificationCode]).toEqual(["3130U1","3130U3"]);
    expect([unit1.durationMinutes,unit3.durationMinutes]).toEqual([60,60]);
    expect([unit1.maximumMarks,unit3.maximumMarks]).toEqual([60,60]);
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
    }
  });
  it("offers all six Welsh history and all six world history options",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionSets).toHaveLength(6);
      for(const ids of group?.questionSets??[]){
        expect(ids).toHaveLength(4);
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
      }
    }
    expect(unit1.topics).toHaveLength(6);
    expect(unit3.topics).toHaveLength(6);
  });
  it("preserves the one-medieval, one-early-modern and one-modern requirement across Units 1–3",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.permittedWrittenOptionPairs).toHaveLength(24);
    for(const [unit1Code,unit3Code] of WJEC_GCSE_HISTORY_3130QS_RULES.permittedWrittenOptionPairs){
      const era1=WJEC_GCSE_HISTORY_3130QS_RULES.unit1Eras.find(([code])=>code===unit1Code)?.[1];
      const era3=WJEC_GCSE_HISTORY_3130QS_RULES.unit3Eras.find(([code])=>code===unit3Code)?.[1];
      expect(era1).toBeDefined();
      expect(era3).toBeDefined();
      expect(era1).not.toBe(era3);
    }
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.periodRule).toContain("one medieval, one early modern and one modern");
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit2Options).toHaveLength(6);
  });
  it("does not present the Unit 2 or Unit 4 NEAs as timed mock examinations",()=>{
    expect(WJEC_GCSE_HISTORY_3130QS_MOCKS.map(p=>p.paperNumber)).toEqual([1,3]);
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.required).toContain("Units 2 and 4 are NEA");
    expect(WJEC_GCSE_HISTORY_3130QS_RULES.unit4Rule).toContain("must not overlap");
  });
  it("keeps IDs unique and registers WJEC GCSE History",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3130QS_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC?.History).toEqual(WJEC_GCSE_HISTORY_3130QS_MOCKS);
  });
});
