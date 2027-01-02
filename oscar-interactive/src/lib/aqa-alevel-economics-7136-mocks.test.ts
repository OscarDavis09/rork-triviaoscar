import { describe, expect, it } from "vitest";
import { AQA_ALEVEL_ECONOMICS_FULL_MOCKS } from "./aqa-alevel-economics-7136-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("AQA A-level Economics 7136 original full mocks", () => {
  it("contains all three 120-minute, 80-mark examination papers", () => {
    expect(AQA_ALEVEL_ECONOMICS_FULL_MOCKS).toHaveLength(3);
    for (const [index, paper] of AQA_ALEVEL_ECONOMICS_FULL_MOCKS.entries()) {
      expect(paper.qualification).toBe("A-level");
      expect(paper.board).toBe("AQA");
      expect(paper.subject).toBe("Economics");
      expect(paper.specificationCode).toBe("7136");
      expect(paper.paperNumber).toBe(index + 1);
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(getMockBlueprintQuestionCount(paper)).toBeGreaterThan(0);
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
    }
  });

  it("requires one data-response context and one essay on Papers 1 and 2", () => {
    for (const paper of AQA_ALEVEL_ECONOMICS_FULL_MOCKS.slice(0, 2)) {
      expect(paper.optionalQuestionGroups).toHaveLength(2);
      const selections: Record<string, string[]> = {};
      for (const group of paper.optionalQuestionGroups ?? []) selections[group.id] = [group.questionIds[0]];
      const selected = selectMockBlueprintQuestions(paper, selections);
      expect(selected).not.toBeNull();
      expect(selected?.reduce((sum, question) => sum + question.marks, 0)).toBe(80);
      expect(selectMockBlueprintQuestions(paper, {})).toBeNull();
    }
  });

  it("contains 30 individually keyed MCQs plus a 50-mark synoptic case study on Paper 3", () => {
    const paper = AQA_ALEVEL_ECONOMICS_FULL_MOCKS[2];
    const mcqs = paper.questions.filter(question => question.type === "mcq");
    expect(mcqs).toHaveLength(30);
    expect(mcqs.reduce((sum, question) => sum + question.marks, 0)).toBe(30);
    expect(paper.questions.find(question => question.id === "aqa-econ-p3-case")?.marks).toBe(50);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswerIndex).toBeLessThan(4);
    }
  });

  it("pins the intended correct answer index for all 30 Paper 3 MCQs", () => {
    const expected = [
      "Resources are scarce relative to wants",
      "The value of the next best alternative forgone",
      "A change in the good's own price",
      "−2.0",
      "It rises",
      "Substitutes",
      "Shift supply to the right",
      "Willingness to pay and the price actually paid",
      "Third parties bear some costs not reflected in the market price",
      "Non-rival and non-excludable",
      "Consumers",
      "Excess supply",
      "The only buyer of labour",
      "Output per worker or per hour worked",
      "C + I + G + (X − M)",
      "5",
      "Aggregate demand rises faster than productive capacity",
      "A mismatch between workers' skills and available jobs",
      "Increase the cost of borrowing",
      "Increasing government spending",
      "Government-funded retraining programmes",
      "Is adjusted for changes in the price level",
      "Exports of goods",
      "Its exports more expensive to overseas buyers",
      "Opportunity costs",
      "Export prices rise relative to import prices",
      "Higher income inequality",
      "Perfect income equality",
      "External costs and benefits can be difficult to value accurately",
      "A rightward shift of long-run aggregate supply",
    ];
    const mcqs=AQA_ALEVEL_ECONOMICS_FULL_MOCKS[2].questions.filter(question=>question.type==="mcq");
    expect(mcqs).toHaveLength(30);
    expect(mcqs.map(question=>question.options?.[question.correctAnswerIndex ?? -1])).toEqual(expected);
    for(const question of mcqs){
      expect(question.options?.[question.correctAnswerIndex ?? -1],question.id).toBeTruthy();
    }
  });

  it("uses unique paper and question identifiers and complete question guidance", () => {
    const ids = AQA_ALEVEL_ECONOMICS_FULL_MOCKS.map(paper => paper.id);
    expect(new Set(ids).size).toBe(ids.length);
    const questionIds = AQA_ALEVEL_ECONOMICS_FULL_MOCKS.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(questionIds).size).toBe(questionIds.length);
    for (const paper of AQA_ALEVEL_ECONOMICS_FULL_MOCKS) for (const question of paper.questions) {
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
      expect(Number.isInteger(question.marks) && question.marks > 0, question.id).toBe(true);
    }
  });
});
