# MANDATORY GIT RULES (every AI tool, no exceptions)

**After EVERY change, however small, you MUST commit and push. Do it immediately, before anything else and before you end your reply.**
A one-line fix, a typo, a renamed file, a new test: each one is committed and pushed.

## Required steps after each change
1. `git status`, to see exactly what changed.
2. `git add <the specific files you changed>`. Do not add unrelated or unknown files.
3. `git commit -m "<short, clear message saying what changed and why>"`
4. `git push`
5. Tell the user in one line: what you committed and that it was pushed.

## Rules
- Never end a turn with uncommitted or unpushed changes.
- One logical change per commit. Do not bundle unrelated work.
- Never commit secrets: API keys, tokens, passwords, `.env` files. If you see one, stop and tell the user.
- Never force-push (`--force`), never rewrite history, never skip hooks (`--no-verify`).
- If a push fails (rejected, conflict, no login), do NOT force it. Stop and tell the user exactly what failed.
- If nothing changed, do not make an empty commit.
- Repository: `origin` on branch `main`. Do not switch branches or change the remote unless the user asks.
- Writing: add only the specific files you changed, for example `IELTS Tests/<Book>/Writing/Test N/` (JSON, HTML and its `images/`). Writing images are committed.
