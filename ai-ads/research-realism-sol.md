Recommended: real, caption-free footage of Mike + human-performed voice conversion + Sync lip-sync; this best preserves a real phone-video look.
Use `fal-ai/sync-lipsync/v2/pro` ($5/60s); audition `fal-ai/sync-lipsync/v3` ($8/60s) where mouths/occlusions fail. Voice adds $0.015/60s with Chatterbox STS, quality untested.
Budget route: Sync 2 ($3/60s). Six 54s bodies + eighteen 6s hooks cost $21.60 standard / $36 Pro, before voice, retries and tax.
If only a still is available: audition OmniHuman 2 ($6.30/60s) against HeyGen Avatar IV ($6/60s); neither is proven indistinguishable for Mike.
Worth leaving fal: ElevenLabs direct for a verified private Mike voice clone + Voice Changer. Get raw footage first; the current 224-word Script 1 needs ~84s at 160 wpm.

# Mike talking-head ads: realism research

Research date: 2 November 2026. Read-only investigation. No generations, uploads, subscriptions or purchases were run. Prices below are live fal pricing-API responses, not old tutorial prices. Quality rankings are production judgments based on preservation of real footage, model documentation and available creator reports. They are not results of a Mike-specific render test.

## 1. Which route looks most real?

```text
CLEAN REAL MIKE VIDEO + NEW MIKE VOICE
              │
              ▼
     Lip-sync short speaking shots
              │
              ▼
  Real B-roll + captions + hook variants
```

**Start with real footage.** It already contains real skin, eyes, shoulders, hands, cloth and camera motion. Lip-sync changes the mouth/nearby face, rather than inventing the entire performance. Do not interpret “mouth-only” as a pixel-perfect guarantee: models can redraw jaw, teeth and face boundaries. Watch those regions closely.

| Route | Strength for Mike | Where it breaks over 45–70s |
|---|---|---|
| Real video + Sync 2/Pro/3 | Best starting point for identity and camera realism | Original gestures may contradict new words. Mouth patch, teeth, beard edges and hand occlusions can fail. Repeating the same source loop becomes obvious. |
| One still + audio-driven avatar | Can speak exact supplied audio. No full reshoot required | Invented breathing, gestures and gaze; stiff shoulders or overactive hands; mouth/teeth instability; gradual identity or background changes. Cuts reset motion. |
| Veo 3.1 / Kling 3 native speech | Convincing short scenes with integrated sound and motion | Rebuilding a minute from short clips risks different voices, faces, clothes, delivery and exact wording. Native audio is not automatically a Mike clone. |
| Trained HeyGen twin | Learns more personal motion than one still; useful for recurring production | Training/consent onboarding; synthetic gestures and facial expression can remain. Higher model number does not prove better teeth or identity. |
| Captions/Mirage / Arcads | Convenient actor, voice, captions and variant workflow | Subscription/credit overhead, less transparent model routing, and custom-Mike setup. Stock actors cannot credibly say Mike’s first-person story. |

No opened source establishes that any model makes **every 60-second Mike take indistinguishable**. “100% real” tutorials usually show selected short outputs. Realism on a small feed is a lower bar than forensic inspection, and neither proves ad performance.

I inspected `still-26.jpg`: useful soft light, visible skin and a clear face. But it contains the word “part” across his chest, a raised hand and lots of empty space above his head. Do not make this the master avatar reference. Select a clean, neutral frame with hands below the crop, or request a fresh portrait. A tighter crop may remove captions only if it leaves a sensible face/shoulder composition. Inpainting captioned fabric adds another synthetic region.

The seated source is 2160×3840, 60 fps, ~76.72 seconds by ffprobe. I did not watch both videos end-to-end. B-roll and caption limitations are supplied in the brief, with the caption independently confirmed in the still. Never submit a whole edited ad as one continuous talking shot.

## 2. Current models and evidence

### Live fal shortlist and economics

All costs are USD, one successful pass, excluding voice, retries, tax and local editing. “60s” means sixty generated seconds, not a promise that one request supports sixty seconds. Pricing API returns base units; check the selected resolution/audio configuration in the estimator before spending.

| Model / exact endpoint | API rate | 60s video cost | My use |
|---|---:|---:|---|
| `fal-ai/latentsync` | $0.005/s | $0.30 | Cheap audition only; do not assume equal quality to Sync. |
| `fal-ai/sync-lipsync/v2` | $3/min | $3.00 | Cheapest serious real-footage baseline. |
| `fal-ai/sync-lipsync/v2/pro` | $5/min | $5.00 | Recommended first production audition. |
| `fal-ai/sync-lipsync/v3` | $8/min | $8.00 | Premium repair/comparison; catalog date Apr 6 2026. |
| `fal-ai/heygen/avatar4/image-to-video` | $0.10/s | $6.00 | Still + exact external audio fallback. |
| `bytedance/omnihuman/v2` | $0.105/s | $6.30 | New still-avatar contender; catalog date Oct 15 2026. |
| `minimax/h3-max/lip-sync/image-to-video` | $0.05/s | $3.00 base | New budget avatar contender; catalog date Sep 17 2026. No independent Mike-quality evidence. |
| `fal-ai/bytedance/omnihuman/v1.5` | $0.16/s | $9.60 | Older baseline; v2 is cheaper at the returned base rate. |
| `fal-ai/infinitalk` | $0.20/s | $12.00 base | Not the budget choice on fal. Default 480p; 720p also available. |
| `fal-ai/heygen/avatar4/digital-twin` | $0.10/s | $6.00 | Existing catalog twin generation; not a Mike training endpoint. |
| `fal-ai/heygen/avatar5/digital-twin` | $0.10/s | $6.00 base | Newer twin option, but custom-avatar access needs verification. |
| `fal-ai/kling-video/v3/pro/image-to-video` | $0.14/s | $8.40 base | Short scenes/B-roll, not first choice for this exact monologue. |
| `fal-ai/veo3.1/fast/image-to-video` | $0.15/s | $9.00 base | Short scenes; configuration charges/rounding may increase total. |

For 18 separately generated full minutes: standard Sync is $54, Pro $90, Sync 3 $144, Avatar IV $108, OmniHuman 2 $113.40, H3 Max $54 base, InfiniteTalk $216 base. These exclude failures. **Do not regenerate the same body three times.**

Sync’s own docs position Sync 3 as its highest-quality model, with native 4K and automatic occlusion handling. Pro adds facial detail. Crucially, Sync 2/Pro need natural speaking motion in the source; freezing a portrait into an MP4 does not solve that. Sync 3 can animate silent lips, but its documentation calls that less speaker-specific. This supports selecting actual talking footage. This is vendor evidence, not an independent blind test. [Sync model docs](https://sync.so/docs/models/lipsync).

**New availability is not a quality win.** OmniHuman 2 accepts 4–300s audio in its live schema. H3 Max lip-sync accepts 5s–15min. Both can accommodate the requested duration technically. That does not establish stable identity over the whole take. OmniHuman 1.5’s schema limits 1080p to 30s and 720p to 60s. InfiniteTalk’s fal wrapper exposes 41–721 frames, default 145; the research project’s “unlimited length” should not be confused with this endpoint’s per-request controls. [InfiniteTalk project](https://github.com/MeiGen-AI/InfiniteTalk).

**Custom-twin caveat:** Avatar IV’s fal schema selects from an enumerated avatar catalog. It has no Mike-training input. Avatar V’s description mentions raw `avatar_id`, but the actual published input properties did not expose that field when checked. Do not promise that a private HeyGen Mike twin can be used through fal without confirming account access. The image-to-video endpoint accepts Mike’s photo directly and avoids that dependency.

### Creator/agency reality check

- A June 23 2026 practitioner post describes using different models for talking heads and B-roll, then fixing the synthetic look in editing. Its useful ideas are locking identity, camera behavior and lighting. Its spend/quality claims are self-reported and not a benchmark. [Original Reddit post](https://www.reddit.com/r/AI_UGC_Marketing/comments/1ud6rrl/my_process_for_creating_ai_ugc_that_actually/).
- An Aug 11 2026 discussion names Seedance and Kling frequently, but includes overt product promotion. It is useful evidence of what people discuss, weak evidence of which is best. [Original discussion](https://www.reddit.com/r/AI_UGC_Marketing/comments/1vl9scq/what_are_your_best_models_tools_workflows_for_ai/).
- Echelonn’s founder published a July 16 2026 agency breakdown linking its process video. The opened page confirms the agency workflow exists; it does not expose test data or a reproducible best-model comparison. [Agency write-up](https://echelonn.beehiiv.com/p/breakdown-behind-the-scenes-of-how-we-make-ai-youtube-ads).
- Kristian Jennings’ Sep 17 2026 tutorial surfaced, but YouTube was throttled and the accessible Glasp page contained a generated summary, not the full transcript. I have **not** used it as technical proof. No usable primary X breakdown was verified.

Older than six months: Sync 2, Pro, InfiniteTalk and OmniHuman 1.5 release-era claims are historical. Their live schemas/prices were rechecked today. Recent models should get the same short audition, rather than winning by release date.

### Are non-fal video tools worth it?

**HeyGen direct:** worth one controlled custom-twin trial if Mike can provide clean training footage and we expect ongoing ads. The official guide describes learning his mannerisms from video. The current site sells Creator at $29/mo with 600 credits and Pro from $49/mo with 1,000. Credit use varies by model; do not reuse old “unlimited Avatar IV” claims. I could not verify a reliable current per-60s custom-twin credit conversion from the opened official pricing page. Therefore no honest $/minute quote or promise that 18 renders fit $29. [Pricing](https://www.heygen.com/pricing), [twin guide](https://help.heygen.com/en/articles/12089286-create-your-first-digital-twin-video-avatar-with-avatar-iv).

**Captions/Mirage:** the official Aug 19 2026 avatar guide supports an AI twin and reference looks. Max is $24.99/mo, 500 credits; Frontier starts $69.99, 1,400 credits. Those posted prices explicitly reflect iOS. Exact cost per custom 60s twin was not verified. Pay for editing convenience only after a Mike trial. No evidence here establishes better likeness than clean real-footage lip-sync. [Avatar guide](https://captions.ai/help/docs/project/mirage-edit-actors), [pricing](https://captions.ai/pricing).

**Arcads:** current docs offer audio-driven delivery and OmniHuman 1.5, plus video cloning from at least two minutes. Custom actor setup is 1,600 credits and requires Pro or above; generation costs extra. Credit pricing varies by account, so per-60s cost is unverified. Its library actors and variant UI are valuable for other ad formats. They do not justify a subscription for cloning Mike in this small batch. [Official guide](https://help.arcads.ai/en/articles/17595054-ai-avatars-for-ads).

## 3. Voice realism

**Best practical delivery route: a person performs the approved words, then converts the voice.** It preserves intentional pauses, emphasis and rhythm better than hoping TTS guesses the performance. Prefer Mike recording audio himself: that avoids conversion entirely. If someone else performs it, Mike’s accent and cadence still need review; voice conversion is not a perfect accent transfer.

Thirty to sixty seconds from a music-backed ad is a test reference, not ideal cloning material. Isolate first, then listen on headphones for residual music and watery consonants. Do not stack aggressive denoisers. If the cleaned voice is damaged, ask for raw audio. ElevenLabs recommends around 1–2 minutes of good audio for instant cloning; professional cloning needs substantially more clean material and training time. Consent does not bypass the service’s identity verification. Mike should own/verify his clone. [Voice cloning guide](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning).

| Route | Exact endpoint / service | Cost per 60s | Caveat |
|---|---|---:|---|
| Music/voice isolation | `fal-ai/elevenlabs/audio-isolation` | $0.10 input minute | One-time reference preparation, not every ad. |
| Performance → Mike reference | `fal-ai/chatterbox/speech-to-speech` | $0.015 | Direct reference URL supported; Mike similarity not tested. |
| Text → Mike reference | `fal-ai/chatterbox/text-to-speech` | $0.025/1k chars; ~$0.023 at 900 chars | Cheap baseline. Must audition accent, pacing and missing words. |
| Stored clone + TTS | `fal-ai/minimax/voice-clone`, then `fal-ai/minimax/speech-2.8-hd` | $1.50 clone once + $0.10/1k chars (~$0.09) | Verify returned clone ID works in selected TTS model. |
| ElevenLabs Voice Changer on fal | `fal-ai/elevenlabs/voice-changer` | $0.30 | Schema has `voice`, no clone upload/private-account credential binding. Private Mike voice access unverified. |
| ElevenLabs TTS on fal | `elevenlabs/tts/eleven-v4` / `fal-ai/elevenlabs/tts/eleven-v3` | ~$0.072 / $0.09 at 900 chars | New v4 is available, but private Mike clone access is not established. |
| ElevenLabs direct, verified Mike clone + Voice Changer | Official `POST /v1/voice-changer/{voice_id}` | ~1,000 credits/min; $6 Starter minimum monthly spend, 30k shared credits | Clear private voice ID workflow. All spend shared with other tools. |

The direct ElevenLabs API is the **meaningfully useful non-fal addition**: control of Mike’s verified private clone. It is not proven objectively least robotic for his voice. Compare converted Chatterbox with ElevenLabs on the same 10-second performance. The official direct API preserves delivery and accepts `model_id=eleven_multilingual_sts_v2`. Current Starter includes commercial use and instant cloning. Do not rely on the expired promotional $1 banner. [Voice Changer API](https://elevenlabs.io/docs/api-reference/speech-to-speech/convert), [pricing](https://elevenlabs.io/pricing).

Practical starting direction: calm, direct, conversational. Pause after the hook; slow on “I know, because I’ve been there.” Record clauses in connected paragraphs. Keep natural inhalations and a few imperfect beats. Avoid a breath or laugh tag in every sentence. For TTS, start around stability 0.5 where supported and change one setting at a time. Spell “nine thousand dollars” rather than hoping a number normalizer gets it right. Review “Looms”, “Zane” and the exact CTA before generating video. Render lip-sync only after voice approval.

## 4. Production choices that sell realism

These are recommended editing choices, not guaranteed model settings.

- Generate 6–12s spoken units for lip-sync; 5–10s units for still avatars. Cut at complete thoughts and breaths. Avoid 60s generated single takes even when supported. Keep a little handle at each end, but do not split a phoneme.
- Use different real source intervals with similar delivery energy. Do not loop or bounce a five-second gesture for a minute. Match duration before submitting; `cut_off` is preferable to disguising a mismatch with looping.
- Keep hands away from the face. Favor the seated, head-and-shoulders shot over full-body footage. New hand choreography creates unnecessary failure points.
- Use 100% and roughly 110–115% crops at thought changes. Avoid constant zooms. Show real Zane testimonial B-roll on his proof line. Keep the real testimonial audio where relevant; never synthesize a customer’s evidence.
- Preserve the source’s actual light and camera texture. Export a normal 1080×1920 H.264 deliverable. A restrained final grain/compression pass can unify sources; heavy grain will not fix drifting eyes or teeth. Do not add fake handheld movement to a clearly fixed desk shot.
- Keep quiet room tone under assembled speech; do not alternate absolute silence with noise. Duck music far below speech. Check the voice without music first.
- Add fresh captions after assembly, clear of the face and app controls. Old captions must not contradict new speech. Use actual word timings rather than a guessed template.
- Inspect at full size and phone size. Watch teeth on hard consonants, lip closure on M/B/P, jawline texture, blinks, iris direction, finger count, earrings/watch, and background edges. Listen blind beside real Mike audio.

Ask Mike for 2–3 minutes of uninterrupted, caption-free talking footage, plus 60–120s clean voice, a neutral portrait, and 10s room tone. Eye-level vertical phone, soft window light, no beauty filter, quiet room, normal speech. Keep eyes near the lens and hands below the face. If he can record the six bodies plus hooks once, that is the strongest realism fallback and costs no video inference.

## 5. Meta rules and likely rejection points

**There is no verified blanket Meta ban on a consenting founder’s AI clone.** Consent and disclosure do not excuse misleading claims.

The latest opened Meta announcement was updated **June 1 2026**. It says third-party AI signals will be detected and labeled through “About this ad”. The older part of the same page discusses more visible labels for photorealistic humans made with Meta’s own tools. Do not assume every region/account uses identical placement. Use any applicable AI self-disclosure control in Ads Manager, preserve provenance, and plan a clear readable “AI version of Mike, used with permission” disclosure. The last phrase is our recommendation, not Meta-mandated wording. Do not strip metadata to evade labels. [Meta announcement](https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/).

The explicit political/social-issue disclosure requirement is separate. Mike’s sales-placement ad is commercial, not automatically political. Organic-post labeling documentation must not be substituted for ad-specific rules.

Most relevant RSA review risks:

1. Unsupported earnings or placement implications. Keep evidence and customer permission for Zane’s $9,000 claim. “First calls by next week” needs a real operational basis and clear conditions. An AI label does not fix an exaggerated outcome.
2. Employment category. RSA explicitly sells placement and access to hiring companies. Treat Employment as the likely Special Ad Category where applicable; confirm markets/settings with the media buyer. Current recruitment specialist guidance includes career placement. Its Aug 25 2026 policy review is secondary evidence because Meta’s underlying help pages were inaccessible here. [Boostpoint’s dated review](https://boostpoint.com/meta-special-ad-category/).
3. Deceptive testimonials, false endorsements, or an ad/landing-page mismatch. Keep Mike’s consent and script approval. Do not turn another actor into Zane or fabricate screenshots.
4. Copy implying sensitive personal attributes or financial vulnerability. Occupation callouts are not automatically prohibited; “you’re broke” is a different risk. Review the whole ad and destination.

**Verification limit:** Meta’s current Unrealistic Outcomes, Personal Attributes and Business Help pages returned access failures/429s. The concerns above are a practical review checklist, not a claim that a specific phrase will certainly be rejected. Verify the final campaign against Ads Manager’s current policy links.

If serving the EU, platform labels are only part of the issue. The European Commission’s current Article 50 text requires disclosure of qualifying deepfake image/audio/video; its FAQ covers commercial deployers. Mike’s consent does not by itself remove that duty. Have the buyer apply the relevant market rules. [Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [Commission FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act).

## 6. Concrete Script 1 recipe

### First fix the duration assumption

I read all six scripts from `t3/find-mike-ad-scripts:Ad Strategy/RSA Ad Scripts - Round 1.md`. Body word counts, including the main hook: **224, 225, 224, 205, 216, 208**. At 160 wpm they are ~84, 84, 84, 77, 81, 78 seconds, before extra pauses. Script 1 needs 192 wpm to fit 70s, 224 wpm for 60s. That fights the requested calm delivery.

HQ should approve a ~150–175-word Script 1 edit for 60–70s, or accept ~84–90s for the exact current wording. Do not silently rush the voice or change claims. No source script was edited in this research task.

### Execution sequence after balance is funded

1. **Choose the source.** Prefer raw seated footage. For today’s diagnostic, choose three clean 8–10s speaking spans from the existing video, without B-roll. If old captions remain, this is an internal audition only. Normalize to 1080×1920 and a consistent 25/30 fps for the test; do not assume 60 fps adds value or has identical provider billing. Trim one segment per approved speech unit.
2. **Prepare reference audio once.** Extract 30–60s single-speaker audio from the least music-heavy span. Call `fal-ai/elevenlabs/audio-isolation` with `{ "audio_url": "<reference audio URL>" }`. Cost: $0.05–$0.10. Listen before using it. Replace it with raw Mike audio when available.
3. **Record the performance.** A human reads Script 1 naturally. For an unchanged-script audition, select its opening: “If you’ve already paid for a closing course and you still don’t have a role, this is for you.” Then test “I know, because I’ve been there” and a proof sentence. Include clear M/B/P sounds. Mike can record these on a phone without filming.
4. **Convert on fal.** Call `fal-ai/chatterbox/speech-to-speech` with `{ "source_audio_url": "<performed line URL>", "target_voice_audio_url": "<clean Mike reference URL>" }`. Read `audio.url` from the result. Bill: $0.0025 for 10s, $0.015 for 60s. If accent/identity is wrong, switch to ElevenLabs direct rather than burning video credits.
5. **Lip-sync the approved audio.** Submit each matched segment to `fal-ai/sync-lipsync/v2/pro` with the JSON below. A 10s trial is ~$0.83; 60s is $5. Keep the safety checker enabled. Do not add unsupported “realistic” prompts to this endpoint.

```json
{
  "video_url": "<matching clean Mike talking clip URL>",
  "audio_url": "<approved converted speech segment URL>",
  "sync_mode": "cut_off",
  "enable_safety_checker": true
}
```

For cheaper standard output, use `fal-ai/sync-lipsync/v2` and `model: "lipsync-2"` ($0.50/10s). For the premium comparison use the same basic payload at `fal-ai/sync-lipsync/v3` ($1.33/10s). Do not assume the optional `model_mode: "lips"` constrains Sync 3: its schema says that option is primarily for react-1.

6. **Use the queue API.** Upload only approved reference/working assets to accessible URLs, using fal storage or controlled object storage. `POST https://queue.fal.run/<endpoint_id>` with `Authorization: Key <FAL_KEY>` and JSON. Store the returned request ID; use the returned `status_url` and `response_url` for status/results. Read `video.url` for Sync output. Download approved outputs promptly. The code below is an illustrative paid request, **not executed**.

```bash
# Only after funding and approving the diagnostic.
# source ~/.rsa/fal.env first; never print the key.
curl -sS -X POST   'https://queue.fal.run/fal-ai/sync-lipsync/v2/pro'   -H "Authorization: Key $FAL_KEY"   -H 'Content-Type: application/json'   --data '{"video_url":"<clip URL>","audio_url":"<speech URL>","sync_mode":"cut_off","enable_safety_checker":true}'
```

7. **Assemble Script 1.** Use real Mike for the hook and key claim, real Zane B-roll for ~3s on the proof line, and matching short talking shots for the remaining beats. Add captions and final audio mix. Generate the shared body once; generate each alt hook separately and reuse the approved body. Use a neutral cut or B-roll bridge if posture differs at the join.
8. **Gate the batch on a 10s test.** Reject if Mike’s recognizable voice/accent changes, teeth smear, eyes wander, or mouth texture looks pasted on. Compare Pro and Sync 3 with identical input. If both fail, improve source footage before testing more avatar models.

**Time:** allow ~15–30 minutes for source/audio preparation and a few minutes to tens of minutes for each queued model job. These are planning allowances, not measured latency or an SLA. A first approved ad may take 30–90 minutes with editing/retries. No timed generation was possible at $0 balance.

### Fallback ladder

- Voice fails → real Mike audio, or his verified ElevenLabs clone + direct Voice Changer.
- Sync 2/Pro mouth fails → Sync 3 on the same 10s. If a hand crosses the face, choose another source shot.
- No clean usable footage → `bytedance/omnihuman/v2` with `image_url`, approved `audio_url`, and a restrained prompt such as “Seated man speaks calmly to the phone camera. Small natural head movements. Hands stay below frame. Fixed camera.” Compare 8–10s against `fal-ai/heygen/avatar4/image-to-video` with `audio_url`, `aspect_ratio: "9:16"`, `resolution: "1080p"`, `talking_style: "stable"`, `caption: false`. Do not use the captioned still as-is.
- Both still avatars look synthetic → stop batch generation. Ask Mike for raw recordings or capture his real hooks and run the body over real B-roll. A fresh human recording is the fallback that actually satisfies the realism priority.

### Batch budget to give HQ

| Generation plan | Billable video | Sync 2 | Sync Pro | Sync 3 |
|---|---:|---:|---:|---:|
| 18 separate 60s ads | 18 min | $54.00 | $90.00 | $144.00 |
| 6 × 54s bodies + 18 × 6s hooks | 7.2 min | $21.60 | $36.00 | $57.60 |
| 6 × 30s visible talking bodies + 18 × 6s hooks; real B-roll fills rest | 4.8 min | $14.40 | $24.00 | $38.40 |

Voice conversion adds only ~$0.11 for 7.2 minutes using Chatterbox, or ~$2.16 using fal ElevenLabs Voice Changer if private-clone access is established. One minute of reference isolation adds $0.10. Those tiny voice figures do not mean the voice is approved. Direct ElevenLabs introduces a $6 monthly minimum. Add 25–50% contingency to video for failed segments. Thus **Pro with shared bodies is the sensible $25–50 plan**, while Sync 3 fits only with substantial real B-roll or fewer generated seconds. Current longer scripts raise costs further unless trimmed.

## Sources actually opened

All accessed 2 November 2026. Undated live docs are labeled as such; a recent access date is not a publication date.

- [fal model catalog API](https://api.fal.ai/v1/models): authenticated read-only queries for lipsync, OmniHuman, InfiniteTalk, HeyGen, voices, ElevenLabs, Kling and MiniMax. Catalog dates quoted above are API metadata, not independent release verification.
- [fal pricing API](https://api.fal.ai/v1/models/pricing): authenticated live responses for all priced fal routes above. Some parallel requests returned 429; the missing prices were successfully fetched afterward with a multi-endpoint query.
- [Sync Pro OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=fal-ai/sync-lipsync/v2/pro), [Sync 3 OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=fal-ai/sync-lipsync/v3), [Chatterbox STS OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=fal-ai/chatterbox/speech-to-speech): exact live input/output definitions, undated.
- [OmniHuman 2 OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=bytedance/omnihuman/v2), [H3 Max OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax/h3-max/lip-sync/image-to-video), [HeyGen IV photo OpenAPI](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=fal-ai/heygen/avatar4/image-to-video): live duration/parameter definitions, undated.
- [Sync model documentation](https://sync.so/docs/models/lipsync): live vendor guidance, undated. Vendor ranking only.
- [InfiniteTalk project](https://github.com/MeiGen-AI/InfiniteTalk): primary project/repository, original work 2025 (older than six months).
- [HeyGen twin guide](https://help.heygen.com/en/articles/12089286-create-your-first-digital-twin-video-avatar-with-avatar-iv): says updated this week; [current pricing](https://www.heygen.com/pricing): undated live commercial page.
- [ElevenLabs cloning](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning), [direct Voice Changer API](https://elevenlabs.io/docs/api-reference/speech-to-speech/convert), [pricing](https://elevenlabs.io/pricing): live primary docs, undated. Ignore expired promotion banner.
- [Captions avatar guide](https://captions.ai/help/docs/project/mirage-edit-actors): last modified Aug 19 2026; [pricing](https://captions.ai/pricing): live, undated. Old Mirage Studio URL now redirects to a general browser-access article and was not used as model evidence.
- [Arcads actor guide](https://help.arcads.ai/en/articles/17595054-ai-avatars-for-ads): says updated over two weeks ago, current vendor feature/credit description.
- [Practitioner workflow](https://www.reddit.com/r/AI_UGC_Marketing/comments/1ud6rrl/my_process_for_creating_ai_ugc_that_actually/): June 23 2026, self-reported. [Model discussion](https://www.reddit.com/r/AI_UGC_Marketing/comments/1vl9scq/what_are_your_best_models_tools_workflows_for_ai/): Aug 11 2026, promotional comments present.
- [Echelonn agency breakdown](https://echelonn.beehiiv.com/p/breakdown-behind-the-scenes-of-how-we-make-ai-youtube-ads): July 16 2026. Linked YouTube page opened but did not yield its video/transcript; no frame-quality claims derived from it.
- [Jennings tutorial summary](https://glasp.co/youtube/kvf2lRSGixg): dated Sep 17 2026, third-party generated summary only; excluded as technical proof. Direct YouTube fetch was throttled.
- [Meta AI ad transparency](https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/): originally Feb 3 2025; substantive update June 1 2026. Primary source.
- [Boostpoint employment policy review](https://boostpoint.com/meta-special-ad-category/): Aug 25 2026, secondary policy interpretation by a recruitment advertiser; underlying Meta policy pages could not be fetched.
- [European Commission Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [Commission FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act): current official text/guidance; Article page says based on consolidated text July 27 2026.

Local inputs: all six scripts read with the specified git-show command; only the supplied `still-26.jpg` was visually inspected; seated-video dimensions/frame rate/duration checked with ffprobe. No independent agent report was opened.
