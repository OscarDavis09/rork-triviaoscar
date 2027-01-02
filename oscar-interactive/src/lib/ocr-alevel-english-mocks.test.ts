import { describe, expect, it } from "vitest";
import { OCR_ALEVEL_ENGLISH_FULL_MOCKS } from "./ocr-alevel-english-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("OCR A-level English Language H470 and English Literature H472 full mock papers", () => {
  it("provides the two examined components for each subject with correct tariffs and timings", () => {
    expect(OCR_ALEVEL_ENGLISH_FULL_MOCKS).toHaveLength(4);
    for (const [subject, code] of [["English Language","H470"],["English Literature","H472"]] as const) {
      const papers = OCR_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.subject === subject);
      expect(papers.map(paper => paper.paperNumber)).toEqual([1,2]);
      expect(papers.map(paper => paper.specificationCode)).toEqual([code,code]);
      expect(papers.map(paper => paper.durationMinutes)).toEqual([150,150]);
      expect(papers.map(paper => paper.maximumMarks)).toEqual([subject === "English Language" ? 80 : 60, subject === "English Language" ? 80 : 60]);
      expect(papers.every(paper => getMockBlueprintMaximumMarks(paper) === paper.maximumMarks)).toBe(true);
    }
  });

  it("matches the three-section OCR English Language papers and their mark allocations", () => {
    for (const paper of OCR_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.specificationCode === "H470")) {
      expect(paper.questions.map(question => question.marks)).toEqual([20,24,36]);
      expect(paper.questions.map(question => question.title)).toEqual([
        "Section A · "+(paper.paperNumber === 1 ? "Language under the microscope" : "Child language acquisition"),
        "Section B · "+(paper.paperNumber === 1 ? "Writing about a topical language issue" : "Language in the media"),
        "Section C · "+(paper.paperNumber === 1 ? "Comparing and contrasting texts" : "Language change"),
      ]);
      expect(paper.sourceMaterial?.length).toBe(paper.paperNumber === 1 ? 3 : 4);
    }
  });

  it("preserves OCR Literature optional choices and selects exactly one studied route", () => {
    const paper1 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H472" && paper.paperNumber === 1)!;
    const paper2 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H472" && paper.paperNumber === 2)!;
    const shakespeare = paper1.optionalQuestionGroups?.[0];
    const topics = paper2.optionalQuestionGroups?.[0];
    expect(shakespeare?.requiredCount).toBe(1);
    expect(shakespeare?.questionIds).toHaveLength(6);
    expect(topics?.requiredCount).toBe(1);
    expect(topics?.questionIds).toHaveLength(5);
    expect(getMockBlueprintMaximumMarks(paper1)).toBe(60);
    expect(getMockBlueprintMaximumMarks(paper2)).toBe(60);
    expect(getMockBlueprintQuestionCount(paper1)).toBe(2);
    expect(getMockBlueprintQuestionCount(paper2)).toBe(2);
    const selected1 = selectMockBlueprintQuestions(paper1,{[shakespeare!.id]:["ocr-h472-p1-shakespeare-othello"]});
    const selected2 = selectMockBlueprintQuestions(paper2,{[topics!.id]:["ocr-h472-p2-topic-gothic"]});
    expect(selected1?.map(question => question.id)).toEqual(["ocr-h472-p1-shakespeare-othello","ocr-h472-p1-q2"]);
    expect(selected2?.map(question => question.id)).toEqual(["ocr-h472-p2-q1","ocr-h472-p2-topic-gothic"]);
    expect(selectMockBlueprintQuestions(paper1,{[shakespeare!.id]:[]})).toBeNull();
  });

  it("uses the current 2027 Shakespeare set-text options and all five contextual topics", () => {
    const paper1 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H472" && paper.paperNumber === 1)!;
    const paper2 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H472" && paper.paperNumber === 2)!;
    const titles = paper1.questions.filter(question => question.id.includes("shakespeare-")).map(question => question.title);
    expect(titles).toEqual([
      "Section 1 option · Hamlet","Section 1 option · King Lear","Section 1 option · Othello",
      "Section 1 option · Richard III","Section 1 option · The Taming of the Shrew","Section 1 option · The Tempest"
    ]);
    expect(paper2.questions.filter(question => question.id.includes("topic-"))).toHaveLength(5);
  });

  it("keeps the non-exam assessment separate and labels constructed source material honestly", () => {
    expect(OCR_ALEVEL_ENGLISH_FULL_MOCKS.every(paper => paper.paperNumber === 1 || paper.paperNumber === 2)).toBe(true);
    const language2 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H470" && paper.paperNumber === 2)!;
    const historical = language2.sourceMaterial?.find(source => source.title.includes("historical-style"));
    expect(historical?.text).toContain("not an authentic archival document");
    expect(language2.sourceMaterial?.[0].text).toContain("Broad IPA transcription");
    const literature2 = OCR_ALEVEL_ENGLISH_FULL_MOCKS.find(paper => paper.specificationCode === "H472" && paper.paperNumber === 2)!;
    expect(literature2.sourceMaterial).toHaveLength(5);
    expect(literature2.sourceMaterial?.map(source => source.title).join(" ")).toContain("The Immigrant Experience");
    expect(literature2.questions[0].prompt).toContain("corresponding to the topic you have studied");
    expect(literature2.sourceMaterial?.[0].text).toContain("independently written for examination practice");
  });

  it("has original, substantive questions and globally unique identifiers", () => {
    const questions = OCR_ALEVEL_ENGLISH_FULL_MOCKS.flatMap(paper => paper.questions);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 45)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 100)).toBe(true);
  });
});
