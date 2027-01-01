import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

/** Calculate the official paper tariff after accounting for required optional choices. */
export function getMockBlueprintMaximumMarks(blueprint: OriginalMockBlueprint): number {
  const optionalIds = new Set((blueprint.optionalQuestionGroups ?? []).flatMap(group => group.questionIds));
  const compulsoryMarks = blueprint.questions
    .filter(question => !optionalIds.has(question.id))
    .reduce((total, question) => total + question.marks, 0);

  const optionalMarks = (blueprint.optionalQuestionGroups ?? []).reduce((total, group) => {
    const options = group.questionIds
      .map(id => blueprint.questions.find(question => question.id === id))
      .filter((question): question is OriginalMockQuestion => question !== undefined);
    if (options.length !== group.questionIds.length || options.length === 0) return Number.NaN;
    if (!Number.isInteger(group.requiredCount) || group.requiredCount < 1 || group.requiredCount > options.length) return Number.NaN;
    const tariff = options[0].marks;
    if (options.some(question => question.marks !== tariff)) return Number.NaN;
    return total + tariff * group.requiredCount;
  }, 0);

  return compulsoryMarks + optionalMarks;
}

/** Count the number of questions a candidate actually answers on the selected route. */
export function getMockBlueprintQuestionCount(blueprint: OriginalMockBlueprint): number {
  const optionalIds = new Set((blueprint.optionalQuestionGroups ?? []).flatMap(group => group.questionIds));
  const compulsoryCount = blueprint.questions.filter(question => !optionalIds.has(question.id)).length;
  return compulsoryCount + (blueprint.optionalQuestionGroups ?? []).reduce((total, group) => total + group.requiredCount, 0);
}

/** Return questions in paper order only when every optional group has a valid selection. */
export function selectMockBlueprintQuestions(
  blueprint: OriginalMockBlueprint,
  selections: Record<string, string[]>,
): OriginalMockQuestion[] | null {
  const groups = blueprint.optionalQuestionGroups ?? [];
  const allOptionalIds = new Set(groups.flatMap(group => group.questionIds));
  const selectedIds = new Set<string>();

  for (const group of groups) {
    const allowed = new Set(group.questionIds);
    const chosen = selections[group.id] ?? [];
    if (!Number.isInteger(group.requiredCount) || chosen.length !== group.requiredCount) return null;
    if (new Set(chosen).size !== chosen.length || chosen.some(id => !allowed.has(id))) return null;
    for (const id of chosen) selectedIds.add(id);
  }

  return blueprint.questions.filter(question => !allOptionalIds.has(question.id) || selectedIds.has(question.id));
}
