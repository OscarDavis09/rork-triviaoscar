
import { useEffect, useMemo, useState } from "react";
import type { SiteContentData } from "@/lib/content";
import { EXAM_RACE_QUESTION_BANKS, getEditableExamRaceQuestionBank } from "@/lib/exam-race-question-banks";
import { getEditableGeneralExamRaceBank } from "@/lib/exam-race-general-questions";
import { AQA_GCSE_MATHS_QUESTIONS } from "@/lib/gcse-maths-aqa-8300";
import { PEARSON_GCSE_MATHS_1MA1_QUESTIONS } from "@/lib/gcse-maths-pearson-1ma1";
import { PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS } from "@/lib/pearson-alevel-chemistry-9ch0";
import { PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS } from "@/lib/pearson-alevel-physics-9ph0";
import { PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS } from "@/lib/pearson-alevel-biology-9bi0-9bn0";
import { PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS } from "@/lib/pearson-alevel-maths-9ma0";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS } from "@/lib/pearson-alevel-english-language-9en0";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS } from "@/lib/pearson-alevel-english-literature-9et0";
import { OCR_GCSE_MATHS_J560_QUESTIONS } from "@/lib/ocr-gcse-maths-j560";
import { AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS } from "@/lib/aqa-gcse-english-language-8700";
import { AQA_GCSE_BIOLOGY_8461_QUESTIONS } from "@/lib/aqa-gcse-biology-8461";
import { AQA_ALEVEL_BIOLOGY_7402_QUESTIONS } from "@/lib/aqa-alevel-biology-7402";
import { AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS } from "@/lib/aqa-alevel-chemistry-7405";
import { AQA_ALEVEL_PHYSICS_7408_QUESTIONS } from "@/lib/aqa-alevel-physics-7408";
import { AQA_ALEVEL_MATHS_7357_QUESTIONS } from "@/lib/aqa-alevel-maths-7357";
import { AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS } from "@/lib/aqa-alevel-english-language-7702";
import { AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS } from "@/lib/aqa-alevel-english-literature-7712-7717";
import { AQA_GCSE_CHEMISTRY_8462_QUESTIONS } from "@/lib/aqa-gcse-chemistry-8462";
import { AQA_GCSE_PHYSICS_8463_QUESTIONS } from "@/lib/aqa-gcse-physics-8463";
import { AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS } from "@/lib/aqa-gcse-english-literature-8702";
import { OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS } from "@/lib/ocr-gcse-english-language-j351";
import { OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS } from "@/lib/ocr-gcse-english-literature-j352";
import { OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS } from "@/lib/ocr-gcse-biology-j247-j257";
import { OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS } from "@/lib/ocr-gcse-chemistry-j248-j258";
import { OCR_GCSE_PHYSICS_J249_J259_QUESTIONS } from "@/lib/ocr-gcse-physics-j249-j259";
import { OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS } from "@/lib/ocr-alevel-english-language-h470";
import { OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS } from "@/lib/ocr-alevel-biology-h420-h422";
import { OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS } from "@/lib/ocr-alevel-chemistry-h432-h433";
import { OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS } from "@/lib/ocr-alevel-physics-h556-h557";
import { OCR_ALEVEL_MATHS_H240_H640_QUESTIONS } from "@/lib/ocr-alevel-maths-h240-h640";
import { OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS } from "@/lib/ocr-alevel-english-literature-h472";
import { WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS } from "@/lib/wjec-gcse-biology-3400qs";
import { WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS } from "@/lib/wjec-gcse-chemistry-3410qs";
import { WJEC_GCSE_PHYSICS_3420QS_QUESTIONS } from "@/lib/wjec-gcse-physics-3420qs";
import { WJEC_GCSE_MATHS_3320QD_QUESTIONS } from "@/lib/wjec-gcse-maths-3320qd";
import { WJEC_ALEVEL_MATHS_1300QS_QUESTIONS } from "@/lib/wjec-alevel-maths-1300qs";
import { WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS } from "@/lib/wjec-alevel-biology-1400qs";
import { WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS } from "@/lib/wjec-alevel-chemistry-1410qs";
import { WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS } from "@/lib/wjec-alevel-physics-1420qs";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS } from "@/lib/wjec-alevel-english-language-1700qs";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS } from "@/lib/wjec-alevel-english-literature-1720qs";
import { EDUQAS_GCSE_MATHS_C300QS_QUESTIONS } from "@/lib/eduqas-gcse-maths-c300qs";
import { EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS } from "@/lib/eduqas-alevel-biology-a400qs";
import { EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS } from "@/lib/eduqas-alevel-chemistry-a410qs";
import { EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS } from "@/lib/eduqas-alevel-physics-a420qs";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS } from "@/lib/eduqas-alevel-english-language-a700qs";
import { EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS } from "@/lib/eduqas-alevel-english-literature-a720qs";
import { EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS } from "@/lib/eduqas-gcse-english-language-c700qs";
import { EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS } from "@/lib/eduqas-gcse-english-literature-c720qs";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS } from "@/lib/pearson-gcse-english-language-1en0";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS } from "@/lib/pearson-gcse-english-language-1en2";
import { PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS } from "@/lib/pearson-gcse-biology-1bi0";
import { PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS } from "@/lib/pearson-gcse-chemistry-1ch0";
import { PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS } from "@/lib/pearson-gcse-physics-1ph0";
import { PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS } from "@/lib/pearson-gcse-english-literature-1et0";
import { getVerifiedBankStatus } from "@/lib/exam-race-question-bank";
import { EXAM_RACE_QUESTIONS_PER_ROUND, selectExamRaceRound, selectIncorrectQuestions } from "@/lib/exam-race-round";
import { calculateExamRaceScore } from "@/lib/exam-race-scoring";
import { shuffleQuestionAnswers } from "@/lib/exam-race-answers";
import { EXAM_RACE_CATALOG_READY, EXAM_RACE_CATALOG_TOTAL, EXAM_RACE_CATALOG_REMAINING, EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED, EXAM_RACE_CATALOG_NOT_OFFERED, EXAM_RACE_CATALOG_ELIGIBLE } from "@/lib/exam-race-bank-catalog";

type Question = {
  id?: string;
  subject: string;
  level: "GCSE" | "A-level";
  examBoard?: string;
  specificationCode?: string;
  topic?: string;
  subtopic?: string;
  tier?: string;
  difficulty?: string;
  learningObjective?: string;
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

const seenQuestionsStorageKey = (level: Question["level"], subject: string, board: string) =>
  `exam-race-seen-v2:${level}:${subject}:${board}`;

const readStoredQuestionKeys = (storage: Storage, key: string): string[] => {
  try {
    const stored: unknown = JSON.parse(storage.getItem(key) || "[]");
    return Array.isArray(stored) && stored.every((item) => typeof item === "string") ? stored : [];
  } catch {
    return [];
  }
};

const readSeenQuestions = (level: Question["level"], subject: string, board: string): string[] => {
  const key = seenQuestionsStorageKey(level, subject, board);
  let local: string[] = [];
  let session: string[] = [];
  try {
    local = readStoredQuestionKeys(localStorage, key);
  } catch {
    // localStorage may be unavailable during server rendering or in restricted browsers.
  }
  try {
    session = readStoredQuestionKeys(sessionStorage, key);
  } catch {
    // sessionStorage is an optional fallback.
  }
  return [...new Set([...local, ...session])];
};

const markQuestionSeen = (level: Question["level"], subject: string, board: string, question: Question) => {
  const seen = new Set(readSeenQuestions(level, subject, board));
  seen.add(question.id || question.question);
  const value = JSON.stringify([...seen]);
  try {
    localStorage.setItem(seenQuestionsStorageKey(level, subject, board), value);
  } catch {
    try {
      sessionStorage.setItem(seenQuestionsStorageKey(level, subject, board), value);
    } catch {
      // The game remains playable if both browser storage options are unavailable.
    }
  }
};

const SUBJECTS = ["Maths", "English Language", "English Literature", "Biology", "Chemistry", "Physics"];
const EXAM_BOARDS = ["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];

const AQA_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(AQA_GCSE_MATHS_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "AQA",
}).ready;

const PEARSON_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_MATHS_1MA1_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "Pearson Edexcel",
}).ready;

const OCR_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_MATHS_H240_H640_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "OCR",
}).ready;

const OCR_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "OCR",
}).ready;

const OCR_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "OCR",
}).ready;

const OCR_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "OCR",
}).ready;

const OCR_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(OCR_GCSE_MATHS_J560_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "OCR",
}).ready;

const AQA_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "AQA",
}).ready;

const AQA_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(AQA_GCSE_PHYSICS_8463_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "AQA",
}).ready;

const AQA_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(AQA_GCSE_CHEMISTRY_8462_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_MATHS_7357_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_PHYSICS_7408_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "AQA",
}).ready;

const AQA_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(AQA_GCSE_BIOLOGY_8461_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "AQA",
}).ready;

const AQA_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "AQA",
}).ready;

const PEARSON_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS, {
  qualification: "GCSE",
  subject: "Biology",
  examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS, {
  qualification: "GCSE", subject: "English Language", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "Pearson Edexcel",
}).ready;

const EDUQAS_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "Eduqas",
}).ready;

const EDUQAS_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS, {
  qualification: "GCSE", subject: "English Language", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "Eduqas",
}).ready;

const EDUQAS_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS, {
  qualification: "GCSE", subject: "Maths", examBoard: "Eduqas",
}).ready;

const WJEC_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_MATHS_1300QS_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_MATHS_3320QD_QUESTIONS, {
  qualification: "GCSE", subject: "Maths", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "WJEC",
}).ready;

const OCR_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "OCR",
}).ready;

const OCR_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "OCR",
}).ready;

const RIVALS = [
  "QuizMaster", "EinsteinJr", "Brainiac", "RapidRev", "The Scholar",
  "AlphaMind", "FlashThink", "TopOfClass", "Nova", "The Professor",
  "SpeedySam", "GeniusMode", "AceStudent", "Lightning", "KnowledgeX",
  "ExamPro", "QuickFire", "BrainStorm", "NumberOne",
];

type QuestionReview = { question: string; chosenAnswer: string; correctAnswer: string; explanation: string; isCorrect: boolean; timedOut: boolean; skipped?: boolean; topic?: string; subtopic?: string; learningObjective?: string };
type RivalProfile = { name: string; speed: number; accuracy: number };

const createRivalProfiles = (): RivalProfile[] => RIVALS.map((name) => ({
  name,
  speed: 0.6 + Math.random() * 0.38,
  accuracy: 0.62 + Math.random() * 0.32,
}));

type Stage = "setup" | "playing" | "feedback" | "results";

export default function ExamRace({ content }: { content?: SiteContentData }) {
  const copy = (key: string, fallback: string) => content?.examRaceCopy?.[key] || fallback;
  const displaySubject = (value: string) => copy("subject" + value.replace(/[^A-Za-z0-9]/g, ""), value);
  const displayBoard = (value: string) => copy("board" + value.replace(/[^A-Za-z0-9]/g, ""), value);
  const displayLevel = (value: "GCSE" | "A-level") => copy(value === "GCSE" ? "gcseLabel" : "aLevelLabel", value);
  const displayTier = (value: "Foundation" | "Higher") => copy(value === "Foundation" ? "foundationTier" : "higherTier", value);
  const [level, setLevel] = useState<"GCSE" | "A-level">("GCSE");
  const [subject, setSubject] = useState("Maths");
  const [examBoard, setExamBoard] = useState("AQA");
  const [pearsonEnglishLanguageSpec, setPearsonEnglishLanguageSpec] = useState<"1EN0" | "1EN2">("1EN0");
  const [tier, setTier] = useState<"Foundation" | "Higher">("Foundation");
  const [stage, setStage] = useState<Stage>("setup");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [raceTime, setRaceTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);
  const [lastSpeedBonus, setLastSpeedBonus] = useState(0);
  const [lastStreakBonus, setLastStreakBonus] = useState(0);
  const [questionReviews, setQuestionReviews] = useState<QuestionReview[]>([]);
  const [rivalProfiles, setRivalProfiles] = useState<RivalProfile[]>(createRivalProfiles);
  const [seenQuestionKeys, setSeenQuestionKeys] = useState<string[]>([]);

  const current = questions[index];
  const isGcseMathsSelection = level === "GCSE" && subject === "Maths";
  const usesAqaMathsBank = isGcseMathsSelection && examBoard === "AQA" && AQA_GCSE_MATHS_BANK_READY;
  const usesPearsonMathsBank = isGcseMathsSelection && examBoard === "Pearson Edexcel" && PEARSON_GCSE_MATHS_BANK_READY;
  const usesOcrMathsBank = isGcseMathsSelection && examBoard === "OCR" && OCR_GCSE_MATHS_BANK_READY;
  const usesOcrBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "OCR" && OCR_GCSE_BIOLOGY_BANK_READY;
  const usesOcrChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "OCR" && OCR_GCSE_CHEMISTRY_BANK_READY;
  const usesOcrPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "OCR" && OCR_GCSE_PHYSICS_BANK_READY;
  const usesOcrAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "OCR" && OCR_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesOcrAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "OCR" && OCR_ALEVEL_BIOLOGY_BANK_READY;
  const usesOcrAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "OCR" && OCR_ALEVEL_CHEMISTRY_BANK_READY;
  const usesOcrAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "OCR" && OCR_ALEVEL_PHYSICS_BANK_READY;
  const usesOcrAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "OCR" && OCR_ALEVEL_MATHS_BANK_READY;
  const usesOcrAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "OCR" && OCR_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesWjecMathsBank = isGcseMathsSelection && examBoard === "WJEC" && WJEC_GCSE_MATHS_BANK_READY;
  const usesWjecAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "WJEC" && WJEC_ALEVEL_MATHS_BANK_READY;
  const usesWjecAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "WJEC" && WJEC_ALEVEL_BIOLOGY_BANK_READY;
  const usesWjecAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "WJEC" && WJEC_ALEVEL_CHEMISTRY_BANK_READY;
  const usesWjecAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "WJEC" && WJEC_ALEVEL_PHYSICS_BANK_READY;
  const usesWjecAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "WJEC" && WJEC_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesWjecAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "WJEC" && WJEC_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesEduqasMathsBank = isGcseMathsSelection && examBoard === "Eduqas" && EDUQAS_GCSE_MATHS_BANK_READY;
  const usesEduqasAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "Eduqas" && EDUQAS_ALEVEL_BIOLOGY_BANK_READY;
  const usesEduqasAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "Eduqas" && EDUQAS_ALEVEL_CHEMISTRY_BANK_READY;
  const usesEduqasAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "Eduqas" && EDUQAS_ALEVEL_PHYSICS_BANK_READY;
  const usesEduqasAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "Eduqas" && EDUQAS_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesEduqasAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "Eduqas" && EDUQAS_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesEduqasEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "Eduqas" && EDUQAS_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesEduqasEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "Eduqas" && EDUQAS_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesAqaEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "AQA" && AQA_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesAqaBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "AQA" && AQA_GCSE_BIOLOGY_BANK_READY;
  const usesAqaAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "AQA" && AQA_ALEVEL_BIOLOGY_BANK_READY;
  const usesAqaAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "AQA" && AQA_ALEVEL_CHEMISTRY_BANK_READY;
  const usesAqaAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "AQA" && AQA_ALEVEL_PHYSICS_BANK_READY;
  const usesAqaAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "AQA" && AQA_ALEVEL_MATHS_BANK_READY;
  const usesAqaAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "AQA" && AQA_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesAqaAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "AQA" && AQA_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesAqaChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "AQA" && AQA_GCSE_CHEMISTRY_BANK_READY;
  const usesAqaPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "AQA" && AQA_GCSE_PHYSICS_BANK_READY;
  const usesAqaEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "AQA" && AQA_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesOcrEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "OCR" && OCR_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesOcrEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "OCR" && OCR_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesWjecBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "WJEC" && WJEC_GCSE_BIOLOGY_BANK_READY;
  const usesWjecChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "WJEC" && WJEC_GCSE_CHEMISTRY_BANK_READY;
  const usesWjecPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "WJEC" && WJEC_GCSE_PHYSICS_BANK_READY;
  const usesPearsonEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "Pearson Edexcel" && (pearsonEnglishLanguageSpec === "1EN2" ? PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_BANK_READY : PEARSON_GCSE_ENGLISH_LANGUAGE_BANK_READY);
  const usesPearsonBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_BIOLOGY_BANK_READY;
  const usesPearsonChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_CHEMISTRY_BANK_READY;
  const usesPearsonPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_PHYSICS_BANK_READY;
  const usesPearsonEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesPearsonAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesPearsonAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesPearsonAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_MATHS_BANK_READY;
  const usesPearsonAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_BIOLOGY_BANK_READY;
  const usesPearsonAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_PHYSICS_BANK_READY;
  const usesPearsonAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_CHEMISTRY_BANK_READY;
  const usesBoardSpecificBank = usesOcrAlevelEnglishLiteratureBank || usesOcrAlevelMathsBank || usesOcrAlevelPhysicsBank || usesOcrAlevelChemistryBank || usesOcrAlevelBiologyBank || usesOcrAlevelEnglishLanguageBank || usesOcrPhysicsBank || usesOcrChemistryBank || usesOcrBiologyBank || usesPearsonAlevelEnglishLiteratureBank || usesPearsonAlevelEnglishLanguageBank || usesPearsonAlevelMathsBank || usesPearsonAlevelBiologyBank || usesPearsonAlevelPhysicsBank || usesPearsonAlevelChemistryBank || usesEduqasAlevelEnglishLiteratureBank || usesEduqasAlevelEnglishLanguageBank || usesEduqasAlevelPhysicsBank || usesEduqasAlevelChemistryBank || usesEduqasAlevelBiologyBank || usesWjecAlevelEnglishLiteratureBank || usesWjecAlevelEnglishLanguageBank || usesWjecAlevelPhysicsBank || usesWjecAlevelChemistryBank || usesWjecAlevelBiologyBank || usesWjecAlevelMathsBank || usesAqaAlevelEnglishLiteratureBank || usesAqaAlevelEnglishLanguageBank || usesAqaAlevelMathsBank || usesAqaAlevelPhysicsBank || usesAqaAlevelChemistryBank || usesAqaAlevelBiologyBank || usesAqaMathsBank || usesPearsonMathsBank || usesOcrMathsBank || usesWjecMathsBank || usesEduqasMathsBank || usesAqaEnglishLanguageBank || usesOcrEnglishLiteratureBank || usesEduqasEnglishLanguageBank || usesEduqasEnglishLiteratureBank || usesWjecBiologyBank || usesWjecChemistryBank || usesWjecPhysicsBank || usesAqaBiologyBank || usesAqaChemistryBank || usesAqaPhysicsBank || usesAqaEnglishLiteratureBank || usesOcrEnglishLanguageBank || usesPearsonEnglishLanguageBank || usesPearsonBiologyBank || usesPearsonChemistryBank || usesPearsonPhysicsBank || usesPearsonEnglishLiteratureBank;
  const bankBoard = usesAqaMathsBank || usesAqaEnglishLanguageBank || usesAqaBiologyBank || usesAqaChemistryBank || usesAqaPhysicsBank || usesAqaEnglishLiteratureBank || usesAqaAlevelEnglishLiteratureBank || usesAqaAlevelEnglishLanguageBank || usesAqaAlevelMathsBank || usesAqaAlevelPhysicsBank || usesAqaAlevelChemistryBank || usesAqaAlevelBiologyBank ? "AQA" : usesPearsonMathsBank || usesPearsonEnglishLanguageBank || usesPearsonBiologyBank || usesPearsonChemistryBank || usesPearsonPhysicsBank || usesPearsonEnglishLiteratureBank || usesPearsonAlevelEnglishLiteratureBank || usesPearsonAlevelEnglishLanguageBank || usesPearsonAlevelMathsBank || usesPearsonAlevelBiologyBank || usesPearsonAlevelPhysicsBank || usesPearsonAlevelChemistryBank ? "Pearson Edexcel" : usesOcrAlevelEnglishLiteratureBank || usesOcrAlevelMathsBank || usesOcrMathsBank || usesOcrBiologyBank || usesOcrChemistryBank || usesOcrPhysicsBank || usesOcrAlevelBiologyBank || usesOcrAlevelEnglishLanguageBank || usesOcrEnglishLanguageBank || usesOcrEnglishLiteratureBank ? "OCR" : usesWjecMathsBank || usesWjecBiologyBank || usesWjecChemistryBank || usesWjecPhysicsBank || usesWjecAlevelMathsBank || usesWjecAlevelBiologyBank || usesWjecAlevelChemistryBank || usesWjecAlevelPhysicsBank || usesWjecAlevelEnglishLanguageBank || usesWjecAlevelEnglishLiteratureBank ? "WJEC" : usesEduqasMathsBank || usesEduqasEnglishLanguageBank || usesEduqasEnglishLiteratureBank || usesEduqasAlevelBiologyBank || usesEduqasAlevelChemistryBank || usesEduqasAlevelPhysicsBank || usesEduqasAlevelEnglishLanguageBank || usesEduqasAlevelEnglishLiteratureBank ? "Eduqas" : "General";
  const selectedBankQuestions: Question[] = useMemo(
    () => {
      const defaultSource = usesOcrAlevelEnglishLiteratureBank ? OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS : usesOcrAlevelMathsBank ? OCR_ALEVEL_MATHS_H240_H640_QUESTIONS : usesOcrAlevelPhysicsBank ? OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS : usesOcrAlevelChemistryBank ? OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS : usesOcrAlevelBiologyBank ? OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS : usesOcrAlevelEnglishLanguageBank ? OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS : usesOcrPhysicsBank ? OCR_GCSE_PHYSICS_J249_J259_QUESTIONS : usesOcrChemistryBank ? OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS : usesOcrBiologyBank ? OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS : usesPearsonAlevelEnglishLiteratureBank ? PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS : usesPearsonAlevelEnglishLanguageBank ? PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS : usesPearsonAlevelMathsBank ? PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS : usesPearsonAlevelBiologyBank ? PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS : usesPearsonAlevelPhysicsBank ? PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS : usesPearsonAlevelChemistryBank ? PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS : usesEduqasAlevelEnglishLiteratureBank ? EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS : usesEduqasAlevelEnglishLanguageBank ? EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS : usesEduqasAlevelPhysicsBank ? EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS : usesEduqasAlevelChemistryBank ? EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS : usesEduqasAlevelBiologyBank ? EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS : usesWjecAlevelEnglishLiteratureBank ? WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS : usesWjecAlevelEnglishLanguageBank ? WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS : usesWjecAlevelPhysicsBank ? WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS : usesWjecAlevelChemistryBank ? WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS : usesWjecAlevelBiologyBank ? WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS : usesWjecAlevelMathsBank ? WJEC_ALEVEL_MATHS_1300QS_QUESTIONS : usesAqaMathsBank ? AQA_GCSE_MATHS_QUESTIONS : usesPearsonMathsBank ? PEARSON_GCSE_MATHS_1MA1_QUESTIONS : usesOcrMathsBank ? OCR_GCSE_MATHS_J560_QUESTIONS : usesWjecMathsBank ? WJEC_GCSE_MATHS_3320QD_QUESTIONS : usesEduqasMathsBank ? EDUQAS_GCSE_MATHS_C300QS_QUESTIONS : usesEduqasEnglishLanguageBank ? EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS : usesEduqasEnglishLiteratureBank ? EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS : usesAqaAlevelEnglishLiteratureBank ? AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS : usesAqaAlevelEnglishLanguageBank ? AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS : usesAqaAlevelMathsBank ? AQA_ALEVEL_MATHS_7357_QUESTIONS : usesAqaAlevelPhysicsBank ? AQA_ALEVEL_PHYSICS_7408_QUESTIONS : usesAqaAlevelChemistryBank ? AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS : usesAqaAlevelBiologyBank ? AQA_ALEVEL_BIOLOGY_7402_QUESTIONS : usesAqaBiologyBank ? AQA_GCSE_BIOLOGY_8461_QUESTIONS : usesAqaChemistryBank ? AQA_GCSE_CHEMISTRY_8462_QUESTIONS : usesAqaPhysicsBank ? AQA_GCSE_PHYSICS_8463_QUESTIONS : usesAqaEnglishLiteratureBank ? AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS : usesAqaEnglishLanguageBank ? AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS : usesOcrEnglishLanguageBank ? OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS : usesOcrEnglishLiteratureBank ? OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS : usesWjecBiologyBank ? WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS : usesWjecChemistryBank ? WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS : usesWjecPhysicsBank ? WJEC_GCSE_PHYSICS_3420QS_QUESTIONS : usesPearsonEnglishLanguageBank ? (pearsonEnglishLanguageSpec === "1EN2" ? PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS : PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS) : usesPearsonBiologyBank ? PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS : usesPearsonChemistryBank ? PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS : usesPearsonPhysicsBank ? PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS : usesPearsonEnglishLiteratureBank ? PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS : null;
      const bankKey = defaultSource ? Object.keys(EXAM_RACE_QUESTION_BANKS).find((key) => EXAM_RACE_QUESTION_BANKS[key] === defaultSource) : undefined;
      const source = bankKey ? getEditableExamRaceQuestionBank(bankKey, content?.examRaceQuestionBanks) : defaultSource;
      return source
        ? source.filter((q) => !isGcseMathsSelection || tier === "Higher" || q.tier === "Foundation").map((q) => ({
            id: q.id, subject: q.subject, level: q.qualification, examBoard: q.examBoard, specificationCode: q.specificationCode,
            topic: q.topic, subtopic: q.subtopic, tier: q.tier, difficulty: q.difficulty,
            learningObjective: q.learningObjective, question: q.question, answers: q.answers,
            correct: q.correctAnswerIndex, explanation: q.explanation,
          }))
        : getEditableGeneralExamRaceBank(content?.examRaceGeneralQuestions).filter((q) => q.level === level && (q.subject === subject || (q.subject === "English" && (subject === "English Language" || subject === "English Literature"))));
    },
    [usesAqaMathsBank, usesPearsonMathsBank, usesOcrMathsBank, usesOcrBiologyBank, usesOcrChemistryBank, usesOcrPhysicsBank, usesOcrAlevelEnglishLanguageBank, usesOcrAlevelBiologyBank, usesOcrAlevelChemistryBank, usesOcrAlevelPhysicsBank, usesOcrAlevelMathsBank, usesOcrAlevelEnglishLiteratureBank, usesWjecMathsBank, usesEduqasMathsBank, usesEduqasEnglishLanguageBank, usesEduqasEnglishLiteratureBank, usesAqaAlevelBiologyBank, usesAqaAlevelChemistryBank, usesAqaAlevelPhysicsBank, usesAqaAlevelMathsBank, usesAqaAlevelEnglishLanguageBank, usesAqaAlevelEnglishLiteratureBank, usesAqaEnglishLanguageBank, usesAqaBiologyBank, usesAqaChemistryBank, usesAqaPhysicsBank, usesAqaEnglishLiteratureBank, usesOcrEnglishLanguageBank, usesPearsonEnglishLanguageBank, usesPearsonAlevelEnglishLiteratureBank, usesPearsonAlevelEnglishLanguageBank, usesPearsonAlevelMathsBank, usesPearsonAlevelBiologyBank, usesPearsonAlevelPhysicsBank, usesPearsonAlevelChemistryBank, pearsonEnglishLanguageSpec, usesPearsonBiologyBank, usesPearsonChemistryBank, usesPearsonPhysicsBank, usesPearsonEnglishLiteratureBank, isGcseMathsSelection, tier, level, subject, content?.examRaceQuestionBanks, content?.examRaceGeneralQuestions],
  );
  const availableQuestionCount = selectedBankQuestions.length;
  const seenQuestionIds = useMemo(() => new Set(seenQuestionKeys), [seenQuestionKeys]);
  const unseenQuestionCount = useMemo(
    () => selectedBankQuestions.filter((q) => !seenQuestionIds.has(q.id || q.question)).length,
    [selectedBankQuestions, seenQuestionIds],
  );
  const nextRoundQuestionCount = Math.min(
    EXAM_RACE_QUESTIONS_PER_ROUND,
    unseenQuestionCount > 0 ? unseenQuestionCount : availableQuestionCount,
  );

  useEffect(() => {
    setSeenQuestionKeys(readSeenQuestions(level, subject, bankBoard));
  }, [level, subject, bankBoard]);

  useEffect(() => {
    if (stage !== "playing") return;
    if (timeLeft <= 0) {
      markQuestionSeen(level, subject, bankBoard, current);
      const seenKey = current.id || current.question;
      setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
      setSelected(-1);
      setLastPoints(0);
      setLastSpeedBonus(0);
      setLastStreakBonus(0);
      setStreak(0);
      setRaceTime((t) => t + 30);
      setQuestionReviews((previous) => [...previous, {
        question: current.question,
        chosenAnswer: copy("noAnswerSubmitted", "No answer submitted"),
        correctAnswer: current.answers[current.correct],
        explanation: current.explanation,
        isCorrect: false,
        timedOut: true,
        topic: current.topic,
        subtopic: current.subtopic,
        learningObjective: current.learningObjective,
      }]);
      setStage("feedback");
      setAnswers((previous) => [...previous, false]);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [stage, timeLeft, current, level, subject, bankBoard]);

  const startRace = () => {
    const round = selectExamRaceRound(
      selectedBankQuestions,
      readSeenQuestions(level, subject, bankBoard),
      Math.random,
      EXAM_RACE_QUESTIONS_PER_ROUND,
    ).map((question) => shuffleQuestionAnswers(question, Math.random));
    setQuestions(round);
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(30);
    setRaceTime(0);
    setStreak(0);
    setBestStreak(0);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setQuestionReviews([]);
    setRivalProfiles(createRivalProfiles());
    setStage("playing");
  };

  const startRetryRace = () => {
    const missed = selectIncorrectQuestions(questions, answers);
    if (missed.length === 0) return;

    const retryRound = selectExamRaceRound(
      missed,
      [],
      Math.random,
      missed.length,
    ).map((question) => shuffleQuestionAnswers(question, Math.random));

    setQuestions(retryRound);
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(30);
    setRaceTime(0);
    setStreak(0);
    setBestStreak(0);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setQuestionReviews([]);
    setRivalProfiles(createRivalProfiles());
    setStage("playing");
  };

  const skipQuestion = () => {
    if (stage !== "playing" || timeLeft <= 0) return;
    setSelected(-2);
    markQuestionSeen(level, subject, bankBoard, current);
    const seenKey = current.id || current.question;
    setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setStreak(0);
    setRaceTime((time) => time + (30 - timeLeft));
    setQuestionReviews((previous) => [...previous, {
      question: current.question,
      chosenAnswer: copy("skippedAnswer", "Skipped"),
      correctAnswer: current.answers[current.correct],
      explanation: current.explanation,
      isCorrect: false,
      timedOut: false,
      skipped: true,
      topic: current.topic,
      subtopic: current.subtopic,
      learningObjective: current.learningObjective,
    }]);
    setAnswers((previous) => [...previous, false]);
    setStage("feedback");
  };

  const chooseAnswer = (answer: number) => {
    if (stage !== "playing" || timeLeft <= 0) return;
    setSelected(answer);
    markQuestionSeen(level, subject, bankBoard, current);
    const seenKey = current.id || current.question;
    setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
    const correct = answer === current.correct;
    const nextStreak = correct ? streak + 1 : 0;
    const scoreBreakdown = calculateExamRaceScore(correct, timeLeft, streak);
    const points = scoreBreakdown.total;
    setLastPoints(points);
    setLastSpeedBonus(scoreBreakdown.speedBonus);
    setLastStreakBonus(scoreBreakdown.streakBonus);
    setQuestionReviews((previous) => [...previous, {
      question: current.question,
      chosenAnswer: current.answers[answer],
      correctAnswer: current.answers[current.correct],
      explanation: current.explanation,
      isCorrect: correct,
      timedOut: false,
      topic: current.topic,
      subtopic: current.subtopic,
      learningObjective: current.learningObjective,
    }]);
    setStreak(nextStreak);
    setBestStreak((best) => Math.max(best, nextStreak));
    setScore((s) => s + points);
    setAnswers((previous) => [...previous, correct]);
    setRaceTime((t) => t + (30 - timeLeft));
    setStage("feedback");
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setStage("results");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setTimeLeft(30);
      setStage("playing");
    }
  };

  const rivalScores = useMemo(() => {
    const completedQuestions = index + (stage === "feedback" || stage === "results" ? 1 : 0);
    return rivalProfiles.map((rival) => ({
      name: rival.name,
      score: Math.round(completedQuestions * (500 + rival.speed * 350) * rival.accuracy),
    })).sort((a, b) => b.score - a.score);
  }, [stage, index, rivalProfiles]);

  const leaderboard = [
    ...rivalScores,
    { name: "YOU", score },
  ].sort((a, b) => b.score - a.score);

  const position = leaderboard.findIndex((player) => player.name === "YOU") + 1;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-cyan-400 hover:text-cyan-300">{copy("backLink", "← Back to projects")}</a>

        <header className="mb-8 mt-6 text-center">
          <div className="mb-3 text-5xl">🏁</div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            {copy("title", "EXAM RACE")}
          </h1>
          <p className="mt-3 text-slate-400">
            {copy("tagline", "20 competitors. Up to 10 questions. One winner. Can you beat all 19 practice rivals?")}
          </p>
        </header>

        {stage === "setup" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-3">
              {(["GCSE", "A-level"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setLevel(item)}
                  aria-pressed={level === item}
                  className={`rounded-xl border p-4 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    level === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {displayLevel(item)}
                </button>
              ))}
            </div>

            <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-800/70 p-4" aria-live="polite">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-white">{copy("bankHeading", "Board-specific bank development")}</p>
                <p className="text-sm font-semibold text-cyan-300">{EXAM_RACE_CATALOG_READY} / {EXAM_RACE_CATALOG_ELIGIBLE} {copy("catalogCompletedSuffix", "eligible combinations completed")}</p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700" role="progressbar" aria-label={copy("catalogProgressAria", "Tracked Exam Race combinations with completed question banks")} aria-valuemin={0} aria-valuemax={EXAM_RACE_CATALOG_ELIGIBLE} aria-valuenow={EXAM_RACE_CATALOG_READY}>
                <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${(EXAM_RACE_CATALOG_READY / EXAM_RACE_CATALOG_TOTAL) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {EXAM_RACE_CATALOG_REMAINING} {copy("catalogRemaining", "eligible combinations still need specification review and question writing.")} {EXAM_RACE_CATALOG_NOT_OFFERED} {copy("catalogNotOffered", "tracked combinations are currently marked as not offered by their board.")} {copy("onlyCompletedBanks", "Only completed, checked banks will unlock as board-specific practice.")}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {copy("qualificationConfirmed", "Qualification codes confirmed so far:")} {EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED} of {EXAM_RACE_CATALOG_TOTAL} {copy("qualificationSuffix", "combinations. This is separate from completed question banks.")}
              </p>
            </div>

            <h2 className="mb-3 text-lg font-bold">{copy("chooseSubject", "Choose your subject")}</h2>
            <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SUBJECTS.map((item) => (
                <button
                  key={item}
                  onClick={() => setSubject(item)}
                  aria-pressed={subject === item}
                  className={`rounded-xl border p-4 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    subject === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {displaySubject(item)}
                </button>
              ))}
            </div>

            <div className="mb-7 grid gap-4 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-200">
                {copy("examBoardLabel", "Exam board")}
                <select
                  value={examBoard}
                  onChange={(event) => setExamBoard(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white"
                >
                  {EXAM_BOARDS.map((board) => (
                    <option key={board} value={board}>{displayBoard(board)}</option>
                  ))}
                </select>
              </label>
              {level === "GCSE" && subject === "English Language" && examBoard === "Pearson Edexcel" ? (
                <label className="block text-sm font-semibold text-slate-200">
                  {copy("specificationLabel", "Specification")}
                  <select value={pearsonEnglishLanguageSpec} onChange={(event) => setPearsonEnglishLanguageSpec(event.target.value as "1EN0" | "1EN2")} className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white">
                    <option value="1EN0">{copy("englishLanguage1EN0", "English Language (1EN0)")}</option>
                    <option value="1EN2">{copy("englishLanguage1EN2", "English Language 2.0 (1EN2)")}</option>
                  </select>
                </label>
              ) : null}
              {level === "GCSE" && subject === "Maths" && ["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas"].includes(examBoard) ? (
                <label className="block text-sm font-semibold text-slate-200">
                  {copy("tierLabel", "Exam tier")}
                  <select
                    value={tier}
                    onChange={(event) => setTier(event.target.value as "Foundation" | "Higher")}
                    className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white"
                  >
                    <option value="Foundation">{copy("foundationTier", "Foundation")}</option>
                    <option value="Higher">{copy("higherTier", "Higher")}</option>
                  </select>
                </label>
              ) : null}
              <p className="text-xs leading-relaxed text-slate-400 sm:col-span-2">
                {usesBoardSpecificBank ? copy("verifiedBankTemplate", "Verified board-specific bank · {board} {qualification} {subject}.").replace("{board}", displayBoard(examBoard)).replace("{qualification}", displayLevel(level)).replace("{subject}", displaySubject(subject)) : copy("generalBankNote", "General revision practice for now. This selection's board-specific question bank is still being built and will not be presented as exam-board-verified.")}
              </p>
            </div>

            <div className="mb-6 rounded-2xl bg-slate-800 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-bold">{copy("rivalsHeading", "Your practice rivals")}</span>
                <span className="text-cyan-300">{copy("rivalsCount", "You + 19 computer rivals")}</span>
              </div>
              <p className="mb-3 text-xs text-slate-400">{copy("practiceNote", "Practice mode · computer-controlled opponents, not live players")}</p>
              <div className="flex flex-wrap gap-2">
                {RIVALS.map((name) => (
                  <span key={name} className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                    {name}
                  </span>
                ))}
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                  {copy("youLabel", "YOU")}
                </span>
              </div>
            </div>

            <div className="mb-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-center">
              <p className="text-2xl font-black text-cyan-300">{unseenQuestionCount > 0 ? unseenQuestionCount : availableQuestionCount}</p>
              <p className="text-xs text-slate-400">{usesBoardSpecificBank
                ? unseenQuestionCount > 0
                  ? `${unseenQuestionCount} ${copy("questionsLeftBoard", "unseen questions left")} ${examBoard} ${tier}`
                  : `All ${availableQuestionCount} ${copy("allBoardQuestionsDone", "questions completed · fresh shuffled cycle ready")}`
                : unseenQuestionCount > 0
                  ? `${unseenQuestionCount} ${copy("questionsLeftGeneral", "unseen general revision questions left")}`
                  : `All ${availableQuestionCount} general ${copy("allQuestionsDone", "questions completed · fresh shuffled cycle ready")}`}</p>
            </div>
            <p className="mb-4 text-center text-xs text-slate-400">{copy("nextRaceLabel", "Next race:")} {nextRoundQuestionCount} {nextRoundQuestionCount === 1 ? copy("questionWord", "question") : copy("questionPlural", "questions")} · shuffled from your unseen questions</p>
            <button
              onClick={startRace}
              disabled={availableQuestionCount === 0}
              className="w-full rounded-xl bg-cyan-400 py-4 text-lg font-black text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copy("startButton", "START THE RACE →")}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              {copy("raceRules", "10 questions per race · 30 seconds each · No repeats until your selected bank has been exhausted")}
            </p>
          </section>
        )}

        {(stage === "playing" || stage === "feedback") && current && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="rounded-full bg-cyan-400/15 px-3 py-2 text-sm font-bold text-cyan-300">
                {level} · {subject}{usesBoardSpecificBank ? (usesOcrAlevelEnglishLiteratureBank ? " · OCR H472" : usesOcrAlevelMathsBank ? " · OCR H240/H640" : usesOcrAlevelPhysicsBank ? " · OCR H556/H557" : usesOcrAlevelChemistryBank ? " · OCR H432/H433" : usesOcrAlevelBiologyBank ? " · OCR H420/H422" : usesOcrAlevelEnglishLanguageBank ? " · OCR H470" : usesOcrPhysicsBank ? " · OCR J249/J259" : usesOcrChemistryBank ? " · OCR J248/J258" : usesOcrBiologyBank ? " · OCR J247/J257" : usesOcrEnglishLanguageBank ? " · OCR J351" : usesOcrEnglishLiteratureBank ? " · OCR J352" : usesWjecBiologyBank ? " · WJEC 3400QS" : usesWjecChemistryBank ? " · WJEC 3410QS" : usesWjecPhysicsBank ? " · WJEC 3420QS" : usesWjecMathsBank ? ` · WJEC 3320QD · ${tier}` : usesEduqasMathsBank ? ` · Eduqas C300QS · ${tier}` : usesEduqasEnglishLanguageBank ? " · Eduqas C700QS" : usesEduqasEnglishLiteratureBank ? " · Eduqas C720QS" : usesAqaEnglishLanguageBank ? " · AQA 8700" : usesAqaBiologyBank ? " · AQA 8461" : usesAqaChemistryBank ? " · AQA 8462" : usesAqaPhysicsBank ? " · AQA 8463" : usesAqaEnglishLiteratureBank ? " · AQA 8702" : usesPearsonEnglishLanguageBank ? ` · Pearson Edexcel ${pearsonEnglishLanguageSpec}` : usesPearsonBiologyBank ? " · Pearson Edexcel 1BI0" : usesPearsonChemistryBank ? " · Pearson Edexcel 1CH0" : usesPearsonPhysicsBank ? " · Pearson Edexcel 1PH0" : usesPearsonEnglishLiteratureBank ? " · Pearson Edexcel 1ET0" : usesAqaMathsBank ? ` · AQA 8300 · ${tier}` : usesPearsonMathsBank ? ` · Pearson Edexcel 1MA1 · ${tier}` : ` · OCR J560 · ${tier}`) : ` · ${copy("generalRevisionLabel", "General revision")}`}
              </span>
              <span className="text-sm text-slate-400">
                {copy("questionLabel", "Question")} {index + 1} {copy("questionOf", "of")} {questions.length}
              </span>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${((index + (stage === "feedback" ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>

            <div className="mb-6 flex items-center justify-between rounded-2xl bg-slate-800 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("score", "Your score")}</p>
                <p className="text-2xl font-black text-cyan-300">{score.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("streak", "Current streak")}</p>
                <p className="text-2xl font-black text-amber-300">{streak} 🔥</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("time", "Time available")}</p>
                <p className="text-3xl font-black tabular-nums text-white">
                  {stage === "feedback" ? "—" : `${timeLeft}s`}
                </p>
              </div>
            </div>

            {current.topic && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {current.topic}{current.subtopic ? ` · ${current.subtopic.replaceAll("-", " ")}` : ""}{current.tier ? ` · ${current.tier}` : ""}{current.difficulty ? ` · ${current.difficulty}` : ""}
              </p>
            )}
            <h2 className="mb-7 text-2xl font-bold leading-snug sm:text-3xl">
              {current.question}
            </h2>

            <div className="grid gap-3">
              {current.answers.map((answer, i) => {
                const isCorrect = i === current.correct;
                const isSelected = selected === i;
                let style = "border-slate-700 bg-slate-800 hover:border-cyan-400 hover:bg-slate-700";
                if (stage === "feedback" && isCorrect) style = "border-green-400 bg-green-400/15 text-green-300";
                else if (stage === "feedback" && isSelected) style = "border-red-400 bg-red-400/15 text-red-300";

                return (
                  <button
                    key={answer}
                    disabled={stage !== "playing"}
                    aria-pressed={isSelected}
                    onClick={() => chooseAnswer(i)}
                    className={`rounded-xl border p-4 text-left font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${style}`}
                  >
                    <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700 text-sm">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {answer}
                    {stage === "feedback" && isCorrect && <span className="float-right">✓</span>}
                    {stage === "feedback" && isSelected && !isCorrect && <span className="float-right">✕</span>}
                  </button>
                );
              })}
            </div>

            {stage === "playing" && (
              <button
                onClick={skipQuestion}
                className="mt-4 w-full rounded-xl border border-slate-600 py-3 text-sm font-semibold text-slate-300 hover:border-slate-400 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                {copy("skipButton", "SKIP THIS QUESTION")}
              </button>
            )}

            {stage === "feedback" && (
              <div role="status" aria-live="polite" className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-5">
                <p className={`mb-2 font-bold ${selected === -1 || selected === -2 ? "text-amber-300" : selected === current.correct ? "text-green-400" : "text-red-400"}`}>
                  {selected === -1 ? copy("feedbackTimeUp", "Time is up. Take a look at the explanation.") : selected === -2 ? copy("feedbackSkipped", "Question skipped. Take a look at the explanation.") : selected === current.correct ? copy("feedbackCorrect", "Correct! Great work.") : copy("feedbackIncorrect", "Not quite. Keep going!")}
                </p>
                {selected !== null && selected >= 0 && selected === current.correct && (
                  <>
                    <p className="mb-1 text-sm font-bold text-cyan-300">+{lastPoints.toLocaleString()} {copy("pointsEarned", "points earned")}</p>
                    <p className="mb-2 text-xs text-slate-400">500 {copy("pointsBase", "base")} · +{lastSpeedBonus} {copy("pointsSpeed", "speed bonus")} · +{lastStreakBonus} {copy("pointsStreak", "streak bonus")}</p>
                  </>
                )}
                {selected !== -1 && selected !== current.correct && (
                  <p className="mb-2 text-sm text-slate-400">{copy("noPoints", "No points for this question. Your streak resets, but your total score is not reduced.")}</p>
                )}
                <p className="text-sm leading-relaxed text-slate-300">{current.explanation}</p>
                {current.learningObjective && (
                  <p className="mt-3 text-xs text-slate-400">{copy("skillFocus", "Skill focus:")} {current.learningObjective}</p>
                )}
                <button
                  onClick={nextQuestion}
                  className="mt-5 w-full rounded-xl bg-cyan-400 py-3 font-black text-slate-950 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  {index + 1 === questions.length ? copy("seeResults", "SEE MY RESULTS →") : copy("nextQuestionButton", "NEXT QUESTION →")}
                </button>
              </div>
            )}
          </section>
        )}

        {stage === "results" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="text-center">
              <div className="mb-3 text-6xl">{position === 1 ? "🏆" : position <= 5 ? "🥈" : "🏁"}</div>
              <h2 className="text-3xl font-black">{copy("raceComplete", "RACE COMPLETE!")}</h2>
              <p className="mt-2 text-slate-400">{level} · {subject}{usesBoardSpecificBank ? (usesOcrEnglishLanguageBank ? " · OCR J351" : usesOcrEnglishLiteratureBank ? " · OCR J352" : usesWjecBiologyBank ? " · WJEC 3400QS" : usesWjecChemistryBank ? " · WJEC 3410QS" : usesWjecPhysicsBank ? " · WJEC 3420QS" : usesWjecMathsBank ? ` · WJEC 3320QD · ${tier}` : usesEduqasMathsBank ? ` · Eduqas C300QS · ${tier}` : usesEduqasEnglishLanguageBank ? " · Eduqas C700QS" : usesEduqasEnglishLiteratureBank ? " · Eduqas C720QS" : usesAqaEnglishLanguageBank ? " · AQA 8700" : usesAqaBiologyBank ? " · AQA 8461" : usesAqaChemistryBank ? " · AQA 8462" : usesAqaPhysicsBank ? " · AQA 8463" : usesAqaEnglishLiteratureBank ? " · AQA 8702" : usesPearsonEnglishLanguageBank ? ` · Pearson Edexcel ${pearsonEnglishLanguageSpec}` : usesPearsonEnglishLiteratureBank ? " · Pearson Edexcel 1ET0" : usesPearsonBiologyBank ? " · Pearson Edexcel 1BI0" : usesPearsonChemistryBank ? " · Pearson Edexcel 1CH0" : usesPearsonPhysicsBank ? " · Pearson Edexcel 1PH0" : usesAqaMathsBank ? ` · AQA 8300 · ${tier}` : usesPearsonMathsBank ? ` · Pearson Edexcel 1MA1 · ${tier}` : " · OCR J560") : " · General revision"}</p>
              <p className="mt-6 text-5xl font-black text-cyan-300">{position}{position === 1 ? "st" : position === 2 ? "nd" : position === 3 ? "rd" : "th"}</p>
              <p className="mt-1 text-slate-400">{copy("outOfPlayers", "out of 20 players")}</p>
              <p className="mt-5 text-2xl font-bold">{score.toLocaleString()} {copy("pointsLabel", "points")}</p>
              <p className="mt-2 text-slate-400">
                {copy("youGot", "You got")} {answers.filter(Boolean).length} {copy("outOf", "out of")} {questions.length} {copy("questionsCorrectAndBeat", "questions correct and beat")} {20 - position} {copy("rivalsLabel", "rivals.")}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left sm:grid-cols-3">
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">{copy("accuracy", "Accuracy")}</p><p className="mt-1 text-2xl font-black">{Math.round((answers.filter(Boolean).length / Math.max(questions.length, 1)) * 100)}%</p></div>
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">{copy("bestStreak", "Best streak")}</p><p className="mt-1 text-2xl font-black">{bestStreak} 🔥</p></div>
                <div className="col-span-2 rounded-xl bg-slate-800 p-4 sm:col-span-1"><p className="text-xs text-slate-400">{copy("averageTime", "Average answer time")}</p><p className="mt-1 text-2xl font-black">{Math.round(raceTime / Math.max(answers.length, 1))}s</p></div>
              </div>
            </div>

            {questionReviews.length > 0 && (
              <div className="mt-8 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{copy("reviewHeading", "Review your answers")}</h3>
                    <p className="mt-1 text-xs text-slate-400">{copy("reviewNote", "Every question includes the correct answer and an explanation.")}</p>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-bold text-amber-300">
                    {questionReviews.filter((item) => !item.isCorrect).length} {copy("toRevisit", "to revisit")}
                  </span>
                </div>
                <div className="space-y-4">
                  {questionReviews.map((item, i) => (
                    <div key={`${i}-${item.question}`} className="rounded-xl bg-slate-800 p-4">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <p className="font-semibold">{i + 1}. {item.question}</p>
                        <span className={`shrink-0 text-xs font-bold ${item.isCorrect ? "text-green-300" : "text-amber-300"}`}>
                          {item.isCorrect ? copy("correct", "CORRECT") : item.skipped ? copy("skipped", "SKIPPED") : item.timedOut ? copy("timedOut", "TIME UP") : copy("incorrect", "INCORRECT")}
                        </span>
                      </div>
                      {(item.topic || item.subtopic) && (
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-300">{item.topic}{item.subtopic ? ` · ${item.subtopic.replaceAll("-", " ")}` : ""}</p>
                      )}
                      <p className="mt-2 text-sm text-slate-300">{copy("yourAnswer", "Your answer:")} {item.chosenAnswer}</p>
                      {!item.isCorrect && (
                        <p className="mt-1 text-sm font-semibold text-green-300">{copy("correctAnswer", "Correct answer:")} {item.correctAnswer}</p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.explanation}</p>
                      {item.learningObjective && <p className="mt-2 text-xs text-slate-400">{copy("skillFocus", "Skill focus:")} {item.learningObjective}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <h3 className="mb-4 text-xl font-bold">{copy("leaderboard", "Final leaderboard")}</h3>
              <div className="space-y-2">
                {leaderboard.map((player, i) => (
                  <div
                    key={player.name}
                    className={`flex items-center justify-between rounded-xl p-3 ${
                      player.name === "YOU" ? "border border-cyan-400 bg-cyan-400/15" : "bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 font-bold text-slate-400">{i + 1}.</span>
                      <span className={`font-semibold ${player.name === "YOU" ? "text-cyan-300" : ""}`}>
                        {player.name === "YOU" ? copy("youLabel", "YOU") : player.name}
                      </span>
                    </div>
                    <span className="font-bold">{player.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {answers.some((answer) => !answer) && (
              <button
                onClick={startRetryRace}
                className="mt-7 w-full rounded-xl border border-amber-400/50 bg-amber-400/10 py-4 font-black text-amber-200 hover:bg-amber-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                {answers.filter((answer) => !answer).length === 1 ? copy("retrySingular", "RETRY MISSED QUESTION →") : copy("retryPlural", "RETRY MISSED QUESTIONS →")}
              </button>
            )}

            <button
              onClick={() => setStage("setup")}
              className="mt-7 w-full rounded-xl bg-cyan-400 py-4 font-black text-slate-950 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              {copy("raceAgain", "RACE AGAIN →")}
            </button>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          {copy("footerLine", "Exam Race · Interactive Education · GCSE and A-level revision")}
        </p>
      </div>
    </main>
  );
}
