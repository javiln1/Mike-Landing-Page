// Word timings, anchors and caption groups.
//
// Everything in an ad (cuts, labels, cards) is timed against the voiceover's words, so the same ad file
// re-times itself when the real VO and its whisper timings replace the stand-in estimate.
import { readFileSync } from "node:fs";

export type Word = { text: string; start: number; end: number };

// ---------- Estimated timings (no VO yet) ----------

// Spread the script over time at Mike's measured pace (words per second, pauses included).
// "nine-to-five" counts as 3 words, as in the script maths. Sentence ends and commas get a pause.
export function estimateWords(script: string, wps: number, leadIn = 0.15): Word[] {
  const tokens = script.split(/\s+/).filter(Boolean);
  const spoken = (t: string) => Math.max(1, t.split("-").filter(Boolean).length);
  const total = tokens.reduce((n, t) => n + spoken(t), 0) / wps;
  const pauseAfter = (t: string) => (/[.!?]["”']?$/.test(t) ? 0.32 : /[,;:]$/.test(t) ? 0.12 : 0);
  const pauses = tokens.slice(0, -1).reduce((n, t) => n + pauseAfter(t), 0);
  // Longer words take longer to say: weight by letters, with a floor for short words.
  const weight = (t: string) => spoken(t) * (0.55 + 0.45 * Math.min(2.2, t.replace(/[^a-z0-9]/gi, "").length / 5));
  const sumW = tokens.reduce((n, t) => n + weight(t), 0);
  const perW = (total - pauses) / sumW;
  let t = leadIn;
  return tokens.map((text, i) => {
    const start = t;
    const end = start + weight(text) * perW;
    t = end + (i < tokens.length - 1 ? pauseAfter(text) : 0);
    return { text, start: round(start), end: round(end) };
  });
}

// ---------- Whisper-style timings (real VO) ----------

// Accepts the three shapes we meet:
//  - HyperFrames `transcribe --json`: [{ text, start, end }]  (or { words: [...] })
//  - OpenAI whisper / faster-whisper with word timestamps: { segments: [{ words: [{ word, start, end }] }] }
//  - whisper.cpp `-oj -ml 1` (one token per entry): { transcription: [{ text, offsets: { from, to } }] } (ms)
export function loadWords(file: string): Word[] {
  const j = JSON.parse(readFileSync(file, "utf8"));
  let raw: { text: string; start: number; end: number }[] = [];
  if (Array.isArray(j)) raw = j.map((w: any) => ({ text: w.text ?? w.word, start: w.start, end: w.end }));
  else if (Array.isArray(j.words)) raw = j.words.map((w: any) => ({ text: w.text ?? w.word, start: w.start, end: w.end }));
  else if (Array.isArray(j.segments))
    raw = j.segments.flatMap((s: any) => (s.words ?? []).map((w: any) => ({ text: w.word ?? w.text, start: w.start, end: w.end })));
  else if (Array.isArray(j.transcription))
    raw = j.transcription.map((w: any) => ({ text: w.text, start: w.offsets.from / 1000, end: w.offsets.to / 1000 }));
  else throw new Error(`${file}: unknown word-timing format (expected whisper / transcribe JSON)`);
  // Drop non-word tokens ([BLANK_AUDIO], ♪, punctuation-only) and glue whisper.cpp sub-word pieces
  // (a token without a leading space continues the previous word).
  const out: Word[] = [];
  for (const w of raw) {
    const text = String(w.text ?? "");
    if (!/[a-z0-9$£]/i.test(text) || /^\s*\[.*\]\s*$/.test(text)) continue;
    if (out.length && !/^\s/.test(text) && Array.isArray(j.transcription)) {
      out[out.length - 1].text += text.trim();
      out[out.length - 1].end = w.end;
    } else out.push({ text: text.trim(), start: Number(w.start), end: Number(w.end) });
  }
  if (!out.length) throw new Error(`${file}: no words found`);
  return out;
}

// ---------- Anchors ----------

// An anchor is either seconds (a number) or a phrase from the VO:
//   "First,"            start of the first word of the phrase
//   "the next one$"     end of the phrase's last word
//   "you're coachable#2"  second occurrence
//   "Second,-0.2" / "placement$+0.3"   offset in seconds
//   "end"               end of the last word (the VO's end)
//   "fifteen hundred|$1,500"  alternatives: the first that matches wins (whisper writes numbers as digits)
// Matching ignores case, spaces and punctuation, so "nine-to-five" matches "nine to five".
export function resolveAnchor(a: number | string | undefined, words: Word[], label: string): number {
  if (a === undefined) throw new Error(`${label}: missing time`);
  if (typeof a === "number") return a;
  let s = a.trim();
  let offset = 0;
  const off = s.match(/([+-]\d+(?:\.\d+)?)$/);
  if (off && !/^[+-]?\d+(\.\d+)?$/.test(s)) {
    offset = Number(off[1]);
    s = s.slice(0, -off[1].length).trim();
  }
  if (/^\d+(\.\d+)?$/.test(s)) return Number(s) + offset;
  if (s === "end") return words[words.length - 1].end + offset;
  let atEnd = false;
  if (s.endsWith("$")) {
    atEnd = true;
    s = s.slice(0, -1);
  }
  let nth = 1;
  const occ = s.match(/#(\d+)$/);
  if (occ) {
    nth = Number(occ[1]);
    s = s.slice(0, -occ[0].length);
  }
  // "fifteen hundred|$1,500": alternatives, because whisper writes numbers as digits.
  const span = s.split("|").map((alt) => findPhrase(alt, words, nth)).find(Boolean);
  if (!span) throw new Error(`${label}: phrase "${s}"${nth > 1 ? ` #${nth}` : ""} not found in the VO words`);
  return round((atEnd ? words[span[1]].end : words[span[0]].start) + offset);
}

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

// Find a phrase by its letters, across word boundaries. Returns [firstWordIndex, lastWordIndex].
export function findPhrase(phrase: string, words: Word[], nth = 1): [number, number] | null {
  const target = norm(phrase);
  if (!target) return null;
  let joined = "";
  const owner: number[] = [];
  words.forEach((w, i) => {
    const n = norm(w.text);
    joined += n;
    for (let k = 0; k < n.length; k++) owner.push(i);
  });
  let from = 0;
  for (let k = 1; k <= nth; k++) {
    let idx = joined.indexOf(target, from);
    // A phrase must start at a word's first letter.
    while (idx >= 0 && idx > 0 && owner[idx - 1] === owner[idx]) idx = joined.indexOf(target, idx + 1);
    if (idx < 0) return null;
    if (k === nth) return [owner[idx], owner[idx + target.length - 1]];
    from = idx + target.length;
  }
  return null;
}

// ---------- Caption groups ----------

export type CapWord = { text: string; start: number; end: number; emph: boolean };
export type CapGroup = { start: number; end: number; words: CapWord[] };

// One line at a time. Break at a sentence end, a comma, a pause of 150 ms or more, or the word/letter limit.
// `replace` turns spoken phrases into what is shown ("fifteen hundred dollars" → "$1,500"), as one caption word.
export function captionGroups(
  words: Word[],
  opts: { maxWords: number; maxChars: number; emphasis: string[]; replace: [string, string][] },
): CapGroup[] {
  // Merge replaced phrases into single display words.
  const merged: Word[] = [];
  const emphSet = opts.emphasis.map(norm);
  for (let i = 0; i < words.length; ) {
    let done = false;
    for (const [phrase, shown] of opts.replace.flatMap(([p, sh]) => p.split("|").map((alt) => [alt, sh] as [string, string]))) {
      const span = findPhrase(phrase, words.slice(i), 1);
      if (span && span[0] === 0) {
        const last = words[i + span[1]];
        const tail = last.text.match(/[.,!?;:]+$/)?.[0] ?? "";
        merged.push({ text: shown + tail, start: words[i].start, end: last.end });
        i += span[1] + 1;
        done = true;
        break;
      }
    }
    if (!done) merged.push(words[i++]);
  }
  const groups: CapGroup[] = [];
  let cur: CapWord[] = [];
  const flush = () => {
    if (cur.length) groups.push({ start: cur[0].start, end: cur[cur.length - 1].end, words: cur });
    cur = [];
  };
  merged.forEach((w, i) => {
    const shown = w.text.replace(/[.,!?;:"“”]+$/g, "").replace(/^["“”]+/, "");
    const chars = cur.reduce((n, c) => n + c.text.length + 1, 0) + shown.length;
    if (cur.length && (cur.length >= opts.maxWords || chars > opts.maxChars)) flush();
    cur.push({ text: shown, start: w.start, end: w.end, emph: emphSet.includes(norm(shown)) });
    const next = merged[i + 1];
    if (/[.!?,;:]["”']?$/.test(w.text) || (next && next.start - w.end >= 0.15)) flush();
  });
  flush();
  // Each group stays up until the next one starts (short gaps only), so captions don't flicker.
  // Words appear one by one, so a group's last word is only up until the next group starts.
  // Mike talks fast, so that can be 1-2 frames ("don't", "First,"). The next group waits until
  // the previous last word has been up MIN_UP (a lag under ~0.15s, not noticeable), unless a long
  // gap (e.g. a full-screen card) is between them.
  const MIN_UP = 0.3;
  for (let i = 1; i < groups.length; i++) {
    const lw = groups[i - 1].words[groups[i - 1].words.length - 1];
    if (groups[i].start - lw.end < 0.6) groups[i].start = Math.max(groups[i].start, lw.start + MIN_UP + 0.04);
  }
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    g.start = Math.max(0.1, g.start - 0.04);
    const next = groups[i + 1];
    const hold = g.end + 0.35;
    g.end = round(next ? Math.min(hold, next.start - 0.04) : hold);
    if (next && next.start - 0.04 - g.end < 0.2) g.end = round(next.start - 0.04);
    g.start = round(g.start);
  }
  return groups.filter((g) => g.end - g.start > 0.05);
}

export function round(n: number) {
  return Math.round(n * 1000) / 1000;
}
