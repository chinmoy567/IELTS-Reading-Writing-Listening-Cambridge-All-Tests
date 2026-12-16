// Usage: node system/tools/validate-listening.js <listening.json>
// Checks that the listening test file parses and every question number has exactly one answer.
const fs = require("fs"), path = require("path");
const file = process.argv[2];
if (!file) { console.error("Usage: node system/tools/validate-listening.js <listening.json>"); process.exit(2); }
let t;
try { t = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.error("INVALID JSON:", e.message); process.exit(1); }

const errors = [], seen = new Map();
const add = (n, where) => { if (seen.has(n)) errors.push(`Question ${n} appears twice (${seen.get(n)} and ${where})`); else seen.set(n, where); };
const need = (c, m) => { if (!c) errors.push(m); };

need(Array.isArray(t.parts) && t.parts.length, "parts[] is missing or empty");
need(t.audio, "audio field is missing (path to the MP3 file)");
need(t.durationMinutes === undefined || (typeof t.durationMinutes === "number" && t.durationMinutes > 0), "durationMinutes is optional; if present it must be a positive number");

if (t.audio) {
  const ap = path.resolve(path.dirname(file), t.audio);
  if (!fs.existsSync(ap)) errors.push(`audio file not found: ${t.audio} (resolved to ${ap})`);
}

(t.parts || []).forEach((p, pi) => {
  const pl = p.label || "Part " + (pi + 1);
  (p.groups || []).forEach(g => {
    const w = `${pl} ${g.type} ${g.from}-${g.to}`;
    const nums = []; for (let n = g.from; n <= g.to; n++) nums.push(n);
    if (g.type === "mc" || g.type === "tfng" || g.type === "ynng") {
      (g.questions || []).forEach(q => {
        add(q.n, w); need(q.answer, `Q${q.n}: no answer`);
        if (g.type === "mc") need(q.options && q.options[q.answer], `Q${q.n}: answer ${q.answer} is not one of its options`);
        if (g.type === "tfng") need(["TRUE", "FALSE", "NOT GIVEN"].includes(q.answer), `Q${q.n}: answer must be TRUE, FALSE or NOT GIVEN`);
        if (g.type === "ynng") need(["YES", "NO", "NOT GIVEN"].includes(q.answer), `Q${q.n}: answer must be YES, NO or NOT GIVEN`);
      });
      need((g.questions || []).length === nums.length, `${w}: expected ${nums.length} questions`);
    } else if (g.type === "mc-multi") {
      nums.forEach(n => add(n, w));
      need(Array.isArray(g.answers) && (g.answers.length === nums.length || (g.from === g.to && g.answers.length === 2)), `${w}: answers[] must have ${nums.length} letters (a one-number group may list 2 letters, e.g. Cambridge 03 Test 1 Q19)`);
      (g.answers || []).forEach(a => need(g.options && g.options[a], `${w}: answer ${a} is not in options`));
    } else if (g.type === "dnd" || g.type === "classify" || g.type === "gap" || g.type === "select") {
      const ans = Object.assign({}, g.answers || {});
      (g.items || []).forEach(i => { if (i.answer != null) ans[i.n] = i.answer; });
      nums.forEach(n => {
        add(n, w); need(ans[n] != null && ans[n] !== "", `Q${n}: no answer in ${w}`);
        if (g.type === "dnd" || g.type === "classify") need(g.list && g.list[ans[n]] != null, `Q${n}: answer ${ans[n]} is not in the list`);
        if (g.type === "select") need(g.options && g.options[ans[n]] !== undefined, `Q${n}: answer ${ans[n]} is not in options`);
      });
      if (g.text) nums.forEach(n => { if (!g.items) need(g.text.includes("{" + n + "}"), `${w}: text has no {${n}} gap`); });
      if (!g.text && !g.items) errors.push(`${w}: needs text or items`);
    } else errors.push(`${w}: unknown type "${g.type}"`);
  });
});

if (errors.length) { console.error("PROBLEMS:\n- " + errors.join("\n- ")); process.exit(1); }
console.log(`OK: ${seen.size} questions (${Math.min(...seen.keys())}-${Math.max(...seen.keys())}), ${t.parts.length} part(s), key: ${t.answerKey || "unspecified"}`);
