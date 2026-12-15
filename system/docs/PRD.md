> Update: screenshot-to-test was removed. The product is Cambridge IELTS practice only, built from Cambridge book PDFs/audio. Sections below mentioning screenshots are historical.

# PRD: IELTS Screenshot-to-Exam (Computer-Based Reading)

Status: v2 | Date: 2026-12-04

## 1. Goal
The user sends screenshots of IELTS Reading material. Any AI coding tool (Claude Code now; GitHub Copilot or Antigravity after the Claude subscription ends) turns them into a test file. The user opens it in a browser and takes it exactly like the computer-delivered IELTS Reading test, then sees results.

## 2. User
A solo IELTS candidate. One user, no accounts.

## 3. Architecture (important)
Two parts, kept separate so that any AI tool can do the work:

| Part | File | Who changes it |
|---|---|---|
| **Exam player** (fixed) | `system/player/player.html` | Only when a feature is added. Never per test. |
| **Test data** (one per test) | `tests/<name>.json` | The AI writes it from the screenshots. |

The AI only writes JSON. That is small, easy to validate, and works in any tool, free or paid.

## 3a. What the user sends each time
1. Passage screenshots. 2. Question screenshots. 3. **Answer** screenshots (the official key). 4. (Optional) a suggested time. The real time is typed on the exam page.
Usually Part 3; sometimes Part 2 only, Part 1 only, or all 3 parts.

### Time rules
- The user types the exam time (minutes) on a start screen when the exam HTML opens; the timer starts after they press Start.
- `durationMinutes` in the test file is optional: only the suggested default in that box (60 for 3 parts, 20 for one part, or what the user said in chat).
- The AI never asks for the time in chat.
- Answers come from the user's answer screenshots (`answerKey: official`). Unofficial keys only if the user sent none.
- Everything must look and behave like the real computer-delivered IELTS Reading test.

## 4. Workflow
1. User attaches the screenshots in the AI tool and says "make a reading test".
2. The AI follows the skill (`system/ai/instructions.md`), writes `tests/<name>.json`, validates it with `node system/tools/validate-test.js`.
3. The AI runs `node system/tools/build-exam.js tests/<name>.json`, which creates `exams/<name>.html` (player + test in one file).
4. User double-clicks `exams/<name>.html` and sits the test. Without Node, the user opens `system/player/player.html` and chooses the JSON file instead.

## 5. Instruction files for AI tools
The full instructions live in one place: `system/ai/instructions.md` (steps and rules) and `system/ai/test-schema.md` (exact JSON format). Each tool reads its own small signpost file, which points there:

| Tool | Signpost it reads |
|---|---|
| Claude Code | `.claude/skills/ielts-reading-exam/SKILL.md`, `.claude/agents/ielts-exam-builder.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Antigravity | `.agent/workflows/build-ielts-test.md` |
| Any other tool | `AGENTS.md` |

The signposts must stay at the top level of the project because the tools only look there.

## 6. Exam player requirements (match the real computer-delivered IELTS Reading)
- **Header:** test title, countdown timer, Review (flag) button, Notepad, Fullscreen, Options, Submit.
- **Part banner** with the printed instruction for the part.
- **Split screen:** passage left, questions right, draggable divider.
- **Footer navigator:** every part is shown. The current part lists its question numbers; other parts show "x of y answered". Answered questions are marked, flagged questions show ⚑. Previous/next arrows move question to question and across parts.
- **Highlight and Note:** select passage text; popup offers Highlight or Note. Click a highlight to remove it. Notepad panel lists notes with search. Highlights persist when switching parts.
- **Options:** Contrast (black on white, white on black, black on yellow), text size, help text.
- **Timer (mandatory):** a large countdown clock at the top (mm:ss, for example 19:58) that ticks every second, shows time used so far, turns red in the last 5 minutes, can be hidden/shown (as in the real test), and submits the exam automatically at 00:00. It is clock-based, so it stays correct if the tab is in the background. No extra time to transfer answers.
- **Submit:** confirmation that lists unanswered questions.
- **Refresh safety:** answers, flags and remaining time are kept in the browser until Submit.

## 7. Question types
| Type | How the candidate answers |
|---|---|
| `mc` | One letter (radio buttons) |
| `mc-multi` | Choose TWO or more letters (checkboxes, limited to the allowed number) |
| `tfng`, `ynng` | TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN buttons |
| `dnd` | Drag a phrase, heading or letter into a gap (click-to-place also works). Summary, matching headings, sentence endings |
| `select` | Dropdown letter. Matching information to paragraphs |
| `gap` | Type words. Sentence, note, table, flow-chart completion and short answer; accepts alternatives, ignores case |

## 8. Results
- Score out of total, percentage, and per-part score.
- Approximate band (Academic or General Training scale) **only** for a full 40-question test.
- Table of every question: your answer, correct answer, ✓/✗. The test page also marks right and wrong answers inline.
- **Retake** and **Review test** buttons.

## 9. Answer key rules
- Official key supplied by the user → used, `answerKey: "official"`.
- Otherwise the AI derives the answers from the passage, `answerKey: "unofficial"`, and the results screen says so.

## 10. Privacy
- Everything runs locally in the browser. Nothing is uploaded. Keep test files private: they contain copyrighted book content.

## 11. Out of scope
Listening, Writing, Speaking; accounts; score history across tests; teacher marking; automatic reading of images inside the browser (the AI tool reads the images).

## 12. Success checks
- Every question in the screenshots appears with the right input type and correct number.
- `node system/tools/validate-test.js` passes before the user is told the test is ready.
- All player features in section 6 work; scoring matches the key.
- A different AI tool can produce a working test by following only `AGENTS.md` and the skill files.

## 13. Folder map
```
README.md                        how to use + folder map
AGENTS.md                        signpost for any AI tool
exams/                           generated exams, double-click to start
tests/                           test data files (JSON), written by the AI
system/
  ai/instructions.md             master instructions for every AI tool
  ai/exam-time-rules.md          mandatory time, answer-key and timer rules
  ai/git-rules.md                mandatory commit-and-push rules
  ai/test-schema.md              exact JSON format
  player/player.html             exam player (fixed)
  tools/validate-test.js         checks a test file
  tools/build-exam.js            builds exams/<name>.html from a test file
  docs/PRD.md                    this document
.claude/  .github/  .agent/      signposts for Claude Code, Copilot, Antigravity
```

## 14. Open items
- Matching-headings list with Roman numerals and audio-less layouts: supported by `dnd`; confirm with a real example when one appears.
- Phone use: layout stacks vertically; drag-and-drop on touch is click-to-place only.

## 7. Writing module (added)
Sibling of Reading. Fixed player `system/player/writing-player.html`; one JSON per test (`system/ai/writing-schema.md`); `validate-writing.js` and `build-writing.js` (images inlined as base64, one self-contained HTML). Split pane (prompt + Task 1 image left, answer box right), Task 1/Task 2 tabs, live word count (red under the minimum), localStorage draft cleared on submit, same deadline-based timer typed on the start screen with low-time warning and auto-submit at 00:00, same themes (VS Code dark default), Download .txt and Copy essay. No scoring. Book output: `IELTS Tests/<Book>/Writing/Test N/`; Writing images are committed. Agents: `ielts-writing-builder`, `ielts-writing-verifier`; skills: `ielts-writing-exam`, `cambridge-book-writing`.
