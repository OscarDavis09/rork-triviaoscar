import { describe, expect, it } from "vitest";
import { OCR_GCSE_GEOGRAPHY_A_MOCKS } from "./ocr-gcse-geography-a-j383-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("OCR GCSE Geography A J383 full mocks", () => {
  it("contains all three compulsory components with published marks and timings", () => {
    expect(OCR_GCSE_GEOGRAPHY_A_MOCKS).toHaveLength(3);
    const expected=[{marks:60,minutes:60},{marks:60,minutes:60},{marks:80,minutes:90}];
    for(const [index,paper] of OCR_GCSE_GEOGRAPHY_A_MOCKS.entries()){
      expect(paper.board).toBe("OCR");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe("J383");
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
      expect(paper.optionalQuestionGroups??[]).toHaveLength(0);
    }
  });

  it("covers all six compulsory content themes across Components 01 and 02", () => {
    expect(OCR_GCSE_GEOGRAPHY_A_MOCKS[0].topics).toEqual(["Landscapes of the UK","People of the UK","UK environmental challenges"]);
    expect(OCR_GCSE_GEOGRAPHY_A_MOCKS[1].topics).toEqual(["Ecosystems of the planet","People of the planet","Environmental threats to our planet"]);
    for(const paper of OCR_GCSE_GEOGRAPHY_A_MOCKS.slice(0,2)){
      expect(paper.questions.map(q=>q.marks)).toEqual([2,6,12,2,6,12,2,6,12]);
      expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
      expect(paper.questions.filter(q=>q.spagMarks===3)).toHaveLength(3);
    }
  });

  it("matches the 80-mark Geographical Skills paper and embeds fieldwork contexts", () => {
    const paper=OCR_GCSE_GEOGRAPHY_A_MOCKS[2];
    expect(paper.questions.map(q=>q.marks)).toEqual([8,8,10,10,12,12,10,10]);
    expect(paper.questions.reduce((s,q)=>s+q.marks,0)).toBe(80);
    expect(paper.questions.filter(q=>q.topic==="Fieldwork assessment")).toHaveLength(4);
    expect(paper.questions.slice(0,4).every(q=>q.title.startsWith("Section A"))).toBe(true);
    expect(paper.questions.slice(4).every(q=>q.title.startsWith("Section B"))).toBe(true);
    expect(paper.questions.find(q=>q.id==="ocr-ggeo-a-p3-q8")?.spagMarks).toBe(3);
    expect(paper.questions.reduce((sum,q)=>sum+(q.spagMarks??0),0)).toBe(3);
  });

  it("pins the exact map, statistics and data-processing answers", () => {
    const all=OCR_GCSE_GEOGRAPHY_A_MOCKS.flatMap(p=>p.questions);
    const guidance=(id:string)=>all.find(q=>q.id===id)?.guidance??"";
    expect(guidance("ocr-ggeo-a-p1-q1c")).toContain("1.8 m/year");
    expect(guidance("ocr-ggeo-a-p2-q1c")).toContain("30%");
    expect(guidance("ocr-ggeo-a-p2-q2c")).toContain("11-year gap");
    expect(guidance("ocr-ggeo-a-p3-q1")).toContain("1.6 km");
    expect(guidance("ocr-ggeo-a-p3-q1")).toContain("4271");
    expect(guidance("ocr-ggeo-a-p3-q2")).toContain("3.5 m³/s");
    expect(guidance("ocr-ggeo-a-p3-q3")).toContain("2,200 people per km²");
  });

  it("uses unique question IDs and complete resource-backed guidance", () => {
    const papers=OCR_GCSE_GEOGRAPHY_A_MOCKS;
    const ids=papers.flatMap(p=>p.questions.map(q=>q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const source of paper.sourceMaterial??[]) expect(source.text.trim().length).toBeGreaterThan(50);
      for(const q of paper.questions){
        expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
        expect(q.guidance.trim().length,q.id).toBeGreaterThan(0);
      }
    }
  });
});
