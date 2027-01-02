import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { OCR_ALEVEL_HISTORY_H505_GROUP_1_MOCKS, OCR_ALEVEL_HISTORY_H505_GROUP_2_MOCKS, OCR_ALEVEL_HISTORY_H505_GROUP_3_MOCKS, OCR_ALEVEL_HISTORY_H505_MOCKS, OCR_ALEVEL_HISTORY_H505_RULES } from "./ocr-alevel-history-h505-mocks";

describe("OCR A-level History A H505 mocks",()=>{
  it("registers all 13 British, 24 non-British and 21 thematic options",()=>{
    expect(OCR_ALEVEL_HISTORY_H505_GROUP_1_MOCKS).toHaveLength(13);
    expect(OCR_ALEVEL_HISTORY_H505_GROUP_2_MOCKS).toHaveLength(24);
    expect(OCR_ALEVEL_HISTORY_H505_GROUP_3_MOCKS).toHaveLength(21);
    expect(OCR_ALEVEL_HISTORY_H505_MOCKS).toHaveLength(58);
    for(const paper of OCR_ALEVEL_HISTORY_H505_MOCKS){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("History");
      expect(paper.specificationCode).toContain("H505/");
      expect(paper.tier).toBe("Not applicable");
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.questions.every(q=>q.prompt.trim().length>40 && q.guidance.trim().length>50)).toBe(true);
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it("provides substantial, distinct constructed source perspectives for British enquiries and thematic interpretations",()=>{
    for(const paper of OCR_ALEVEL_HISTORY_H505_GROUP_1_MOCKS){
      expect(paper.sourceMaterial).toHaveLength(4);
      const texts=paper.sourceMaterial??[];
      expect(new Set(texts.map(s=>s.text)).size).toBe(4);
      for(const source of texts){
        expect(source.text).toContain("Original constructed practice source");
        expect(source.text).toContain(paper.title.split(" · ").slice(-1)[0].split(" ").slice(0,2).join(" "));
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(80);
      }
    }
    for(const paper of OCR_ALEVEL_HISTORY_H505_GROUP_3_MOCKS){
      expect(paper.sourceMaterial).toHaveLength(2);
      for(const source of paper.sourceMaterial??[]){
        expect(source.text).toContain("Original constructed interpretation");
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(75);
      }
    }
  });
  it("matches the British period study and enquiry tariff",()=>{
    for(const paper of OCR_ALEVEL_HISTORY_H505_GROUP_1_MOCKS){
      expect(paper.paperNumber).toBe(1);
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(50);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,20,20]);
      expect(paper.sourceMaterial).toHaveLength(4);
      expect(paper.sourceMaterial?.every(s=>s.text.includes("not an authentic historical document"))).toBe(true);
      const group=paper.optionalQuestionGroups![0];
      expect(group.requiredCount).toBe(1);
      expect(selectMockBlueprintQuestions(paper,{[group.id]:[group.questionIds[0]]})?.map(q=>q.marks)).toEqual([30,20]);
    }
  });
  it("matches the non-British two-part question tariff and preserves whole-question bundles",()=>{
    for(const paper of OCR_ALEVEL_HISTORY_H505_GROUP_2_MOCKS){
      expect(paper.paperNumber).toBe(2);
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(30);
      expect(paper.questions.map(q=>q.marks)).toEqual([10,20,10,20]);
      const group=paper.optionalQuestionGroups![0];
      expect(group.questionSets).toHaveLength(2);
      expect(selectMockBlueprintQuestions(paper,{[group.id]:group.questionSets![0]})?.map(q=>q.marks)).toEqual([10,20]);
      expect(selectMockBlueprintQuestions(paper,{[group.id]:[group.questionIds[0],group.questionIds[3]]})).toBeNull();
    }
  });
  it("matches the thematic study and interpretations tariff",()=>{
    for(const paper of OCR_ALEVEL_HISTORY_H505_GROUP_3_MOCKS){
      expect(paper.paperNumber).toBe(3);
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.questions.map(q=>q.marks)).toEqual([30,25,25,25]);
      expect(paper.sourceMaterial).toHaveLength(2);
      const group=paper.optionalQuestionGroups![0];
      expect(group.requiredCount).toBe(2);
      expect(selectMockBlueprintQuestions(paper,{[group.id]:group.questionIds.slice(0,2)})?.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
    }
  });
  it("records the mandatory NEA and the 200-year and restricted-combination rules",()=>{
    expect(OCR_ALEVEL_HISTORY_H505_RULES.required).toContain("mandatory NEA Y100");
    expect(OCR_ALEVEL_HISTORY_H505_RULES.assessment.nea.wordCount).toBe("3000–4000 words");
    const dates=(code:string,group:"group1"|"group2"|"group3")=>{
      const list=OCR_ALEVEL_HISTORY_H505_RULES[group];
      return list.find(option=>option.code===code);
    };
    const valid=(a:string,b:string,c:string)=>{
      const x=dates(a,"group1"),y=dates(b,"group2"),z=dates(c,"group3");
      if(!x||!y||!z) return false;
      const span=Math.max(x.end,y.end,z.end)-Math.min(x.start,y.start,z.start);
      const restricted=OCR_ALEVEL_HISTORY_H505_RULES.restrictions.some(pair=>
        (pair[0]===a&&pair[1]===c)||(pair[0]===b&&pair[1]===c)
      );
      return span>=200&&!restricted;
    };
    expect(valid("Y101","Y224","Y319")).toBe(true);
    expect(valid("Y113","Y224","Y321")).toBe(false);
    expect(valid("Y101","Y224","Y302")).toBe(false);
    expect(valid("Y106","Y224","Y306")).toBe(false);
    expect(valid("Y107","Y224","Y307")).toBe(false);
    expect(valid("Y113","Y219","Y318")).toBe(false);
  });
  it("registers OCR History A in the A-level catalogue",()=>{
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.OCR.History).toEqual(OCR_ALEVEL_HISTORY_H505_MOCKS);
  });
});
