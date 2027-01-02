import { describe, expect, it } from "vitest";
import { OCR_GCSE_HISTORY_A_J410_MOCKS } from "./ocr-gcse-history-a-j410-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [component1,component2,component3]=OCR_GCSE_HISTORY_A_J410_MOCKS;

describe("OCR GCSE History A J410 full mock papers",()=>{
  it("matches the three component groups, current timings and tariffs",()=>{
    expect(OCR_GCSE_HISTORY_A_J410_MOCKS).toHaveLength(3);
    expect(OCR_GCSE_HISTORY_A_J410_MOCKS.map(p=>p.maximumMarks)).toEqual([105,50,55]);
    expect(OCR_GCSE_HISTORY_A_J410_MOCKS.map(p=>p.durationMinutes)).toEqual([105,60,75]);
    for(const paper of OCR_GCSE_HISTORY_A_J410_MOCKS){
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("OCR");
      expect(paper.subject).toBe("History A");
      expect(paper.specificationCode).toContain("J410");
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });

  it("includes the common 1918–1975 period study and every non-British depth option",()=>{
    expect(component1.questions.filter(q=>q.id.includes("-period-"))).toHaveLength(4);
    expect(component1.optionalQuestionGroups?.[0]?.questionSets).toHaveLength(5);
    for(const ids of component1.optionalQuestionGroups?.[0]?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(component1,{[component1.optionalQuestionGroups![0].id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(105);
    }
    expect(component1.questions.some(q=>q.marks===25 && q.spagMarks===5)).toBe(true);
    expect(component1.topics).toContain("China 1950–1981: The people and the state");
    expect(component1.topics).toContain("South Africa 1960–1994: The people and the state");
  });

  it("covers all three British thematic studies with four-question routes",()=>{
    expect(component2.optionalQuestionGroups?.[0]?.questionSets).toHaveLength(3);
    for(const ids of component2.optionalQuestionGroups?.[0]?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(component2,{[component2.optionalQuestionGroups![0].id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(50);
    }
    expect(component2.questions.some(q=>q.marks===14)).toBe(true);
    expect(component2.questions.some(q=>q.marks===24)).toBe(true);
  });

  it("preserves OCR's linked thematic, British-depth and historic-environment routes",()=>{
    const group=component3.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(component3,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(55);
    }
    expect(component3.topics.some(topic=>topic.includes("Impact of Empire on Britain") && topic.includes("Spitalfields"))).toBe(true);
    expect(component3.topics.some(topic=>topic.includes("English Reformation") && topic.includes("Kenilworth Castle"))).toBe(true);
    expect(component3.topics.some(topic=>topic.includes("Personal Rule to Restoration") && topic.includes("Kenilworth Castle"))).toBe(true);
    expect(component3.questions.some(q=>q.marks===25 && q.spagMarks===5)).toBe(true);
    const linkedPairs = [
      ["Migration to Britain", "Impact of Empire on Britain", "Spitalfields"],
      ["Power: Monarchy and Democracy", "English Reformation", "Kenilworth Castle"],
      ["War and British Society", "Personal Rule to Restoration", "Kenilworth Castle"],
    ];
    for (const [theme,depth,site] of linkedPairs) {
      expect(component2.topics.some(topic=>topic.includes(theme))).toBe(true);
      expect(component3.topics.some(topic=>topic.includes(depth) && topic.includes(site))).toBe(true);
    }
  });

  it("labels all constructed historical material and registers the OCR History A catalogue",()=>{
    for(const paper of OCR_GCSE_HISTORY_A_J410_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>0 && q.guidance.trim().length>20)).toBe(true);
      expect(paper.sourceMaterial?.every(source=>source.text.includes("constructed practice source") || source.text.includes("original practice interpretation"))).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["History A"]).toEqual(OCR_GCSE_HISTORY_A_J410_MOCKS);
  });
});
