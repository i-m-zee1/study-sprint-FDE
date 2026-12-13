# 05: End of session and empty-deck handling

**What to build:** After the last card the student sees "Session complete — X right, Y missed" with the correct counts and a "Study again" button that starts a new session in the updated box order. A deck with no cards hides the "Study this deck" button, and opening its study page directly shows "This deck has no cards yet" with a link back to the deck. This ticket ends with the full end-to-end check on the live URL.

**Blocked by:** 04 (Study a deck with Leitner boxes)

**Status:** ready-for-agent

- [ ] After the last card, "Session complete — X right, Y missed" is shown with correct counts (AC27)
- [ ] "Study again" starts a new session, re-ordered by the updated boxes (AC27)
- [ ] "Study this deck" is hidden on a deck with no cards (AC17)
- [ ] Study page of an empty deck shows "This deck has no cards yet" with a link back to the deck (AC17)
- [ ] After merge and push, auto-redeploy succeeds; on the live URL a user can create a deck, add cards and complete a study session (AC30)

## Comments
