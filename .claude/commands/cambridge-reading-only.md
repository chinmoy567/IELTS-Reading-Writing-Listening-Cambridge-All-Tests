---
description: Build all Reading tests of one Cambridge IELTS book (usage: /cambridge-reading-only 18)
argument-hint: <book number, e.g. 18>
---

Build the READING tests only for Cambridge IELTS book $ARGUMENTS
(PDF: `books/Cambridge IELTS $ARGUMENTS/Cambridge IELTS $ARGUMENTS Academic.pdf`; below, NN = $ARGUMENTS).
Do not build listening or writing (for Reading + Writing together use `/cambridge-reading-writing NN`). Do not touch other books, existing files in
`IELTS Tests/`, or `system/player/player.html`. Never commit anything
under `images/`. Do not rewrite git history or rename/move/delete the PDFs.
Work on this one book only.

## MANDATORY: finish the WHOLE book, never stop early
One command = EVERY Reading test in the book (normally 4), each fully built, verified
and pushed. Do not stop after one test, do not ask "shall I continue?", do not hand back
a partial result. Keep going test by test (Test 1, 2, 3, 4 ...) until all of them have
passed every step below: JSON + HTML built, validate/build/verify-test clean, the
`ielts-book-verifier` agent verdict PASS (re-run it after every fix until it is PASS, and
make it finish all its checks), local run scores 40/40 with a working timer, committed and
pushed. Only a real blocker (for example an unreadable page you cannot resolve, or a
missing PDF) may pause the work: then say exactly what is blocked and why. Report only
after the last test is done, listing every test.

Read first and follow exactly: `AGENTS.md` (all MANDATORY sections),
`system/ai/instructions.md`, `system/ai/test-schema.md`, `system/ai/quality-rules.md`, and
`.claude/skills/cambridge-book-reading/SKILL.md`. Never read a whole PDF as page images.

Output per test N (confirm how many tests the OCR finds, normally 4):
  `IELTS Tests/Cambridge IELTS NN/Reading/Test N/cambridgeNN-testN-reading.json`
  `IELTS Tests/Cambridge IELTS NN/Reading/Test N/cambridgeNN-testN-reading.html`

## Steps for each test
1. OCR the book once into the scratchpad:
   `node system/tools/book-ocr.js "books/Cambridge IELTS NN/Cambridge IELTS NN Academic.pdf" "<scratchpad>/bookNN"`
   Check readingStart / readingEnd / keyPage for every test. If a test is not detected,
   find its pages by grepping `p-*.txt` for "READING PASSAGE 1" and patch
   `<scratchpad>/bookNN/index.json` by hand (readingStart, readingEnd, keyPage).
2. For each test: `node system/tools/book-extract.js`, then read the text.
   Write the JSON exactly as printed: curly quotes, en dashes, paragraph letters,
   footnotes (final italic paragraph), italics only where the book has italics,
   instruction lines verbatim, `"answerKey": "official"`.
3. Look at page images ONLY for: the answer-key page (copy every answer, letters and
   words, including alternatives like "jewellery / jewelry"), tables, flow charts,
   diagrams, word lists, two-column pages, and any line the OCR garbles.
4. `node system/tools/validate-test.js`, then `node system/tools/build-exam.js`, then move
   the built HTML from `exams/` next to the JSON.
5. `node system/tools/verify-test.js <json> "<scratchpad>/bookNN" N`. Fix every FAIL and
   every CHANGED / MISSING / EXTRA against the page image. Compare all letter answers with
   the key-page image.
6. Run the `ielts-book-verifier` agent on each finished test. Fix what it reports, then
   repeat steps 4 and 5.
7. Take the test locally: `python -m http.server <free port>` in the test folder, in the
   background; open it in the browser tool, type 60 minutes, fill the key answers, submit;
   confirm the timer ticks and the score is 40/40. Stop the server by its own PID only
   (find it with netstat). Never kill all python.
8. Commit and push after EACH test, adding only that test's JSON and HTML.
   Message: `Add Cambridge IELTS NN Reading Test N`.

## Hard rules
Never invent text; if something is unreadable, mark it and tell me. Never say "perfect"
without the verifier report.

## Book-specific notes
- Book 21: finished and pushed (4 tests). Do not redo it.
- Book 19: already built in `IELTS Tests/Cambridge IELTS 19/`. Do not overwrite.
- Book 20: the PDF is a re-typed, re-flowed copy, not the printed book (130 pages,
  listening/reading/writing/speaking mixed, book-ocr finds no tests). The user decided to
  build it anyway. Reading pages by OCR file number: Test 1 = 6-22 (key on 21-22),
  Test 2 = 42-58, Test 3 = 76-91, Test 4 = 107-122. Patch index.json yourself. Key pages
  are images (a table plus lines like "27.C 28.A", "36.Y 37.NG"): read each key image and
  copy every answer (Y = YES, N = NO). The "You should spend about 20 minutes" lines are
  missing: use the standard banner and say so. Some passage titles are cut off (Test 1
  Part 2 shows only "to Britain"): keep what is printed and list it as doubtful. State in
  the report that layout and key are not from the printed book. DONE: all 4 tests built,
  verified and pushed. Do not redo it.
- Book 15: the PDF has about 294 pages and may include extra material. Confirm the Reading
  pages in the OCR output before extracting.

## Final report (per test)
Tests built, tool-verified yes/no, verifier verdict, local score, and anything doubtful
(every OCR warning you dismissed, and why).
