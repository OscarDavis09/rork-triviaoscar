import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_HISTORY_7042_COMPONENT_1_MOCKS, AQA_ALEVEL_HISTORY_7042_COMPONENT_2_MOCKS, AQA_ALEVEL_HISTORY_7042_RULES, AQA_ALEVEL_HISTORY_FULL_MOCKS } from "./aqa-alevel-history-7042-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("AQA A-level History 7042 mock options",()=>{
  it("covers every published breadth and depth option",()=>{
    expect(AQA_ALEVEL_HISTORY_7042_COMPONENT_1_MOCKS).toHaveLength(12);
    expect(AQA_ALEVEL_HISTORY_7042_COMPONENT_2_MOCKS).toHaveLength(20);
    expect(AQA_ALEVEL_HISTORY_FULL_MOCKS).toHaveLength(32);
    expect(AQA_ALEVEL_HISTORY_7042_RULES.component1Options.map(o=>o.code)).toEqual(["1A","1B","1C","1D","1E","1F","1G","1H","1J","1K","1L"]);
    expect(AQA_ALEVEL_HISTORY_7042_RULES.component2Options.map(o=>o.code)).toEqual(["2A","2B","2C","2D","2E","2F","2G","2H","2J","2K","2L","2M","2N","2O","2P","2Q","2R","2S","2T"]);
  });
  it("uses the published 150-minute, 80-mark structure for every written component option",()=>{
    for(const paper of AQA_ALEVEL_HISTORY_FULL_MOCKS){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("History");
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(paper.questions).toHaveLength(4);
      expect(paper.questions[0].marks).toBe(30);
      expect(paper.questions.slice(1).map(q=>q.marks)).toEqual([25,25,25]);
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(2);
      expect(paper.sourceMaterial).toHaveLength(3);
      expect(paper.sourceMaterial?.every(source=>source.text.length>100)).toBe(true);
    }
  });
  it("requires exactly two essays from Section B and returns an 80-mark paper",()=>{
    for(const paper of AQA_ALEVEL_HISTORY_FULL_MOCKS){
      const group=paper.optionalQuestionGroups![0];
      const selected=selectMockBlueprintQuestions(paper,{[group.id]:group.questionIds.slice(0,2)});
      expect(selected).not.toBeNull();
      expect(selected?.length).toBe(3);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
    }
  });
  it("distinguishes British and non-British options and records prohibited combinations",()=>{
    const c1=AQA_ALEVEL_HISTORY_7042_RULES.component1Options;
    const c2=AQA_ALEVEL_HISTORY_7042_RULES.component2Options;
    expect(c1.filter(o=>o.british).map(o=>o.code)).toEqual(["1C","1D","1F","1G","1J"]);
    expect(c2.filter(o=>o.british).map(o=>o.code)).toEqual(["2A","2B","2D","2E","2M","2S"]);
    expect(AQA_ALEVEL_HISTORY_7042_RULES.prohibited).toHaveLength(2);
    expect(AQA_ALEVEL_HISTORY_7042_RULES.entry).toContain("3,500–4,500 word");
    expect(AQA_ALEVEL_HISTORY_7042_RULES.entry).toContain("NEA, not a timed written paper");
  });
  it("keeps interpretation and source analysis distinct and registers all options",()=>{
    expect(AQA_ALEVEL_HISTORY_7042_COMPONENT_1_MOCKS.every(p=>p.questionTypes[1].includes("interpretations"))).toBe(true);
    expect(AQA_ALEVEL_HISTORY_7042_COMPONENT_2_MOCKS.every(p=>p.questionTypes[1].includes("primary-source"))).toBe(true);
    for(const paper of AQA_ALEVEL_HISTORY_FULL_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>80 && q.guidance.trim().length>80)).toBe(true);
    }
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.AQA.History).toEqual(AQA_ALEVEL_HISTORY_FULL_MOCKS);
  });
});
