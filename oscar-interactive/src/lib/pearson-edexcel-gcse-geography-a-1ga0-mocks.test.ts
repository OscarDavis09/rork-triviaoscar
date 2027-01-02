import { describe, expect, it } from "vitest";
import { PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS } from "./pearson-edexcel-gcse-geography-a-1ga0-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel GCSE Geography A 1GA0 full mocks", () => {
  it("contains three full papers with current post-2026 durations and mark totals", () => {
    expect(PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS).toHaveLength(3);
    const expected=[{marks:94,minutes:105},{marks:94,minutes:90},{marks:64,minutes:90}];
    for(const [index,paper] of PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS.entries()){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Geography");
      expect(paper.specificationCode).toBe(["1GA0/01","1GA0/02","1GA0/03"][index]);
      expect(paper.paperNumber).toBe(index+1);
      expect(paper.maximumMarks).toBe(expected[index].marks);
      expect(paper.durationMinutes).toBe(expected[index].minutes);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(expected[index].marks);
    }
  });

  it("matches Paper 1's 30 + 30 + 34 mark structure and two-of-three landscape choice", () => {
    const paper=PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS[0];
    const group=paper.optionalQuestionGroups?.[0];
    expect(paper.questions.find(q=>q.id==="pe-ggeo-a-p1-q1")?.marks).toBe(6);
    expect(group?.requiredCount).toBe(2);
    expect(group?.questionIds).toHaveLength(3);
    expect(paper.questions.find(q=>q.id==="pe-ggeo-a-p1-q5")?.marks).toBe(7);
    expect(paper.questions.find(q=>q.id==="pe-ggeo-a-p1-q6")?.marks).toBe(23);
    expect(paper.questions.find(q=>q.id==="pe-ggeo-a-p1-q7")?.marks).toBe(34);
    expect(paper.questions.find(q=>q.id==="pe-ggeo-a-p1-q7")?.spagMarks).toBe(4);
    const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:(group?.questionIds??[]).slice(0,2)});
    expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(94);
    expect(selectMockBlueprintQuestions(paper,{[group?.id??""]:[group?.questionIds?.[0]??""]})).toBeNull();
  });

  it("matches Paper 2's 30 + 30 + 34 mark structure and one-of-two resource choice", () => {
    const paper=PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS[1];
    expect(paper.questions.slice(0,3).reduce((s,q)=>s+q.marks,0)).toBe(30);
    expect(paper.questions.slice(3,5).reduce((s,q)=>s+q.marks,0)).toBe(30);
    const group=paper.optionalQuestionGroups?.[0];
    expect(group?.questionIds).toHaveLength(2);
    for(const id of group?.questionIds??[]){
      const selected=selectMockBlueprintQuestions(paper,{[group?.id??""]:[id]});
      expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(94);
    }
  });

  it("matches Paper 3's 20 + 20 + 24 structure and complete fieldwork options", () => {
    const paper=PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS[2];
    expect(paper.questions.filter(q=>q.id.endsWith("q5")||q.id.endsWith("q6")||q.id.endsWith("q7")).map(q=>q.marks)).toEqual([4,8,12]);
    expect(paper.optionalQuestionGroups).toHaveLength(2);
    const selections:Record<string,string[]>={};
    for(const group of paper.optionalQuestionGroups??[]){
      expect(group.questionSets).toHaveLength(2);
      for(const set of group.questionSets??[]) expect(set.reduce((s,id)=>s+(paper.questions.find(q=>q.id===id)?.marks??0),0)).toBe(20);
      selections[group.id]=group.questionSets?.[0]??[];
    }
    const selected=selectMockBlueprintQuestions(paper,selections);
    expect(selected?.reduce((s,q)=>s+q.marks,0)).toBe(64);
  });

  it("pins exact answers for the embedded numerical resources", () => {
    const all=PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS.flatMap(paper=>paper.questions);
    const guidance=(id:string)=>all.find(question=>question.id===id)?.guidance ?? "";
    expect(guidance("pe-ggeo-a-p1-q5")).toContain("6 cm");
    expect(guidance("pe-ggeo-a-p1-q7")).toContain("7.5%");
    expect(guidance("pe-ggeo-a-p2-q4")).toContain("20%");
    expect(guidance("pe-ggeo-a-p2-q6")).toContain("45%");
    expect(guidance("pe-ggeo-a-p2-q7")).toContain("72%");
    expect(guidance("pe-ggeo-a-p3-r2")).toContain("0.53 m/s");
    expect(guidance("pe-ggeo-a-p3-c2")).toContain("IQR = 4 mm");
    expect(guidance("pe-ggeo-a-p3-u2")).toContain("greatest range: 8 − 4 = 4");
    expect(guidance("pe-ggeo-a-p3-rural2")).toContain("80%");
  });

  it("provides unique question IDs, complete guidance and usable resource data", () => {
    const papers=PEARSON_EDX_GCSE_GEOGRAPHY_A_MOCKS;
    const questions=papers.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const paper of papers){
      expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
      for(const source of paper.sourceMaterial??[]) expect(source.text.trim().length).toBeGreaterThan(50);
      for(const question of paper.questions){
        expect(question.prompt.trim().length,question.id).toBeGreaterThan(0);
        expect(question.guidance.trim().length,question.id).toBeGreaterThan(0);
      }
    }
  });
});
