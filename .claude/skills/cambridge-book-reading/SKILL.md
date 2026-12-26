---
name: cambridge-book-reading
description: Reading only (Writing: cambridge-book-writing). Turn a whole Cambridge IELTS book PDF (scanned or text) into computer-based Reading exams, one per test, cheaply (local OCR, not page images) and verified against the book. Use when the user gives an IELTS/Cambridge book PDF and asks for its reading tests.
---

# Cambridge book PDF -> Reading exams (low-token pipeline)

Follow `AGENTS.md` (all MANDATORY sections) and `system/ai/instructions.md` + `system/ai/test-schema.md`. This skill only changes HOW the book text is read.
**Never read the whole PDF as images.** Use the local OCR tools; look at an image only where listed below.

## Output layout
`IELTS Tests/<Book name>/Reading/Test N/<book>-testN-reading.json` + `.html` (one folder per test). The PDF may be committed to GitHub.

## Steps
1. **OCR the book once** (free, local, ~1.5 min for 140 pages; resumable):
   `node system/tools/book-ocr.js "<book.pdf>" "<scratchpad>/book"`
   It prints each test's `readingStart`, `readingEnd`, `keyPage`. Check they look right (Reading starts at a page headed READING PASSAGE 1). If a PDF already has a text layer, `pdftotext` is enough, but the OCR route also works.
2. **Extract one test as text:** `node system/tools/book-extract.js "<scratchpad>/book" N "<scratchpad>/testN.txt"` and Read that file (text, not images).
3. **Write the JSON** exactly as printed (curly quotes ‘ ’ “ ”, en dashes –, italics `<i>`, paragraph letters, footnotes as a final italic paragraph, numbers as in the book). Question types per the schema. Instruction lines copied from the book. Mark `"answerKey": "official"` when the book has a key. Title: `Cambridge NN Test N Reading` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
4. **Look at images only for:** (a) the answer-key page (OCR cannot read single-letter answers: view that ONE image and copy every answer; letters AND words), (b) tables, flow charts, diagrams, word-bank boxes, two-column layouts, (c) any line the OCR text garbles (`ofa`, `fl11ther`, digits inside words).
5. `node system/tools/validate-test.js <json>`, `node system/tools/build-exam.js <json>`, then move the built HTML next to the JSON.
6. **Verify against the book (mandatory):** `node system/tools/verify-test.js <json> "<scratchpad>/book" N`.
   - `FAIL` = fix. `CHANGED / MISSING / EXTRA` = a real word-level difference: look at that page image and fix the JSON if the book differs.
   - Warnings that are only OCR noise or the page header/footer (`ieltsxpress`, `reading`, digits) are fine, but say you checked them.
   - Then compare the **letter answers** with the key-page image (the tool lists which questions).
7. **Independent check:** run the `ielts-book-verifier` agent on each finished test (fresh context, it reports only). Fix whatever it reports, re-run steps 5-6.
8. **Take the test locally** (AGENTS.md rule: `python -m http.server` in the test folder, background, kill by its own PID) and report the score. A key you typed from the book must score 40/40.
9. **Commit and push after every test**, then report: counts, what was verified, what was only checked by OCR, anything doubtful. Never claim "perfect" without the verifier report.

## Why this is cheap
OCR text replaces ~12 page images per test with ~12 pages of text; images are used for roughly 1-3 pages per test. The verifier tool finds copy errors that eyes miss (it found 3 in a test built from an older transcription).
