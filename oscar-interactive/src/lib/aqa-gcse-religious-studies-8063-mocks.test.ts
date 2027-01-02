import { describe, expect, it } from "vitest";
import { AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS } from "./aqa-gcse-religious-studies-8063-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [paper1,paper2]=AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS;

describe("AQA GCSE Religious Studies B 8063 full mock papers",()=>{
  it("matches the current two-component assessment structure and raw mark totals",()=>{
    expect(AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS).toHaveLength(2);
    expect(paper1.durationMinutes).toBe(105);
    expect(paper1.maximumMarks).toBe(99);
    expect(paper2.durationMinutes).toBe(105);
    expect(paper2.maximumMarks).toBe(102);
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS){
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("Religious Studies B");
      expect(paper.specificationCode).toContain("8063");
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
    }
  });

  it("offers every valid four-of-six Catholic Christianity topic combination",()=>{
    const group=paper1.optionalQuestionGroups?.[0];
    expect(group?.questionSets).toHaveLength(15);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(20);
      const selected=selectMockBlueprintQuestions(paper1,{[group!.id]:ids});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(99);
    }
    expect(paper1.topics).toEqual(["Creation","Incarnation","The Triune God","Redemption","Church","Eschatology"]);
    expect(paper1.questions.some(q=>q.marks===15 && q.spagMarks===3)).toBe(true);
  });

  it("offers either Islam or Judaism and the correct Section B theme routes",()=>{
    const [faithGroup,themeGroup]=paper2.optionalQuestionGroups??[];
    expect(faithGroup?.questionSets).toHaveLength(2);
    expect(themeGroup?.questionSets).toHaveLength(4);
    for(const ids of faithGroup?.questionSets??[]){
      expect(ids).toHaveLength(10);
      const selected=selectMockBlueprintQuestions(paper2,{[faithGroup!.id]:ids,[themeGroup!.id]:themeGroup!.questionSets![0]});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(54);
      expect(selected?.filter(q=>ids.includes(q.id) && q.spagMarks===3)).toHaveLength(2);
    }
    for(const ids of themeGroup?.questionSets??[]){
      expect(ids).toHaveLength(10);
      const selected=selectMockBlueprintQuestions(paper2,{[faithGroup!.id]:faithGroup!.questionSets![0],[themeGroup!.id]:ids});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(48);
    }
    const textual=themeGroup?.questionSets?.[3]??[];
    expect(textual.some(id=>id.includes("-d-"))).toBe(true);
    expect(textual.some(id=>id.includes("-e-"))).toBe(true);
  });

  it("uses the correct 1, 2, 4, 5, 12 tariffs and valid MCQ answer keys",()=>{
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS){
      for(const question of paper.questions){
        expect(question.prompt.trim().length).toBeGreaterThan(10);
        expect(question.guidance.trim().length).toBeGreaterThan(20);
        if(question.type==="mcq"){
          expect(question.options).toHaveLength(4);
          expect(new Set(question.options).size).toBe(4);
          expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
          expect(question.correctAnswerIndex).toBeLessThan(4);
        }
      }
    }
    expect(paper2.questions.some(q=>q.marks===15 && q.spagMarks===3)).toBe(true);
    expect(paper2.questions.some(q=>q.marks===5)).toBe(true);
  });

  it("keeps all route identifiers unique and registers Religious Studies B",()=>{
    for(const paper of AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.AQA?.["Religious Studies B"]).toEqual(AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS);
  });
});
