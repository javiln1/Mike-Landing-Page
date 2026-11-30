# AI Mike models: anything better since 1 Nov 2026? (research, 2026-11-28)

## Answer first

- **One real new candidate for video: HeyGen Avatar 6** (launched 17 Nov 2026). On fal the **Turbo** version costs **$0.05/s at native 1080p** ($0.0875/s at 2K), about the same as Kling Standard ($0.0562/s at 720p, then upscaled). Standard Avatar 6 costs $0.10/s.
- **Nothing proves it beats our Kling setup.** It ranks #1 in one independent blind arena, but Kling AI Avatar wasn't in that arena. There's one hands-on test (9 renders, longest 48s). There's no side-by-side against Kling AI Avatar v2. Its known risk is the one Javi already rejected: **more gesture and expression** ("script-aware gestures"). Its calm setting is only ~11% calmer.
- **Voice: nothing new beats MiniMax 2.8 HD on evidence.** MiniMax has no new speech model (2.8 is still the latest). ElevenLabs v4 (Sept 28; Professional Voice Clones on v4 from Nov 2) is the only new option, and no test compares it with MiniMax 2.8 on a cloned voice.
- **Recommendation:** keep the current setup. Run **one ~$3 A/B on HeyGen Avatar 6 Turbo** using the same Mike still and the same finished audio as a live ad. Switch only if it wins a blind side-by-side on a phone.

## Shortlist (ranked)

| # | Model (fal endpoint) | $/s | New? | Better than today | Evidence | Risk for AI Mike |
|---|---|---|---|---|---|---|
| 1 | **HeyGen Avatar 6 Turbo** `heygen/avatar-6/turbo/image-to-video` | **0.05** (1080p), 0.0875 (2K) | Yes, 17 Nov | Native 1080p/2K, so no 720p→1080 upscale. Claims unlimited length in one take (25–28 min demos). Gestures timed to the script. `motion_prompt` + `motion_expressiveness: less` | Avatar Arena (New Measure, blind, 27 Oct–16 Nov): #1, Elo 1,197 vs Creatify 1,053, VEED 1,000. Segmind: identity held in every clip, including a 48s single take | Kling, OmniHuman and MiniMax weren't in the arena. 97% of arena clips were ≤35s. Turbo missed more gesture cues than Standard. "less" is only ~11% calmer. A photo of a real person needs "the person's permission" |
| 2 | **HeyGen Avatar 6 (Standard)** `heygen/avatar-6/image-to-video` | 0.10 (1080p), 0.145 (2K) | Yes, 17 Nov | Same as #1, with better gesture timing (Segmind) | Same as #1. HeyGen's own report: wins 66.5% vs 24.0% against Kling 4.0 from a photo (vendor test; Kling 4.0 isn't Kling AI Avatar v2) | 2× our cost. Use only if Turbo is close but fumbles gestures |
| 3 | Kling AI Avatar v2 **Pro** `fal-ai/kling-video/ai-avatar/v2/pro` | 0.115 | No | Sharper than Standard (vendor and reseller notes) | No independent test | 2× cost. Not new. Same look we already like, just sharper |
| 4 | ElevenLabs **v4** TTS `fal-ai/elevenlabs/tts/eleven-v4` | $0.08/1k chars | Sept 28; PVC on v4 Nov 2 | Possibly more natural. Vapi Humanness: Eleven **v3** 97 vs MiniMax 2.8 91 (same cloned voice) | Nothing on v4 vs MiniMax 2.8. A Qwen report has MiniMax 2.8 HD beating Eleven v3 on naturalness (48.0% vs 23.1%). The evidence conflicts | Best cloning is a Professional Voice Clone, which runs on ElevenLabs directly and needs 30+ min of clean Mike audio. Not worth it while the voice isn't a complaint |

## Checked and ruled out

- **Kling:** no new AI Avatar model. There's no ai-avatar v3 anywhere. The fal pricing API answers any made-up ID with a default "compute seconds" price, so `v2.6/pro` and `v3` returned numbers, but no model page exists for them. Kling 4.0 (Sept/Oct, staged rollout) is a general video model with native audio. It generates its own voice and lip-sync and takes 30s shots, so it can't be driven by Mike's cloned audio. HeyGen's own test also says it loses to Avatar 6.
- **OmniHuman v2** (`bytedance/omnihuman/v2`, $0.105/s, Oct 15): up to 300s in one take. No independent long-take test. Javi already picked Kling as calmer.
- **MiniMax H3 Max lip-sync** (`minimax/h3-max/lip-sync/image-to-video`, $0.05/s, 480p–2K): only **5–15s per request**, so every ad would need stitching. Everypixel's blind test (3 Nov, 10s clips, they resell the models) had H3 Turbo winning 65% vs InfiniteTalk 57% and H3 49%. Kling and HeyGen weren't in it. Not new.
- **HeyGen Avatar 6 ref-video-to-video:** "Videos of real people are not supported" on fal. Real-person video references are enterprise-only at HeyGen.
- **Hedra:** still Character-3 (Mar 2025). **Captions:** Mirage / Avatar X, nothing new (ranked below HeyGen in the arena). **Sync:** sync-3 and react-1, nothing new. **VEED Fabric 1.0:** 480/720p, $0.08–0.15/s.
- **Wan 3.0** (Aug) / **Seedance 2.5** / **Gemini Omni:** general video models with native audio. 1080p costs $0.20/s on Wan. They aren't driven by our audio in a reliable way, and Gemini Omni has no official docs.
- **MiniMax speech:** no Speech 3.0. 2.8 is current.

## The A/B test (≈ $3, only if Javi wants it)

1. Pick one live ad that performs well. Take its **finished MiniMax audio** and the **same still** of Mike.
2. Run `heygen/avatar-6/turbo/image-to-video`, 1080p, `motion_expressiveness: "less"`, `motion_prompt: "calm, steady, small natural head movement, minimal hand gestures"`. 30s ≈ **$1.50**.
3. Run the same with `motion_expressiveness: "default"` on the 15s hook only ≈ **$0.75**. That tells us whether "less" matters.
4. Skip our upscale (it's already 1080p). Keep the grain pass so both versions match.
5. Put the Kling and HeyGen versions side by side, unlabeled, on a phone. Judge mouth and teeth, blinks, head drift, any hand that shows, and whether Mike looks **aggressive or hyped**.
6. Switch only if HeyGen clearly wins and stays calm. Otherwise keep Kling, since the current ads perform well.

Note: check how fal's safety checker treats a real person's photo, and get Mike's written OK for HeyGen in the file. HeyGen's terms ask for the person's permission.

## Sources

- fal pricing API (read 2026-11-28): Kling std 0.0562/s, pro 0.115/s; Avatar 6 Turbo 0.05; Avatar 6 0.05 "units" (page: $0.10/s 1080p); OmniHuman v2 0.105/s; H3 Max lip-sync 0.05/s; Eleven v4 0.08/1k chars; MiniMax 2.8 HD 0.10/1k chars
- [fal: Avatar 6 Turbo i2v](https://fal.ai/models/heygen/avatar-6/turbo/image-to-video/llms.txt), [Avatar 6 Turbo ref-video](https://fal.ai/models/heygen/avatar-6/turbo/ref-video-to-video/llms.txt), [Avatar 6 i2v](https://fal.ai/models/heygen/avatar-6/image-to-video)
- [New Measure Avatar Arena](https://newmeasure.ai/avatar-arena)
- [Segmind: Avatar 6 real API tests](https://blog.segmind.com/heygen-avatar-6-guide-real-api-tests-costs-and-gotchas/)
- [The Inference: 84% claim vs 42.2% pick rate](https://theinference.org/article/heygen-s-avatar-6-scored-84-on-realism-but-its-42-2-pick-rate-was-below-chance), [Unite.AI launch](https://www.unite.ai/heygen-launches-avatar-6-with-script-aware-gestures-and-2k-video/)
- [HeyGen Avatar 6 technical report](https://www.heygen.com/research/avatar-6-model) (vendor)
- [Everypixel blind lip-sync test](https://journal.everypixel.com/best-ai-lip-sync-talking-avatar), [Hyperdream (no tests)](https://www.hyperdream.co/blog/ai-talking-head-models), [Teamday price roundup](https://www.teamday.ai/blog/best-ai-avatar-models-2026)
- [fal: H3 Max lip-sync](https://fal.ai/h3-max-lip-sync), [OmniHuman 2.0 notes](https://www.eachlabs.ai/blog/omnihuman-2-0-five-minutes-from-one-photo)
- [Kling 4.0 status](https://letsdatascience.com/news/kling-ai-opens-kling-40-to-all-users-d9dc6422), [fal: what is Kling 4.0](https://fal.ai/learn/tools/what-is-kling-4-0)
- [ElevenLabs changelog Nov 2026](https://elevenlabs.io/docs/changelog/2026/11/9), [Releasebot ElevenLabs](https://releasebot.io/updates/eleven-labs), [ElevenLabs vs MiniMax](https://www.bland.ai/blog/elevenlabs-vs-minimax), [Best voice clone 2026](https://cheap.dev/blog/best-voice-clone)
- [MiniMax API overview](https://platform.minimax.io/docs/api-reference/api-overview)
