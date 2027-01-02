import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS } from "./aqa-alevel-psychology-7182-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA A-level Psychology 7182 updated specification mocks", () => {
  it("contains the three 120-minute, 96-mark linear A-level papers", () => {
    expect(AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS).toHaveLength(3);
    for (const [index, paper] of AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS.entries()) {
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("Psychology");
      expect(paper.specificationCode).toBe("7182");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(96);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(96);
    }
  });

  it("keeps Paper 1 and Paper 2 section tariffs at 24, 24, 24 and 24 / 24, 24 and 48", () => {
    const paper1 = AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS[0];
    expect(paper1.questions).toHaveLength(12);
    expect(paper1.questions.map(question => question.marks)).toEqual([1,5,18,1,5,18,1,5,18,1,5,18]);
    const paper2 = AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS[1];
    expect(paper2.questions.map(question => question.marks)).toEqual([1,5,18,1,5,18,1,5,18,1,5,18]);
  });

  it("requires one topic from each of the three Paper 3 option groups", () => {
    const paper = AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS[2];
    expect(paper.optionalQuestionGroups).toHaveLength(3);
    const selections: Record<string,string[]> = {};
    for (const group of paper.optionalQuestionGroups ?? []) selections[group.id] = [group.questionIds[0]];
    const selected = selectMockBlueprintQuestions(paper,selections);
    expect(selected).not.toBeNull();
    expect(selected?.reduce((sum,question)=>sum+question.marks,0)).toBe(96);
    expect(selectMockBlueprintQuestions(paper,{})).toBeNull();
    for (const group of paper.optionalQuestionGroups ?? []) expect(group.questionIds).toHaveLength(3);
  });

  it("pins the intended correct answer for every Psychology multiple-choice item", () => {
    const expected: Record<string,string> = {
      "aqa-psych-p1-a-mcq":"Normative social influence",
      "aqa-psych-p1-b-mcq":"Visuo-spatial sketchpad",
      "aqa-psych-p1-c-mcq":"A child uses a caregiver as a safe point from which to explore",
      "aqa-psych-p1-d-mcq":"Cognitive",
      "aqa-psych-p2-a-mcq":"Behaviourist",
      "aqa-psych-p2-b-mcq":"Sympathetic branch",
      "aqa-psych-p2-c1-mcq":"Ratio",
      "aqa-psych-p2-c2-mcq":"Spearman's rho",
      "aqa-psych-p3-a-mcq":"Interactionist approach",
    };
    const questions=AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS.flatMap(paper=>paper.questions);
    for(const [id,answer] of Object.entries(expected)){
      const question=questions.find(item=>item.id===id);
      expect(question, id).toBeDefined();
      expect(question?.options?.[question.correctAnswerIndex ?? -1], id).toBe(answer);
    }
    expect(questions.filter(question=>question.type==="mcq")).toHaveLength(Object.keys(expected).length);
  });

  it("uses unique identifiers and complete guidance, including question-specific MCQ keys", () => {
    const ids = AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS.flatMap(paper=>paper.questions.map(question=>question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const paper of AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS) for (const question of paper.questions) {
      expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
      if(question.type==="mcq"){
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });
});
