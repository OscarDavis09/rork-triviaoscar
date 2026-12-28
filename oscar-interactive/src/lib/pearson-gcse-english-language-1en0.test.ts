import { describe, expect, it } from "vitest";
import {
  PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS,
  PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTION_COUNT,
} from "./pearson-gcse-english-language-1en0";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE English Language 1EN0 question bank", () => {
  it("contains 400 unique questions across 40 skill families", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTION_COUNT).toBe(400);
    const occurrences = new Map<string, string[]>();
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS) {
      occurrences.set(question.question, [...(occurrences.get(question.question) ?? []), question.id]);
    }
    expect([...occurrences.entries()].filter(([, ids]) => ids.length > 1)).toEqual([]);
    expect(new Set(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS.map((q) => q.subtopic)).size).toBe(40);
  });

  it("tags every question to Pearson Edexcel GCSE English Language 1EN0", () => {
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "English Language",
        examBoard: "Pearson Edexcel",
        specificationCode: "1EN0",
        tier: "Not applicable",
        questionType: "multiple-choice",
      });
      expect(question.specificationReference).toContain("Pearson 1EN0");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
    }
  });

  it("covers both papers and the separate spoken-language endorsement", () => {
    const counts = new Map<string, number>();
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    expect(counts.get("Paper 1: fiction reading")).toBe(160);
    expect(counts.get("Paper 1: imaginative writing")).toBe(80);
    expect(counts.get("Paper 2: non-fiction reading")).toBe(80);
    expect(counts.get("Paper 2: transactional writing")).toBe(70);
    expect(counts.get("Spoken language endorsement")).toBe(10);
  });

  it("rotates correct-answer positions evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("passes the common board-specific bank integrity gate", () => {
    expect(getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS, {
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "Pearson Edexcel",
    }).ready).toBe(true);
  });

  it("checks one worked example from every skill family", () => {
    const expectedAnswers = [
      "6:30",
      "The character may be hiding something or acting cautiously.",
      "Unwilling or hesitant.",
      "The place changes from quiet to busy.",
      "The fog softly covers and obscures the scene.",
      "The house feels restrictive despite its appearance.",
      "Personification.",
      "A sudden and forceful movement.",
      "The place feels empty and abandoned.",
      "First person.",
      "A setting, a character and a sense of anticipation.",
      "It directs attention to a detail that may become significant.",
      "A possible danger or an earlier intrusion.",
      "It leaves an unresolved mystery for the reader.",
      "The actions may challenge the narrator’s judgement.",
      "Unease and isolation.",
      "The door opened before anyone touched the handle.",
      "Cold rain stung the face while wet stone filled the air with a sharp smell.",
      "The windows glowed like watchful eyes above the empty street.",
      "Vary sentence lengths and use a short sentence at the moment of impact.",
      "I never said I had seen the letter.",
      "A cyclical structure.",
      "Describe small movements and details in close sequence.",
      "There was one thing Clara feared: the sound of footsteps behind them.",
      "12 September",
      "Source A supports change while Source B defends the current system.",
      "How contrasting language conveys different attitudes towards the proposal.",
      "Visitors bring activity but can also create pressure for the local area.",
      "The leaflet is promotional and may present a one-sided view.",
      "The official report with dated figures.",
      "To persuade readers to support action.",
      "It moves from an individual example to wider evidence and then to action.",
      "A small change in our daily choices could make a real difference to the whole community.",
      "I would be grateful if the council could review these concerns.",
      "Although the facilities are limited, the welcoming staff make the visit worthwhile.",
      "Direct address, clear signposting and a memorable call to action.",
      "Clear headings, numbered instructions and practical contact details.",
      "Cleaner streets, safer journeys and stronger communities are within reach.",
      "The service would benefit from clearer information for visitors.",
      "Organise ideas clearly, speak audibly and respond thoughtfully to questions.",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      const question = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS[index];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });
});
