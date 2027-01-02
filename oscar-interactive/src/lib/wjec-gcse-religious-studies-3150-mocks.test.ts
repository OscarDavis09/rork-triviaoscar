import { describe, expect, it } from "vitest";
import { WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS, WJEC_GCSE_RELIGIOUS_STUDIES_3150_UNIT_RULES } from "./wjec-gcse-religious-studies-3150-mocks";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("WJEC GCSE Religious Studies 3150 written unit mocks",()=>{
  const [unit1,unit3]=WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS;
  it("registers only the two written-exam units with the published tariffs",()=>{
    expect(WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS).toHaveLength(2);
    for(const paper of WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS){
      expect(paper.board).toBe("WJEC");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Religious Studies");
      expect(paper.durationMinutes).toBe(75);
      expect(paper.maximumMarks).toBe(60);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
    }
    expect(unit1.specificationCode).toBe("WJEC-GCSE-RS-2025-UNIT-1");
    expect(unit3.specificationCode).toBe("WJEC-GCSE-RS-2025-UNIT-3");
    expect(unit1.paperNumber).toBe(1);
    expect(unit3.paperNumber).toBe(3);
  });
  it("provides all six permitted consistent religion routes for both written units",()=>{
    for(const paper of WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS){
      const group=paper.optionalQuestionGroups?.[0];
      expect(group?.questionSets).toHaveLength(6);
      for(const ids of group?.questionSets??[]){
        expect(ids).toHaveLength(10);
        const selected=selectMockBlueprintQuestions(paper,{[group!.id]:ids});
        expect(selected?.length).toBe(10);
        expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
      }
    }
    expect(WJEC_GCSE_RELIGIOUS_STUDIES_3150_UNIT_RULES.permittedReligionPairs).toHaveLength(6);
    expect(WJEC_GCSE_RELIGIOUS_STUDIES_3150_UNIT_RULES.rule).toContain("consistently across Units 1–4");
  });
  it("covers the correct Unit 1 and Unit 3 content areas and question mix",()=>{
    expect(unit1.topics).toContain("Nature of belief");
    expect(unit1.topics).toContain("Non-religious perspectives");
    expect(unit1.topics).toContain("Life and death");
    expect(unit3.topics).toContain("Stewardship of the earth");
    expect(unit3.topics).toContain("Animal rights");
    expect(unit3.topics).toContain("Freedom of religious expression");
    expect(unit3.topics).toContain("Use of personal wealth");
    expect(unit3.topics).toContain("Medical ethics");
    for(const paper of WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS){
      expect(paper.questions.filter(q=>q.type==="mcq").length).toBeGreaterThan(0);
      expect(paper.questions.some(q=>q.type==="long" && q.marks>=10)).toBe(true);
      expect(paper.questions.every(q=>q.prompt.trim().length>20 && q.guidance.trim().length>30)).toBe(true);
    }
  });
  it("does not misrepresent Units 2 and 4 as written mock examinations",()=>{
    expect(WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS.map(p=>p.paperNumber)).toEqual([1,3]);
    expect(unit1.questionTypes.join(" ")).toContain("Unit 2 and Unit 4 are non-examination assessments");
    expect(WJEC_GCSE_RELIGIOUS_STUDIES_3150_UNIT_RULES.rule).toContain("non-examination assessments");
  });
  it("keeps route IDs unique and registers WJEC Religious Studies",()=>{
    for(const paper of WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS){
      const ids=paper.questions.map(q=>q.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(GCSE_FULL_MOCKS_BY_BOARD.WJEC?.["Religious Studies"]).toEqual(WJEC_GCSE_RELIGIOUS_STUDIES_3150_MOCKS);
  });
});
