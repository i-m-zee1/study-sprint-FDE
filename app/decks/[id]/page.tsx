import Link from "next/link";
import { Suspense } from "react";
import { getCards, getDeckOrNotFound, type Card } from "@/lib/decks";
import { AddCardForm } from "./add-card-form";

export default function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <Link href="/" className="text-sm underline">
        ← All decks
      </Link>
      {/* params are runtime data, so everything that reads them streams in. */}
      <Suspense fallback={<p className="text-zinc-500">Loading deck…</p>}>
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
      <h1 className="text-3xl font-semibold">{deck.name}</h1>
      {/* No study session for an empty deck. */}
      {hasCards && (
        <Link
          href={`/decks/${deck.id}/study`}
          className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Study this deck
        </Link>
      )}
      <CardList cards={cards} />
      <AddCardForm deckId={deck.id} />
    </>
  );
}

function CardList({ cards }: { cards: Card[] | null }) {
  if (cards === null) {
    return <p className="text-red-600">Couldn&apos;t load cards — try again.</p>;
  }

  if (cards.length === 0) {
    return (
      <p className="text-zinc-500">No cards yet — add your first one below.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex items-start justify-between gap-4 rounded border border-zinc-200 px-3 py-2"
        >
          <div className="flex flex-col">
            <span className="font-medium">{card.front}</span>
            <span className="text-zinc-600">{card.back}</span>
          </div>
          <span className="shrink-0 text-sm text-zinc-500">Box {card.box}</span>
        </li>
      ))}
    </ul>
  );
}
