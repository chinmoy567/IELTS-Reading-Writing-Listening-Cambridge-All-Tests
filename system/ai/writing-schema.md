# Writing test JSON schema (system/player/writing-player.html)

```json
{
  "title": "Cambridge 21 Test 1 Writing",
  "module": "academic",          // "academic" | "general"
  "durationMinutes": 60,         // OPTIONAL: suggested default in the start-screen time box (the user types the real time on the page)
  "tasks": [ Task, Task ]
}
```

## Title (must be unique)
Use the short form `Cambridge 21 Test 1 Writing` (other books: `Trainer 2 Test 1 Writing`, `Official Guide Test 1 Writing`): book number with two digits, then test number, then skill. The player saves progress under the first 40 characters of the title, so two tests of one skill must never share them. After any new or changed title run `node system/tools/check-titles.js`; it must print `OK`.

## Task
```json
{
  "label": "Task 1",
  "minWords": 150,
  "suggestedMinutes": 20,
  "prompt": "<b>WRITING TASK 1</b><br>You should spend about 20 minutes on this task.<br>…",
  "image": "images/task1.png",     // path relative to the JSON file, or null (Task 2, General Training letters)
  "imageAlt": "Short description for screen readers",
  "imageDescription": "Optional: text version of the chart or diagram (not shown in the exam)"
}
```

- `tasks` has 1 or 2 entries. Normal test: Task 1 (`minWords` 150, `suggestedMinutes` 20) and Task 2 (`minWords` 250, `suggestedMinutes` 40).
- `prompt` is copied word for word from the book, including the "You should spend about…" line and the "Write at least N words." line. Never paraphrase.
- Academic Task 1 needs an `image` (chart, graph, table, map, process diagram). General Training Task 1 is a letter prompt and has `image: null`. Task 2 has `image: null`.
- `image` must be a PNG or JPEG file that exists next to the JSON (for book tests: `IELTS Tests/Cambridge IELTS NN/Writing/Test N/images/task1.png`). Writing images ARE committed (the exam needs them).
- The build inlines the image as a base64 data URI, so the exam HTML is one self-contained file.

## Allowed HTML
In `prompt`: `<i>`, `<b>` and `<br>` only. No other tags.

## Word counting (fixed rule, same in the page and in the tests)
Split the text on whitespace; count every piece that contains at least one letter or digit. A hyphenated word ("well-known") is one word; a lone dash or symbol is not a word; empty text is 0.

## No scoring
Writing has no answer key and no automatic score. The page keeps the essays, counts words, and offers Download .txt and Copy essay.
