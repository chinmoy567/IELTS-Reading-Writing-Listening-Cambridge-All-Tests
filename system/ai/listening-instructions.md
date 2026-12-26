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

- Title: `Cambridge NN Test N Listening` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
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

## Separate Part 3 and Part 4 exams

Cambridge 1-21 also have Part 3 and Part 4 as their own exams: 10 questions each (21-30 or 31-40, the book's numbers), not 40.

**Cambridge 01 has its own question numbers** (the tool allows them only for this book), so the full score is not always 10:

| Cambridge 01 | Part 3 | Part 4 |
|---|---|---|
| Test 1 | 22-31 | 32-41 |
| Test 2 | 21-32 | 33-41 |
| Test 3 | 24-32 | 33-42 |
| Test 4 | 22-31 | 32-42 |

**Cambridge 07** labels its parts "Section 3" and "Section 4"; the tool accepts this only for that book and copies it unchanged.

```
IELTS Tests/Cambridge IELTS NN/Listening/only part 3 and 4/
  part 3/Test N/cambridgeNN-testN-part3-listening.json, .html, audio/testN-part3.mp3
  part 4/Test N/cambridgeNN-testN-part4-listening.json, .html, audio/testN-part4.mp3
```

Make them from the finished full test: `node system/tools/split-listening.js <book>` (add `--test N` for one test). It copies `parts[2]` and `parts[3]` unchanged, copies the audio, writes the JSON, then validates and builds.

- **Never edit these JSON files by hand.** If a question or answer is wrong, fix the full test first, then run the tool again.
- **Title:** `Cambridge NN Test N Part P Listening`. The player saves progress under the first 40 characters of the title, so the title must be unique within them.
- **`durationMinutes`:** the audio length rounded up to a whole minute, plus 2. The tool works it out.
- **Audio, one file per section** (most books): copied from `books/Cambridge IELTS NN/audio/Test N/Section 3.mp3` and `Section 4.mp3`.
- **Audio folders with other test numbers** (Cambridge 12 and 03-08): the folder number is not the exam's test number, so the plain command would stop (12) or use the wrong recording without any error (03-08). Copy the 8 files to a temporary folder outside the project as `test1-part3.mp3` ... `test4-part4.mp3`, then run the tool with `--audio-dir <folder>`. Never rename anything in `books/`, and keep the names Test 1-4 in the exams.
  - **Cambridge 12:** Test 1 = audio `Test 5`, Test 2 = `Test 6`, Test 3 = `Test 7`, Test 4 = `Test 8`.
  - **Cambridge 03, 04, 05, 06, 07 and 08:** Test 1 = audio `Test 3`, Test 2 = `Test 4`, Test 3 = `Test 1`, Test 4 = `Test 2`. The question order in the books is right; only the audio folders are misnumbered. The full Listening Tests 1-4 follow the same rule: `audio/testN.mp3` is Sections 1-4 of the matching folder joined in order, byte for byte. So comparing a part with the full test proves nothing; only a transcript does. In Cambridge 01 and 02 the folder numbers are right.
  - For every book, check with a local transcript that the audio matches the questions; a folder number alone is not proof.
- **Audio, one long file per test** (Cambridge 21): first cut `testN-part3.mp3` and `testN-part4.mp3` into a temporary folder outside the project, then run the tool with `--audio-dir <folder>`. Find the cut points with ffmpeg `silencedetect` and a local transcript, cut inside a silence with `ffmpeg -ss <start> -to <end> -i <in> -c copy <out>` (no re-encoding), and keep each part's introduction and last answer. Transcribe the cut files again to check them. Never upload the audio.
- **Test each exam** in Chrome: start screen, timer, audio play and seek, full score with the right answers (10/10, except Cambridge 01), 0 with wrong ones, and progress kept after a reload.
