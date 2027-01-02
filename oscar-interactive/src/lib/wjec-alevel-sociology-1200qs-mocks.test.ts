import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_SOCIOLOGY_MOCKS } from "./wjec-alevel-sociology-1200qs-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("WJEC A-level Sociology 1200QS full unit mocks", () => {
  it("contains all four units with the published mark totals and durations", () => {
    expect(WJEC_ALEVEL_SOCIOLOGY_MOCKS).toHaveLength(4);
    const expected=[{marks:60,minutes:75},{marks:90,minutes:120},{marks:70,minutes:120},{marks:100,minutes:135}];
    for(const [index,paper] of WJEC_ALEVEL_SOCIOLOGY_MOCKS.entries()){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Sociology");
      expect(paper.specificationCode).toBe("1200QS");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("matches Unit 1's 15-mark compulsory section and 45-mark family/youth option", () => {
    const paper=WJEC_ALEVEL_SOCIOLOGY_MOCKS[0];
    expect(paper.questions.slice(0,2).map(q=>q.marks)).toEqual([5,10]);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(2);
    for(const set of group?.questionSets??[]) expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([5,10,30]);
    for(const set of group?.questionSets??[]) expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(60);
  });

  it("matches Unit 2's 35-mark methods section and 55-mark education/media/religion option", () => {
    const paper=WJEC_ALEVEL_SOCIOLOGY_MOCKS[1];
    expect(paper.questions.slice(0,3).map(q=>q.marks)).toEqual([5,10,20]);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const set of group?.questionSets??[]) expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([10,15,30]);
    for(const set of group?.questionSets??[]) expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(90);
  });

  it("matches Unit 3's four complete 70-mark Power and Control options", () => {
    const paper=WJEC_ALEVEL_SOCIOLOGY_MOCKS[2];
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(4);
    for(const set of group?.questionSets??[]){
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([10,20,40]);
      expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(70);
    }
  });

  it("matches Unit 4's 40-mark applied-methods section and two 60-mark inequality options", () => {
    const paper=WJEC_ALEVEL_SOCIOLOGY_MOCKS[3];
    expect(paper.questions.slice(0,2).map(q=>q.marks)).toEqual([10,30]);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(2);
    for(const set of group?.questionSets??[]){
      expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([20,40]);
      expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:set})?.reduce((s,q)=>s+q.marks,0)).toBe(100);
    }
  });

  it("uses unique IDs and complete source-based guidance", () => {
    const papers=WJEC_ALEVEL_SOCIOLOGY_MOCKS;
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
