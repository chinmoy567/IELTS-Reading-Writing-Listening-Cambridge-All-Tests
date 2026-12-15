// Usage: node system/tools/build-listening.js <listening.json> [out.html]
// Builds one self-contained exam page: listening-player.html + the test, with audio inlined as a base64 data URI.
// Default output: next to the JSON for book tests (path contains "IELTS Tests"), else listening-exams/<name>.html.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const [file, outArg] = process.argv.slice(2);
if (!file) { console.error("Usage: node system/tools/build-listening.js <listening.json> [out.html]"); process.exit(2); }
const root = path.join(__dirname, "..", "..");
const v = cp.spawnSync("node", [path.join(__dirname, "validate-listening.js"), file], { encoding: "utf8" });
if (v.status !== 0) { console.error(v.stderr || v.stdout); process.exit(1); }
const test = JSON.parse(fs.readFileSync(file, "utf8"));
if (test.audio) {
  const ap = path.resolve(path.dirname(file), test.audio), ext = path.extname(ap).toLowerCase();
  const mime = ext === ".ogg" ? "audio/ogg" : ext === ".wav" ? "audio/wav" : "audio/mpeg";
  test.audio = "data:" + mime + ";base64," + fs.readFileSync(ap).toString("base64");
}
const player = fs.readFileSync(path.join(root, "system", "player", "listening-player.html"), "utf8");
const marker = '<script id="test-data" type="application/json"></script>';
if (!player.includes(marker)) { console.error("listening-player.html: test-data marker not found"); process.exit(1); }
const book = /IELTS Tests/.test(path.resolve(file));
const out = outArg ? path.resolve(outArg) : book ? path.join(path.dirname(path.resolve(file)), path.basename(file, ".json") + ".html") : path.join(root, "listening-exams", path.basename(file, ".json") + ".html");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, player.replace(marker, () => '<script id="test-data" type="application/json">' + JSON.stringify(test).replace(/</g, "\\u003c") + "</script>"));
console.log("Built " + path.relative(root, out) + " – double-click it to start the exam.");
