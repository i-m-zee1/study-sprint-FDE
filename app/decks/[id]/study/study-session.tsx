"use client";

import { useState } from "react";
import { recordAnswer } from "@/app/actions";

type StudyCard = { id: string; front: string; back: string };

// One pass through the cards, already in study order from the server.
// Session state lives only in this component's memory.
export function StudySession({ cards }: { cards: StudyCard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rightCount, setRightCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <p className="text-xl font-semibold">
          Session complete — {rightCount} right, {missedCount} missed
        </p>
        {/* A full reload makes the server re-order the cards by their new boxes. */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Study again
        </button>
      </section>
    );
  }

  const card = cards[index];

  async function answer(correct: boolean) {
    setSaving(true);
    setError(null);
    const result = await recordAnswer(card.id, correct).catch(() => ({
      ok: false,
    }));
    setSaving(false);
    if (!result.ok) {
      // Stay on the same card so the answer can be sent again.
      setError("Couldn't save — try again");
      return;
    }
    // Count only answers that were saved, so a retry never counts twice.
    if (correct) setRightCount((n) => n + 1);
    else setMissedCount((n) => n + 1);
    setFlipped(false);
    setIndex(index + 1);
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-zinc-500">
        {index + 1} / {cards.length}
      </p>
      <div className="flex flex-col gap-3 rounded border border-zinc-200 p-6">
        <p className="text-xl font-medium">{card.front}</p>
        {flipped && <p className="text-xl text-zinc-600">{card.back}</p>}
      </div>
      {flipped ? (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => answer(true)}
            disabled={saving}
            className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer(false)}
            disabled={saving}
            className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className="text-sm text-red-600">
        {error}
      </p>
    </section>
  );
}
