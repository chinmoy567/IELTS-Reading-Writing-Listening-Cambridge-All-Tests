---
name: cambridge-book-writing
description: Turn a whole Cambridge IELTS book PDF into computer-based Writing exams, one per test (Task 1 image + Task 2), using local OCR and verified against the book. Use when the user gives a book PDF and asks for its writing tests.
---

# Cambridge book PDF -> Writing exams

Follow `system/ai/writing-instructions.md` ("Steps (Cambridge book PDF)") and `system/ai/writing-quality-rules.md`.
Output per test: `IELTS Tests/Cambridge IELTS NN/Writing/Test N/cambridgeNN-testN-writing.{json,html}` and `images/task1.png` beside them (committed).
Title: `Cambridge NN Test N Writing` (two-digit book number), unique in its first 40 characters because progress is saved under them. Check with `node system/tools/check-titles.js`.
Pipeline: OCR once (`book-ocr.js ... --writing`) -> read text -> LOOK at the Task 1 page image -> crop (`crop-image.js`) -> JSON -> `validate-writing.js` -> `build-writing.js` -> `verify-writing.js` -> `ielts-writing-verifier` agent until `VERDICT: CLEAN` -> take it locally -> commit and push per test. Finish every test of the book before reporting. Never read a whole PDF as images; never invent text.

Follow every `## MANDATORY` section in `AGENTS.md` (commit and push after every change, exam time and timer, VS Code theme, take the test locally, no mistakes). Writing rules: `system/ai/writing-instructions.md`, `writing-schema.md`, `writing-quality-rules.md`.
