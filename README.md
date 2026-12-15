# IELTS Exam Maker

Turn screenshots of IELTS material into computer-based IELTS Reading, Writing and Listening tests you take in your browser.

## Use it
1. Open this folder in your AI tool (Claude Code, GitHub Copilot, Antigravity).
2. Attach the passage, question and **answer** screenshots (optional: with none, the AI works out the answers and takes the test itself), Say: **"make me a reading test"**.
   (When you open the exam HTML, a start screen asks how long the exam should go on: type the minutes and press Start.)
3. The AI creates the test and builds the exam.
4. **Double-click the new file in `exams/`** and take the test. A countdown clock runs at the top. Results appear when you press Submit.

## What you see
```
exams/        your ready exams: double-click one              ← you use this
tests/        the test data, one file per test                ← the AI writes this
books/        source book PDFs (committed to GitHub)
IELTS Tests/  every Cambridge book's tests (Reading, Writing, Listening), one folder per book
archive/      finished tests (single tests you are done with)
system/       everything that makes it work                   ← you can ignore it
  ai/           the instructions the AI follows (one master copy)
  player/       the exam screen
  tools/        checks a test, builds an exam
  docs/         the plan (PRD)
README.md, AGENTS.md
.claude/ .github/ .agent/   tiny signposts for Claude Code, Copilot, Antigravity
                            (the tools need these at the top level; they point to system/ai)
```

## Whole Cambridge book (PDF)
Give the AI the PDF and say "make the reading tests from this book". It OCRs the book locally (free), builds one exam per test into `IELTS Tests/<Book>/Reading/Test N/`, and checks every test against the book with `system/tools/verify-test.js` and the `ielts-book-verifier` agent. See `.claude/skills/cambridge-book-reading/SKILL.md`.

## Commands (needs Node.js)
```
node system/tools/validate-test.js tests/<name>.json
node system/tools/build-exam.js    tests/<name>.json
```
No Node? Open `system/player/player.html` and choose the `.json` file instead.

Everything runs in your browser. Nothing is uploaded. Keep the test files private: they contain book content.

## Writing (Task 1 + Task 2)
Same idea for IELTS Writing: say "make me a writing test" (or give a Cambridge book PDF). Book tests go to `IELTS Tests/<Book>/Writing/Test N/` (HTML + JSON + `images/task1.png`); manual tests use `writing-tests/` and `writing-exams/`. The exam asks the minutes on its start screen, counts words live, keeps your draft, and lets you download or copy your essay (no automatic score). Rules: `system/ai/writing-instructions.md`.
```
node system/tools/validate-writing.js <writing.json>
node system/tools/build-writing.js    <writing.json>
```

## Listening (audio + 4 parts)
Same idea for IELTS Listening: provide the audio MP3 and question pages (or a Cambridge book PDF). Book tests go to `IELTS Tests/<Book>/Listening/Test N/` (HTML + JSON + `audio/test1.mp3`). The exam plays the audio, shows all 40 questions, starts a countdown timer, and scores automatically on submit. Rules: `system/ai/listening-instructions.md`.
```
node system/tools/validate-listening.js <listening.json>
node system/tools/build-listening.js    <listening.json>
```
