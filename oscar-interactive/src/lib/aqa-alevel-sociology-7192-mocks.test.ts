import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS } from "./aqa-alevel-sociology-7192-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA A-level Sociology 7192 full mocks", () => {
  it("contains all three 2-hour, 80-mark papers", () => {
    expect(AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS).toHaveLength(3);
    for (const [index,paper] of AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS.entries()) {
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Sociology");
      expect(paper.specificationCode).toBe("7192");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
    }
  });

  it("matches Paper 1's Education, Methods in Context and Theory and Methods tariffs", () => {
    const paper=AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS[0];
    expect(paper.questions.map(question=>question.marks)).toEqual([4,6,10,30,20,10]);
    expect(paper.questions.reduce((sum,question)=>sum+question.marks,0)).toBe(80);
  });

  it("requires one complete topic bundle from each of Paper 2's two option groups", () => {
    const paper=AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS[1];
    expect(paper.optionalQuestionGroups).toHaveLength(2);
    for(const group of paper.optionalQuestionGroups??[]){
      expect(group.questionSets).toHaveLength(4);
      for(const set of group.questionSets??[]){
        expect(set).toHaveLength(3);
        expect(set.map(id=>paper.questions.find(question=>question.id===id)?.marks)).toEqual([10,10,20]);
      }
    }
    const selections:Record<string,string[]>={};
    for(const group of paper.optionalQuestionGroups??[]) selections[group.id]=group.questionSets?.[0]??[];
    const selected=selectMockBlueprintQuestions(paper,selections);
    expect(selected).not.toBeNull();
    expect(selected?.reduce((sum,question)=>sum+question.marks,0)).toBe(80);
    expect(selected?.filter(question=>question.topic==="Culture and Identity")).toHaveLength(3);
    expect(selected?.filter(question=>question.topic==="Beliefs in Society")).toHaveLength(3);
    expect(selectMockBlueprintQuestions(paper,{})).toBeNull();
    const mixed={...selections,[paper.optionalQuestionGroups?.[0].id??""]:[...(paper.optionalQuestionGroups?.[0].questionSets?.[0]??[]).slice(0,2),paper.optionalQuestionGroups?.[0].questionSets?.[1]?.[2]??""]};
    expect(selectMockBlueprintQuestions(paper,mixed)).toBeNull();
  });

  it("matches Paper 3's 50-mark Crime and Deviance and 30-mark Theory and Methods structure", () => {
    const paper=AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS[2];
    expect(paper.questions.map(question=>question.marks)).toEqual([4,6,10,30,10,20]);
    expect(paper.questions.reduce((sum,question)=>sum+question.marks,0)).toBe(80);
  });

  it("uses unique identifiers and complete question guidance", () => {
    const ids=AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS.flatMap(paper=>paper.questions.map(question=>question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS) for(const question of paper.questions){
      expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
    }
  });
});
