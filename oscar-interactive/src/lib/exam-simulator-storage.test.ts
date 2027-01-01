import { describe, expect, it, vi } from "vitest";
import { readJsonSafely, writeJsonSafely } from "./exam-simulator-storage";

describe("Exam Simulator browser storage safety", () => {
  it("reads valid JSON and returns a fallback for empty, malformed or blocked storage", () => {
    const valid = { getItem: vi.fn(() => '{"attempts":2}') };
    expect(readJsonSafely(valid, "attempt", {})).toEqual({ attempts: 2 });
    expect(readJsonSafely({ getItem: () => null }, "attempt", {})).toEqual({});
    expect(readJsonSafely({ getItem: () => "not-json" }, "attempt", {})).toEqual({});
    expect(readJsonSafely({ getItem: () => { throw new Error("Storage blocked"); } }, "attempt", {})).toEqual({});
  });

  it("writes JSON and reports storage or serialization failures without throwing", () => {
    const setItem = vi.fn();
    expect(writeJsonSafely({ setItem }, "attempt", { submitted: true })).toBe(true);
    expect(setItem).toHaveBeenCalledWith("attempt", '{"submitted":true}');
    expect(writeJsonSafely({ setItem: () => { throw new Error("Quota exceeded"); } }, "attempt", {})).toBe(false);
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(writeJsonSafely({ setItem }, "attempt", circular)).toBe(false);
    expect(writeJsonSafely({ setItem }, "attempt", undefined)).toBe(false);
  });
});
