# AI Mike ads: how to make them look real (research, 2026-11-02)

## Answer first

1. **Best route: lip-sync on real footage of Mike.** Only his mouth changes. His real gestures, eyes, skin, light and room stay real, so it beats any avatar made from a still. This needs ~5 min of raw, caption-free footage of Mike talking.
2. **Models (fal):** `fal-ai/heygen/v3/lipsync/speed` ($0.05/s) or `fal-ai/sync-lipsync/v2/pro` ($5/min) for the bulk. Use `fal-ai/sync-lipsync/v3` ($8/min, best fix-layer model in tests) for the hook and any close-ups.
3. **Voice:** isolate Mike's voice from the old ads (`fal-ai/elevenlabs/audio-isolation`), clone it (`fal-ai/minimax/voice-clone`), then speak each line with `fal-ai/minimax/speech-2.8-hd`. If it sounds robotic, the best upgrade is speech-to-speech: someone records the line and it gets converted to Mike's voice. Best for that is ElevenLabs direct ($6/mo); `resemble-ai/chatterboxhd/speech-to-speech` on fal is the cheap test.
4. **Cost per 60s ad:** route A ≈ **$3** (HeyGen speed), $5 (sync-2-pro) or $8 (sync-3), plus ~$0.10 for voice. Route B from a still ≈ $6.30 (OmniHuman v2) or $3.36 (Kling Avatar v2 standard).
5. **Budget trick:** the 18 ads are 6 bodies plus 12 short hook swaps, about 7.2 min of video in total. Route A then costs ~$22–36 for all 18 ($30–50 with retries). **Today, before Mike sends footage:** run a pilot of route B (OmniHuman v2 on a cleaned still) for Script 1 only, ~$7.

---

## 1. Which route looks most real

| Route | How real for 45–70s | Where it breaks |
|---|---|---|
| **A. Lip-sync on real footage** (sync-3, sync-2-pro, HeyGen lipsync, VEED) | **Most real.** Everything except the mouth is a real phone video. | Mouth can blur or get soft vs a sharp 4K face. Teeth can flicker. Gestures were made for different words, so emphasis may not line up. It needs a clean talking take as long as each line. Burned-in captions on the old ads make those clips unusable. |
| **B. Avatar from one still** (OmniHuman v2/1.5, Kling Avatar v2, Fabric, MiniMax H3) | Good on a phone at a glance. Not "indistinguishable." | The body is stiff or floaty. Hands morph (Mike gestures a lot). Quality decays over long takes (OmniHuman 1.5 degraded by ~10–11s in one test). It drifts from the real room and light. Eyes stare and blinks look wrong. |
| **C1. HeyGen Avatar V digital twin** (HeyGen direct) | Strongest synthetic option for a real person. A reviewer saw no identity drift up to 4 min. | It needs a 15s clean clip of Mike plus HeyGen's consent step. Motion copies the seed clip, so it can come out "too static" or over-animated. It's tuned for clarity, not emotion. The fal endpoint (`fal-ai/heygen/avatar5/digital-twin`) takes catalog avatar names, so it probably can't use *our* twin (unverified). |
| **C2. Veo 3.1 / Kling 3 / Seedance with image + native audio** | Photoreal, but only in short shots (4–15s). | You can't feed it Mike's exact cloned audio. Sync drifts after ~8s (Kling 3). The mouth looks unnatural (Veo). Identity varies per shot. Use it only for B-roll, not the talking. |
| **C3. Arcads / Captions Mirage** | Made for stock AI actors. | Cloning a real person is a custom Pro tier on Arcads. Starter is $110/mo. Wrong tool for a real founder. |

**Verdict:** A beats C1, which beats B, for realism. The UGC testers agree on one point: no model generated from scratch is ready for a long, cold-traffic talking head yet. The articles call it "Good, not human." Fixing real footage is the one method that stays real across a full 60s.

## 2. Best models per route (Nov 2026)

**Route A: lip-sync / fix layer (video + new audio)**
- `fal-ai/sync-lipsync/v3` (sync-3, launched Apr 2026) costs $8/min. Tests called it "the best lip sync model available, full stop." It handles close-ups, angles and occlusions, and keeps the original emotion. The vendor says it models the whole shot at once (16B params).
- `fal-ai/sync-lipsync/v2/pro` costs $5/min and `fal-ai/sync-lipsync/v2` $3/min. Tests rate sync-2-pro and VEED as roughly equal and "fine for standard front-facing UGC." Both struggle with still frames and hard angles.
- `fal-ai/heygen/v3/lipsync/precision` costs $0.10/s and `/speed` $0.05/s. Useful options: `enable_dynamic_duration` (stretches the video to fit the new audio), `start_time`/`end_time` (lip-sync only part of a clip) and `disable_music_track`. No independent test found, so A/B it against sync.
- `veed/lipsync/v2` costs $0.07 per unit (the unit isn't stated, probably per second). `fal-ai/sync-lipsync/react-1` costs $10/min and caps at 15s. It can also change expression (`emotion`, `model_mode: face/head`). Keep it for a single hook line.
- Testers' rule: "Cheap model, regenerate. Expensive model, repair."

**Route B: still + audio → video**
- `bytedance/omnihuman/v2` costs $0.105/s, takes 4–300s of audio and an optional prompt for movement and camera. It launched Oct 15, 2026 with single takes up to 5 min. Output may be 720p (one source; unverified). It's new, so there are no independent long-take tests yet.
- `fal-ai/bytedance/omnihuman/v1.5` costs $0.16/s, is 1080p and capped at 30s. It decays by ~10–11s in one test.
- `fal-ai/kling-video/ai-avatar/v2/pro` costs $0.115/s and `/standard` $0.056/s. `minimax/h3-max/lip-sync/image-to-video` costs $0.05/s. `veed/fabric-1.0` costs $0.08/s. `fal-ai/heygen/avatar4/image-to-video` costs $0.10/s. Treat these as budget A/B options.

**Route C (outside fal):** HeyGen Avatar V runs on the Creator plan, $29/mo, ~10 min of premium video by the reviewer's estimate. That's roughly all 18 ads. The API is a separate pay-as-you-go wallet, quoted at $4–7.20/min (sources conflict).

## 3. Voice

- **Clean first.** Both old ads have a music bed. Run `fal-ai/elevenlabs/audio-isolation` ($0.10/min) on `a95.wav` (77s) before cloning. Cloning from audio with music bakes the music into the voice. HeyGen's own guide adds that a standalone voice recording clones noticeably better than ad audio. Ask Mike for 2–3 min of clean speech.
- **Clone + TTS on fal:**
  - `fal-ai/minimax/voice-clone` costs $1.50 once and gives a `custom_voice_id`. Then use `fal-ai/minimax/speech-2.8-hd` at $0.10 per 1k chars, about $0.12 per script. It supports pauses `<#0.3#>`, tags like `(sighs)` `(clears throat)`, plus `speed`, `pitch` and `emotion`. The fal docs say to use the cloned voice with TTS soon (within ~7 days) to keep it.
  - Also test `heygen/heygen-voice` at $0.03 per 1k chars. It takes `reference_audio_url` (clones per call from up to 3 min) and `expressiveness_boost`.
  - ElevenLabs v4 on fal (`elevenlabs/tts/eleven-v4`) has the best tag control, but it appears to offer **preset voices only, no clone**.
- **Which sounds least robotic:** there's no independent blind test. Leaderboards put Eleven v3 slightly above MiniMax 2.8 HD, and Fish S2 claims wins in its own blind test. In practice, use ElevenLabs if MiniMax sounds off.
- **Speech-to-speech (usually beats TTS on rhythm):** Javi or a setter records each line with Mike's energy, then it gets converted to Mike's voice.
  - On fal: `resemble-ai/chatterboxhd/speech-to-speech` at $0.02/min, with `target_voice_audio_url` set to the isolated Mike audio and `high_quality_audio: true`. `fal-ai/elevenlabs/voice-changer` ($0.30/min) seems limited to preset voices.
  - Best quality: **ElevenLabs direct**. Starter is $6/mo and includes Instant Voice Clone from ~1 min of audio plus Voice Changer. Creator ($22) adds Professional Voice Clone, which needs 30+ min of audio and Mike's voice-captcha verification.
- **Tricks:**
  - Generate per sentence, 3 takes each, and pick the best.
  - Speed 1.0–1.08, since Mike talks fast.
  - Write it like speech: contractions, "Listen." as its own beat, short pauses before the turn.
  - Keep real breaths, or add a soft breath before long lines.
  - One filler ("look,", "honestly") per ad at most.
  - Never ship dry studio TTS: add room tone (see §4).

## 4. Production tricks that sell realism

- **Segment length:** one sentence per generation, ~3–8s. Route B: never run one long take even if the model allows 300s. Make 8–12 shots per ad. Each cut resets drift.
- **Jump cuts and punch-ins:** cut every 2–5s. Alternate a wide frame with a 1.2–1.4x punch-in (the 4K source gives room). Cuts are normal in talking-head UGC and hide the weakest frames.
- **Real B-roll over 30–40% of the runtime:** Zane's testimonial (the script already calls for it), screen recordings, and Mike's real lifestyle shots from the old ads. Crop or blur the burned-in captions. Put B-roll over any line where the mouth looks soft.
- **Phone look:**
  - Export 1080x1920 at 30fps, H.264 ~8–12 Mbps. Don't over-sharpen.
  - Add light grain (`fal-ai/post-processing/grain` or ffmpeg `noise`).
  - Route B only: tiny handheld drift (1–2px). Mike's real footage is on a tripod, so keep A static.
  - Match the colour of every segment to the real footage.
- **Audio:**
  - Lay the voice over 30s of real room tone from Mike's room.
  - Add a small room reverb, high-pass ~80Hz, master to -14 LUFS.
  - Music bed low (-22 to -26 dB), as in the old ads.
- **Captions:** use the same style as Mike's current ads (1–3 words, bold white, centered on the chest). It's on-brand and pulls the eye off the mouth.
- **Tells to check frame by frame:** teeth flicker, a blurry or rubbery mouth vs a sharp face, no blinks or stare, hands melting, gestures that don't match emphasis, too-even pacing, a mouth still moving after the audio ends.
- **Source stills (route B):**
  - Use the 4K frames (e.g. `still-26.jpg`), not the 270px `s26s.jpg`.
  - Pick frames with the mouth gently closed or slightly open (teeth visible helps), a neutral face, eyes on the lens, and hands low or out of frame.
  - Remove the chest caption with `fal-ai/image-editing/text-removal`.
  - Make 2–3 framings: desk-wide and head-and-shoulders.
- **Source footage (route A):** raw, caption-free, same setup as the 9-5 ad, 4K vertical, 3–5 min. Mike talks naturally: varied energy, normal gestures, some pauses with his mouth closed, looking at the lens. A few takes at a tighter framing.

## 5. Meta policy (official Meta help pages, read 2026-11-02)

- **Normal commercial ads (Mike's):** no mandatory AI disclosure. The mandatory "AI info" disclosure covers ads about social issues, elections or politics, including "a real person saying something they did not say."
- **Automatic labels:** Meta adds an **"AI info"** label when it detects third-party generative AI, using industry metadata like C2PA. It shows under the three-dot menu → "About this ad," not on the ad itself. You'll see a notice before publishing. You can't remove a label Meta detected. Many fal models stamp C2PA (Creatify's page says it's always applied). Plan for the label; don't try to strip it.
- **Self-disclosure option** (label next to "Sponsored"): offered in the EU region, California, New York, India and Taiwan, where local laws need it. Third-party blogs mention a New York synthetic-performer law (June 2026), but I couldn't confirm it from a primary source. It seems aimed at fictional humans, not a consented real person.
- **What gets ads rejected isn't the AI. It's the claims:**
  - Income lines ("nine thousand dollars a month", "six thousand seven hundred") and "first calls by next week" can trip Meta's income and unrealistic-outcome review.
  - Meta's personal-attributes policy (e.g. implying someone's finances or job: "your commission is capped") is a risk.
  - Ads offering jobs may fall under Meta's **Employment special ad category**, which narrows targeting.
  - Synthetic people posed as real customers get rejected. That's why Zane and Jason must stay real testimonials and real clips.
- Keep Mike's written consent on file. HeyGen also requires its own consent video for a digital twin.

## 6. Recipe for Script 1 ("Not a Course")

Script 1 is ~200 words, ~1,150 characters and ~65s spoken. Load fal credit first ($20 covers the pilot plus retries).

**Pilot today (route B, no new footage):**
1. **Isolate voice:** `fal-ai/elevenlabs/audio-isolation` with `audio_url` = `a95.wav`. Cost ~$0.13, time ~30s.
2. **Clone:** `fal-ai/minimax/voice-clone` with `audio_url` = the isolated file, `noise_reduction: true`, `need_volume_normalization: true`. Returns `custom_voice_id`. Cost $1.50, done once.
3. **Lines:** split Script 1 into ~10 sentences. For each, call `fal-ai/minimax/speech-2.8-hd` with `voice_setting: {voice_id: <custom>, speed: 1.04}`. Add `<#0.4#>` after "Listen." and before "I know, because I've been there." Make 2–3 takes each and pick the best. Cost ~$0.35, time ~2 min.
   - Parallel A/B: `heygen/heygen-voice` with `reference_audio_url` = the isolated file (~$0.04).
4. **Stills:** pick 2 four-K frames (desk-wide, punch-in) with mouth relaxed and hands low. Run `fal-ai/image-editing/text-removal` on each (cents).
5. **Video:** for each sentence, call `bytedance/omnihuman/v2` with `image_url` (alternate the 2 stills), `audio_url` = that line and `prompt` = "phone on a tripod, static shot, natural small head movements, relaxed shoulders, hands mostly still, steady eye contact with the camera, same room and lighting". Cost ~65s × $0.105 ≈ **$6.80**, time ~5–15 min in parallel.
   - Cheaper A/B on 2 lines: `fal-ai/kling-video/ai-avatar/v2/standard` at $0.056/s.
6. **Edit (ffmpeg / CapCut):**
   - Jump cuts, punch-ins, a 3s clip of Zane's testimonial over the Zane line, and real B-roll over 30%.
   - Room tone, low music, chest captions, grain, 1080x1920 export.
   - On-screen hook text: "Paid for the course. Still no role."
7. **Judge at full screen on a phone with sound.** If the mouth or hands look fake, go to route A.

**Total pilot ≈ $9 and about 1 hour of work.**

**Production (route A, once Mike's footage arrives), per ad:**
1. Voice: same as steps 1–3. Upgrade to ElevenLabs IVC or Voice Changer if TTS sounds flat.
2. Cut Mike's raw footage into one clip per line, each ≥ that line's length. Match energy: calm clips for calm lines.
3. Lip-sync each clip:
   - Bulk: `fal-ai/heygen/v3/lipsync/speed` (`video_url`, `audio_url`, `enable_dynamic_duration: true`) or `fal-ai/sync-lipsync/v2/pro` (`sync_mode: "cut_off"`).
   - Hook line and close-ups: `fal-ai/sync-lipsync/v3`.
   - Cost: **$3–5 per 60s ad**, ~$8 if it's all sync-3.
4. Same edit as step 6, minus the fake handheld.
5. **Fallback if route A still looks off:** HeyGen Avatar V digital twin on the Creator plan ($29/mo) from a 15s clip of Mike plus his consent video.

**All 18 ads:** 6 bodies (60s) plus 12 hook clips (~6s each) ≈ 432s.
- Route A: ≈ $22 (HeyGen speed), $36 (sync-2-pro) or $58 (sync-3).
- Route B: ≈ $45 (OmniHuman v2).
- Add ~30–40% for retries.

**What we need from Mike:**
- 3–5 min raw, caption-free 4K vertical footage talking to camera, same desk setup. Unedited, no music, varied energy, some closed-mouth pauses, plus 1 min at a tighter framing.
- 2–3 min clean voice recording, no music, same mic, reading anything with expression.
- Optional: 30s of room silence (room tone), and a 15s clip plus consent video if we go the HeyGen route.
- Written consent for AI use of his face and voice in ads.

---

## Sources (opened)

- Meta Business Help: "About AI info on ads created or edited with generative AI tools", https://www.facebook.com/business/help/1010479435004531 (read 2026-11-02 via Meta Ads help tool)
- Meta Business Help: "About media created or edited with AI" (SIEP ads), https://www.facebook.com/business/help/1486382031937045 (read 2026-11-02)
- ugcvids.ai: "Talking-Head UGC Ads in 2026", https://ugcvids.ai/blog/talking-head-ugc-ads-2026 (2026-07-04)
- MaxFusion: "I Tested Every Leading AI Video Model on Lip Sync for AI UGC Ads (2026)", https://maxfusion.ai/blog/ai-video-models-lip-sync-2026 (Jul 2026, page dates conflict)
- Godmode: "AI UGC Tools Ranked for Real Meta Ads (2026)", https://www.trygodmode.com/blog/ai-ugc-tools-ranked-2026 (2026-06-25)
- sync.so docs, sync-3: https://sync.so/docs/models/sync-3 (undated; sync-3 launched 2026-04-07 per Product Hunt search result)
- ThePlanetTools: "HeyGen Avatar V tested", https://theplanettools.ai/blog/heygen-avatar-v-tested-hands-on-review-2026 (Apr 2026, updated 2026-07-30)
- HeyGen Help: "How to get the best results with Avatar V", https://help.heygen.com/en/articles/14602997-how-to-get-the-best-results-with-avatar-v-in-heygen (undated)
- fal model pages: https://fal.ai/models/fal-ai/heygen/avatar5/digital-twin/api and https://fal.ai/models/fal-ai/sync-lipsync/v3 (read 2026-11-02). The avatar5 page says $0.15/s, but the pricing API says $0.10/s.
- fal API catalog, pricing and OpenAPI schemas for every endpoint named above (queried 2026-11-02)

**From search summaries only (not opened, lower confidence):** OmniHuman 2.0 launch on 2026-10-15 (Morphic, Webrazzi, LLMReference); ElevenLabs plan prices (magichour.ai and others, 2026); Fish S2 vs Eleven v3 blind test and Artificial Analysis rankings (fish.audio, fast.io, 2026); HeyGen API Avatar V price $4–7.20/min (creatify.ai, diyai.io); Arcads pricing (fluxnote.io, diyai.io, 2026); New York synthetic-performer rule (third-party blogs, unconfirmed).
