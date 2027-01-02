import { describe, expect, it } from "vitest";
import { WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS } from "./wjec-gcse-computer-science-3460qs-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("WJEC GCSE Computer Science 3460QS", () => {
  it("registers both compulsory untiered 80-mark components", () => {
    expect(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS.map(p=>p.specificationCode)).toEqual(["3460QS/01","3460QS/02"]);
    expect(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS.every(p=>p.maximumMarks===80 && p.tier==="Not applicable")).toBe(true);
    expect(getMockBlueprintMaximumMarks(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS[0])).toBe(80);
    expect(getMockBlueprintMaximumMarks(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS[1])).toBe(80);
  });
  it("matches the 90-minute digital and 120-minute on-screen assessment formats", () => {
    expect(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS.map(p=>p.durationMinutes)).toEqual([90,120]);
    expect(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS[1].sourceMaterial?.[0].text).toContain("Python");
    expect(WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS[1].questionTypes.join(" ")).toContain("pre-released brief");
  });
  it("has correct question tariffs, unique IDs and meaningful guidance", () => {
    const all=WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS.flatMap(p=>p.questions);
    expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
    for(const paper of WJEC_GCSE_COMPUTER_SCIENCE_3460QS_MOCKS){
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
      expect(paper.questions.every(q=>q.guidance.length>45)).toBe(true);
      expect(paper.sourceMaterial?.every(s=>s.text.length>250)).toBe(true);
    }
  });
});
