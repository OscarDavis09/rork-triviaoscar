import { describe, expect, it } from "vitest";
import { getMockBlueprintMaximumMarks, selectMockBlueprintQuestions } from "./exam-simulator-mock-selection";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "./exam-simulator-alevel-catalogue";
import { WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS, WJEC_ALEVEL_PSYCHOLOGY_1290_RULES } from "./wjec-alevel-psychology-1290-mocks";

describe("WJEC GCE Psychology 1290/2290 full mock suite",()=>{
 it("registers the four written units in the WJEC A-level catalogue",()=>{
  expect(WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS).toHaveLength(31);
  expect(ALEVEL_FULL_MOCKS_BY_BOARD.WJEC.Psychology).toEqual(WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS);
  expect(WJEC_ALEVEL_PSYCHOLOGY_1290_RULES.assessment.unit1.weighting).toBe(20);
  expect(WJEC_ALEVEL_PSYCHOLOGY_1290_RULES.assessment.unit2.weighting).toBe(20);
  expect(WJEC_ALEVEL_PSYCHOLOGY_1290_RULES.assessment.unit3.weighting).toBe(40);
  expect(WJEC_ALEVEL_PSYCHOLOGY_1290_RULES.assessment.unit4.weighting).toBe(20);
  for(const paper of WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS){
   expect(paper.board).toBe("WJEC");
   expect(paper.subject).toBe("Psychology");
   expect(paper.qualification).toBe("A-level");
   expect(paper.specificationReferenceUrl).toContain("wjec.co.uk");
   expect(paper.tier).toBe("Not applicable");
  }
 });
 it("matches Unit 1's compulsory five-approach paper and 80-mark tariff",()=>{
  const paper=WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS[0];
  expect(paper.specificationCode).toBe("2290U1");
  expect(paper.durationMinutes).toBe(90);
  expect(paper.maximumMarks).toBe(80);
  expect(paper.questions.map(q=>q.marks)).toEqual([3,3,10,8,10,10,10,10,16]);
  expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
  const unit1Papers=WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS.filter(p=>p.specificationCode==="2290U1");
  expect(unit1Papers).toHaveLength(5);
  expect(unit1Papers.map(p=>p.questions[5].prompt)).toEqual(expect.arrayContaining(["Describe the findings and conclusions of the study by Raine, Buchsbaum and LaCasse (1997) · Brain abnormalities in murderers (10 marks)","Describe the findings and conclusions of the study by Bowlby (1944) · Forty-four juvenile thieves (10 marks)","Describe the findings and conclusions of the study by Watson and Rayner (1920) · Conditioned Emotional Reactions (10 marks)","Describe the findings and conclusions of the study by Loftus and Palmer (1974) · Reconstruction of automobile destruction (10 marks)","Describe the findings and conclusions of the study by Myers and Diener (1995) · Who is happy? (10 marks)"]));
  expect(paper.topics).toEqual(expect.arrayContaining(["Biological approach","Psychodynamic approach","Behaviourist approach","Cognitive approach","Positive approach"]));
 });
 it("provides five Unit 2 debate variants and covers both required classic studies",()=>{
  const papers=WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS.filter(p=>p.specificationCode==="2290U2");
  expect(papers).toHaveLength(5);
  for(const paper of papers){
   expect(paper.durationMinutes).toBe(90);
   expect(paper.maximumMarks).toBe(80);
   expect(paper.questions.map(q=>q.marks)).toEqual([20,2,8,1,1,2,22,24]);
   expect(getMockBlueprintMaximumMarks(paper)).toBe(80);
  }
  expect(papers.some(p=>p.questions[2].prompt.includes("Milgram"))).toBe(true);
  expect(papers.some(p=>p.questions[2].prompt.includes("Kohlberg"))).toBe(true);
  expect(new Set(papers.map(p=>p.questions[0].topic)).size).toBe(5);
  expect(papers[0].questions[7].guidance).toContain("1.10");
  expect(papers[0].sourceMaterial?.[1].text).toContain("participant 4: 2,1");
 });
 it("provides all 20 three-from-six Unit 3 behaviour routes and a two-choice controversy question",()=>{
  const papers=WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS.filter(p=>p.specificationCode==="1290U3");
  expect(papers).toHaveLength(20);
  const allTopics=new Set(papers.flatMap(p=>p.topics));
  expect(new Set(papers.map(p=>p.questions.slice(-2).map(q=>q.topic).sort().join("|"))).size).toBe(10);
  for(const behaviour of ["Addictive behaviours","Autistic spectrum behaviours","Bullying behaviours","Criminal behaviours","Schizophrenia","Stress"]){
   expect(allTopics.has(behaviour)).toBe(true);
  }
  for(const paper of papers){
   expect(paper.durationMinutes).toBe(150);
   expect(paper.maximumMarks).toBe(100);
   expect(paper.optionalQuestionGroups).toHaveLength(1);
   expect(paper.questions).toHaveLength(8);
   expect(paper.questions.slice(0,6).reduce((sum,q)=>sum+q.marks,0)).toBe(75);
   const group=paper.optionalQuestionGroups?.[0];
   expect(group?.questionSets).toHaveLength(2);
   for(const choice of group?.questionSets??[]){
    const selected=selectMockBlueprintQuestions(paper,{[group!.id]:choice});
    expect(selected).not.toBeNull();
    expect(selected).toHaveLength(7);
    expect(selected?.reduce((sum,q)=>sum+q.marks,0)).toBe(100);
   }
   expect(getMockBlueprintMaximumMarks(paper)).toBe(100);
  }
 });
 it("matches Unit 4's 60-mark applied research methods paper and the 2027 investigations",()=>{
  const paper=WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS.find(p=>p.specificationCode==="1290U4");
  expect(paper).toBeDefined();
  expect(paper?.durationMinutes).toBe(90);
  expect(paper?.maximumMarks).toBe(60);
  expect(paper?.questions.map(q=>q.marks)).toEqual([3,2,10,5,2,3,5,2,3,10,15]);
  expect(getMockBlueprintMaximumMarks(paper!)).toBe(60);
  expect(paper?.sourceMaterial?.[0].text).toContain("content analysis of post-match interviews");
  expect(paper?.sourceMaterial?.[1].text).toContain("experiment on social facilitation");
  expect(paper?.questionTypes.join(" ")).toContain("not separately marked NEA");
  expect(paper?.questions[7].guidance).toContain("5.5 nmol/L");
  expect(paper?.questions[8].guidance).toContain("Wilcoxon matched-pairs signed-ranks");
 });
 it("keeps every question ID unique within each paper and all guidance populated",()=>{
  for(const paper of WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS){
   const ids=paper.questions.map(q=>q.id);
   expect(new Set(ids).size).toBe(ids.length);
   for(const question of paper.questions){
    expect(question.prompt.trim().length).toBeGreaterThan(35);
    expect(question.guidance.trim().length).toBeGreaterThan(15);
    expect(question.marks).toBeGreaterThan(0);
   }
  }
 });
});
