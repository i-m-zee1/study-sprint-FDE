# 03: Add and list cards on the deck page

**What to build:** A student clicks a deck and lands on its page: the deck name, a link home, every card (front, back and "Box N") oldest first, and a form to add a card. A valid card appears at the bottom of the list in box 1 right after saving; an invalid one shows the exact error and nothing is saved. A link to a deck that doesn't exist shows the 404 page.

**Blocked by:** 01 (Create and list decks)

**Status:** ready-for-agent

- [x] `validateCard` written test-first: trims front and back before checking and saving (AC14)
- [x] Empty or spaces-only front → "Front is required" (AC8); empty or spaces-only back → "Back is required" (AC9)
- [x] 201-character front → "Front must be 200 characters or less" (AC10); 201-character back → "Back must be 200 characters or less" (AC11)
- [x] 200-character front and back are accepted (AC12); when both are invalid, the front error is shown (AC13)
- [x] `addCard` server action validates on the server, so the rules hold even if the form is bypassed (AC16); nothing is saved on error
- [x] Deck page lists cards oldest first with front, back and box; a new card appears at the bottom showing "Box 1" (AC15)
- [x] Clicking a deck name on the home page opens `/decks/[id]`; `/decks/<unknown id>` shows the 404 page (AC7)
- [x] Duplicate cards are allowed; deck page has a link back home
- [x] After merge and push, auto-redeploy succeeds and adding a card works on the live URL

## Comments

- Done in `00a7378` (merged to `main` as `65fd800`). `validateCard` tests cover AC8–AC14 (15/15 pass); `addCard` validates on the server. Vercel auto-redeployed and adding a card works on the live URL. Note: an unknown deck shows the 404 page but with HTTP status 200, because `notFound()` runs inside `<Suspense>` (see BUILD_LOG).
