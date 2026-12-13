# 06: Polished, mobile-friendly UI

**What to build:** Restyle the three pages (home, deck, study) into a calm study app using the `frontend-design` skill. Visual direction: warm off-white background, one strong accent colour, readable type. In study mode, a big readable card in the centre that flips to show the answer, with clear "Got it" / "Missed it" buttons. Everything works on a phone screen. This is a visual-only ticket: no change to behaviour, server actions, validation or Leitner logic, and no new npm packages without asking (Tailwind only).

**Blocked by:** 04 (Study a deck with Leitner boxes), 05 (End of session and empty-deck handling)

**Status:** ready-for-agent

- [x] Plan lists the components to create or restyle before any code is written
- [x] Warm off-white background and one accent colour used consistently on all three pages
- [x] Study mode shows one large centred card; clicking/tapping it (or a "Show answer" button) flips it to the back with a visible flip transition (AC18)
- [x] "Got it" and "Missed it" are large, clearly different buttons that appear only after flipping (AC18)
- [x] Progress label (e.g. "3 / 10") and the end-of-session screen are styled to match (AC25, AC27)
- [x] Validation errors and "Couldn't save — try again" are clearly visible next to the related form or card (AC3, AC8–AC11, AC26)
- [x] Usable at 375 px wide: no horizontal scrolling, buttons easy to tap, forms full width
- [x] Flip animation respects `prefers-reduced-motion`; buttons and inputs have visible keyboard focus
- [x] All existing tests still pass unchanged (`npm test`); `npm run build` passes
- [x] After merge and push, the redeployed live URL shows the new design and the full flow still works (AC30)

## Comments

- Done in `438f621` (merged to `main` as `b5dee14`). Index-card design: paper background, ink-blue accent, Atkinson Hyperlegible Next; flip card with reduced-motion support; no sideways scrolling at 375 px (checked in Chrome); 24/24 tests unchanged; build clean. Plain CSS in `globals.css` for the flip and ruled card (approved). Vercel auto-redeployed; the new design and the full flow work on the live URL (AC30).
