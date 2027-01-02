import { describe, expect, it } from "vitest";
import { CCEA_GCSE_ENGLISH_LITERATURE_MOCKS } from "./ccea-gcse-english-literature-5110-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("CCEA GCSE English Literature 5110 external examination mocks", () => {
  it("provides the two external written units with correct duration and mark tariffs", () => {
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.specificationCode)).toEqual(["5110 · GEL11","5110 · GEL21"]);
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.durationMinutes)).toEqual([105,120]);
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.map(paper=>paper.maximumMarks)).toEqual([60,80]);
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.every(paper=>paper.tier==="Not applicable")).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===paper.maximumMarks)).toBe(true);
  });

  it("models Unit 1 as one selected novel response plus compulsory unseen nineteenth-century prose", () => {
    const unit1=CCEA_GCSE_ENGLISH_LITERATURE_MOCKS[0];
    const group=unit1.optionalQuestionGroups?.[0];
    expect(group?.requiredCount).toBe(1);
    expect(group?.questionIds).toHaveLength(14);
    expect(unit1.questions.filter(question=>question.topic==="Prose set text")).toHaveLength(14);
    expect(unit1.questions.find(question=>question.id==="ccea-el-lit-u1-unseen")?.marks).toBe(20);
    expect(getMockBlueprintQuestionCount(unit1)).toBe(2);
    expect(unit1.sourceMaterial?.[0].text).toContain("not an authentic historical text");
    const selected=selectMockBlueprintQuestions(unit1,{[group!.id]:["ccea-el-lit-u1-mockingbird-1"]});
    expect(selected?.map(question=>question.id)).toEqual(["ccea-el-lit-u1-mockingbird-1","ccea-el-lit-u1-unseen"]);
  });

  it("covers all seven prescribed prose options with two distinct essay prompts each", () => {
    const unit1=CCEA_GCSE_ENGLISH_LITERATURE_MOCKS[0];
    const ids=unit1.questions.filter(question=>question.topic==="Prose set text").map(question=>question.id);
    for(const prefix of ["lord-flies","about-boy","babylon","mockingbird","mice-men","paddy-clarke","animal-farm"]){
      expect(ids.filter(id=>id.includes(prefix))).toHaveLength(2);
    }
  });

  it("models Unit 2 as one selected drama response and one selected anthology comparison", () => {
    const unit2=CCEA_GCSE_ENGLISH_LITERATURE_MOCKS[1];
    const [drama,poetry]=unit2.optionalQuestionGroups??[];
    expect(drama?.requiredCount).toBe(1);
    expect(drama?.questionIds).toHaveLength(14);
    expect(poetry?.requiredCount).toBe(1);
    expect(poetry?.questionIds).toHaveLength(6);
    expect(unit2.questions.every(question=>question.marks===40)).toBe(true);
    expect(getMockBlueprintQuestionCount(unit2)).toBe(2);
    const selected=selectMockBlueprintQuestions(unit2,{
      [drama!.id]:["ccea-el-lit-u2-inspector-1"],
      [poetry!.id]:["ccea-el-lit-u2-conflict-2"]
    });
    expect(selected?.map(question=>question.id)).toEqual(["ccea-el-lit-u2-inspector-1","ccea-el-lit-u2-conflict-2"]);
    expect(selectMockBlueprintQuestions(unit2,{[drama!.id]:["ccea-el-lit-u2-inspector-1"]})).toBeNull();
  });

  it("keeps Shakespeare Unit 3 controlled assessment separate from the external mock papers", () => {
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.every(paper=>paper.paperNumber===1||paper.paperNumber===2)).toBe(true);
    expect(CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.some(paper=>paper.title.includes("Shakespeare"))).toBe(false);
  });

  it("has globally unique identifiers and detailed indicative guidance", () => {
    const questions=CCEA_GCSE_ENGLISH_LITERATURE_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>100)).toBe(true);
  });
});
