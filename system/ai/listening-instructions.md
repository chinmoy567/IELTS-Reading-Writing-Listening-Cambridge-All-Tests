# Listening test workflow

## From the book PDF pages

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

## Maps, plans and pictures (MANDATORY: never leave them out)

**Problem (found on Cambridge IELTS 16, Tests 1 and 4):** a "Label the map/plan" question (Q15-20) was first built as a bare letter list, so the exam page did not show the map. The player has no image field, and students cannot answer a map question without seeing the map.

**Solution, in this order:**
1. **Look in the book first.** The map is printed on the question page (the page with "Label the map below"). Use the page image made by `node system/tools/book-ocr.js` (`<scratch>/p-NNN.png`).
2. **Crop it** from that page image: `node system/tools/crop-image.js <page.png> <map.png> <x> <y> <w> <h>`. Open the cropped PNG and check that every letter, label, key and compass is visible and nothing is cut off.
3. **Embed it in the JSON** as an inline image in the group's `text` field (the player writes text fields as raw HTML, so the exam stays one self-contained file, no extra files):
   `"text": "<img src=\"data:image/png;base64,...\" alt=\"<map title>\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;background:#fff\">"`
   Keep the group as `dnd` with `"list"` = the letters (`"showKeys": false`), the `title` = the map's printed title and `items` = the numbered places. The same applies to any plan, diagram or picture that questions depend on.
4. **If the book page is missing, unreadable or the picture is cut off, search the web properly** for the same official Cambridge IELTS map (book, test and part number, the printed title and labels), and rebuild it only from that official source. Never invent or redraw a map from guesses. If it still cannot be found, stop and tell the user exactly which test and question is blocked.
5. Validate, build, open the exam locally (Part 2), confirm the map is visible, and fill all answers to get 40/40. Commit and push after each step.

The map letters are only the answer labels: the picture plus the letters must both be shown.
