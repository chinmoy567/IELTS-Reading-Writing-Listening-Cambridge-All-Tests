# IELTS Reading (Cambridge books) -> computer-based exam

Reading tests come ONLY from a whole Cambridge IELTS book PDF. Follow `.claude/skills/cambridge-book-reading/SKILL.md`. There is no screenshot input. You write a **test JSON**; the fixed player (`system/player/player.html`) turns it into the exam. **Never edit the player.**

Read `system/ai/exam-time-rules.md` (timer, key) and `system/ai/test-schema.md` (JSON format) first.

## Where things are
- `IELTS Tests/<Book>/Reading/Test N/` - each test's JSON and exam HTML.
- `system/tools/validate-test.js`, `build-exam.js`, `verify-test.js`, `book-ocr.js`, `book-extract.js`.

## Rules
- Transcribe word for word from the book (OCR text checked against the page); never invent text. Unreadable: say so.
- The book key is the official key (`"answerKey": "official"`).
- Validate with `node system/tools/validate-test.js <json>`, build with `node system/tools/build-exam.js <json>`, verify with `verify-test.js` and the `ielts-book-verifier` agent.
- Title: `Cambridge NN Test N Reading` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
- The countdown timer must always work (mm:ss, auto-submit at 00:00). Band score only for a full 40-question test.
- Commit and push after every change (`system/ai/git-rules.md`). No mistakes (`system/ai/quality-rules.md`).
