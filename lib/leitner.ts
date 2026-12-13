const FIRST_BOX = 1;
const TOP_BOX = 5;

// Right → up one box (never past 5). Wrong → back to box 1 from any box.
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, TOP_BOX) : FIRST_BOX;
}

export type Shuffle = <T>(items: T[]) => T[];

// Lowest box first; same-box cards in the order `shuffle` returns.
export function orderForStudy<C extends { box: number }>(
  cards: C[],
  shuffle: Shuffle,
): C[] {
  // Shuffle a copy, then sort by box. Array sort is stable, so cards in the
  // same box keep the shuffled order. The caller's array is never touched.
  return shuffle([...cards]).sort((a, b) => a.box - b.box);
}

// Fisher–Yates: walk from the end, swapping each item with a random earlier one.
// Returns a new array; the one passed in is not changed.
export const shuffle: Shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

// How many cards sit in each box: index 0 is box 1, index 4 is box 5.
// Always five numbers, so empty boxes show as 0.
export function countByBox(cards: { box: number }[]): number[] {
  const counts = Array<number>(TOP_BOX).fill(0);
  for (const card of cards) counts[card.box - FIRST_BOX]++;
  return counts;
}
