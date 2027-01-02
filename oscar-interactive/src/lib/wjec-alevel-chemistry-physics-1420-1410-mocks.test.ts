import { describe, expect, it } from "vitest";
import { WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS } from "./wjec-alevel-chemistry-physics-1420-1410-mocks";

describe("WJEC A-level Chemistry 1410QS and Physics 1420QS full mock units", () => {
  it("matches written-unit durations and mark totals for both subjects", () => {
    const chemistry = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(unit => unit.subject === "Chemistry").slice(0, 4);
    const physics = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(unit => unit.subject === "Physics").slice(0, 4);
    expect(chemistry.map(unit => unit.durationMinutes)).toEqual([90, 90, 105, 105]);
    expect(chemistry.map(unit => unit.maximumMarks)).toEqual([80, 80, 80, 80]);
    expect(physics.map(unit => unit.durationMinutes)).toEqual([90, 90, 135, 120]);
    expect(physics.map(unit => unit.maximumMarks)).toEqual([80, 80, 100, 100]);
    for (const unit of WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS) {
      expect(unit.board).toBe("WJEC");
      expect(unit.qualification).toBe("A-level");
      expect(unit.specificationCode).toBe(unit.subject === "Chemistry" ? "1410QS" : "1420QS");
      expect(unit.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(unit.maximumMarks);
    }
  });

  it("keeps Chemistry and Physics Unit 5 practical tasks separate", () => {
    const chemistryTasks = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(unit => unit.subject === "Chemistry" && unit.paperNumber === 5);
    const physicsTasks = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(unit => unit.subject === "Physics" && unit.paperNumber === 5);
    expect(chemistryTasks.map(unit => [unit.durationMinutes, unit.maximumMarks])).toEqual([[180, 30], [60, 30]]);
    expect(physicsTasks.map(unit => [unit.durationMinutes, unit.maximumMarks])).toEqual([[90, 25], [60, 25]]);
    expect(new Set([...chemistryTasks, ...physicsTasks].map(unit => unit.id)).size).toBe(4);
    expect(chemistryTasks[1].sourceMaterial).toHaveLength(1);
    expect(physicsTasks[1].sourceMaterial).toHaveLength(1);
  });

  it("preserves the Physics Unit 3 comprehension and Unit 4 optional sections", () => {
    const unit3 = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.find(unit => unit.subject === "Physics" && unit.paperNumber === 3)!;
    expect(unit3.questions.slice(0, 4).reduce((sum, question) => sum + question.marks, 0)).toBe(80);
    expect(unit3.questions[4].marks).toBe(20);
    expect(unit3.questions[4].topic).toBe("Mathematical comprehension");
    const unit4 = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.find(unit => unit.subject === "Physics" && unit.paperNumber === 4)!;
    expect(unit4.questions.slice(0, 4).reduce((sum, question) => sum + question.marks, 0)).toBe(80);
    expect(unit4.questions[4].marks).toBe(20);
    expect(unit4.questions[4].prompt).toContain("Choose ONE option");
  });

  it("checks selected spectroscopy, titration and mechanics results", () => {
    const chemistryUnit4 = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.find(unit => unit.subject === "Chemistry" && unit.paperNumber === 4)!;
    expect(chemistryUnit4.questions[3].guidance).toContain("methyl ethanoate");
    const chemistryAnalysis = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.find(unit => unit.subject === "Chemistry" && unit.paperNumber === 5 && unit.maximumMarks === 30 && unit.durationMinutes === 60)!;
    expect(chemistryAnalysis.questions[0].guidance).toContain("46.0 g mol⁻¹");
    const physicsUnit1 = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.find(unit => unit.subject === "Physics" && unit.paperNumber === 1)!;
    expect(physicsUnit1.questions[1].guidance).toContain("9.0 m s⁻¹");
  });

  it("includes substantive prompts, guidance and unique question IDs", () => {
    const questions = WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.flatMap(unit => unit.questions);
    expect(questions).toHaveLength(38);
    expect(new Set(questions.map(question => question.id)).size).toBe(questions.length);
    expect(questions.every(question => question.prompt.trim().length > 60)).toBe(true);
    expect(questions.every(question => question.guidance.trim().length > 60)).toBe(true);
  });
});
