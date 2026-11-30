# AI Mike: model test plan (28 Nov 2026)

Research only. No fal spend, no Meta changes. Builds on `research-models-2026-11.md` and the rules in `PLAN.md`.

## Answer first

- **5 candidates:** 4 video, 1 voice. Each tests one different way to improve on today's ads (Kling ai-avatar v2 standard + MiniMax 2.8 HD).
- **Stage 1 (lab) costs about $6.00 on fal** for four 15s video clips. The Kling control is free: it's cut from the Sam take we already have. The voice test costs $0 on fal, plus $6 for an ElevenLabs Starter month (or about $0.06 for the Qwen fallback on fal).
- **First test: HeyGen Avatar 6 Turbo, $0.75.** It's the only new model, the cheapest, and native 1080p. If it loses the blind test on calmness, we stop there.
- **Stage 2 (market):** a Meta A/B test, winner vs Kling, same ad, same copy. About £400 per arm over 10–14 days. The deciding metric is cost per $500+ lead and per booked call. CPL is second.
- **Mike's written OK** is needed before anything runs (HeyGen and ElevenLabs terms require it explicitly). WhatsApp line below.

## 1. Candidates

Prices come from the fal pricing API, read 28 Nov 2026. The API returns only a base unit, so the per-resolution and per-second figures come from each model's fal page (marked *page*).

| # | Model | fal endpoint | Price | What it might improve | Main risk |
|---|---|---|---|---|---|
| C0 | **Control:** Kling AI Avatar v2 Standard | `fal-ai/kling-video/ai-avatar/v2/standard` | $0.0562/s, 720p | Today's look. It sells | n/a |
| C1 | **HeyGen Avatar 6 Turbo** | `heygen/avatar-6/turbo/image-to-video` | $0.05/s 1080p, $0.0875/s 2K (*page*; API: 0.05 "units") | **Native 1080p** with no 720p→1080 upscale, a slightly lower price, and a calm switch (`motion_expressiveness: "less"`) | Built for "script-aware gestures", so it may look hyped. "less" is only ~11% calmer |
| C2 | **Kling AI Avatar v2 Pro** | `fal-ai/kling-video/ai-avatar/v2/pro` | $0.115/s | **The same look Javi already likes, sharper.** Lowest-risk upgrade | 2× the cost. No independent test of the gain |
| C3 | **sync-3 Avatar (image-to-video)** | `fal-ai/sync-lipsync/v3/image-to-video` | $0.1333/s (API: $8/min) | **Mouth sync.** Javi rated sync-3 the best-looking lip-sync on 2 Nov. Its "aggressive" face came from the hyped source clip, and this version animates our calm still instead | No prompt or motion control, so the face may be stiff. Output resolution isn't documented |
| C4 | **HeyGen Avatar 6 (Standard) on a wider still with hands** | `heygen/avatar-6/image-to-video` | $0.10/s 1080p, $0.145/s 2K (*page*; API: 0.05 "units") | **A new framing.** Its gesture timing beats Turbo (Segmind test), so it's the best bet for showing Mike's hands without melted fingers | Goes against Javi's 28 Nov rule ("keep the tight framing, it hides the hands"). **Lab only.** It goes to market only if Javi picks it |
| C5 | **Voice: ElevenLabs Eleven v4 with an Instant Voice Clone of Mike** | ElevenLabs direct (Starter, ~$6/mo). fal's `elevenlabs/tts/eleven-v4` ($0.08/1k chars) only takes preset voices | $6 plan; the test uses plan credits | **More human rhythm.** Vapi blind test: Eleven v3 scored 97 on "humanness" vs MiniMax 2.8 at 91 on the same cloned voice. v4 is newer | Other tests rank MiniMax 2.8 above v3. The evidence conflicts. Check in the app that Instant clones run on v4; if not, test v3 |

**Voice fallback** if Mike won't pay for ElevenLabs: Qwen 3 TTS clone on fal. `fal-ai/qwen-3-tts/clone-voice/1.7b` ($0.0008/min of reference audio) makes a speaker embedding, then `fal-ai/qwen-3-tts/text-to-speech/1.7b` ($0.09/1k chars) reads with it. About $0.06 for 3 takes. Weaker evidence. It's only worth it because it's almost free.

**Looked at and left out:**
- **OmniHuman v2:** banned by Javi.
- **LTX-2.5 audio-to-video Pro:** takes 10s of audio at most, so an ad needs stitching, which breaks the one-continuous-take rule.
- **FlashTalk:** fixed 768×448 output.
- **Creatify Aurora, VEED Fabric and InfiniTalk:** 720p at most, and they cost more than Kling.
- **Wan 2.2 speech-to-video:** $0.20/s.
- **MiniMax H3 Max lip-sync:** native 1080p, but $0.16/s at 1080P (×1.2 over 15s) with no motion control. It's the next one to try if a sixth slot opens.
- **HeyGen Voice:** Javi already found it "too expressive".
- **Chatterbox speech-to-speech:** Javi said it "sounds nothing like Mike".

## 2. Stage 1: the lab test

**Same inputs for every video model:**
- **Still:** `~/.rsa/ad-renders/r3-sam-kling/mike-still.jpg` (1080×1920, the one the live Sam ad used).
- **Audio:** the first 13.2s of the Sam voice track (`~/.rsa/ad-renders/r3-sam-kling/voice.wav`): the hook through "…and then I placed him." That's a whole-sentence cut, padded with 1.8s of silence to make 15.0s. The silent tail shows how each model idles in a pause.
  `ffmpeg -i voice.wav -t 13.2 -af apad=pad_dur=1.8 lab-15s.wav`
- **C4 only:** a wider still from the full VSL (`vsl-full-1440p.mp4`). Pick a frame in a calm take (427.8–464.3 or 478–515) where the hands are low or resting, not mid-gesture. Crop it 9:16 at full height, about `crop=810:1440:915:0`, so you see Mike from the desk up. Both hands only fit fully at 4:5 (`crop=1152:1440:744:0`). Use 9:16 unless Javi asks for 4:5.
- **Prompt** wherever the model takes one: the live Kling prompt from `kling-input.json`: *"A man sits at a desk with a podcast microphone, speaking calmly and naturally to the camera. Small natural head movements and blinks, relaxed shoulders, occasional light hand gestures low in frame. Static camera, no zoom."*

**Calls:**

| # | Inputs | 15s cost |
|---|---|---|
| C0 | No call. Cut 0–15s from `r3-sam-kling/r3-sam-1080-grain.mp4` | $0 |
| C1 | `image_url`, `audio_url`, `resolution: "1080p"`, `motion_expressiveness: "less"`, `motion_prompt`: the prompt above | **$0.75** |
| C2 | `image_url`, `audio_url`, `prompt`: the prompt above | **$1.73** |
| C3 | `image_url`, `audio_url` (no other settings) | **$2.00** |
| C4 | wide still, `audio_url`, `resolution: "1080p"`, `motion_expressiveness: "less"`, `motion_prompt`: prompt + "hands relaxed near the desk, small slow gestures" | **$1.50** |
| | **Video total** | **$5.98** (budget $7 with one retry) |

**Voice (C5):**
1. Clone from the isolated Mike sample.
2. Generate the same 13.2s of Sam text through `voice_build.py`'s rules: per segment, internal pauses ≥0.15s cut to 0.08s, 0.25–0.35s joins, speed matched to 1.15x (≈2.9 words/s). Make 3 takes.
3. Score blind against MiniMax take1, audio only. If the voice wins, its next step is one full Kling render on the new voice, about $2.20.

**Finishing, so only the model differs:**
- Every clip gets the same post: scale to 1080×1920 with lanczos, then unsharp and grain. C1 and C4 are already 1080p, so they get only the grain.
- Every clip is trimmed to exactly 15.0s, with no captions or overlays, and the same loudness.
- Name the files `A.mp4`–`E.mp4` in a random order. Keep the key in `~/.rsa/ad-renders/model-lab/key.txt`, which Javi doesn't open until he's scored.
- Put them in `~/.rsa/ad-renders/model-lab/`.

### Blind scoring sheet (phone)

Watch each clip full screen with sound on, twice, in the order A→E. Then score 1–5 (5 = best).

| Clip | Realism | Calm | Mouth sync | No artifacts | Hands | Ship it? (Y/N) | Note |
|---|---|---|---|---|---|---|---|
| A | | | | | | | |
| B | | | | | | | |
| C | | | | | | | |
| D | | | | | | | |
| E | | | | | | | |

- **Realism:** would a stranger scrolling think it's a real video of Mike?
- **Calm:** 5 = relaxed, like today's ads. 1 = aggressive, hyped or "too expressive".
- **Mouth sync:** watch the lips close on "**p**laced", "**b**ricklayer" and "**m**orning". Check for teeth smearing.
- **No artifacts:** eyes, teeth, the edge of the face, the mic and the watch, and the background slats (do they warp?). 5 = none seen.
- **Hands:** 5 = natural, or kept out of frame cleanly. 1 = melted or extra fingers.

**Decision rule:**
- A candidate goes to Stage 2 only if:
  - its total is **3 or more points above the control**, and
  - its **Calm score is at least the control's**, and
  - no category scores 1 or 2.
- If none qualifies, keep Kling Standard. The control is in the blind set on purpose: if Javi can't pick it out, a switch isn't worth it.

## 3. Stage 2: the market test

- **Creative:** one new ad, built twice from the same HyperFrames config. The only change is `clips.mike.path`. Use the next new script (Kai), so neither version has a history in the account. Render the full take on both models:
  - Kling Standard: about $2.20.
  - The winner: about $1.90 for HeyGen Turbo, $4.40 for Kling Pro, $5.10 for sync-3, $3.80 for HeyGen Standard (at about 38s).
- **Same everything else:** primary text, headline, Learn More, URL and UTM template (so `utm_content` = each ad's own ID). Both arms go through the same edit and export.
- **Setup:** Meta **A/B test** (Experiments), variable = Creative. Two identical ad sets with one ad each, an even split and no audience overlap. Don't put both ads in one ad set: Meta picks a favourite within a day, and the spend ends up uneven.
- **Budget:** **£40/day per arm** (£80/day total) for **10 days minimum, 14 at most.** Stop early only when both arms reach **20 $500+ leads**. That's about £400 per arm at today's ~£20 per $500+ lead.
- **Deciding metric, in this order:**
  1. **Cost per $500+ lead.** This is the budget answer on the Convex `applications` row, joined by `utm_content`. Don't use `qualified`: it's hardcoded in `convex/http.ts:280`.
  2. **Cost per booked call.** GHL calendar events joined to the same applications.
  3. CPL, as a tiebreaker only.
- **Win rule:** the challenger wins if (1) is **≥20% cheaper** and (2) is not worse. Within 20% is a tie, and **ties keep Kling**: it's proven and makes the most of the existing ads.
- **Watch only (never decides):** hook rate (3s views ÷ impressions), ThruPlay %, link CTR, CPM. They explain *why* an arm won.
- **Kill rule:** pause an arm early only if it spends £120 (about 6× a $500+ lead) with zero $500+ leads.

## 4. Consent and terms

| Tool | What its terms say | Mike's written OK? |
|---|---|---|
| HeyGen (C1, C4) | You must have "the legal rights and explicit consent" of anyone whose likeness you use, and the person can ask for removal at any time (HeyGen trust and moderation policy). This applies through fal too | **Required** |
| ElevenLabs (C5) | You confirm you have the rights to clone the voice, and commercial use needs the speaker's permission. A Professional clone can only be your own voice | **Required** |
| sync (C3), Kling (C0/C2), MiniMax voice clone, fal | Standard terms: you warrant you have the rights to your inputs | Covered by the same message. Best to have it on file anyway, since the live ads already use his face and voice |

**WhatsApp to Mike:**
> Hey Mike, quick one. We want to test a few newer AI tools on your ads (HeyGen, ElevenLabs, Sync, alongside Kling and MiniMax we already use), with the same photo and voice clone as now. Their terms need your written OK. Could you reply "Yes, I approve RSA using my face and voice in AI-made ads with these tools"? You can withdraw it any time.

Save his reply (screenshot) in the project before anything runs.

## 5. Cost and run order

| Item | fal cost |
|---|---|
| Stage 1 video (C1–C4) | $5.98 (+$1 retry buffer) |
| Stage 1 voice (C5) | $0 fal (+$6 ElevenLabs card), or ~$0.06 with the Qwen fallback |
| Stage 2 creative | $2.20 Kling + $1.90–5.10 winner |
| Still to make: Kai, Mike, James | ~$2.90 each, ~$8.70 in total |

**If Mike tops up $10:**
1. **C1 HeyGen Turbo ($0.75)**, then **C2 Kling Pro ($1.73)**. Score both blind against the control.
2. Make **Kai and Mike's own ad** (~$5.80) on whichever model wins.
3. About $1.70 is left, so James and the market test wait.

**If Mike tops up $25:**
1. C1 → C2 → C3 → C4 ($5.98), scored blind in one sitting.
2. The voice test runs in parallel off fal.
3. The 3 remaining ads (~$8.70).
4. The Stage 2 pair on Kai (~$4–7).
5. About $4–6 stays as a buffer.

**Why this order:**
- C1 is the cheapest and the only new model.
- C2 is the safest upgrade.
- C3 and C4 are the bigger bets, so they go last.

Run C1 before any new ad is rendered: if it wins, every later ad costs a little less and is native 1080p.

## Sources

- fal pricing API, read 28 Nov 2026: Kling std 0.0562/s, Kling pro 0.115/s, Avatar 6 Turbo and Standard 0.05 units, sync-3 i2v $8/min, H3 Max 0.05/s base, Eleven v4 0.08/1k chars, Qwen clone 0.0008/min, Qwen TTS 0.09/1k chars, OmniHuman v2 0.105/s, InfiniTalk 0.2/s, Creatify Aurora 1 unit
- fal model pages (llms.txt):
  - [Avatar 6 Turbo](https://fal.ai/models/heygen/avatar-6/turbo/image-to-video/llms.txt)
  - [Avatar 6](https://fal.ai/models/heygen/avatar-6/image-to-video/llms.txt)
  - [Kling v2 Pro](https://fal.ai/models/fal-ai/kling-video/ai-avatar/v2/pro/llms.txt)
  - [sync-3 i2v](https://fal.ai/models/fal-ai/sync-lipsync/v3/image-to-video/llms.txt)
  - [H3 Max](https://fal.ai/models/minimax/h3-max/lip-sync/image-to-video/llms.txt)
  - [Eleven v4](https://fal.ai/models/elevenlabs/tts/eleven-v4/llms.txt)
  - [Qwen clone](https://fal.ai/models/fal-ai/qwen-3-tts/clone-voice/1.7b/llms.txt)
  - [LTX-2.5 a2v](https://fal.ai/models/lightricks/ltx-2.5/audio-to-video/pro/llms.txt)
  - [FlashTalk](https://fal.ai/models/fal-ai/flashtalk/llms.txt)
- HeyGen:
  - [Trust and safety](https://www.heygen.com/trust-and-safety)
  - [Moderation policy](https://www.heygen.com/moderation-policy)
  - [Avatar consent (API)](https://developers.heygen.com/docs/avatar-consent)
- ElevenLabs:
  - [Pricing](https://www.elevenlabs.io/pricing)
  - [Instant vs Professional cloning](https://mrktcorrect.com/blog/elevenlabs-voice-cloning)
  - [Licensing guide](https://licenseorg.com/blog/elevenlabs-licensing-guide-ai-voices)
- Evidence on quality: see `research-models-2026-11.md` (Avatar Arena, Segmind, Vapi, Qwen report)
