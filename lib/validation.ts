export type DeckNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

const DECK_NAME_MAX = 80;

export function validateDeckName(name: string): DeckNameResult {
  const trimmed = name.trim();
  if (trimmed === "") return { ok: false, error: "Deck name is required" };
  if (trimmed.length > DECK_NAME_MAX) {
    return { ok: false, error: "Deck name must be 80 characters or less" };
  }
  return { ok: true, name: trimmed };
}

export type CardResult =
  | { ok: true; front: string; back: string }
  | { ok: false; error: string };

const CARD_SIDE_MAX = 200;

export function validateCard(front: string, back: string): CardResult {
  const trimmedFront = front.trim();
  if (trimmedFront === "") return { ok: false, error: "Front is required" };
  if (trimmedFront.length > CARD_SIDE_MAX) {
    return { ok: false, error: "Front must be 200 characters or less" };
  }
  const trimmedBack = back.trim();
  if (trimmedBack === "") return { ok: false, error: "Back is required" };
  if (trimmedBack.length > CARD_SIDE_MAX) {
    return { ok: false, error: "Back must be 200 characters or less" };
  }
  return { ok: true, front: trimmedFront, back: trimmedBack };
}
