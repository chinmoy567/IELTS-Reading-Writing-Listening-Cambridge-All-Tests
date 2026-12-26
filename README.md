# Cambridge IELTS Practice

Computer-based Cambridge IELTS Reading, Writing and Listening tests you take in your browser. Only official Cambridge IELTS book tests are included; there is no screenshot-to-test feature.

## Use it
Open a test from `IELTS Tests/Cambridge IELTS NN/<Reading|Writing|Listening>/Test N/` (double-click the `.html`). A start screen asks how long the exam should go on: type the minutes and press Start. A countdown clock runs at the top. Reading and Listening are scored on Submit; Writing counts words live.

**Listening Part 3 or Part 4 only (Cambridge 1-21):** open `IELTS Tests/Cambridge IELTS NN/Listening/only part 3 and 4/part 3/Test N/` or `.../part 4/Test N/`. Each exam has 10 questions (21-30 or 31-40) and only that part's audio. Cambridge 1 keeps its own question numbers, so its exams have 9 to 12 questions.

## Coverage
| Book | Reading | Writing | Listening |
|---|---|---|---|
| Cambridge IELTS 1-21 | built | built | built, plus separate Part 3 and Part 4 exams |
| Cambridge IELTS Trainer 2 Academic, The Official Cambridge Guide to IELTS | built | built | - |

## Folders
```
IELTS Tests/  every Cambridge book's tests, one folder per book
books/        one folder per book: books/Cambridge IELTS NN/ holds the book PDF
              and audio/Test T/Section S.mp3 (Cambridge 21: audio/Test T.mp3, one file per test)
system/       players, tools, instructions (ai/), PRD (docs/)
```

## Building tests from a Cambridge book (needs Node.js)
Give the AI the book PDF (and audio for Listening). See `.claude/skills/cambridge-book-reading`, `cambridge-book-writing`, `cambridge-book-listening`.
```
node system/tools/validate-test.js <json>       node system/tools/build-exam.js <json>
node system/tools/validate-writing.js <json>    node system/tools/build-writing.js <json>
node system/tools/validate-listening.js <json>  node system/tools/build-listening.js <json>
node system/tools/split-listening.js <book>     (separate Part 3 and Part 4 exams from finished listening tests)
node system/tools/check-titles.js               (fails if two tests would share one saved progress)
```
Everything runs in your browser. Nothing is uploaded.
