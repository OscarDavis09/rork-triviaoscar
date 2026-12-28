import { describe, expect, it } from "vitest";
import {
  OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS,
  OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTION_COUNT,
} from "./ocr-gcse-english-language-j351";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("OCR GCSE English Language J351 question bank", () => {
  it("contains 400 unique questions across 40 skill families", () => {
    expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTION_COUNT).toBe(400);
    const occurrences = new Map<string, string[]>();
    for (const question of OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS) {
      occurrences.set(question.question, [...(occurrences.get(question.question) ?? []), question.id]);
    }
    expect([...occurrences.entries()].filter(([, ids]) => ids.length > 1)).toEqual([]);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.map((q) => q.subtopic)).size).toBe(40);
  });

  it("tags every question to OCR GCSE English Language J351", () => {
    for (const question of OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "English Language",
        examBoard: "OCR",
        specificationCode: "J351",
        tier: "Not applicable",
        questionType: "multiple-choice",
      });
      expect(question.specificationReference).toContain("OCR J351");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
    }
  });

  it("covers the two OCR written components and spoken-language endorsement", () => {
    const counts = new Map<string, number>();
    for (const question of OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    expect(counts.get("Component 01: non-fiction reading")).toBe(160);
    expect(counts.get("Component 02: literary prose reading")).toBe(140);
    expect(counts.get("Writing: non-fiction")).toBe(30);
    expect(counts.get("Writing: creative")).toBe(40);
    expect(counts.get("Writing: accuracy")).toBe(20);
    expect(counts.get("Spoken language")).toBe(10);
  });

  it("rotates correct-answer positions evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("passes the common board-specific bank integrity gate", () => {
    expect(getVerifiedBankStatus(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS, {
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "OCR",
    }).ready).toBe(true);
  });

  it("checks one worked example from every skill family", () => {
    const expectedAnswers = [
      "17:30",
      "The person may have needed time to build confidence or decide what to say.",
      "Use of the place changes at different times of day.",
      "The place benefits from visitors but can also create pressure for the surrounding area.",
      "The leaflet supports the crossing while the letter opposes it.",
      "How the writers use contrasting descriptions to communicate different attitudes.",
      "To persuade readers to support a campaign for change.",
      "People who need practical information about visiting the place.",
      "The article is promotional and presents a one-sided view.",
      "The dated official notice.",
      "To give a numerical indication of opinion among those surveyed.",
      "It presents the delays as a barrier that disrupts everyday routines.",
      "To acknowledge an alternative view before defending the proposal.",
      "It moves from an individual example to wider evidence and then to action.",
      "The evidence is too limited to support such a broad claim.",
      "It makes information easier to locate and follow.",
      "The character is uneasy or uncertain about what is happening.",
      "Uncertainty and isolation.",
      "The weather seems to move mysteriously and obscure the surroundings.",
      "The corridor seems enclosed and unnervingly silent.",
      "Personification.",
      "Fire and destruction.",
      "The movement is cautious, quiet or secretive.",
      "Taste and touch.",
      "A promise has been kept, and the return matters to the speakers.",
      "First person.",
      "They isolate each action and create tension.",
      "The reader is directed towards a detail that may become important.",
      "A possible danger or sign that someone has entered before them.",
      "It leaves an unresolved mystery and prompts the reader to question what is happening.",
      "This article explains the current situation, the evidence and the options available to residents.",
      "If we act together now, the whole community can benefit.",
      "I would welcome the opportunity to discuss these concerns further.",
      "The lights went out just as the last train disappeared.",
      "Cold drops tapped the metal roof while the air smelled of wet stone.",
      "A cyclical structure.",
      "Vary sentence lengths, using a short sentence at the moment of impact.",
      "There was one clear problem: the information had not reached residents.",
      "Although the rain continued, the event went ahead.",
      "Organise points clearly, speak audibly and respond thoughtfully to questions.",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      const question = OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS[index];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });
});
