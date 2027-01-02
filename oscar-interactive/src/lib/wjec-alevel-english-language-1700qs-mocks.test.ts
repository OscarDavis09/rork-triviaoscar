import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./wjec-alevel-english-language-1700qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("WJEC A-level English Language 1700QS A2 written units",()=>{
 it("matches A2 Unit 3 and Unit 4 timings and raw mark totals",()=>{
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([3,4]);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([90,120]);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([80,80]);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.specificationCode==="1700QS"&&p.qualification==="A-level"&&p.board==="WJEC"&&p.subject==="English Language")).toBe(true);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models Unit 3 as four short historical-language tasks worth 20 and one 60-mark synthesis essay",()=>{
  const p=WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[0];
  expect(p.questions.map(q=>q.marks)).toEqual([20,60]);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  const text=p.sourceMaterial?.[0].text??"";
  for(const token of ["haue","goode","citie","publique","shew","them selues","hath"]){
   expect(text).toContain(token);
  }
  expect(p.sourceMaterial).toHaveLength(3);
 });
 it("models Unit 4 as 40-mark spoken-language analysis and 40-mark creative re-casting",()=>{
  const p=WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS[1];
  expect(p.questions.map(q=>q.marks)).toEqual([40,40]);
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  expect(p.sourceMaterial).toHaveLength(3);
  expect(p.sourceMaterial?.[0].text).toContain("live radio segment");
  expect(p.sourceMaterial?.[1].text).toContain("nine-year-old child");
  expect(p.questions[1].prompt).toContain("approximately 400 words");
 });
 it("keeps the Language and Identity investigation (Unit 5) separate from timed written papers",()=>{
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.paperNumber===3||p.paperNumber===4)).toBe(true);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.some(p=>p.title.includes("Language and Identity"))).toBe(false);
 });
 it("contains detailed original prompts and indicative marking guidance",()=>{
  const all=WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>80)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>100)).toBe(true);
  expect(WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS.every(p=>p.sourceMaterial?.length)).toBe(true);
 });
});
