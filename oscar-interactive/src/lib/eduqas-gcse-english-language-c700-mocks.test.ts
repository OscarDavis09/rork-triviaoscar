import { describe, expect, it } from "vitest";
import { EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS } from "./eduqas-gcse-english-language-c700-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Eduqas GCSE English Language C700 full mock papers", () => {
  it("matches the two components, durations and 80-mark tariffs", () => {
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.map(paper=>paper.specificationCode)).toEqual(["C700QS · C700U10","C700QS · C700U20"]);
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.map(paper=>paper.durationMinutes)).toEqual([105,120]);
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.map(paper=>paper.maximumMarks)).toEqual([80,80]);
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(paper=>paper.tier==="Not applicable")).toBe(true);
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(paper=>getMockBlueprintMaximumMarks(paper)===80)).toBe(true);
  });

  it("models Component 1 reading and the choice of one of four creative prose titles", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS[0];
    const group=paper.optionalQuestionGroups?.[0];
    expect(paper.questions.filter(question=>question.topic!=="Creative writing").map(question=>question.marks)).toEqual([10,10,20]);
    expect(group?.requiredCount).toBe(1);
    expect(group?.questionIds).toHaveLength(4);
    expect(getMockBlueprintQuestionCount(paper)).toBe(4);
    const selected=selectMockBlueprintQuestions(paper,{[group!.id]:["edu-c700-u1-write-3"]});
    expect(selected?.map(question=>question.id)).toEqual(["edu-c700-u1-q1","edu-c700-u1-q2","edu-c700-u1-q3","edu-c700-u1-write-3"]);
    expect(selectMockBlueprintQuestions(paper,{[group!.id]:[]})).toBeNull();
  });

  it("models Component 2 as two non-fiction sources and two compulsory 20-mark writing tasks", () => {
    const paper=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS[1];
    expect(paper.questions.map(question=>question.marks)).toEqual([10,10,10,10,20,20]);
    expect(getMockBlueprintQuestionCount(paper)).toBe(6);
    expect(paper.sourceMaterial).toHaveLength(2);
    const words=paper.sourceMaterial!.reduce((total,source)=>total+source.text.split(/\s+/).filter(Boolean).length,0);
    expect(words).toBeGreaterThanOrEqual(900);
    expect(words).toBeLessThanOrEqual(1200);
    expect(paper.sourceMaterial?.[0].text).toContain("not an authentic nineteenth-century document");
  });

  it("uses original questions with unique IDs and detailed indicative guidance", () => {
    const questions=EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.flatMap(paper=>paper.questions);
    expect(new Set(questions.map(question=>question.id)).size).toBe(questions.length);
    expect(questions.every(question=>question.prompt.trim().length>35)).toBe(true);
    expect(questions.every(question=>question.guidance.trim().length>80)).toBe(true);
  });

  it("keeps the unweighted Spoken Language endorsement out of the written mock catalogue", () => {
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(paper=>paper.paperNumber===1||paper.paperNumber===2)).toBe(true);
    expect(EDUQAS_GCSE_ENGLISH_LANGUAGE_MOCKS.every(paper=>!paper.title.includes("Spoken Language"))).toBe(true);
  });
});
