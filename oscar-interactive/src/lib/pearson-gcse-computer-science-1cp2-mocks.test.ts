import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS } from "./pearson-gcse-computer-science-1cp2-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel GCSE Computer Science 1CP2", () => {
  it("registers two compulsory 75-mark papers with correct durations", () => {
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS.map(p=>p.specificationCode)).toEqual(["1CP2/01","1CP2/02"]);
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS.map(p=>p.durationMinutes)).toEqual([90,120]);
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS.every(p=>p.maximumMarks===75 && p.tier==="Not applicable")).toBe(true);
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===75)).toBe(true);
  });
  it("covers five compulsory Paper 1 topic areas and the six-task Paper 2 format", () => {
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS[0].questions).toHaveLength(5);
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS[1].questions).toHaveLength(6);
    expect(PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS[1].sourceMaterial?.[0].text).toContain("Python 3");
  });
  it("has correct tariffs and unique identifiers", () => {
    const all=PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS.flatMap(p=>p.questions);
    expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
    for(const paper of PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS){
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(75);
      expect(paper.questions.every(q=>q.guidance.length>45)).toBe(true);
    }
  });
});
