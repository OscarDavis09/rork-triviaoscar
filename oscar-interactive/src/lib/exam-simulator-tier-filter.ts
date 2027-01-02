/** Keep full mock papers aligned with the tier selected by a GCSE student. */
export function filterMockBlueprintsForTier<T extends { tier: string }>(
  blueprints: readonly T[],
  options: { requiresTier: boolean; selectedTier: string },
): T[] {
  const { requiresTier, selectedTier } = options;
  return blueprints.filter((blueprint) =>
    requiresTier
      ? blueprint.tier === selectedTier
      : blueprint.tier === "Not applicable" || blueprint.tier === selectedTier,
  );
}
