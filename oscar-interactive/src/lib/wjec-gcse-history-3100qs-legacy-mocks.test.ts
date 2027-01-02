import { describe, expect, it } from "vitest";
import { WJEC_GCSE_HISTORY_3100QS_UNIT_1_MOCKS, WJEC_GCSE_HISTORY_3100QS_UNIT_2_MOCKS, WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS, WJEC_GCSE_HISTORY_3100QS_MOCKS, WJEC_GCSE_HISTORY_3100QS_RULES } from "./wjec-gcse-history-3100qs-legacy-mocks";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("WJEC GCSE History legacy 3100QS mocks",()=>{
  it("registers every option for the three written units",()=>{
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_1_MOCKS).toHaveLength(4);
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_2_MOCKS).toHaveLength(4);
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS).toHaveLength(4);
    expect(WJEC_GCSE_HISTORY_3100QS_MOCKS).toHaveLength(12);
    for(const paper of WJEC_GCSE_HISTORY_3100QS_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("History");
      expect(paper.specificationCode).toContain("3100");
      expect(paper.tier).toBe("Not applicable");
      expect(paper.questions.every(q=>q.prompt.trim().length>25 && q.guidance.trim().length>25)).toBe(true);
    }
  });
  it("provides substantial, clearly constructed source material for every Unit 1 option",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3100QS_UNIT_1_MOCKS){
      expect(paper.sourceMaterial).toHaveLength(4);
      for(const source of paper.sourceMaterial??[]){
        expect(source.text).toContain("Constructed");
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(65);
        expect(source.text).toContain("Original");
      }
    }
  });
  it("provides substantial constructed source material for every Unit 2 and Unit 3 option",()=>{
    for(const paper of [...WJEC_GCSE_HISTORY_3100QS_UNIT_2_MOCKS,...WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS]){
      expect(paper.sourceMaterial).toBeDefined();
      for(const source of (paper.sourceMaterial??[]).slice(0,4)){
        expect(source.text).toContain("Constructed");
        expect(source.text.split(/\\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(65);
        expect(source.text).toContain("Original");
      }
    }
  });
  it("matches the Unit 1 and Unit 2 50-mark papers plus 3 SPaG marks",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3100QS_UNIT_1_MOCKS){
      expect(paper.paperNumber).toBe(1);
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(53);
      expect(paper.questions.map(q=>q.marks)).toEqual([4,6,12,12,19]);
      expect(paper.questions[4].spagMarks).toBe(3);
      expect(paper.questions[4].marks - paper.questions[4].spagMarks!).toBe(16);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(53);
      expect(paper.questions[0].prompt).toContain("Sources A and B");
      expect(paper.questions[1].prompt).toContain("Source C");
      expect(paper.questions[4].prompt).toContain("16 marks");
      expect(paper.questions[4].prompt).toContain("interpretation");
    }
    for(const paper of WJEC_GCSE_HISTORY_3100QS_UNIT_2_MOCKS){
      expect(paper.paperNumber).toBe(2);
      expect(paper.durationMinutes).toBe(60);
      expect(paper.maximumMarks).toBe(53);
      expect(paper.questions.map(q=>q.marks)).toEqual([6,8,8,12,19]);
      expect(paper.questions[4].spagMarks).toBe(3);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(53);
      expect(paper.questions[0].prompt).toContain("Source A");
      expect(paper.questions[2].prompt).toContain("purpose of Source B");
      expect(paper.questions[3].prompt).toContain("Sources C and D");
      expect(paper.questions[4].prompt).toContain("interpretation");
    }
  });
  it("matches the Unit 3 thematic tariff and includes the nominated Welsh historic site",()=>{
    for(const paper of WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS){
      expect(paper.paperNumber).toBe(3);
      expect(paper.durationMinutes).toBe(75);
      expect(paper.maximumMarks).toBe(64);
      expect(paper.questions.map(q=>q.marks)).toEqual([4,4,6,6,12,12,20]);
      expect(paper.questions[6].spagMarks).toBe(4);
      expect(paper.questions[6].marks - paper.questions[6].spagMarks!).toBe(16);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(64);
      expect(paper.sourceMaterial?.some(s=>s.title.includes("Historic site"))).toBe(true);
      expect(paper.questions[0].prompt).toContain("Complete the four statements");
      expect(paper.questions[0].guidance).toContain("Suggested answers");
      expect(paper.questions[6].prompt).toContain("Welsh perspective");
      expect(paper.questions[6].prompt).toContain("nominated historic site");
    }
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_1_MOCKS.map(p=>p.specificationCode)).toEqual(["3100QS / 3100UA0-1","3100QS / 3100UB0-1","3100QS / 3100UC0-1","3100QS / 3100UD0-1"]);
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_2_MOCKS.map(p=>p.specificationCode)).toEqual(["3100QS / 3100UE0-1","3100QS / 3100UF0-1","3100QS / 3100UG0-1","3100QS / 3100UH0-1"]);
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS.map(p=>p.specificationCode)).toEqual(["3100QS / 3100UJ0-1","3100QS / 3100UK0-1","3100QS / 3100UL0-1","3100QS / 3100UM0-1"]);
    expect(WJEC_GCSE_HISTORY_3100QS_UNIT_3_MOCKS.map(p=>p.sourceMaterial?.[3].title)).toEqual([
      "Historic site · 'China', the industrial district of Merthyr Tydfil",
      "Historic site · urban Cardiff in the nineteenth century",
      "Historic site · Harlech Castle, c.1282–1647",
      "Historic site · the Welsh settlements in Patagonia"
    ]);
  });
  it("keeps Unit 4 NEA out of timed papers and registers both WJEC specifications together",()=>{
    expect(WJEC_GCSE_HISTORY_3100QS_RULES.lastFullAssessment).toBe("Summer 2027");
    expect(WJEC_GCSE_HISTORY_3100QS_RULES.unit4.assessment).toContain("NEA");
    expect(WJEC_GCSE_HISTORY_3100QS_MOCKS.every(p=>p.paperNumber!==4)).toBe(true);
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC.History.some(p=>p.specificationCode.startsWith("3100QS"))).toBe(true);
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC.History.some(p=>p.specificationCode.startsWith("3130QS"))).toBe(true);
  });
});
