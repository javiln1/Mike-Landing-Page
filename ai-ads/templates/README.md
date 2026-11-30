# Mike AI ads: edit template (HyperFrames)

Turns one JSON file per ad into a finished 9:16 Meta ad (plus a 4:5 crop and a contact sheet). Same pattern as the SOUP templates: one JSON per ad, one command.

```bash
cd ai-ads/templates
bun install                      # once (needs bun, Node 22+, FFmpeg, Chrome, Python 3 + Pillow)
bun run render ads/ad1.json      # → ~/.rsa/ad-renders/<slug>.mp4, <slug>-4x5.mp4, <slug>-sheet.png
```

`ads/ad1.json` is the finished Ad 1 (Kling avatar take, style from [../edit-style.md](../edit-style.md)). `ads/ad1-standin.json` is the old stand-in on the 5 reasons footage.

```bash
```

| Command | Does |
| --- | --- |
| `bun run render ads/ad1.json` | Renders the ad's default hook (~45s for a 57s ad) |
| `… --hook B` / `… --all-hooks` | Hook B only / every hook (outputs `<slug>-hookB.mp4`, …) |
| `… --draft` | Faster, rougher preview |
| `bun run plan ads/ad1.json` | Prints the timeline (VO sentences, cuts, cards) without rendering. Use it after swapping in new timings |
| `bun run check ads/ad1.json` | Builds the project and runs `hyperframes check` (layout, contrast, timing) |
| `… --sheet-only` | Remakes the contact sheet of an existing render |

The built HyperFrames project stays in `~/.rsa/ad-renders/.work/<slug>/` (open it in the HyperFrames desktop app to tweak by hand). Media never goes in the repo.

## What the real build needs (drop-in files)

Everything is timed against the VO's **words**, not seconds, so swapping these in re-times the whole edit without touching the cuts or cards.

| File | Where it goes in the ad JSON | Notes |
| --- | --- | --- |
| Cloned-voice VO (`.wav`) | `voice.audio` | One file per hook variant: put it in `hooks.B.voice.audio` etc. when hooks differ |
| Whisper word timings (`.json`) | `voice.words` | See below. Replaces the 2.9 words/sec estimate |
| Lip-synced Mike clips | `clips.<name>.path` | Set `"sync": true` when a clip is lip-synced to the full VO from 0s: each shot then reads the matching moment automatically (no `in` needed) |
| Music bed (cleared track only) | `music.path`, `music.volume` (default 0.12) | Silent while `path` is null |
| Student clip (optional) | an `insert` overlay with `"pushVo": true` | Pauses the VO for its length and plays its own sound |

Word timings, from the VO wav (whisper.cpp + the model already on this Mac):

```bash
ffmpeg -i vo.wav -ar 16000 -ac 1 vo16.wav
whisper-cli -m ~/school-of-yalla-course-content/models/ggml-large-v3-turbo-q5_0.bin -f vo16.wav -l en -ml 1 -sow -oj -of words
# → words.json; set "voice": { "audio": "…/vo.wav", "words": "…/words.json" }
```

Also accepted: `npx hyperframes transcribe vo.wav --model small.en --json` output, and OpenAI/faster-whisper JSON with word timestamps. After swapping, run `bun run plan` and read the warnings (labels shorter than 0.8s, shots over 4.5s).

## The ad file (`ads/ad1.json`)

- **slug**: output name. **standIn**: a small "not for launch" tag in the corner (set to `null` for the real ad).
- **hook / hooks**: which variant to render, and per variant the spoken line, the red pill and the big title (on screen from frame 0 until the hook line ends, at least 3s). Set `title: null` to build the hook from `title` overlays instead (Ad 1 does this).
- **sfx**: soft whoosh/pop/tick/swipe/thud effects on titles, cards and the end card, made locally by `scripts/sfx.py` (no samples). `false` = off, a number = level (Ad 1: 1.6 against a −15 LUFS VO).
- **body**: the VO script after the hook, one line per sentence. Numbers as words (TTS input).
- **voice**: `audio`, `words` (above). With neither, timings are estimated at `wps` (2.9 words/sec, Mike's pace; "nine-to-five" counts as 3) and `guide: true` makes a robot guide VO (macOS `say`) placed on those timings, so a stand-in can be judged with sound. The guide is a timing aid only.
- **clips**: named footage. `blurBand: [y0, y1, x0, x1]` (stand-in only) blurs a box of the 1080x1920 frame to hide captions burned into old ads.
- **shots**: the cuts. Each runs from its `at` to the next shot's `at`; the last runs under the end card. `in` = seconds into the clip (not needed for `sync` clips); `zoom` = punch-in (1.12–1.18 reads as a second camera); `zoomTo` = slow push-in/pull-out to this zoom across the shot (a camera move on one take, no cut); `focusY` = punch-in centre (% from top, default 34 = Mike's face); `x` = horizontal nudge in px. With one continuous avatar take, put the shot changes under full-screen cards so the zoom change is never seen.
- **captions**: one line at a time, words land as spoken. `maxWords` (3), `maxChars` (16), `emphasis` (words shown in red), `replace` (spoken → shown, e.g. `"fifteen hundred dollars"` → `"$1,500"`).
- **overlays** (`from`/`to` are anchors, or use `duration`):
  - `label`: white pill, red text (Mike's numbered reasons). `"style": "red"` = red pill, bigger, with an optional `sub` pill. `"pos": "low"` = lower-third name tag just above the captions (Ad 5's JAMES · EX COLD CALLER).
  - `proof`: white card: `name`, `sub`, `figure` (`"$1,500 → $9,000/mo"`; the part after → lands at `revealTo`). Just the student and the figure, no disclaimer line. Must be up ≥ 2.5s or the render stops.
  - `card`: small white card with an optional red `stamp` (the "Leave request · DECLINED" gag). `"pos": "low"` puts it under the captions.
  - `cta`: red CLICK BELOW box with a down arrow, plus an optional `sub` pill.
  - `insert`: a full-frame (or `"layout": "pip"`) video or image: `src`, `in`, `audio`, `volume`, `pushVo`, `words` (whisper JSON of the insert's own speech, so a student's line gets captions; Ad 5).
  - `title`: kinetic title in the top band, in the winners' style: `kicker` (small serif italic), `main` (big heavy sans, lands at `mainAt`), `tail` (serif italic, at `tailAt`), `color` (white/red/green), `strikeAt` (red strike-through). `lines` (+ `linesAt`) instead of `main` stacks several big lines (Ad 5's skills list, Ad 2/3 hooks).
  - `photo`: a real screenshot (Zoom call, YouTube thumbnail) as a tilted white-bordered card in the top band: `src`, `w`, `tilt`. `top` (px; also on `title` and `label`) moves it down, so a title and a photo can share frame 1 (Ad 3 v3). A photo `from: 0` is already on screen in the thumbnail frame.
  - `screen`: full-screen card that hides the face. `theme` light/dark, `top` (px), `items`, each landing at its own `at`: `serif`, `big` (with `strikeAt`), `label`, `brand`, `pill` (red/white/black), `photo` (the student's real face inside his card: `src`, `w`, `h`, `tilt`; cropped to fill), `window` (mock app window: `title`, `rows` [{k, v, at, avatars}], `stamp`, `stampAt`). No captions while a card is up.
  - `cta` subs of 34 characters or fewer stay on one line ("Trained + placed · next 45 days"); longer ones wrap.
  - `label` and `cta` also take `tilt` (degrees) and `subAt` (when the sub pill lands). In on-screen text, `*word*` is green and `~word~` is red.
- **endCard**: `headline` (last line red), `sub`, `button` (Learn More cue). No small print. Starts `tail` seconds after the VO ends.

**No disclaimers (Javi, 2 Nov):** no "Results aren't typical" or AI-voice small print anywhere, spoken or on screen. The template has no field for them.
- **formats**: add `"4x5"` for the feed crop.

**Anchors** (any `at` / `from` / `to`): seconds, or a phrase from the VO. `"First,"` = start of that phrase; `"the next one$"` = its end; `"you're coachable#2"` = second time it's said; `"Second,-0.1"` = 0.1s before; `"end+0.4"` = 0.4s after the VO ends; `"fifteen hundred|$1,500"` = alternatives (whisper writes numbers as digits, so give both for anything with a number in it). Matching ignores case, spaces and punctuation.

## Layout (1080x1920)

- Nothing in the top 168 px (Reels status bar). Hook, labels, proof card and CTA sit in the top band (from 214 px), above Mike's head in the 5-reasons framing. Captions sit on his chest (~1034–1130 px), like his winning ads. Everything stays above 1330 px (Reels caption/handle area) and clear of the right-hand button rail.
- 4:5 is the 9:16 render cropped to rows 150–1500, which holds the whole safe band, so it needs no separate layout.
- Style matched to Mike's winners (see [../edit-style.md](../edit-style.md)): Montserrat + Playfair Display Italic (both OFL, `fonts-licences/`), lower-case 1–3 word captions on the chest, red `#e3262b` for pain, green for money, white pills with red text, red CLICK BELOW box, "Remote **Sales** Academy" wordmark on the end card.
- `L` in `scripts/html.ts` is tuned to the Kling take (head ≈ 550–1180 px): captions at 1222 px. The 5 reasons stand-in framing wanted them at ~1034 px.

## Stand-in (Ad 1) notes

`ads/ad1.json` is wired to the old *5 reasons* ad (`~/.rsa/ad-media/winners/5-reasons.mp4`): same set and shirt as Ad 1, but the mouth doesn't match the words, and its burned-in captions are blurred out (a soft smudge under our captions, visible on punch-ins). Shots are picked from the moments with no old labels or B-roll on screen; with the real lip-synced clips set `"sync": true` and drop the `in` values. The voice is the macOS guide VO.

## Files

- `scripts/render.ts`: the command. `scripts/html.ts`: the template (layout, styles, motion). `scripts/timing.ts`: word timings, anchors, caption lines. `scripts/sheet.py`: contact sheet. `scripts/vendor.ts`: copies GSAP in on `bun install`.
- `template/`: fonts and HyperFrames project settings copied into each build.
