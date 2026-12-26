---
name: cambridge-book-listening
description: Build ALL Listening tests of one Cambridge IELTS book from its audio files and PDF. Use when the user gives audio files and asks for listening tests, or invokes /cambridge-book-listening.
---

# Cambridge book PDF + audio -> Listening exams

Follow `AGENTS.md` (all MANDATORY sections) and `system/ai/listening-instructions.md` + `system/ai/listening-schema.md`.

## Input

The user provides:
- **Audio files**: 4 MP3 files (one per test), either as a folder path or individual file paths.
- **Book number** (e.g. 21): determines the PDF path and output folder.

The book PDF is at `books/Cambridge IELTS <NN>/Cambridge IELTS <NN> Academic.pdf`.

## Output layout

```
IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/
  ├── cambridge<NN>-test<N>-listening.json
  ├── cambridge<NN>-test<N>-listening.html
  └── audio/
      └── test<N>.mp3
```

## Steps (per test, repeat for all 4)

### 1. Find the Listening pages in the PDF

Listening sections appear after the Speaking section of the previous test (or at the start of the book for Test 1). Each test's Listening has 4 Parts (Q1–40) spanning ~5 pages. The answer key is in the "Listening and Reading answer keys" section near the end of the book.

Scan the PDF table of contents (page 3–5) or search for "LISTENING" headings to find the page ranges. Each test's Listening typically starts on the page after a "Test N" title page.

### 2. Copy audio

```
mkdir -p "IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/audio/"
cp "<source>/test N.mp3" "IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/audio/testN.mp3"
```

Audio files ARE committed (the exam needs them).

### 3. Read the question pages from the PDF

Read the PDF pages for this test's Listening section (typically 5–6 pages covering Parts 1–4). Read as page images so you can see tables, maps, flow-charts, and exact formatting.

### 4. Read the answer key

Read the answer key page for this test from the PDF. The answer keys are in the "Listening and Reading answer keys" section. The LISTENING key comes before the READING key on each test's answer page.

### 5. Create the JSON

Write `cambridge<NN>-test<N>-listening.json` following `system/ai/listening-schema.md` exactly:

- Transcribe every question word-for-word from the book (curly quotes, en dashes, italics as `<i>`)
- Use the correct question type: `gap` for fill-in, `mc` for single choice (answer on each question object as `"answer"`), `mc-multi` for choose TWO/THREE, `dnd` for matching/map/flow-chart, `classify` for classification
- For `mc` type: each question object needs `"answer": "B"` (NOT answers at group level)
- For `mc-multi` type: answers is an array `["B", "E"]`
- For `dnd` type: answers is an object `{"15": "F", "16": "B"}`
- For `gap` type: use `|` for alternative answers (e.g., `"250|two hundred and fifty"`)
- For "IN EITHER ORDER" pairs: use `mc-multi` type
- Table completion: put HTML `<table>` in the `text` field with `{n}` gaps
- Title: `Cambridge <NN> Test <N> Listening` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
- Set `"answerKey": "official"`, `"audio": "audio/testN.mp3"`

### 6. Validate

```
node system/tools/validate-listening.js "IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/cambridge<NN>-testN-listening.json"
```

Must report `OK: 40 questions (1-40), 4 part(s), key: official`. Fix any errors.

### 7. Build

```
node system/tools/build-listening.js "IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/cambridge<NN>-testN-listening.json"
```

### 8. Verify against the book

Launch a fork agent to independently verify every question, option, instruction, and answer against the book PDF. Fix any discrepancy it finds, then re-validate and re-build.

### 9. Commit and push

```
git add "IELTS Tests/Cambridge IELTS <NN>/Listening/Test N/"
git commit -m "Add Cambridge IELTS <NN> Listening Test N"
git push
```

## Hard rules

- Never invent text — transcribe exactly from the book.
- Never edit player files (`listening-player.html`).
- Follow every MANDATORY section of `AGENTS.md`.
- Finish ALL tests of the book before reporting. Do not stop after one test.
- If a test folder already has its JSON and HTML, skip it and say so.
- Never say "perfect" without the verifier report.

## Final report

For each test: built yes/no, verified yes/no, verifier verdict, commit hash, anything doubtful.

## Maps and pictures
Never leave a map, plan or diagram out. Look in the book page first, crop it, embed it as an inline `<img>` data URI in the group's `text`; if the book does not have it, search the web for the official Cambridge picture and never invent one. Full rules: `system/ai/listening-instructions.md` section "Maps, plans and pictures".
