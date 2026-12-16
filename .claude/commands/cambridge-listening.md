---
description: Build, test, verify and push ALL Listening tests of one Cambridge IELTS book (usage: /cambridge-listening 19)
argument-hint: <book number, e.g. 19>
---

Build the LISTENING tests for Cambridge IELTS book $ARGUMENTS (below, NN = the book number, two digits, e.g. `09`, `19`).

- PDF: `books/Cambridge IELTS NN/Cambridge IELTS NN Academic.pdf`
- Audio: `books/Cambridge IELTS NN/audio/` (already in the repo; do NOT ask me for a path)
- Output per test N: `IELTS Tests/Cambridge IELTS NN/Listening/Test N/` with
  `cambridgeNN-testN-listening.json`, `cambridgeNN-testN-listening.html`, `audio/testN.mp3`

Do not build Reading, Writing or Speaking. Do not touch other books, `system/player/*`, or the PDFs.
Never overwrite finished work: if a test folder already holds its JSON and HTML, skip it and say so.

## MANDATORY: do not stop until the WHOLE book is done

One command = EVERY Listening test of the book (normally 4), each fully built, tested, verified and pushed.
Do not stop after one test, do not ask "shall I continue?", do not hand back a partial result.
Only a real blocker (missing audio, unreadable PDF page, a failure you cannot fix) may pause the work;
then say exactly what is blocked and why. Report to me ONLY after the last test is done, listing every test.

## MANDATORY: commit AND push after EVERY single task
Every task below (audio copy, JSON written, JSON fixed, build, each verifier fix, final result) ends with
`git status` -> `git add <only the files you changed>` -> `git commit -m "<clear message>"` -> `git push`
BEFORE you start the next task. Never batch several tasks into one commit. Never force-push, never
`--no-verify`, never commit secrets. If a push fails, fix the cause (pull/rebase is allowed, force is not)
or stop and report. Rules: `system/ai/git-rules.md`.

## Read first and follow exactly
`AGENTS.md` (every MANDATORY section), `system/ai/listening-instructions.md`, `system/ai/listening-schema.md`,
`system/ai/quality-rules.md`, `system/ai/exam-time-rules.md`, `.claude/skills/cambridge-book-listening/SKILL.md`.
Exam time is typed by the user on the exam start screen, never asked in chat. Keep the VS Code dark theme.

## Audio discovery (layouts differ per book; look, never guess)
List `books/Cambridge IELTS NN/audio/` first. Known layouts:
- `Test 1/Section 1.mp3 ... Section 4.mp3` (most books): the player takes ONE file per test, so join the four
  sections in order by byte concatenation (earlier books did exactly this; no ffmpeg is installed):
  `cat "Test N/Section 1.mp3" "Test N/Section 2.mp3" "Test N/Section 3.mp3" "Test N/Section 4.mp3" > ".../audio/testN.mp3"`
  The output size must equal the sum of the four section sizes.
- `Test 1.mp3 ... Test 4.mp3` (book 21): copy each to `audio/testN.mp3`.
- Book 12: the folders are named `Test 5` to `Test 8`, which are Book 12's Tests 1 to 4 (the book's numbering
  continues from book 11 in places). Map them by order and confirm with the PDF; mention it in the report.
- If the folder numbering does not match the PDF's test numbers, map by order, confirm against the PDF, and say so.
- Missing audio for a test: build the tests that have audio, report the missing ones as a blocker.

## Steps for each test (Test 1, 2, 3, 4 in order)
1. **Audio**: create `audio/testN.mp3` as above, check its size and that it is non-empty.
   Commit + push: `Add Cambridge IELTS NN Listening Test N audio`.
2. **Find the pages**: locate this test's Listening pages (Parts 1-4, Q1-40) and the Listening answer key in the PDF.
   Prefer local OCR/text (`node system/tools/book-ocr.js`, output into the scratchpad, not the repo); use page images
   for maps, diagrams, flow charts, tables, option boxes, the answer-key page and any garbled line.
3. **Write the JSON** exactly as printed: curly quotes, en dashes, italics as `<i>`, instructions verbatim,
   `"answerKey": "official"`, `"audio": "audio/testN.mp3"`, 40 questions. Use the right type
   (`gap`, `mc`, `mc-multi`, `dnd`, `classify`); alternatives with `|`. Never invent text; mark unreadable text
   and tell me. Commit + push: `Add Cambridge IELTS NN Listening Test N JSON`.
4. **Validate**: `node system/tools/validate-listening.js "<json>"` must print
   `OK: 40 questions (1-40), 4 part(s), key: official`. Fix every error; commit + push each fix.
5. **Build**: `node system/tools/build-listening.js "<json>"` (HTML lands next to the JSON, audio inlined).
   Commit + push: `Build Cambridge IELTS NN Listening Test N exam page`.
6. **Verify against the book**: run an independent verifier agent (a fresh agent that reads the PDF pages itself)
   to check every question, option, instruction, map/diagram label and every answer in the key against the book.
   Fix every discrepancy, re-validate, re-build, and re-run the verifier until the verdict is PASS and it finished
   all its checks. Commit + push after EACH fix: `Fix Cambridge IELTS NN Listening Test N: <what>`.
7. **Take the test locally** (the browser tool cannot open `file://`): run `python -m http.server <free port>` in the
   test folder in the background, open `http://localhost:<port>/cambridgeNN-testN-listening.html`, check:
   start screen asks "How long should the exam go on?" (type 40), the countdown timer ticks, the audio loads and
   plays, VS Code dark theme (`#1e1e1e` / `#d4d4d4`), every question type renders. Fill ALL official answers and submit:
   the score must be 40/40. Any wrong score means a JSON or key mistake: fix, rebuild, re-verify, commit + push.
   Stop the server by its own PID only (find it with netstat); never kill all python.
8. **Final commit for the test**: confirm `git status` is clean and `git log origin/main` contains the commits.
   If any step above changed files that were not yet pushed, commit + push now.

Then continue straight to the next test. Do NOT report in between.

## Hard rules
Follow every MANDATORY section of `AGENTS.md`. Cambridge-only content. Never edit player HTML files.
Never say "perfect", "done" or "verified" without the verifier report and the 40/40 local run to back it up.
Report faithfully: failures, skipped steps and doubtful lines are stated as they are.

## Final report (only after the last test)
One line per test: built yes/no, audio ok yes/no, validator OK, verifier verdict, local score (x/40), timer works yes/no,
last commit hash, pushed yes/no. Then everything doubtful (every OCR warning you dismissed, and why), any skipped test,
and confirm `git status` is clean and nothing is unpushed.

## Maps and pictures
Never leave a map, plan or diagram out. Look in the book page first, crop it, embed it as an inline `<img>` data URI in the group's `text`; if the book does not have it, search the web for the official Cambridge picture and never invent one. Full rules: `system/ai/listening-instructions.md` section "Maps, plans and pictures".
