# StudySprint — Build Log

A step-by-step record of every prompt, command, decision and result while building StudySprint.
Reusable as a playbook for future projects.

- Repo: https://github.com/i-m-zee1/study-sprint-FDE
- Local folder: `c:\react_projects\study-sprint-FDE` (used instead of `studysprint`)
- Live URL: https://studysprint-henna-eta.vercel.app/
- Started: 2026-12-13

## Progress checklist

| Phase | What | Status |
|---|---|---|
| 0 | Setup check | ✅ |
| 1 | .gitignore, skills, CLAUDE.md, first commit | ✅ ce6f5fb |
| 2 | PRD (grill-me → to-spec) | ✅ a0dcf67 |
| 3 | Tickets (to-tickets) | ✅ c37df4e |
| 4 | Supabase database + .env.local | ✅ |
| 5 | GitHub push | ✅ |
| 6 | Build tickets 01, 03–06 with tests | ✅ 27 tests + stretch: GitHub Action, box counts, delete deck |
| 7 | Deploy to Vercel = ticket 02 (right after ticket 01; auto-redeploy after) | ✅ 2c7faef |
| 8 | Submit + reflection | ✅ (submit the 7 items) |

### Deliverables

- [x] 1. GitHub repo link (https://github.com/i-m-zee1/study-sprint-FDE)
- [x] 2. Live Vercel URL (create deck, add cards, study) — https://studysprint-henna-eta.vercel.app/ (full flow checked live after tickets 05 and 06)
- [x] 3. PRD file in repo (.scratch/studysprint/spec.md)
- [x] 4. Tickets folder in repo (.scratch/studysprint/issues/)
- [x] 5. Screenshot: `npm test` passing (≥ 6 tests) — `screenshots/npm-test-passing.png` (retaken at 27/27 after the stretch goals)
- [x] 6. Screenshot: `git log --oneline` (≥ 6 commits) — `screenshots/git-log-oneline.png` (22 commits up to `95c87fa`)
- [x] 7. Reflection (5 answers) — drafted at the end of this log; reword before submitting

---

## Phase 0 — Setup check

**Commands run**
```
node -v              → v22.22.3 ✅
git --version        → git version 2.51.1.windows.1 ✅
claude --version     → not on PATH in Git Bash (using the VS Code extension) — to verify
git config --global user.name   → set ✅
git config --global user.email  → set ✅
```

**State found**
- Repo already created on GitHub and cloned (`Initial commit` with README.md + LICENSE).
  The assignment says to create an *empty* repo — since we cloned it, `origin` is already set and pushing will work.
- `.gitignore` already contains exactly: `.env*`, `node_modules`, `.next`, `.vercel`, `.DS_Store` ✅
- GitHub CLI (`gh`) not installed — only needed if a push asks for a password.

**Accounts to confirm (user):** GitHub ☐ · Supabase (signed in with GitHub) ☐ · Vercel Hobby (signed up with GitHub) ☐

---

## Phase 1 — Project folder, git, skills, CLAUDE.md

**1.1 Folder + git** — skipped `mkdir`/`git init`: the repo was cloned from GitHub, so it's already a git project.

**1.2 .gitignore** ✅ — already present with exactly:
```
.env*
node_modules
.next
.vercel
.DS_Store
```

**1.3 Skills** — ⏳ user to run in a Claude Code terminal session, one at a time:
```
/plugin install mattpocock-skills@claude-plugins-official
/plugin install frontend-design@claude-plugins-official
/mattpocock-skills:setup-matt-pocock-skills      ← choose "local markdown files" for the issue tracker
```
(If "Restart to apply" appears: `/exit`, then `claude` again.)

**1.4 CLAUDE.md** ✅ — created word for word from the assignment (Stack, Commands, Rules).

**1.5 First commit** — ⏳ after skills setup:
```
git status        ← expect .gitignore, CLAUDE.md, docs/ (+ BUILD_LOG.md)
git add .
git commit -m "chore: project setup, skills config and CLAUDE.md"
```
Checkpoint: `git log --oneline` shows the setup commit (on top of the GitHub "Initial commit").

**What actually happened**
- `/plugin` isn't available in the VS Code extension → had to install the Claude Code CLI.
- `npm install -g @anthropic-ai/claude-code` left a 1 KB placeholder `claude.exe` ("Unsupported 16-Bit Application" error), because npm skipped the install script.
  Fix: `node "C:\nvm4w\nodejs\node_modules\@anthropic-ai\claude-code\install.cjs"` downloads the real binary.
- Plugins installed from the CLI, then the setup skill ran → created `docs/agents/` (issue-tracker.md, triage-labels.md, domain.md) and appended an "Agent skills" section to CLAUDE.md.
  Issue tracker = local markdown under `.scratch/<feature>/`.
- ✅ Commit `ce6f5fb chore: project setup, skills config and CLAUDE.md`
- `screenshots/` folder holds submission screenshots (no secrets — never screenshot .env.local or Supabase keys).

---

## Phase 2 — PRD

### 2.1 Get grilled
Note: in mattpocock-skills v1.3.1 the skill is named `grilling` (`/mattpocock-skills:grilling`), not `grill-me`.

Prompt used:
```
/mattpocock-skills:grilling I want to build StudySprint, a flashcard app.
Users create decks, add cards (front = question, back = answer), and study a deck.
Study mode uses Leitner boxes: a correct answer moves the card up one box (max 5),
a wrong answer sends it back to box 1, and lower boxes are shown first.
Stack: Next.js on Vercel, Supabase Postgres. No login, no AI.
This is a 2-hour assignment, so keep the MVP tiny.
Ask at most 8 questions, the ones with the biggest impact on scope.
```

Questions & answers: _(filled in below as we go)_

**Round 1**
| # | Question | Recommendation | My answer |
|---|---|---|---|
| 1 | Study session shape | One pass, end screen "Session complete — X right, Y missed" + Study again | ✅ (a) one pass |
| 2 | "Comes back less often" via box order only, no dates | Yes | ✅ yes |
| 3 | Same-box order: oldest first | Oldest `created_at` first | ❌ "ascending order 1,2,3" — needs clarifying (round 2) |
| 4 | Add only, no edit/delete | Add only | ❌ full create, edit, delete for decks and cards — conflicts with assignment Part 2.2 (round 2) |
| 5 | Deck page lists cards + box + Study button | Yes | ✅ yes |
| 6 | Exact validation messages, trimmed | Yes | ✅ yes |
| 7 | Flip → Got it/Missed it → save immediately | Yes | ✅ yes |
| 8 | Empty deck message, hide Study button | Yes | ✅ yes |

**Round 2 (follow-ups)**
| # | Question | Recommendation | My answer |
|---|---|---|---|
| 3b | Tie-break within the same box | Oldest first | ❌ **DISAGREED → random within each box** (a fixed order lets you memorise the sequence instead of the answers) |
| 4b | Cut edit/delete to match assignment scope | Create + list only; delete deck = stretch | ✅ yes — cut |

➡️ **Graded disagreement = Q3b** (random order within a box instead of oldest-first).

Stop prompt used:
```
Stop grilling. List every decision we've made, then list the open questions
with your recommended default for each. I accept all the defaults.
```

### Final decision list (all defaults accepted)

**Decisions**
1. Scope: create + list decks; add + list cards; study a deck. Nothing else.
2. Study session = one pass: every card shown once; ends with "Session complete — X right, Y missed" + "Study again".
3. Leitner: correct → box + 1 (max 5); wrong → box 1. New cards start in box 1.
4. Order: box ascending; **random shuffle within the same box** (shuffle injected so tests are deterministic).
5. "Less often" = box ordering only; no dates/scheduling columns.
6. Deck page lists each card's front, back, box + add-card form + "Study this deck".
7. Validation (trimmed; server-side, DB checks as backstop): "Front is required", "Back is required", "Front must be 200 characters or less", "Back must be 200 characters or less", "Deck name is required", "Deck name must be 80 characters or less".
8. Answer flow: front → flip → back + Got it / Missed it → box saved immediately → next card.
9. Empty deck: study page shows "This deck has no cards yet" + link back; Study button hidden on deck page.
10. Edit/delete for decks and cards cut; delete deck (with "Are you sure?") is a stretch goal.

**Open questions → accepted defaults**
- Data model: assignment SQL exactly (decks, cards; RLS on, no policies).
- Security: all DB calls server-side via `lib/supabase.ts` with `SUPABASE_SECRET_KEY`.
- Deck list order: newest first. Card list order on deck page: oldest first.
- Duplicate deck names / duplicate cards: allowed.
- Deck list shows card count per deck: no (stretch).
- Study session state: client memory only; refresh restarts the session.
- Mid-session save failure: show "Couldn't save — try again", stay on the card.
- Unknown deck id: Next.js 404 page.
- Pages: `/`, `/decks/[id]`, `/decks/[id]/study`.
- Tests: Vitest unit tests on `lib/leitner.ts` and `lib/validation.ts` (pure functions); no E2E.

### 2.2 Cut the scope — check
Out of scope (confirmed): login/accounts/sharing · editing or deleting decks/cards (delete deck = stretch) · images, rich text, import/export · statistics, charts, streaks, reminders · any paid service or API key besides Supabase · AI.

### 2.3 Write the PRD
Prompt: `/mattpocock-skills:to-spec`

- Test seams proposed and confirmed: **Leitner module** (`nextBox`, `orderForStudy` with injected shuffle) + **validation module** (`validateCard`, `validateDeckName`). No automated tests for server actions/Supabase/pages (manual check in dev + Vercel).
- ✅ PRD written to `.scratch/studysprint/spec.md` with `Status: ready-for-agent`.
  Contains: 47 user stories, exact validation messages, exact Leitner rules table, data model (RLS on, no policies), required tests, out-of-scope list.
- Review against the 2.3 checklist found 2 gaps, fixed by Claude:
  1. No explicit **Acceptance Criteria** section → added AC1–AC30 (decks, cards, study, security/deploy), each marked [T] automated test or [M] manual check, with exact messages.
  2. Data model lacked length limits → added `char_length` checks (name 1–80, front/back 1–200) and the full SQL.
- ✅ Final checklist: problem & users ✅ · user stories ✅ · testable acceptance criteria ✅ · out of scope ✅ · data model ✅ · exact Leitner rules ✅

### 2.4 Commit the PRD
```
git add .
git commit -m "docs: PRD for StudySprint"
```

---

## Phase 3 — Tickets

Prompt: `/mattpocock-skills:to-tickets` (read the PRD at `.scratch/studysprint/spec.md` + this log)

**First proposal:** 4 build tickets (decks → cards → study → session end) + deploy as ticket 05, blocked only by 01.

**My change:** "deploy early, then every later change redeploys itself" → deploy moved to **ticket 02**, right after 01. The Vercel project is connected to GitHub so every push to `main` auto-redeploys; each later ticket ends with a check on the live URL.

**Final tickets** (`.scratch/studysprint/issues/`):

| # | Ticket | Blocked by | Covers | Status |
|---|---|---|---|---|
| 01 | Create and list decks (+ scaffold, Vitest, server-only Supabase module, `validateDeckName`) | — | AC1–AC6, AC28 | ready-for-agent |
| 02 | Deploy to Vercel with auto-redeploy | 01 | AC1 live, AC29 | ready-for-human (dashboard work) |
| 03 | Add and list cards on the deck page (`validateCard`, 404) | 01 | AC7–AC16 | ready-for-agent |
| 04 | Study a deck with Leitner boxes (`nextBox`, `orderForStudy`, flip, save, progress, save-failure) | 03 | AC18–AC26 | ready-for-agent |
| 05 | End of session and empty-deck handling (+ full live check) | 04 | AC17, AC27, AC30 | ready-for-agent |

Dependency graph: `01 → 02`, `01 → 03 → 04 → 05` (03 could run in parallel with 02; done in order in practice).

**Commit:** ✅ `c37df4e docs: tickets`
```
git add .
git commit -m "docs: tickets"
```

**Review fix (Claude):** the breakdown had no UI-polish ticket, but assignment Part 6.3 needs one built with the `frontend-design` skill → added
| 06 | Polished, mobile-friendly UI (warm off-white, one accent, flip card, Got it / Missed it, 375 px, reduced motion) | 04, 05 | AC18, AC25–AC27, AC30 | ready-for-agent |

6 tickets total (grading wants 4–6). Commit: `docs: add polished UI ticket`.

---

## Phase 4 — Supabase database ✅
- Project `studysprint` created; table SQL run in SQL Editor **including both `enable row level security` lines** (confirmed by user).
- `.env.local` created with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (values never printed/committed).
- `git check-ignore -v .env.local` → ignored ✅. User also added an explicit `.env.local` line to `.gitignore` (redundant with `.env*`, harmless).

## Phase 5 — GitHub ✅
- Repo was cloned from GitHub, so `origin` already existed → `git push` (no `remote add` needed).
- Checkpoint: repo shows CLAUDE.md, docs, PRD, tickets, **no** `.env.local`.

---

## Phase 6 — Build the tickets

Rhythm per ticket:
```
git checkout main
git checkout -b ticket-N
/clear
/mattpocock-skills:implement .scratch/studysprint/issues/0N-....md
(review plan → tests red → green)
npm test
npm run dev          ← try it by hand at http://localhost:3000
npm run build
git status
git diff
git add .
git commit -m "feat: ..."
git checkout main
git merge ticket-N
git push
```

### Ticket 01 — Create and list decks
Branch `ticket-1` created.

Prompt: `/mattpocock-skills:implement .scratch/studysprint/issues/01-create-and-list-decks.md`

**Plan (approved by me):** scaffold in a temp folder and copy in (keep `.gitignore`, README, LICENSE, CLAUDE.md, docs, .scratch), Vitest, `validateDeckName` test-first, server-only `lib/supabase.ts`, `createDeck` server action, dynamic home page + client form. New packages approved: Next scaffold packages, `@supabase/supabase-js`, `vitest`, `server-only`.

**What happened**
- `create-next-app` → **Next 16.5.1 / React 19.3 / Tailwind 4**, with `cacheComponents: true` and the `@tailwindcss/turbopack` loader (not `@tailwindcss/postcss` as planned; it's what the scaffold ships). It also adds `AGENTS.md` ("this is NOT the Next.js you know") → Claude read the bundled docs in `node_modules/next/dist/docs` before coding.
- `.gitignore` briefly lost its `.env.local` line during setup → restored with `git checkout -- .gitignore` (`.env*` still covered it). Later added `*.tsbuildinfo` and `next-env.d.ts` (build artifacts).
- `vitest@5` needed `@types/node` ≥ 22 → bumped `@types/node` to `^22` (Node is v22).
- **Deviation from plan:** with Cache Components, `export const dynamic = "force-dynamic"` is not allowed. Next 16's replacement: `await connection()` inside a `<Suspense>`-wrapped `DeckList` server component. Build shows `/` as **◐ Partial Prerender** (static shell, deck list fetched per request) + `revalidatePath("/")` after create → fixes the "deck list static on Vercel" trap.
- **TDD (red → green, one test at a time)** in `lib/validation.test.ts`: empty → required; spaces-only → required; `"  Spanish  "` → `"Spanish"`; 81 chars → "must be 80 characters or less"; 80 chars accepted; length measured after trim. **6 tests pass.**
- Files: `lib/validation.ts`, `lib/supabase.ts` (`import "server-only"`, env vars only), `app/actions.ts` (`createDeck(prevState, formData)`; the PRD's `createDeck(name)` became the `useActionState` signature), `app/create-deck-form.tsx` (client, imports only the action), `app/page.tsx`.
- Checks: `npx tsc --noEmit` ✅, `npm run lint` ✅, `npm run build` ✅. `.next/static` contains no Supabase URL, key or supabase-js ✅ (AC28). Dev smoke test: `/` → 200 with empty-state message (Supabase reachable) ✅.

**Code review** (`/mattpocock-skills:code-review`, Standards + Spec sub-agents in parallel)
- Standards: no secret or server-only violations. Smells (judgement calls): `80` appears both in the constant and in the message (kept, because the spec fixes the exact wording); `Deck` type and DB query helpers may move to `lib/` when ticket 03 adds card queries; `getSupabase` could be named `getServerSupabase`.
- Spec: every checkbox covered. AC1 still needs a manual check (local + Vercel).
- **Fixed after review:** (1) React 19 resets the form after an action, so a rejected name vanished → the action echoes the typed name back (`defaultValue`), and it clears only on success; (2) `tsconfig.tsbuildinfo` was about to be committed → ignored; (3) the scaffold's `globals.css` forced Arial over the Geist font → uses `--font-sans`.
- Left as is: JS `.length` (UTF-16) vs Postgres `char_length` for emoji (the app is stricter, harmless); no `id` tie-breaker for identical `created_at`.

**Manual check to do (me):** `npm run dev` → empty name, 81-char name (error shown, text kept), `"  Spanish  "` → "Spanish", duplicate name allowed, newest on top without refresh.

**Commit:** ✅ `ef5e873 feat: create and list decks` → merged into `main`, pushed.

### Ticket 02 — Deploy to Vercel (Phase 7)
Branch `ticket-2`. Dashboard-only ticket (`ready-for-human`), no `/implement`.

Pre-deploy check (Claude): `lib/supabase.ts` has `import "server-only"`; client form imports only the server action; home page dynamic (`connection()`) + `revalidatePath("/")`; `npm test` 6/6 ✅; `npm run build` ✅; `.gitignore` still has `.env*`.

Steps done in Vercel:
1. vercel.com → log in with GitHub → **Add New… → Project** → Import `study-sprint-FDE`; preset **Next.js**, build settings untouched, production branch `main`.
2. **Before Deploy**: Environment Variables `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (all environments).
3. **Deploy** → live at **https://studysprint-henna-eta.vercel.app/**

Live checks:
- Home page HTTP 200; created "Spanish verbs" → appears in the list (AC1 on Vercel) ✅
- Page source has 0 matches for `sb_secret` / `service_role` / `SUPABASE_SECRET` (AC28) ✅
- No `.env` file tracked in git (AC29) ✅
- Auto-redeploy: this commit's push to `main` should trigger a new deployment without clicking anything — check Vercel → Deployments.

**Commit:** `docs: deploy to Vercel, record live URL`

### Ticket 03 — Add and list cards on the deck page
Branch `ticket-3`.

Prompt: `/mattpocock-skills:implement .scratch/studysprint/issues/03-add-and-list-cards.md`

**Plan (approved by me):** `validateCard` test-first; `addCard` server action (validates on the server, nothing saved on error); deck page `/decks/[id]` (name, link home, cards oldest first with "Box N", add-card form); unknown id → 404, and a malformed (non-uuid) id also → 404. No new packages.

**What happened**
- **TDD (red → green, one test at a time)** in `lib/validation.test.ts`, seam `validateCard(front, back)`: empty front → "Front is required"; spaces-only front; empty back → "Back is required"; spaces-only back; 201-char front → "Front must be 200 characters or less"; 201-char back. Each was red first, then minimal code. The last three tests — 200/200 accepted (AC12), front error wins when both invalid (AC13), trimmed before check and save (AC14) — passed as soon as they were written, because the earlier steps already produced that behaviour; they lock it in. **15 tests pass** (6 deck + 9 card).
- Files: `lib/validation.ts` (`validateCard`, `CARD_SIDE_MAX = 200`), `app/actions.ts` (`addCard(deckId, prevState, formData)` — like `createDeck`, the PRD's `addCard(deckId, front, back)` became the `useActionState` signature; `deckId` is bound with `.bind`; `box` left to the DB default of 1; `revalidatePath('/decks/<id>')`), `app/decks/[id]/page.tsx` (server, params read inside `<Suspense>` as Cache Components requires; `.maybeSingle()` → `notFound()`; Postgres error `22P02` (not a uuid) → `notFound()`; cards ordered `created_at` ascending), `app/decks/[id]/add-card-form.tsx` (client, imports only the server action; no `maxLength`, so the server's 200-char error can be seen).
- Checks: `npx tsc --noEmit` ✅, `npm run lint` ✅, `npm test` 15/15 ✅, `npm run build` ✅ (`/decks/[id]` = ◐ Partial Prerender). `.next/static` has no Supabase URL/key/code ✅ (AC28).
- Dev smoke test: existing deck page renders name, link home, "No cards yet", form ✅; `/decks/00000000-…-000000000000` and `/decks/abc` show "This page could not be found" ✅ (AC7).
- **Finding:** the 404 page is shown but the HTTP status is **200** (with a `noindex` tag). Next docs: when `notFound()` runs inside `<Suspense>`, the response has already started streaming, so the status can't change. A true 404 status would need reading params outside Suspense, which Cache Components forbids. Accepted: AC7 asks that the 404 page is *shown*.

**Code review** (`/mattpocock-skills:code-review`, Standards + Spec sub-agents in parallel)
- Standards: no hard violations (server-side validation ✅, secret key server-only ✅, no new packages ✅, files < 200 lines ✅). Smells (judgement calls): front/back checks have the same shape; form-reading line repeated in `createDeck`/`addCard`; terse `f`/`b` names; the form decides which field is invalid with `error.startsWith("Front")` (wording-coupled); Postgres code `22P02` lives in the page.
- Spec: AC8–AC14 implemented and tested exactly; duplicates allowed; link home ✅; no "Study" button (ticket 04). Notes: 404 status 200 (above); `.length` (UTF-16) vs Postgres `char_length` for emoji (app is stricter — harmless); `deckId` from the client isn't checked, but a bad one is rejected by the DB (bad uuid / foreign key) and nothing is saved.
- **Fixed after review:** renamed `f`/`b` → `trimmedFront`/`trimmedBack` (tests still 15/15).
- Left as is: the `startsWith` aria-invalid coupling and the repeated shapes — small, readable, and fixing them would add a `field` to the tested result type for little gain.

**Manual check to do (me):** `npm run dev` → click a deck; add a valid card → appears at the bottom with "Box 1" (AC15); empty / spaces-only front and back, 201-char front and back (error shown, text kept, nothing saved); 200-char sides accepted; both invalid → front error; duplicate card allowed; `/decks/<made-up id>` → 404 page.
**After merge + push:** Vercel auto-redeploys; add a card on the live URL.

**Commit:** ✅ `00a7378 feat: add and list cards on the deck page` → fast-forward merged into `main`, pushed (`main` and `ticket-3`).

**Live check (me):** Vercel auto-redeployed `65fd800` without any clicks ✅; on https://studysprint-henna-eta.vercel.app/ adding a card works ✅ (AC30, cards part). Ticket 03 checkboxes ticked.


**Claude review (after merge):** 15/15 tests pass, incl. required "empty front → Front is required" and "201-char back rejected". Client components (`create-deck-form.tsx`, `add-card-form.tsx`) import only server actions, never `lib/supabase` ✅. No `.env` tracked ✅.
Live unknown deck id → shows Next's "404 — This page could not be found" (+ `noindex`), but the HTTP status is 200 because `notFound()` runs inside `<Suspense>` after streaming starts. Expected with Next 16 streaming; AC7 ("shows the 404 page") is met — no fix.

### Ticket 04 — Study a deck with Leitner boxes
Branch `ticket-4`. ✅ Done.

Prompt: `/mattpocock-skills:implement .scratch/studysprint/issues/04-study-with-leitner-boxes.md`

**Plan (approved by me):** Leitner module test-first (`nextBox`, `orderForStudy`, plus an extra agreed seam `shuffle`); move "load deck or 404" into a server-only `lib/decks.ts`; `recordAnswer` server action; study page + `StudySession` client component; "Study this deck" link. **Scope line with ticket 05:** after the last card only a plain "Session complete" — counts, "Study again", hiding the button on empty decks and "This deck has no cards yet" are ticket 05. No new packages.

**What happened**
- **TDD (red → green, one test at a time)** in `lib/leitner.test.ts`:
  - `nextBox`: box 2 right → 3 (AC19); box 5 right → 5 (AC20); box 4 wrong → 1 (AC21); box 1 wrong → 1 (passed at once — already covered by the rule).
  - `orderForStudy(cards, shuffle)`: boxes 3, 1, 2 → box-1 card first (AC22); with a "reverse" shuffle, same-box cards follow the shuffle and each card appears once (AC23); input not changed (AC24). The first minimal version used `cards.sort(...)`, which **changed the caller's array** — the AC24 test caught it (red) → now shuffles a copy, then a stable sort by box.
  - `shuffle` (Fisher–Yates, `Math.random`): returns every item exactly once; doesn't change its input. The first version shuffled in place → the second test was red → now works on a copy. Both tests hold for any random order, so they don't depend on randomness.
  - **24 tests pass** (15 validation + 9 Leitner).
- Next 16 docs (`next-prerender-random.md`): `Math.random` in a server component must come after request data → study page calls `await connection()` before shuffling, so every request/refresh gets a fresh order.
- Files: `lib/leitner.ts`; `lib/decks.ts` (`server-only`: `getDeckOrNotFound` incl. the `22P02` check moved out of the deck page, `getCards`); `app/actions.ts` (`recordAnswer(cardId, correct)`: type-checks input, reads `box` + `deck_id`, saves `nextBox`, revalidates the deck page, returns `{ ok }`); `app/decks/[id]/page.tsx` (uses `lib/decks`, "Study this deck" link); `app/decks/[id]/study/page.tsx`; `app/decks/[id]/study/study-session.tsx` (client, imports only `recordAnswer`; state in memory: index, flipped, saving, error; "Show answer" → back + "Got it"/"Missed it"; "n / total"; on failure "Couldn't save — try again" and stays on the card).
- Checks: `tsc` ✅, lint ✅, `npm test` 24/24 ✅, `npm run build` ✅ (`/decks/[id]/study` = ◐ Partial Prerender), `.next/static` has no Supabase code/keys ✅.
- Smoke test (my own dev server on :3000, read-only): study page shows "1 / 1", the front and "Show answer", no "Got it"/"Missed it" before flipping ✅ (AC18); "Study this deck" on deck pages ✅; unknown and malformed ids on `/study` → 404 page ✅. Clicking answers changes the database, so it's left for my manual check.

**Code review** (`/mattpocock-skills:code-review`, Standards + Spec in parallel)
- Standards: no hard violations (no packages, files < 200 lines, client imports only the action, `lib/decks.ts` is `server-only`, `connection()` before `Math.random`). Smells: "Couldn't load cards" JSX in two pages; `Shuffle` type vs `shuffle` function differ only by case; `StudyCard` client type duplicates part of `Card` (client can't import a `server-only` module); comment on `recordAnswer` said "at once" though it's read-then-update.
- Spec: every ticket-04 checkbox has code; nothing from ticket 05 built. Notes for ticket 05: an empty deck currently goes straight to "Session complete"; right/missed counts are not kept yet.
- **Fixed after review:** reworded the `recordAnswer` comment (two steps: read, then update).
- Left as is: the small duplications/naming (readable, low value to change now).

**Manual check to do (me):** deck with several cards in different boxes → "Study this deck" → lower boxes first; only front until "Show answer"; "Got it"/"Missed it" → next card, "n / total" moves; back on the deck page the boxes changed (right +1, max 5; wrong → 1); refresh study page → fresh session; "← Back to deck" works. (Failure path: e.g. stop Wi-Fi before pressing → "Couldn't save — try again", same card.)

**Commit:** ✅ `c97dba0 feat: study a deck with Leitner boxes` → fast-forward merged into `main`, pushed (`main` and `ticket-4`).

**Live check (me):** Vercel auto-redeployed `e9a9a8b` ✅; on https://studysprint-henna-eta.vercel.app/ studying a deck works ✅. Ticket 04 checkboxes ticked.


**Claude review of ticket 04 (after merge):** 24/24 tests pass. All 4 required Leitner tests present by name (box 2 → 3, box 5 stays 5, box 4 wrong → 1, boxes 3,1,2 → box-1 card first) + injected-shuffle order, no input mutation, Fisher–Yates returns each item once. `orderForStudy` = shuffle a copy, then stable sort by box (neat way to get "random within a box"). `recordAnswer` re-reads the box from the DB (doesn't trust the browser), type-checks its inputs, revalidates the deck page. `study-session.tsx` (client) imports only the server action ✅. `npm run build` ✅.

### Ticket 05 — End of session and empty-deck handling
Branch `ticket-5`. ✅ Done.

Prompt: `/mattpocock-skills:implement .scratch/studysprint/issues/05-session-end-and-empty-deck.md`

**Plan (approved by me):** keep right/missed counts in the study session (only for saved answers); end screen "Session complete — X right, Y missed" + "Study again"; hide "Study this deck" on an empty deck; empty deck's study page → "This deck has no cards yet" + link to the deck. Decisions: **"Study again" = full page reload** (the server re-reads the saved boxes and re-orders, same path as a refresh; a soft `router.refresh()` + state reset needs extra coordination for no gain). **No new test seam:** the spec's two tested pure modules don't change, the counting is UI state, and AC17/AC27 are manual checks. No new packages.

**What happened**
- `study-session.tsx`: `rightCount` / `missedCount` in memory, increased only after `recordAnswer` succeeds (a failed save + retry never counts twice); after the last card: "Session complete — X right, Y missed" and a "Study again" button (`window.location.reload()`).
- `study/page.tsx`: no cards → "This deck has no cards yet. Add some on the deck page" (link to the deck), instead of jumping straight to "Session complete" (the note left by the ticket 04 review).
- `app/decks/[id]/page.tsx`: `DeckContent` loads the cards once and passes them to `CardList` (one query instead of two); "Study this deck" only when there is at least one card (also hidden if loading cards failed, where the page already shows "Couldn't load cards").
- Checks: `tsc` ✅, lint ✅, `npm test` 24/24 ✅ (no test changed), `npm run build` ✅, `.next/static` has no Supabase code/keys ✅.
- Smoke test (my dev server on :3000, read-only): two empty decks → no "Study this deck", "No cards yet", and `/study` shows "This deck has no cards yet" ✅ (AC17); deck with a card → button shown, session starts ✅.

**Code review** (`/mattpocock-skills:code-review`, Standards + Spec in parallel)
- Standards: no hard violations. Smells: the button class string now appears 3 times (normal for Tailwind); the null / empty / list check on cards appears in both pages; `right`/`missed` names unclear and `setRight(right + 1)` uses the closed-over value (safe because buttons are disabled while saving, but not the robust idiom).
- Spec: every code checkbox met; both ticket-04 notes fixed; end text matches exactly (em dash); reload → `connection()` → fresh `getCards` + `orderForStudy`, so "Study again" uses the updated boxes. Still to do by hand: AC27 (end screen + Study again) and AC30 (live run).
- **Fixed after review:** renamed to `rightCount` / `missedCount` and switched to `setRightCount((n) => n + 1)`.
- Left as is: the repeated class string and the null/empty checks (each page shows different text; readable as is).

**Manual check to do (me):** new deck → no "Study this deck"; open `/decks/<id>/study` directly → "This deck has no cards yet" + link (AC17). Add 3 cards → study: 2 × "Got it", 1 × "Missed it" → "Session complete — 2 right, 1 missed" (AC27) → "Study again" → the missed card (box 1) comes first. Then on the live URL: create deck → add cards → complete a session (AC30).

**Commit:** ✅ `96ca6c8 feat: session end and empty-deck handling` → fast-forward merged into `main`, pushed (`main` and `ticket-5`).

**Live check (me):** Vercel auto-redeployed `af93580` ✅; on https://studysprint-henna-eta.vercel.app/ a full study session works ✅ (AC30). Ticket 05 checkboxes ticked.


**Claude review of ticket 05 (after merge):** 24/24 tests still pass. End screen text "Session complete — X right, Y missed" + "Study again" (full reload so the server re-orders by the new boxes) ✅. "Study this deck" rendered only when the deck has cards ✅. Empty study page: "This deck has no cards yet." + link back ✅. All app files < 100 lines (CLAUDE.md limit ~200) ✅.
✅ Deliverable 5: ran `npm test -- --reporter=verbose` (exit 0, 24/24 passed); the real terminal output was rendered to `screenshots/npm-test-passing.png` (PowerShell System.Drawing, Consolas on dark background). Retake after ticket 06 if the count changes.

### Ticket 06 — Polished, mobile-friendly UI (frontend-design)
Branch `ticket-6` (from `main` at `4d53b85`). ✅ Done.

Prompt: `/mattpocock-skills:implement .scratch/studysprint/issues/06-polished-ui.md` + visual direction: calm study app, warm off-white background, one strong accent colour, a big readable card in the centre of study mode that flips, clear "Got it" / "Missed it", must work on a phone; plan first and list the components. (First pasted as text → Claude can't start that skill itself → I typed it as a command.) Claude loaded the `frontend-design` skill before planning.

**Design plan (approved by me):**
- Idea: the **ruled index card** — the real object behind the Leitner method. The page stays quiet like paper on a desk; the study card is the one bold element and turns over when tapped.
- Colours: paper `#F7F5EF`, card stock `#FFFEFA`, ink `#1F2633`, muted `#6A6F7A`, rule `#DCE3F1`, **accent ink blue `#2B44B8`** (all main actions, "Got it", focus ring, progress), error `#B3261E` (errors only).
- Type: one family, **Atkinson Hyperlegible Next** (Braille Institute; letters can't be confused) via built-in `next/font` — no npm package.
- Checked against generic "AI" looks: kept the brief's warm off-white, but avoided cream + serif + terracotta (ink blue + legibility font instead); no shadowed card for every item, no all-caps labels, no → on buttons.
- Decisions: **dark mode removed** (a dark-mode phone would show a black page); shared class strings in `app/ui.ts`.

**Components**
- New: `app/ui.ts` (page, button, input, label, error, back-link classes; size variants instead of overriding classes), `app/decks/[id]/study/flash-card.tsx` (the whole card is a `<button>`; front and back faces; one-way flip; `aria-hidden` on the hidden face).
- Restyled: `globals.css` (tokens, `:focus-visible` ring, `.index-card` ruled background, 3D flip, `prefers-reduced-motion` → no transition, `overflow-wrap: anywhere` for 200-char words), `layout.tsx` (font), home `page.tsx` + `create-deck-form.tsx`, deck `page.tsx` + `add-card-form.tsx` (error under the fields, "Box N" tag), study `page.tsx` + `study-session.tsx` (progress label + bar, card, "Show answer" → "Missed it" (outlined) / "Got it" (solid), error between card and buttons, end screen with "Study again" + "Back to deck").
- Study logic unchanged (same state, `answer()`, counts, reload); `key={card.id}` so the next card appears face up instead of animating back.

**What happened**
- Bug I caught myself: appending `min-h-14 text-lg` to a button class that already had `min-h-12 text-base` (and a second `max-w`) — in Tailwind the winner depends on stylesheet order, not `className` order → added explicit large/small variants in `ui.ts` and a rule comment there.
- Build warning "Failed to find font override values for Atkinson Hyperlegible Next" → `adjustFontFallback: false` (no size-matched fallback exists; build now clean).
- **Screenshots (Claude in Chrome, my dev server on :3000, no data changed):** all four pages in 375 px frames: `scrollWidth == clientWidth` (no sideways scrolling) ✅. Fixed after looking: the "Tap the card…" hint sat on a ruled line and looked crossed out → knocked out with the card colour; a double line between the card list and the add-card form → removed. Flipped card checked: question small in the header band, answer large in ink blue, focus ring visible, "Missed it" / "Got it" clearly different ✅. Desktop width ✅.
- Checks: `tsc` ✅, lint ✅, `npm test` 24/24 unchanged ✅, `npm run build` ✅ (no warnings), `.next/static` no Supabase code/keys ✅, `lib/` untouched.

**Code review** (`/mattpocock-skills:code-review`, Standards + Spec in parallel)
- Standards: no hard violations (files < 200 lines, no package, no secrets, no class-override conflicts). Raised for my call: hand-written CSS in `globals.css` vs "Tailwind only" (flip/ruled card need plain CSS; I read "Tailwind only" as no other CSS framework/package); approved extras (Back to deck, progress bar, swapped button order). Smells: repeated list/heading class strings, `page`/`input`/`label` names read like elements.
- Spec: study logic identical line by line (handlers swapped with the buttons correctly); all AC strings unchanged; every checkbox met in code except the live check. Notes: flipped card still a focusable no-op button; hint said only "Tap"; iOS Safari needs `-webkit-backface-visibility`; keyboard focus drops when buttons swap (was the same before).
- **Fixed after review:** flipped card leaves the Tab order (`tabIndex -1`, `aria-disabled`); hint → "Tap or click the card to see the answer"; `-webkit-backface-visibility` added; shared face classes in `flash-card.tsx`; `<form>` line tidied. Re-checked: tsc, lint, 24/24, build ✅.
- Left as is: repeated list/heading classes, `ui.ts` names, keyboard focus after answering (not a regression).

**Manual check to do (me):** phone (or browser 375 px): all three pages, no sideways scrolling; study: tap card → flips (smooth; instant with reduced motion on), "Missed it"/"Got it" → next card, progress moves; end screen "Session complete — X right, Y missed" + "Study again" + "Back to deck"; invalid card → error under the fields; Tab through a page → focus ring visible.

**Commit:** ✅ `438f621 feat: polished, mobile-friendly UI` → fast-forward merged into `main`, pushed (`main` and `ticket-6`).

**Live check (me):** Vercel auto-redeployed `b5dee14` ✅; on https://studysprint-henna-eta.vercel.app/ the new design shows and the full flow works ✅ (AC30). Ticket 06 checkboxes ticked.

### Final sweep against the assignment (Claude)
- Deliverables checked: repo ✅; live URL (home, deck, study → 200; new design live) ✅; PRD with exact messages, out of scope, data model + RLS SQL, Leitner rules ✅; 6 tickets with dependencies, deploy only blocked by 01 ✅; `npm test` screenshot 24/24 incl. all 6 required tests ✅; `git log --oneline` screenshot (mine, `screenshots/git-log-oneline.png`) ✅; 5 reflection answers ✅.
- **No secrets:** searched the full history of every branch for `sb_secret_…`, `service_role`, a filled `SUPABASE_SECRET_KEY=`, JWTs → none (only this log's own description); no `.env` file ever tracked; live page source clean ✅.
- Branch per ticket: `ticket-1` … `ticket-6` on GitHub ✅ (plus `stretch-ci`).
- Not checkable from the repo: CLAUDE.md word-for-word vs the PDF; RLS actually on in the Supabase dashboard.
- Added a proper `README.md` (live URL, features, Leitner rules, stack, run locally, commands, tests + CI badge, links to PRD/tickets/log/screenshots). Left the old commit typo `4164bb4 BUILD_LOD.md` as is (would mean rewriting pushed history).


### Stretch goal — GitHub Action runs `npm test` on every push
Branch `stretch-ci`. File `.github/workflows/test.yml`: on every push and pull request → Ubuntu, Node 22 (npm cache) → `npm ci` → `npm test`. No secrets needed (tests cover only pure functions). No new npm packages. Lockfile in sync (`npm ls` clean).
Commit `ci: run npm test on every push` → merged into `main`, pushed. Check: GitHub repo → **Actions** tab → "Tests" run on `main` and `stretch-ci` → **completed, success** ✅ (checked via the public GitHub API).


## Phase 8 — Submit and reflect
- Deliverable 6: real `git log --oneline` output (22 commits) rendered to `screenshots/git-log-oneline.png`, the same way as the npm test screenshot.
- Reflection answers drafted from this log (below) — reword in my own words before submitting.
- Final check: `git status` → "nothing to commit, working tree clean" + "up to date with 'origin/main'".
- Note: commit `4164bb4 BUILD_LOD.md updated` doesn't follow the `type: message` style (and has a typo); left as is because rewriting pushed history isn't worth the risk.


### Stretch goal — Card counts per box (deck page)
Prompt: "add card counts per box stretch goal" → Claude showed a plan first (CLAUDE.md rule), I approved **deck page only** (home page would need an extra query across all cards).
Branch `stretch-box-counts`.
- **TDD:** 3 tests written first in `lib/leitner.test.ts` → red (`countByBox is not a function`, 3 failed / 24 passed) → `countByBox(cards)` added to `lib/leitner.ts` (always 5 numbers, index 0 = box 1) → green **27/27**.
  - boxes 1, 1, 3, 5 → `[2, 0, 1, 0, 1]`; no cards → `[0, 0, 0, 0, 0]`; only box 4 used → `[0, 0, 0, 2, 0]`
- **UI:** `BoxCounts` in `app/decks/[id]/page.tsx` — a wrapping row of accent pills "Box N · count" (`<ul aria-label="Cards per box">`) between the header and the card list; hidden for an empty deck. Reuses the cards the page already loads → no new query, no server/DB change, no new packages.
- Checks: `tsc` ✅, lint ✅, `npm run build` ✅; dev server (my existing one on :3000) deck page shows "Box 1 · 1, Box 2 · 1, Box 3 · 1, Box 4 · 0, Box 5 · 0" ✅.
- Commit `feat: show card counts per box on the deck page` → merged into `main`, pushed → Vercel redeploy + GitHub Action.


### Stretch goal — Delete a deck with an "Are you sure?" step
Prompt: "Delete a deck (with an 'Are you sure?' step)" → Claude showed a plan first, I approved. Branch `stretch-delete-deck`.
- `app/actions.ts`: `deleteDeck(deckId)` server action — checks the id type, deletes via the server-only Supabase module (cards go too: `on delete cascade`), `revalidatePath("/")`, `redirect("/")`; on failure "Couldn't delete the deck — try again".
- `app/decks/[id]/delete-deck-button.tsx` (client): "Delete deck" only asks → inline confirm *Delete "<name>" and its N cards? This can't be undone.* with **Yes, delete deck** / **Cancel** (Cancel gets focus, so Enter doesn't delete by accident). Imports only the server action.
- `app/ui.ts`: `buttonDanger` (outlined) and `buttonDangerSolid`; deck page shows the button at the bottom, under a divider.
- No new pure logic → no new unit test (deleting is a DB call); 27/27 still pass. tsc ✅, lint ✅ (fixed one unused-parameter warning by dropping `_prev`), build ✅.
- Manual check: Claude created a throwaway deck "ZZ delete test (throwaway)" + 2 cards via a script; I clicked through Delete → Cancel → Delete → Yes on localhost. DB afterwards: deleted decks gone with **no orphan cards** (cascade works). (I tested on a real deck, so the throwaway was left for the live check.)
- Commit `feat: delete a deck with an "Are you sure?" step` → merged into `main`, pushed.

---

### Screenshot retaken (npm test 27/27)
- Prompt: "update the screenshot of npm test passing"
- Ran `npm test -- --reporter=verbose` (exit 0, **27/27 passed**, 2 test files, incl. the 3 countByBox tests); the real terminal output was rendered again to `screenshots/npm-test-passing.png` (same method: PowerShell System.Drawing, Consolas on dark background). Replaces the old 24/24 image.

## Reflection (Phase 8) — notes collected along the way

1. Which /grill-me recommendation did I disagree with, and why? — Q3: it shows me same-box cards oldest first, I changed it to random order within a box, because a fixed order lets me memorise the sequence instead of the answers.
2. What did I cut from scope, and why? — I first tried to create full crud for decks and cards, then i cut it short to create + list only (delete deck = stretch), because it would may doubled the server actions and tests inside a 35-minute build budget. Also out: login, images/import, stats, dates/scheduling.
3. One bug/mistake a test or `git diff` caught — In ticket 04 the first `orderForStudy` used `cards.sort(...)`, which re-ordered the caller's array, this does not change the array it is given, with test went red and caught it, so it now shuffles a copy and then sorts. Reviewing the diff before the ticket 01 commit also showed `tsconfig.tsbuildinfo` (a build artifact) about to be committed, so it went into `.gitignore`.
4. CLAUDE.md rules vs a skill like tdd — CLAUDE.md is this project's always-on rulebook, loaded into every session: what the stack is and what must never happen (secrets only from process.env, server-side validation, ask before new packages). A skill like tdd is a reusable, portable recipe for *how* to do one kind of job (red → green → refactor, one test at a time), loaded only when the task fits and usable in any project.
5. Why .env.local is never committed; where keys live in production — It holds `SUPABASE_SECRET_KEY`, which bypasses Row Level Security, so anyone who saw it on GitHub could read, change or delete the whole database (and the repo is public). `.gitignore` (`.env*`) keeps it out of git; in production the keys live only in Vercel → Project → Settings → Environment Variables, read on the server through `process.env`.
