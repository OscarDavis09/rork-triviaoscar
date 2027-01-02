import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_POLITICS_7152_PAPER_1, AQA_ALEVEL_POLITICS_7152_PAPER_2, AQA_ALEVEL_POLITICS_7152_PAPER_3, AQA_ALEVEL_POLITICS_7152_RULES, AQA_ALEVEL_POLITICS_FULL_MOCKS } from "./aqa-alevel-politics-7152-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("AQA A-level Politics 7152 mocks",()=>{
  it("registers all three 2-hour, 77-mark compulsory papers",()=>{
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_1).toHaveLength(1);
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_2).toHaveLength(1);
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_3).toHaveLength(15);
    expect(AQA_ALEVEL_POLITICS_FULL_MOCKS).toHaveLength(17);
    for(const paper of AQA_ALEVEL_POLITICS_FULL_MOCKS){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Politics");
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(77);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(77);
      expect(paper.specificationReferenceUrl).toContain("7152");
    }
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_1[0].specificationCode).toBe("7152/1");
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_2[0].specificationCode).toBe("7152/2");
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_3.every(p=>p.specificationCode==="7152/3")).toBe(true);
  });
  it("uses three compulsory 9-mark questions, a 25-mark extract and one 25-mark essay",()=>{
    for(const paper of [...AQA_ALEVEL_POLITICS_7152_PAPER_1,...AQA_ALEVEL_POLITICS_7152_PAPER_2]){
      expect(paper.questions.map(q=>q.marks)).toEqual([9,9,9,25,25,25]);
      expect(paper.questions[3].title).toContain("Extract");
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.sourceMaterial).toHaveLength(2);
      const group=paper.optionalQuestionGroups![0];
      const selected=selectMockBlueprintQuestions(paper,{[group.id]:[group.questionIds[0]]});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(77);
      expect(selected?.length).toBe(5);
    }
  });
  it("covers all three core and five non-core ideologies in 15 complete Paper 3 routes",()=>{
    expect(AQA_ALEVEL_POLITICS_7152_RULES.coreIdeologies).toEqual(["Liberalism","Conservatism","Socialism"]);
    expect(AQA_ALEVEL_POLITICS_7152_RULES.otherIdeologies).toEqual(["Anarchism","Ecologism","Feminism","Multiculturalism","Nationalism"]);
    const combos=new Set(AQA_ALEVEL_POLITICS_7152_PAPER_3.map(p=>p.title.split("· ").slice(-1)[0]));
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_3).toHaveLength(15);
    for(const paper of AQA_ALEVEL_POLITICS_7152_PAPER_3){
      expect(paper.questions.map(q=>q.marks)).toEqual([9,9,9,25,25,25]);
      expect(paper.questions.slice(0,3).map(q=>q.topic)).toEqual(["Liberalism","Conservatism","Socialism"]);
      expect(paper.questions[3].title).toContain("extract-based");
      expect(paper.optionalQuestionGroups?.[0].requiredCount).toBe(1);
      expect(paper.sourceMaterial).toHaveLength(2);
      const thinker=paper.title.includes("Liberalism extract")?"John Stuart Mill":paper.title.includes("Conservatism extract")?"Edmund Burke":"Karl Marx";
      expect(paper.sourceMaterial?.[0].title).toContain(thinker);
      expect(paper.sourceMaterial?.every(source=>source.text.includes("not a direct quotation"))).toBe(true);
      const group=paper.optionalQuestionGroups![0];
      const selected=selectMockBlueprintQuestions(paper,{[group.id]:[group.questionIds[1]]});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(77);
    }
    expect(combos.size).toBe(15);
  });
  it("keeps the comparative requirement on Paper 2 and registers Politics in the catalogue",()=>{
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_2[0].questionTypes.some(t=>t.includes("comparative essay questions"))).toBe(true);
    expect(AQA_ALEVEL_POLITICS_7152_PAPER_1[0].questionTypes.some(t=>t.includes("comparative essays"))).toBe(false);
    expect(AQA_ALEVEL_POLITICS_7152_RULES.paperStructure).toContain("All three papers are compulsory");
    expect(ALEVEL_FULL_MOCKS_BY_BOARD.AQA.Politics).toEqual(AQA_ALEVEL_POLITICS_FULL_MOCKS);
    for(const paper of AQA_ALEVEL_POLITICS_FULL_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>50 && q.guidance.trim().length>50)).toBe(true);
    }
  });
});
