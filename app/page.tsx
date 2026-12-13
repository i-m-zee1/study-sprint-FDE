import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getSupabase } from "@/lib/supabase";
import { CreateDeckForm } from "./create-deck-form";

type Deck = { id: string; name: string };

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <h1 className="text-3xl font-semibold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-zinc-500">Loading decks…</p>}>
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
    return <p className="text-red-600">Couldn&apos;t load decks — try again.</p>;
  }

  const decks: Deck[] = data ?? [];
  if (decks.length === 0) {
    return (
      <p className="text-zinc-500">
        No decks yet — create your first one above to get started.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="underline">
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
