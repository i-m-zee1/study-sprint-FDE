"use client";

import { useActionState, useState } from "react";
import { deleteDeck, type DeleteDeckState } from "@/app/actions";
import { buttonDanger, buttonDangerSolid, buttonSecondary, errorText } from "@/app/ui";

const initialState: DeleteDeckState = { error: null };

// Two steps: "Delete deck" only asks; "Yes, delete deck" actually deletes.
export function DeleteDeckButton({
  deckId,
  deckName,
  cardCount,
}: {
  deckId: string;
  deckName: string;
  cardCount: number;
}) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(
    deleteDeck.bind(null, deckId),
    initialState,
  );

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`${buttonDanger} w-full sm:w-auto sm:self-start`}
      >
        Delete deck
      </button>
    );
  }

  const cards = cardCount === 1 ? "1 card" : `${cardCount} cards`;

  return (
    <form
      action={formAction}
      role="alertdialog"
      aria-labelledby="delete-question"
      className="flex flex-col gap-3 rounded-lg border-2 border-error p-4"
    >
      <p id="delete-question" className="font-bold">
        Delete &ldquo;{deckName}&rdquo; and its {cards}? This can&apos;t be undone.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="submit" disabled={pending} className={buttonDangerSolid}>
          {pending ? "Deleting…" : "Yes, delete deck"}
        </button>
        <button
          type="button"
          autoFocus
          disabled={pending}
          onClick={() => setConfirming(false)}
          className={buttonSecondary}
        >
          Cancel
        </button>
      </div>
      <p aria-live="polite" className={errorText}>
        {state.error}
      </p>
    </form>
  );
}
