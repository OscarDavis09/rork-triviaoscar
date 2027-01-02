import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./aqa-alevel-geography-7037-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA A-level Geography 7037 written-paper mocks", () => {
  it("contains both written papers with the published 120-mark, 2.5-hour structure", () => {
    expect(AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS).toHaveLength(2);
    for(const [index,paper] of AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS.entries()){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("7037");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.durationMinutes).toBe(150);
      expect(paper.maximumMarks).toBe(120);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(120);
    }
  });

  it("matches Paper 1's compulsory 36 marks plus 36- and 48-mark option bundles", () => {
    const paper=AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS[0];
    expect(paper.questions.slice(0,4).map(q=>q.marks)).toEqual([4,6,6,20]);
    expect(paper.questions.slice(0,4).reduce((s,q)=>s+q.marks,0)).toBe(36);
    const groups=paper.optionalQuestionGroups??[];
    expect(groups).toHaveLength(2);
    expect(groups[0].questionSets).toHaveLength(3);
    expect(groups[1].questionSets).toHaveLength(2);
    for(const set of groups[0].questionSets??[]) {
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([4,6,6,20]);
      expect(set.reduce((s,id)=>s+(paper.questions.find(q=>q.id===id)?.marks??0),0)).toBe(36);
    }
    for(const set of groups[1].questionSets??[]) {
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([1,1,1,1,6,9,9,20]);
      expect(set.reduce((s,id)=>s+(paper.questions.find(q=>q.id===id)?.marks??0),0)).toBe(48);
    }
    const selections:Record<string,string[]>={};
    for(const group of groups) selections[group.id]=group.questionSets?.[0]??[];
    expect(selectMockBlueprintQuestions(paper,selections)?.reduce((s,q)=>s+q.marks,0)).toBe(120);
    expect(selectMockBlueprintQuestions(paper,{})).toBeNull();
  });

  it("matches Paper 2's two compulsory 36-mark sections and 48-mark option bundle", () => {
    const paper=AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS[1];
    expect(paper.questions.slice(0,4).map(q=>q.marks)).toEqual([4,6,6,20]);
    expect(paper.questions.slice(4,8).map(q=>q.marks)).toEqual([4,6,6,20]);
    expect(paper.questions.slice(0,4).reduce((s,q)=>s+q.marks,0)).toBe(36);
    expect(paper.questions.slice(4,8).reduce((s,q)=>s+q.marks,0)).toBe(36);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const set of group?.questionSets??[]) {
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([1,1,1,1,6,9,9,20]);
      expect(set.reduce((s,id)=>s+(paper.questions.find(q=>q.id===id)?.marks??0),0)).toBe(48);
    }
    for(const set of group?.questionSets??[]){
      expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(120);
    }
  });

  it("keeps the teacher-assessed NEA distinct from timed written papers", () => {
    expect(AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS.every(paper=>!paper.title.includes("NEA"))).toBe(true);
    expect(AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS[0].questionTypes.some(type=>type.includes("NEA is a separate teacher-assessed"))).toBe(true);
  });

  it("uses unique IDs and complete source-based question guidance", () => {
    const papers=AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS;
    const ids=papers.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const q of paper.questions){
        expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
        expect(q.guidance.trim().length,q.id).toBeGreaterThan(0);
      }
    }
  });
});
