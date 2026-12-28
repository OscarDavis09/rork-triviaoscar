import { describe, expect, it } from "vitest";
import {
  AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS,
  AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTION_COUNT,
} from "./aqa-gcse-english-language-8700";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA GCSE English Language 8700 question bank", () => {
  it("contains 400 unique questions across 40 skill families", () => {
    expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTION_COUNT).toBe(400);
    const occurrences = new Map<string, string[]>();
    for (const question of AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS) {
      occurrences.set(question.question, [...(occurrences.get(question.question) ?? []), question.id]);
    }
    const duplicates = [...occurrences.entries()].filter(([, ids]) => ids.length > 1);
    expect(duplicates).toEqual([]);
    expect(new Set(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS.map((q) => q.subtopic)).size).toBe(40);
  });

  it("tags every question to AQA GCSE English Language 8700", () => {
    for (const question of AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "English Language",
        examBoard: "AQA",
        specificationCode: "8700",
        tier: "Not applicable",
        questionType: "multiple-choice",
      });
      expect(question.specificationReference).toContain("AQA 8700");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
    }
  });

  it("covers all six exam-skill areas and the spoken-language endorsement", () => {
    const counts = new Map<string, number>();
    for (const question of AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    expect(counts.get("Reading: critical comprehension")).toBe(40);
    expect(counts.get("Reading: language and methods")).toBe(80);
    expect(counts.get("Reading: structure and organisation")).toBe(70);
    expect(counts.get("Reading: viewpoints and perspectives")).toBe(60);
    expect(counts.get("Writing: rhetorical methods")).toBe(60);
    expect(counts.get("Writing: form and accuracy")).toBe(80);
    expect(counts.get("Spoken language")).toBe(10);
  });

  it("rotates correct-answer positions evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("passes the common board-specific bank integrity gate", () => {
    expect(getVerifiedBankStatus(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS, {
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "AQA",
    }).ready).toBe(true);
  });

  it("checks one worked example from every skill family", () => {
    const expectedAnswers = [
      "The character is waiting anxiously for someone.", "8:15", "Uncertain or reluctant.",
      "The place becomes busy and then quiet again.", "The weather gradually covers and obscures the scene.",
      "The place is associated with disappointment and delay.", "Personification.", "Cold and winter.",
      "A sudden and forceful action.", "A harsh or hopeless atmosphere.", "Taste and touch.",
      "To challenge listeners and make them reconsider.", "A quiet setting and a solitary character.",
      "It moves from a broad scene to a potentially significant object.", "They create pauses and build tension.",
      "It links the ending to the opening and suggests change or loss.",
      "To leave uncertainty and create a new question or threat.",
      "The difference between a lively outside and a quiet interior.",
      "A possible danger involving the stairs.",
      "Source A welcomes the change; Source B criticises its impact.",
      "How contrasting word choices reveal different attitudes.",
      "The language is promotional and may be one-sided.", "The dated timetable.",
      "To persuade readers that the service needs improvement.",
      "Weekend visitors increase activity but also create pressure for residents.",
      "A rule of three.", "It speaks to readers personally and makes them feel involved.",
      "To create an emotional response and encourage action.",
      "Acknowledging an opposing argument before responding to it.",
      "How long should our streets be left looking like this?",
      "I would be grateful if the council could review this matter.",
      "Direct address and signposting such as first and finally.",
      "A headline followed by an engaging opening and developed paragraphs.",
      "Dear Ms Patel,", "There was one reason for leaving: the bridge had become unsafe.",
      "The station was closed; the warning signs had been ignored.",
      "The residents’ station was recently renovated.",
      "The rain stopped, and the streets began to dry.",
      "A shift in focus or speaker.",
      "I disagree with that point because the evidence suggests a different conclusion.",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      const question = AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS[index];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });
});
