import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_HISTORY_C100QS_MOCKS, EDUQAS_GCSE_HISTORY_C100QS_RULES } from "./eduqas-gcse-history-c100qs-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("Eduqas GCSE History C100QS four-paper mock set",()=>{
  const [british,nonBritish,period,thematic]=EDUQAS_GCSE_HISTORY_C100QS_MOCKS;
  it("matches the four paper durations and raw mark totals",()=>{
    expect(EDUQAS_GCSE_HISTORY_C100QS_MOCKS).toHaveLength(4);
    expect([british.durationMinutes,nonBritish.durationMinutes,period.durationMinutes,thematic.durationMinutes]).toEqual([60,60,45,75]);
    expect([british.maximumMarks,nonBritish.maximumMarks,period.maximumMarks,thematic.maximumMarks]).toEqual([53,53,45,59]);
    for(const paper of EDUQAS_GCSE_HISTORY_C100QS_MOCKS){
      expect(paper.board).toBe("Eduqas");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });
  it("offers four British and four non-British depth options with source analysis and SPaG",()=>{
    for(const paper of [british,nonBritish]){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionSets).toHaveLength(4);
      for(const ids of group?.questionSets??[]){
        expect(ids).toHaveLength(4);
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(53);
        expect(selected?.filter(q=>q.spagMarks===3)).toHaveLength(1);
      }
    }
    expect(british.topics).toHaveLength(4);
    expect(nonBritish.topics).toHaveLength(4);
    expect(british.sourceMaterial?.length).toBe(8);
    expect(nonBritish.sourceMaterial?.length).toBe(8);
  });
  it("offers four period studies and four thematic studies",()=>{
    for(const [paper,marks] of [[period,45],[thematic,59]] as const){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionSets).toHaveLength(4);
      for(const ids of group?.questionSets??[]){
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(marks);
      }
    }
    expect(period.topics).toEqual(["The Development of the USA, 1929–2000","The Development of Germany, 1919–1991","The Development of the USSR, 1924–1991","The Development of the UK, 1919–1990"]);
    expect(thematic.topics).toHaveLength(4);
    expect(thematic.questions.filter(q=>q.spagMarks===4)).toHaveLength(4);
  });
  it("records the different-era rule and source authenticity",()=>{
    expect(EDUQAS_GCSE_HISTORY_C100QS_RULES.required).toContain("All four written papers");
    expect(EDUQAS_GCSE_HISTORY_C100QS_RULES.eraRule).toContain("different historical eras");
    expect(EDUQAS_GCSE_HISTORY_C100QS_RULES.permittedDepthPairs).toHaveLength(10);
    expect(EDUQAS_GCSE_HISTORY_C100QS_RULES.sourceNote).toContain("constructed practice sources");
  });
  it("keeps all IDs unique and registers Eduqas GCSE History",()=>{
    for(const paper of EDUQAS_GCSE_HISTORY_C100QS_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.Eduqas?.History).toEqual(EDUQAS_GCSE_HISTORY_C100QS_MOCKS);
  });
});
