# StudySprint: PRD

Status: ready-for-agent

## Problem Statement

I'm a student with a lot of question-and-answer facts to learn. Paper flashcards get lost, and when I study them I waste time on cards I already know while the hard ones don't come up enough. I want a simple web app where I can keep my flashcards in decks and study them so that the cards I keep getting wrong come up first, and the ones I know well come up last. I don't want to sign up, pay, or learn a complicated tool.

## Solution

StudySprint is a small web app with no login. On the home page I create **decks** (for example "Spanish verbs") and see all my decks. On a deck's page I add **cards**, each with a **front** (question) and a **back** (answer), and see every card with the **box** it is in. When I press "Study this deck", I get a **study session**: one pass through every card in the deck. Each card shows its front; I flip it to see the back, then press "Got it" or "Missed it". This moves the card between **Leitner boxes** (1 to 5): a correct answer moves it up one box, a wrong answer sends it back to box 1. Cards in lower boxes are shown first, so the cards I struggle with come up first in every session. At the end I see "Session complete — X right, Y missed" and can press "Study again".

## User Stories

### Decks

1. As a student, I want to create a deck by typing a name, so that I can group cards by topic.
2. As a student, I want to see all my decks on the home page, so that I can pick which one to work on.
3. As a student, I want the newest deck to appear first in the list, so that what I just created is easy to find.
4. As a student, I want to open a deck by clicking its name, so that I can see and add its cards.
5. As a student, I want to see "Deck name is required" if I submit an empty (or spaces-only) deck name, so that I don't create a nameless deck.
6. As a student, I want to see "Deck name must be 80 characters or less" if my name is too long, so that names stay readable.
7. As a student, I want leading and trailing spaces in a deck name removed, so that " Spanish " and "Spanish" are saved the same way.
8. As a student, I want to be allowed to create two decks with the same name, so that I'm never blocked by a naming rule I don't care about.
9. As a student, I want the new deck to show up in the list right after I create it (also on the deployed site), so that I know it was saved.
10. As a student, I want to see a friendly message when there are no decks yet, so that I know what to do first.

### Cards

11. As a student, I want to add a card with a front and a back on the deck page, so that I can build up the deck.
12. As a student, I want to see "Front is required" if the front is empty or only spaces, so that I don't save a card with no question.
13. As a student, I want to see "Back is required" if the back is empty or only spaces, so that I don't save a card with no answer.
14. As a student, I want to see "Front must be 200 characters or less" if the front is too long, so that cards stay short enough to study.
15. As a student, I want to see "Back must be 200 characters or less" if the back is too long, so that answers stay short enough to study.
16. As a student, I want the front and back trimmed before they are checked and saved, so that stray spaces don't count.
17. As a student, I want to see every card on the deck page with its front, back and current box, so that I can see my progress.
18. As a student, I want the card list ordered oldest first, so that it reads in the order I wrote the cards.
19. As a student, I want a new card to start in box 1, so that it is treated as not yet learned.
20. As a student, I want the new card to appear in the list right after I add it, so that I know it was saved.
21. As a student, I want to be allowed to add duplicate cards, so that I'm never blocked by a rule I don't care about.
22. As a student, I want to see a 404 page if I open a deck that doesn't exist, so that a bad link doesn't crash the app.
23. As a student, I want a link back to the home page from the deck page, so that I can switch decks.

### Study

24. As a student, I want a "Study this deck" button on the deck page, so that I can start a session.
25. As a student, I want the "Study this deck" button hidden when the deck has no cards, so that I can't start an empty session.
26. As a student, I want to see "This deck has no cards yet" with a link back to the deck if I open the study page of an empty deck, so that I know why there is nothing to study.
27. As a student, I want each card in a session to show only its front at first, so that I can try to recall the answer.
28. As a student, I want to flip the card to see the back, so that I can check my answer.
29. As a student, I want "Got it" and "Missed it" buttons only after I flip, so that I judge myself after seeing the answer.
30. As a student, I want "Got it" to move the card up one box, so that cards I know come up later.
31. As a student, I want a card in box 5 to stay in box 5 when I get it right, so that the box never goes past the top.
32. As a student, I want "Missed it" to send the card back to box 1 from any box, so that cards I forget get practised again soon.
33. As a student, I want my answer saved as soon as I press the button, so that I don't lose progress if I leave mid-session.
34. As a student, I want cards in lower boxes shown before cards in higher boxes, so that the cards I struggle with come first.
35. As a student, I want cards in the same box shown in a random order, so that I learn the answers rather than memorising the sequence.
36. As a student, I want each card shown exactly once per session, so that a session has a clear end.
37. As a student, I want to see which card I'm on (for example "3 / 10"), so that I know how far I have to go.
38. As a student, I want to see "Couldn't save — try again" and stay on the same card if saving fails, so that I never lose an answer silently.
39. As a student, I want the session to end with "Session complete — X right, Y missed", so that I see how I did.
40. As a student, I want a "Study again" button at the end, so that I can start a new session with the updated box order.
41. As a student, I want a link back to the deck from the study page, so that I can stop at any time.
42. As a student, I want refreshing the page to simply start a fresh session, so that I'm never stuck in a broken half-session.

### Operator / developer

43. As the developer, I want all database access to happen on the server, so that the secret key never reaches the browser.
44. As the developer, I want input validated on the server before saving, so that bad data can't be saved by bypassing the form.
45. As the developer, I want the Leitner rules and validation rules in small pure modules, so that they can be tested without a database.
46. As the developer, I want the shuffle used by study ordering passed in, so that ordering tests are deterministic.
47. As the developer, I want the app deployed on Vercel with environment variables set there, so that anyone can use the live URL without me sharing keys.

## Acceptance Criteria

Each criterion is a checkable statement. **[T]** = covered by an automated Vitest test; **[M]** = checked by hand on `npm run dev` and the live Vercel URL.

### Decks
- AC1 [M] Submitting the create-deck form with name "Spanish verbs" adds "Spanish verbs" to the home-page list without a manual refresh, locally and on the deployed site.
- AC2 [M] The home-page deck list shows the newest deck first.
- AC3 [T] Submitting an empty or spaces-only deck name is rejected with "Deck name is required", and nothing is saved.
- AC4 [T] An 81-character deck name is rejected with "Deck name must be 80 characters or less"; an 80-character name is accepted.
- AC5 [T] A deck name of "  Spanish  " is saved as "Spanish".
- AC6 [M] With no decks, the home page shows an empty-state message instead of a blank list.
- AC7 [M] Clicking a deck name opens `/decks/[id]`; opening `/decks/<unknown id>` shows the 404 page.

### Cards
- AC8 [T] Saving a card with an empty or spaces-only front shows "Front is required", and nothing is saved.
- AC9 [T] Saving a card with an empty or spaces-only back shows "Back is required", and nothing is saved.
- AC10 [T] A 201-character front is rejected with "Front must be 200 characters or less".
- AC11 [T] A 201-character back is rejected with "Back must be 200 characters or less".
- AC12 [T] A 200-character front and a 200-character back are accepted.
- AC13 [T] When both front and back are invalid, the front error is shown.
- AC14 [T] Front and back are trimmed before they are checked and saved.
- AC15 [M] A saved card appears at the bottom of the deck's card list (oldest first) showing its front, back and "Box 1".
- AC16 [M] The same rules are enforced by the server action even if the browser form is bypassed.

### Study
- AC17 [M] The "Study this deck" button is hidden on a deck with no cards; opening its study page shows "This deck has no cards yet" with a link back to the deck.
- AC18 [M] Each card first shows only its front; "Got it" and "Missed it" appear only after flipping to the back.
- AC19 [T] A card in box 2 answered correctly moves to box 3.
- AC20 [T] A card in box 5 answered correctly stays in box 5.
- AC21 [T] A card in box 4 answered wrong goes to box 1.
- AC22 [T] Given cards in boxes 3, 1 and 2, the first card in the study order is the box-1 card.
- AC23 [T] Cards in the same box appear in the order returned by the injected shuffle, and every card appears exactly once.
- AC24 [T] `orderForStudy` does not change the array it is given.
- AC25 [M] After pressing "Got it" or "Missed it", the new box is saved immediately (visible on the deck page) and the next card appears; a progress label such as "3 / 10" is shown.
- AC26 [M] If saving fails, "Couldn't save — try again" is shown and the same card stays on screen.
- AC27 [M] After the last card, "Session complete — X right, Y missed" is shown with the correct counts and a "Study again" button that starts a new session.

### Security and deploy
- AC28 [M] The Supabase secret key appears only in server code; no client component imports the Supabase module, and no key appears in the browser's network requests or page source.
- AC29 [M] `.env.local` is never committed; `git log` and the GitHub repo contain no keys.
- AC30 [M] On the live Vercel URL a user can create a deck, add cards and complete a study session.

## Implementation Decisions

### Pages (App Router)

- `/` (home): deck list (newest first) and a "create deck" form. Must render dynamically (not statically cached at build time), and the list is revalidated after a deck is created, so new decks appear on the deployed site.
- `/decks/[id]`: deck name, card list (oldest first: front, back, box), "add card" form, "Study this deck" button (hidden when there are no cards), link home. Unknown id → Next.js 404.
- `/decks/[id]/study`: the study session. Empty deck → "This deck has no cards yet" + link back to the deck. Unknown id → 404.

### Modules

- **Leitner module** (pure, no I/O):
  - `nextBox(box, correct)` → `correct ? min(box + 1, 5) : 1`. Boxes are integers 1–5.
  - `orderForStudy(cards, shuffle)` → a new array sorted by box ascending; cards with the same box are put in the order the `shuffle` function returns. `shuffle` is passed in; in the app it is a Fisher–Yates shuffle using `Math.random`, in tests it is a fixed function (e.g. identity or reverse). The input array is not mutated.
- **Validation module** (pure, no I/O):
  - `validateCard(front, back)` → trims both, returns either the cleaned values or an error message. Front is checked before back. Messages, exactly: "Front is required", "Back is required", "Front must be 200 characters or less", "Back must be 200 characters or less". 200 characters is allowed; 201 is rejected.
  - `validateDeckName(name)` → trims, returns the cleaned name or an error. Messages, exactly: "Deck name is required", "Deck name must be 80 characters or less". 80 allowed, 81 rejected.
- **Supabase server module**: creates the Supabase client from `process.env.SUPABASE_URL` and `process.env.SUPABASE_SECRET_KEY`. Imported only from server code (server components and server actions), never from client components.
- **Server actions**: `createDeck(name)`, `addCard(deckId, front, back)`, `recordAnswer(cardId, correct)`. Each validates on the server with the modules above before writing. `recordAnswer` reads the card's current box, computes `nextBox`, and saves it. Actions revalidate the affected page.
- **Study session UI** (client component): receives the deck's cards already ordered by `orderForStudy` from the server, keeps the session state (current index, flipped, right count, missed count) in memory only, and calls `recordAnswer` for each answer. On failure it shows "Couldn't save — try again" and stays on the card.

### Data model (Supabase Postgres; the assignment SQL)

- `decks`: `id` (uuid, primary key, default random), `name` (text, not null, check `char_length(name)` between 1 and 80), `created_at` (timestamptz, default now).
- `cards`: `id` (uuid, primary key, default random), `deck_id` (uuid, not null, references decks, on delete cascade), `front` (text, not null, check `char_length(front)` between 1 and 200), `back` (text, not null, check `char_length(back)` between 1 and 200), `box` (int, not null, default 1, check between 1 and 5), `created_at` (timestamptz, default now).

```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);

alter table decks enable row level security;
alter table cards enable row level security;
```
- Row Level Security is **on** for both tables with **no policies**: the public/anon key can read and write nothing; only the server, using the secret key, can.
- Database checks are a backstop; the server-side validation module is the source of the user-facing messages.
- No dates or scheduling columns: "comes back less often" is achieved only by box ordering.

### Leitner rules (exact)

| Situation | Result |
|---|---|
| New card | box 1 |
| Correct, box 1–4 | box + 1 |
| Correct, box 5 | stays box 5 |
| Wrong, any box | box 1 |
| Study order | box ascending; random within the same box |
| Session | every card in the deck shown exactly once |

## Testing Decisions

- A good test checks external behaviour through a module's public interface (inputs → outputs), not how it works inside. Tests must not depend on randomness, the database or the network.
- Seams (confirmed with the user): exactly two pure modules, tested with Vitest:
  - **Leitner module**: `nextBox` and `orderForStudy` (with an injected, deterministic shuffle).
  - **Validation module**: `validateCard` and `validateDeckName`.
- Required tests (minimum; ≥ 6 passing):
  1. box 2, correct → 3
  2. box 5, correct → 5
  3. box 4, wrong → 1
  4. cards in boxes 3, 1, 2 → the first card in the study order is the box-1 card
  5. empty front → "Front is required"
  6. 201-character back → rejected with "Back must be 200 characters or less"
- Additional useful tests: spaces-only fields count as empty; 200 characters accepted; values are trimmed; same-box cards follow the injected shuffle's order; `orderForStudy` doesn't mutate its input; deck name empty / 80 / 81 characters.
- Tests are written first (TDD), and are never deleted or weakened to make them pass.
- Server actions, Supabase and pages have no automated tests; they are checked by hand with `npm run dev` and on the live Vercel URL (create deck → add cards → study).
- Prior art: none yet (new repo); these will be the first tests.

## Out of Scope

- Login, accounts, multiple users, sharing decks.
- Editing or deleting decks and cards (delete deck with an "Are you sure?" prompt is a stretch goal only).
- Images, rich text, Markdown, import/export.
- Statistics, charts, streaks, reminders, due dates or spaced-repetition scheduling by time.
- Card counts on the deck list (stretch).
- Saving a session in progress across refreshes.
- AI features, and any paid service or API key other than Supabase.
- End-to-end or UI tests.

## Further Notes

- Graded disagreement from the grilling session: the recommendation was "oldest first within the same box"; the decision was **random within the same box**, so learners memorise answers rather than the sequence. The injected shuffle keeps this testable.
- Secrets live only in `.env.local` (git-ignored) locally and in Vercel environment variables in production. Never commit or print them.
- Known traps: the home page must be dynamic on Vercel or new decks won't show; changing env vars on Vercel needs a redeploy; run `npm run build` before merging the first ticket.
