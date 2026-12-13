# 02: Deploy to Vercel with auto-redeploy

**What to build:** Anyone can open the live Vercel URL and create a deck that then appears in the list, just like locally. The Vercel project is connected to the GitHub repo, so every later push to `main` redeploys automatically with no manual deploy step. Keys live only in Vercel environment variables, never in git or the browser.

**Blocked by:** 01 (Create and list decks)

**Status:** ready-for-human

- [ ] Vercel project imported from the GitHub repo (Hobby plan), production branch `main`
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set in Vercel environment variables *before* the first deploy (changing them later needs a redeploy)
- [ ] First deploy succeeds; the live URL loads the home page
- [ ] On the live URL, creating "Spanish verbs" adds it to the top of the list without a manual refresh (AC1 on the deployed site)
- [ ] A test push to `main` triggers an automatic redeploy
- [ ] No key appears in `git log`, on GitHub, in page source, or in browser network requests (AC28, AC29)
- [ ] Live URL recorded in BUILD_LOG.md

## Comments
