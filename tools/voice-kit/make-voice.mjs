// Makes narration on this computer with Kokoro (Apache 2.0 weights): Indian male voices, English male voices with an
// Indian accent, and blends of the two.
//   node make-voice.mjs list            the voices, by number
//   node make-voice.mjs samples         a short sample of every voice in out/ (ones already there are skipped)
//   node make-voice.mjs samples 7 12    only these numbers (made again)
//   node make-voice.mjs film            the whole script.json in the house voice (14, lewis-indian)
//   node make-voice.mjs film 7          the whole script.json in voice 7, one WAV per scene, plus out/film/timings.json
//   node make-voice.mjs film 7 0.92     the same, slower (the default speed is each voice's own; 1 = normal)
//   node make-voice.mjs cast <clips.json> <folder>   a film with several speakers: one WAV per clip, plus durations.json and
//                                       words.json (estimated word timings, for lip movement and animation)
// The first run downloads the model (about 310 MB) into model/; after that it works offline.
// Write acronyms normally in script.json (GST, PO). How special words are said is in SAY, below.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { env, RawAudio, Tensor } from "@huggingface/transformers";
import { KokoroTTS } from "kokoro-js";
import { phonemize as espeak } from "phonemizer";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RATE = 24000;
env.cacheDir = path.join(HERE, "model");
const [mode = "samples", ...args] = process.argv.slice(2);

// [name, voice recipe, accent, speed]. Recipe: one Kokoro voice, or a blend such as "hm_omega:0.6+bm_george:0.4".
// Accent: "standard" (standard Indian English, spoken in full flow and mastered like a broadcast), "soft" (the same, less
// marked), or the plainer "plain", "light" and "accent" (line by line, not mastered).
const VOICES = [
  ["omega-accent", "hm_omega", "standard", 0.96],
  ["omega-plain", "hm_omega:0.75+am_michael:0.25", "soft", 0.96],
  ["psi-accent", "hm_psi", "standard", 0.96],
  ["psi-plain", "hm_psi:0.75+bm_george:0.25", "soft", 0.96],
  // Indian voice blended with an English one: keeps the accent, and the English voice adds a smoother delivery
  ["omega-george", "hm_omega:0.55+bm_george:0.45", "light", 0.95],
  ["omega-michael", "hm_omega:0.55+am_michael:0.45", "light", 0.95],
  ["omega-fenrir", "hm_omega:0.55+am_fenrir:0.45", "light", 0.95],
  ["psi-george", "hm_psi:0.55+bm_george:0.45", "light", 0.95],
  ["psi-michael", "hm_psi:0.55+am_michael:0.45", "light", 0.95],
  ["psi-puck", "hm_psi:0.55+am_puck:0.45", "light", 0.95],
  ["omega-psi", "hm_omega:0.5+hm_psi:0.5", "light", 0.95],
  ["omega-psi-michael", "hm_omega:0.35+hm_psi:0.35+am_michael:0.3", "accent", 0.94],
  // English voices speaking with an Indian accent
  ["george-indian", "bm_george", "accent", 0.94],
  ["lewis-indian", "bm_lewis:0.7+hm_omega:0.3", "standard", 0.97],
  ["fable-indian", "bm_fable", "accent", 0.95],
  ["daniel-indian", "bm_daniel", "accent", 0.95],
  ["michael-indian", "am_michael", "accent", 0.95],
  ["fenrir-indian", "am_fenrir", "accent", 0.95],
  ["puck-indian", "am_puck", "accent", 0.94],
  ["onyx-indian", "am_onyx", "accent", 0.96],
  ["eric-indian", "am_eric", "accent", 0.95],
  ["echo-indian", "am_echo", "accent", 0.95],
  // The same, with a softer accent
  ["george-soft", "bm_george", "light", 0.94],
  ["michael-soft", "am_michael", "light", 0.95],
];
const PRO = new Set(["standard", "soft"]);
const label = (n) => `${n}-${VOICES[n - 1][0]}`;
const pick = (v) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > VOICES.length) throw new Error(`Voice must be a number from 1 to ${VOICES.length} (see: node make-voice.mjs list)`);
  return n;
};
if (mode === "list") {
  VOICES.forEach(([name, recipe, acc], i) => console.log(`${String(i + 1).padStart(2)}  ${name.padEnd(20)} ${acc.padEnd(9)} ${recipe}`));
  process.exit(0);
}
// The house narrator for every Synax video from now on: 14, lewis-indian (chosen 2 December 2026).
const HOUSE_VOICE = 14;
const wanted = mode === "cast" ? [] : args.length ? (mode === "film" ? [pick(args[0])] : args.map(pick)) : mode === "film" ? [HOUSE_VOICE] : VOICES.map((_, i) => i + 1);

/* ------------------------------------------------------------------------------------------------- pronunciation */
// Special words, as phonemes (British base; the accent is applied afterwards). Acronyms run together as one word, the way
// people say them: "GST" is one word, not "G, S, T".
const SAY = {
  "ITC-04": "ˌaɪtˌiːsˈiː zˈiəɹəʊ fˈɔː",
  GST: "dʒˌiːɛstˈiː",
  POs: "pˌiːˈəʊz",
  PO: "pˌiːˈəʊ",
  IRN: "ˌaɪɑːɹˈɛn",
  ITC: "ˌaɪtiːsˈiː",
  BOM: "bˌiːˌəʊˈɛm",
  ERP: "ˌiːɑːɹpˈiː",
  AI: "ˌeɪˈaɪ",
  HRMS: "ˌeɪtʃˌɑːɹɛmˈɛs",
  HR: "ˌeɪtʃˈɑːɹ",
  KPIs: "kˌeɪpˌiːˈaɪz",
  KPI: "kˌeɪpˌiːˈaɪ",
  OEE: "ˌəʊˌiːˈiː",
  NCR: "ˌɛnsˌiːˈɑːɹ",
  CAPA: "kˈapə",
  PPAP: "pˈiːpap",
  FAIR: "fˈɛəɹ",
  COC: "sˌiːˌəʊsˈiː",
  SOW: "ˌɛsˌəʊdˈʌbəljuː",
  Synax: "sˈaɪnaks",
  challan: "tʃəlˈɑːn",
  challans: "tʃəlˈɑːnz",
  Tally: "tˈalɪ",
  // ordinary words the dictionary reads wrongly here ("lives" the verb), or not the Indian way
  lives: "lˈɪvz",
  one: "wˈʌn",
  One: "wˈʌn",
  past: "pˈɑːst",
  answered: "ˈɑːnsəɹd",
};
// Small words just before a special word keep their weak form ("a GST invoice", not "ay GST invoice")
const WEAK = { a: "ɐ", an: "ɐn", the: "ðə", and: "and", in: "ɪn", to: "tə", of: "ɒv", or: "ɔː" };
const SAY_RE = new RegExp(`\\b(${Object.keys(SAY).sort((a, b) => b.length - a.length).join("|")})\\b`);

/** The "r" that Indian English keeps at the end of words such as "order" and "customer". */
function keepR(word, ph) {
  let x = ph;
  if (/(er|or|ar|our|ure)(s|ed)?$/i.test(word)) x = x.replace(/ə(z|d|s)?$/, "əɹ$1");
  if (/ar([^aeiouyr]|$)/i.test(word)) x = x.replace(/ɑː(?!ɹ)/, "ɑːɹ");
  if (/(or|oar|our)([^aeiouyr]|e?$)/i.test(word)) x = x.replace(/ɔː(?!ɹ)/, "ɔːɹ");
  return x;
}
async function phonemesOf(text, withR) {
  let out = "";
  for (const piece of text.split(/([;:,.!?]+\s*)/)) {
    if (!piece) continue;
    if (/^[;:,.!?]+\s*$/.test(piece)) {
      out = out.trimEnd() + piece;
      continue;
    }
    const bits = piece.split(SAY_RE);
    for (const [k, bit] of bits.entries()) {
      if (!bit.trim()) continue;
      if (SAY[bit]) out += `${/\s$|^$/.test(out) ? "" : " "}${SAY[bit]} `;
      else {
        const ph = (await espeak(bit.trim(), "en")).join(" ").split(/\s+/);
        const words = bit.trim().split(/\s+/);
        const done = withR && ph.length === words.length ? ph.map((p, i) => keepR(words[i], p)) : ph;
        const weak = WEAK[words.at(-1).toLowerCase()];
        if (weak && SAY[bits[k + 1]]) done[done.length - 1] = weak === "ðə" && /^[ˈˌ]?[aeiouɑɐəɛɪɔʌ]/.test(SAY[bits[k + 1]]) ? "ðɪ" : weak;
        out += `${/\s$|^$/.test(out) ? "" : " "}${done.join(" ")} `;
      }
    }
  }
  return out.replace(/\s+([;:,.!?])/g, "$1").replace(/\s+/g, " ").trim().replace(/ʲ/g, "j").replace(/r/g, "ɹ").replace(/x/g, "k");
}

// The accents, applied to the phonemes. "th" and the "ch" / "j" sounds are set aside first, so they are not changed twice.
const aside = (p) => p.replace(/tʃ/g, "\u0001").replace(/dʒ/g, "\u0002").replace(/θ/g, "\u0003").replace(/ð/g, "\u0004");
const back = (p, th = "θ", dh = "ð") => p.replace(/\u0001/g, "tʃ").replace(/\u0002/g, "dʒ").replace(/\u0003/g, th).replace(/\u0004/g, dh);
const retroflex = (p) => p.replace(/t/g, "ʈ").replace(/d/g, "ɖ");
const longVowels = (p) => p.replace(/əʊ|oʊ/g, "oː").replace(/eɪ/g, "eː");
const ACCENT = {
  plain: (p) => p,
  light: (p) => back(longVowels(retroflex(aside(p)))),
  accent: (p) => back(longVowels(retroflex(aside(p))), "tʰ", "d").replace(/[vw]/g, "ʋ"),
  // Standard Indian English: clear long vowels, every "r" sounded with a light tap, dental "th", one sound for v and w
  standard: (p) =>
    back(longVowels(retroflex(aside(p))), "tʰ", "d")
      .replace(/eəɹ?/g, "eːɹ")
      .replace(/[vw]/g, "ʋ")
      .replace(/ʌ/g, "ə")
      .replace(/ɒ/g, "ɔ")
      .replace(/ɜː/g, "əɾ")
      .replace(/a(?![ɪʊ])/g, "æ")
      .replace(/ɹ/g, "ɾ"),
  // The same speaker, more urban: softer t and d, and v kept apart from w
  soft: (p) => back(longVowels(aside(p)), "tʰ", "d").replace(/eəɹ?/g, "eːɹ").replace(/w/g, "ʋ").replace(/ɜː/g, "əɹ").replace(/a(?![ɪʊ])/g, "æ"),
};

/* --------------------------------------------------------------------------------------------------------- model */
console.log("Loading Kokoro (the first run downloads about 310 MB, please wait)...");
let shown = 0;
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
  dtype: "fp32",
  device: "cpu",
  progress_callback: (e) => {
    if (e.status !== "progress" || !/\.onnx$/.test(e.file || "")) return;
    const step = Math.floor(e.progress / 10);
    if (step > shown) {
      shown = step;
      console.log(`  ${step * 10}%`);
    }
  },
});

// Voice recipes: the weighted mix of one or more Kokoro voice files
const recipes = new Map();
function voiceData(recipe) {
  if (!recipes.has(recipe)) {
    let mix = null;
    for (const part of recipe.split("+")) {
      const [id, w = "1"] = part.split(":");
      const file = fs.readFileSync(path.join(HERE, "node_modules", "kokoro-js", "voices", `${id}.bin`));
      const a = new Float32Array(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
      mix ??= new Float32Array(a.length);
      for (let i = 0; i < a.length; i++) mix[i] += a[i] * Number(w);
    }
    recipes.set(recipe, mix);
  }
  return recipes.get(recipe);
}
async function render(phonemes, voice, speed) {
  const { input_ids } = tts.tokenizer(phonemes, { truncation: true });
  const at = Math.min(Math.max(input_ids.dims.at(-1) - 2, 0), 509) * 256;
  const style = new Tensor("float32", voiceData(voice).slice(at, at + 256), [1, 256]);
  const { waveform } = await tts.model({ input_ids, style, speed: new Tensor("float32", [speed], [1]) });
  return trim(new RawAudio(waveform.data, RATE).audio);
}

/* --------------------------------------------------------------------------------------------------------- audio */
function trim(a) {
  let s = 0;
  let e = a.length - 1;
  while (s < e && Math.abs(a[s]) < 0.004) s++;
  while (e > s && Math.abs(a[e]) < 0.004) e--;
  return a.slice(Math.max(0, s - 480), Math.min(a.length, e + 960));
}
function join(parts) {
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
const silence = (sec) => new Float32Array(Math.max(0, Math.round(sec * RATE)));

/** Silent runs (from, to) of at least 90 ms. */
function pausesIn(a) {
  const w = 240;
  const runs = [];
  let from = -1;
  for (let i = 0; i + w <= a.length; i += w) {
    let peak = 0;
    for (let k = i; k < i + w; k++) peak = Math.max(peak, Math.abs(a[k]));
    if (peak < 0.012) {
      if (from < 0) from = i;
    } else if (from >= 0) {
      if (i - from >= RATE * 0.09) runs.push([from, i]);
      from = -1;
    }
  }
  return runs;
}

// Second-order filters (RBJ cookbook)
function biquad(a, type, freq, q, gainDb = 0) {
  const w0 = (2 * Math.PI * freq) / RATE;
  const c = Math.cos(w0);
  const al = Math.sin(w0) / (2 * q);
  const A = 10 ** (gainDb / 40);
  const r = 2 * Math.sqrt(A) * al;
  const [b0, b1, b2, a0, a1, a2] = {
    highpass: [(1 + c) / 2, -(1 + c), (1 + c) / 2, 1 + al, -2 * c, 1 - al],
    lowpass: [(1 - c) / 2, 1 - c, (1 - c) / 2, 1 + al, -2 * c, 1 - al],
    peak: [1 + al * A, -2 * c, 1 - al * A, 1 + al / A, -2 * c, 1 - al / A],
    high: [A * (A + 1 + (A - 1) * c + r), -2 * A * (A - 1 + (A + 1) * c), A * (A + 1 + (A - 1) * c - r), A + 1 - (A - 1) * c + r, 2 * (A - 1 - (A + 1) * c), A + 1 - (A - 1) * c - r],
  }[type];
  const out = new Float32Array(a.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < a.length; i++) {
    const y = (b0 * a[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1;
    x1 = a[i];
    y2 = y1;
    y1 = y;
    out[i] = y;
  }
  return out;
}
/** Broadcast-style master: clean lows, warmth, clarity, gentle compression, a small room, and an even loudness. */
function master(a) {
  let x = biquad(a, "highpass", 75, 0.7);
  x = biquad(x, "peak", 170, 0.9, 2);
  x = biquad(x, "peak", 420, 1, -2);
  x = biquad(x, "peak", 3000, 0.9, 2);
  x = biquad(x, "high", 8000, 0.7, 1.5);
  let env = 0;
  const at = Math.exp(-1 / (RATE * 0.008));
  const re = Math.exp(-1 / (RATE * 0.14));
  for (let i = 0; i < x.length; i++) {
    const v = Math.abs(x[i]);
    env = v > env ? at * env + (1 - at) * v : re * env + (1 - re) * v;
    const over = 20 * Math.log10(env + 1e-9) + 22;
    if (over > 0) x[i] *= 10 ** ((-over * (1 - 1 / 2.4)) / 20);
  }
  const dry = biquad(x, "lowpass", 5000, 0.7);
  for (const [ms, g] of [[11, 0.06], [17, 0.05], [23, 0.035], [31, 0.025]]) {
    const d = Math.round((RATE * ms) / 1000);
    for (let i = d; i < x.length; i++) x[i] += dry[i - d] * g;
  }
  let sum = 0, n = 0;
  for (let i = 0; i + 1200 <= x.length; i += 1200) {
    let s = 0;
    for (let k = i; k < i + 1200; k++) s += x[k] * x[k];
    if (s / 1200 > 1e-4) {
      sum += s;
      n += 1200;
    }
  }
  const gain = n ? 10 ** (-18 / 20) / Math.sqrt(sum / n) : 1;
  for (let i = 0; i < x.length; i++) x[i] = 0.84 * Math.tanh((x[i] * gain) / 0.84);
  return x;
}
function wav(file, a, normalise) {
  let peak = 0;
  for (const v of a) peak = Math.max(peak, Math.abs(v));
  const g = normalise && peak ? 0.84 / peak : 1;
  const b = Buffer.alloc(44 + a.length * 2);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + a.length * 2, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24);
  b.writeUInt32LE(RATE * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write("data", 36);
  b.writeUInt32LE(a.length * 2, 40);
  for (let i = 0; i < a.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, a[i] * g)) * 32767), 44 + i * 2);
  fs.writeFileSync(file, b);
}

/* ------------------------------------------------------------------------------------------------------ speaking */
/** Line by line (the plainer voices): each line is its own phrase. */
async function speakLines(lines, voice, acc, speed) {
  const parts = [];
  const times = [];
  let t = 0;
  for (const { text, pause = 0.4 } of lines) {
    const a = await render(ACCENT[acc](await phonemesOf(text, false)), voice, speed);
    times.push({ text, start: t / RATE, end: (t + a.length) / RATE });
    const gap = silence(pause);
    parts.push(a, gap);
    t += a.length + gap.length;
  }
  return { audio: join(parts), times };
}
/**
 * In full flow (standard, soft): two or three sentences go to the model together, so the melody carries from one to the
 * next like a person reading. The pause it left between sentences is then stretched to the script's `pause`.
 */
async function speakFlow(lines, voice, acc, speed) {
  const ph = [];
  for (const l of lines) ph.push(ACCENT[acc](await phonemesOf(l.text, true)));
  const groups = [];
  lines.forEach((l, i) => {
    const g = groups.at(-1);
    if (g && g.len + ph[i].length < 230) {
      g.idx.push(i);
      g.len += ph[i].length;
    } else groups.push({ idx: [i], len: ph[i].length });
  });
  const parts = [];
  const times = [];
  let t = 0;
  const add = (x) => {
    parts.push(x);
    t += x.length;
  };
  for (const [gi, g] of groups.entries()) {
    const pace = speed * [1, 1.015, 0.99][gi % 3]; // a person never keeps exactly the same pace
    const a = await render(g.idx.map((i) => ph[i]).join(" "), voice, pace);
    const runs = pausesIn(a);
    let from = 0;
    let chars = 0;
    for (const [k, i] of g.idx.entries()) {
      chars += ph[i].length;
      let cut = a.length;
      let had = 0;
      if (k < g.idx.length - 1) {
        const guess = (chars / g.len) * a.length;
        const near = runs.filter(([s, e]) => s > from + RATE * 0.4 && Math.abs((s + e) / 2 - guess) < a.length * 0.14);
        const best = near.sort((x, y) => y[1] - y[0] - (x[1] - x[0]) + (Math.abs((x[0] + x[1]) / 2 - guess) - Math.abs((y[0] + y[1]) / 2 - guess)) * 0.15)[0];
        if (best) {
          cut = Math.round((best[0] + best[1]) / 2);
          had = (best[1] - best[0]) / RATE;
        } else cut = Math.round(guess);
        const start = t;
        add(a.slice(from, cut));
        times.push({ text: lines[i].text, start: start / RATE, end: t / RATE - had / 2 });
        if (best) add(silence((lines[i].pause ?? 0.4) - had));
      } else {
        const start = t;
        add(a.slice(from));
        times.push({ text: lines[i].text, start: start / RATE, end: t / RATE });
        add(silence(lines[i].pause ?? 0.4));
      }
      from = cut;
    }
  }
  return { audio: join(parts), times };
}
async function speak(lines, voice, acc, speed) {
  const r = PRO.has(acc) ? await speakFlow(lines, voice, acc, speed) : await speakLines(lines, voice, acc, speed);
  const times = r.times.map((x) => ({ text: x.text, start: +x.start.toFixed(3), end: +x.end.toFixed(3) }));
  return { audio: PRO.has(acc) ? master(r.audio) : r.audio, times, normalise: !PRO.has(acc) };
}

/**
 * Word timings, estimated: the phrases between punctuation are lined up with the silences in the recording, then the words
 * share each phrase's time by their length. Good to about a tenth of a second.
 */
function wordTimes(audio, lines, times) {
  const words = [];
  lines.forEach((l, i) => {
    const from = Math.round(times[i].start * RATE);
    const to = Math.min(audio.length, Math.round(times[i].end * RATE));
    const a = audio.slice(from, to);
    let head = 0;
    while (head < a.length && Math.abs(a[head]) < 0.02) head++;
    let tail = a.length - 1;
    while (tail > head && Math.abs(a[tail]) < 0.02) tail--;
    const phrases = l.text.split(/(?<=[,.!?:;])\s+/);
    const size = (x) => x.replace(/[^a-z0-9]/gi, "").length + 1.5 * x.split(/\s+/).length;
    const total = phrases.reduce((n, x) => n + size(x), 0);
    const runs = pausesIn(a).filter(([x, y]) => x > head && y < tail);
    let start = head;
    let done = 0;
    phrases.forEach((ph, k) => {
      const left = total - done;
      done += size(ph);
      let end = tail;
      let next = tail;
      if (k < phrases.length - 1) {
        const guess = start + (size(ph) / left) * (tail - start); // measured again from where the last phrase ended
        const best = runs.filter(([x, y]) => x > start + RATE * 0.12 && y < tail - RATE * 0.2 * (phrases.length - 1 - k)).sort((x, y) => Math.abs(x[0] - guess) - Math.abs(y[0] - guess))[0];
        if (best && Math.abs(best[0] - guess) < RATE * 0.9) [end, next] = best;
        else end = next = guess;
      }
      const ws = ph.split(/\s+/).filter(Boolean);
      const w = ws.map((x) => x.replace(/[^a-z0-9]/gi, "").length + 1.5);
      const sum = w.reduce((n, x) => n + x, 0);
      let t = start;
      ws.forEach((x, j) => {
        const d = ((end - start) * w[j]) / sum;
        words.push({ w: x.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""), t: +((from + t) / RATE).toFixed(3), d: +((d * 0.94) / RATE).toFixed(3) });
        t += d;
      });
      start = next;
    });
  });
  return words;
}

if (mode === "cast") {
  const clips = JSON.parse(fs.readFileSync(args[0], "utf8"));
  fs.mkdirSync(args[1], { recursive: true });
  const durations = [];
  const words = [];
  for (const [i, c] of clips.clips.entries()) {
    const v = clips.voices[c.who];
    const { audio, times } = await speak(c.lines, v.recipe, v.accent, c.speed ?? v.speed);
    let end = audio.length;
    while (end > 1 && Math.abs(audio[end - 1]) < 0.003) end--;
    const a = audio.slice(0, Math.min(audio.length, end + 2400));
    wav(path.join(args[1], `c${i}.wav`), a, false);
    durations.push(+(a.length / RATE).toFixed(3));
    words.push(wordTimes(a, c.lines, times));
    console.log(`c${i}  ${c.who.padEnd(6)} ${durations[i].toFixed(1)} s`);
  }
  const dir = path.dirname(args[0]);
  fs.writeFileSync(path.join(dir, "durations.json"), JSON.stringify(durations));
  fs.writeFileSync(path.join(dir, "words.json"), JSON.stringify(words));
  console.log("total speech", durations.reduce((n, x) => n + x, 0).toFixed(1), "s");
  process.exit(0);
}

const { scenes } = JSON.parse(fs.readFileSync(path.join(HERE, "script.json"), "utf8"));
const out = path.join(HERE, "out");

if (mode === "samples") {
  fs.mkdirSync(out, { recursive: true });
  for (const n of wanted) {
    const [, recipe, acc, speed] = VOICES[n - 1];
    const file = path.join(out, `sample-${label(n)}.wav`);
    if (!args.length && fs.existsSync(file)) continue;
    const { audio, normalise } = await speak(scenes[0].lines, recipe, acc, speed);
    wav(file, audio, normalise);
    console.log(`Saved out/sample-${label(n)}.wav (${(audio.length / RATE).toFixed(1)} s)`);
  }
} else if (mode === "film") {
  const [name, recipe, acc, own] = VOICES[wanted[0] - 1];
  const speed = args[1] ? Number(args[1]) : own;
  const dir = path.join(out, "film");
  fs.mkdirSync(dir, { recursive: true });
  const timings = { voice: name, recipe, accent: acc, speed, scenes: [] };
  for (const s of scenes) {
    const { audio, times, normalise } = await speak(s.lines, recipe, acc, speed);
    wav(path.join(dir, `${s.name}.wav`), audio, normalise);
    timings.scenes.push({ name: s.name, seconds: +(audio.length / RATE).toFixed(3), lines: times });
    console.log(`Saved out/film/${s.name}.wav (${(audio.length / RATE).toFixed(1)} s)`);
  }
  fs.writeFileSync(path.join(dir, "timings.json"), JSON.stringify(timings, null, 1));
  console.log(`Done. Total ${timings.scenes.reduce((n, s) => n + s.seconds, 0).toFixed(1)} s`);
} else {
  throw new Error("Use: list | samples | film");
}
