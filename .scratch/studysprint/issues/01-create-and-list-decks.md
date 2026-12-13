# 01: Create and list decks

**What to build:** A student opens the home page, types a deck name, submits, and sees the new deck at the top of the deck list without refreshing. With no decks yet, the page shows a friendly empty-state message. Each deck name links to its deck page. This ticket also sets up the project (Next.js App Router + TypeScript, Tailwind, Vitest) and the server-only Supabase module, which later tickets use.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Project scaffolded without overwriting the existing `.gitignore`, `CLAUDE.md`, `docs/` or `.scratch/`; `npm test`, `npm run lint` and `npm run build` all run
- [ ] Supabase client built only from `process.env.SUPABASE_URL` and `process.env.SUPABASE_SECRET_KEY`, imported only by server code (server components / server actions), never by a client component (AC28)
- [ ] `validateDeckName` written test-first: trims the name; empty or spaces-only → "Deck name is required"; 81 characters → "Deck name must be 80 characters or less"; 80 characters accepted; "  Spanish  " saved as "Spanish" (AC3, AC4, AC5)
- [ ] `createDeck` server action validates on the server before saving; nothing is saved on a validation error, and the error is shown next to the form
- [ ] Home page lists decks newest first (AC2) and shows an empty-state message when there are none (AC6)
- [ ] Home page renders dynamically and is revalidated after a deck is created, so a new deck appears without a manual refresh (AC1, local)
- [ ] Duplicate deck names are allowed
- [ ] `npm run build` passes before merging

## Comments
