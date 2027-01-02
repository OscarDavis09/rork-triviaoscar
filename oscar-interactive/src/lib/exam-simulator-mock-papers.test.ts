import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";
import { describe, expect, it } from "vitest";
import { filterMockBlueprintsForTier } from "./exam-simulator-tier-filter";
import { AQA_GCSE_BIOLOGY_PAPER_1, AQA_GCSE_BIOLOGY_PAPER_2, AQA_GCSE_CHEMISTRY_PAPER_1, AQA_GCSE_CHEMISTRY_PAPER_2, AQA_GCSE_PHYSICS_PAPER_1, AQA_GCSE_PHYSICS_PAPER_2, AQA_GCSE_MATHEMATICS_PAPER_1, AQA_GCSE_MATHEMATICS_PAPER_2, AQA_GCSE_MATHEMATICS_PAPER_3, AQA_GCSE_ENGLISH_LANGUAGE_PAPER_1, AQA_GCSE_ENGLISH_LANGUAGE_PAPER_2, AQA_GCSE_BUSINESS_PAPER_1, AQA_GCSE_BUSINESS_PAPER_2, AQA_GCSE_ECONOMICS_PAPER_1, AQA_GCSE_ECONOMICS_PAPER_2, AQA_GCSE_SOCIOLOGY_PAPER_1, AQA_GCSE_SOCIOLOGY_PAPER_2, AQA_GCSE_PSYCHOLOGY_PAPER_1, AQA_GCSE_PSYCHOLOGY_PAPER_2, AQA_GCSE_COMPUTER_SCIENCE_PAPER_1, AQA_GCSE_COMPUTER_SCIENCE_PAPER_2, AQA_GCSE_FULL_MOCKS, PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1, PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2, PEARSON_EDX_GCSE_FULL_MOCKS, GCSE_FULL_MOCKS_BY_BOARD } from "./exam-simulator-mock-papers";

describe("AQA GCSE Biology Paper 1 original mock blueprint", () => {
  it("matches the published paper duration and maximum marks", () => {
    expect(AQA_GCSE_BIOLOGY_PAPER_1.durationMinutes).toBe(105);
    expect(AQA_GCSE_BIOLOGY_PAPER_1.maximumMarks).toBe(100);
    expect(AQA_GCSE_BIOLOGY_PAPER_1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
  });

  it("covers all four Paper 1 topic areas", () => {
    expect(AQA_GCSE_BIOLOGY_PAPER_1.topics).toEqual([
      "Cell biology", "Organisation", "Infection and response", "Bioenergetics",
    ]);
    for (const topic of AQA_GCSE_BIOLOGY_PAPER_1.topics) {
      expect(AQA_GCSE_BIOLOGY_PAPER_1.questions.some(question => question.topic === topic)).toBe(true);
    }
  });

  it("includes a varied exam-style question mix and extended responses", () => {
    const types = new Set(AQA_GCSE_BIOLOGY_PAPER_1.questions.map(question => question.type));
    expect(types).toEqual(new Set(["mcq", "short", "long", "calculation"]));
    expect(AQA_GCSE_BIOLOGY_PAPER_1.questions.some(question => question.type === "long" && question.marks >= 6)).toBe(true);
    expect(AQA_GCSE_BIOLOGY_PAPER_1.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
  });
});

describe("AQA GCSE Biology Paper 2 original mock blueprint", () => {
  it("matches the published paper duration and maximum marks", () => {
    expect(AQA_GCSE_BIOLOGY_PAPER_2.durationMinutes).toBe(105);
    expect(AQA_GCSE_BIOLOGY_PAPER_2.maximumMarks).toBe(100);
    expect(AQA_GCSE_BIOLOGY_PAPER_2.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
  });

  it("covers homeostasis, inheritance and ecology with a mixed question format", () => {
    expect(AQA_GCSE_BIOLOGY_PAPER_2.topics).toEqual([
      "Homeostasis and response", "Inheritance, variation and evolution", "Ecology",
    ]);
    const types = new Set(AQA_GCSE_BIOLOGY_PAPER_2.questions.map(question => question.type));
    expect(types).toEqual(new Set(["mcq", "short", "long", "calculation"]));
  });

  it("has unique question identifiers across both original papers", () => {
    const ids = [
      ...AQA_GCSE_BIOLOGY_PAPER_1.questions.map(question => question.id),
      ...AQA_GCSE_BIOLOGY_PAPER_2.questions.map(question => question.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("AQA GCSE Chemistry original mock blueprints", () => {
  it("provides two 105-minute, 100-mark papers", () => {
    for (const paper of [AQA_GCSE_CHEMISTRY_PAPER_1, AQA_GCSE_CHEMISTRY_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.questions).toHaveLength(21);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
    }
  });

  it("separates the published Paper 1 and Paper 2 topic groups", () => {
    expect(AQA_GCSE_CHEMISTRY_PAPER_1.topics).toHaveLength(5);
    expect(AQA_GCSE_CHEMISTRY_PAPER_2.topics).toHaveLength(5);
    expect(AQA_GCSE_CHEMISTRY_PAPER_1.topics).toContain("Quantitative chemistry");
    expect(AQA_GCSE_CHEMISTRY_PAPER_2.topics).toContain("Organic chemistry");
    expect(AQA_GCSE_CHEMISTRY_PAPER_2.topics).toContain("Using resources");
  });

  it("includes MCQ, written, calculation and extended-response items", () => {
    for (const paper of [AQA_GCSE_CHEMISTRY_PAPER_1, AQA_GCSE_CHEMISTRY_PAPER_2]) {
      const types = new Set(paper.questions.map(question => question.type));
      expect(types).toEqual(new Set(["mcq", "short", "long", "calculation"]));
      expect(paper.questions.some(question => question.type === "long" && question.marks >= 7)).toBe(true);
    }
  });
});

describe("AQA GCSE Physics original mock blueprints", () => {
  it("provides two 105-minute, 100-mark papers", () => {
    for (const paper of [AQA_GCSE_PHYSICS_PAPER_1, AQA_GCSE_PHYSICS_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.questions).toHaveLength(21);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
    }
  });

  it("separates the published Paper 1 and Paper 2 topic groups", () => {
    expect(AQA_GCSE_PHYSICS_PAPER_1.topics).toEqual(["Energy", "Electricity", "Particle model of matter", "Atomic structure"]);
    expect(AQA_GCSE_PHYSICS_PAPER_2.topics).toEqual(["Forces", "Waves", "Magnetism and electromagnetism", "Space physics"]);
  });

  it("includes calculations and extended-response questions in both papers", () => {
    for (const paper of [AQA_GCSE_PHYSICS_PAPER_1, AQA_GCSE_PHYSICS_PAPER_2]) {
      const types = new Set(paper.questions.map(question => question.type));
      expect(types).toEqual(new Set(["mcq", "short", "long", "calculation"]));
      expect(paper.questions.some(question => question.type === "long" && question.marks >= 7)).toBe(true);
    }
  });
});

describe("AQA GCSE Mathematics original mock blueprints", () => {
  it("matches the 8300 three-paper assessment format", () => {
    const papers = [AQA_GCSE_MATHEMATICS_PAPER_1, AQA_GCSE_MATHEMATICS_PAPER_2, AQA_GCSE_MATHEMATICS_PAPER_3];
    for (const paper of papers) {
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.questions).toHaveLength(24);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(80);
      expect(paper.topics).toEqual(["Number", "Algebra", "Ratio, proportion and rates of change", "Geometry and measures", "Probability", "Statistics"]);
    }
    expect(AQA_GCSE_MATHEMATICS_PAPER_1.calculatorAllowed).toBe(false);
    expect(AQA_GCSE_MATHEMATICS_PAPER_2.calculatorAllowed).toBe(true);
    expect(AQA_GCSE_MATHEMATICS_PAPER_3.calculatorAllowed).toBe(true);
  });

  it("contains structured and multi-step problems across the paper set", () => {
    for (const paper of [AQA_GCSE_MATHEMATICS_PAPER_1, AQA_GCSE_MATHEMATICS_PAPER_2, AQA_GCSE_MATHEMATICS_PAPER_3]) {
      expect(paper.questions.some(question => question.marks >= 5)).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 2)).toBe(true);
    }
  });
});

describe("AQA GCSE English Language original mock papers", () => {
 it("matches the 8700 two-paper timing and mark totals", () => {
  for (const paper of [AQA_GCSE_ENGLISH_LANGUAGE_PAPER_1, AQA_GCSE_ENGLISH_LANGUAGE_PAPER_2]) {
   expect(paper.durationMinutes).toBe(105);
   expect(paper.maximumMarks).toBe(80);
   expect(paper.questions.reduce((sum,q)=>sum+q.marks,0)).toBe(80);
   expect(paper.questions).toHaveLength(5);
   expect(paper.sourceMaterial?.length).toBeGreaterThan(0);
   expect(paper.questions.every(q=>q.guidance.trim().length>20)).toBe(true);
  }
 });
 it("includes the required reading and writing assessment components", () => {
  expect(AQA_GCSE_ENGLISH_LANGUAGE_PAPER_1.questions.map(q=>q.marks)).toEqual([4,8,8,20,40]);
  expect(AQA_GCSE_ENGLISH_LANGUAGE_PAPER_2.questions.map(q=>q.marks)).toEqual([4,8,12,16,40]);
 });
});


describe("AQA GCSE Business 8132 original mock papers", () => {
  it("matches the published two-paper duration, marks and section totals", () => {
    for (const paper of [AQA_GCSE_BUSINESS_PAPER_1, AQA_GCSE_BUSINESS_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(90);
      expect(paper.questions).toHaveLength(20);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(90);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.sourceMaterial?.every(source => source.text.trim().split(/\s+/).length > 100)).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
      for (const [section, expected] of [["Section A", 20], ["Section B", 34], ["Section C", 36]] as const) {
        expect(paper.questions.filter(question => question.title.startsWith(section)).reduce((sum, question) => sum + question.marks, 0)).toBe(expected);
      }
    }
  });
  it("covers the correct topic groups for each paper", () => {
    expect(AQA_GCSE_BUSINESS_PAPER_1.topics).toEqual(["Business in the real world","Influences on business","Business operations","Human resources"]);
    expect(AQA_GCSE_BUSINESS_PAPER_2.topics).toEqual(["Business in the real world","Influences on business","Marketing","Finance"]);
  });
  it("includes objective questions, calculations and extended evaluation", () => {
    for (const paper of [AQA_GCSE_BUSINESS_PAPER_1, AQA_GCSE_BUSINESS_PAPER_2]) {
      expect(paper.questions.some(question => question.type === "mcq" && question.correctAnswerIndex !== undefined)).toBe(true);
      expect(paper.questions.some(question => question.type === "calculation")).toBe(true);
      expect(paper.questions.some(question => question.type === "long" && question.marks === 12)).toBe(true);
    }
  });
});


describe("AQA GCSE Economics 8136 original mock papers", () => {
  it("matches the published 105-minute, 80-mark two-section structure", () => {
    for (const paper of [AQA_GCSE_ECONOMICS_PAPER_1, AQA_GCSE_ECONOMICS_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(80);
      expect(paper.questions).toHaveLength(20);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(80);
      expect(paper.questions.filter(question => question.title.startsWith("Section A")).reduce((sum, question) => sum + question.marks, 0)).toBe(48);
      expect(paper.questions.filter(question => question.title.startsWith("Section B")).reduce((sum, question) => sum + question.marks, 0)).toBe(32);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
    }
  });
  it("includes ten one-mark MCQs in Section A and five Section B questions", () => {
    for (const paper of [AQA_GCSE_ECONOMICS_PAPER_1, AQA_GCSE_ECONOMICS_PAPER_2]) {
      const sectionA = paper.questions.filter(question => question.title.startsWith("Section A"));
      const sectionB = paper.questions.filter(question => question.title.startsWith("Section B"));
      expect(sectionA.filter(question => question.type === "mcq")).toHaveLength(10);
      expect(sectionA.filter(question => question.type === "mcq").every(question => question.marks === 1)).toBe(true);
      expect(sectionB).toHaveLength(5);
      expect(sectionB[4].marks).toBe(15);
      expect(sectionB[4].type).toBe("long");
    }
  });
  it("pins the correct answer text for all 20 economics multiple-choice questions", () => {
    const expected = [
      ["Land","The next best alternative given up","A rise in the price of a substitute","A rightward shift in supply","£400","Firms face pressure to keep prices and quality competitive","Factory noise affecting nearby residents","Workers can become more skilled at a particular task","£1,800","It rises"],
      ["Output adjusted for changes in prices","A sustained rise in the general price level","A person without a job who is actively seeking and available for work","Increasing government spending","Increase the return on saving","It falls","Imports of goods exceed exports","Investment in education and training","Value Added Tax","A more progressive tax system"],
    ];
    for (const [index, paper] of [AQA_GCSE_ECONOMICS_PAPER_1, AQA_GCSE_ECONOMICS_PAPER_2].entries()) {
      const mcqs = paper.questions.filter(question => question.type === "mcq");
      expect(mcqs.map(question => question.options?.[question.correctAnswerIndex ?? -1])).toEqual(expected[index]);
      for (const question of mcqs) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });
  it("pins the numerical answers used in both economics papers", () => {
    const all = [...AQA_GCSE_ECONOMICS_PAPER_1.questions, ...AQA_GCSE_ECONOMICS_PAPER_2.questions];
    const guidance = (id: string) => all.find(question => question.id === id)?.guidance ?? "";
    expect(guidance("aqa-eco1-q11")).toContain("25%");
    expect(guidance("aqa-eco1-q16")).toContain("£576");
    expect(guidance("aqa-eco1-q17")).toContain("£198");
    expect(guidance("aqa-eco1-q18")).toContain("£138");
    expect(guidance("aqa-eco2-q11")).toContain("0.6 percentage points");
    expect(guidance("aqa-eco2-q16")).toContain("depreciated");
  });
  it("covers the separate microeconomic and macroeconomic content groups", () => {
    expect(AQA_GCSE_ECONOMICS_PAPER_1.topics).toContain("Market failure");
    expect(AQA_GCSE_ECONOMICS_PAPER_1.topics).toContain("How prices are determined");
    expect(AQA_GCSE_ECONOMICS_PAPER_2.topics).toContain("Government objectives");
    expect(AQA_GCSE_ECONOMICS_PAPER_2.topics).toContain("International trade and the global economy");
  });
});

describe("AQA GCSE Sociology 8192 original mock papers", () => {
  it("matches the two 105-minute, 100-mark papers", () => {
    for (const paper of [AQA_GCSE_SOCIOLOGY_PAPER_1, AQA_GCSE_SOCIOLOGY_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.questions).toHaveLength(18);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
    }
  });
  it("includes two MCQs at the start of each section and extended evaluation", () => {
    for (const paper of [AQA_GCSE_SOCIOLOGY_PAPER_1, AQA_GCSE_SOCIOLOGY_PAPER_2]) {
      for (const section of ["Section A", "Section B"]) {
        const questions = paper.questions.filter(question => question.title.startsWith(section));
        expect(questions.slice(0, 2).every(question => question.type === "mcq" && question.marks === 1)).toBe(true);
        expect(questions.filter(question => question.marks === 12 && question.type === "long")).toHaveLength(2);
        expect(questions.reduce((sum, question) => sum + question.marks, 0)).toBe(50);
      }
    }
  });
  it("covers both topic areas and research methods", () => {
    expect(AQA_GCSE_SOCIOLOGY_PAPER_1.topics).toContain("Families");
    expect(AQA_GCSE_SOCIOLOGY_PAPER_1.topics).toContain("Education");
    expect(AQA_GCSE_SOCIOLOGY_PAPER_2.topics).toContain("Crime and deviance");
    expect(AQA_GCSE_SOCIOLOGY_PAPER_2.topics).toContain("Social stratification");
    expect([...AQA_GCSE_SOCIOLOGY_PAPER_1.questions, ...AQA_GCSE_SOCIOLOGY_PAPER_2.questions].some(question => question.prompt.toLowerCase().includes("research"))).toBe(true);
  });
});

describe("AQA GCSE Psychology 8182 original mock papers", () => {
  it("matches the two 105-minute, 100-mark papers", () => {
    for (const paper of [AQA_GCSE_PSYCHOLOGY_PAPER_1, AQA_GCSE_PSYCHOLOGY_PAPER_2]) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(100);
      expect(paper.questions).toHaveLength(16);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(100);
      expect(paper.sourceMaterial).toHaveLength(4);
      expect(paper.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
    }
  });
  it("has four 25-mark sections, each mixing MCQ, short and extended responses", () => {
    for (const paper of [AQA_GCSE_PSYCHOLOGY_PAPER_1, AQA_GCSE_PSYCHOLOGY_PAPER_2]) {
      for (const section of ["Section A", "Section B", "Section C", "Section D"]) {
        const questions = paper.questions.filter(question => question.title.startsWith(section));
        expect(questions).toHaveLength(4);
        expect(questions.reduce((sum, question) => sum + question.marks, 0)).toBe(25);
        expect(questions[0].type).toBe("mcq");
        expect(questions[1].type).toBe("short");
        expect(questions[2].type).toBe("long");
        expect(questions[3].marks).toBe(12);
      }
    }
  });
  it("covers the distinct cognition and social context topic groups", () => {
    expect(AQA_GCSE_PSYCHOLOGY_PAPER_1.topics).toEqual(["Memory","Perception","Development","Research methods"]);
    expect(AQA_GCSE_PSYCHOLOGY_PAPER_2.topics).toEqual(["Social influence","Language, thought and communication","Brain and neuropsychology","Psychological problems"]);
  });
});


describe("AQA GCSE full mock catalogue", () => {
  it("registers every original full mock exactly once", () => {
    const papers = Object.values(AQA_GCSE_FULL_MOCKS).flat();
    expect(papers).toHaveLength(53);
    expect(new Set(papers.map(paper => paper.id)).size).toBe(papers.length);
    expect(papers.every(paper => paper.board === "AQA" && paper.qualification === "GCSE")).toBe(true);
    expect(papers.every(paper => getMockBlueprintMaximumMarks(paper) === paper.maximumMarks)).toBe(true);
  });
  it("exposes each subject's complete paper sequence", () => {
    for (const [subject, papers] of Object.entries(AQA_GCSE_FULL_MOCKS)) {
      if (subject === "Combined Science") {
        expect(papers.map(paper => paper.paperNumber)).toEqual([1,1,2,2,1,1,2,2,1,1,2,2]);
        expect(papers.map(paper => paper.tier)).toEqual(["Foundation","Higher","Foundation","Higher","Foundation","Higher","Foundation","Higher","Foundation","Higher","Foundation","Higher"]);
      } else if (subject === "Combined Science: Synergy") {
        expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2, 3, 4, 1, 2, 3, 4]);
        expect(papers.map(paper => paper.tier)).toEqual(["Foundation","Foundation","Foundation","Foundation","Higher","Higher","Higher","Higher"]);
      } else if (subject === "Religious Studies A") {
        expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2, 2]);
        expect(papers.map(paper => paper.id)).toEqual([
          "aqa-gcse-rs-8062-paper-1",
          "aqa-gcse-rs-8062-paper-2a",
          "aqa-gcse-rs-8062-paper-2b",
        ]);
      } else if (subject === "Religious Studies B") {
        expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2]);
        expect(papers.map(paper => paper.id)).toEqual([
          "aqa-gcse-rs-8063-paper-1",
          "aqa-gcse-rs-8063-paper-2",
        ]);
      } else {
        expect(papers.map(paper => paper.paperNumber)).toEqual(papers.map((_, index) => index + 1));
      }
      expect(papers.every(paper => paper.subject === subject)).toBe(true);
    }
  });
});

describe("AQA GCSE Computer Science 8525 original mock papers", () => {
  it("matches the 90-mark papers and their different durations", () => {
    expect(AQA_GCSE_COMPUTER_SCIENCE_PAPER_1.durationMinutes).toBe(120);
    expect(AQA_GCSE_COMPUTER_SCIENCE_PAPER_2.durationMinutes).toBe(105);
    for (const paper of [AQA_GCSE_COMPUTER_SCIENCE_PAPER_1, AQA_GCSE_COMPUTER_SCIENCE_PAPER_2]) {
      expect(paper.maximumMarks).toBe(90);
      expect(paper.questions).toHaveLength(paper.paperNumber === 1 ? 17 : 18);
      expect(paper.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(90);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.questions.every(question => question.guidance.trim().length > 20)).toBe(true);
    }
  });
});

describe("Pearson Edexcel GCSE English Language 1EN0 original mock papers", () => {
  it("matches the two externally examined component durations and mark totals", () => {
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.durationMinutes).toBe(105);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.maximumMarks).toBe(64);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(64);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.durationMinutes).toBe(125);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.maximumMarks).toBe(96);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(96);
  });
  it("matches the reading question tariffs and original source structure", () => {
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.questions.slice(0,4).map(question => question.marks)).toEqual([1,2,6,15]);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.questions[4].marks).toBe(40);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.questions.slice(0,8).map(question => question.marks)).toEqual([2,2,15,1,1,15,6,14]);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.questions[8].marks).toBe(40);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_1.sourceMaterial).toHaveLength(1);
    expect(PEARSON_EDX_GCSE_ENGLISH_LANGUAGE_PAPER_2.sourceMaterial).toHaveLength(2);
  });
  it("registers Pearson mocks under the correct board and keeps AQA separate", () => {
    expect(GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]["English Language"]).toHaveLength(2);
    expect(GCSE_FULL_MOCKS_BY_BOARD.AQA["English Language"]).toHaveLength(2);
    expect(GCSE_FULL_MOCKS_BY_BOARD["Pearson Edexcel"]["English Language"].every(paper => paper.board === "Pearson Edexcel")).toBe(true);
  });
});

describe("Pearson Edexcel GCSE Mathematics 1MA1 original mock papers", () => {
  const papers = PEARSON_EDX_GCSE_FULL_MOCKS.Mathematics;

  it("provides three 90-minute, 80-mark papers at each tier", () => {
    expect(papers).toHaveLength(6);
    for (const tier of ["Foundation", "Higher"] as const) {
      const tierPapers = papers.filter(paper => paper.tier === tier);
      expect(tierPapers.map(paper => paper.paperNumber)).toEqual([1, 2, 3]);
      expect(tierPapers.every(paper => paper.durationMinutes === 90 && paper.maximumMarks === 80)).toBe(true);
      expect(tierPapers.every(paper => paper.questions.length === 20)).toBe(true);
      expect(tierPapers.every(paper => getMockBlueprintMaximumMarks(paper) === 80)).toBe(true);
    }
  });

  it("keeps Paper 1 non-calculator and Papers 2 and 3 calculator-based", () => {
    for (const paper of papers) {
      expect(paper.calculatorAllowed).toBe(paper.paperNumber !== 1);
      expect(paper.specificationCode).toBe("1MA1/" + paper.paperNumber + (paper.tier === "Foundation" ? "F" : "H"));
      expect(paper.board).toBe("Pearson Edexcel");
    }
  });

  it("includes multiple-choice, written and multi-step mathematical responses", () => {
    for (const paper of papers) {
      const types = new Set(paper.questions.map(question => question.type));
      expect(types.has("mcq")).toBe(true);
      expect(types.has("short")).toBe(true);
      expect(types.has("calculation")).toBe(true);
      expect(types.has("long")).toBe(true);
    }
  });
});

describe("Pearson Edexcel GCSE Physics 1PH0 original mock papers", () => {
  const papers = PEARSON_EDX_GCSE_FULL_MOCKS.Physics;

  it("provides both 105-minute, 100-mark papers at Foundation and Higher tier", () => {
    expect(papers).toHaveLength(4);
    for (const tier of ["Foundation", "Higher"] as const) {
      const tierPapers = papers.filter(paper => paper.tier === tier);
      expect(tierPapers.map(paper => paper.paperNumber)).toEqual([1, 2]);
      for (const paper of tierPapers) {
        expect(paper.durationMinutes).toBe(105);
        expect(paper.maximumMarks).toBe(100);
        expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
        expect(paper.questions).toHaveLength(10);
        expect(paper.specificationCode).toBe("1PH0/" + paper.paperNumber + (tier === "Foundation" ? "F" : "H"));
        expect(paper.calculatorAllowed).toBe(true);
      }
    }
  });

  it("covers the correct physics topics and includes calculations and extended responses", () => {
    for (const paper of papers) {
      if (paper.paperNumber === 1) {
        expect(paper.topics).toContain("Topic 2 · Motion and forces");
        expect(paper.topics).toContain("Topic 7 · Astronomy");
      } else {
        expect(paper.topics).toContain("Topic 10 · Electricity and circuits");
        expect(paper.topics).toContain("Topic 15 · Forces and matter");
      }
      const types = new Set(paper.questions.map(question => question.type));
      expect(types.has("mcq")).toBe(true);
      expect(types.has("short")).toBe(true);
      expect(types.has("calculation")).toBe(true);
      expect(types.has("long")).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 10)).toBe(true);
    }
  });
});

describe("Pearson Edexcel GCSE Chemistry 1CH0 original mock papers", () => {
  const papers = PEARSON_EDX_GCSE_FULL_MOCKS.Chemistry;

  it("provides both 105-minute, 100-mark papers at Foundation and Higher tier", () => {
    expect(papers).toHaveLength(4);
    for (const tier of ["Foundation", "Higher"] as const) {
      const tierPapers = papers.filter(paper => paper.tier === tier);
      expect(tierPapers.map(paper => paper.paperNumber)).toEqual([1, 2]);
      for (const paper of tierPapers) {
        expect(paper.durationMinutes).toBe(105);
        expect(paper.maximumMarks).toBe(100);
        expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
        expect(paper.questions).toHaveLength(10);
        expect(paper.specificationCode).toBe("1CH0/" + paper.paperNumber + (tier === "Foundation" ? "F" : "H"));
        expect(paper.calculatorAllowed).toBe(true);
      }
    }
  });

  it("covers the correct chemistry topics and includes calculation and extended-response questions", () => {
    for (const paper of papers) {
      if (paper.paperNumber === 1) {
        expect(paper.topics).toContain("Topic 3 · Chemical changes");
        expect(paper.topics).toContain("Topic 4 · Extracting metals and equilibria");
      } else {
        expect(paper.topics).toContain("Topic 6 · Groups in the periodic table");
        expect(paper.topics).toContain("Topic 9 · Separate chemistry 2");
      }
      const types = new Set(paper.questions.map(question => question.type));
      expect(types.has("mcq")).toBe(true);
      expect(types.has("short")).toBe(true);
      expect(types.has("calculation")).toBe(true);
      expect(types.has("long")).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 10)).toBe(true);
    }
  });
});

describe("Pearson Edexcel GCSE Biology 1BI0 original mock papers", () => {
  const papers = PEARSON_EDX_GCSE_FULL_MOCKS.Biology;

  it("provides both 105-minute, 100-mark papers at Foundation and Higher tier", () => {
    expect(papers).toHaveLength(4);
    for (const tier of ["Foundation", "Higher"] as const) {
      const tierPapers = papers.filter(paper => paper.tier === tier);
      expect(tierPapers.map(paper => paper.paperNumber)).toEqual([1, 2]);
      for (const paper of tierPapers) {
        expect(paper.durationMinutes).toBe(105);
        expect(paper.maximumMarks).toBe(100);
        expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
        expect(paper.questions).toHaveLength(10);
        expect(paper.specificationCode).toBe("1BI0/" + paper.paperNumber + (tier === "Foundation" ? "F" : "H"));
        expect(paper.calculatorAllowed).toBe(true);
      }
    }
  });

  it("covers the correct topic groups and required question formats", () => {
    for (const paper of papers) {
      if (paper.paperNumber === 1) {
        expect(paper.topics).toContain("Topic 2 · Cells and control");
        expect(paper.topics).toContain("Topic 5 · Health, disease and the development of medicines");
      } else {
        expect(paper.topics).toContain("Topic 6 · Plant structures and their functions");
        expect(paper.topics).toContain("Topic 9 · Ecosystems and material cycles");
      }
      const types = new Set(paper.questions.map(question => question.type));
      expect(types.has("mcq")).toBe(true);
      expect(types.has("short")).toBe(true);
      expect(types.has("calculation")).toBe(true);
      expect(types.has("long")).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 10)).toBe(true);
    }
  });
});

describe("Pearson Edexcel GCSE Business 1BS0 original mock papers", () => {
  const papers = PEARSON_EDX_GCSE_FULL_MOCKS.Business;

  it("provides both 105-minute, 90-mark papers with the published section tariffs", () => {
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2]);
    for (const paper of papers) {
      expect(paper.durationMinutes).toBe(105);
      expect(paper.maximumMarks).toBe(90);
      expect(paper.questions).toHaveLength(20);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(90);
      const sectionMarks = [0, 0, 0];
      paper.questions.forEach((question, index) => {
        sectionMarks[index < 11 ? 0 : index < 16 ? 1 : 2] += question.marks;
      });
      expect(sectionMarks).toEqual([35, 30, 25]);
      expect(paper.sourceMaterial).toHaveLength(2);
      expect(paper.calculatorAllowed).toBe(true);
      expect(paper.specificationCode).toBe("1BS0/0" + paper.paperNumber);
    }
  });

  it("covers the correct theme and includes the required question formats", () => {
    expect(papers[0].topics).toContain("Enterprise and entrepreneurship");
    expect(papers[0].topics).toContain("Understanding external influences on business");
    expect(papers[1].topics).toContain("Making marketing decisions");
    expect(papers[1].topics).toContain("Making human resource decisions");
    for (const paper of papers) {
      const types = new Set(paper.questions.map(question => question.type));
      expect(types.has("mcq")).toBe(true);
      expect(types.has("short")).toBe(true);
      expect(types.has("calculation")).toBe(true);
      expect(types.has("long")).toBe(true);
      expect(paper.questions.some(question => question.type === "long" && question.marks >= 12)).toBe(true);
    }
  });
});

describe("OCR GCSE English Language J351 original mock papers", () => {
  const papers = GCSE_FULL_MOCKS_BY_BOARD.OCR["English Language"];

  it("provides both 2-hour, 80-mark written components", () => {
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.specificationCode)).toEqual(["J351/01", "J351/02"]);
    for (const paper of papers) {
      expect(paper.durationMinutes).toBe(120);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(paper.questions).toHaveLength(5);
      expect(paper.questions.map(question => question.marks)).toEqual([4, 6, 12, 18, 40]);
      expect(paper.sourceMaterial).toHaveLength(2);
    }
  });

  it("uses the correct unseen text types and writing tasks for each component", () => {
    expect(papers[0].sourceMaterial?.[0].title.toLowerCase()).toContain("19th century");
    expect(papers[0].sourceMaterial?.[1].title.toLowerCase()).toContain("contemporary");
    expect(papers[1].sourceMaterial?.every(source => source.title.toLowerCase().includes("contemporary"))).toBe(true);
    expect(papers[0].questions[4].prompt.toLowerCase()).toContain("non-fiction");
    expect(papers[1].questions[4].prompt.toLowerCase()).toContain("story");
    for (const paper of papers) {
      expect(paper.questions[4].guidance).toContain("AO5");
      expect(paper.questions[4].guidance).toContain("AO6");
      expect(paper.questions[4].type).toBe("long");
    }
  });
});

describe("OCR GCSE Computer Science J277 original mock papers", () => {
  const papers = GCSE_FULL_MOCKS_BY_BOARD.OCR["Computer Science"];

  it("provides both 90-minute, 80-mark non-calculator components", () => {
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.specificationCode)).toEqual(["J277/01", "J277/02"]);
    for (const paper of papers) {
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(paper.calculatorAllowed).toBe(false);
    }
  });

  it("includes the Paper 1 extended response and the Paper 2 50/30 section split", () => {
    expect(papers[0].questions.some(question => question.type === "long" && question.marks === 8)).toBe(true);
    const sectionA = papers[1].questions.slice(0, 16);
    const sectionB = papers[1].questions.slice(16);
    expect(sectionA.reduce((sum, question) => sum + question.marks, 0)).toBe(50);
    expect(sectionB.reduce((sum, question) => sum + question.marks, 0)).toBe(30);
    expect(sectionB.some(question => question.type === "long")).toBe(true);
  });

  it("covers computer systems and practical programming skills", () => {
    expect(papers[0].topics).toContain("Systems architecture");
    expect(papers[0].topics).toContain("Network security");
    expect(papers[1].topics).toContain("Algorithms");
    expect(papers[1].topics).toContain("Programming languages and IDEs");
    expect(papers[1].questions.slice(16).some(question => question.prompt.toLowerCase().includes("pseudocode"))).toBe(true);
  });
});

describe("OCR GCSE Mathematics J560 original mock papers", () => {
  const papers = GCSE_FULL_MOCKS_BY_BOARD.OCR.Mathematics;

  it("provides all three 90-minute, 100-mark papers at both tiers", () => {
    expect(papers).toHaveLength(6);
    for (const tier of ["Foundation", "Higher"] as const) {
      const tierPapers = papers.filter(paper => paper.tier === tier);
      expect(tierPapers.map(paper => paper.paperNumber)).toEqual([1, 2, 3]);
      expect(tierPapers.every(paper => paper.durationMinutes === 90 && paper.maximumMarks === 100)).toBe(true);
      expect(tierPapers.every(paper => paper.questions.length === 25)).toBe(true);
      expect(tierPapers.every(paper => getMockBlueprintMaximumMarks(paper) === 100)).toBe(true);
    }
  });

  it("uses the correct OCR component codes and calculator rules", () => {
    for (const paper of papers) {
      const componentNumber = paper.paperNumber + (paper.tier === "Higher" ? 3 : 0);
      expect(paper.specificationCode).toBe("J560/0" + componentNumber);
      expect(paper.calculatorAllowed).toBe(paper.paperNumber !== 2);
      expect(paper.board).toBe("OCR");
      expect(paper.tier).not.toBe("Not applicable");
    }
  });

  it("includes written working and extended mathematical reasoning at each tier", () => {
    for (const paper of papers) {
      expect(paper.questions.every(question => question.type !== "mcq")).toBe(true);
      expect(paper.questions.some(question => question.type === "calculation" && question.marks >= 4)).toBe(true);
      expect(paper.questions.some(question => question.type === "long" && question.marks >= 6)).toBe(true);
      expect(paper.questions.every(question => question.guidance.trim().length > 0)).toBe(true);
    }
  });
});

describe("OCR GCSE Business J204 original mock papers", () => {
  const papers = GCSE_FULL_MOCKS_BY_BOARD.OCR.Business;

  it("provides both 90-minute, 80-mark papers with the correct assessment split", () => {
    expect(papers).toHaveLength(2);
    expect(papers.map(paper => paper.specificationCode)).toEqual(["J204/01", "J204/02"]);
    for (const paper of papers) {
      expect(paper.durationMinutes).toBe(90);
      expect(paper.maximumMarks).toBe(80);
      expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
      expect(paper.questions.filter(question => question.type === "mcq")).toHaveLength(15);
      expect(paper.questions.filter(question => question.type !== "mcq").reduce((sum, question) => sum + question.marks, 0)).toBe(65);
      expect(paper.sourceMaterial).toHaveLength(3);
      expect(paper.calculatorAllowed).toBe(true);
    }
  });

  it("covers the correct content and uses stimulus-based written questions", () => {
    expect(papers[0].topics).toEqual(["Business activity", "Marketing", "People"]);
    expect(papers[1].topics).toEqual(["Operations", "Finance", "Influences on business", "The interdependent nature of business"]);
    for (const paper of papers) {
      expect(paper.questions).toHaveLength(35);
      expect(paper.questions.slice(0,15).every(question => question.type === "mcq" && question.marks === 1)).toBe(true);
      expect(paper.questions.slice(15).every(question => question.type !== "mcq" && question.guidance.trim().length > 15)).toBe(true);
      expect(paper.questions.some(question => question.type === "long" && question.marks >= 7)).toBe(true);
    }
  });
});

describe("AQA GCSE Geography 8035 original mock papers", () => {
  const papers = AQA_GCSE_FULL_MOCKS.Geography;
  it("registers all three 90-minute papers with their official maximum marks", () => {
    expect(papers).toHaveLength(3);
    expect(papers.map(paper => paper.paperNumber)).toEqual([1, 2, 3]);
    expect(papers.map(paper => paper.maximumMarks)).toEqual([88, 88, 76]);
    expect(papers.every(paper => paper.durationMinutes === 90)).toBe(true);
    expect(papers.every(paper => getMockBlueprintMaximumMarks(paper) === paper.maximumMarks)).toBe(true);
  });

  it("models both optional Section C routes exactly and counts only selected questions", () => {
    expect(papers[0].optionalQuestionGroups?.[0].requiredCount).toBe(2);
    expect(papers[0].optionalQuestionGroups?.[0].questionIds).toHaveLength(3);
    expect(papers[1].optionalQuestionGroups?.[0].requiredCount).toBe(1);
    expect(papers[1].optionalQuestionGroups?.[0].questionIds).toHaveLength(3);
    expect(papers[2].optionalQuestionGroups).toBeUndefined();
    expect(getMockBlueprintQuestionCount(papers[0])).toBe(15);
    expect(getMockBlueprintQuestionCount(papers[1])).toBe(19);
  });
});

describe("full mock catalogue integrity", () => {
  const allPapers = Object.values(GCSE_FULL_MOCKS_BY_BOARD).flatMap(subjects =>
    Object.values(subjects).flatMap(papers => papers)
  );

  it("has unique paper and question identifiers across every board and subject", () => {
    const paperIds = allPapers.map(paper => paper.id);
    const questionIds = allPapers.flatMap(paper => paper.questions.map(question => question.id));
    expect(new Set(paperIds).size).toBe(paperIds.length);
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });

  it("keeps every paper's question tariffs equal to its published maximum mark total", () => {
    for (const paper of allPapers) {
      expect(paper.questions.length, paper.id).toBeGreaterThan(0);
      expect(getMockBlueprintMaximumMarks(paper), paper.id).toBe(paper.maximumMarks);
      expect(paper.durationMinutes, paper.id).toBeGreaterThan(0);
      expect(paper.specificationCode.trim(), paper.id).not.toBe("");
      expect(paper.specificationReferenceUrl.trim(), paper.id).toMatch(/^https:\/\//);
    }
  });

  it("provides valid single-answer options and answer keys for every multiple-choice question", () => {
    for (const paper of allPapers) {
      for (const question of paper.questions.filter(item => item.type === "mcq")) {
        expect(question.options, question.id).toHaveLength(4);
        expect(question.correctAnswerIndex, question.id).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex, question.id).toBeLessThan(4);
      }
    }
  });

  it("includes substantive mark guidance for every question", () => {
    for (const paper of allPapers) {
      for (const question of paper.questions) {
        expect(question.guidance.trim().length, question.id).toBeGreaterThan(0);
        expect(question.topic.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });

  it("rejects malformed marks, unsupported question types and empty question content", () => {
    const supportedTypes = ["mcq", "short", "long", "calculation"];
    for (const paper of allPapers) {
      expect(Number.isSafeInteger(paper.maximumMarks), paper.id).toBe(true);
      expect(paper.maximumMarks, paper.id).toBeGreaterThan(0);
      for (const question of paper.questions) {
        expect(Number.isSafeInteger(question.marks), question.id).toBe(true);
        expect(question.marks, question.id).toBeGreaterThan(0);
        expect(question.title.trim().length, question.id).toBeGreaterThan(0);
        expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
        expect(supportedTypes, question.id).toContain(question.type);
      }
    }
  });

  it("requires four distinct, non-empty answer options for every MCQ", () => {
    for (const paper of allPapers) {
      for (const question of paper.questions.filter(item => item.type === "mcq")) {
        expect(question.options?.every(option => option.trim().length > 0), question.id).toBe(true);
        expect(new Set(question.options).size, question.id).toBe(4);
      }
    }
  });

  it("keeps SPaG marks within question tariffs and matches Geography paper totals", () => {
    for (const paper of AQA_GCSE_FULL_MOCKS.Geography) {
      for (const question of paper.questions) {
        if (question.spagMarks !== undefined) {
          expect(Number.isInteger(question.spagMarks), question.id).toBe(true);
          expect(question.spagMarks, question.id).toBeGreaterThan(0);
          expect(question.spagMarks, question.id).toBeLessThan(question.marks);
        }
      }
    }
    expect(AQA_GCSE_FULL_MOCKS.Geography.map(paper =>
      paper.questions.reduce((total, question) => total + (question.spagMarks ?? 0), 0)
    )).toEqual([3, 3, 6]);
  });

  it("validates every optional question group and its equal-mark alternatives", () => {
    for (const paper of allPapers) {
      const groupedQuestionIds = new Set<string>();
      const groupIds = new Set<string>();
      for (const group of paper.optionalQuestionGroups ?? []) {
        expect(group.id.trim().length, paper.id).toBeGreaterThan(0);
        expect(groupIds.has(group.id), paper.id).toBe(false);
        groupIds.add(group.id);
        expect(Number.isInteger(group.requiredCount), group.id).toBe(true);
        expect(group.requiredCount, group.id).toBeGreaterThan(0);
        expect(group.questionIds.length, group.id).toBeGreaterThan(group.requiredCount);
        expect(new Set(group.questionIds).size, group.id).toBe(group.questionIds.length);
        const options = group.questionIds.map(id => paper.questions.find(question => question.id === id));
        expect(options.every(Boolean), group.id).toBe(true);
        expect(options.every(question => question && !groupedQuestionIds.has(question.id)), group.id).toBe(true);
        for (const id of group.questionIds) groupedQuestionIds.add(id);
        if (group.questionSets?.length) {
          const flattened = group.questionSets.flat();
          expect(new Set(flattened).size, group.id).toBe(flattened.length);
          expect(new Set(flattened), group.id).toEqual(new Set(group.questionIds));
          const optionTariffs = group.questionSets.map(set => {
            expect(set).toHaveLength(group.requiredCount);
            return set.reduce((total, id) => total + (paper.questions.find(question => question.id === id)?.marks ?? 0), 0);
          });
          expect(new Set(optionTariffs).size, group.id).toBe(1);
        } else {
          expect(new Set(options.map(question => question?.marks)).size, group.id).toBe(1);
        }
      }
    }
  });
});


describe("AQA GCSE tiered full-mock availability", () => {
  it("does not expose mixed-difficulty AQA blueprints as Foundation or Higher papers", () => {
    const tieredAqaPapers = [
      AQA_GCSE_BIOLOGY_PAPER_1, AQA_GCSE_BIOLOGY_PAPER_2,
      AQA_GCSE_CHEMISTRY_PAPER_1, AQA_GCSE_CHEMISTRY_PAPER_2,
      AQA_GCSE_PHYSICS_PAPER_1, AQA_GCSE_PHYSICS_PAPER_2,
      AQA_GCSE_MATHEMATICS_PAPER_1, AQA_GCSE_MATHEMATICS_PAPER_2,
      AQA_GCSE_MATHEMATICS_PAPER_3,
    ];
    expect(tieredAqaPapers).toHaveLength(9);
    expect(tieredAqaPapers.every(paper => paper.tier === "Not applicable")).toBe(true);
    expect(filterMockBlueprintsForTier(tieredAqaPapers, { requiresTier: true, selectedTier: "Foundation" })).toEqual([]);
    expect(filterMockBlueprintsForTier(tieredAqaPapers, { requiresTier: true, selectedTier: "Higher" })).toEqual([]);
  });
});
