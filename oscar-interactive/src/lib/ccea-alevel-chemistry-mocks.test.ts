import { describe, expect, it } from "vitest";
import { CCEA_ALEVEL_CHEMISTRY_MOCKS } from "./ccea-alevel-chemistry-mocks";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount } from "./exam-simulator-mock-selection";

describe("CCEA GCE A-level Chemistry 1110 six-unit mock suite",()=>{
 it("matches the six units' durations and written mark tariffs",()=>{
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.map(p=>p.specificationCode)).toEqual([
   "1110 · AS 1","1110 · AS 2","1110 · AS 3 · Booklet B","1110 · A2 1","1110 · A2 2","1110 · A2 3 · Booklet B"
  ]);
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.map(p=>p.durationMinutes)).toEqual([90,90,75,120,120,75]);
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.map(p=>p.maximumMarks)).toEqual([90,90,55,110,110,60]);
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.every(p=>p.board==="CCEA"&&p.subject==="Chemistry"&&p.qualification==="A-level")).toBe(true);
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.every(p=>getMockBlueprintMaximumMarks(p)===p.maximumMarks)).toBe(true);
 });
 it("models ten multiple-choice items plus structured questions in each theory unit",()=>{
  for(const p of [...CCEA_ALEVEL_CHEMISTRY_MOCKS.slice(0,2),...CCEA_ALEVEL_CHEMISTRY_MOCKS.slice(3,5)]){
   const mcqs=p.questions.filter(q=>q.type==="mcq");
   expect(mcqs).toHaveLength(10);
   expect(mcqs.every(q=>q.marks===1&&q.options?.length===4&&q.correctAnswerIndex!==undefined&&q.correctAnswerIndex>=0&&q.correctAnswerIndex<4)).toBe(true);
   expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(p.maximumMarks);
  }
 });
 it("keys every A2 multiple-choice item to the correct option",()=>{
  const a2Theory=CCEA_ALEVEL_CHEMISTRY_MOCKS.slice(3,5);
  const expected=[
   ["Atoms and total charge","k = rate ÷ [A]","It does not change Kc","HCl","Higher temperature","sp²","Acidified dichromate under reflux with excess oxidising agent","s⁻¹","All C–C bonds are equivalent because of electron delocalisation","A hydroxynitrile"],
   ["The molecular mass-to-charge ratio of the intact ion","A carbonyl C=O bond","Three","Distance moved by spot ÷ distance moved by solvent front","Cu²⁺","Reduction: a species gains electrons","–NH₂","Peptide","Chromatography","+7"]
  ];
  a2Theory.forEach((paper,index)=>{
   const mcqs=paper.questions.filter(question=>question.type==="mcq");
   expect(mcqs.map(question=>question.options?.[question.correctAnswerIndex ?? -1])).toEqual(expected[index]);
  });
 });
 it("includes practical Booklet B written tasks and does not claim to simulate laboratory Booklet A",()=>{
  const as3=CCEA_ALEVEL_CHEMISTRY_MOCKS[2],a23=CCEA_ALEVEL_CHEMISTRY_MOCKS[5];
  expect(as3.questions.reduce((s,q)=>s+q.marks,0)).toBe(55);
  expect(a23.questions.reduce((s,q)=>s+q.marks,0)).toBe(60);
  expect(as3.sourceMaterial).toHaveLength(1);
  expect(CCEA_ALEVEL_CHEMISTRY_MOCKS.every(p=>!p.title.includes("Booklet A"))).toBe(true);
 });
 it("covers quantitative physical chemistry, analytical methods and organic synthesis",()=>{
  const all=CCEA_ALEVEL_CHEMISTRY_MOCKS.flatMap(p=>p.questions);
  expect(all.some(q=>q.id==="ccea-chem-as1-q6"&&q.guidance.includes("0.0800 mol dm⁻³"))).toBe(true);
  expect(all.some(q=>q.id==="ccea-chem-a22-q2"&&q.guidance.includes("Methyl ethanoate"))).toBe(true);
  expect(all.some(q=>q.id==="ccea-chem-a21-q3"&&q.guidance.includes("2.87"))).toBe(true);
 });
 it("uses unique identifiers and substantial indicative guidance",()=>{
  const all=CCEA_ALEVEL_CHEMISTRY_MOCKS.flatMap(p=>p.questions);
  expect(new Set(all.map(q=>q.id)).size).toBe(all.length);
  expect(all.every(q=>q.prompt.trim().length>30&&q.guidance.trim().length>35)).toBe(true);
 });
});
