---
description: Build ALL Listening tests of one Cambridge IELTS book (usage: /cambridge-book-listening 19 "c:\path\to\audio folder")
argument-hint: <book number> "<path to folder with audio files>"
---

Build the LISTENING tests for Cambridge IELTS book $ARGUMENTS.

Parse the arguments: the first word is the book number (NN), the rest is the path to the folder
containing the audio MP3 files (e.g. `test 1.mp3`, `test 2.mp3`, `test 3.mp3`, `test 4.mp3`).
The book PDF is at `books/Cambridge IELTS NN/Cambridge IELTS NN Academic.pdf`.

Run the skill `.claude/skills/cambridge-book-listening/SKILL.md` for every test (normally 4).
Do not build reading, writing or speaking. Do not touch other books.
Never overwrite finished work: if a test folder already holds its JSON and HTML, skip it and say so.

## MANDATORY: finish the WHOLE book

One command = EVERY Listening test of the book, each fully built, verified and pushed.
Do not stop after one test, do not ask "shall I continue?", do not hand back a partial result.
Only a real blocker (missing audio file, unreadable PDF page) may pause the work.
Report only after the last test is done, listing every test.

## Audio file discovery

Look in the given folder for files matching patterns like:
- `test 1.mp3`, `test 2.mp3`, etc.
- `Test1.mp3`, `Test2.mp3`, etc.
- Any MP3 files — if exactly 4, map them to tests 1–4 in order.

If fewer than 4 audio files are found, build only the tests that have audio and report which are missing.

## Steps per test

1. Copy audio to `IELTS Tests/Cambridge IELTS NN/Listening/Test N/audio/testN.mp3`
2. Read the Listening question pages from the PDF (find them by scanning for "LISTENING" headings)
3. Read the answer key page from the PDF (in the answer keys section near the end)
4. Create the JSON following `system/ai/listening-schema.md`
5. `node system/tools/validate-listening.js <json>` — must report OK with 40 questions
6. `node system/tools/build-listening.js <json>`
7. Launch a fork agent to verify every question against the book PDF — fix any issues found
8. Commit and push: `Add Cambridge IELTS NN Listening Test N`

## Hard rules

Follow every MANDATORY section of `AGENTS.md`. Never invent text. Never edit player HTML files.
Never say "perfect" without the verifier report.

## Final report (per test)

Built yes/no, verified yes/no, verifier verdict, commit hash, and anything doubtful.
