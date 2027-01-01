import { describe, expect, it } from "vitest";

import {
  compactContentForStorage,
  EDITOR_DEFAULT_CONTENT,
  mergeEditorContent,
  stripEditorOnlyContent,
  getExamRaceOverrides,
} from "./content-editor-defaults";
import { EXAM_RACE_QUESTION_BANKS } from "./exam-race-question-banks";

describe("editor content storage", () => {
  it("does not store unchanged large Exam Race banks", () => {
    const draft = mergeEditorContent(null);
    const stored = compactContentForStorage(draft);
    expect(stored.examRaceQuestionBanks).toBeUndefined();
    expect(stored.examRaceGeneralQuestions).toBeUndefined();
    expect(stored.triviaContent).toBeUndefined();
  });

  it("migrates old sparse maths-bank edits by stable question ID after re-sampling", () => {
    const key = "gcse-maths-aqa-8300";
    const oldOverrides = Array.from({ length: 100 }, () => null) as Array<Record<string, unknown> | null>;
    oldOverrides[0] = { question: "Saved edit for the original first question" };
    oldOverrides[1] = { explanation: "Saved explanation for the original fifth question" };

    const migrated = getExamRaceOverrides({
      examRaceQuestionBanks: { [key]: oldOverrides },
    });
    const newBank = EXAM_RACE_QUESTION_BANKS[key]!;
    const newOverrides = migrated.examRaceQuestionBanks![key] as Array<Record<string, unknown> | null>;
    const firstQuestionIndex = newBank.findIndex((question) => question.id === "AQA-8300-001");
    const fifthQuestionIndex = newBank.findIndex((question) => question.id === "AQA-8300-005");

    expect(migrated.examRaceQuestionBanksVersion).toBe(2);
    expect(firstQuestionIndex).toBeGreaterThanOrEqual(0);
    expect(fifthQuestionIndex).toBeGreaterThanOrEqual(0);
    expect(newOverrides[firstQuestionIndex]).toEqual({ question: "Saved edit for the original first question" });
    expect(newOverrides[fifthQuestionIndex]).toEqual({ explanation: "Saved explanation for the original fifth question" });
  });

  it("keeps the large question banks out of public-page content", () => {
    const publicContent = stripEditorOnlyContent(EDITOR_DEFAULT_CONTENT);
    expect(publicContent.examRaceQuestionBanks).toBeUndefined();
    expect(publicContent.examRaceGeneralQuestions).toBeUndefined();
    expect(publicContent.triviaContent).toBeUndefined();
  });

  it("stores only changed question fields and restores them over defaults", () => {
    const draft = mergeEditorContent(null);
    const key = Object.keys(EDITOR_DEFAULT_CONTENT.examRaceQuestionBanks ?? {})[0]!;
    const bank = draft.examRaceQuestionBanks![key] as Array<Record<string, unknown>>;
    bank[0] = { ...bank[0], question: "Saved wording from the editor" };

    const stored = compactContentForStorage(draft);
    const savedBank = (stored.examRaceQuestionBanks as Record<string, Array<Record<string, unknown> | null>>)[key];
    expect(savedBank?.[0]).toEqual({ question: "Saved wording from the editor" });
    expect(savedBank?.[1]).toBeNull();

    const restored = mergeEditorContent(stored);
    const restoredBank = restored.examRaceQuestionBanks![key] as Array<Record<string, unknown>>;
    expect(restoredBank[0]?.question).toBe("Saved wording from the editor");
    expect(restoredBank[1]?.question).toBe(bank[1]?.question);
  });
});
