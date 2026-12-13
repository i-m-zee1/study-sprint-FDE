"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";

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
