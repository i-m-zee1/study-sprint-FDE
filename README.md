# StudySprint

[![Tests](https://github.com/i-m-zee1/study-sprint-FDE/actions/workflows/test.yml/badge.svg)](https://github.com/i-m-zee1/study-sprint-FDE/actions/workflows/test.yml)

StudySprint is a small flashcard app. You create a deck, add cards (a question on the front, an answer on the back), and study them. When you get a card right it moves up a "box" and comes back later; when you get it wrong it goes back to box 1, so the cards you struggle with come up first.

**Live app:** https://studysprint-henna-eta.vercel.app/

## What it does

- **Decks:** create a deck and see all decks, newest first.
- **Cards:** add cards to a deck and see each card with its box, oldest first. Front and back are required, trimmed, and at most 200 characters (checked on the server).
- **Box counts:** the deck page shows how many cards are in each box, e.g. "Box 1 · 3".
- **Study:** one pass through the deck. Tap the card to see the answer, then press "Got it" or "Missed it". The session ends with "Session complete — X right, Y missed" and a "Study again" button.
- Works on a phone; no login, no paid services.

## Leitner boxes

Every card is in a box from 1 to 5. New cards start in box 1.

- **Got it:** up one box, never past box 5.
- **Missed it:** back to box 1, from any box.
- **Study order:** lowest box first; cards in the same box come in random order.

The rules are pure functions in `lib/leitner.ts` (`nextBox`, `orderForStudy`, `shuffle`, and `countByBox` for the per-box counts).

## Stack

Next.js (App Router, TypeScript), Tailwind CSS, Supabase Postgres, Vitest. Deployed on Vercel. All database access happens on the server; the Supabase secret key never reaches the browser.

## Run it locally

1. Install dependencies: `npm install`
2. Create the tables in a Supabase project with the SQL in [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) (Data model section).
3. Create `.env.local` in the project root with your own values (this file is git-ignored and must never be committed):

   ```
   SUPABASE_URL=...
   SUPABASE_SECRET_KEY=...
   ```

4. Start the app: `npm run dev`, then open http://localhost:3000

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the unit tests (Vitest) |
| `npm run lint` | Lint the code |
| `npm run build` | Production build |

## Tests

27 unit tests cover the two pure modules: Leitner rules (`lib/leitner.test.ts`, 12 tests) and input validation (`lib/validation.test.ts`, 15 tests). They were written test-first and run on every push through GitHub Actions. Pages and server actions are checked by hand locally and on the live URL.

## How it was built

- **PRD:** [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) (user stories, acceptance criteria, data model, out of scope)
- **Tickets:** [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/) (six vertical slices, one branch each: `ticket-1` … `ticket-6`)
- **Build log:** [`BUILD_LOG.md`](BUILD_LOG.md) (every prompt, plan, review, commit and the reflection)
- **Screenshots:** [`screenshots/`](screenshots/) (`npm test` passing, `git log --oneline`)
