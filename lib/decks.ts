import "server-only";
import { notFound } from "next/navigation";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string };
export type Card = { id: string; front: string; back: string; box: number };

// Postgres error for text that isn't a valid uuid, e.g. /decks/abc.
const INVALID_UUID = "22P02";

// Loads a deck, or shows the 404 page if the id is unknown or malformed.
export async function getDeckOrNotFound(id: string): Promise<Deck> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();

  if (error?.code === INVALID_UUID) notFound();
  if (error) throw new Error(`Loading deck failed: ${error.message}`);
  if (!data) notFound();
  return data;
}

// A deck's cards, oldest first. Returns null if loading failed.
export async function getCards(deckId: string): Promise<Card[] | null> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Loading cards failed:", error.message);
    return null;
  }
  return data ?? [];
}
