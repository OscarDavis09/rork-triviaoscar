import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

/** Optional routes must be unambiguous: each group and question can occur only once. */
function hasValidOptionalGroups(blueprint: OriginalMockBlueprint): boolean {
  const groups = blueprint.optionalQuestionGroups ?? [];
  const groupIds = new Set<string>();
  const questionIds = new Set(blueprint.questions.map(question => question.id));
  const assignedOptionalIds = new Set<string>();

  for (const group of groups) {
    if (!group.id.trim() || groupIds.has(group.id)) return false;
    groupIds.add(group.id);
    if (!Number.isInteger(group.requiredCount) || group.requiredCount < 1) return false;
    if (group.questionIds.length === 0) return false;

    if (group.questionSets?.length) {
      const flattened = group.questionSets.flat();
      if (flattened.length === 0 || new Set(flattened).size !== flattened.length) return false;
      if (flattened.length !== group.questionIds.length || new Set(flattened).size !== new Set(group.questionIds).size) return false;
      if (flattened.some(id => !group.questionIds.includes(id))) return false;
      let referenceTariff: number | undefined;
      for (const set of group.questionSets) {
        if (set.length !== group.requiredCount || set.some(id => !questionIds.has(id))) return false;
        const marks = set.reduce((total, id) => total + (blueprint.questions.find(question => question.id === id)?.marks ?? 0), 0);
        if (referenceTariff === undefined) referenceTariff = marks;
        else if (marks !== referenceTariff) return false;
      }
      for (const id of flattened) {
        if (assignedOptionalIds.has(id)) return false;
        assignedOptionalIds.add(id);
      }
      continue;
    }

    if (group.requiredCount > group.questionIds.length) return false;
    const withinGroup = new Set<string>();
    for (const id of group.questionIds) {
      if (!questionIds.has(id) || withinGroup.has(id) || assignedOptionalIds.has(id)) return false;
      withinGroup.add(id);
      assignedOptionalIds.add(id);
    }
  }
  return true;
}

/** Calculate the official paper tariff after accounting for required optional choices. */
export function getMockBlueprintMaximumMarks(blueprint: OriginalMockBlueprint): number {
  if (!hasValidOptionalGroups(blueprint)) return Number.NaN;
  const optionalIds = new Set((blueprint.optionalQuestionGroups ?? []).flatMap(group => group.questionIds));
  const compulsoryMarks = blueprint.questions
    .filter(question => !optionalIds.has(question.id))
    .reduce((total, question) => total + question.marks, 0);

  const optionalMarks = (blueprint.optionalQuestionGroups ?? []).reduce((total, group) => {
    if (group.questionSets?.length) {
      const firstSet = group.questionSets[0];
      return total + firstSet.reduce((setTotal, id) => setTotal + (blueprint.questions.find(question => question.id === id)?.marks ?? 0), 0);
    }
    const options = group.questionIds
      .map(id => blueprint.questions.find(question => question.id === id))
      .filter((question): question is OriginalMockQuestion => question !== undefined);
    if (options.length === 0) return Number.NaN;
    const tariff = options[0].marks;
    if (options.some(question => question.marks !== tariff)) return Number.NaN;
    return total + tariff * group.requiredCount;
  }, 0);

  return compulsoryMarks + optionalMarks;
}

/** Count the number of questions a candidate actually answers on the selected route. */
export function getMockBlueprintQuestionCount(blueprint: OriginalMockBlueprint): number {
  if (!hasValidOptionalGroups(blueprint)) return Number.NaN;
  const optionalIds = new Set((blueprint.optionalQuestionGroups ?? []).flatMap(group => group.questionIds));
  const compulsoryCount = blueprint.questions.filter(question => !optionalIds.has(question.id)).length;
  return compulsoryCount + (blueprint.optionalQuestionGroups ?? []).reduce((total, group) =>
    total + (group.questionSets?.[0]?.length ?? group.requiredCount), 0);
}

/** Return questions in paper order only when every optional group has a valid selection. */
export function selectMockBlueprintQuestions(
  blueprint: OriginalMockBlueprint,
  selections: Record<string, string[]>,
): OriginalMockQuestion[] | null {
  const groups = blueprint.optionalQuestionGroups ?? [];
  if (!hasValidOptionalGroups(blueprint)) return null;
  const allOptionalIds = new Set(groups.flatMap(group => group.questionIds));
  const selectedIds = new Set<string>();

  for (const group of groups) {
    const chosen = selections[group.id] ?? [];
    if (!Array.isArray(chosen)) return null;
    if (group.questionSets?.length) {
      const chosenSet = new Set(chosen);
      const matchingSet = group.questionSets.find(set => set.length === chosen.length && set.every(id => chosenSet.has(id)));
      if (!matchingSet || chosenSet.size !== chosen.length) return null;
      for (const id of matchingSet) selectedIds.add(id);
      continue;
    }
    const allowed = new Set(group.questionIds);
    if (!Number.isInteger(group.requiredCount) || chosen.length !== group.requiredCount) return null;
    if (new Set(chosen).size !== chosen.length || chosen.some(id => !allowed.has(id))) return null;
    for (const id of chosen) selectedIds.add(id);
  }

  return blueprint.questions.filter(question => !allOptionalIds.has(question.id) || selectedIds.has(question.id));
}
