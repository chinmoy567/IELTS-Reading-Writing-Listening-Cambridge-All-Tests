# Cambridge IELTS Practice

Computer-based Cambridge IELTS Reading, Writing and Listening tests you take in your browser. Only official Cambridge IELTS book tests are included; there is no screenshot-to-test feature.

## Use it
Open a test from `IELTS Tests/Cambridge IELTS NN/<Reading|Writing|Listening>/Test N/` (double-click the `.html`). A start screen asks how long the exam should go on: type the minutes and press Start. A countdown clock runs at the top. Reading and Listening are scored on Submit; Writing counts words live.

## Folders
```
IELTS Tests/  every Cambridge book's tests, one folder per book
books/        source book PDFs
audio/        listening audio
system/       players, tools, instructions (ai/), PRD (docs/)
```

## Building tests from a Cambridge book (needs Node.js)
Give the AI the book PDF (and audio for Listening). See `.claude/skills/cambridge-book-reading`, `cambridge-book-writing`, `cambridge-book-listening`.
```
node system/tools/validate-test.js <json>       node system/tools/build-exam.js <json>
node system/tools/validate-writing.js <json>    node system/tools/build-writing.js <json>
node system/tools/validate-listening.js <json>  node system/tools/build-listening.js <json>
```
Everything runs in your browser. Nothing is uploaded.
