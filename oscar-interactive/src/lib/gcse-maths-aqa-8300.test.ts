import { describe, expect, it } from "vitest";
import {
  AQA_GCSE_MATHS_QUESTIONS,
  AQA_GCSE_MATHS_QUESTION_COUNT,
} from "./gcse-maths-aqa-8300";
import { getVerifiedBankStatus } from "./exam-race-question-bank";

describe("AQA GCSE Maths question bank", () => {
  it("contains exactly 400 uniquely identified and uniquely worded questions", () => {
    expect(AQA_GCSE_MATHS_QUESTION_COUNT).toBe(400);
    expect(new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.id)).size).toBe(400);
    expect(new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.question)).size).toBe(400);
  });

  it("has four distinct answer options and a valid correct-answer index for every question", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      expect(question.answers).toHaveLength(4);
      expect(new Set(question.answers).size).toBe(4);
      expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswerIndex).toBeLessThan(4);
    }
  });

  it("rotates correct-answer positions instead of always placing the answer first", () => {
    const positions = new Set(
      AQA_GCSE_MATHS_QUESTIONS.map((question) => question.correctAnswerIndex),
    );
    expect(positions).toEqual(new Set([0, 1, 2, 3]));
    for (const position of positions) {
      expect(AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.correctAnswerIndex === position)).toHaveLength(100);
    }
  });

  it("tags every question to AQA GCSE Mathematics 8300 with revision metadata", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      expect(question.qualification).toBe("GCSE");
      expect(question.subject).toBe("Maths");
      expect(question.examBoard).toBe("AQA");
      expect(question.specificationCode).toBe("8300");
      expect(question.specificationVersion).toContain("checked 28 December 2026");
      expect(question.specificationReference).toMatch(/^AQA 8300 [NARGPS]\d+/);
      expect(["Foundation", "Standard", "Challenging"]).toContain(question.difficulty);
      expect(question.topic.length).toBeGreaterThan(0);
      expect(question.subtopic.length).toBeGreaterThan(0);
      expect(question.learningObjective.length).toBeGreaterThan(0);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("covers all six GCSE Mathematics topic areas", () => {
    const topics = new Set(AQA_GCSE_MATHS_QUESTIONS.map((question) => question.topic));
    expect(topics).toEqual(new Set([
      "Number",
      "Algebra",
      "Ratio, proportion and rates of change",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]));
  });

  it("keeps Foundation and Higher eligibility explicit", () => {
    const foundation = AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.tier === "Foundation");
    const higher = AQA_GCSE_MATHS_QUESTIONS.filter((question) => question.tier === "Higher");
    expect(foundation).toHaveLength(340);
    expect(higher).toHaveLength(60);
    expect(foundation.length + higher.length).toBe(AQA_GCSE_MATHS_QUESTIONS.length);
  });

  it("contains readable, non-empty options and explanations without duplicate options", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS) {
      const normalizedAnswers = question.answers.map((answer) => answer.trim().toLocaleLowerCase());
      expect(normalizedAnswers.every(Boolean)).toBe(true);
      expect(new Set(normalizedAnswers).size).toBe(4);
      expect(question.question.trim().length).toBeGreaterThan(10);
      expect(question.explanation.trim().length).toBeGreaterThan(10);
      expect(question.learningObjective.trim().length).toBeGreaterThan(0);
      expect(question.originalityChecked).toBe(true);
    }
  });


  it("keeps every standard-form answer in the required coefficient range", () => {
    const standardFormQuestions = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "standard-form",
    );
    expect(standardFormQuestions).toHaveLength(10);
    for (const question of standardFormQuestions) {
      const match = question.answers[question.correctAnswerIndex].match(/^([0-9.]+) × 10\^(-?\d+)$/);
      expect(match).not.toBeNull();
      const coefficient = Number(match?.[1]);
      expect(coefficient).toBeGreaterThanOrEqual(1);
      expect(coefficient).toBeLessThan(10);
    }
  });

  it("keeps AQA additional-Foundation and Higher-only topics in the correct tier", () => {
    for (const question of AQA_GCSE_MATHS_QUESTIONS.filter(
      (item) => ["simultaneous-equations", "dependent-events"].includes(item.subtopic),
    )) {
      expect(question.tier).toBe("Foundation");
    }
    for (const question of AQA_GCSE_MATHS_QUESTIONS.filter(
      (item) => ["powers-roots", "rounding-estimation", "decimals", "quadratics", "congruence-similarity", "histograms"].includes(item.subtopic),
    )) {
      expect(question.tier).toBe("Higher");
    }
  });


  it("calculates basic and dependent probabilities correctly in simplest form", () => {
    const probabilityQuestions = AQA_GCSE_MATHS_QUESTIONS.filter(
      (item) => ["basic-probability", "dependent-events"].includes(item.subtopic),
    );
    for (const question of probabilityQuestions) {
      const answer = question.answers[question.correctAnswerIndex];
      const answerMatch = answer.match(/^(\d+)\/(\d+)$/);
      expect(answerMatch).not.toBeNull();
      const actualNumerator = Number(answerMatch?.[1]);
      const actualDenominator = Number(answerMatch?.[2]);
      let a = actualNumerator;
      let b = actualDenominator;
      while (b !== 0) [a, b] = [b, a % b];
      expect(a).toBe(1);

      if (question.subtopic === "basic-probability") {
        const values = question.question.match(/fair (\d+)-sided spinner has (\d+) red sections?/);
        const total = Number(values?.[1]);
        const red = Number(values?.[2]);
        let numerator = red;
        let denominator = total;
        let divisorA = numerator;
        let divisorB = denominator;
        while (divisorB !== 0) [divisorA, divisorB] = [divisorB, divisorA % divisorB];
        numerator /= divisorA;
        denominator /= divisorA;
        expect(answer).toBe(`${numerator}/${denominator}`);
      } else {
        const values = question.question.match(/contains (\d+) red counters and (\d+) blue counters/);
        const red = Number(values?.[1]);
        const blue = Number(values?.[2]);
        let numerator = red * (red - 1);
        let denominator = (red + blue) * (red + blue - 1);
        let divisorA = numerator;
        let divisorB = denominator;
        while (divisorB !== 0) [divisorA, divisorB] = [divisorB, divisorA % divisorB];
        numerator /= divisorA;
        denominator /= divisorA;
        expect(answer).toBe(`${numerator}/${denominator}`);
      }
    }
  });

  it("uses accurate, readable interior-angle answers for regular polygons", () => {
    const polygonQuestions = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "polygons",
    );
    expect(polygonQuestions).toHaveLength(10);
    for (const question of polygonQuestions) {
      const sides = Number(question.question.match(/regular (\d+)-sided/)?.[1]);
      const answer = Number(question.answers[question.correctAnswerIndex].replace("°", ""));
      expect(answer).toBeCloseTo(((sides - 2) * 180) / sides, 2);
    }
  });


  it("checks each generated simultaneous-equation answer as an ordered pair", () => {
    const questions = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "simultaneous-equations",
    );
    expect(questions).toHaveLength(10);
    for (const question of questions) {
      const total = Number(question.question.match(/x \+ y = (\d+)/)?.[1]);
      const [x, y] = question.answers[question.correctAnswerIndex].split(",").map(Number);
      expect(x + y).toBe(total);
      expect(x - y).toBe(2);
    }
  });


  it("checks compound-growth, Pythagoras and similarity calculations", () => {
    const compound = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "compound-growth-decay",
    );
    expect(compound).toHaveLength(10);
    for (const question of compound) {
      const amount = Number(question.question.match(/investment of £(\d+)/)?.[1]);
      const answer = Number(question.answers[question.correctAnswerIndex]);
      expect(answer).toBe(Number((amount * 1.21).toFixed(2)));
    }

    const pythagoras = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "pythagoras",
    );
    for (const question of pythagoras) {
      const sides = [...question.question.matchAll(/(\d+) cm/g)].map((match) => Number(match[1]));
      const answer = Number(question.answers[question.correctAnswerIndex]);
      expect(sides).toHaveLength(2);
      expect(answer ** 2).toBe(sides[0] ** 2 + sides[1] ** 2);
    }

    const similarity = AQA_GCSE_MATHS_QUESTIONS.filter(
      (question) => question.subtopic === "congruence-similarity",
    );
    for (const question of similarity) {
      const factor = Number(question.question.match(/linear scale factor (\d+)/)?.[1]);
      const answer = Number(question.answers[question.correctAnswerIndex]);
      expect(answer).toBe(factor ** 2);
    }
  });


  it("only marks the AQA bank ready when all 400 questions have verified metadata", () => {
    expect(getVerifiedBankStatus(AQA_GCSE_MATHS_QUESTIONS, {
      qualification: "GCSE",
      subject: "Maths",
      examBoard: "AQA",
    })).toEqual({
      total: 400,
      unique: 400,
      uniqueQuestionText: 400,
      verified: 400,
      target: 400,
      ready: true,
    });
  });


  it("rejects incomplete or duplicate-wording banks from board-specific play", () => {
    const key = { qualification: "GCSE" as const, subject: "Maths", examBoard: "AQA" as const };
    expect(getVerifiedBankStatus(AQA_GCSE_MATHS_QUESTIONS.slice(0, 399), key).ready).toBe(false);

    const first = AQA_GCSE_MATHS_QUESTIONS[0];
    const duplicateWording = [
      ...AQA_GCSE_MATHS_QUESTIONS.slice(0, 399),
      { ...first, id: "AQA-8300-DUPLICATE" },
    ];
    const status = getVerifiedBankStatus(duplicateWording, key);
    expect(status.unique).toBe(400);
    expect(status.uniqueQuestionText).toBe(399);
    expect(status.ready).toBe(false);

    const duplicateOptions = [
      ...AQA_GCSE_MATHS_QUESTIONS.slice(0, 399),
      {
        ...first,
        id: "AQA-8300-DUPLICATE-OPTIONS",
        question: "A distinct question with duplicate answer options.",
        answers: [first.answers[0], first.answers[0], first.answers[2], first.answers[3]] as [string, string, string, string],
      },
    ];
    const invalidOptionsStatus = getVerifiedBankStatus(duplicateOptions, key);
    expect(invalidOptionsStatus.uniqueQuestionText).toBe(400);
    expect(invalidOptionsStatus.verified).toBe(399);
    expect(invalidOptionsStatus.ready).toBe(false);
  });

});
