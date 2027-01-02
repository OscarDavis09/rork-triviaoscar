import { describe, expect, it } from "vitest";
import { AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS } from "./aqa-gcse-religious-studies-8062-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [paper1,paper2A,paper2B]=AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS;

function routeMarks(paper:typeof paper1,groupId:string,ids:string[]) {
  const selected=selectMockBlueprintQuestions(paper,{[groupId]:ids});
  return selected?.reduce((sum,question)=>sum+question.marks,0);
}

describe("AQA GCSE Religious Studies A 8062 full mock papers",()=>{
  it("matches the 2026-onwards assessment format, timings and raw mark totals",()=>{
    expect(AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS).toHaveLength(3);
    expect(paper1.durationMinutes).toBe(105);
    expect(paper1.maximumMarks).toBe(102);
    expect(paper2A.durationMinutes).toBe(105);
    expect(paper2A.maximumMarks).toBe(99);
    expect(paper2B.durationMinutes).toBe(105);
    expect(paper2B.maximumMarks).toBe(99);
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS){
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("Religious Studies A");
      expect(paper.specificationCode).toContain("8062");
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });

  it("offers every permitted pair of religions and excludes Christianity with Catholic Christianity",()=>{
    const group=paper1.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(20);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(20);
      expect(routeMarks(paper1,group!.id,ids)).toBe(102);
      const hasChristianity=ids.some(id=>id.includes("-12-beliefs-") || id.includes("-12-practices-"));
      const hasCatholicChristianity=ids.some(id=>id.includes("-13-beliefs-") || id.includes("-13-practices-"));
      expect(hasChristianity && hasCatholicChristianity).toBe(false);
    }
    expect(paper1.topics).toEqual(["Buddhism","Christianity","Catholic Christianity","Hinduism","Islam","Judaism","Sikhism"]);
    expect(paper1.questions.filter(q=>q.spagMarks===3)).toHaveLength(40);
  });

  it("uses the current 1, 1, 4, 6, 12 question sequence and valid MCQ keys",()=>{
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS){
      for(const question of paper.questions){
        expect(question.id.trim()).not.toBe("");
        expect(question.prompt.trim().length).toBeGreaterThan(10);
        expect(question.guidance.trim().length).toBeGreaterThan(20);
        if(question.type==="mcq"){
          expect(question.options).toHaveLength(4);
          expect(Number.isInteger(question.correctAnswerIndex)).toBe(true);
          expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
          expect(question.correctAnswerIndex).toBeLessThan(4);
          expect(new Set(question.options).size).toBe(4);
        }
      }
    }
    expect(paper1.questions.some(q=>q.marks===15 && q.spagMarks===3)).toBe(true);
    expect(paper1.questions.some(q=>q.marks===12 && !q.spagMarks)).toBe(true);
  });

  it("offers all 15 valid Paper 2A four-theme combinations",()=>{
    const group=paper2A.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(15);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(20);
      expect(routeMarks(paper2A,group!.id,ids)).toBe(99);
      expect(ids.some(id=>id.includes("-g-") || id.includes("-h-"))).toBe(false);
    }
    expect(paper2A.questionTypes.some(text=>text.includes("four themes from A–F"))).toBe(true);
  });

  it("offers all 15 valid Paper 2B combinations with both textual themes compulsory",()=>{
    const group=paper2B.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(15);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(20);
      expect(routeMarks(paper2B,group!.id,ids)).toBe(99);
      expect(ids.some(id=>id.includes("-g-"))).toBe(true);
      expect(ids.some(id=>id.includes("-h-"))).toBe(true);
    }
    expect(paper2B.questionTypes.some(text=>text.includes("both textual studies themes G and H"))).toBe(true);
  });

  it("keeps route identifiers unique and registers AQA Religious Studies",()=>{
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS){
      const ids=paper.questions.map(question=>question.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(question=>question.prompt.trim().length>0 && question.guidance.trim().length>20)).toBe(true);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.AQA?.["Religious Studies A"]).toEqual(AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS);
  });
});
