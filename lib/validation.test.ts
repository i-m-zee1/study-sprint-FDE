import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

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

describe("validateCard", () => {
  it("rejects an empty front", () => {
    expect(validateCard("", "hola")).toEqual({
      ok: false,
      error: "Front is required",
    });
  });

  it("rejects a spaces-only front", () => {
    expect(validateCard("   ", "hola")).toEqual({
      ok: false,
      error: "Front is required",
    });
  });

  it("rejects an empty back", () => {
    expect(validateCard("hello", "")).toEqual({
      ok: false,
      error: "Back is required",
    });
  });

  it("rejects a spaces-only back", () => {
    expect(validateCard("hello", "   ")).toEqual({
      ok: false,
      error: "Back is required",
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard("a".repeat(201), "hola")).toEqual({
      ok: false,
      error: "Front must be 200 characters or less",
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("hello", "a".repeat(201))).toEqual({
      ok: false,
      error: "Back must be 200 characters or less",
    });
  });

  it("accepts a 200-character front and a 200-character back", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard(front, back)).toEqual({ ok: true, front, back });
  });

  it("shows the front error when both sides are invalid", () => {
    expect(validateCard("", "a".repeat(201))).toEqual({
      ok: false,
      error: "Front is required",
    });
  });

  it("trims front and back before checking and saving", () => {
    const front = "f".repeat(200);
    expect(validateCard(`  ${front}  `, "  hola  ")).toEqual({
      ok: true,
      front,
      back: "hola",
    });
  });
});
