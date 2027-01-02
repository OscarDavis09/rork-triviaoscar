import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { WJEC_ALEVEL_HISTORY_1100QS_UNIT_1_MOCKS, WJEC_ALEVEL_HISTORY_1100QS_UNIT_2_MOCKS, WJEC_ALEVEL_HISTORY_1100QS_UNIT_3_MOCKS, WJEC_ALEVEL_HISTORY_1100QS_UNIT_4_MOCKS, WJEC_ALEVEL_HISTORY_1100QS_MOCKS, WJEC_ALEVEL_HISTORY_1100QS_RULES, WJEC_ALEVEL_HISTORY_1100QS_NEA, isValidWjecAlevelHistoryCombination, getWjecAlevelHistoryChronologicalSpan } from "./wjec-alevel-history-1100qs-mocks";

describe("WJEC A-level History 1100QS",()=>{
  it("registers all eight Unit 1, eight depth, ten Unit 3 and eight Unit 4 options",()=>{
    expect(WJEC_ALEVEL_HISTORY_1100QS_UNIT_1_MOCKS).toHaveLength(8);
    expect(WJEC_ALEVEL_HISTORY_1100QS_UNIT_2_MOCKS).toHaveLength(8);
    expect(WJEC_ALEVEL_HISTORY_1100QS_UNIT_3_MOCKS).toHaveLength(10);
    expect(WJEC_ALEVEL_HISTORY_1100QS_UNIT_4_MOCKS).toHaveLength(8);
    expect(WJEC_ALEVEL_HISTORY_1100QS_MOCKS).toHaveLength(34);
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("History");
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.questions.every(q=>q.prompt.trim().length>45 && q.guidance.trim().length>60)).toBe(true);
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it("matches Unit 1's two 30-mark essay choices in each section",()=>{
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_1_MOCKS){
      expect(paper.durationMinutes).toBe(90);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,30,30,30]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,1]);
      expect(paper.optionalQuestionGroups?.map(g=>g.questionIds.length)).toEqual([2,2]);
      const option=Number(paper.specificationCode.split("-").at(-1));
      const dates=WJEC_ALEVEL_HISTORY_1100QS_RULES.unit1Options.find(o=>o.number===option)!;
      const shortSpan=dates.shortEnd!-dates.shortStart!;
      expect(shortSpan).toBeGreaterThanOrEqual(15);
      expect(shortSpan).toBeLessThanOrEqual(40);
      expect(paper.questions[0].prompt).toContain(String(dates.shortStart));
      expect(paper.questions[1].prompt).toContain(String(dates.shortEnd));
      const groups=paper.optionalQuestionGroups!;
      const selected=selectMockBlueprintQuestions(paper,{[groups[0].id]:[groups[0].questionIds[0]],[groups[1].id]:[groups[1].questionIds[1]]});
      expect(selected?.map(q=>q.marks)).toEqual([30,30]);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    }
  });
  it("matches Unit 2's three-source and historical-interpretations questions",()=>{
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_2_MOCKS){
      expect(paper.durationMinutes).toBe(105);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,30]);
      expect(paper.sourceMaterial).toHaveLength(5);
      expect(paper.sourceMaterial?.slice(0,3).every(s=>s.text.includes("not an authentic historical document"))).toBe(true);
      expect(paper.sourceMaterial?.slice(3).every(s=>s.text.includes("not a quotation from a published historian"))).toBe(true);
      expect(paper.questions[0].prompt).toContain("Sources A, B and C");
      expect(paper.questions[1].prompt).toContain("Interpretations 1 and 2");
    }
  });
  it("provides distinct, substantial and option-specific constructed sources for depth studies",()=>{
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_2_MOCKS){
      expect(paper.sourceMaterial).toHaveLength(5);
      expect(new Set((paper.sourceMaterial??[]).map(s=>s.text)).size).toBe(5);
      for(const source of paper.sourceMaterial??[]){
        expect(source.text).toContain("Original constructed");
        expect(source.text).toContain(paper.topics[0]);
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(75);
      }
    }
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_4_MOCKS){
      expect(paper.sourceMaterial).toHaveLength(3);
      for(const source of paper.sourceMaterial??[]){
        expect(source.text).toContain("Original constructed");
        expect(source.text).toContain(paper.topics[0]);
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(75);
      }
    }
  });
  it("matches Unit 3's whole-period and focused compulsory essays",()=>{
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_3_MOCKS){
      expect(paper.durationMinutes).toBe(105);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,30]);
      expect(paper.questions[0].prompt).toContain("whole period");
      expect(paper.questions[1].prompt).toContain("significance");
    }
  });
  it("matches Unit 4's three-source question and later-depth essay",()=>{
    for(const paper of WJEC_ALEVEL_HISTORY_1100QS_UNIT_4_MOCKS){
      expect(paper.durationMinutes).toBe(105);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,30]);
      expect(paper.sourceMaterial).toHaveLength(3);
      expect(paper.questions[0].prompt).toContain("Sources A, B and C");
      expect(paper.questions[1].prompt).toContain("later part");
      expect(paper.specificationCode.replace("1100U40","1100U20")).toContain("1100U20");
    }
  });
  it("enforces the exact WJEC Unit 1/depth and Unit 3 permitted-combination table",()=>{
    expect(WJEC_ALEVEL_HISTORY_1100QS_RULES.allowedUnit3ByUnit1Depth).toEqual(expect.objectContaining({1:expect.any(Object),8:expect.any(Object)}));
    let validCount=0;
    for(const [unit1,depths] of Object.entries(WJEC_ALEVEL_HISTORY_1100QS_RULES.allowedUnit3ByUnit1Depth)){
      for(const [depth,unit3Options] of Object.entries(depths)){
        for(const unit3 of unit3Options){
          expect(isValidWjecAlevelHistoryCombination(Number(unit1),Number(depth),unit3)).toBe(true);
          expect(getWjecAlevelHistoryChronologicalSpan(Number(unit1),Number(depth),unit3)).not.toBeNull();
          validCount++;
        }
      }
    }
    expect(validCount).toBeGreaterThan(200);
    expect(isValidWjecAlevelHistoryCombination(1,1,1)).toBe(false);
    expect(isValidWjecAlevelHistoryCombination(5,5,1)).toBe(false);
    expect(isValidWjecAlevelHistoryCombination(4,7,9)).toBe(false);
    expect(isValidWjecAlevelHistoryCombination(99,1,1)).toBe(false);
    // The specification's published permitted-combination table is authoritative; its option title date ranges can yield a shorter nominal span for an expressly listed route.
    expect(isValidWjecAlevelHistoryCombination(7,4,6)).toBe(true);
    expect(getWjecAlevelHistoryChronologicalSpan(7,4,6)).toBe(159);
  });
  it("keeps Unit 2 and Unit 4 on the same depth option and keeps Unit 5 outside timed mocks",()=>{
    expect(WJEC_ALEVEL_HISTORY_1100QS_UNIT_2_MOCKS.map(p=>p.specificationCode.replace("1100U20",""))).toEqual(WJEC_ALEVEL_HISTORY_1100QS_UNIT_4_MOCKS.map(p=>p.specificationCode.replace("1100U40","")));
    expect(WJEC_ALEVEL_HISTORY_1100QS_NEA.code).toBe("1100UN");
    expect(WJEC_ALEVEL_HISTORY_1100QS_NEA.maximumMarks).toBe(60);
    expect(WJEC_ALEVEL_HISTORY_1100QS_NEA.weighting).toBe(20);
    expect(WJEC_ALEVEL_HISTORY_1100QS_NEA.wordCount).toBe("3000–4000 words");
    expect(WJEC_ALEVEL_HISTORY_1100QS_NEA.notATimedMock).toBe(true);
    expect(WJEC_ALEVEL_HISTORY_1100QS_MOCKS.every(p=>p.paperNumber>=1&&p.paperNumber<=4)).toBe(true);
  });
  it("registers WJEC A-level History in the catalogue",()=>{
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.WJEC.History).toEqual(WJEC_ALEVEL_HISTORY_1100QS_MOCKS);
  });
});
