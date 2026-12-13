"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { nextBox } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase";
import { validateCard, validateDeckName } from "@/lib/validation";

// `name` echoes what was typed so the form keeps it after a validation error.
export type CreateDeckState = { error: string | null; name: string };

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const typed = typeof raw === "string" ? raw : "";
  const result = validateDeckName(typed);
  if (!result.ok) return { error: result.error, name: typed };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: result.name });
  if (error) {
    console.error("createDeck failed:", error.message);
    return { error: "Couldn't save the deck — try again", name: typed };
  }

  revalidatePath("/");
  return { error: null, name: "" };
}

// `front` and `back` echo what was typed so the form keeps them after an error.
export type AddCardState = { error: string | null; front: string; back: string };

export async function addCard(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const rawFront = formData.get("front");
  const rawBack = formData.get("back");
  const front = typeof rawFront === "string" ? rawFront : "";
  const back = typeof rawBack === "string" ? rawBack : "";
  const result = validateCard(front, back);
  if (!result.ok) return { error: result.error, front, back };

  // box is left out: the database default puts every new card in box 1.
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: result.front, back: result.back });
  if (error) {
    console.error("addCard failed:", error.message);
    return { error: "Couldn't save the card — try again", front, back };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: null, front: "", back: "" };
}

export type RecordAnswerResult = { ok: boolean };

// Reads the card's current box, works out the new one with nextBox, then saves
// it straight away (two steps: a read, then an update).
export async function recordAnswer(
  cardId: string,
  correct: boolean,
): Promise<RecordAnswerResult> {
  // Called from the browser, so check the types on the server.
  if (typeof cardId !== "string" || typeof correct !== "boolean") {
    return { ok: false };
  }

  const supabase = getSupabase();
  const { data: card, error: readError } = await supabase
    .from("cards")
    .select("box, deck_id")
    .eq("id", cardId)
    .maybeSingle();
  if (readError || !card) {
    console.error("recordAnswer read failed:", readError?.message ?? "no card");
    return { ok: false };
  }

  const { error } = await supabase
    .from("cards")
    .update({ box: nextBox(card.box, correct) })
    .eq("id", cardId);
  if (error) {
    console.error("recordAnswer save failed:", error.message);
    return { ok: false };
  }

  revalidatePath(`/decks/${card.deck_id}`);
  return { ok: true };
}

export type DeleteDeckState = { error: string | null };

// Deletes a deck after the user has confirmed. Its cards go too, because
// cards.deck_id is "on delete cascade". On success, back to the home page.
export async function deleteDeck(deckId: string): Promise<DeleteDeckState> {
  // Called from the browser, so check the type on the server.
  if (typeof deckId !== "string" || deckId === "") {
    return { error: "Couldn't delete the deck — try again" };
  }

  const { error } = await getSupabase().from("decks").delete().eq("id", deckId);
  if (error) {
    console.error("deleteDeck failed:", error.message);
    return { error: "Couldn't delete the deck — try again" };
  }

  revalidatePath("/");
  redirect("/"); // throws, so it must stay outside any try/catch
}
