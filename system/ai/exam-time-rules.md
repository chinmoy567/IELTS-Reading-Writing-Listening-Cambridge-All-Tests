# EXAM TIME RULES (mandatory, every AI tool)

Tests come only from Cambridge books. The key is the book's official key.

1. **The user types the time on the exam page.** When the HTML opens, a start screen asks "How long should the exam go on?"; the user types the minutes and presses Start, and only then does the countdown begin. Never ask for the time in chat and never block building on it. Never change this start screen.
2. **`durationMinutes` is optional** and is only the suggested default pre-filled in that box. If the user gave minutes in chat, set it to exactly that. Otherwise: 60 for a full 3-part test, 20 for a single part. The user can overwrite it on the page.
3. **When you take the test yourself (rule 4),** type the minutes into the start box and press Start before answering.
4. **Answers come from the Cambridge book's official answer key** (`"answerKey": "official"`). Never guess answers.
5. **A countdown timer must always show at the top of the exam** and must really tick every second (mm:ss, for example 19:58). It also shows the time used so far, turns red in the last 5 minutes, and the exam submits itself at 00:00. The player already does this: never remove or break it.
6. **Everything must look and behave like the real computer-delivered IELTS Reading test.**
7. After building, tell the user the suggested default minutes and that they can type any time on the start screen. Check the start screen appears and the timer then runs from the typed value.
8. **Theme:** the exam page must look like the default VS Code dark theme (gray `#1e1e1e` background, `#d4d4d4` text, `#252526` panels). Never change this default; the player already does it.
9. **Taking the test locally:** the browser tool cannot open `file://` URLs. Run `python -m http.server <port>` inside `exams/` in the background, open `http://localhost:<port>/<name>.html`, answer, submit, then stop that server by its own process ID. Never run a broad kill such as `taskkill /IM python.exe`.
10. **Writing:** the same rules apply to `writing-player.html`: minutes typed on the start screen (default `durationMinutes`, 60), deadline-based countdown with low-time warning, auto-submit at 00:00, VS Code dark default. Serve the folder holding the Writing exam HTML with \`python -m http.server\` and stop it by its own PID.
