import { describe, expect, it } from "vitest";
import { OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS, OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS, OCR_GCSE_RELIGIOUS_STUDIES_J125_SHORT_MOCKS } from "./ocr-gcse-religious-studies-j625-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("OCR GCSE Religious Studies J625 component mocks",()=>{
  const group1=OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS.filter(p=>Number(p.specificationCode.split("/")[1])<=5);
  const group2=OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS.filter(p=>Number(p.specificationCode.split("/")[1])>=6);
  it("registers all five beliefs and practices and all five religion-perspective components",()=>{
    expect(OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS).toHaveLength(10);
    expect(group1).toHaveLength(5);
    expect(group2).toHaveLength(5);
    expect(group1.map(p=>p.specificationCode)).toEqual(["J625/01","J625/02","J625/03","J625/04","J625/05"]);
    expect(group2.map(p=>p.specificationCode)).toEqual(["J625/06","J625/07","J625/08","J625/09","J625/10"]);
  });
  it("matches the official component durations, marks and weights",()=>{
    for(const paper of group1){
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(63);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(63);
      expect(paper.questions).toHaveLength(10);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(63);
      expect(paper.questions.filter(q=>q.spagMarks===3)).toHaveLength(1);
    }
    for(const paper of group2){
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(126);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(126);
      expect(paper.questions).toHaveLength(16);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(126);
      expect(paper.questions.filter(q=>q.spagMarks===3)).toHaveLength(6);
    }
  });
  it("records the permitted combination rule and the four required themes",()=>{
    expect(OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS.group1).toHaveLength(5);
    expect(OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS.group2).toHaveLength(5);
    expect(OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS.rule).toContain("one of those same two religions");
    for(const paper of group2){
      expect(paper.topics).toEqual(["Relationships and families","The existence of God, gods and ultimate reality","Religion, peace and conflict","Dialogue between religious and non-religious beliefs and attitudes"]);
    }
  });
  it("uses unique question IDs, authentic command words and substantial guidance",()=>{
    for(const paper of OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>25 && q.guidance.trim().length>40)).toBe(true);
      expect(paper.questions.some(q=>/Discuss/.test(q.prompt))).toBe(true);
    }
  });

  it("matches the OCR J125 Short Course single-paper format and selectable Section A religions",()=>{
    const [paper]=OCR_GCSE_RELIGIOUS_STUDIES_J125_SHORT_MOCKS;
    expect(OCR_GCSE_RELIGIOUS_STUDIES_J125_SHORT_MOCKS).toHaveLength(1);
    expect(paper.specificationCode).toBe("J125/01");
    expect(paper.durationMinutes).toBe(120);
    expect(paper.maximumMarks).toBe(126);
    expect(getMockBlueprintMaximumMarks(paper)).toBe(126);
    expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(10);
    expect(paper.optionalQuestionGroups?.[0].questionSets).toHaveLength(3);
    for(const ids of paper.optionalQuestionGroups?.[0].questionSets??[]){
      const selected=paper.questions.filter(q=>!paper.optionalQuestionGroups?.[0].questionIds.includes(q.id)||ids.includes(q.id));
      expect(selected.reduce((sum,q)=>sum+q.marks,0)).toBe(126);
      expect(selected.filter(q=>q.topic==="Relationships and families"||q.topic==="Dialogue between religious and non-religious beliefs and attitudes").length).toBe(8);
      expect(selected.filter(q=>q.spagMarks===3)).toHaveLength(2);
    }
    expect(paper.questions.filter(q=>q.spagMarks===3)).toHaveLength(2);
    expect(paper.topics).toEqual(["Beliefs and teachings","Relationships and families","Dialogue between religious and non-religious beliefs and attitudes"]);
  });
  it("registers OCR Religious Studies in the GCSE mock catalogue",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD.OCR?.["Religious Studies"]).toEqual([...OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS,...OCR_GCSE_RELIGIOUS_STUDIES_J125_SHORT_MOCKS]);
  });
});
