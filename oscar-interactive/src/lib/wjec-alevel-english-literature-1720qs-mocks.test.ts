import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./wjec-alevel-english-literature-1720qs-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";

describe("WJEC A-level English Literature 1720QS A2 written units",()=>{
 it("matches the two A2 examination units, each two hours and 120 marks",()=>{
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.paperNumber)).toEqual([3,4]);
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.durationMinutes)).toEqual([120,120]);
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.map(p=>p.maximumMarks)).toEqual([120,120]);
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>p.specificationCode==="1720QS"&&p.qualification==="A-level"&&p.board==="WJEC"&&p.subject==="English Literature")).toBe(true);
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===120)).toBe(true);
 });
 it("offers each current prescribed pre-1900 poetry route with linked 15- and 45-mark tasks",()=>{
  const p=WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[0];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(5);
  expect(p.questions.filter(q=>group!.questionIds.includes(q.id)).every(q=>q.marks===60)).toBe(true);
  expect(p.questions.find(q=>q.id==="wjec-1720u3-blake")?.prompt).toContain("15)");
  expect(p.questions.find(q=>q.id==="wjec-1720u3-blake")?.prompt).toContain("45)");
  expect(getMockBlueprintQuestionCount(p)).toBe(2);
  const selected=selectMockBlueprintQuestions(p,{
   [group!.id]:["wjec-1720u3-blake"],
   [p.optionalQuestionGroups![1].id]:["wjec-1720u3-unseen-garden"]
  });
  expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(120);
 });
 it("models unseen poetry as one compulsory poem compared with one of three unseen options",()=>{
  const p=WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[0];
  const group=p.optionalQuestionGroups?.[1];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(3);
  expect(p.sourceMaterial).toHaveLength(4);
  expect(p.sourceMaterial?.[0].text).toContain("The Last Orchard");
  expect(selectMockBlueprintQuestions(p,{[p.optionalQuestionGroups![0].id]:["wjec-1720u3-chaucer"],[group!.id]:["wjec-1720u3-unseen-square"]})).toHaveLength(2);
 });
 it("requires the same Shakespeare play for the extract and whole-play essay on Unit 4",()=>{
  const p=WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS[1];
  const group=p.optionalQuestionGroups?.[0];
  expect(group?.requiredCount).toBe(1);
  expect(group?.questionIds).toHaveLength(5);
  expect(p.questions.every(q=>q.marks===120)).toBe(true);
  expect(p.questions.every(q=>q.prompt.includes("Section A (45 marks)")&&q.prompt.includes("Section B (75 marks)"))).toBe(true);
  expect(p.questions.every(q=>q.guidance.includes("same play must be used"))).toBe(true);
  expect(getMockBlueprintQuestionCount(p)).toBe(1);
  expect(selectMockBlueprintQuestions(p,{[group!.id]:["wjec-1720u4-hamlet"]})?.[0].marks).toBe(120);
 });
 it("keeps Unit 5 Prose Study NEA outside the timed written-paper catalogue",()=>{
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.every(p=>p.paperNumber===3||p.paperNumber===4)).toBe(true);
  expect(WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.some(p=>p.title.includes("Prose Study"))).toBe(false);
 });
 it("has unique identifiers and detailed original prompts and guidance",()=>{
  const all=WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>100)).toBe(true);
  expect(all.every(q=>q.guidance.trim().length>100)).toBe(true);
 });
});
