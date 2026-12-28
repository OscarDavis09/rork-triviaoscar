import { describe, expect, it } from "vitest";
import {
  PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS,
  PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTION_COUNT,
} from "./pearson-gcse-english-language-1en2";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("Pearson Edexcel GCSE English Language 2.0 1EN2 question bank", () => {
  it("contains 400 unique questions across 40 skill families", () => {
    expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTION_COUNT).toBe(400);
    const occurrences = new Map<string, string[]>();
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS) {
      occurrences.set(question.question, [...(occurrences.get(question.question) ?? []), question.id]);
    }
    expect([...occurrences.entries()].filter(([, ids]) => ids.length > 1)).toEqual([]);
    expect(new Set(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS.map((q) => q.id)).size).toBe(400);
    expect(new Set(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS.map((q) => q.subtopic)).size).toBe(40);
  });

  it("tags every question to Pearson Edexcel English Language 2.0 1EN2", () => {
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS) {
      expect(question).toMatchObject({
        qualification: "GCSE",
        subject: "English Language",
        examBoard: "Pearson Edexcel",
        specificationCode: "1EN2",
        tier: "Not applicable",
        questionType: "multiple-choice",
      });
      expect(question.specificationReference).toContain("Pearson 1EN2");
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.originalityChecked).toBe(true);
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
    }
  });

  it("covers both written papers and the spoken-language endorsement", () => {
    const counts = new Map<string, number>();
    for (const question of PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    expect(counts.get("Paper 1: non-fiction reading")).toBe(120);
    expect(counts.get("Paper 1: transactional writing")).toBe(80);
    expect(counts.get("Paper 2: contemporary reading")).toBe(120);
    expect(counts.get("Paper 2: imaginative writing")).toBe(70);
    expect(counts.get("Spoken language endorsement")).toBe(10);
  });

  it("rotates correct-answer positions evenly", () => {
    for (const index of [0, 1, 2, 3]) {
      expect(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS.filter((q) => q.correctAnswerIndex === index)).toHaveLength(100);
    }
  });

  it("passes the common board-specific bank integrity gate", () => {
    expect(getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS, {
      qualification: "GCSE",
      subject: "English Language",
      examBoard: "Pearson Edexcel",
    }).ready).toBe(true);
  });

  it("checks one worked example from every skill family", () => {
    const expectedAnswers = [
      "16:45",
      "The person may have had a reason for missing the final discussion.",
      "To persuade readers to take action.",
      "People planning to visit or use the place.",
      "The level of activity changes throughout the day.",
      "Source A supports more investment while Source B defends current spending.",
      "How the contrasting descriptions communicate different attitudes.",
      "It presents the delays as a heavy problem that people must carry.",
      "The page is promotional and may present a one-sided view.",
      "The dated official notice.",
      "It moves from personal experience to wider evidence and then to action.",
      "The evidence is too limited to support such a broad claim.",
      "A small change in our daily choices could make a real difference to the whole community.",
      "A personal, engaging voice with practical details and a clear point of view.",
      "Dear Customer Services Team, I am writing to raise a concern about the current provision.",
      "I would be grateful if the council could review these concerns.",
      "Clear headings, factual findings and practical recommendations.",
      "Although the facilities are limited, the helpful staff make the visit worthwhile.",
      "Direct address, clear signposting and a memorable call to action.",
      "Clear headings, numbered instructions and practical contact details.",
      "The character is uneasy or uncertain about what is happening.",
      "Uncertainty and isolation.",
      "The weather moves mysteriously and obscures the surroundings.",
      "The corridor seems enclosed and unnervingly silent.",
      "Personification.",
      "First person.",
      "They isolate each action and create tension.",
      "The reader is directed towards a detail that may become important.",
      "The place creates enjoyment for visitors but can also affect local residents.",
      "How the writers use different methods to communicate contrasting perspectives.",
      "To draw attention to the experience and encourage improvement.",
      "It leaves an unresolved mystery and prompts the reader to question events.",
      "The lights went out just as the last train disappeared.",
      "Cold drops tapped the metal roof while the air smelled of wet stone.",
      "Vary sentence lengths and use a short sentence at the moment of impact.",
      "A cyclical structure.",
      "I never said I had seen the photograph.",
      "There was one thing Mina feared: the sound of footsteps behind them.",
      "Use first-person narration and reveal the character’s immediate thoughts.",
      "Organise ideas clearly, speak audibly and respond thoughtfully to questions.",
    ];
    for (const [index, expected] of expectedAnswers.entries()) {
      const question = PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS[index];
      expect(question.answers[question.correctAnswerIndex]).toBe(expected);
    }
  });
});
