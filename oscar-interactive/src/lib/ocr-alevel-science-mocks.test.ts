import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_SCIENCE_FULL_MOCKS } from "./ocr-alevel-science-mocks";

describe("OCR A-level Biology A, Chemistry A and Physics A full mock papers", () => {
  it("provides all three externally assessed components for each specification", () => {
    expect(OCR_ALEVEL_SCIENCE_FULL_MOCKS).toHaveLength(9);
    for (const [subject, code] of [["Biology","H420"],["Chemistry","H432"],["Physics","H556"]] as const) {
      const papers = OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === subject);
      expect(papers.map(paper => paper.paperNumber)).toEqual([1,2,3]);
      expect(papers.map(paper => paper.specificationCode)).toEqual([code,code,code]);
      expect(papers.map(paper => paper.durationMinutes)).toEqual([135,135,90]);
      expect(papers.map(paper => paper.maximumMarks)).toEqual([100,100,70]);
      expect(papers.map(paper => paper.questions.reduce((sum, question) => sum + question.marks, 0))).toEqual([100,100,70]);
    }
  });

  it("matches the 15-mark multiple-choice sections on Papers 1 and 2", () => {
    for (const paper of OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.paperNumber !== 3)) {
      const mcqs = paper.questions.filter(question => question.type === "mcq");
      const written = paper.questions.filter(question => question.type !== "mcq");
      expect(mcqs).toHaveLength(15);
      expect(mcqs.reduce((sum, question) => sum + question.marks, 0)).toBe(15);
      expect(written.reduce((sum, question) => sum + question.marks, 0)).toBe(85);
      expect(mcqs.every(question => question.options?.length === 4)).toBe(true);
      expect(mcqs.every(question => Number.isInteger(question.correctAnswerIndex) && question.correctAnswerIndex! >= 0 && question.correctAnswerIndex! < 4)).toBe(true);
    }
    expect(OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.paperNumber === 3).every(paper => paper.questions.every(question => question.type !== "mcq"))).toBe(true);
  });

  it("includes the correct module coverage and separate practical endorsement status", () => {
    const biology1 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H420" && paper.paperNumber === 1)!;
    const biology2 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H420" && paper.paperNumber === 2)!;
    const chemistry1 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H432" && paper.paperNumber === 1)!;
    const chemistry2 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H432" && paper.paperNumber === 2)!;
    const physics1 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H556" && paper.paperNumber === 1)!;
    const physics2 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H556" && paper.paperNumber === 2)!;
    expect(biology1.topics.join(" ")).toContain("Modules 1, 2, 3 and 5");
    expect(biology2.topics.join(" ")).toContain("Modules 1, 2, 4 and 6");
    expect(chemistry1.topics.join(" ")).toContain("Modules 1, 2, 3 and 5");
    expect(chemistry2.topics.join(" ")).toContain("Modules 1, 2, 4 and 6");
    expect(physics1.topics.join(" ")).toContain("Modules 1, 2, 3 and 5");
    expect(physics2.topics.join(" ")).toContain("Modules 1, 2, 4 and 6");
    expect(OCR_ALEVEL_SCIENCE_FULL_MOCKS.every(paper => !paper.title.toLowerCase().includes("practical endorsement"))).toBe(true);
  });

  it("keeps original source material with the papers that use it", () => {
    const biology3 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H420" && paper.paperNumber === 3)!;
    const physics3 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H556" && paper.paperNumber === 3)!;
    expect(biology3.sourceMaterial?.[0].text).toContain("fictional restored grassland plots");
    expect(biology3.questions.some(question => question.prompt.includes("Source A"))).toBe(true);
    expect(physics3.sourceMaterial?.[0].text).toContain("original illustrative practice measurements");
    expect(physics3.questions.some(question => question.prompt.includes("Source A"))).toBe(true);
  });

  it("checks key calculations and the corrected chemistry datasets", () => {
    const chemistry2 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H432" && paper.paperNumber === 2)!;
    const acid = chemistry2.questions.find(question => question.title === "Carboxylic acids and esters")!;
    expect(acid.guidance).toContain("60.0 g mol−1");
    expect(acid.guidance).toContain("ethanoic acid");
    const nmr = chemistry2.questions.find(question => question.title === "NMR spectroscopy")!;
    expect(nmr.guidance).toContain("ethyl ethanoate");
    const physics3 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H556" && paper.paperNumber === 3)!;
    expect(physics3.questions[physics3.questions.length - 1].guidance).toContain("g=4π²/4.02=9.82 m s−2");
    const biology2 = OCR_ALEVEL_SCIENCE_FULL_MOCKS.find(paper => paper.specificationCode === "H420" && paper.paperNumber === 2)!;
    expect(biology2.questions.find(question => question.title === "Biodiversity index")?.guidance).toContain("D=0.70");
  });

  it("has substantive questions, complete guidance and globally unique identifiers", () => {
    const questions = OCR_ALEVEL_SCIENCE_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(questions).toHaveLength(171);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 15)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 20)).toBe(true);
  });
});
