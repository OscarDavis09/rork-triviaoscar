import { DEFAULT_CONTENT, mergeContent, type ContentJsonValue, type SiteContentData } from "./content";
import { EXAM_RACE_QUESTION_BANKS } from "./exam-race-question-banks";
import { GENERAL_EXAM_RACE_QUESTIONS } from "./exam-race-general-questions";

/** Full defaults are loaded only by the private editor, not every public page. */
export const EDITOR_DEFAULT_CONTENT: SiteContentData = {
  ...DEFAULT_CONTENT,
  examRaceQuestionBanks: EXAM_RACE_QUESTION_BANKS as unknown as { [key: string]: ContentJsonValue },
  examRaceQuestionBanksVersion: 3,
  examRaceGeneralQuestions: GENERAL_EXAM_RACE_QUESTIONS as unknown as ContentJsonValue[],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const REORDERED_MATHS_BANK_PREFIXES: Record<string, string> = {
  "gcse-maths-aqa-8300": "AQA-8300-",
  "gcse-maths-pearson-1ma1": "PEARSON-1MA1-",
  "ocr-gcse-maths-j560": "OCR-J560-",
};
const REORDERED_ENGLISH_BANK_PREFIXES: Record<string, string> = {
  "aqa-gcse-english-language-8700": "AQA-8700-",
  "ocr-gcse-english-language-j351": "OCR-J351-",
  "pearson-gcse-english-language-1en0": "PEARSON-1EN0-",
  "pearson-gcse-english-language-1en2": "PEARSON-1EN2-",
};

/**
 * Older editor saves stored sparse question edits by array index. These three
 * generated maths banks have been re-sampled, so migrate their old indices to
 * stable question IDs before merging or saving any editor content.
 */
function migrateStoredQuestionBankOverrides(value: unknown): Record<string, unknown> {
  const source = isRecord(value) ? { ...value } : {};
  const version = typeof source.examRaceQuestionBanksVersion === "number"
    ? source.examRaceQuestionBanksVersion
    : 0;
  if (version >= 3) return source;
  const storedBanks = isRecord(source.examRaceQuestionBanks)
    ? { ...source.examRaceQuestionBanks }
    : {};

  const migrateMap = (prefixes: Record<string, string>) => {
    for (const [key, prefix] of Object.entries(prefixes)) {
      const oldOverrides = storedBanks[key];
      const newBank = EXAM_RACE_QUESTION_BANKS[key];
      if (!Array.isArray(oldOverrides) || !newBank) continue;
      const editsById = new Map<string, unknown>();
      oldOverrides.forEach((item, index) => {
        if (isRecord(item)) {
          const oldId = `${prefix}${String(index * 4 + 1).padStart(3, "0")}`;
          editsById.set(oldId, item);
        }
      });
      storedBanks[key] = newBank.map((question) => editsById.get(question.id) ?? null);
    }
  };

  // Version 2 already migrated the three maths banks; only older saves need that pass.
  if (version < 2) migrateMap(REORDERED_MATHS_BANK_PREFIXES);
  // Version 3 adds the four generated English Language banks to the stable-ID migration.
  if (version < 3) migrateMap(REORDERED_ENGLISH_BANK_PREFIXES);

  source.examRaceQuestionBanks = storedBanks;
  source.examRaceQuestionBanksVersion = 3;
  return source;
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
  const output: Record<string, unknown> = { ...content, examRaceQuestionBanksVersion: 2 };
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
  delete output.examRaceQuestionBanksVersion;
  return output;
}

/** The Exam Race route receives only sparse saved edits; its code bundle owns defaults. */
export function getExamRaceOverrides(value: unknown): {
  examRaceQuestionBanks?: { [key: string]: ContentJsonValue };
  examRaceGeneralQuestions?: ContentJsonValue[];
  examRaceQuestionBanksVersion?: number;
} {
  if (!isRecord(value)) return {};
  const migrated = migrateStoredQuestionBankOverrides(value);
  return {
    ...(isRecord(migrated.examRaceQuestionBanks) ? { examRaceQuestionBanks: migrated.examRaceQuestionBanks as { [key: string]: ContentJsonValue } } : {}),
    ...(Array.isArray(migrated.examRaceGeneralQuestions) ? { examRaceGeneralQuestions: migrated.examRaceGeneralQuestions as ContentJsonValue[] } : {}),
    examRaceQuestionBanksVersion: 3,
  };
}

export function mergeEditorContent(overrides: unknown): SiteContentData {
  const source = isRecord(overrides) ? { ...overrides } : {};
  delete source.triviaContent;
  return mergeContent(migrateStoredQuestionBankOverrides(source), EDITOR_DEFAULT_CONTENT);
}
