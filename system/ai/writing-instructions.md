# IELTS Writing → computer-based exam (full instructions for any AI tool)

Writing is a sibling of Reading. A fixed player (`system/player/writing-player.html`) shows Task 1 (with its chart image) and Task 2, a text box per task, a live word count and the countdown timer. **Never rewrite the player to make one test.** Only write data.

**Also follow every `## MANDATORY` section in `AGENTS.md`**: commit and push after every change, exam time and timer (typed on the exam's start screen, never asked in chat), VS Code dark theme, take the test locally, no mistakes. Read `system/ai/exam-time-rules.md`, `system/ai/writing-schema.md` and `system/ai/writing-quality-rules.md`.

## Where things are
- `system/ai/writing-schema.md`: the JSON format. `system/player/writing-player.html`: the fixed player.
- `system/tools/validate-writing.js`, `build-writing.js`, `verify-writing.js`, `crop-image.js`, `book-writing-pages.js`.
- Book tests: `IELTS Tests/Cambridge IELTS NN/Writing/Test N/cambridgeNN-testN-writing.{json,html}` plus `images/task1.png` beside them. Committed.

## Steps (Cambridge book PDF)
1. OCR once into the scratchpad: `node system/tools/book-ocr.js "books/Cambridge IELTS NN/Cambridge IELTS NN Academic.pdf" "<scratchpad>/bookNN"` (never read the whole PDF as images).
2. `node system/tools/book-writing-pages.js "<scratchpad>/bookNN"` lists each test's Writing pages. If a book is odd (Book 20 is a re-typed copy), find the pages by hand by grepping the OCR text for "WRITING TASK 1".
3. Read the OCR text of those pages. LOOK at the Task 1 page image; crop the figure so no axis, label, legend or title is cut off.
4. Write the JSON, validate, build, then `node system/tools/verify-writing.js <json> "<scratchpad>/bookNN" N`. Fix every FAIL and every CHANGED / MISSING / EXTRA against the page image.
5. Run the `ielts-writing-verifier` agent; fix what it reports and re-run until `VERDICT: CLEAN`.
6. Take the test locally with the real image, then commit and push per test (JSON, HTML, that test's `images/` folder only). Message: `Add Cambridge IELTS NN Writing Test N`.

## Rules
- Never invent text. Prompts are word for word, with curly quotes and en dashes as printed.
- Title: `Cambridge NN Test N Writing` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
- Exam time is typed on the start screen; `durationMinutes` (default 60) is only a suggestion.
- No scoring in the page. Essay feedback, if wanted, is a separate chat request.
