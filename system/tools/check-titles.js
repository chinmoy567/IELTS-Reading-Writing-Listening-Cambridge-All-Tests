// Usage: node system/tools/check-titles.js [folder]     (default folder: "IELTS Tests")
// The players save progress under the first 40 characters of the title. Two tests of the same skill with
// the same key would share one saved progress, so this fails (exit 1) if any key is used twice.
// The separate Part 3 and Part 4 exams count as Listening. It only reads files; it changes nothing.
const fs = require("fs"), path = require("path");
const dir = path.resolve(process.argv[2] || path.join(__dirname, "..", "..", "IELTS Tests"));
if (!fs.existsSync(dir)) { console.error("Folder not found: " + dir); process.exit(2); }

const PREFIX = { Reading: "ielts_cd_", Writing: "ielts_wr_", Listening: "ielts_listen_" };
const errors = [], keys = new Map(), count = { Reading: 0, Writing: 0, Listening: 0 };

for (const rel of fs.readdirSync(dir, { recursive: true }).map(String).filter(f => /\.json$/i.test(f)).sort()) {
  const skill = rel.split(/[\\/]/).find(s => PREFIX[s]);
  if (!skill) { errors.push(`${rel}: not inside a Reading, Writing or Listening folder`); continue; }
  let title;
  try { title = JSON.parse(fs.readFileSync(path.join(dir, rel), "utf8")).title; } catch (e) { errors.push(`${rel}: invalid JSON: ${e.message}`); continue; }
  if (typeof title !== "string" || !title.trim()) { errors.push(`${rel}: title is missing`); continue; }
  count[skill]++;
  // Same rule as STORE in system/player/*.html
  const key = PREFIX[skill] + title.replace(/\W+/g, "_").slice(0, 40);
  if (!keys.has(key)) keys.set(key, []);
  keys.get(key).push(`${title}  (${rel})`);
}

const total = count.Reading + count.Writing + count.Listening;
if (!total) errors.push("no test JSON files found in " + dir);
const shared = [...keys].filter(([, tests]) => tests.length > 1);
for (const [key, tests] of shared) errors.push(`${tests.length} tests share the key ${key}\n    ${tests.join("\n    ")}`);

if (errors.length) {
  console.error("PROBLEMS:\n- " + errors.join("\n- "));
  console.error(`\nFAILED: ${shared.length} shared key(s), ${shared.reduce((n, [, t]) => n + t.length, 0)} tests affected.`);
  process.exit(1);
}
console.log(`OK: ${total} tests, every progress key is unique (Reading ${count.Reading}, Writing ${count.Writing}, Listening ${count.Listening}).`);
