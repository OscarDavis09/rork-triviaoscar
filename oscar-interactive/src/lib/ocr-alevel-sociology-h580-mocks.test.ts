import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS } from "./ocr-alevel-sociology-h580-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("OCR A-level Sociology H580 full mocks", () => {
  it("contains the three components with current H580 timings and mark totals", () => {
    expect(OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS).toHaveLength(3);
    const expected=[{marks:90,minutes:90},{marks:105,minutes:135},{marks:105,minutes:135}];
    for(const [index,paper] of OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS.entries()){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Sociology");
      expect(paper.specificationCode).toBe("H580");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("matches Paper 1's 38-mark compulsory section and 52-mark option bundle", () => {
    const paper=OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS[0];
    expect(paper.questions.slice(0,3).map(q=>q.marks)).toEqual([6,12,20]);
    expect(paper.questions.slice(0,3).reduce((s,q)=>s+q.marks,0)).toBe(38);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const set of group?.questionSets??[]) expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([12,16,24]);
    for(const set of group?.questionSets??[]){
      const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:set});
      expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(90);
    }
    expect(selectMockBlueprintQuestions(paper,{})).toBeNull();
  });

  it("matches Paper 2's 45-mark methods section and 60-mark inequality section", () => {
    const paper=OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS[1];
    expect(paper.questions.map(q=>q.marks)).toEqual([4,6,10,25,20,40]);
    expect(paper.questions.slice(0,4).reduce((s,q)=>s+q.marks,0)).toBe(45);
    expect(paper.questions.slice(4).reduce((s,q)=>s+q.marks,0)).toBe(60);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(105);
  });

  it("matches Paper 3's 35-mark compulsory section and 70-mark optional bundle", () => {
    const paper=OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS[2];
    expect(paper.questions.slice(0,3).map(q=>q.marks)).toEqual([9,10,16]);
    expect(paper.questions.slice(0,3).reduce((s,q)=>s+q.marks,0)).toBe(35);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(3);
    for(const set of group?.questionSets??[]) expect(set.map(id=>paper.questions.find(q=>q.id===id)?.marks)).toEqual([10,20,40]);
    for(const set of group?.questionSets??[]){
      const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:set});
      expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(105);
    }
  });

  it("uses unique IDs, concise 2027-ready sources and complete indicative guidance", () => {
    const papers=OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS;
    const ids=papers.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const source of paper.sourceMaterial??[]) expect(source.text.split(/\s+/).length).toBeLessThan(300);
      for(const question of paper.questions){
        expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
        expect(Number.isInteger(question.marks) && question.marks>0,question.id).toBe(true);
      }
    }
  });
});
