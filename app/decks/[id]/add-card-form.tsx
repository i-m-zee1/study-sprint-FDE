"use client";

import { useActionState } from "react";
import { addCard, type AddCardState } from "@/app/actions";

const initialState: AddCardState = { error: null, front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">Add a card</h2>
      <label htmlFor="card-front" className="text-sm font-medium">
        Front
      </label>
      <input
        id="card-front"
        name="front"
        type="text"
        defaultValue={state.front}
        placeholder="e.g. to eat"
        aria-invalid={state.error?.startsWith("Front") ? true : undefined}
        aria-describedby={state.error ? "card-error" : undefined}
        className="rounded border border-zinc-300 px-3 py-2"
      />
      <label htmlFor="card-back" className="text-sm font-medium">
        Back
      </label>
      <input
        id="card-back"
        name="back"
        type="text"
        defaultValue={state.back}
        placeholder="e.g. comer"
        aria-invalid={state.error?.startsWith("Back") ? true : undefined}
        aria-describedby={state.error ? "card-error" : undefined}
        className="rounded border border-zinc-300 px-3 py-2"
      />
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p id="card-error" aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
