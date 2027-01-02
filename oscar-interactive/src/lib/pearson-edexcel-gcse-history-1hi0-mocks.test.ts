import { describe, expect, it } from "vitest";
import { PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS } from "./pearson-edexcel-gcse-history-1hi0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

const [paper1,paper2,paper3]=PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS;

function selectedMarks(paper:typeof paper1,ids:string[]) {
  const selected=selectMockBlueprintQuestions(paper,{[paper.optionalQuestionGroups?.[0]?.id??""]:ids});
  return selected?.filter(question=>ids.includes(question.id)).reduce((sum,question)=>sum+question.marks,0);
}

describe("Pearson Edexcel GCSE History 1HI0 full mock papers",()=>{
  it("matches the three current papers, timings and qualification mark totals",()=>{
    expect(PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS).toHaveLength(3);
    expect(PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS.map(p=>p.maximumMarks)).toEqual([52,64,52]);
    expect(PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS.map(p=>p.durationMinutes)).toEqual([80,110,90]);
    for(const paper of PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS){
      expect(paper.qualification).toBe("GCSE");
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.subject).toBe("History");
      expect(paper.specificationCode).toContain("1HI0");
      expect(paper.specificationReferenceUrl).toMatch(/^https:\/\//);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(paper.maximumMarks);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
  });

  it("provides all four Paper 1 thematic and linked historic-environment routes",()=>{
    const group=paper1.optionalQuestionGroups?.[0];
    expect(paper1.optionalQuestionGroups).toHaveLength(1);
    expect(group?.questionSets).toHaveLength(8);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(7);
      expect(selectedMarks(paper1,ids)).toBe(52);
    }
    expect(paper1.questions.some(q=>q.prompt.includes("How useful are Sources A and B"))).toBe(true);
    expect(paper1.questions.some(q=>q.prompt.includes("follow-up enquiry"))).toBe(true);
    expect(paper1.questions.some(q=>q.spagMarks===4 && q.marks===20)).toBe(true);
  });

  it("provides all Paper 2 period and British depth combinations",()=>{
    const [period,british]=paper2.optionalQuestionGroups??[];
    expect(period?.questionSets).toHaveLength(15);
    expect(british?.questionSets).toHaveLength(8);
    for(const ids of period?.questionSets??[]){
      expect(ids).toHaveLength(5);
      const selected=selectMockBlueprintQuestions(paper2,{[period!.id]:ids,[british!.id]:british!.questionSets![0]});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(32);
    }
    for(const ids of british?.questionSets??[]){
      expect(ids).toHaveLength(4);
      const selected=selectMockBlueprintQuestions(paper2,{[period!.id]:period!.questionSets![0],[british!.id]:ids});
      expect(selected?.filter(q=>ids.includes(q.id)).reduce((sum,q)=>sum+q.marks,0)).toBe(32);
    }
  });

  it("provides all four Paper 3 modern depth routes with both Q2 choices",()=>{
    const group=paper3.optionalQuestionGroups?.[0];
    expect(paper3.optionalQuestionGroups).toHaveLength(1);
    expect(group?.questionSets).toHaveLength(8);
    for(const ids of group?.questionSets??[]){
      expect(ids).toHaveLength(6);
      expect(selectedMarks(paper3,ids)).toBe(52);
    }
    expect(paper3.questions.some(q=>q.marks===20 && q.spagMarks===4 && q.prompt.includes("Interpretation 2"))).toBe(true);
    expect(paper3.questions.some(q=>q.prompt.includes("Explain why") && q.marks===12)).toBe(true);
  });

  it("keeps all option question IDs unique and clearly labels constructed practice material",()=>{
    for(const paper of PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(paper.questions.every(q=>q.prompt.trim().length>0 && q.guidance.trim().length>20)).toBe(true);
      expect(paper.sourceMaterial?.every(source=>source.text.includes("constructed practice source") || source.text.includes("original practice interpretation"))).toBe(true);
    }
  });

  it("registers the complete History sequence in the Pearson Edexcel GCSE catalogue",()=>{
    expect(GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]?.History).toEqual(PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS);
  });
});
