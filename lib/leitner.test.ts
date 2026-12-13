import { describe, expect, it } from "vitest";
import { countByBox, nextBox, orderForStudy, shuffle } from "./leitner";

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

const keepOrder = <T>(items: T[]): T[] => [...items];

describe("orderForStudy", () => {
  it("puts the box-1 card first when cards are in boxes 3, 1 and 2", () => {
    const cards = [
      { id: "c", box: 3 },
      { id: "a", box: 1 },
      { id: "b", box: 2 },
    ];
    expect(orderForStudy(cards, keepOrder)[0]).toEqual({ id: "a", box: 1 });
  });

  it("orders same-box cards as the shuffle returns them, each card once", () => {
    const reverse = <T>(items: T[]): T[] => [...items].reverse();
    const cards = [
      { id: "x1", box: 2 },
      { id: "y1", box: 1 },
      { id: "x2", box: 2 },
      { id: "y2", box: 1 },
      { id: "x3", box: 2 },
    ];
    const ids = orderForStudy(cards, reverse).map((card) => card.id);
    expect(ids).toEqual(["y2", "y1", "x3", "x2", "x1"]);
  });

  it("does not change the array it is given", () => {
    const sameArray = <T>(items: T[]): T[] => items;
    const cards = [
      { id: "c", box: 3 },
      { id: "a", box: 1 },
      { id: "b", box: 2 },
    ];
    const before = structuredClone(cards);
    orderForStudy(cards, sameArray);
    expect(cards).toEqual(before);
  });
});

describe("shuffle", () => {
  it("returns every item exactly once", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    const result = shuffle(items);
    expect([...result].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("does not change the array it is given", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    shuffle(items);
    expect(items).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});

describe("countByBox", () => {
  it("counts cards in boxes 1, 1, 3 and 5 as [2, 0, 1, 0, 1]", () => {
    const cards = [{ box: 1 }, { box: 1 }, { box: 3 }, { box: 5 }];
    expect(countByBox(cards)).toEqual([2, 0, 1, 0, 1]);
  });

  it("returns five zeros for a deck with no cards", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("always lists all five boxes, even when only one is used", () => {
    expect(countByBox([{ box: 4 }, { box: 4 }])).toEqual([0, 0, 0, 2, 0]);
  });
});
