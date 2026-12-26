# Test JSON schema (player/player.html)

```json
{
  "title": "Cambridge 21 Test 1 Reading",
  "module": "academic",            // "academic" | "general"
  "durationMinutes": 20,           // OPTIONAL: suggested default in the start-screen time box (the user types the real time on the page)
  "answerKey": "official",         // "official" (from the book's answer key) | "unofficial"
  "parts": [ Part, ... ]
}
```

## Title (must be unique)
Use the short form `Cambridge 21 Test 1 Reading` (other books: `Trainer 2 Test 1 Reading`, `Official Guide Test 1 Reading`): book number with two digits, then test number, then skill. The player saves progress under the first 40 characters of the title, so two tests of one skill must never share them. After any new or changed title run `node system/tools/check-titles.js`; it must print `OK`.

Most older Cambridge Reading tests have a longer title that is already unique; leave those as they are.

## Part
```json
{
  "label": "Part 3",
  "banner": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
  "passage": {
    "heading": "Title",
    "byline": "optional italic subtitle",
    "paragraphs": ["plain paragraph", { "label": "A", "text": "paragraph with a printed letter" }]
  },
  "groups": [ Group, ... ]
}
```

Every group has `type`, `from`, `to` (first and last question number) and `instructions` (copied from the book, `<b>` allowed).

## Group types

### `mc` – choose one letter
```json
{ "type":"mc","from":27,"to":30,"instructions":"Choose the correct letter, <b>A, B, C</b> or <b>D</b>.",
  "questions":[ {"n":27,"text":"Question?","options":{"A":"…","B":"…","C":"…","D":"…"},"answer":"D"} ] }
```

### `mc-multi` – choose TWO (or more) letters; one group covers several numbers
```json
{ "type":"mc-multi","from":11,"to":12,"instructions":"Choose <b>TWO</b> letters, <b>A–E</b>.",
  "text":"Which TWO of these are mentioned?","options":{"A":"…","B":"…","C":"…","D":"…","E":"…"},"answers":["B","D"] }
```
Each correct letter chosen scores 1 mark (order does not matter).

### `tfng` / `ynng` – True/False/Not Given or Yes/No/Not Given
```json
{ "type":"ynng","from":37,"to":40,"instructions":"…",
  "questions":[ {"n":37,"text":"Statement.","answer":"YES"} ] }
```
Answers: `TRUE|FALSE|NOT GIVEN` for `tfng`; `YES|NO|NOT GIVEN` for `ynng`.

### `dnd` – drag a phrase/heading/letter into a gap (summary, matching headings, sentence endings)
```json
{ "type":"dnd","from":31,"to":36,"instructions":"Complete the summary using the list below.",
  "title":"Optional box title",
  "list":{"A":"constant conflict","B":"additional evidence"},
  "text":"Although people have {31} to X, … is in {36} in the brain.",
  "answers":{"31":"G","32":"J","33":"H","34":"B","35":"E","36":"C"} }
```
- Use `text` for a paragraph with `{n}` gaps, **or** `items` for rows: `"items":[{"n":1,"label":"Paragraph B"}, …]` with the same `answers` map.
- Matching headings: list keys can be `"i","ii","iii"…` and `"showKeys": true` (default). Set `"showKeys": false` if the list has no letters.

### `classify` – classify statements into categories via radio buttons
```json
{ "type":"classify","from":1,"to":5,"instructions":"Classify the following statements as applying to A, B, or C.",
  "list":{"A":"Chek Lap Kok airport only","B":"Kansai airport only","C":"Both airports"},
  "items":[ {"n":1,"label":"having an area of over 1000 hectares"} ],
  "answers":{"1":"A","2":"A","3":"B","4":"C","5":"B"} }
```
Use for classification/matching questions where the same letter can be the correct answer for multiple questions (fewer option categories than questions). Each question gets independent radio buttons for every option. Do **not** use `dnd` for these — DnD chips can only be placed once.

### `select` – choose a letter from a dropdown (matching information to paragraphs)
```json
{ "type":"select","from":14,"to":18,"instructions":"Which paragraph contains the following information? Write the correct letter, <b>A–F</b>.",
  "options":{"A":"","B":"","C":"","D":"","E":"","F":""},
  "items":[ {"n":14,"label":"a reference to …","answer":"C"} ] }
```
Optional `"list"` object shows a reference list above the items (for example names A–D).

### `gap` – type words (sentence/note/table/flow-chart/short-answer completion)
```json
{ "type":"gap","from":1,"to":3,"instructions":"Write <b>NO MORE THAN TWO WORDS</b> from the text.",
  "title":"Optional box title",
  "text":"The island was named after {1}. It is known for its {2}.",
  "answers":{"1":"a sailor","2":"coral reefs|coral reef"} }
```
Separate accepted alternatives with `|`. Matching ignores case, extra spaces and a trailing full stop.

## Numbering rules
- Use the numbers printed in the book.
- Every number in `from..to` must have exactly one answer.
- No two groups may share a number.

## Allowed HTML
In any text field: `<i>`, `<b>` and `<br>` (line break, for notes boxes and multi-line instructions). Nothing else.
