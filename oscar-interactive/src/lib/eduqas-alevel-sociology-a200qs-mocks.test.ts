import { describe, expect, it } from "vitest";
import { EDUQAS_ALEVEL_SOCIOLOGY_MOCKS } from "./eduqas-alevel-sociology-a200qs-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas A-level Sociology A200QS full mocks", () => {
  it("contains all three components with the published timings and marks", () => {
    expect(EDUQAS_ALEVEL_SOCIOLOGY_MOCKS).toHaveLength(3);
    const expected=[{marks:120,minutes:150},{marks:60,minutes:105},{marks:120,minutes:150}];
    for(const [index,paper] of EDUQAS_ALEVEL_SOCIOLOGY_MOCKS.entries()){
      expect(paper.board).toBe("Eduqas");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Sociology");
      expect(paper.specificationCode).toBe("A200QS");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("matches Component 1's 20 + 50 + 50 structure and every complete option", () => {
    const paper=EDUQAS_ALEVEL_SOCIOLOGY_MOCKS[0];
    expect(paper.questions.slice(0,2).map(q=>q.marks)).toEqual([5,15]);
    const groups=paper.optionalQuestionGroups??[];
    expect(groups).toHaveLength(2);
    expect(groups[0].questionSets).toHaveLength(2);
    expect(groups[1].questionSets).toHaveLength(3);
    for(const group of groups) for(const set of group.questionSets??[]){
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([5,10,35]);
    }
    const selections:Record<string,string[]>={};
    for(const group of groups) selections[group.id]=group.questionSets?.[0]??[];
    expect(selectMockBlueprintQuestions(paper,selections)?.reduce((s,q)=>s+q.marks,0)).toBe(120);
  });

  it("matches Component 2's 10-mark synopsis and 50-mark research-design structure", () => {
    const paper=EDUQAS_ALEVEL_SOCIOLOGY_MOCKS[1];
    expect(paper.questions.map(q=>q.marks)).toEqual([10,50]);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
    expect(paper.optionalQuestionGroups??[]).toHaveLength(0);
  });

  it("matches Component 3's 60-mark stratification section and four 60-mark optional topics", () => {
    const paper=EDUQAS_ALEVEL_SOCIOLOGY_MOCKS[2];
    expect(paper.questions.slice(0,3).map(q=>q.marks)).toEqual([5,20,35]);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(4);
    for(const set of group?.questionSets??[]){
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([5,20,35]);
      expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(120);
    }
  });

  it("uses unique IDs and complete source-based guidance", () => {
    const papers=EDUQAS_ALEVEL_SOCIOLOGY_MOCKS;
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
