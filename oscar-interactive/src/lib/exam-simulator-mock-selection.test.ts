import { describe, expect, it } from "vitest";
import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";
import {
  getMockBlueprintMaximumMarks,
  getMockBlueprintQuestionCount,
  selectMockBlueprintQuestions,
} from "./exam-simulator-mock-selection";

const blueprint: OriginalMockBlueprint = {
  id: "optional-test-paper",
  title: "Optional question test",
  qualification: "GCSE",
  board: "AQA",
  subject: "Geography",
  specificationCode: "8035",
  specificationReferenceUrl: "https://www.aqa.org.uk/subjects/geography/gcse/geography-8035",
  paperNumber: 1,
  tier: "Not applicable",
  durationMinutes: 90,
  maximumMarks: 16,
  topics: ["Physical geography"],
  questionTypes: ["Short answer", "Extended response"],
  questions: [
    { id: "required-1", title: "Section A", prompt: "Required question one", marks: 4, guidance: "Guidance", type: "short", topic: "Hazards" },
    { id: "option-a", title: "Question 3", prompt: "Coasts", marks: 3, guidance: "Guidance", type: "long", topic: "Coasts" },
    { id: "required-2", title: "Section B", prompt: "Required question two", marks: 6, guidance: "Guidance", type: "long", topic: "Living world" },
    { id: "option-b", title: "Question 4", prompt: "Rivers", marks: 3, guidance: "Guidance", type: "long", topic: "Rivers" },
    { id: "option-c", title: "Question 5", prompt: "Glaciation", marks: 3, guidance: "Guidance", type: "long", topic: "Glaciation" },
  ],
  optionalQuestionGroups: [{
    id: "section-c",
    title: "Section C · Choose any two",
    requiredCount: 2,
    questionIds: ["option-a", "option-b", "option-c"],
  }],
};

const bundledBlueprint: OriginalMockBlueprint = {
  ...blueprint,
  id: "bundled-topic-test-paper",
  maximumMarks: 18,
  questions: [
    { id: "required", title: "Compulsory", prompt: "Required", marks: 4, guidance: "Guidance", type: "short", topic: "Core" },
    { id: "a1", title: "A1", prompt: "A1", marks: 2, guidance: "Guidance", type: "short", topic: "Option A" },
    { id: "a2", title: "A2", prompt: "A2", marks: 4, guidance: "Guidance", type: "short", topic: "Option A" },
    { id: "a3", title: "A3", prompt: "A3", marks: 8, guidance: "Guidance", type: "long", topic: "Option A" },
    { id: "b1", title: "B1", prompt: "B1", marks: 4, guidance: "Guidance", type: "short", topic: "Option B" },
    { id: "b2", title: "B2", prompt: "B2", marks: 2, guidance: "Guidance", type: "short", topic: "Option B" },
    { id: "b3", title: "B3", prompt: "B3", marks: 8, guidance: "Guidance", type: "long", topic: "Option B" },
  ],
  optionalQuestionGroups: [{
    id: "topic",
    title: "Choose one complete topic",
    requiredCount: 3,
    questionIds: ["a1","a2","a3","b1","b2","b3"],
    questionSets: [["a1","a2","a3"],["b1","b2","b3"]],
  }],
};

describe("optional question selection for board-format mock exams", () => {
  it("calculates the selected route's maximum marks and question count", () => {
    expect(getMockBlueprintMaximumMarks(blueprint)).toBe(16);
    expect(getMockBlueprintQuestionCount(blueprint)).toBe(4);
  });

  it("selects exactly the required number of options and preserves paper order", () => {
    const selected = selectMockBlueprintQuestions(blueprint, { "section-c": ["option-c", "option-a"] });
    expect(selected?.map(question => question.id)).toEqual(["required-1", "option-a", "required-2", "option-c"]);
    expect(selected?.reduce((total, question) => total + question.marks, 0)).toBe(16);
  });

  it("rejects missing, excessive, duplicate and out-of-group selections", () => {
    expect(selectMockBlueprintQuestions(blueprint, {})).toBeNull();
    expect(selectMockBlueprintQuestions(blueprint, { "section-c": ["option-a"] })).toBeNull();
    expect(selectMockBlueprintQuestions(blueprint, { "section-c": ["option-a", "option-b", "option-c"] })).toBeNull();
    expect(selectMockBlueprintQuestions(blueprint, { "section-c": ["option-a", "option-a"] })).toBeNull();
    expect(selectMockBlueprintQuestions(blueprint, { "section-c": ["option-a", "required-1"] })).toBeNull();
  });

  it("selects exactly one complete optional question bundle and rejects mixed-topic routes", () => {
    expect(getMockBlueprintMaximumMarks(bundledBlueprint)).toBe(18);
    expect(getMockBlueprintQuestionCount(bundledBlueprint)).toBe(4);
    expect(selectMockBlueprintQuestions(bundledBlueprint,{topic:["a1","a2","a3"]})?.map(question=>question.id))
      .toEqual(["required","a1","a2","a3"]);
    expect(selectMockBlueprintQuestions(bundledBlueprint,{topic:["b1","b2","b3"]})?.map(question=>question.id))
      .toEqual(["required","b1","b2","b3"]);
    expect(selectMockBlueprintQuestions(bundledBlueprint,{topic:["a1","a2","b3"]})).toBeNull();
    expect(selectMockBlueprintQuestions(bundledBlueprint,{topic:["a1","a2"]})).toBeNull();
  });

  it("returns the full compulsory paper unchanged when there are no optional groups", () => {
    const compulsory = { ...blueprint, optionalQuestionGroups: undefined };
    expect(getMockBlueprintMaximumMarks(compulsory)).toBe(19);
    expect(getMockBlueprintQuestionCount(compulsory)).toBe(5);
    expect(selectMockBlueprintQuestions(compulsory, {})?.map(question => question.id))
      .toEqual(blueprint.questions.map(question => question.id));
  });

  it("rejects optional groups with missing questions or inconsistent mark tariffs", () => {
    const missing = { ...blueprint, optionalQuestionGroups: [{ ...blueprint.optionalQuestionGroups![0], questionIds: ["missing", "option-a"] }] };
    expect(getMockBlueprintMaximumMarks(missing)).toBeNaN();
    const inconsistent = { ...blueprint, questions: blueprint.questions.map(question => question.id === "option-b" ? { ...question, marks: 4 } : question) };
    expect(getMockBlueprintMaximumMarks(inconsistent)).toBeNaN();
  });

  it("rejects duplicate question IDs within or across optional groups", () => {
    const duplicateWithin = {
      ...blueprint,
      optionalQuestionGroups: [{ ...blueprint.optionalQuestionGroups![0], questionIds: ["option-a", "option-a"] }],
    };
    expect(getMockBlueprintMaximumMarks(duplicateWithin)).toBeNaN();
    expect(getMockBlueprintQuestionCount(duplicateWithin)).toBeNaN();
    expect(selectMockBlueprintQuestions(duplicateWithin, { "section-c": ["option-a", "option-a"] })).toBeNull();

    const overlapping = {
      ...blueprint,
      optionalQuestionGroups: [
        blueprint.optionalQuestionGroups![0],
        { id: "section-d", title: "Choose one", requiredCount: 1, questionIds: ["option-c", "option-b"] },
      ],
    };
    expect(getMockBlueprintMaximumMarks(overlapping)).toBeNaN();
    expect(getMockBlueprintQuestionCount(overlapping)).toBeNaN();
    expect(selectMockBlueprintQuestions(overlapping, { "section-c": ["option-a", "option-b"], "section-d": ["option-c"] })).toBeNull();
  });

  it("rejects duplicate optional-group identifiers", () => {
    const duplicateGroup = {
      ...blueprint,
      optionalQuestionGroups: [
        blueprint.optionalQuestionGroups![0],
        { id: "section-c", title: "Another choice", requiredCount: 1, questionIds: ["option-b", "option-c"] },
      ],
    };
    expect(getMockBlueprintMaximumMarks(duplicateGroup)).toBeNaN();
    expect(selectMockBlueprintQuestions(duplicateGroup, { "section-c": ["option-a"] })).toBeNull();
  });
});
