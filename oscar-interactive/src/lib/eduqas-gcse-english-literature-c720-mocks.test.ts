import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS } from "./eduqas-gcse-english-literature-c720-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE English Literature C720 full mock papers for first assessment 2027", () => {
  it("matches the two component durations and mark tariffs", () => {
    expect(EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.specificationCode)).toEqual(["C720QS · C720U10","C720QS · C720U20"]);
    expect(EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.durationMinutes)).toEqual([120,150]);
    expect(EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.maximumMarks)).toEqual([80,120]);
    expect(EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.every(paper=>paper.tier==="Not applicable")).toBe(true);
    expect(EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("models Component 1 as one Shakespeare choice, a specified poem and one comparison poem", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS[0];
    const [shakespeare,poetry]=paper.optionalQuestionGroups??[];
    expect(shakespeare?.requiredCount).toBe(1);
    expect(shakespeare?.questionIds).toHaveLength(6);
    expect(poetry?.requiredCount).toBe(1);
    expect(poetry?.questionIds).toHaveLength(14);
    expect(getMockBlueprintQuestionCount(paper)).toBe(3);
    const selected=selectMockBlueprintQuestions(paper,{
      [shakespeare!.id]:["edu-c720-c1-shakespeare-macbeth"],
      [poetry!.id]:["edu-c720-c1-poetry-remains"]
    });
    expect(selected?.map(question=>question.id)).toEqual([
      "edu-c720-c1-shakespeare-macbeth","edu-c720-c1-poetry-schoolboy","edu-c720-c1-poetry-remains"
    ]);
    expect(selectMockBlueprintQuestions(paper,{[shakespeare!.id]:[],[poetry!.id]:["edu-c720-c1-poetry-remains"]})).toBeNull();
  });

  it("covers all six Shakespeare texts and all 15 poems in the 2027 anthology", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS[0];
    expect(paper.questions.filter(question=>question.topic==="Shakespeare")).toHaveLength(6);
    const poetryTitles=paper.questions.filter(question=>question.topic==="Poetry anthology").map(question=>question.title);
    expect(poetryTitles).toHaveLength(15);
    for(const title of ["The Schoolboy","I Wandered Lonely as a Cloud","Sonnet 29","Cousin Kate","Drummer Hodge","I Shall Return","Disabled","Decomposition","Catrin","Kamikaze","Blackberry Picking","War Photographer","Dusting the Phone","Remains","Origin Story"]){
      expect(poetryTitles.some(value=>value.includes(title))).toBe(true);
    }
  });

  it("models Component 2 as one modern text, one 19th-century text and two compulsory unseen poems", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS[1];
    const [modern,nineteenth]=paper.optionalQuestionGroups??[];
    expect(modern?.questionIds).toHaveLength(10);
    expect(nineteenth?.questionIds).toHaveLength(6);
    expect(getMockBlueprintQuestionCount(paper)).toBe(4);
    expect(paper.questions.filter(question=>question.topic==="Unseen poetry").map(question=>question.marks)).toEqual([20,20]);
    const selected=selectMockBlueprintQuestions(paper,{
      [modern!.id]:["edu-c720-c2-modern-inspector"],
      [nineteenth!.id]:["edu-c720-c2-19jane"]
    });
    expect(selected?.map(question=>question.id)).toEqual([
      "edu-c720-c2-modern-inspector","edu-c720-c2-19jane","edu-c720-c2-unseen1","edu-c720-c2-unseen2"
    ]);
  });

  it("does not reproduce copyrighted post-1914 extracts and supplies original unseen poems", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS[1];
    expect(paper.sourceMaterial?.[0].text).toContain("not reproduced");
    expect(paper.sourceMaterial?.some(source=>source.title.includes("Original unseen poem 1"))).toBe(true);
    expect(paper.sourceMaterial?.some(source=>source.title.includes("Original unseen poem 2"))).toBe(true);
  });

  it("has unique questions and detailed indicative guidance", () => {
    const questions=EDUQAS_GCSE_ENGLISH_LITERATURE_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>80)).toBe(true);
  });
});
