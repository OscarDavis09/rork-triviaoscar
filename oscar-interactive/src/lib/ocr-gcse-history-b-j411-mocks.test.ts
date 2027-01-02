import { describe, expect, it } from "vitest";
import { OCR_GCSE_HISTORY_B_J411_MOCKS } from "./ocr-gcse-history-b-j411-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [component1,component2,component3]=OCR_GCSE_HISTORY_B_J411_MOCKS;

describe("OCR GCSE History B J411 full mock papers",()=>{
  it("matches the three component groups, timings and published mark totals",()=>{
    expect(OCR_GCSE_HISTORY_B_J411_MOCKS).toHaveLength(3);
    expect(OCR_GCSE_HISTORY_B_J411_MOCKS.map(p=>p.maximumMarks)).toEqual([80,50,80]);
    expect(OCR_GCSE_HISTORY_B_J411_MOCKS.map(p=>p.durationMinutes)).toEqual([105,60,105]);
    for(const paper of OCR_GCSE_HISTORY_B_J411_MOCKS){
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("OCR");
      expect(paper.subject).toBe("History B");
      expect(paper.specificationCode).toContain("J411");
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });

  it("offers all thematic and British depth choices in Component Group 1",()=>{
    const [theme,depth]=component1.optionalQuestionGroups??[];
    expect(theme?.questionSets).toHaveLength(6);
    expect(depth?.questionSets).toHaveLength(6);
    for(const ids of theme?.questionSets??[]){
      expect(ids).toHaveLength(6);
      const selected=selectMockBlueprintQuestions(component1,{[theme!.id]:ids,[depth!.id]:depth!.questionSets![0]});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
    }
    for(const ids of depth?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(component1,{[theme!.id]:theme!.questionSets![0],[depth!.id]:ids});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
    }
    expect(component1.questions.some(q=>q.marks===12)).toBe(true);
    expect(component1.questions.some(q=>q.marks===20)).toBe(true);
  });

  it("matches the History Around Us any-two-of-three question format and SPaG tariff",()=>{
    const group=component2.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(2);
      const selected=selectMockBlueprintQuestions(component2,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(50);
      expect(selected?.every(q=>q.marks===25 && q.spagMarks===5)).toBe(true);
    }
    expect(component2.topics.some(topic=>topic.toLowerCase().includes("centre-approved local historical site"))).toBe(true);
    expect(component2.sourceMaterial?.[0].text).toContain("No generic or invented site facts are supplied");
  });

  it("offers every period and world depth option in Component Group 3",()=>{
    const [period,world]=component3.optionalQuestionGroups??[];
    expect(period?.questionSets).toHaveLength(6);
    expect(world?.questionSets).toHaveLength(6);
    for(const ids of period?.questionSets??[]){
      expect(ids).toHaveLength(6);
      const selected=selectMockBlueprintQuestions(component3,{[period!.id]:ids,[world!.id]:world!.questionSets![0]});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
    }
    for(const ids of world?.questionSets??[]){
      expect(ids).toHaveLength(3);
      const selected=selectMockBlueprintQuestions(component3,{[period!.id]:period!.questionSets![0],[world!.id]:ids});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
    }
    expect(component3.questions.some(q=>q.marks===7)).toBe(true);
    expect(component3.questions.some(q=>q.marks===15)).toBe(true);
    expect(component3.questions.some(q=>q.marks===18)).toBe(true);
  });

  it("uses unique route IDs, original practice sources and registers History B",()=>{
    for(const paper of OCR_GCSE_HISTORY_B_J411_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>0 && q.guidance.trim().length>20)).toBe(true);
      expect(paper.sourceMaterial?.every(source=>source.text.includes("constructed practice source") || source.text.includes("original practice interpretation") || source.text.includes("site-neutral"))).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["History B"]).toEqual(OCR_GCSE_HISTORY_B_J411_MOCKS);
  });
});
