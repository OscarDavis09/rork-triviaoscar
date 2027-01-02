import {describe,it,expect} from "vitest";
import {EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS} from "./eduqas-gcse-sociology-c200qs-mocks";
import {getMockBlueprintMaximumMarks} from "./exam-simulator-mock-selection";
describe("Eduqas GCSE Sociology C200QS",()=>{
 it("matches both compulsory 105-minute, 100-mark components",()=>{expect(EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS.map(p=>p.specificationCode)).toEqual(["C200QS/Component 1","C200QS/Component 2"]);for(const p of EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS){expect(p.durationMinutes).toBe(105);expect(p.maximumMarks).toBe(100);expect(getMockBlueprintMaximumMarks(p)).toBe(100);expect(p.questions.reduce((s,q)=>s+q.marks,0)).toBe(100);}});
 it("covers each component's distinct subject content and includes research methods",()=>{expect(EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS[0].topics).toContain("Families");expect(EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS[1].topics).toContain("Crime and deviance");for(const p of EDUQAS_GCSE_SOCIOLOGY_C200QS_MOCKS){expect(p.questions.filter(q=>q.topic.toLowerCase().includes("research")||q.topic.toLowerCase().includes("methods")).reduce((s,q)=>s+q.marks,0)).toBeGreaterThanOrEqual(30);expect(p.sourceMaterial?.[0].text.length).toBeGreaterThan(250);}});
});
