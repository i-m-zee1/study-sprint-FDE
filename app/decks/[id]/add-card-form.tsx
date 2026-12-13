"use client";

import { useActionState } from "react";
import { addCard, type AddCardState } from "@/app/actions";
import { buttonPrimary, errorText, input, label } from "@/app/ui";

const initialState: AddCardState = { error: null, front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2 pt-2">
      <h2 className="mb-2 text-xl font-bold">Add a card</h2>
      <label htmlFor="card-front" className={label}>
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
        className={input}
      />
      <label htmlFor="card-back" className={`${label} mt-2`}>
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
        className={input}
      />
      {/* The error sits right under the fields it is about. */}
      <p id="card-error" aria-live="polite" className={errorText}>
        {state.error}
      </p>
      <button
        type="submit"
        disabled={pending}
        className={`${buttonPrimary} w-full sm:w-auto sm:self-start`}
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}
