import type { ExamRaceQuestion } from "./exam-race-question-bank";
import { AQA_GCSE_MATHS_QUESTIONS } from "./gcse-maths-aqa-8300";
import { PEARSON_GCSE_MATHS_1MA1_QUESTIONS } from "./gcse-maths-pearson-1ma1";
import { PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS } from "./pearson-alevel-chemistry-9ch0";
import { PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS } from "./pearson-alevel-physics-9ph0";
import { PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS } from "./pearson-alevel-biology-9bi0-9bn0";
import { PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS } from "./pearson-alevel-maths-9ma0";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS } from "./pearson-alevel-english-language-9en0";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS } from "./pearson-alevel-english-literature-9et0";
import { OCR_GCSE_MATHS_J560_QUESTIONS } from "./ocr-gcse-maths-j560";
import { AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS } from "./aqa-gcse-english-language-8700";
import { AQA_GCSE_BIOLOGY_8461_QUESTIONS } from "./aqa-gcse-biology-8461";
import { AQA_ALEVEL_BIOLOGY_7402_QUESTIONS } from "./aqa-alevel-biology-7402";
import { AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS } from "./aqa-alevel-chemistry-7405";
import { AQA_ALEVEL_PHYSICS_7408_QUESTIONS } from "./aqa-alevel-physics-7408";
import { AQA_ALEVEL_MATHS_7357_QUESTIONS } from "./aqa-alevel-maths-7357";
import { AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS } from "./aqa-alevel-english-language-7702";
import { AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS } from "./aqa-alevel-english-literature-7712-7717";
import { AQA_GCSE_CHEMISTRY_8462_QUESTIONS } from "./aqa-gcse-chemistry-8462";
import { AQA_GCSE_PHYSICS_8463_QUESTIONS } from "./aqa-gcse-physics-8463";
import { AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS } from "./aqa-gcse-english-literature-8702";
import { OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS } from "./ocr-gcse-english-language-j351";
import { OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS } from "./ocr-gcse-english-literature-j352";
import { OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS } from "./ocr-gcse-biology-j247-j257";
import { OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS } from "./ocr-gcse-chemistry-j248-j258";
import { OCR_GCSE_PHYSICS_J249_J259_QUESTIONS } from "./ocr-gcse-physics-j249-j259";
import { OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS } from "./ocr-alevel-english-language-h470";
import { OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS } from "./ocr-alevel-biology-h420-h422";
import { OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS } from "./ocr-alevel-chemistry-h432-h433";
import { OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS } from "./ocr-alevel-physics-h556-h557";
import { OCR_ALEVEL_MATHS_H240_H640_QUESTIONS } from "./ocr-alevel-maths-h240-h640";
import { OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS } from "./ocr-alevel-english-literature-h472";
import { WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS } from "./wjec-gcse-biology-3400qs";
import { WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS } from "./wjec-gcse-chemistry-3410qs";
import { WJEC_GCSE_PHYSICS_3420QS_QUESTIONS } from "./wjec-gcse-physics-3420qs";
import { WJEC_GCSE_MATHS_3320QD_QUESTIONS } from "./wjec-gcse-maths-3320qd";
import { WJEC_ALEVEL_MATHS_1300QS_QUESTIONS } from "./wjec-alevel-maths-1300qs";
import { WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS } from "./wjec-alevel-biology-1400qs";
import { WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS } from "./wjec-alevel-chemistry-1410qs";
import { WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS } from "./wjec-alevel-physics-1420qs";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS } from "./wjec-alevel-english-language-1700qs";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS } from "./wjec-alevel-english-literature-1720qs";
import { EDUQAS_GCSE_MATHS_C300QS_QUESTIONS } from "./eduqas-gcse-maths-c300qs";
import { EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS } from "./eduqas-alevel-biology-a400qs";
import { EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS } from "./eduqas-alevel-chemistry-a410qs";
import { EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS } from "./eduqas-alevel-physics-a420qs";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS } from "./eduqas-alevel-english-language-a700qs";
import { EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS } from "./eduqas-alevel-english-literature-a720qs";
import { EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS } from "./eduqas-gcse-english-language-c700qs";
import { EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS } from "./eduqas-gcse-english-literature-c720qs";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS } from "./pearson-gcse-english-language-1en0";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS } from "./pearson-gcse-english-language-1en2";
import { PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS } from "./pearson-gcse-biology-1bi0";
import { PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS } from "./pearson-gcse-chemistry-1ch0";
import { PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS } from "./pearson-gcse-physics-1ph0";
import { PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS } from "./pearson-gcse-english-literature-1et0";

/** All 55 board-specific Exam Race banks, keyed by their source module. */
export const EXAM_RACE_QUESTION_BANKS: Record<string, ExamRaceQuestion[]> = {
  "gcse-maths-aqa-8300": AQA_GCSE_MATHS_QUESTIONS,
  "gcse-maths-pearson-1ma1": PEARSON_GCSE_MATHS_1MA1_QUESTIONS,
  "pearson-alevel-chemistry-9ch0": PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS,
  "pearson-alevel-physics-9ph0": PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS,
  "pearson-alevel-biology-9bi0-9bn0": PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS,
  "pearson-alevel-maths-9ma0": PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS,
  "pearson-alevel-english-language-9en0": PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS,
  "pearson-alevel-english-literature-9et0": PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS,
  "ocr-gcse-maths-j560": OCR_GCSE_MATHS_J560_QUESTIONS,
  "aqa-gcse-english-language-8700": AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS,
  "aqa-gcse-biology-8461": AQA_GCSE_BIOLOGY_8461_QUESTIONS,
  "aqa-alevel-biology-7402": AQA_ALEVEL_BIOLOGY_7402_QUESTIONS,
  "aqa-alevel-chemistry-7405": AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS,
  "aqa-alevel-physics-7408": AQA_ALEVEL_PHYSICS_7408_QUESTIONS,
  "aqa-alevel-maths-7357": AQA_ALEVEL_MATHS_7357_QUESTIONS,
  "aqa-alevel-english-language-7702": AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS,
  "aqa-alevel-english-literature-7712-7717": AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS,
  "aqa-gcse-chemistry-8462": AQA_GCSE_CHEMISTRY_8462_QUESTIONS,
  "aqa-gcse-physics-8463": AQA_GCSE_PHYSICS_8463_QUESTIONS,
  "aqa-gcse-english-literature-8702": AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS,
  "ocr-gcse-english-language-j351": OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS,
  "ocr-gcse-english-literature-j352": OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS,
  "ocr-gcse-biology-j247-j257": OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS,
  "ocr-gcse-chemistry-j248-j258": OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS,
  "ocr-gcse-physics-j249-j259": OCR_GCSE_PHYSICS_J249_J259_QUESTIONS,
  "ocr-alevel-english-language-h470": OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS,
  "ocr-alevel-biology-h420-h422": OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS,
  "ocr-alevel-chemistry-h432-h433": OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS,
  "ocr-alevel-physics-h556-h557": OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS,
  "ocr-alevel-maths-h240-h640": OCR_ALEVEL_MATHS_H240_H640_QUESTIONS,
  "ocr-alevel-english-literature-h472": OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS,
  "wjec-gcse-biology-3400qs": WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS,
  "wjec-gcse-chemistry-3410qs": WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS,
  "wjec-gcse-physics-3420qs": WJEC_GCSE_PHYSICS_3420QS_QUESTIONS,
  "wjec-gcse-maths-3320qd": WJEC_GCSE_MATHS_3320QD_QUESTIONS,
  "wjec-alevel-maths-1300qs": WJEC_ALEVEL_MATHS_1300QS_QUESTIONS,
  "wjec-alevel-biology-1400qs": WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS,
  "wjec-alevel-chemistry-1410qs": WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS,
  "wjec-alevel-physics-1420qs": WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS,
  "wjec-alevel-english-language-1700qs": WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS,
  "wjec-alevel-english-literature-1720qs": WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS,
  "eduqas-gcse-maths-c300qs": EDUQAS_GCSE_MATHS_C300QS_QUESTIONS,
  "eduqas-alevel-biology-a400qs": EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS,
  "eduqas-alevel-chemistry-a410qs": EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS,
  "eduqas-alevel-physics-a420qs": EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS,
  "eduqas-alevel-english-language-a700qs": EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS,
  "eduqas-alevel-english-literature-a720qs": EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS,
  "eduqas-gcse-english-language-c700qs": EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS,
  "eduqas-gcse-english-literature-c720qs": EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS,
  "pearson-gcse-english-language-1en0": PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS,
  "pearson-gcse-english-language-1en2": PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS,
  "pearson-gcse-biology-1bi0": PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS,
  "pearson-gcse-chemistry-1ch0": PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS,
  "pearson-gcse-physics-1ph0": PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS,
  "pearson-gcse-english-literature-1et0": PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS,
};

export function isEditableExamRaceQuestionBank(value: unknown): value is ExamRaceQuestion[] {
  return Array.isArray(value) && value.length > 0 && value.every((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
    const question = item as Record<string, unknown>;
    const answers = question.answers;
    const correctAnswerIndex = question.correctAnswerIndex;
    return typeof question.question === "string"
      && typeof question.explanation === "string"
      && typeof question.learningObjective === "string"
      && typeof question.topic === "string"
      && typeof question.subtopic === "string"
      && Array.isArray(answers) && answers.length === 4 && answers.every((answer) => typeof answer === "string")
      && typeof correctAnswerIndex === "number" && Number.isInteger(correctAnswerIndex) && correctAnswerIndex >= 0 && correctAnswerIndex < 4;
  });
}

export function getEditableExamRaceQuestionBank(
  key: string,
  overrides?: Record<string, unknown>,
): ExamRaceQuestion[] | undefined {
  const fallback = EXAM_RACE_QUESTION_BANKS[key];
  if (!fallback) return undefined;
  const override = overrides?.[key];
  if (!Array.isArray(override)) return fallback;
  const merged = fallback.map((question, index) => {
    const item = override[index];
    if (!item || typeof item !== "object" || Array.isArray(item)) return question;
    const fields = item as Record<string, unknown>;
    const answerOverrides = fields.answers;
    const answers = Array.isArray(answerOverrides)
      ? question.answers.map((answer, answerIndex) => typeof answerOverrides[answerIndex] === "string" ? answerOverrides[answerIndex] as string : answer)
      : question.answers;
    const otherFields = { ...fields };
    delete otherFields.answers;
    return { ...question, ...otherFields, answers };
  });
  return isEditableExamRaceQuestionBank(merged) ? merged : fallback;
}
