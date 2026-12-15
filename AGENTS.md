# Project instructions (any AI tool)

## MANDATORY: commit and push after every change
After EVERY change, however small, you MUST `git add` the changed files, `git commit` with a clear message, and `git push`, before you do anything else or end your reply. Never force-push, never commit secrets, never leave work uncommitted. Full rules: `system/ai/git-rules.md`.

This project turns screenshots of IELTS Reading material into a computer-based IELTS Reading exam.

**When the user sends IELTS images or asks for a reading test:** read and follow `system/ai/instructions.md`.
JSON format: `system/ai/test-schema.md`. Folder map: `README.md`.

Short version: transcribe the images exactly into `tests/<name>.json` (never edit the player), validate with `node system/tools/validate-test.js tests/<name>.json`, build with `node system/tools/build-exam.js tests/<name>.json`, then tell the user to double-click `exams/<name>.html`.
Never invent text. Ask for a clearer image if anything is unreadable.

## MANDATORY: exam time and timer
The exam time is typed by the USER on the exam page itself: when the HTML opens, a start screen asks "How long should the exam go on?" and the user types the minutes, then the timer starts. Never ask the user for the time in chat and never block building on it. `durationMinutes` in the test file is optional and only a suggested default shown in that box (the minutes the user gave, if they gave any; else 60 for a full 3-part test, 20 for one part). The exam must show a working countdown timer at the top. Use the user's answer screenshots as the official key; if the user sends no answers, work out the right answers from the passage yourself (mark the key unofficial), then take the test and report the score. Full rules: `system/ai/exam-time-rules.md`.

## MANDATORY: VS Code theme
The exam website must look like the default VS Code dark theme (gray `#1e1e1e` background, `#d4d4d4` text). Never change it. Full rules: `system/ai/exam-time-rules.md`.

## MANDATORY: archive finished tests
When a test is finished (taken and scored, or the user says done), `git mv` its `tests/<name>.json` and `exams/<name>.html` into `archive/`, then commit and push. Also, before building a NEW test, move every older test and exam in `tests/` and `exams/` into `archive/` so only the newest stays. Never delete. Full rules: `system/ai/archive-rules.md`.

## MANDATORY: images folder
Read the user's screenshots (passage, questions, answers) from the `images/` folder. They are private and git-ignored: never commit or push them. Full rules: `system/ai/instructions.md`.

## MANDATORY: no mistakes
The user must never see a mistake. Be exact, never guess or invent, re-check everything (transcription, answers, files you edited, build, timer, theme, push) before reporting, and report honestly. Full rules: `system/ai/quality-rules.md`.

## MANDATORY: take the test locally
The browser tool cannot open `file://` URLs. Serve `exams/` with `python -m http.server <port>` (run in background), take the test at `http://localhost:<port>/<name>.html`, then stop that server by its own process ID only. Never kill all python processes. Full rules: `system/ai/exam-time-rules.md`.

## MANDATORY: Cambridge book PDFs
When the user gives a whole IELTS/Cambridge book PDF, follow `.claude/skills/cambridge-book-reading/SKILL.md`: OCR it locally with `system/tools/book-ocr.js` (never read the whole PDF as images), build one exam per test into `IELTS Tests/<Book>/Reading/Test N/`, then verify with `system/tools/verify-test.js` and the `ielts-book-verifier` agent before reporting. The book key is the official key.

## MANDATORY: IELTS Writing module
Writing (Task 1 image + Task 2) is a sibling of Reading: follow `system/ai/writing-instructions.md`, `writing-schema.md`, `writing-quality-rules.md`. Fixed player `system/player/writing-player.html`; write only the JSON; tools `validate-writing.js`, `build-writing.js`, `verify-writing.js`. All MANDATORY rules above apply (timer typed on the start screen, VS Code dark, commit and push, archive, local test, no mistakes). Exception to the images rule: Writing Task 1 images ARE committed (the exam needs them); private screenshots in `images/` are never committed. Book tests: `IELTS Tests/<Book>/Writing/Test N/`. Never edit `player.html` or the Reading tools.

## MANDATORY: IELTS Listening module
Listening (audio + 4 parts, 40 questions) is a sibling of Reading and Writing: follow `system/ai/listening-instructions.md`, `listening-schema.md`. Fixed player `system/player/listening-player.html`; write only the JSON; tools `validate-listening.js`, `build-listening.js`. All MANDATORY rules above apply (timer typed on the start screen, VS Code dark, commit and push, archive, local test, no mistakes). Audio files ARE committed (the exam needs them); the build tool inlines them as base64. Book tests: `IELTS Tests/<Book>/Listening/Test N/` with `audio/` subfolder for the MP3. Never edit `listening-player.html`. When the user gives audio files for a Cambridge book, follow `.claude/skills/cambridge-book-listening/SKILL.md` or use `/cambridge-book-listening <book number> "<audio folder path>"`.
