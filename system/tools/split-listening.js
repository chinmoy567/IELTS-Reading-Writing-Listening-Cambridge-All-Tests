// Usage: node system/tools/split-listening.js <book> [--audio-dir <folder>] [--test N]
// Makes separate Part 3 and Part 4 exams (10 questions each, except Cambridge 01) from a book's finished Listening Tests 1-4.
// The questions and the key are copied unchanged from the existing listening JSON files; nothing is retyped.
// Audio: books/Cambridge IELTS NN/audio/Test N/Section P.mp3. For a book with one long file per test (Cambridge 21),
// cut the parts first and give their folder with --audio-dir (files named testN-partP.mp3).
// Output: IELTS Tests/Cambridge IELTS NN/Listening/only part 3 and 4/part P/Test N/
const fs = require("fs"), path = require("path"), cp = require("child_process"), assert = require("assert");
const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1] || die("missing value for " + name); };
function die(m) { console.error("ERROR: " + m); process.exit(1); }
const audioDir = opt("--audio-dir"), only = opt("--test");
if (args.length !== 1 || !/^\d{1,2}$/.test(args[0]) || (only && !/^[1-4]$/.test(only))) {
  console.error("Usage: node system/tools/split-listening.js <book> [--audio-dir <folder>] [--test N]"); process.exit(2);
}
const book = args[0].padStart(2, "0"), root = path.join(__dirname, "..", "..");
const listening = path.join(root, "IELTS Tests", "Cambridge IELTS " + book, "Listening");

// Length of an MP3 (Layer III) in seconds, counted from its frames.
function mp3Seconds(b) {
  const RATE = { 1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };
  const HZ = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
  let i = 0, s = 0;
  while (i < b.length - 4) {
    if (b.toString("latin1", i, i + 3) === "ID3") { i += 10 + ((b[i + 6] << 21) | (b[i + 7] << 14) | (b[i + 8] << 7) | b[i + 9]); continue; }
    const v = (b[i + 1] >> 3) & 3, layer = (b[i + 1] >> 1) & 3, br = b[i + 2] >> 4, hz = (b[i + 2] >> 2) & 3;
    if (b[i] === 255 && (b[i + 1] & 0xe0) === 0xe0 && v !== 1 && layer === 1 && br > 0 && br < 15 && hz < 3) {
      const n = v === 3 ? 1152 : 576;
      i += Math.floor(n / 8 * RATE[v === 3 ? 1 : 2][br] * 1000 / HZ[v][hz]) + ((b[i + 2] >> 1) & 1);
      s += n / HZ[v][hz];
    } else i++;
  }
  return s;
}

// Cambridge 01 does not have 10 questions in each part: [first, last] question of Part 3 and Part 4, as printed in the book.
const BOOK01 = { 1: { 3: [22, 31], 4: [32, 41] }, 2: { 3: [21, 32], 4: [33, 41] }, 3: { 3: [24, 32], 4: [33, 42] }, 4: { 3: [22, 31], 4: [32, 42] } };
// Cambridge 07 prints "Section 3" and "Section 4"; the label is copied unchanged.
const LABEL = book === "07" ? "Section " : "Part ";
const numbers = p => p.groups.flatMap(g => Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i));

for (const t of only ? [+only] : [1, 2, 3, 4]) {
  const srcFile = path.join(listening, "Test " + t, `cambridge${book}-test${t}-listening.json`);
  if (!fs.existsSync(srcFile)) die("not found: " + srcFile);
  const src = JSON.parse(fs.readFileSync(srcFile, "utf8"));
  for (const p of [3, 4]) {
    const where = `Cambridge ${book} Test ${t} Part ${p}`, part = src.parts[p - 1];
    const [first, last] = book === "01" ? BOOK01[t][p] : [p * 10 - 9, p * 10];
    if (src.parts.length !== 4 || !part || part.label !== LABEL + p) die(where + ": the source test does not have this part where expected");
    if (numbers(part).join() !== Array.from({ length: last - first + 1 }, (_, i) => first + i).join()) die(`${where}: expected questions ${first}-${last}, found ${numbers(part)}`);
    const mp3 = audioDir ? path.join(audioDir, `test${t}-part${p}.mp3`) : path.join(root, "books", "Cambridge IELTS " + book, "audio", "Test " + t, `Section ${p}.mp3`);
    if (!fs.existsSync(mp3)) die(`${where}: audio not found: ${mp3}`);
    const sound = fs.readFileSync(mp3), seconds = mp3Seconds(sound);
    if (seconds < 60) die(`${where}: audio is only ${seconds.toFixed(1)} s long`);

    const dir = path.join(listening, "only part 3 and 4", "part " + p, "Test " + t);
    const name = `cambridge${book}-test${t}-part${p}-listening`, audio = `audio/test${t}-part${p}.mp3`;
    fs.mkdirSync(path.join(dir, "audio"), { recursive: true });
    fs.writeFileSync(path.join(dir, audio), sound);
    // The player saves progress under the first 40 characters of the title, so the title must stay short and unique.
    const out = { title: `${where} Listening`, module: src.module, durationMinutes: Math.ceil(seconds / 60) + 2, answerKey: src.answerKey, audio, parts: [part] };
    const file = path.join(dir, name + ".json");
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + "\n");

    const b = cp.spawnSync(process.execPath, [path.join(__dirname, "build-listening.js"), file], { encoding: "utf8" });
    if (b.status !== 0) die(`${where}: build failed\n${b.stderr || b.stdout}`);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(file, "utf8")).parts, [part], where + ": the copy differs from the original");
    console.log(`${where}: ${seconds.toFixed(1)} s, default ${out.durationMinutes} min`);
  }
}
