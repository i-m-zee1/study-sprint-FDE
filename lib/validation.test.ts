import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("rejects a spaces-only name", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it('saves "  Spanish  " as "Spanish"', () => {
    expect(validateDeckName("  Spanish  ")).toEqual({
      ok: true,
      name: "Spanish",
    });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or less",
    });
  });

  it("accepts an 80-character name", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, name });
  });
});
