# Edit style: what Mike's winning ads do on screen

Studied at 2 fps (3 Nov 2026): brown top 1, home vid, sultana, quit 9-5, 5 reasons, plus Mike's two story edits (9-5 story, commute story). Grids are in `~/.rsa/ad-renders/.study/`. Performance data is in [winners-breakdown.md](winners-breakdown.md).

## What the top performers share

Brown top 1, sultana, home vid and quit 9-5 all do these. The weak 5 reasons ad does fewer of them.

1. **Something changes every 1.5–3s.** That's a camera cut, a punch-in, a title or a card. Nothing holds still for 4s.
2. **Short captions on the chest.** One to three words, written as spoken (lower case), white bold sans, soft shadow, centred just under the chin.
3. **One big keyword title every 3–6s, in the top third above the head.** A heavy sans word with a small serif or italic word tucked against it ("follow up / *with leads*", "I was / MISERABLE / *stuck in a 9to5*", "work / *more* / *Hours*").
4. **At least one full-screen type card.** The face leaves the screen for 1.5–6s and type fills it.
5. **Real proof as a card in the top band:** a Zoom call screenshot (sultana, from frame 1) or a YouTube testimonial thumbnail (brown top 1 at ~32s, home vid's "$9,000 in Remote Sales" at ~48s).
6. **A red CLICK BELOW box for the last ~5s.**
7. **A continuous low music bed** (home vid is the only quiet one).

## The spec, element by element

| Element | What the winners do | Where |
|---|---|---|
| **Captions** | 1–3 words at a time, lower case as spoken, white heavy sans (Helvetica/SF-style bold), ~50–60 px on 1080 wide, soft drop shadow and no thick outline. Centred on the chest just under the chin. Emphasis isn't put in the captions; it goes into the big titles. (5 reasons, the weak one, uses UPPER CASE with a heavy outline.) | All. Home vid uses italic lower case |
| **Kinetic titles** | Big heavy sans keyword (white, or red for pain) with a small serif italic word alongside. Blur/scale-in, motion blur on numbers. Top third, above the head. One every 3–6s | Brown top 1 ("SELL", "OVER THE *phone*", "follow up / handle objections", purple "Qualified Prospects"), Mike story ("I was MISERABLE", "LAPTOP OPEN / *No Commute*") |
| **Colour** | Neutral white and black, red `#c8102e`–`#e3262b` for pain and key words, **green for money and wins** ("$8000 per month", "HIGH TICKET" in Mike's story edits). Yellow in home vid, purple once in brown top 1 | All |
| **Full-screen cards** | White/grey radial gradient, black heavy type, red accents, serif italic words ("BUILD A *second income*…", red "$8000 *a month*", "work *more Hours*"). Also dark cards: a mock app window ("Remote Sales Myth", quit 9-5) and the landing page headline with red pills popping in word by word (brown top 1, 41–50s). Each card runs 1.5–6s, with hard cuts in and out | Sultana, quit 9-5, brown top 1, Mike 9-5 story ("I was working HARD") |
| **Pill labels** | White rounded pill, red caps, slight tilt (±2–4°), top band, held for the length of the reason | 5 reasons |
| **Proof cards** | A real screenshot with a white border (Zoom call, YouTube thumbnail) in the top band, up 3–10s | Sultana (frame 1), brown top 1, home vid |
| **Camera** | Two angles (front, plus a side 3/4 with a lamp) and punch-ins of about 1.15×. One change every 2–4s (1.6–2.8 cuts per 10s) | Brown top 1, sultana, 5 reasons, quit 9-5 |
| **Transitions** | Hard cuts only. Text animates in (blur, scale, motion-blur slide); video doesn't wipe or dissolve | All |
| **B-roll** | Stock clips with red caps titles over them (a man on a phone, an alarm clock, a train). Javi: "didn't match at all", so **not used** | 5 reasons, sultana, Mike story |
| **CTA box** | Red rounded box, white caps "CLICK BELOW", sometimes with an arrow. Either in the top band (brown top 1) or as a small button under the captions (5 reasons, sultana). Last ~5s | All |
| **End card** | **None.** Every winner ends on Mike with CLICK BELOW up | All |
| **Music** | A continuous low bed under the VO | Brown top 1, sultana, 5 reasons, quit 9-5 |
| **Sound effects** | Whooshes and pops on titles and cards (soft, under the VO) | Brown top 1, sultana (by ear; not measured) |

## How Ad 1 uses it (and where it has to differ)

Ad 1's talking head is one continuous AI take (Kling). Two rules follow from that: **no cuts inside the take** (Javi: hands jumping between positions "looks so off") and **less time on the face**. So the edit swaps the winners' camera cuts for:

- **Slow push-ins and pull-outs** (1.00→1.06, 1.12→1.07 …). The zoom level only changes while a full-screen card covers the face, plus **one** punch-in on a sentence break ("So if you're coachable"). The take itself is never cut, so the hands never jump.
- **Four full-screen cards, covering ~29% of the VO:** Zane's $1,500 → $9,000 (5.2s), the leave-request window with DECLINED (2.6s), 5 · PLACEMENT · NOT A COURSE (2.6s), and the landing page headline with GET TRAINED / GET PLACED pills (2.1s, the brown top 1 move).
- **The rest of the time:** a top-band title or pill that changes every 1.5–3.5s, and 1–3 word captions on the chest.
- **Real proof:** Zane's own YouTube thumbnail ("$9,000 in Remote Sales", from Mike's channel) as a top-band card while his name is spoken.
- **CLICK BELOW** red box for the last ~5s, with "Get trained and placed in the next **45 days**" under it. The brief asked for a 4.5s end card with Learn More, so Ad 1 has one even though the winners don't.
- **Fonts:** Montserrat (heavy sans) + Playfair Display Italic (the serif in Mike's story edits). Both OFL; licences are in `templates/fonts-licences/`.
- **Upscale:** 720p → 1080×1920 with lanczos, a light unsharp and fine temporal grain, so it reads as camera footage, not AI-smooth.
- **Sound:** VO normalised to −14 LUFS. Soft locally made whoosh/pop/tick/thud effects on titles and cards. **No music** (no cleared track in the repo).

## Jeremy Haynes audit: Ad 1 render (`ad1-final.mp4`, 3 Nov)

Sources: [DR-SOP] `3. KNOWLEDGE BASE /sops/direct-response-ad-creation-framework-sop.md`, [HOOK] `~/Downloads/ad_sop/1_Creating_the_Ad/02_hook_creation_framework.md`, plus the script audit in [mike-5-ads.md §3](mike-5-ads.md).

| Check | Result | Why (JH) | In the render |
|---|---|---|---|
| Hook names who it's for in the first 3s | PASS | Hook must "identify the audience" [HOOK] | Frame 0 (the thumbnail) already reads "*if you're in a* **9-5 SALES JOB**"; spoken by 1.4s |
| Hook promises value | PASS | "Promises value: I need to keep watching" [HOOK] | "*here's* **5 REASONS** *to go remote*" at 1.9s |
| Pattern interrupt ~5s in | PASS | "Insert abrupt visuals 5s in" [DR-SOP Part 8] | Zane full-screen card at 5.5s |
| Proof early and real | PASS | "1–2 punchy micro case studies"; "keep them real" [DR-SOP Part 1 §4, Part 5 §6] | Zane's real YouTube thumbnail at 3.6s, then **$1,500 → $9,000** (5.5–10.7s, held 5.2s) |
| Reasons as text overlays / visuals | PASS | "Insert text overlays for your main points or an important stat"; visuals for ~30–50% [DR-SOP Part 5 §5.1] | Numbered pills 1–4, DECLINED leave card, cards cover ~29% of the VO, a title or pill up the whole time |
| Mechanism (why placement beats a course) | PASS | Say why your approach beats the generic one [DR-SOP Part 2 §9] | **PLACEMENT / NOT A COURSE** card, "ANOTHER COURSE" struck through, "**I'LL PLACE YOU** *with companies I already work with*", "Role doesn't work out? → next one" |
| Back to the face for the CTA | PASS | Talking head + overlay: "return to head for CTA" [DR-SOP p.48] | Face back from 40.7s for "45 days", with CLICK BELOW up |
| Direct CTA with a "so you can" | PASS | One action; "Click below so you can…" [DR-SOP Part 1 §4] | Red CLICK BELOW box (37.6s on) + "Get trained and placed in the next **45 days**"; end card button "Learn More" |
| CTA says what happens next | FIX (script) | Say exactly what happens next [DR-SOP Part 1 §4] | The approved VO doesn't say "my team calls you within 12 hours". The Meta primary text does. Not added on screen (Javi cut that line from the edit) |
| Sound-off readable | PASS | Text overlays carry the message | Every spoken word is captioned or on a card; captions match the whisper words, with figures as $1,500 / $9,000 / 45 |
| Native, not over-polished | PASS | "Overly polished can feel less authentic" [DR-SOP Part 5] | Grain + sharpen on the avatar, real thumbnail, same type system as Mike's live ads |
| Length | PASS | 30–60s sweet spot [DR-SOP Part 5] | 47.8s (VO 42.5s + 4.5s end card) |
| Compliance | PASS (edit) / FIX (script) | Carefully worded claims; avoid "guaranteed" [DR-SOP Part 4 §7] | No disclaimers, no "guarantee"/"100%" (Javi's rules). Open, script-level: Mike must confirm "45 days" and Zane's $1,500 → $9,000 |
| Hook angle strength | FIX (script) | Topic/listicle hooks are weak; the original 5 reasons had a 1.02% CTR [winners-breakdown] | The call-out fixes most of it, but it's still a listicle. Hooks B/C exist in the script; each needs its own Kling take |
