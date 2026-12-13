import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getCards, getDeckOrNotFound } from "@/lib/decks";
import { orderForStudy, shuffle } from "@/lib/leitner";
import { StudySession } from "./study-session";

export default function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      {/* params are runtime data, so everything that reads them streams in. */}
      <Suspense fallback={<p className="text-zinc-500">Loading session…</p>}>
        {params.then(({ id }) => (
          <StudyContent id={id} />
        ))}
      </Suspense>
    </main>
  );
}

async function StudyContent({ id }: { id: string }) {
  // A new random order on every request, so refreshing starts a fresh session.
  await connection();
  const deck = await getDeckOrNotFound(id);
  const cards = await getCards(deck.id);

  return (
    <>
      <Link href={`/decks/${deck.id}`} className="text-sm underline">
        ← Back to deck
      </Link>
      <h1 className="text-3xl font-semibold">Studying: {deck.name}</h1>
      {cards === null ? (
        <p className="text-red-600">Couldn&apos;t load cards — try again.</p>
      ) : cards.length === 0 ? (
        <p className="text-zinc-500">
          This deck has no cards yet.{" "}
          <Link href={`/decks/${deck.id}`} className="underline">
            Add some on the deck page
          </Link>
          .
        </p>
      ) : (
        <StudySession cards={orderForStudy(cards, shuffle)} />
      )}
    </>
  );
}
