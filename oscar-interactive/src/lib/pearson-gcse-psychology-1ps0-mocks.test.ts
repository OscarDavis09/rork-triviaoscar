import {describe,it,expect} from "vitest";
import {PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS} from "./pearson-gcse-psychology-1ps0-mocks";
import {getMockBlueprintMaximumMarks,selectMockBlueprintQuestions} from "./exam-simulator-mock-selection";
describe("Pearson Edexcel GCSE Psychology 1PS0",()=>{
 it("matches Paper 1 and Paper 2 official duration and tariff",()=>{expect(PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS.map(p=>[p.specificationCode,p.durationMinutes,p.maximumMarks])).toEqual([["1PS0/01",105,98],["1PS0/02",80,79]]);expect(PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS.map(getMockBlueprintMaximumMarks)).toEqual([98,79]);});
 it("keeps five compulsory Paper 1 topics and all five Paper 2 optional topic bundles",()=>{expect(PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS[0].questions).toHaveLength(7);const p=PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS[1];expect(p.optionalQuestionGroups?.[0].questionSets).toHaveLength(5);expect(p.optionalQuestionGroups?.[0].requiredCount).toBe(2);expect(selectMockBlueprintQuestions(p)).toHaveLength(7+6);});
 it("contains original research contexts and unique question identifiers",()=>{const all=PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS.flatMap(p=>p.questions);expect(new Set(all.map(q=>q.id)).size).toBe(all.length);expect(PEARSON_GCSE_PSYCHOLOGY_1PS0_MOCKS.every(p=>p.sourceMaterial?.[0].text.length>200)).toBe(true);});
});
