import { describe, expect, it } from "vitest";
import { PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS } from "./pearson-alevel-economics-9ec0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel A-level Economics A 9EC0 full mocks", () => {
  it("contains all three 2-hour, 100-mark papers with correct paper codes", () => {
    expect(PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS).toHaveLength(3);
    for(const [index,paper] of PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS.entries()){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Economics");
      expect(paper.specificationCode).toBe("9EC0");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
    }
  });

  it("matches Papers 1 and 2 section tariffs of 25 + 50 + 25", () => {
    for(const paper of PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS.slice(0,2)){
      expect(paper.questions.slice(0,5).reduce((sum,q)=>sum+q.marks,0)).toBe(25);
      expect(paper.questions.slice(5,10).map(q=>q.marks)).toEqual([5,10,8,12,15]);
      expect(paper.questions.slice(5,10).reduce((sum,q)=>sum+q.marks,0)).toBe(50);
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionIds).toHaveLength(2);
      expect(group?.questionIds.every(id=>paper.questions.find(q=>q.id===id)?.marks===25)).toBe(true);
      const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:[group?.questionIds[0]??""]});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    }
  });

  it("matches Paper 3's two 50-mark synoptic data-response sections", () => {
    const paper=PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS[2];
    expect(paper.questions.slice(0,5).map(q=>q.marks)).toEqual([5,10,10,25,25]);
    expect(paper.questions.slice(5).map(q=>q.marks)).toEqual([5,10,10,25,25]);
    expect(paper.optionalQuestionGroups).toHaveLength(2);
    const selections:Record<string,string[]>={};
    for(const group of paper.optionalQuestionGroups??[]) selections[group.id]=[group.questionIds[0]];
    const selected=selectMockBlueprintQuestions(paper,selections);
    expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    expect(selected).toHaveLength(8);
  });

  it("uses unique IDs, valid prompts and source material for all questions", () => {
    const paperIds=PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS.map(p=>p.id);
    expect(new Set(paperIds).size).toBe(3);
    const questions=PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const paper of PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const question of paper.questions){
        expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
        expect(Number.isInteger(question.marks) && question.marks>0,question.id).toBe(true);
      }
    }
  });
});
