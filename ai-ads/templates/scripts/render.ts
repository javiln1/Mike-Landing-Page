// Render Mike's AI ads from one JSON file per ad.
//
//   bun run render ads/ad1.json                 render the ad's default hook (delivery quality)
//   bun run render ads/ad1.json --hook B        render hook B
//   bun run render ads/ad1.json --all-hooks     render every hook variant
//   bun run render ads/ad1.json --draft         faster, rougher preview
//   bun run plan   ads/ad1.json                 print the timeline (words, cuts, cards); no render
//   bun run check  ads/ad1.json                 stage + `hyperframes check`; no render
//   --no-sheet                                  skip the contact sheet
//   --sheet-only                                only (re)make the contact sheet of an existing render
//
// For each ad: get the VO word timings (whisper JSON, or an estimate from the script), resolve every
// cut and card against those words, prep the clips (1080x1920, 30 fps, short keyframe gap), write the
// HyperFrames project into ~/.rsa/ad-renders/.work/<slug>/, render to ~/.rsa/ad-renders/<slug>.mp4,
// then the 4:5 crop and a contact sheet.
import { $ } from "bun";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, extname, join, resolve } from "node:path";
import { buildCaptions, buildIndex, H, W, type Audio, type EndCard, type Overlay, type Shot } from "./html";
import { captionGroups, estimateWords, loadWords, resolveAnchor, round, type Word } from "./timing";

type Anchor = number | string;
type Voice = { audio?: string | null; words?: string | null; wps?: number; guide?: boolean; volume?: number };
type Ad = {
  slug: string;
  title?: string;
  standIn?: string | null;
  hook: string;
  hooks: Record<string, { spoken: string; pill?: string | null; title?: string | null; voice?: Voice }>;
  body: string[];
  voice?: Voice;
  music?: { path?: string | null; volume?: number; underVoice?: number; fadeOut?: number };
  // VO clean-up before the render: rumble cut, a quiet room-tone bed under the whole VO, loudness target.
  audioFx?: { highpass?: number; roomTone?: number; lufs?: number };
  // Final playback speed (e.g. 1.2 / 1.15): applied to the finished picture + VO, before the music goes in.
  speed?: number;
  clips: Record<string, { path: string; sync?: boolean; offset?: number; blurBand?: number[] }>;
  shots: { at: Anchor; clip: string; in?: number; zoom?: number; zoomTo?: number; focusY?: number; x?: number }[];
  sfx?: boolean | number;
  captions?: { maxWords?: number; maxChars?: number; emphasis?: string[]; replace?: [string, string][] };
  overlays?: any[];
  endCard?: { duration: number; brand?: string; headline: string[]; sub: string; button: string } | null;
  tail?: number;
  formats?: ("9x16" | "4x5")[];
};

const ROOT = resolve(import.meta.dir, "..");
const HF = join(ROOT, "node_modules/.bin/hyperframes");
const OUT = join(homedir(), ".rsa/ad-renders");
const CACHE = join(OUT, ".cache");
const CROP_45_Y = 150; // 4:5 = rows 150–1500 of the 9:16 frame: holds the whole 168–1330 safe band.

const args = process.argv.slice(2);
const flag = (f: string) => args.includes(f);
const opt = (f: string) => (args.includes(f) ? args[args.indexOf(f) + 1] : undefined);
const inputs = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--hook");
if (!inputs.length) die("Usage: bun run render <ad.json> [--hook B | --all-hooks] [--draft] [--plan] [--check-only] [--no-sheet]");
if (!existsSync(HF)) die("hyperframes is not installed. Run `bun install` in ai-ads/templates first.");

for (const file of inputs) {
  const ad: Ad = JSON.parse(readFileSync(file, "utf8"));
  const hooks = flag("--all-hooks") ? Object.keys(ad.hooks) : [opt("--hook") ?? ad.hook];
  for (const h of hooks) await renderAd(ad, h, dirname(resolve(file)));
}

async function renderAd(ad: Ad, hookKey: string, inputDir: string) {
  const hook = ad.hooks[hookKey];
  if (!hook) die(`${ad.slug}: no hook "${hookKey}" (has ${Object.keys(ad.hooks).join(", ")})`);
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(ad.slug ?? "")) die(`Bad or missing "slug": ${ad.slug}`);
  const slug = hookKey === ad.hook ? ad.slug : `${ad.slug}-hook${hookKey}`;
  const voice: Voice = { wps: 2.9, guide: true, volume: 1, ...ad.voice, ...hook.voice };
  const script = [hook.spoken, ...ad.body].join(" ");
  const hookTokens = hook.spoken.split(/\s+/).filter(Boolean).length;

  // 1. Words: real whisper timings when we have them, else the 2.9 words/sec estimate.
  const voWords: Word[] = voice.words ? loadWords(media(voice.words, inputDir, "voice.words")) : estimateWords(script, voice.wps!);
  const voSource = voice.audio ? "VO file" : voice.guide ? "guide TTS (timing only)" : "silent";
  const timingSource = voice.words ? `whisper (${basename(voice.words)})` : `estimate @ ${voice.wps} words/sec`;

  // 2. Student clips etc. that pause the VO ("pushVo") move every later word along.
  const pushes: { at: number; by: number }[] = [];
  const pushedAt = new Map<any, number>();
  const raw = ad.overlays ?? [];
  for (const o of raw.filter((o) => o.type === "insert" && o.pushVo)) {
    if (!(o.duration > 0)) die(`${ad.slug}: an insert with "pushVo" needs a "duration" in seconds`);
    const at = resolveAnchor(o.at ?? o.from, shift(voWords, pushes), `insert ${o.src}`);
    pushes.push({ at, by: o.duration });
    pushedAt.set(o, at); // the insert fills the gap it opens, before the words it pushed along
  }
  const words = shift(voWords, pushes);
  const W_ = (a: Anchor | undefined, label: string) => resolveAnchor(a, words, label);
  const voEnd = words[words.length - 1].end;
  const endStart = round(voEnd + (ad.tail ?? 0.4));
  const total = round(endStart + (ad.endCard ? ad.endCard.duration : 0.6));

  // 3. Overlays.
  const overlays: Overlay[] = [];
  const insertWords: Word[] = [];
  const hookEnd = Math.max(3, words[hookTokens - 1].end + 0.2);
  // The hook's own pill + title, unless the ad builds its hook from "title" overlays (title: null).
  if (hook.title) overlays.push({ kind: "hook", start: 0, end: round(hookEnd), pill: hook.pill ?? "", title: hook.title });
  for (const [i, o] of raw.entries()) {
    const label = `overlay ${i + 1} (${o.type})`;
    const start = pushedAt.has(o) ? pushedAt.get(o)! : W_(o.from ?? o.at, label);
    const end = o.to !== undefined ? W_(o.to, label) : start + (o.duration ?? die(`${label}: needs "to" or "duration"`));
    if (end <= start) die(`${label}: ends (${end}s) before it starts (${start}s)`);
    const base = { start: round(start), end: round(Math.min(end, total)) };
    const optA = (a: Anchor | undefined) => (a === undefined ? undefined : W_(a, label));
    if (o.type === "label") overlays.push({ kind: "label", ...base, text: o.text, sub: o.sub, subAt: optA(o.subAt), style: o.style === "red" ? "red" : "pill", tilt: o.tilt ?? 0, pos: o.pos === "low" ? "low" : "top", top: o.top });
    else if (o.type === "title")
      overlays.push({ kind: "title", ...base, kicker: o.kicker, main: o.main ?? (o.lines ?? []).join(" / "), lines: o.lines, linesAt: o.lines ? o.lines.map((_: any, k: number) => optA(o.linesAt?.[k]) ?? base.start) : undefined, tail: o.tail, mainAt: optA(o.mainAt) ?? base.start, tailAt: optA(o.tailAt) ?? base.start, color: o.color ?? "white", strikeAt: optA(o.strikeAt), size: o.size, top: o.top });
    else if (o.type === "photo") overlays.push({ kind: "photo", ...base, src: o.src, w: o.w ?? 540, tilt: o.tilt ?? -3, top: o.top });
    else if (o.type === "screen")
      overlays.push({
        kind: "screen",
        ...base,
        theme: o.theme === "dark" ? "dark" : "light",
        top: o.top ?? 560,
        items: (o.items ?? []).map((it: any, k: number) => {
          const l = `${label} item ${k + 1}`;
          const at = it.at === undefined ? base.start : W_(it.at, l);
          if (it.t === "window")
            return { ...it, at, rows: it.rows.map((r: any) => ({ ...r, at: r.at === undefined ? at : W_(r.at, l) })), stampAt: it.stampAt === undefined ? undefined : W_(it.stampAt, l) };
          return { ...it, at, strikeAt: it.strikeAt === undefined ? undefined : W_(it.strikeAt, l) };
        }),
      });
    else if (o.type === "proof") overlays.push({ kind: "proof", ...base, name: o.name, figure: o.figure, sub: o.sub, top: o.top, size: o.size, toAt: o.revealTo !== undefined ? W_(o.revealTo, label) : start + 0.45 });
    else if (o.type === "card") overlays.push({ kind: "card", ...base, title: o.title, lines: o.lines ?? [], stamp: o.stamp, pos: o.pos === "low" ? "low" : "top" });
    else if (o.type === "cta") overlays.push({ kind: "cta", ...base, text: o.text ?? "CLICK BELOW", sub: o.sub, subAt: optA(o.subAt) });
    else if (o.type === "insert") {
      // "words": whisper timings of the insert's own speech (relative to the source file), so a student's
      // line is captioned like the VO.
      if (o.words) for (const w of loadWords(media(o.words, inputDir, `${label} words`))) {
        const t = base.start + w.start - (o.in ?? 0);
        if (t >= base.start - 0.01 && t < base.end) insertWords.push({ text: w.text, start: round(t), end: round(Math.min(base.end, base.start + w.end - (o.in ?? 0))) });
      }
      overlays.push({ kind: "insert", ...base, src: o.src, mediaIn: o.in ?? 0, audio: !!o.audio, volume: o.volume ?? 1, layout: o.layout === "pip" ? "pip" : "full", isImage: /\.(png|jpe?g|webp)$/i.test(o.src) });
    }
    else die(`${label}: unknown type "${o.type}" (hook is automatic; use label, proof, card, cta, insert)`);
  }
  // Rules from the scripts: proof cards hold ≥2.5s; top-band cards never overlap each other.
  for (const o of overlays) if (o.kind === "proof" && o.end - o.start < 2.5) die(`${slug}: proof card "${o.figure}" is up ${(o.end - o.start).toFixed(2)}s; it must hold ≥ 2.5s`);
  const top = overlays.filter((o) => o.kind !== "insert" && o.kind !== "screen" && !((o.kind === "card" || o.kind === "label") && o.pos === "low")).sort((a, b) => a.start - b.start);
  for (let i = 1; i < top.length; i++)
    if (top[i].start < top[i - 1].end - 0.001) warn(`${slug}: "${desc(top[i - 1])}" (until ${top[i - 1].end}s) overlaps "${desc(top[i])}" (from ${top[i].start}s) in the top band`);
  for (const o of overlays) if (o.end - o.start < 0.8) warn(`${slug}: "${desc(o)}" is up only ${(o.end - o.start).toFixed(2)}s`);

  // 4. Captions: one line at a time, word by word.
  const c = ad.captions ?? {};
  // Full-screen cards carry their own words: no captions while one is up.
  const screens = overlays.filter((o) => o.kind === "screen");
  const capWords = [...words, ...insertWords].sort((a, b) => a.start - b.start).filter((w) => !screens.some((s) => w.start >= s.start - 0.02 && w.start < s.end - 0.05));
  const groups = captionGroups(capWords, { maxWords: c.maxWords ?? 3, maxChars: c.maxChars ?? 16, emphasis: c.emphasis ?? [], replace: c.replace ?? [] });

  // 5. Shots: each cut runs to the next; the last runs to the end (under the end card).
  const shotsIn = [...ad.shots].map((s, i) => ({ ...s, t: W_(s.at, `shot ${i + 1}`) })).sort((a, b) => a.t - b.t);
  if (!shotsIn.length || shotsIn[0].t > 0.001) die(`${slug}: the first shot must start at 0`);
  const work = join(OUT, ".work", slug);
  rmSync(work, { recursive: true, force: true });
  mkdirSync(join(work, "assets/media"), { recursive: true });
  mkdirSync(join(work, "compositions"), { recursive: true });
  for (const f of ["hyperframes.json", "meta.json", "assets/fonts", "assets/vendor"]) if (existsSync(join(ROOT, "template", f))) cpSync(join(ROOT, "template", f), join(work, f), { recursive: true });

  const prepped: Record<string, { rel: string; length: number }> = {};
  for (const name of new Set(shotsIn.map((s) => s.clip))) {
    const clip = ad.clips[name] ?? die(`${slug}: shot uses clip "${name}", which isn't in "clips"`);
    const src = media(clip.path, inputDir, `clip ${name}`);
    const file = await prepClip(src, clip.blurBand);
    const rel = `assets/media/${name}.mp4`;
    symlinkSync(file, join(work, rel));
    prepped[name] = { rel, length: await duration(file, "v") };
  }
  const shots: Shot[] = shotsIn.map((s, i) => {
    const start = s.t;
    const end = i + 1 < shotsIn.length ? shotsIn[i + 1].t : total;
    const clip = ad.clips[s.clip];
    const mediaIn = s.in ?? (clip.sync ? toVoTime(start, pushes) + (clip.offset ?? 0) : die(`${slug} shot ${i + 1}: needs "in" (seconds into ${s.clip})`));
    const len = end - start;
    const room = prepped[s.clip].length - mediaIn;
    if (len - room > 0.25) (flag("--plan") ? warn : die)(`${slug} shot ${i + 1}: needs ${len.toFixed(2)}s from ${mediaIn}s of "${s.clip}", which only has ${room.toFixed(2)}s`);
    if (len > 4.5 && i < shotsIn.length - 1 && (s.zoomTo ?? s.zoom ?? 1) === (s.zoom ?? 1)) warn(`${slug} shot ${i + 1} holds ${len.toFixed(2)}s (aim for a cut every ~3–4s)`);
    return { id: `shot${i + 1}`, src: prepped[s.clip].rel, start: round(start), end: round(end), mediaIn: round(mediaIn), zoom: s.zoom ?? 1, zoomTo: s.zoomTo ?? s.zoom ?? 1, focusY: s.focusY ?? 34, x: s.x ?? 0 };
  });

  // 6. Inserts' and photos' media.
  for (const o of overlays)
    if (o.kind === "screen") {
      for (const it of o.items)
        if (it.t === "photo") {
          const src = media(it.src, inputDir, "screen photo");
          const rel = `assets/media/photo-${createHash("md5").update(src).digest("hex").slice(0, 8)}${extname(src)}`;
          if (!existsSync(join(work, rel))) symlinkSync(src, join(work, rel));
          it.src = rel;
        }
    } else if (o.kind === "photo") {
      const src = media(o.src, inputDir, "photo");
      const rel = `assets/media/photo-${createHash("md5").update(src).digest("hex").slice(0, 8)}${extname(src)}`;
      if (!existsSync(join(work, rel))) symlinkSync(src, join(work, rel));
      o.src = rel;
    } else if (o.kind === "insert") {
      const src = media(o.src, inputDir, "insert");
      const rel = `assets/media/insert-${createHash("md5").update(src).digest("hex").slice(0, 8)}${o.isImage ? extname(src) : ".mp4"}`;
      if (!existsSync(join(work, rel))) symlinkSync(o.isImage ? src : await prepClip(src, undefined, o.audio), join(work, rel));
      o.src = rel;
    }

  // 7. Audio: VO (split around pushed inserts), music bed (silent unless a file is given).
  const audio: Audio[] = [];
  let voFile: string | null = null;
  if (voice.audio) voFile = media(voice.audio, inputDir, "voice.audio");
  if (voFile && ad.audioFx) voFile = await cleanVo(voFile, ad.audioFx);
  else if (voice.guide) voFile = await guideVo(voWords);
  if (voFile) {
    const rel = `assets/media/vo${extname(voFile)}`;
    symlinkSync(voFile, join(work, rel));
    const len = await duration(voFile, "a");
    let mediaAt = 0;
    let offset = 0;
    for (const [i, cut] of [...pushes, { at: Infinity, by: 0 }].entries()) {
      const mediaTo = Math.min(len, cut.at - offset);
      if (mediaTo > mediaAt) audio.push({ id: `vo${i + 1}`, src: rel, start: round(mediaAt + offset), end: round(Math.min(total, mediaTo + offset)), mediaIn: round(mediaAt), volume: voice.volume ?? 1 });
      mediaAt = mediaTo;
      offset += cut.by;
    }
  }
  // With `underVoice` the music is mixed after the render (post step), so it can sit a set number of LU under the VO.
  if (ad.music?.path && ad.music.underVoice === undefined) {
    const m = media(ad.music.path, inputDir, "music");
    const rel = `assets/media/music${extname(m)}`;
    symlinkSync(m, join(work, rel));
    const len = await duration(m, "a");
    if (len < total) warn(`${slug}: music is ${len.toFixed(1)}s, the ad is ${total.toFixed(1)}s (it will stop early)`);
    audio.push({ id: "music", src: rel, start: 0, end: round(Math.min(total, len)), mediaIn: 0, volume: ad.music.volume ?? 0.12 });
  }

  // Subtle UI sound effects on overlays (made locally by scripts/sfx.py; `"sfx": false` turns them off, a number sets the level).
  if (ad.sfx !== false && overlays.length) {
    const ev: { at: number; kind: string; gain?: number }[] = [];
    for (const o of overlays) {
      if (o.kind === "title") {
        if (o.start > 0.05) ev.push({ at: o.start, kind: "pop" });
        if (o.mainAt - o.start > 0.15) ev.push({ at: o.mainAt, kind: "pop", gain: 0.8 });
        if (o.strikeAt !== undefined) ev.push({ at: o.strikeAt, kind: "swipe" });
      } else if (o.kind === "label" || o.kind === "cta") {
        ev.push({ at: o.start, kind: "pop" });
        if (o.subAt !== undefined && o.subAt > o.start + 0.05) ev.push({ at: o.subAt, kind: "tick" });
      } else if (o.kind === "photo") ev.push({ at: o.start - 0.1, kind: "whoosh" });
      else if (o.kind === "screen") {
        ev.push({ at: o.start - 0.15, kind: "whoosh" });
        for (const it of o.items) {
          if (it.at > o.start + 0.1) ev.push({ at: it.at, kind: it.t === "big" ? "pop" : "tick" });
          if (it.t === "big" && it.strikeAt !== undefined) ev.push({ at: it.strikeAt, kind: "swipe" });
          if (it.t === "window") {
            for (const r of it.rows) if (r.at > it.at + 0.1) ev.push({ at: r.at, kind: "tick" });
            if (it.stampAt !== undefined) ev.push({ at: it.stampAt, kind: "thud" });
          }
        }
      }
    }
    if (ad.endCard) ev.push({ at: endStart - 0.12, kind: "whoosh" });
    const gain = typeof ad.sfx === "number" ? ad.sfx : 1;
    const evs = ev.filter((e) => e.at >= 0).map((e) => ({ ...e, gain: (e.gain ?? 1) * gain }));
    mkdirSync(CACHE, { recursive: true });
    const sfxFile = join(CACHE, `sfx-${createHash("md5").update(JSON.stringify([evs, total, readFileSync(join(ROOT, "scripts/sfx.py"), "utf8")])).digest("hex").slice(0, 12)}.wav`);
    if (!existsSync(sfxFile)) await $`python3 ${join(ROOT, "scripts/sfx.py")} ${sfxFile} ${total} ${JSON.stringify(evs)}`;
    symlinkSync(sfxFile, join(work, "assets/media/sfx.wav"));
    audio.push({ id: "sfx", src: "assets/media/sfx.wav", start: 0, end: total, mediaIn: 0, volume: 1 });
  }

  const endCard: EndCard | null = ad.endCard
    ? { start: endStart, end: total, brand: ad.endCard.brand ?? "Remote Sales Academy", headline: ad.endCard.headline, sub: ad.endCard.sub, button: ad.endCard.button }
    : null;

  // 8. Plan printout (always), so timing can be checked against the VO without rendering.
  console.log(`\n▶ ${slug}  hook ${hookKey} · ${total.toFixed(2)}s · VO: ${voSource} · timings: ${timingSource}`);
  if (flag("--plan") || flag("--check-only")) {
    printPlan(words, shots, overlays, endCard, groups.length);
    for (const a of audio) console.log(`  Audio ${a.id.padEnd(6)} ${a.start.toFixed(2)}–${a.end.toFixed(2)}  from ${a.mediaIn}s of ${basename(a.src)}  vol ${a.volume}`);
  }
  if (flag("--plan")) return;

  writeFileSync(join(work, "index.html"), buildIndex({ title: ad.title ?? slug, total, shots, overlays, endCard, audio, standIn: ad.standIn ?? null }));
  writeFileSync(join(work, "compositions/captions.html"), buildCaptions(groups, total));
  writeFileSync(join(work, "meta.json"), JSON.stringify({ id: slug, name: slug, createdAt: new Date(0).toISOString() }, null, 2));
  writeFileSync(join(work, "plan.json"), JSON.stringify({ slug, hook: hookKey, total, timingSource, voSource, words, shots, overlays, endCard, captions: groups }, null, 2));

  if (flag("--check-only")) {
    const r = await $`${HF} check ${work}`.nothrow();
    if (r.exitCode !== 0) process.exitCode = 1;
    return;
  }

  mkdirSync(OUT, { recursive: true });
  const out = join(OUT, `${slug}.mp4`);
  const t0 = performance.now();
  if (flag("--sheet-only")) {
    console.log(`✔ ${await contactSheet(out, total, join(OUT, `${slug}-sheet.png`))}  (frame every 2s)`);
    return;
  }
  await $`${HF} render ${work} -o ${out} --fps 30 --quality ${flag("--draft") ? "draft" : "delivery"}`;
  const secs = (performance.now() - t0) / 1000;
  console.log(`✔ ${out}  (${secs.toFixed(1)}s render for ${total.toFixed(1)}s of video)`);
  let finalTotal = total;
  const speed = ad.speed ?? 1;
  const musicPost = ad.music?.path && ad.music.underVoice !== undefined ? media(ad.music.path, inputDir, "music") : null;
  if (speed !== 1 || musicPost) {
    finalTotal = round(total / speed);
    await finishAudio(out, speed, finalTotal, musicPost, ad.music?.underVoice ?? 18, ad.music?.fadeOut ?? 1.5);
    console.log(`✔ ${out}  (speed ×${speed.toFixed(4)} → ${finalTotal.toFixed(2)}s${musicPost ? `, music ${ad.music?.underVoice ?? 18} LU under the VO` : ""})`);
  }
  if ((ad.formats ?? ["9x16"]).includes("4x5")) {
    const out45 = join(OUT, `${slug}-4x5.mp4`);
    await $`ffmpeg -hide_banner -loglevel error -y -i ${out} -vf crop=${W}:1350:0:${CROP_45_Y} -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -c:a copy ${out45}`;
    console.log(`✔ ${out45}  (4:5 crop)`);
  }
  if (!flag("--no-sheet")) console.log(`✔ ${await contactSheet(out, finalTotal, join(OUT, `${slug}-sheet.png`))}  (frame every 2s)`);
}

// ---------- helpers ----------

async function lufs(file: string): Promise<number> {
  const r = await $`ffmpeg -hide_banner -nostats -i ${file} -af ebur128=framelog=quiet -f null -`.nothrow().quiet();
  const m = [...r.stderr.toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  if (!m) die(`could not measure loudness of ${file}`);
  return Number(m[1]);
}

// VO clean-up (cached): high-pass, brown-noise room tone under the whole VO (fills the digital-silence gaps
// between TTS segments) and 3s past it (the tail), then a gain to the loudness target with a -1 dBTP limiter.
async function cleanVo(src: string, fx: { highpass?: number; roomTone?: number; lufs?: number }): Promise<string> {
  mkdirSync(CACHE, { recursive: true });
  const hp = fx.highpass ?? 80, room = fx.roomTone ?? -41, target = fx.lufs ?? -14;
  const key = createHash("md5").update(JSON.stringify([src, statSync(src).mtimeMs, hp, room, target, 1])).digest("hex").slice(0, 12);
  const out = join(CACHE, `vo-clean-${key}.wav`);
  if (existsSync(out)) return out;
  const dur = (await duration(src, "a")) + 3;
  const mix = join(CACHE, `vo-mix-${key}.wav`);
  const fc = `[0:a]aresample=48000,aformat=channel_layouts=mono,highpass=f=${hp},apad=pad_dur=3[v];[1:a]lowpass=f=900,highpass=f=60,volume=${room}dB[r];[v][r]amix=inputs=2:duration=first:normalize=0[m]`;
  await $`ffmpeg -hide_banner -loglevel error -y -i ${src} -f lavfi -i ${`anoisesrc=c=brown:r=48000:a=1:d=${dur.toFixed(2)}`} -filter_complex ${fc} -map [m] -c:a pcm_s16le ${mix}`;
  const gain = target - (await lufs(mix));
  await $`ffmpeg -hide_banner -loglevel error -y -i ${mix} -af ${`volume=${gain.toFixed(2)}dB,alimiter=limit=0.89:level=false`} -ar 48000 -c:a pcm_s16le ${out}`;
  rmSync(mix);
  console.log(`  VO cleaned: high-pass ${hp} Hz, room tone ${room} dB, ${gain >= 0 ? "+" : ""}${gain.toFixed(1)} dB → ${target} LUFS`);
  return out;
}

// After the render: speed up picture + VO together (pitch kept), then lay the music in, `under` LU below the VO,
// full level from frame 1, steady, fading out over the last `fade` seconds. A short bed loops with a 1s crossfade.
async function finishAudio(out: string, speed: number, total: number, music: string | null, under: number, fade: number) {
  const tmp = out.replace(/\.mp4$/, ".tmp.mp4");
  const parts = [`[0:v]setpts=PTS/${speed},fps=30[v]`, `[0:a]atempo=${speed}[a]`];
  const inputs = ["-i", out];
  if (music) {
    const mLen = await duration(music, "a");
    const vo = await lufs(out); // the rendered VO as it actually plays (the render path adds ~1 dB)
    const gain = vo - under - (await lufs(music));
    const loop = mLen < total + 0.1 ? `asplit[m1][m2];[m1][m2]acrossfade=d=1,` : "";
    parts.push(`[1:a]aresample=48000,${loop}atrim=0:${total.toFixed(3)},volume=${gain.toFixed(2)}dB,afade=t=out:st=${(total - fade).toFixed(3)}:d=${fade}[mu]`);
    parts.push(`[a][mu]amix=inputs=2:duration=first:normalize=0[ao]`);
    inputs.push("-i", music);
    console.log(`  music: ${basename(music)} at ${gain.toFixed(1)} dB (${under} LU under the VO)${loop ? ", looped" : ""}`);
  }
  const aOut = music ? "[ao]" : "[a]";
  await $`ffmpeg -hide_banner -loglevel error -y ${inputs} -filter_complex ${parts.join(";")} -map [v] -map ${aOut} -t ${total.toFixed(3)} -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 ${tmp}`;
  await $`mv ${tmp} ${out}`;
}

function shift(words: Word[], pushes: { at: number; by: number }[]): Word[] {
  return words.map((w) => {
    const by = pushes.filter((p) => w.start >= p.at - 0.001).reduce((n, p) => n + p.by, 0);
    return { ...w, start: round(w.start + by), end: round(w.end + by) };
  });
}
function toVoTime(t: number, pushes: { at: number; by: number }[]) {
  let off = 0;
  for (const p of pushes) if (t >= p.at + p.by) off += p.by;
  return t - off;
}

// Normalise a clip once (cached): cover-crop to 1080x1920, 30 fps, keyframe every 0.5s so seeks never freeze.
// blurBand [y0, y1, x0?, x1?] (stand-in only) blurs a box, to hide captions burned into old ads.
async function prepClip(src: string, blurBand?: number[], keepAudio = false): Promise<string> {
  mkdirSync(CACHE, { recursive: true });
  const key = createHash("md5").update(JSON.stringify([src, statSync(src).mtimeMs, blurBand ?? null, keepAudio, 2])).digest("hex").slice(0, 12);
  const out = join(CACHE, `${basename(src, extname(src))}-${key}.mp4`);
  if (existsSync(out)) return out;
  const fit = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=30`;
  const vf = blurBand
    ? (() => {
        const [y0, y1, x0 = 0, x1 = W] = blurBand;
        return `${fit},split[a][b];[b]crop=${x1 - x0}:${y1 - y0}:${x0}:${y0},boxblur=22:3[bl];[a][bl]overlay=${x0}:${y0}`;
      })()
    : fit;
  console.log(`  prepping ${basename(src)}${blurBand ? ` (blurring ${blurBand.join(",")})` : ""} …`);
  await $`ffmpeg -hide_banner -loglevel error -y -i ${src} -filter_complex ${vf} -c:v libx264 -crf 16 -preset fast -g 15 -pix_fmt yuv420p ${keepAudio ? ["-c:a", "aac", "-b:a", "192k"] : ["-an"]} ${out}`;
  return out;
}

// Placeholder VO so the stand-in can be judged with sound: macOS `say` reads each sentence, stretched to
// fit the sentence's estimated slot. Timing guide only; the real ad uses Mike's cloned voice.
async function guideVo(words: Word[]): Promise<string> {
  mkdirSync(CACHE, { recursive: true });
  const key = createHash("md5").update(JSON.stringify(words)).digest("hex").slice(0, 12);
  const out = join(CACHE, `guide-vo-${key}.wav`);
  if (existsSync(out)) return out;
  console.log("  making guide VO (macOS say, Daniel) …");
  const sentences: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (/[.!?]["”']?$/.test(w.text)) (sentences.push(cur), (cur = []));
  }
  if (cur.length) sentences.push(cur);
  const tmp = join(CACHE, `guide-${key}`);
  mkdirSync(tmp, { recursive: true });
  const parts: { file: string; at: number; tempo: number }[] = [];
  for (const [i, s] of sentences.entries()) {
    const file = join(tmp, `s${i}.wav`);
    const text = s.map((w) => w.text).join(" ");
    await $`say -v Daniel -r 185 --file-format=WAVE --data-format=LEI16@24000 -o ${file} ${text}`;
    const d = await duration(file, "a");
    const slot = s[s.length - 1].end - s[0].start;
    parts.push({ file, at: s[0].start, tempo: Math.min(1.9, Math.max(0.6, d / slot)) });
  }
  const ins = parts.flatMap((p) => ["-i", p.file]);
  const chains = parts.map((p, i) => `[${i}:a]atempo=${p.tempo.toFixed(4)},adelay=${Math.round(p.at * 1000)}|${Math.round(p.at * 1000)}[a${i}]`);
  const fc = `${chains.join(";")};${parts.map((_, i) => `[a${i}]`).join("")}amix=inputs=${parts.length}:normalize=0[out]`;
  await $`ffmpeg -hide_banner -loglevel error -y ${ins} -filter_complex ${fc} -map [out] -ar 48000 -ac 1 ${out}`;
  rmSync(tmp, { recursive: true, force: true });
  return out;
}

async function contactSheet(video: string, total: number, out: string): Promise<string> {
  const dir = join(CACHE, `sheet-${basename(video, ".mp4")}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const files: string[] = [];
  for (let t = 0, i = 0; t < total; t += 2, i++) {
    const f = join(dir, `${String(i).padStart(3, "0")}.png`);
    await $`ffmpeg -hide_banner -loglevel error -y -ss ${Math.min(t, total - 0.05)} -i ${video} -frames:v 1 -vf scale=270:480 ${f}`;
    files.push(`${t.toFixed(0)}s=${f}`);
  }
  await $`python3 ${join(ROOT, "scripts/sheet.py")} ${join(ROOT, "template/assets/fonts/Montserrat.ttf")} ${out} ${files}`;
  rmSync(dir, { recursive: true, force: true });
  return out;
}

function printPlan(words: Word[], shots: Shot[], overlays: Overlay[], endCard: EndCard | null, nCaps: number) {
  const f = (t: number) => t.toFixed(2).padStart(6);
  console.log("  VO sentences:");
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (/[.!?]["”']?$/.test(w.text) || w === words[words.length - 1]) {
      console.log(`   ${f(cur[0].start)}–${f(cur[cur.length - 1].end)}  ${cur.map((x) => x.text).join(" ")}`);
      cur = [];
    }
  }
  console.log("  Shots:");
  for (const s of shots) console.log(`   ${f(s.start)}–${f(s.end)}  ${(s.end - s.start).toFixed(2)}s  ${basename(s.src)} @${s.mediaIn}s  zoom ${s.zoom}`);
  console.log("  Overlays:");
  for (const o of overlays) console.log(`   ${f(o.start)}–${f(o.end)}  ${o.kind.padEnd(6)} ${desc(o)}`);
  if (endCard) console.log(`   ${f(endCard.start)}–${f(endCard.end)}  end    ${endCard.headline.join(" ")}`);
  console.log(`  Captions: ${nCaps} lines`);
}

function desc(o: Overlay) {
  return o.kind === "hook" ? `${o.pill} ${o.title}` : o.kind === "title" ? [o.kicker, o.main, o.tail].filter(Boolean).join(" / ") : o.kind === "screen" ? `[card] ${o.items.map((i: any) => i.text ?? i.title).join(" / ")}` : o.kind === "photo" ? `[photo] ${o.src}` : o.kind === "label" ? o.text : o.kind === "proof" ? `${o.name} ${o.figure}` : o.kind === "card" ? o.title : o.kind === "cta" ? o.text : o.src;
}

function media(p: string, inputDir: string, label: string): string {
  if (!p) die(`${label}: no file given`);
  const abs = resolve(inputDir, p.replace(/^~(?=\/)/, homedir()));
  if (!existsSync(abs)) die(`${label}: file not found: ${abs}`);
  return abs;
}

async function duration(file: string, kind: "v" | "a"): Promise<number> {
  const s = Number((await $`ffprobe -v error -select_streams ${kind}:0 -show_entries stream=duration -of csv=p=0 ${file}`.text()).trim());
  if (Number.isFinite(s) && s > 0) return s;
  return Number((await $`ffprobe -v error -show_entries format=duration -of csv=p=0 ${file}`.text()).trim());
}

function warn(msg: string) {
  console.warn(`  ! ${msg}`);
}
function die(msg: string): never {
  console.error(`✗ ${msg}`);
  process.exit(1);
}
