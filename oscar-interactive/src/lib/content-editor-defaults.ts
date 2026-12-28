import { DEFAULT_CONTENT, mergeContent, type ContentJsonValue, type SiteContentData } from "./content";
import { EXAM_RACE_QUESTION_BANKS } from "./exam-race-question-banks";
import { GENERAL_EXAM_RACE_QUESTIONS } from "./exam-race-general-questions";

/** Full defaults are loaded only by the private editor, not every public page. */
export const EDITOR_DEFAULT_CONTENT: SiteContentData = {
  ...DEFAULT_CONTENT,
  examRaceQuestionBanks: EXAM_RACE_QUESTION_BANKS as unknown as { [key: string]: ContentJsonValue },
  examRaceGeneralQuestions: GENERAL_EXAM_RACE_QUESTIONS as unknown as ContentJsonValue[],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function diffValue(base: unknown, current: unknown): unknown | undefined {
  if (Array.isArray(base) && Array.isArray(current)) {
    if (base.length !== current.length) return current;
    const differences = current.map((value, index) => diffValue(base[index], value));
    return differences.every((value) => value === undefined)
      ? undefined
      : differences.map((value) => value === undefined ? null : value);
  }
  if (isRecord(base) && isRecord(current)) {
    const differences: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(current)) {
      const difference = diffValue(base[key], value);
      if (difference !== undefined) differences[key] = difference;
    }
    return Object.keys(differences).length > 0 ? differences : undefined;
  }
  return Object.is(base, current) ? undefined : current;
}

/** Store only changed question fields, so public routes do not download all bank data. */
export function compactContentForStorage(content: SiteContentData): Record<string, unknown> {
  const output: Record<string, unknown> = { ...content };
  delete output.triviaContent;

  const bankDiff = diffValue(EDITOR_DEFAULT_CONTENT.examRaceQuestionBanks, content.examRaceQuestionBanks);
  if (bankDiff === undefined) delete output.examRaceQuestionBanks;
  else output.examRaceQuestionBanks = bankDiff;

  const generalDiff = diffValue(EDITOR_DEFAULT_CONTENT.examRaceGeneralQuestions, content.examRaceGeneralQuestions);
  if (generalDiff === undefined) delete output.examRaceGeneralQuestions;
  else output.examRaceGeneralQuestions = generalDiff;

  return output;
}

/** Remove editor-only payloads before content is sent to ordinary public pages. */
export function stripEditorOnlyContent(value: unknown): Record<string, unknown> {
  const output = isRecord(value) ? { ...value } : {};
  delete output.triviaContent;
  delete output.examRaceQuestionBanks;
  delete output.examRaceGeneralQuestions;
  return output;
}

/** The Exam Race route receives only sparse saved edits; its code bundle owns defaults. */
export function getExamRaceOverrides(value: unknown): {
  examRaceQuestionBanks?: { [key: string]: ContentJsonValue };
  examRaceGeneralQuestions?: ContentJsonValue[];
} {
  if (!isRecord(value)) return {};
  return {
    ...(isRecord(value.examRaceQuestionBanks) ? { examRaceQuestionBanks: value.examRaceQuestionBanks as { [key: string]: ContentJsonValue } } : {}),
    ...(Array.isArray(value.examRaceGeneralQuestions) ? { examRaceGeneralQuestions: value.examRaceGeneralQuestions as ContentJsonValue[] } : {}),
  };
}

export function mergeEditorContent(overrides: unknown): SiteContentData {
  const source = isRecord(overrides) ? { ...overrides } : {};
  delete source.triviaContent;
  return mergeContent(source, EDITOR_DEFAULT_CONTENT);
}
