# 06: Polished, mobile-friendly UI

**What to build:** Restyle the three pages (home, deck, study) into a calm study app using the `frontend-design` skill. Visual direction: warm off-white background, one strong accent colour, readable type. In study mode, a big readable card in the centre that flips to show the answer, with clear "Got it" / "Missed it" buttons. Everything works on a phone screen. This is a visual-only ticket: no change to behaviour, server actions, validation or Leitner logic, and no new npm packages without asking (Tailwind only).

**Blocked by:** 04 (Study a deck with Leitner boxes), 05 (End of session and empty-deck handling)

**Status:** ready-for-agent

- [ ] Plan lists the components to create or restyle before any code is written
- [ ] Warm off-white background and one accent colour used consistently on all three pages
- [ ] Study mode shows one large centred card; clicking/tapping it (or a "Show answer" button) flips it to the back with a visible flip transition (AC18)
- [ ] "Got it" and "Missed it" are large, clearly different buttons that appear only after flipping (AC18)
- [ ] Progress label (e.g. "3 / 10") and the end-of-session screen are styled to match (AC25, AC27)
- [ ] Validation errors and "Couldn't save — try again" are clearly visible next to the related form or card (AC3, AC8–AC11, AC26)
- [ ] Usable at 375 px wide: no horizontal scrolling, buttons easy to tap, forms full width
- [ ] Flip animation respects `prefers-reduced-motion`; buttons and inputs have visible keyboard focus
- [ ] All existing tests still pass unchanged (`npm test`); `npm run build` passes
- [ ] After merge and push, the redeployed live URL shows the new design and the full flow still works (AC30)

## Comments
