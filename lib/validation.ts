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
