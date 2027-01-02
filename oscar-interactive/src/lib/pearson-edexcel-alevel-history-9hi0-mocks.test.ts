import { describe, expect, it } from "vitest";
import { PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_1_MOCKS, PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_2_MOCKS, PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_3_MOCKS, PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS, PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES } from "./pearson-edexcel-alevel-history-9hi0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";

describe("Pearson Edexcel A-level History 9HI0 mocks",()=>{
  it("registers all eight linked Paper 1 routes, sixteen Paper 2 options and sixteen Paper 3 options",()=>{
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_1_MOCKS).toHaveLength(8);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_2_MOCKS).toHaveLength(16);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_3_MOCKS).toHaveLength(16);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS).toHaveLength(40);
    for(const paper of PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("A-level");
      expect(paper.subject).toBe("History");
      expect(paper.tier).toBe("Not applicable");
      expect(paper.specificationReferenceUrl).toContain("9781446914366");
      expect(paper.questions.every(q=>q.prompt.trim().length>40 && q.guidance.trim().length>60)).toBe(true);
    }
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_1_MOCKS.map(p=>p.specificationCode)).toEqual(["9HI0/1A","9HI0/1B","9HI0/1C","9HI0/1D","9HI0/1E","9HI0/1F","9HI0/1G","9HI0/1H"]);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_2_MOCKS.map(p=>p.specificationCode)).toEqual(["9HI0/2A","9HI0/2A","9HI0/2B","9HI0/2B","9HI0/2C","9HI0/2C","9HI0/2D","9HI0/2D","9HI0/2E","9HI0/2E","9HI0/2F","9HI0/2F","9HI0/2G","9HI0/2G","9HI0/2H","9HI0/2H"]);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_3_MOCKS.map(p=>p.specificationCode)).toEqual(["9HI0/30","9HI0/31","9HI0/32","9HI0/33","9HI0/34.1","9HI0/34.2","9HI0/35.1","9HI0/35.2","9HI0/36.1","9HI0/36.2","9HI0/37.1","9HI0/37.2","9HI0/38.1","9HI0/38.2","9HI0/39.1","9HI0/39.2"]);
    expect(ALEVEL_FULL_MOCKS_BY_BOARD["Pearson Edexcel"].History).toEqual(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS);
  });
  it("matches the Paper 1 20+20+20 structure and two-interpretation AO3 question",()=>{
    for(const paper of PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_1_MOCKS){
      expect(paper.durationMinutes).toBe(135);
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.questions.map(q=>q.marks)).toEqual([20,20,20,20,20]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,1]);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.sourceMaterial?.every(s=>s.title.includes("interpretation") && s.text.includes("original constructed practice material"))).toBe(true);
      expect(paper.questionTypes.some(t=>t.includes("Route "+paper.specificationCode.slice(-1)))).toBe(true);
      const groups=paper.optionalQuestionGroups!;
      const selected=selectMockBlueprintQuestions(paper,{[groups[0].id]:[groups[0].questionIds[0]],[groups[1].id]:[groups[1].questionIds[0]]});
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
      expect(paper.sourceMaterial?.reduce((sum,s)=>sum+s.text.split(/\s+/).length,0)).toBeGreaterThan(250);
    }
  });
  it("matches Paper 2's two-source 20-mark Section A and one 20-mark essay",()=>{
    for(const paper of PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_2_MOCKS){
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(40);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(40);
      expect(paper.questions.map(q=>q.marks)).toEqual([20,20,20]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1]);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.questions[0].prompt).toContain("Sources 1 and 2");
      expect(paper.sourceMaterial?.reduce((sum,s)=>sum+s.text.split(/\s+/).length,0)).toBeGreaterThan(220);
      const group=paper.optionalQuestionGroups![0];
      const selected=selectMockBlueprintQuestions(paper,{[group.id]:[group.questionIds[1]]});
      expect(selected?.map(q=>q.marks)).toEqual([20,20]);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(40);
      expect(paper.questionTypes.some(t=>t.includes("Route "+paper.specificationCode.slice(-1)))).toBe(true);
    }
  });
  it("matches Paper 3's single-source two-enquiry task and two optional 20-mark essays",()=>{
    for(const paper of PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_3_MOCKS){
      expect(paper.durationMinutes).toBe(135);
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.questions.map(q=>q.marks)).toEqual([20,20,20,20,20]);
      expect(paper.optionalQuestionGroups?.map(g=>g.requiredCount)).toEqual([1,1]);
      expect(paper.sourceMaterial).toHaveLength(1);
      expect(paper.questions[0].prompt).toContain("Using Source 1");
      expect(paper.questions[0].prompt).toContain("and (ii)");
      expect(paper.questions[0].guidance).toContain("single source");
      expect(paper.sourceMaterial?.[0].text.split(/\s+/).length).toBeGreaterThan(250);
      const groups=paper.optionalQuestionGroups!;
      const selected=selectMockBlueprintQuestions(paper,{[groups[0].id]:[groups[0].questionIds[0]],[groups[1].id]:[groups[1].questionIds[1]]});
      expect(selected?.map(q=>q.marks)).toEqual([20,20,20]);
      expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    }
  });
  it("enforces the eight route restrictions and the official Paper 3 entry-code suffixes",()=>{
    const expectedCounts={A:16,B:14,C:14,D:10,E:8,F:8,G:8,H:10};
    for(const [route,allowed] of Object.entries(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes)){
      expect(allowed.paper1).toBe("1"+route);
      expect(allowed.paper2).toEqual(["2"+route+".1","2"+route+".2"]);
      expect(allowed.paper3).toHaveLength(expectedCounts[route as keyof typeof expectedCounts]);
      for(const option of allowed.paper3){
        expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_PAPER_3_MOCKS.some(p=>p.specificationCode==="9HI0/"+option)).toBe(true);
        expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.entryCodeSuffixes[option]).toBeDefined();
      }
    }
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes.B.paper3).not.toContain("31");
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes.C.paper3).not.toContain("38.1");
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes.D.paper3).not.toContain("34.1");
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes.E.paper3).not.toContain("37.1");
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.routes.H.paper3).not.toContain("39.1");
  });
  it("keeps the 40-mark coursework component as a separate 20% NEA",()=>{
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.coursework.code).toBe("9HI0/04");
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.coursework.maximumMarks).toBe(40);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_RULES.coursework.weighting).toBe(20);
    expect(PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS.every(p=>p.paperNumber===1||p.paperNumber===2||p.paperNumber===3)).toBe(true);
    for(const paper of PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
