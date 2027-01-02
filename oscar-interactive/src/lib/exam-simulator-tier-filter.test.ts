import { describe, expect, it } from "vitest";
import { filterMockBlueprintsForTier } from "./exam-simulator-tier-filter";

const papers = [
  { id: "foundation", tier: "Foundation" },
  { id: "higher", tier: "Higher" },
  { id: "mixed", tier: "Not applicable" },
];

describe("filterMockBlueprintsForTier", () => {
  it("shows only the selected tier for tiered GCSE subjects", () => {
    expect(filterMockBlueprintsForTier(papers, { requiresTier: true, selectedTier: "Foundation" })).toEqual([papers[0]]);
    expect(filterMockBlueprintsForTier(papers, { requiresTier: true, selectedTier: "Higher" })).toEqual([papers[1]]);
  });

  it("does not present mixed-difficulty papers as tier-specific mocks", () => {
    expect(filterMockBlueprintsForTier(papers, { requiresTier: true, selectedTier: "Higher" })).not.toContain(papers[2]);
  });

  it("retains non-tiered papers for qualifications without a tier selector", () => {
    expect(filterMockBlueprintsForTier(papers, { requiresTier: false, selectedTier: "Not applicable" })).toEqual([papers[2]]);
  });
});
