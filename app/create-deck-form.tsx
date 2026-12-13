"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { buttonPrimary, errorText, input, label } from "./ui";

const initialState: CreateDeckState = { error: null, name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className={label}>
        New deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={`${input} sm:flex-1`}
        />
        <button
          type="submit"
          disabled={pending}
          className={buttonPrimary}
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className={errorText}>
        {state.error}
      </p>
    </form>
  );
}
