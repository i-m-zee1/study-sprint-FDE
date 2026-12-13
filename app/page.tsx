import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getSupabase } from "@/lib/supabase";
import { CreateDeckForm } from "./create-deck-form";
import { errorText, page, quietText } from "./ui";

type Deck = { id: string; name: string };

export default function Home() {
  return (
    <main className={page}>
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">StudySprint</h1>
        <p className={quietText}>
          Flashcards that bring the ones you miss back first.
        </p>
      </header>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Your decks</h2>
        <Suspense fallback={<p className={quietText}>Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

async function DeckList() {
  // Wait for a real request so the list is never prerendered at build time.
  await connection();
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className={errorText}>Couldn&apos;t load decks — try again.</p>;
  }

  const decks: Deck[] = data ?? [];
  if (decks.length === 0) {
    return (
      <p className={quietText}>
        No decks yet — create your first one above to get started.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center py-3 text-lg font-bold hover:text-accent"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
