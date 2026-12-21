# Folio — instructions for coding agents

**Read `CLAUDE.md` at the repository root and follow it exactly.** It is this project's one rulebook,
for every coding agent (Codex, Claude Code or any other), and it overrides your defaults. This file is
only a pointer, so the two can never disagree — never copy rules into it; change `CLAUDE.md` instead.

The essentials, in case you read nothing else first:

- Never push to `main`; work on a branch and open a pull request. Merging to `main` deploys the site.
- Never read a large file whole (`app.js`, `data.js`, `data-extra/`, `docs/reference.md`): grep, then read the lines around the hit.
- Write cards, glossary terms and other content through the helper scripts in `.claude/` (plain Node
  scripts, usable by any agent), never by hand-editing the data files.
- Every change a reader sees gets one line in `changelog.js` and a version bump in the same commit (see `CLAUDE.md`).
- Never invent facts, dates, names or citations.

Some lines in `CLAUDE.md` describe the Claude Code cloud container (for example the preinstalled
Playwright path). In another environment treat those as background, not instructions; GitHub CI runs
every browser suite on each push.
