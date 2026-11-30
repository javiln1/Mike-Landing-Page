// Builds the HyperFrames project (index.html + compositions/captions.html) for one ad.
// Every timed element is written into the HTML (not made by script), so the HyperFrames desktop app
// can still edit the result. Layout is 1080x1920; the 4:5 export is a crop of it (see render.ts),
// so every word sits inside the Reels safe band (270–1330 px: Meta's top ~14% is UI) which is also inside the 4:5 crop.
import type { CapGroup } from "./timing";

export type Shot = { id: string; src: string; start: number; end: number; mediaIn: number; zoom: number; zoomTo: number; focusY: number; x: number };
// Full-screen card items (the white/dark kinetic-type cards from Mike's winners). Each appears at `at`.
export type ScreenItem =
  | { t: "serif" | "big" | "label" | "brand"; text: string; at: number; size?: number; color?: string; strikeAt?: number }
  | { t: "pill"; text: string; at: number; style?: "red" | "white" | "black"; size?: number }
  | { t: "photo"; src: string; at: number; w?: number; h?: number; tilt?: number } // a student's real photo inside the card (cropped to fill w x h)
  | { t: "window"; title: string; at: number; rows: { k: string; v: string; at: number; avatars?: string[] }[]; stamp?: string; stampAt?: number };
export type Overlay =
  | { kind: "hook"; start: number; end: number; pill: string; title: string }
  | { kind: "label"; start: number; end: number; text: string; sub?: string; subAt?: number; style: "pill" | "red"; tilt: number; pos?: "top" | "low"; top?: number }
  | { kind: "title"; start: number; end: number; kicker?: string; main: string; tail?: string; mainAt: number; tailAt: number; color: string; strikeAt?: number; size?: number; lines?: string[]; linesAt?: number[]; top?: number }
  | { kind: "photo"; start: number; end: number; src: string; w: number; tilt: number; top?: number }
  | { kind: "screen"; start: number; end: number; theme: "light" | "dark"; top: number; items: ScreenItem[] }
  | { kind: "proof"; start: number; end: number; name: string; figure: string; sub?: string; toAt: number; top?: number; size?: number }
  | { kind: "card"; start: number; end: number; title: string; lines: string[]; stamp?: string; pos: "top" | "low" }
  | { kind: "cta"; start: number; end: number; text: string; sub?: string; subAt?: number }
  | { kind: "insert"; start: number; end: number; src: string; mediaIn: number; audio: boolean; volume: number; layout: "full" | "pip"; isImage: boolean };
export type EndCard = { start: number; end: number; brand: string; headline: string[]; sub: string; button: string };
export type Audio = { id: string; src: string; start: number; end: number; mediaIn: number; volume: number };

export const W = 1080;
export const H = 1920;
// Layout (px, 9:16). Top band for hook/labels/cards sits above Mike's head in the 5-reasons framing
// (head top ≈ 440 px in a punch-in, 560 px wide); captions sit on his chest, like his winning ads.
// The Kling avatar take (Ad 1) is a tighter framing: head ≈ 550–1180 px, so captions sit lower on the chest.
export const L = { topY: 285, capY: 1262, capMaxW: 860, capSize: 60, endTop: 560 };

const esc = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n = (x: number) => Number(x.toFixed(3));
const timed = (start: number, end: number) => `data-start="${n(start)}" data-duration="${n(end - start)}"`;

export function buildIndex(o: {
  title: string;
  total: number;
  shots: Shot[];
  overlays: Overlay[];
  endCard: EndCard | null;
  audio: Audio[];
  standIn: string | null;
}): string {
  const media: string[] = [];
  const over: string[] = [];
  const tweens: string[] = [];
  let z = 1;

  for (const s of o.shots) {
    media.push(
      `<video id="${s.id}" class="clip shot" src="${s.src}" ${timed(s.start, s.end)} data-media-start="${n(s.mediaIn)}" data-track-index="1" muted playsinline style="z-index:${z++}; transform-origin: 50% ${s.focusY}%; transform: translateX(${s.x}px) scale(${s.zoom});"></video>`,
    );
    // Slow push-in / pull-out across the whole shot (a camera move on one continuous take, never a cut).
    if (Math.abs(s.zoomTo - s.zoom) > 0.001)
      tweens.push(`tl.fromTo("#${s.id}", { x: ${s.x}, scale: ${s.zoom} }, { x: ${s.x}, scale: ${s.zoomTo}, duration: ${n(s.end - s.start)}, ease: "sine.inOut" }, ${n(s.start)});`);
  }

  o.overlays.forEach((ov, i) => {
    const id = `ov${i + 1}`;
    if (ov.kind === "insert") {
      const cls = ov.layout === "pip" ? "insert pip" : "insert";
      if (ov.isImage) over.push(`<img id="${id}" class="clip ${cls}" src="${ov.src}" ${timed(ov.start, ov.end)} data-track-index="2" style="z-index:${40 + i}" alt="" />`);
      else
        over.push(
          `<video id="${id}" class="clip ${cls}" src="${ov.src}" ${timed(ov.start, ov.end)} data-media-start="${n(ov.mediaIn)}" data-track-index="2" ${ov.audio ? `data-has-audio="true" data-volume="${ov.volume}"` : "muted"} playsinline style="z-index:${40 + i}"></video>`,
        );
      return;
    }
    const body = overlayHtml(id, ov);
    // Full-screen cards sit above the captions (they carry their own words).
    over.push(`<div id="${id}" class="clip ov ov-${ov.kind}" ${timed(ov.start, ov.end)} data-track-index="${3 + (i % 4)}" style="z-index:${ov.kind === "screen" ? 85 : 60 + i}">${body}</div>`);
    // Arrive fast on a long tail, hold dead still, leave quicker than it came.
    const inner = `#${id}-in`;
    if (ov.kind === "title") {
      tweens.push(...titleTweens(id, ov));
    } else if (ov.kind === "screen") {
      tweens.push(...screenTweens(id, ov));
    } else if (ov.kind === "photo") {
      tweens.push(
        ov.start < 0.05 // frame 0 is the thumbnail: the photo is already on screen
          ? `tl.set("${inner}", { opacity: 1, rotation: ${ov.tilt} }, 0);`
          : `tl.fromTo("${inner}", { opacity: 0, y: -50, scale: 0.86, rotation: ${ov.tilt - 6} }, { opacity: 1, y: 0, scale: 1, rotation: ${ov.tilt}, duration: 0.4, ease: "back.out(1.6)" }, ${n(ov.start)});`,
        `tl.to("${inner}", { opacity: 0, y: -30, scale: 0.94, duration: 0.18, ease: "power2.in" }, ${n(ov.end - 0.2)});`,
      );
    } else if (ov.start < 0.05) {
      // Frame 0 is the thumbnail: the hook is already on screen.
      tweens.push(`tl.fromTo("${inner}", { opacity: 1 }, { opacity: 0, filter: "blur(8px)", duration: 0.18, ease: "power2.in" }, ${n(ov.end - 0.2)});`);
    } else {
      tweens.push(
        `tl.fromTo("${inner}", { opacity: 0, scale: 0.86, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.28, ease: "expo.out" }, ${n(ov.start)});`,
      );
      // An overlay that runs to the end of the ad (the CTA) stays fully up through the last frame.
      if (ov.end < o.total - 0.01)
        tweens.push(`tl.to("${inner}", { opacity: 0, scale: 0.96, filter: "blur(6px)", duration: 0.16, ease: "power2.in" }, ${n(ov.end - 0.18)});`);
    }
    if (ov.kind === "card" && ov.stamp)
      tweens.push(`tl.fromTo("#${id}-stamp", { opacity: 0, scale: 1.8, rotation: -6 }, { opacity: 1, scale: 1, rotation: -6, duration: 0.22, ease: "power4.out" }, ${n(ov.start + Math.min(0.9, (ov.end - ov.start) * 0.4))});`);
    if (ov.kind === "proof")
      tweens.push(`tl.fromTo("#${id}-to", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.25, ease: "expo.out" }, ${n(Math.max(ov.start + 0.3, ov.toAt))});`);
    if ((ov.kind === "label" || ov.kind === "cta") && ov.sub && ov.subAt !== undefined && ov.subAt > ov.start + 0.05)
      tweens.push(`tl.fromTo("#${id}-sub", { opacity: 0, y: -10, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(2)" }, ${n(ov.subAt)});`);
  });

  if (o.endCard) {
    const e = o.endCard;
    over.push(`<div id="endcard" class="clip" ${timed(e.start, e.end)} data-track-index="7" style="z-index:90">
        <div id="end-dim"></div>
        <div id="end-in">
          <div id="end-brand">${brandHtml(e.brand)}</div>
          <div id="end-head">${e.headline.map((l, i) => `<div class="end-line${i === e.headline.length - 1 ? " red" : ""}">${esc(l)}</div>`).join("")}</div>
          <div id="end-sub">${esc(e.sub)}</div>
          <div id="end-btn"><span>${esc(e.button)}</span><svg viewBox="0 0 40 40" width="40" height="40"><path d="M20 8v22M10 21l10 10 10-10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        </div>
      </div>`);
    tweens.push(
      `tl.fromTo("#end-dim", { opacity: 0 }, { opacity: 0.92, duration: 0.35, ease: "power2.out" }, ${n(e.start)});`,
      `tl.fromTo("#end-brand", { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "expo.out" }, ${n(e.start + 0.1)});`,
      `tl.fromTo(".end-line", { opacity: 0, y: 24, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.32, ease: "expo.out", stagger: 0.12 }, ${n(e.start + 0.15)});`,
      `tl.fromTo(["#end-sub", "#end-btn"], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out", stagger: 0.08 }, ${n(e.start + 0.45)});`,
    );
  }

  const audio = o.audio.map(
    (a, k) => `<audio id="${a.id}" src="${a.src}" ${timed(a.start, a.end)} data-media-start="${n(a.mediaIn)}" data-track-index="${a.id.startsWith("vo") ? 9 : 11 + k}" data-volume="${a.volume}"></audio>`,
  );

  const tag = o.standIn ? `<div id="standin" class="clip" ${timed(0, o.total)} data-track-index="8" data-layout-ignore style="z-index:99">${esc(o.standIn)}</div>` : "";

  return `<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <title>${esc(o.title)}</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>${STYLE}</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${n(o.total)}" data-width="${W}" data-height="${H}" data-fps="30">
      ${media.join("\n      ")}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${n(o.total)}" data-track-index="10" data-track-kind="captions" data-width="${W}" data-height="${H}" style="z-index:80"></div>
      ${over.join("\n      ")}
      ${tag}
      ${audio.join("\n      ")}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      ${tweens.join("\n      ")}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
}

function brandHtml(brand: string) {
  // "Remote Sales Academy" → white / red / white, as on Mike's winners.
  const w = brand.split(" ");
  if (w.length !== 3) return esc(brand);
  return `${esc(w[0])} <span class="red">${esc(w[1])}</span> ${esc(w[2])}`;
}

// Second-line pill; long lines get smaller type so they stay on one line.
const subPill = (t?: string, id?: string) => (t ? `<div${id ? ` id="${id}"` : ""} class="pill sub${plain(t).length > 30 ? " long" : ""}">${rich(t)}</div>` : "");
// Inline colour marks in on-screen text: *green* (money, wins), ~red~ (pain, emphasis).
const plain = (t: string) => t.replace(/[*~]/g, "");
const rich = (t: string) => esc(t).replace(/\*([^*]+)\*/g, '<span class="g">$1</span>').replace(/~([^~]+)~/g, '<span class="r">$1</span>');

// Optional "top" (px) moves a top-band overlay down, e.g. to stack a title and a photo on frame 1.
const topCss = (t?: number) => (t !== undefined ? `top:${t}px;` : "");

function overlayHtml(id: string, ov: Overlay): string {
  switch (ov.kind) {
    case "hook":
      return `<div id="${id}-in" class="hook-in"><div class="pill red">${esc(ov.pill)}</div><div class="hook-title">${esc(ov.title)}</div></div>`;
    case "label":
      return `<div id="${id}-in" class="label-in${ov.pos === "low" ? " low" : ""}" style="${topCss(ov.top)}transform: rotate(${ov.tilt}deg)"><div class="pill ${ov.style === "red" ? "red big" : plain(ov.text).length > 24 ? "long" : ""}">${rich(ov.text)}</div>${subPill(ov.sub, `${id}-sub`)}</div>`;
    case "title": {
      // "lines": a stacked list of big sans lines (e.g. a skills list), each landing at its own time.
      if (ov.lines)
        return `<div id="${id}-in" class="title-in"${ov.top !== undefined ? ` style="${topCss(ov.top)}"` : ""}>${ov.kicker ? `<div id="${id}-k" class="t-kicker">${rich(ov.kicker)}</div>` : ""}${ov.lines.map((l, k) => `<div id="${id}-m${k}" class="t-main c-${ov.color}" style="font-size:${titleSize(l, ov.size)}px"><span>${rich(l)}</span></div>`).join("")}${ov.tail ? `<div id="${id}-t" class="t-tail">${rich(ov.tail)}</div>` : ""}</div>`;
      const size = titleSize(ov.main, ov.size);
      return `<div id="${id}-in" class="title-in"${ov.top !== undefined ? ` style="${topCss(ov.top)}"` : ""}>${ov.kicker ? `<div id="${id}-k" class="t-kicker">${rich(ov.kicker)}</div>` : ""}<div id="${id}-m" class="t-main c-${ov.color}" style="font-size:${size}px"><span>${rich(ov.main)}</span>${ov.strikeAt !== undefined ? `<i id="${id}-x" class="strike"></i>` : ""}</div>${ov.tail ? `<div id="${id}-t" class="t-tail">${rich(ov.tail)}</div>` : ""}</div>`;
    }
    case "photo":
      return `<div id="${id}-in" class="photo-in"${ov.top !== undefined ? ` style="${topCss(ov.top)}"` : ""}><img src="${ov.src}" alt="" style="width:${ov.w}px" /></div>`;
    case "screen":
      return `<div id="${id}-in" class="screen-in ${ov.theme}"><div class="screen-bg"></div><div class="screen-col" style="top:${ov.top}px">${ov.items.map((it, k) => screenItemHtml(`${id}-i${k}`, it)).join("")}</div></div>`;
    case "proof": {
      const [from, to] = ov.figure.split(/\s*→\s*/);
      const fig = to !== undefined ? `<span>${esc(from)}</span><span id="${id}-to" class="to"><span class="arrow">→</span> ${esc(to)}</span>` : `<span class="to">${esc(ov.figure)}</span>`;
      // `top` (px) moves the card down so it can share the top band with a hook title; `size` = figure font size (default 74).
      return `<div id="${id}-in" class="proof-in"${ov.top !== undefined ? ` style="${topCss(ov.top)}"` : ""}><div class="proof-name"><span class="dot"></span>${esc(ov.name)}${ov.sub ? ` <span class="proof-sub">· ${esc(ov.sub)}</span>` : ""}</div><div class="proof-fig"${ov.size ? ` style="font-size:${ov.size}px"` : ""}>${fig}</div></div>`;
    }
    case "card":
      return `<div id="${id}-in" class="card-in${ov.pos === "low" ? " low" : ""}"><div class="card-title">${esc(ov.title)}</div>${ov.lines.map((l) => `<div class="card-line">${esc(l)}</div>`).join("")}${ov.stamp ? `<div id="${id}-stamp" class="stamp">${esc(ov.stamp)}</div>` : ""}</div>`;
    case "cta":
      // Short subs ("Trained + placed · next 45 days") stay on one line; longer ones wrap to two (Round 1 ads).
      return `<div id="${id}-in" class="cta-in${ov.sub && plain(ov.sub).length <= 34 ? " one" : ""}"><div class="cta-box">${esc(ov.text)}<svg viewBox="0 0 40 40" width="46" height="46"><path d="M20 8v22M10 21l10 10 10-10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${subPill(ov.sub, `${id}-sub`)}</div>`;
    default:
      return "";
  }
}

// Big sans line: as large as fits 940 px (Montserrat Black caps ≈ 0.74 em per letter).
function titleSize(text: string, max = 132) {
  return Math.max(56, Math.min(max, Math.floor(940 / (Math.max(plain(text).length, 4) * 0.74))));
}

function titleTweens(id: string, ov: Extract<Overlay, { kind: "title" }>): string[] {
  const t: string[] = [];
  const atStart = ov.start < 0.05; // frame 0 is the thumbnail: the hook is already on screen
  if (ov.kicker && !atStart) t.push(`tl.fromTo("#${id}-k", { opacity: 0, y: 12, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.26, ease: "expo.out" }, ${n(ov.start)});`);
  if (ov.lines)
    ov.lines.forEach((_, k) => {
      const at = ov.linesAt?.[k] ?? ov.start;
      if (!(atStart && at < 0.05)) t.push(`tl.fromTo("#${id}-m${k}", { opacity: 0, scale: 1.35, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.3, ease: "expo.out" }, ${n(Math.max(ov.start, at))});`);
    });
  else if (!(atStart && ov.mainAt < 0.05))
    t.push(`tl.fromTo("#${id}-m", { opacity: 0, scale: 1.35, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.3, ease: "expo.out" }, ${n(Math.max(ov.start, ov.mainAt))});`);
  if (ov.tail && !(atStart && ov.tailAt < 0.05)) t.push(`tl.fromTo("#${id}-t", { opacity: 0, y: -10, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.26, ease: "expo.out" }, ${n(Math.max(ov.start, ov.tailAt))});`);
  if (ov.strikeAt !== undefined)
    t.push(
      `tl.fromTo("#${id}-x", { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power3.out" }, ${n(ov.strikeAt)});`,
      `tl.to("#${id}-m span", { opacity: 0.55, duration: 0.2 }, ${n(ov.strikeAt)});`,
    );
  t.push(`tl.to("#${id}-in", { opacity: 0, scale: 0.97, filter: "blur(8px)", duration: 0.15, ease: "power2.in" }, ${n(ov.end - 0.15)});`);
  return t;
}

function screenItemHtml(id: string, it: ScreenItem): string {
  switch (it.t) {
    case "serif":
      return `<div id="${id}" class="s-serif c-${it.color ?? "ink"}" style="font-size:${it.size ?? 70}px">${rich(it.text)}</div>`;
    case "label":
      return `<div id="${id}" class="s-label c-${it.color ?? "grey"}" style="font-size:${it.size ?? 34}px">${rich(it.text)}</div>`;
    case "brand":
      return `<div id="${id}" class="s-brand" style="font-size:${it.size ?? 34}px">${brandHtml(it.text)}</div>`;
    case "big":
      return `<div id="${id}" class="s-big c-${it.color ?? "ink"}" style="font-size:${it.size ?? titleSize(it.text, 190)}px"><span>${rich(it.text)}</span>${it.strikeAt !== undefined ? `<i id="${id}-x" class="strike"></i>` : ""}</div>`;
    case "pill":
      return `<div id="${id}" class="s-pill ${it.style ?? "red"}" style="font-size:${it.size ?? 46}px">${rich(it.text)}</div>`;
    case "photo":
      return `<div id="${id}" class="s-photo" style="transform: rotate(${it.tilt ?? -3}deg)"><img src="${it.src}" alt="" style="width:${it.w ?? 280}px;height:${it.h ?? 320}px" /></div>`;
    case "window":
      return `<div id="${id}" class="win"><div class="win-bar"><i></i><i></i><i></i><span>${esc(it.title)}</span></div><div class="win-body">${it.rows
        .map(
          (r, k) =>
            `<div id="${id}-r${k}" class="win-row"><span class="k">${esc(r.k)}</span><span class="v">${(r.avatars ?? []).map((a, j) => `<b class="av av${j}">${esc(a)}</b>`).join("")}${rich(r.v)}</span></div>`,
        )
        .join("")}</div>${it.stamp ? `<div id="${id}-s" class="stamp win-stamp">${esc(it.stamp)}</div>` : ""}</div>`;
  }
}

function screenTweens(id: string, ov: Extract<Overlay, { kind: "screen" }>): string[] {
  // Hard cut in (like the winners' cards), items land on their words, quick cut out.
  const t: string[] = [`tl.fromTo("#${id}-in .screen-bg", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "expo.out" }, ${n(ov.start)});`];
  ov.items.forEach((it, k) => {
    const sel = `#${id}-i${k}`;
    const at = n(Math.max(ov.start, it.at));
    if (it.t === "big") t.push(`tl.fromTo("${sel}", { opacity: 0, x: -90, scale: 1.08, filter: "blur(16px)" }, { opacity: 1, x: 0, scale: 1, filter: "blur(0px)", duration: 0.34, ease: "expo.out" }, ${at});`);
    else if (it.t === "photo") t.push(`tl.fromTo("${sel}", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.8)" }, ${at});`);
    else if (it.t === "pill") t.push(`tl.fromTo("${sel}", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2.2)" }, ${at});`);
    else if (it.t === "window") {
      t.push(`tl.fromTo("${sel}", { opacity: 0, y: 80, rotation: -9, scale: 0.92 }, { opacity: 1, y: 0, rotation: -4, scale: 1, duration: 0.4, ease: "expo.out" }, ${at});`);
      it.rows.forEach((r, j) => t.push(`tl.fromTo("${sel}-r${j}", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.25, ease: "expo.out" }, ${n(Math.max(it.at + 0.15, r.at))});`));
      if (it.stamp && it.stampAt !== undefined) t.push(`tl.fromTo("${sel}-s", { opacity: 0, scale: 2.4, rotation: -10 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.2, ease: "power4.out" }, ${n(it.stampAt)});`);
    } else t.push(`tl.fromTo("${sel}", { opacity: 0, y: 16, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.28, ease: "expo.out" }, ${at});`);
    if (it.t === "big" && it.strikeAt !== undefined)
      t.push(
        `tl.fromTo("${sel}-x", { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power3.out" }, ${n(it.strikeAt)});`,
        `tl.to("${sel} span", { opacity: 0.4, duration: 0.2 }, ${n(it.strikeAt)});`,
      );
  });
  t.push(`tl.to("#${id}-in", { opacity: 0, duration: 0.08, ease: "none" }, ${n(ov.end - 0.08)});`);
  return t;
}

export function buildCaptions(groups: CapGroup[], total: number): string {
  const items: string[] = [];
  const tweens: string[] = [];
  groups.forEach((g, gi) => {
    const id = `cap${gi + 1}`;
    const text = g.words.map((w) => w.text).join(" ");
    // One line, as big as fits: Montserrat ExtraBold lower case averages ~0.62 em per letter.
    const size = Math.max(46, Math.min(L.capSize, Math.floor(L.capMaxW / (Math.max(text.length, 6) * 0.62))));
    const spans = g.words.map((w, wi) => `<span id="${id}-w${wi}" class="w${w.emph ? " em" : ""}">${esc(w.text)}</span>`).join(" ");
    items.push(`<div id="${id}" class="clip cap" ${timed(g.start, g.end)} data-track-index="1" style="font-size:${size}px">${spans}</div>`);
    g.words.forEach((w, wi) => {
      // Each word lands as it is spoken.
      tweens.push(`tl.fromTo("#${id}-w${wi}", { opacity: 0, scale: 1.12, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: 0.1, ease: "power3.out" }, ${n(Math.max(g.start, w.start - 0.03))});`);
    });
  });
  return `<template>
  <style>
    @font-face { font-family: "RSA Sans"; src: url("assets/fonts/Montserrat.ttf"); font-weight: 100 900; }
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 0; right: 0; top: ${L.capY}px; padding: 0 ${(W - L.capMaxW) / 2}px; text-align: center; white-space: nowrap; overflow: visible;
      font-family: "RSA Sans"; font-weight: 800; letter-spacing: -0.015em; line-height: 1.15; color: #fff; }
    .cap .w { display: inline-block; margin: 0 0.07em; -webkit-text-stroke: 5px rgba(0,0,0,0.85); paint-order: stroke fill; text-shadow: 0 4px 16px rgba(0,0,0,0.6), 0 0 3px rgba(0,0,0,0.5); }
    .cap .w.em { color: #46f07c; }
  </style>
  <div id="root" data-composition-id="captions" data-width="${W}" data-height="${H}" data-duration="${n(total)}">
    ${items.join("\n    ")}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${tweens.join("\n    ")}
    window.__timelines["captions"] = tl;
  </script>
</template>
`;
}

const STYLE = `
      @font-face { font-family: "RSA Sans"; src: url("assets/fonts/Montserrat.ttf"); font-weight: 100 900; }
      @font-face { font-family: "RSA Serif"; src: url("assets/fonts/PlayfairDisplay-Italic.ttf"); font-weight: 400 900; font-style: italic; }
      :root { --red: #e3262b; --ink: #141414; --green: #18b24f; --green-hi: #46f07c; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
      #root { position: relative; width: 100%; height: 100%; font-family: "RSA Sans"; }
      video.shot, .insert { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; }
      .insert.pip { left: 600px; top: 1020px; width: 420px; height: 300px; border-radius: 22px; border: 6px solid #fff; box-shadow: 0 18px 50px rgba(0,0,0,0.5); }
      .ov { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; pointer-events: none; }
      .ov > div { position: absolute; left: 0; right: 0; top: ${L.topY}px; display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center; }
      .pill { display: inline-block; background: #fff; color: var(--red); font-weight: 800; font-size: 50px; line-height: 1; padding: 16px 26px 15px; border-radius: 12px;
        text-transform: uppercase; letter-spacing: 0.005em; box-shadow: 0 10px 30px rgba(0,0,0,0.35); max-width: 900px; }
      .pill.long { font-size: 44px; max-width: 980px; white-space: nowrap; }
      .pill.sub.long { font-size: 44px; white-space: nowrap; max-width: 980px; }
      .cta-in .pill.sub { font-size: 44px; white-space: normal; max-width: 820px; line-height: 1.12; }
      .cta-in.one .pill.sub { font-size: 40px; white-space: nowrap; max-width: none; }
      .pill.red { background: var(--red); color: #fff; }
      .pill.big { font-size: 64px; font-weight: 900; padding: 20px 34px 18px; }
      .pill.sub { background: #fff; color: var(--ink); font-size: 46px; font-weight: 800; padding: 12px 22px 11px; }
      .hook-title { font-weight: 900; font-size: 88px; line-height: 0.98; color: #fff; text-transform: uppercase; max-width: 900px; letter-spacing: -0.01em;
        -webkit-text-stroke: 10px #000; paint-order: stroke fill; text-shadow: 0 8px 24px rgba(0,0,0,0.5); }
      .proof-in { gap: 0 !important; }
      .proof-in { background: #fff; border-radius: 26px; padding: 22px 34px 20px; left: 110px !important; right: 110px !important; box-shadow: 0 16px 44px rgba(0,0,0,0.45); }
      .proof-name { font-size: 30px; font-weight: 800; color: var(--ink); letter-spacing: 0.04em; text-transform: uppercase; display: flex; align-items: center; gap: 12px; }
      .proof-sub { color: #666; font-weight: 700; }
      .dot { width: 16px; height: 16px; border-radius: 50%; background: var(--red); display: inline-block; }
      .proof-fig { font-size: 74px; font-weight: 900; color: var(--ink); line-height: 1.12; margin-top: 4px; display: flex; gap: 18px; align-items: baseline; }
      .proof-fig .arrow { color: var(--red); }
      .proof-fig .to { color: var(--red); display: inline-block; }
      .card-in { background: #fff; border-radius: 22px; padding: 24px 34px; left: 170px !important; right: 170px !important; box-shadow: 0 16px 44px rgba(0,0,0,0.45); gap: 6px !important; }
      .card-in.low { top: 1150px !important; flex-direction: row !important; justify-content: center; gap: 26px !important; padding: 18px 28px; left: 0 !important; right: 0 !important; width: max-content; margin: 0 auto; }
      .label-in.low { top: 330px !important; } /* name tag on a clip: top of the frame, above the speaker's head (clear of chin and captions) */
      .card-in.low .stamp { margin-top: 0; font-size: 44px; }
      .card-in.low .card-title { white-space: nowrap; font-size: 30px; }
      .card-title { font-size: 28px; font-weight: 800; color: #777; letter-spacing: 0.06em; text-transform: uppercase; }
      .card-line { font-size: 46px; font-weight: 800; color: var(--ink); }
      .stamp { margin-top: 8px; font-size: 54px; font-weight: 900; color: var(--red); border: 7px solid var(--red); border-radius: 12px; padding: 4px 22px; letter-spacing: 0.06em; }
      .cta-box { display: inline-flex; align-items: center; gap: 14px; background: var(--red); color: #fff; font-weight: 900; font-size: 72px; line-height: 1; padding: 22px 34px 20px; border-radius: 14px;
        text-transform: uppercase; box-shadow: 0 12px 34px rgba(0,0,0,0.4); }
      #endcard { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
      #end-dim { position: absolute; inset: 0; background: #0b0b0b; }
      #end-in { position: absolute; left: 80px; right: 80px; top: ${L.endTop}px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 30px; color: #fff; }
      #end-brand { font-size: 42px; font-weight: 800; letter-spacing: 0.02em; }
      .red { color: var(--red); }
      #end-head { font-size: 92px; font-weight: 900; line-height: 1; text-transform: uppercase; letter-spacing: -0.01em; }
      #end-sub { font-size: 46px; font-weight: 500; line-height: 1.3; color: #e8e8e8; }
      #end-btn { display: inline-flex; align-items: center; gap: 16px; background: #fff; color: var(--ink); font-size: 58px; font-weight: 800; padding: 22px 40px; border-radius: 999px; margin-top: 10px; }
      .g { color: var(--green); } .r { color: var(--red); }
      .pill .g { color: var(--green); }
      /* Kinetic titles (top band, over the video): small serif italic + big heavy sans, like Mike's winners. */
      .title-in { gap: 0 !important; }
      .t-kicker, .t-tail { font-family: "RSA Serif"; font-style: italic; font-weight: 700; font-size: 60px; line-height: 1.05; color: #fff;
        text-shadow: 0 3px 14px rgba(0,0,0,0.7), 0 0 2px rgba(0,0,0,0.6); }
      .t-tail { margin-top: 2px; }
      .t-main { position: relative; font-weight: 900; line-height: 0.98; text-transform: uppercase; letter-spacing: -0.02em; color: #fff;
        -webkit-text-stroke: 6px rgba(0,0,0,0.75); paint-order: stroke fill; text-shadow: 0 8px 26px rgba(0,0,0,0.55); white-space: nowrap; }
      .t-main.c-red { color: #ff3b3b; } .t-main.c-green { color: var(--green-hi); }
      .t-main .g { color: var(--green-hi); } .t-main .r { color: #ff3b3b; }
      .strike { position: absolute; left: -3%; width: 106%; top: 46%; height: 0.13em; background: var(--red); border-radius: 6px; transform-origin: 0 50%; transform: scaleX(0); box-shadow: 0 3px 10px rgba(0,0,0,0.35); }
      .photo-in img { display: block; border: 8px solid #fff; border-radius: 20px; box-shadow: 0 18px 50px rgba(0,0,0,0.55); }
      .photo-in { align-items: center; }
      .pill { transform-origin: 50% 50%; }
      /* Full-screen cards (sultana / quit 9-5 / brown top 1 style). */
      .ov > div.screen-in { position: absolute; inset: 0; top: 0; display: block; overflow: hidden; }
      .screen-bg { position: absolute; inset: 0; }
      .screen-in.light .screen-bg { background: radial-gradient(ellipse 80% 60% at 50% 42%, #ffffff 0%, #f3f3f3 55%, #c9c9c9 100%); }
      .screen-in.dark .screen-bg { background: radial-gradient(ellipse 90% 60% at 50% 38%, #1e1e1e 0%, #0c0c0c 60%, #040404 100%); }
      .screen-col { position: absolute; left: 50px; right: 50px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 18px; }
      .s-serif { font-family: "RSA Serif"; font-style: italic; font-weight: 700; line-height: 1.05; }
      .s-big { position: relative; font-weight: 900; line-height: 0.95; letter-spacing: -0.03em; text-transform: uppercase; white-space: nowrap; }
      .s-label { font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }
      .s-brand { font-weight: 800; letter-spacing: 0.02em; color: #fff; }
      .c-ink { color: var(--ink); } .c-red { color: var(--red); } .c-green { color: var(--green); } .c-grey { color: #8a8a8a; } .c-white { color: #fff; } .c-greenhi { color: var(--green-hi); }
      .s-pill { font-weight: 800; padding: 14px 28px 13px; border-radius: 12px; text-transform: uppercase; line-height: 1; box-shadow: 0 10px 28px rgba(0,0,0,0.25); }
      .s-photo img { display: block; object-fit: cover; object-position: 50% 30%; border: 8px solid #fff; border-radius: 22px; box-shadow: 0 16px 44px rgba(0,0,0,0.35); }
      .s-pill.red { background: var(--red); color: #fff; } .s-pill.white { background: #fff; color: var(--red); } .s-pill.black { background: var(--ink); color: #fff; }
      .win { position: relative; width: 920px; background: #171717; border-radius: 26px; box-shadow: 0 30px 80px rgba(0,0,0,0.35); text-align: left; color: #fff; margin-top: 10px; }
      .win-bar { display: flex; align-items: center; gap: 12px; padding: 24px 30px 18px; border-bottom: 2px solid #2a2a2a; }
      .win-bar i { width: 18px; height: 18px; border-radius: 50%; background: #ff5f57; } .win-bar i:nth-child(2) { background: #febc2e; } .win-bar i:nth-child(3) { background: #28c840; }
      .win-bar span { margin-left: 16px; font-size: 46px; font-weight: 800; }
      .win-body { padding: 22px 34px 250px; gap: 30px; display: flex; flex-direction: column; gap: 22px; }
      .win-row { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
      .win-row .k { font-size: 34px; font-weight: 700; color: #9a9a9a; letter-spacing: 0.06em; text-transform: uppercase; }
      .win-row .v { font-size: 72px; font-weight: 800; display: flex; align-items: center; gap: 0; }
      .av { width: 86px; height: 86px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; color: #fff; border: 4px solid #171717; margin-right: -14px; }
      .av0 { background: #4f6bed; } .av1 { background: #d9822b; } .av2 { background: #2f9e6e; margin-right: 22px; }
      .win-stamp { position: absolute; right: 50px; bottom: 44px; margin: 0; font-size: 104px; background: rgba(255,255,255,0.0); color: #ff3b3b; border-color: #ff3b3b; transform: rotate(-8deg); }
      #standin { position: absolute; left: 24px; top: 120px; font-size: 24px; font-weight: 800; color: #fff; background: rgba(0,0,0,0.6); padding: 8px 14px; border-radius: 8px; letter-spacing: 0.04em; }
`;
