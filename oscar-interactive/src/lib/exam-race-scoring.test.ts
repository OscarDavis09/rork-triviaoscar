import { describe, expect, it } from "vitest";
import { calculateExamRaceScore } from "./exam-race-scoring";

describe("Exam Race scoring", () => {
  it("awards 500 base points plus the full speed bonus for an instant correct answer", () => {
    expect(calculateExamRaceScore(true, 30, 0)).toEqual({
      total: 1000,
      base: 500,
      speedBonus: 500,
      streakBonus: 0,
    });
  });

  it("reduces the speed bonus as the timer runs down", () => {
    expect(calculateExamRaceScore(true, 15, 0).total).toBe(750);
    expect(calculateExamRaceScore(true, 0, 0).total).toBe(500);
  });

  it("adds a streak bonus and caps it at 250 points", () => {
    expect(calculateExamRaceScore(true, 30, 2).streakBonus).toBe(100);
    expect(calculateExamRaceScore(true, 30, 10).streakBonus).toBe(250);
    expect(calculateExamRaceScore(true, 30, 10).total).toBe(1250);
  });

  it("awards no points for incorrect answers", () => {
    expect(calculateExamRaceScore(false, 30, 5)).toEqual({
      total: 0,
      base: 0,
      speedBonus: 0,
      streakBonus: 0,
    });
  });

  it("clamps out-of-range timer values safely", () => {
    expect(calculateExamRaceScore(true, 45, 0).speedBonus).toBe(500);
    expect(calculateExamRaceScore(true, -5, 0).speedBonus).toBe(0);
  });
});
