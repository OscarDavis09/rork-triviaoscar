import { describe, expect, it } from "vitest";
import { AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS } from "./aqa-gcse-combined-science-synergy-8465-mocks";
import { AQA_GCSE_FULL_MOCKS } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("AQA GCSE Combined Science: Synergy 8465",()=>{
  it("includes all four papers at both Foundation and Higher tier",()=>{
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS).toHaveLength(8);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3,4,1,2,3,4]);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS.map(p=>p.tier)).toEqual([
      "Foundation","Foundation","Foundation","Foundation","Higher","Higher","Higher","Higher",
    ]);
    for(const paper of AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS){
      expect(paper.board).toBe("AQA");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Combined Science: Synergy");
      expect(paper.specificationCode).toBe("8465");
      expect(paper.maximumMarks).toBe(100);
      expect(paper.durationMinutes).toBe(105);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
      expect(paper.questions).toHaveLength(11);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
    }
  });

  it("keeps the four-paper topic architecture distinct from AQA Trilogy",()=>{
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[0].topics).toEqual([
      "4.1 Building blocks","4.2 Transport over larger distances","4.3 Interactions with the environment","4.4 Explaining change",
    ]);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[2].topics).toEqual([
      "4.5 Building blocks for understanding","4.6 Interactions over small and large distances",
      "4.7 Movement and interactions","4.8 Guiding Spaceship Earth towards a sustainable future",
    ]);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[0].topics).toEqual(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[1].topics);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[2].topics).toEqual(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[3].topics);
  });

  it("covers all 21 required practical activities in the AO3-focused papers",()=>{
    const practicals=AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS
      .filter(p=>p.paperNumber===2||p.paperNumber===4)
      .filter(p=>p.tier==="Foundation")
      .flatMap(p=>p.questionTypes.filter(t=>t.startsWith("Required practicals:")).flatMap(t=>t.replace("Required practicals: ","").split("; ")));
    expect(practicals).toHaveLength(21);
    expect(new Set(practicals).size).toBe(21);
    expect(practicals.some(p=>p.includes("RP3"))).toBe(true);
    expect(practicals.some(p=>p.includes("RP20"))).toBe(true);
    expect(practicals.some(p=>p.includes("RP21"))).toBe(true);
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[1].questionTypes.join(" ")).toContain("AO3");
    expect(AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS[3].questionTypes.join(" ")).toContain("AO3");
  });

  it("registers Synergy separately from AQA Combined Science: Trilogy and single sciences",()=>{
    expect(AQA_GCSE_FULL_MOCKS["Combined Science: Synergy"]).toHaveLength(8);
    expect(AQA_GCSE_FULL_MOCKS["Combined Science"]).toHaveLength(12);
    expect(AQA_GCSE_FULL_MOCKS.Biology).toBeDefined();
    expect(AQA_GCSE_FULL_MOCKS.Chemistry).toBeDefined();
    expect(AQA_GCSE_FULL_MOCKS.Physics).toBeDefined();
  });

  it("keeps question IDs unique and every prompt and guidance meaningful",()=>{
    const questions=AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const q of questions){
      expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
      expect(q.guidance.trim().length,q.id).toBeGreaterThan(20);
      if(q.type==="mcq"){
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });
});
