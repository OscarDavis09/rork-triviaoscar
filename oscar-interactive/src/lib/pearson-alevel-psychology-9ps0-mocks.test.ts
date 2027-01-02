import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS } from "./pearson-alevel-psychology-9ps0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level Psychology 9PS0 full mocks", () => {
  it("contains all three papers with current timings, tariffs and calculator rules", () => {
    expect(PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS).toHaveLength(3);
    const expected=[{marks:90,minutes:135},{marks:90,minutes:135},{marks:80,minutes:120}];
    for(const [index,paper] of PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS.entries()){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Psychology");
      expect(paper.specificationCode).toBe("9PS0");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("matches Paper 1's five section totals", () => {
    const paper=PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS[0];
    expect(paper.questions.slice(0,5).reduce((s,q)=>s+q.marks,0)).toBe(16);
    expect(paper.questions.slice(5,9).map(q=>q.marks)).toEqual([4,3,3,8]);
    expect(paper.questions.slice(5,9).reduce((s,q)=>s+q.marks,0)).toBe(18);
    expect(paper.questions.slice(9,13).reduce((s,q)=>s+q.marks,0)).toBe(18);
    expect(paper.questions.slice(13,16).map(q=>q.marks)).toEqual([7,3,8]);
    expect(paper.questions.slice(16).map(q=>q.marks)).toEqual([8,12]);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(90);
  });

  it("matches Paper 2's 54-mark clinical section and three 36-mark optional bundles", () => {
    const paper=PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS[1];
    expect(paper.questions.slice(0,6).map(q=>q.marks)).toEqual([5,5,8,8,8,20]);
    expect(paper.questions.slice(0,6).reduce((s,q)=>s+q.marks,0)).toBe(54);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const set of group?.questionSets??[]){
      expect(set.reduce((s,id)=>s+(paper.questions.find(q=>q.id===id)?.marks??0),0)).toBe(36);
    }
    for(const set of group?.questionSets??[]){
      const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:set});
      expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(90);
    }
    const mixed=[...(group?.questionSets?.[0]??[]).slice(0,3),group?.questionSets?.[1]?.[3]??""];
    expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:mixed})).toBeNull();
  });

  it("matches Paper 3's research methods, review of studies and issues/debates tariffs", () => {
    const paper=PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS[2];
    expect(paper.questions.map(q=>q.marks)).toEqual([16,8,8,16,12,20]);
    expect(paper.questions.slice(0,2).reduce((s,q)=>s+q.marks,0)).toBe(24);
    expect(paper.questions.slice(2,4).reduce((s,q)=>s+q.marks,0)).toBe(24);
    expect(paper.questions.slice(4).reduce((s,q)=>s+q.marks,0)).toBe(32);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
  });

  it("uses unique IDs and complete prompts, guidance and study contexts", () => {
    const papers=PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS;
    const ids=papers.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const question of paper.questions){
        expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
        expect(Number.isInteger(question.marks) && question.marks>0,question.id).toBe(true);
      }
    }
  });
});
