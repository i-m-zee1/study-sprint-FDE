import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getSupabase } from "@/lib/supabase";
import { AddCardForm } from "./add-card-form";

type Card = { id: string; front: string; back: string; box: number };

// Postgres error for text that isn't a valid uuid, e.g. /decks/abc.
const INVALID_UUID = "22P02";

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
  const { data: deck, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();

  if (error?.code === INVALID_UUID) notFound();
  if (error) throw new Error(`Loading deck failed: ${error.message}`);
  if (!deck) notFound();

  return (
    <>
      <h1 className="text-3xl font-semibold">{deck.name}</h1>
      <CardList deckId={deck.id} />
      <AddCardForm deckId={deck.id} />
    </>
  );
}

async function CardList({ deckId }: { deckId: string }) {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Loading cards failed:", error.message);
    return <p className="text-red-600">Couldn&apos;t load cards — try again.</p>;
  }

  const cards: Card[] = data ?? [];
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
