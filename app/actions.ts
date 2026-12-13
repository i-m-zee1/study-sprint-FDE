"use server";

import { revalidatePath } from "next/cache";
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
