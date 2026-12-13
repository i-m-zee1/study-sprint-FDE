# 04: Study a deck with Leitner boxes

**What to build:** On a deck page the student presses "Study this deck" and gets a one-pass study session. Cards in lower boxes come first, and cards in the same box come in random order. Each card shows its front; after flipping, the back plus "Got it" and "Missed it" appear. Pressing one saves the card's new box immediately and moves to the next card, with a progress label like "3 / 10". If saving fails, "Couldn't save — try again" is shown and the same card stays. A link goes back to the deck; refreshing simply starts a fresh session.

**Blocked by:** 03 (Add and list cards on the deck page)

**Status:** ready-for-agent

- [x] `nextBox` written test-first: box 2 correct → 3 (AC19); box 5 correct → 5 (AC20); box 4 wrong → 1 (AC21)
- [x] `orderForStudy(cards, shuffle)` written test-first: cards in boxes 3, 1, 2 → first card is the box-1 card (AC22); same-box cards follow the injected shuffle's order and every card appears exactly once (AC23); the input array is not mutated (AC24)
- [x] The app uses a Fisher–Yates shuffle with `Math.random`; tests use a fixed function
- [x] "Study this deck" button on the deck page opens `/decks/[id]/study`; unknown id → 404
- [x] Each card first shows only its front; "Got it" / "Missed it" appear only after flipping (AC18)
- [x] `recordAnswer` server action reads the current box, applies `nextBox`, saves it immediately; the new box is visible on the deck page (AC25)
- [x] Progress label such as "3 / 10" is shown (AC25)
- [x] On save failure, "Couldn't save — try again" is shown and the same card stays on screen (AC26)
- [x] Session state lives in client memory only; the client component never imports the Supabase module
- [x] Link back to the deck from the study page
- [x] After merge and push, auto-redeploy succeeds and studying works on the live URL

## Comments

- Done in `c97dba0` (merged to `main` as `e9a9a8b`). Leitner tests cover AC19–AC24 plus `shuffle` (24/24 pass). Vercel auto-redeployed and studying works on the live URL. Left for ticket 05: an empty deck goes straight to "Session complete", and right/missed counts aren't kept yet.
