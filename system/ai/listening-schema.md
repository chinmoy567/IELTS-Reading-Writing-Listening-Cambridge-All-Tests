# Listening test JSON schema (system/player/listening-player.html)

```json
{
  "title": "Cambridge 21 Test 1 Listening",
  "module": "academic",            // "academic" | "general"
  "durationMinutes": 30,           // OPTIONAL: suggested default in the start-screen time box (the user types the real time on the page)
  "answerKey": "official",         // "official" (from the book) | "unofficial"
  "audio": "audio/test1.mp3",     // path relative to the JSON file
  "parts": [ Part, ... ]
}
```

## Title (must be unique)
Use the short form `Cambridge 21 Test 1 Listening` (separate part exams: `Cambridge 21 Test 1 Part 3 Listening`): book number with two digits, then test number, then skill. The player saves progress under the first 40 characters of the title, so two tests of one skill must never share them. After any new or changed title run `node system/tools/check-titles.js`; it must print `OK`.

## Part
```json
{
  "label": "Part 1",
  "title": "Oyster Bay Sailing Club Courses",   // optional section title shown above questions
  "groups": [ Group, ... ]
}
```

No passage — Listening Parts have only questions. The audio is played globally, not per-part.

Every group has `type`, `from`, `to` (first and last question number) and `instructions` (copied from the book, `<b>` allowed).

## Group types

All group types are **identical** to the Reading schema (`system/ai/test-schema.md`):

### `mc` – choose one letter
```json
{ "type":"mc","from":11,"to":16,"instructions":"Choose the correct letter, <b>A, B</b> or <b>C</b>.",
  "questions":[ {"n":11,"text":"Question?","options":{"A":"…","B":"…","C":"…"},"answer":"A"} ] }
```

### `mc-multi` – choose TWO (or more) letters; one group covers several numbers
```json
{ "type":"mc-multi","from":21,"to":22,"instructions":"Choose <b>TWO</b> letters, <b>A–E</b>.",
  "text":"Which TWO features …?","options":{"A":"…","B":"…","C":"…","D":"…","E":"…"},"answers":["B","D"] }
```

### `gap` – type words (table/note/sentence/summary completion)
```json
{ "type":"gap","from":1,"to":6,"instructions":"Complete the table below.<br>Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.",
  "title":"Oyster Bay Sailing Club Courses",
  "text":"<table HTML or prose with {1} … {6} gaps>",
  "answers":{"1":"10/ten","2":"weather","3":"safety","4":"discount","5":"dictionary","6":"certificate"} }
```
Separate accepted alternatives with `|`. Matching ignores case, extra spaces and a trailing full stop.

For **table completion** questions, use an HTML `<table>` inside the `text` field with `{n}` gaps in the cells. Example:
```json
"text":"<table><tr><th>Name</th><th>What you learn</th><th>Cost</th><th>Other</th></tr><tr><td>Taster day</td><td>introduction to sailing</td><td>£120 if booking one place</td><td>small groups (max {1} people)</td></tr></table>"
```

### `dnd` – drag a letter into a gap (matching)
```json
{ "type":"dnd","from":25,"to":30,"instructions":"Choose <b>SIX</b> answers from the box and write the correct letter, <b>A–H</b>, next to Questions 25–30.",
  "title":"Opinions",
  "list":{"A":"aimed at specialist audience","B":"now outdated"},
  "items":[ {"n":25,"label":"Article on invasive lionfish"} ],
  "answers":{"25":"G","26":"B","27":"F","28":"H","29":"A","30":"E"} }
```

### `classify` – classify statements into categories via radio buttons
```json
{ "type":"classify","from":17,"to":20,"instructions":"What ability is required for each of the following duties?",
  "list":{"A":"being well-organised","B":"being flexible","C":"working quickly"},
  "items":[ {"n":17,"label":"Prepping an actor"} ],
  "answers":{"17":"C","18":"A","19":"B","20":"C"} }
```

### `select` – choose a letter from a dropdown
Same as Reading.

## Numbering rules
- Use the numbers printed in the book.
- Every number in `from..to` must have exactly one answer.
- No two groups may share a number.
- Listening always has 40 questions numbered 1–40 across 4 parts.

## Allowed HTML
In any text field: `<i>`, `<b>`, `<br>`, and `<table>`, `<tr>`, `<th>`, `<td>` (for table-completion questions). Nothing else.
