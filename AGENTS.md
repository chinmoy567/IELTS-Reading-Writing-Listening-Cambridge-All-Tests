# Project instructions (any AI tool)

This project is a Cambridge IELTS practice site (Reading, Writing, Listening). It contains ONLY official Cambridge IELTS book tests, in `IELTS Tests/<Book>/<Skill>/Test N/`. There is NO screenshot-to-test feature: never create a test from screenshots or photos. Only build tests from a whole Cambridge book PDF (and its audio for Listening).

## MANDATORY: commit and push after every change
After EVERY change, however small, you MUST `git add` the changed files, `git commit` with a clear message, and `git push`, before you do anything else or end your reply. Never force-push, never commit secrets, never leave work uncommitted. Full rules: `system/ai/git-rules.md`.

## MANDATORY: exam time and timer
The exam time is typed by the USER on the exam page itself: a start screen asks "How long should the exam go on?" and the user types the minutes, then the timer starts. Never ask for the time in chat. `durationMinutes` in a test file is only a suggested default. The exam must show a working countdown timer at the top. The book key is the official key. Full rules: `system/ai/exam-time-rules.md`.

## MANDATORY: VS Code theme
The exam website must look like the default VS Code dark theme (gray `#1e1e1e` background, `#d4d4d4` text). Never change it.

## MANDATORY: no mistakes
The user must never see a mistake. Be exact, never guess or invent, re-check everything (transcription, answers, build, timer, theme, push) before reporting, and report honestly. Full rules: `system/ai/quality-rules.md`.

## MANDATORY: take the test locally
The browser tool cannot open `file://` URLs. Serve the exam folder with `python -m http.server <port>` (run in background), take the test at `http://localhost:<port>/<name>.html`, then stop that server by its own process ID only. Never kill all python processes.

## MANDATORY: unique test titles
The exam page saves progress under the first 40 characters of the title, so two tests of the same skill must never start with the same 40 characters. Title form: `Cambridge NN Test N <Reading|Writing|Listening>` (two-digit book number; also `Trainer 2 Test N ...`, `Official Guide Test N ...`, and `Cambridge NN Test N Part P Listening` for the part exams). After adding a test or changing a title, run `node system/tools/check-titles.js`; it must print `OK` before you commit. Changing a title makes unfinished tests start again, so do not rename without a reason.

## MANDATORY: Cambridge book PDFs (Reading)
When the user gives a whole Cambridge book PDF, follow `.claude/skills/cambridge-book-reading/SKILL.md`: OCR it locally with `system/tools/book-ocr.js`, build one exam per test into `IELTS Tests/<Book>/Reading/Test N/`, then verify with `system/tools/verify-test.js` and the `ielts-book-verifier` agent. JSON format: `system/ai/test-schema.md`. Never edit `system/player/player.html`.

## MANDATORY: Cambridge Writing
Follow `.claude/skills/cambridge-book-writing/SKILL.md`, `system/ai/writing-instructions.md`, `writing-schema.md`, `writing-quality-rules.md`. Player `system/player/writing-player.html` (never edit); tools `validate-writing.js`, `build-writing.js`, `verify-writing.js`. Task 1 images ARE committed. Tests: `IELTS Tests/<Book>/Writing/Test N/`.

## MANDATORY: Cambridge Listening
Follow `.claude/skills/cambridge-book-listening/SKILL.md`, `system/ai/listening-instructions.md`, `listening-schema.md`. Player `system/player/listening-player.html` (never edit); tools `validate-listening.js`, `build-listening.js`. Audio files ARE committed (inlined as base64). Tests: `IELTS Tests/<Book>/Listening/Test N/`. Separate Part 3 and Part 4 exams (Cambridge 1-21) are in `IELTS Tests/<Book>/Listening/only part 3 and 4/part 3|part 4/Test N/`; make them only with `system/tools/split-listening.js`, never by hand (rules: `listening-instructions.md`, "Separate Part 3 and Part 4 exams"). In Cambridge 03-08 the audio folders in `books/` have other test numbers than the exams (Test 1 = folder `Test 3`, 2 = `Test 4`, 3 = `Test 1`, 4 = `Test 2`), for the full tests too: a wrong folder gives no error, so only a transcript proves the audio.
