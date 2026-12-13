import Link from "next/link";
import { Suspense } from "react";
import { getCards, getDeckOrNotFound, type Card } from "@/lib/decks";
import { countByBox } from "@/lib/leitner";
import {
  backLink,
  buttonPrimary,
  errorText,
  page,
  quietText,
} from "@/app/ui";
import { AddCardForm } from "./add-card-form";
import { DeleteDeckButton } from "./delete-deck-button";

export default function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className={page}>
      <Link href="/" className={backLink}>
        ← All decks
      </Link>
      {/* params are runtime data, so everything that reads them streams in. */}
      <Suspense fallback={<p className={quietText}>Loading deck…</p>}>
        {params.then(({ id }) => (
          <DeckContent id={id} />
        ))}
      </Suspense>
    </main>
  );
}

async function DeckContent({ id }: { id: string }) {
  const deck = await getDeckOrNotFound(id);
  const cards = await getCards(deck.id);
  const hasCards = cards !== null && cards.length > 0;

  return (
    <>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-4xl font-bold tracking-tight">{deck.name}</h1>
        {/* No study session for an empty deck. */}
        {hasCards && (
          <Link
            href={`/decks/${deck.id}/study`}
            className={`${buttonPrimary} w-full shrink-0 sm:w-auto`}
          >
            Study this deck
          </Link>
        )}
      </header>
      {hasCards && <BoxCounts cards={cards} />}
      <CardList cards={cards} />
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3 border-t border-rule pt-6">
        <DeleteDeckButton
          deckId={deck.id}
          deckName={deck.name}
          cardCount={cards?.length ?? 0}
        />
      </section>
    </>
  );
}

// How many cards are in each Leitner box, e.g. "Box 1 · 3".
function BoxCounts({ cards }: { cards: Card[] }) {
  return (
    <ul aria-label="Cards per box" className="flex flex-wrap gap-2">
      {countByBox(cards).map((count, i) => (
        <li
          key={i}
          className="rounded-full bg-accent/10 px-3 py-1 text-sm font-bold text-accent"
        >
          Box {i + 1} · {count}
        </li>
      ))}
    </ul>
  );
}

function CardList({ cards }: { cards: Card[] | null }) {
  if (cards === null) {
    return <p className={errorText}>Couldn&apos;t load cards — try again.</p>;
  }

  if (cards.length === 0) {
    return (
      <p className={quietText}>No cards yet — add your first one below.</p>
    );
  }

  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {cards.map((card) => (
        <li key={card.id} className="flex items-start justify-between gap-4 py-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="font-bold">{card.front}</span>
            <span className="text-muted">{card.back}</span>
          </div>
          <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-sm font-bold text-accent">
            Box {card.box}
          </span>
        </li>
      ))}
    </ul>
  );
}
