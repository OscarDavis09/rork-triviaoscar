import { describe, expect, it } from "vitest";
import { PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS } from "./pearson-gcse-combined-science-1sc0-mocks";
import { PEARSON_EDX_GCSE_FULL_MOCKS } from "./exam-simulator-mock-papers";
import { getMockBlueprintMaximumMarks } from "./exam-simulator-mock-selection";

describe("Pearson Edexcel GCSE Combined Science 1SC0",()=>{
  it("includes all six papers at both Foundation and Higher tier",()=>{
    expect(PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS).toHaveLength(12);
    expect(PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS.map(p=>p.paperNumber)).toEqual([1,2,3,4,5,6,1,2,3,4,5,6]);
    expect(PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS.map(p=>p.tier)).toEqual([
      "Foundation","Foundation","Foundation","Foundation","Foundation","Foundation",
      "Higher","Higher","Higher","Higher","Higher","Higher",
    ]);
    for(const paper of PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS){
      expect(paper.board).toBe("Pearson Edexcel");
      expect(paper.qualification).toBe("GCSE");
      expect(paper.subject).toBe("Combined Science");
      expect(paper.specificationCode).toBe("1SC0");
      expect(paper.maximumMarks).toBe(60);
      expect(paper.durationMinutes).toBe(70);
      expect(paper.calculatorAllowed).toBe(true);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(60);
      expect(paper.questions).toHaveLength(6);
      expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(60);
    }
  });

  it("covers the correct content split across all six papers",()=>{
    const expected=[
      ["Topic 1 – Key concepts in biology","Topic 2 – Cells and control","Topic 3 – Genetics","Topic 4 – Natural selection and genetic modification","Topic 5 – Health, disease and the development of medicines"],
      ["Topic 1 – Key concepts in chemistry","Topic 2 – States of matter and mixtures","Topic 3 – Chemical changes","Topic 4 – Extracting metals and equilibria"],
      ["Topic 1 – Key concepts of physics","Topic 2 – Motion and forces","Topic 3 – Conservation of energy","Topic 4 – Waves","Topic 5 – Light and the electromagnetic spectrum","Topic 6 – Radioactivity"],
      ["Topic 1 – Key concepts in biology","Topic 6 – Plant structures and their functions","Topic 7 – Animal coordination, control and homeostasis","Topic 8 – Exchange and transport in animals","Topic 9 – Ecosystems and material cycles"],
      ["Topic 1 – Key concepts in chemistry","Topic 6 – Groups in the periodic table","Topic 7 – Rates of reaction and energy changes","Topic 8 – Fuels and Earth science"],
      ["Topic 1 – Key concepts of physics","Topic 8 – Energy – forces doing work","Topic 9 – Forces and their effects","Topic 10 – Electricity and circuits","Topic 12 – Magnetism and the motor effect","Topic 13 – Electromagnetic induction","Topic 14 – Particle model","Topic 15 – Forces and matter"],
    ];
    for(let i=0;i<6;i++){
      expect(PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS[i].topics).toEqual(expected[i]);
      expect(PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS[i+6].topics).toEqual(expected[i]);
    }
  });

  it("records all 18 mandatory core practicals across the qualification",()=>{
    const practicals=PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS.slice(0,6).flatMap(p=>{
      const line=p.questionTypes.find(t=>t.startsWith("Core practicals:"))??"";
      return line.replace("Core practicals: ","").split("; ").filter(Boolean);
    });
    expect(practicals).toHaveLength(18);
    expect(new Set(practicals).size).toBe(18);
    expect(practicals.some(p=>p.toLowerCase().includes("osmosis"))).toBe(true);
    expect(practicals.some(p=>p.toLowerCase().includes("electrolysis"))).toBe(true);
    expect(practicals.some(p=>p.toLowerCase().includes("specific heat"))).toBe(true);
  });

  it("registers Combined Science separately from Pearson's single-science GCSE papers",()=>{
    expect(PEARSON_EDX_GCSE_FULL_MOCKS["Combined Science"]).toHaveLength(12);
    expect(PEARSON_EDX_GCSE_FULL_MOCKS.Biology).toBeDefined();
    expect(PEARSON_EDX_GCSE_FULL_MOCKS.Chemistry).toBeDefined();
    expect(PEARSON_EDX_GCSE_FULL_MOCKS.Physics).toBeDefined();
  });

  it("keeps question identifiers unique and answer keys valid",()=>{
    const questions=PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS.flatMap(p=>p.questions);
    expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);
    for(const paper of PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS){
      for(const q of paper.questions){
        expect(q.prompt.trim().length,q.id).toBeGreaterThan(0);
        expect(q.guidance.trim().length,q.id).toBeGreaterThan(20);
        if(q.type==="mcq"){
          expect(q.options).toHaveLength(4);
          expect(new Set(q.options).size).toBe(4);
          expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctAnswerIndex).toBeLessThan(4);
        }
      }
    }
  });
});
