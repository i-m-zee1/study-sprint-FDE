# StudySprint — Build Log

A step-by-step record of every prompt, command, decision and result while building StudySprint.
Reusable as a playbook for future projects.

- Repo: https://github.com/i-m-zee1/study-sprint-FDE
- Local folder: `c:\react_projects\study-sprint-FDE` (used instead of `studysprint`)
- Live URL: _TBD (Phase 7)_
- Started: 2026-12-13

## Progress checklist

| Phase | What | Status |
|---|---|---|
| 0 | Setup check | 🟡 in progress |
| 1 | .gitignore, skills, CLAUDE.md, first commit | ⬜ |
| 2 | PRD (grill-me → to-spec) | ⬜ |
| 3 | Tickets (to-tickets) | ⬜ |
| 4 | Supabase database + .env.local | ⬜ |
| 5 | GitHub push | ⬜ |
| 6 | Build tickets 1–4 with tests | ⬜ |
| 7 | Deploy to Vercel (right after ticket 1) | ⬜ |
| 8 | Submit + reflection | ⬜ |

### Deliverables

- [ ] 1. GitHub repo link
- [ ] 2. Live Vercel URL (create deck, add cards, study)
- [ ] 3. PRD file in repo
- [ ] 4. Tickets folder in repo
- [ ] 5. Screenshot: `npm test` passing (≥ 6 tests)
- [ ] 6. Screenshot: `git log --oneline` (≥ 6 commits)
- [ ] 7. Reflection (5 answers)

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

---

## Reflection (Phase 8) — notes collected along the way

1. Which /grill-me recommendation did I disagree with, and why? — _TBD_
2. What did I cut from scope, and why? — _TBD_
3. One bug/mistake a test or `git diff` caught — _TBD_
4. CLAUDE.md rules vs a skill like tdd — _TBD_
5. Why .env.local is never committed; where keys live in production — _TBD_
