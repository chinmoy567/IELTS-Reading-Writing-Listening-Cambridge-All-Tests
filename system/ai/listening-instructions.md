# Listening test workflow

## From screenshots or PDF pages

1. Read the Listening question pages (Parts 1–4, Questions 1–40).
2. Read the answer key page(s) for the Listening section.
3. Transcribe every question exactly into a JSON file following `system/ai/listening-schema.md`.
4. Copy the audio MP3 to `audio/test1.mp3` (relative to the JSON file).
5. Validate: `node system/tools/validate-listening.js <file.json>`
6. Build: `node system/tools/build-listening.js <file.json>`
7. Commit and push.

## From a Cambridge book PDF

For each test in the book:

1. OCR the listening question pages from the PDF (they come right after the test number page, before the Reading section).
2. OCR the answer key page (found in the "Listening and Reading answer keys" section).
3. Create the folder: `IELTS Tests/<Book Name>/Listening/Test N/`
4. Create `audio/` subfolder and copy the MP3 there.
5. Write the JSON file: `<book-slug>-testN-listening.json`
6. Validate, build (output goes next to the JSON), commit and push after each test.

## Question types

Listening uses the same question types as Reading:
- `gap` for fill-in-the-blank (table completion, note completion, sentence completion, summary completion)
- `mc` for multiple choice (choose one letter)
- `mc-multi` for choose TWO/THREE letters
- `dnd` for matching (choose from a box)
- `classify` for classification (match items to categories)
- `select` for dropdown matching

## Table completion

For table-completion questions, put an HTML `<table>` inside the `text` field with `{n}` gaps in table cells. The player renders these as actual tables with input fields in the gap positions.

## Audio

- Audio files ARE committed (like Writing Task 1 images — the exam needs them).
- The build tool inlines the audio as a base64 data URI, so the HTML is self-contained.
- Audio auto-plays when the user starts the exam.

## Answer key notes

- For "IN EITHER ORDER" answers (e.g., "21&22 IN EITHER ORDER"), use `mc-multi` type.
- For gap answers with alternatives, separate with `|` (e.g., `"10/ten"` becomes `"10|ten"`).
- Use the book's official answer key. Mark `answerKey: "official"`.

## Naming convention

- JSON: `cambridge21-test1-listening.json`
- HTML: `cambridge21-test1-listening.html` (built by the tool)
- Audio: `audio/test1.mp3`
