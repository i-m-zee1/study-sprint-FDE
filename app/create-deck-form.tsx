"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null, name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-zinc-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
