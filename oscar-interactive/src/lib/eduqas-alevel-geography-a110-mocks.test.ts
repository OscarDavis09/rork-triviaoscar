import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS, EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES } from "./eduqas-alevel-geography-a110-mocks";

describe("Eduqas A level Geography A110 full mock suite",()=>{
 it("registers the three written components and excludes the independent-investigation NEA",()=>{
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS).toHaveLength(15);
  expect(ALEVEL_FULL_MOCKS_BY_BOARD.Eduqas.Geography).toEqual(EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS);
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES.qualificationCode).toBe("A110QS");
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES.assessment.component1.weighting).toBe(20.5);
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES.assessment.component2.weighting).toBe(27.5);
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES.assessment.component3.weighting).toBe(32);
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_RULES.assessment.component4.weighting).toBe(20);
  expect(EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS.some(p=>p.specificationCode==="A110U40-1")).toBe(false);
 });
 it("matches Component 1's coastal and glaciated landscape routes and 82-mark structure",()=>{
  const papers=EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS.filter(p=>p.specificationCode==="A110U10-1");
  expect(papers).toHaveLength(2);
  expect(papers.map(p=>p.durationMinutes)).toEqual([105,105]);
  expect(papers.every(p=>p.maximumMarks===82)).toBe(true);
  expect(papers.every(p=>p.optionalQuestionGroups?.length===2)).toBe(true);
  expect(papers.every(p=>p.questions.length===8)).toBe(true);
  expect(papers.some(p=>p.title.includes("Coastal Landscapes"))).toBe(true);
  expect(papers.some(p=>p.title.includes("Glaciated Landscapes"))).toBe(true);
  for(const paper of papers){
   expect(getMockBlueprintMaximumMarks(paper)).toBe(82);
   for(const a of paper.optionalQuestionGroups?.[0].questionSets??[]){
    for(const b of paper.optionalQuestionGroups?.[1].questionSets??[]){
     const selected=selectMockBlueprintQuestions(paper,{[paper.optionalQuestionGroups![0].id]:a,[paper.optionalQuestionGroups![1].id]:b});
     expect(selected).toHaveLength(6);
     expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(82);
    }
   }
  }
 });
 it("matches Component 2's three-section, 110-mark assessment",()=>{
  const papers=EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS.filter(p=>p.specificationCode==="A110U20-1");
  expect(papers).toHaveLength(1);
  const paper=papers[0];
  expect(paper.durationMinutes).toBe(120);
  expect(paper.maximumMarks).toBe(110);
  expect(paper.questions).toHaveLength(10);
  expect(paper.optionalQuestionGroups).toHaveLength(3);
  expect(paper.questions.filter(q=>[10].includes(q.marks)).reduce((sum,q)=>sum+q.marks,0)).toBe(40);
  expect(getMockBlueprintMaximumMarks(paper)).toBe(110);
  const [sectionA,sectionB,sectionC]=paper.optionalQuestionGroups??[];
  for(const a of sectionA.questionSets??[])for(const b of sectionB.questionSets??[])for(const c of sectionC.questionSets??[]){
   const selected=selectMockBlueprintQuestions(paper,{[sectionA.id]:a,[sectionB.id]:b,[sectionC.id]:c});
   expect(selected).toHaveLength(7);
   expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(110);
  }
 });
 it("covers all six Component 3 theme pairs and the three Growth and Challenge contexts",()=>{
  const papers=EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS.filter(p=>p.specificationCode==="A110U30-1");
  expect(papers).toHaveLength(12);
  const themes=["Ecosystems","Economic Growth and Challenge","Energy Challenges and Dilemmas","Weather and Climate"];
  const pairs=new Set(papers.map(p=>p.topics.filter(t=>themes.includes(t)).sort().join("|")));
  expect(pairs.size).toBe(6);
  for(const context of ["India","China","Development in an African Context"]){
   expect(papers.some(p=>p.topics.includes(context))).toBe(true);
  }
  for(const paper of papers){
   expect(paper.durationMinutes).toBe(135);
   expect(paper.maximumMarks).toBe(128);
   expect(paper.optionalQuestionGroups).toHaveLength(3);
   expect(paper.questions).toHaveLength(8);
   expect(getMockBlueprintMaximumMarks(paper)).toBe(128);
   const [sectionA,themeA,themeB]=paper.optionalQuestionGroups??[];
   for(const a of sectionA.questionSets??[])for(const b of themeA.questionSets??[])for(const c of themeB.questionSets??[]){
    const selected=selectMockBlueprintQuestions(paper,{[sectionA.id]:a,[themeA.id]:b,[themeB.id]:c});
    expect(selected).toHaveLength(3);
    expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(128);
   }
  }
 });
 it("keeps all practice questions original, substantive and uniquely identified within each route",()=>{
  for(const paper of EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS){
   const ids=paper.questions.map(q=>q.id);
   expect(new Set(ids).size).toBe(ids.length);
   for(const question of paper.questions){
    expect(question.prompt.trim().length).toBeGreaterThan(40);
    expect(question.guidance.trim().length).toBeGreaterThan(30);
    expect(question.marks).toBeGreaterThan(0);
   }
  }
 });
});
