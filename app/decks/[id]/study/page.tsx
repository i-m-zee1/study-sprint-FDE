import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getCards, getDeckOrNotFound } from "@/lib/decks";
import { orderForStudy, shuffle } from "@/lib/leitner";
import { backLink, errorText, quietText, studyPage } from "@/app/ui";
import { StudySession } from "./study-session";

export default function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className={studyPage}>
      {/* params are runtime data, so everything that reads them streams in. */}
      <Suspense fallback={<p className={quietText}>Loading session…</p>}>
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
      <div className="flex flex-col gap-1">
        <Link href={`/decks/${deck.id}`} className={backLink}>
          ← Back to deck
        </Link>
        <h1 className="text-xl font-bold">Studying {deck.name}</h1>
      </div>
      {cards === null ? (
        <p className={errorText}>Couldn&apos;t load cards — try again.</p>
      ) : cards.length === 0 ? (
        <p className={quietText}>
          This deck has no cards yet.{" "}
          <Link
            href={`/decks/${deck.id}`}
            className="font-bold text-accent underline underline-offset-4"
          >
            Add some on the deck page
          </Link>
          .
        </p>
      ) : (
        <StudySession
          deckId={deck.id}
          cards={orderForStudy(cards, shuffle)}
        />
      )}
    </>
  );
}
