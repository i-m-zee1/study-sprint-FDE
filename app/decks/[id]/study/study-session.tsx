"use client";

import Link from "next/link";
import { useState } from "react";
import { recordAnswer } from "@/app/actions";
import {
  buttonPrimary,
  buttonPrimaryLarge,
  buttonSecondary,
  buttonSecondaryLarge,
  errorText,
} from "@/app/ui";
import { FlashCard } from "./flash-card";

type StudyCard = { id: string; front: string; back: string };

// One pass through the cards, already in study order from the server.
// Session state lives only in this component's memory.
export function StudySession({
  deckId,
  cards,
}: {
  deckId: string;
  cards: StudyCard[];
}) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rightCount, setRightCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);

  if (index >= cards.length) {
    return (
      <section className="index-card flex flex-col items-center gap-8 px-6 pt-20 pb-8 text-center sm:px-10">
        <p className="text-3xl leading-tight font-bold sm:text-4xl">
          Session complete — {rightCount} right, {missedCount} missed
        </p>
        <div className="grid w-full grid-cols-1 gap-3 sm:w-auto sm:grid-cols-2">
          {/* A full reload makes the server re-order the cards by their new boxes. */}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={buttonPrimary}
          >
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className={buttonSecondary}>
            Back to deck
          </Link>
        </div>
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
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p className="self-end text-sm font-bold text-muted">
          {index + 1} / {cards.length}
        </p>
        <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-rule">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: `${(index / cards.length) * 100}%` }}
          />
        </div>
      </div>
      {/* key: each new card mounts face up, so it never animates back. */}
      <FlashCard
        key={card.id}
        front={card.front}
        back={card.back}
        flipped={flipped}
        onFlip={() => setFlipped(true)}
      />
      <p aria-live="polite" className={`${errorText} text-center`}>
        {error}
      </p>
      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => answer(false)}
            disabled={saving}
            className={buttonSecondaryLarge}
          >
            Missed it
          </button>
          <button
            type="button"
            onClick={() => answer(true)}
            disabled={saving}
            className={buttonPrimaryLarge}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className={buttonPrimaryLarge}
        >
          Show answer
        </button>
      )}
    </section>
  );
}
