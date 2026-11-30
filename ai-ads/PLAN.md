# Mike AI ads: plan

Goal: 5 AI-Mike Meta video ads (his cloned voice + lip-sync on his real raw footage), built from his top-spending ads, on a ~$30 fal.ai budget.

## Standing rules (Javi)
- **Every ad gets a Jeremy Haynes audit before Javi sees it.** Score it against the JH material, mark PASS/FIX, and fix every FIX in the script. This applies to scripts, hooks, edits and finished renders. Sources:
  - `/Users/javilopez/Downloads/Nexus/Knowledge-Base/sops/direct-response-ad-creation-framework-sop.md`
  - `/Users/javilopez/Downloads/Nexus/Training/Notion-SOPs/ad_sop/` (esp. `1_Creating_the_Ad/02_hook_creation_framework.md`)
  - `/Users/javilopez/Downloads/Nexus/5. Chat/Call Funnel Mastery - Jeremy Haynes`
  - `/Users/javilopez/Downloads/Nexus/5. Chat/Jeremy Haynes VSL Materials` (and `... 2`)
- **Extreme directness:** line one names exactly who the ad is for.
- **Positioning:** a mentorship that ends in a job, not a course. Placement is the headline; training is the means.
- **Sounds like Mike talking (Javi, 2 Nov):** full connected sentences with spoken connectors ("and went from making… to making…", "First, you can…", "And the fifth one, the big one, is…"). No choppy fragments, no "One: X" labels, numbers written as spoken. Approved example: Ad 1 v3 in `mike-5-ads.md`.
- **CTA (Javi, 2 Nov):** "Click the link below to get trained and placed in a remote sales job in the next 45 days." Meta button: Learn More.
- **No disclaimers (Javi, 2 Nov):** no "results aren't typical" or AI small print, spoken or on screen. Mike has tested with and without; no difference, ads get approved.
- **No "guarantee"/"100%"** unless Mike's written terms support it.
- **Mike only for now** (no avatars, no fully-AI ads). 30–45s per ad. Base ads on the top spenders of the last 30 days.
- **Voice delivery (Javi, 2 Nov):** the first clone at 1.0x sounded too AI: too paused, no speeding up or slowing down. 1.25x then felt too quick; current default is **1.15x** (≈2.9 words/s, Mike's real pace), 1.1x as backup. Research notes to apply: write it like speech (contractions, connected clauses), generate per sentence with 2–3 takes and pick the best, at most one filler per ad, keep breaths, add room tone in the edit, never ship dry studio TTS. Best fix for flat rhythm: **speech-to-speech**, where a person records the lines with Mike's energy and it gets converted to Mike's voice (`resemble-ai/chatterboxhd/speech-to-speech` on fal, or ElevenLabs Voice Changer direct).
- **Source footage (Javi, 2 Nov):** use the full VSL (12 min, 2560×1440, Drive file 1v-l0aHtl_PBFoJUj9qVoS3LivJxWkrLg → `~/.rsa/ad-media/mike/vsl-full-1440p.mp4`), not the old edited ads. Long continuous takes: 427.8–464.3, 478–515 (clean of overlays with crop `640:1138:960:20`), 670.7–697.1, 315.7–349.9, 135.4–153.3. No OmniHuman.
- **Edit (Javi, 2 Nov):** jump cuts made it look robotic, not fluid with his movement, like cutting between scenes. Keep the talking head as long continuous takes; only change shot on a natural sentence break. B-roll from my stand-in didn't match; don't reuse it.
- **Voice method (Javi, 2 Nov):** keep MiniMax text-to-speech. Speech-to-speech (Javi's read converted with Chatterbox) "sounds nothing like Mike", so it's dropped. Pauses are controlled by `voice_build.py`: each segment is generated separately, internal pauses ≥0.15s shrink to 0.08s, and segments are joined with set gaps (0.25–0.35s). The tight-pause VSL test was "much much better".
- After the JH audit, GPT-6.1-Sol reviews; then Javi approves.

## The 5 ads (agreed 2 Nov 2026)
1. 5 reasons: remake (top spender, £1,738 / 41 leads last 30d)
2. 5 reasons: new direct hook
3. Sultana: remake ("You don't have to quit your job first", £1,472 / 38 leads)
4. Sultana: new student (Jay or Zane)
5. brown top 1: remake (wildcard; £20/lead, 58 booked calls, Aug–Sep)
+ free notes-app static

## Checklist
- [x] Research: realism ([Opus](research-realism.md), [Codex](research-realism-sol.md)), Hadley's artifact, X, [Ad Library formats](winning-formats.md)
- [x] Winners pulled and broken down ([winners-breakdown.md](winners-breakdown.md)); links in [links.md](links.md)
- [x] Scripts + JH audit → `mike-5-ads.md` (v3 natural voice, 52–56s each)
- [x] GPT-6.1-Sol review: r1 (1 blocker, 7 major, all fixed) → r2 (2 small, both fixed). Clean.
- [x] Javi approves the scripts (2 Nov)
- [ ] HyperFrames edit template + Ad 1 stand-in render (running, no fal spend) → `ai-ads/templates/`
- [ ] Mike confirms: 45 days to placement, Sultana's current figure, James's currency, written guarantee, students OK with AI-voiced ads
- [x] fal unlocked (2 Nov). Voice isolated + cloned: MiniMax voice id `Voice0e36c0e41793649005` (speech-02-hd; unused MiniMax voices can expire after ~7 days). Test read: `~/.rsa/ad-renders/voice/clone-test-0.mp3`
- [x] Javi picked the voice: **MiniMax speech-2.8-hd, speed 1.15** (first picked 1.25, then felt too quick; take B best, A also good; HeyGen voice "too expressive"). Files in `~/.rsa/ad-renders/voice/`
- [ ] Raw caption-free Mike footage from Javi
- [ ] 10s lip-sync test made: Sync v2 Pro vs Sync v3 on the 9-5 ad (20.5–30.4s) → `~/.rsa/ad-renders/lipsync-test/`. Javi: v3 looks better but the face felt aggressive. Cause: hyped source clip (lip-sync keeps the old face). Retest on a calm stretch (9-5 ad 55.5–66.9s, voice 1.15x) → `sync3-calm-0.mp4`. **Pick calm, neutral source spans.** Then retest on the VSL take 480s (tight voice, pauses ≥0.15s removed) → `sync3-vsl-0.mp4`.
- [x] Ad 1 voice: take1-v2 (Javi: "might be perfect"), `~/.rsa/ad-renders/voice/ad1/take1-v2.mp3`, 42.6s
- [x] Ad 1 talking head lip-synced (Sync v3): VSL 481.8s (0–31.05s, crop `640:1138:960:20`) + VSL 671.2s tighter crop (`560:996:1000:40`) from "So if you're coachable" → `~/.rsa/ad-renders/ad1/ad1-talking-head.mp4`
- [x] Avatar test (3 Nov): OmniHuman v2 vs Kling ai-avatar v2 standard, from one VSL still (484.8s) + voice. **Javi picked Kling** ("calmer, a lot better"). No jump cuts since it's one generated take; 720p/30fps; pads ~2s at the end. Lip-sync on the VSL is dropped for now (the VSL has hidden jump cuts at 8.1s/26.1s etc. that look awful).
- [x] Full Ad 1 on Kling → `~/.rsa/ad-renders/ad1-kling/ad1-kling-0.mp4` (42.7s, 720p, every word present, face stable start→end; took ~63 min on fal, ~$2.40)
- [x] Ad 1 edit (3 Nov), in the winners' style ([edit-style.md](edit-style.md)) on the template: one continuous Kling take with slow push-ins (no cuts inside the take), 1–3 word captions, kinetic titles, 4 full-screen cards (~29% of the VO), Zane's real YouTube thumbnail, CLICK BELOW, end card. Upscaled with lanczos + grain, −14 LUFS, no music (none cleared). JH audit done → `~/.rsa/ad-renders/ad1-final.mp4` (+ `-4x5`, `-sheet.png`)
- [x] GPT-6.1-Sol review of the Ad 1 render: r1 = 1 major (top safe zone) + 3 minor (2-frame "First," captions, dense CTA card, small sub pill). All fixed and verified in frames (overlays now start ≥274px; topY 285).
- [x] Ad 1: sound effects off (Javi: "weird"); `"sfx": false` stays off for all ads
- [x] Ads 2–5 scripts: transition polish via ad-script skill. r1 Opus + Sol (Ad 2 A5 fail, Ads 3/4 avg 7.9) → fixes → r2 both PASS (8.0–9.0). Post-audit polish: Ad 2 "I've saved the big one for last", Ad 4 "ready to give up". Spoken lines live in `voice-segments/ad*.json`. Set note: Ads 3 & 4 share "keep your job" → Ad 4 rendered with hook A and hook B (ad4b) for Javi to pick
- [x] Kling renders done (3 Nov, 9–13 min each, faces stable): ad2 (take3-v2, 44.4s), ad3 (take2, 30.6s), ad4 (take3, 36.5s), ad4b (take1, 36.0s), ad5 (take2, 39.3s) → `~/.rsa/ad-renders/<ad>-kling/`
- [x] Edits for Ads 2–5 in Ad 1's style (3 Nov): same Kling prep (lanczos 1080×1920 + unsharp + grain), whisper timings, VO −15 LUFS, no sfx, no music, cards 27–30% of the VO, Ad 1's CTA + end card. Ad 2 opens "NOT ANOTHER COURSE. A PLACEMENT in a remote sales role" + Ad 1's Zane/DECLINED/PLACEMENT cards; Ad 3 "KEPT HER JOB. GOT PLACED." + Sultana's own Zoom tile (cropped to her); Ad 4/4b open on the spoken hook, "I DIDN'T GIVE UP ON HIM" card, Jay's real WhatsApp ("leaving my 9-5", header blurred/cropped); Ad 5 skills-list opener + James's real clip (YouTube 84GW7qME5V0 2:37.3, 2.75s, VO pauses, lower third JAMES · EX COLD CALLER, captioned) + $6,700 2nd-month card. Renders → `~/.rsa/ad-renders/<ad>-final.mp4` (+ `-4x5`, `-sheet.png`); configs `templates/ads/ad2…ad5.json`. Template gained insert `words`, label `pos: low`, title `lines`. → Sol review → Javi
- [x] GPT-6.1-Sol review of Ads 2–5 renders: 3 major (Ad 3 end card said "salespeople", caption words flashing 1-2 frames, Jay WhatsApp too small/brief) + 3 minor (Ad 2/4b caption fragments, James tag over chin). All fixed and checked in frames: template caption rule (next caption waits until the last word was up ≥0.3s), Ad 3 end card "For anyone in a 9-5 who's coachable", Jay WhatsApp text-only crop at 940px held ~4.5s, name tag at top of clip (330px). All 6 ads re-rendered, `bun run check` 0 errors.
- [x] Javi's feedback (3 Nov): end card not needed in any ad. Liked Ad 1 and Ad 4A. Ad 2 too close to Ad 1, so it's dropped (keep Ad 1). Ads 3 and 4B "not convincing, a bit robotic": not enough pain, and Sultana has no number. End card removed from Ads 1, 4A and 5 (`"endCard": null`, CTA held to the end) and re-rendered
- [x] Jeremy audit of the set (3 Nov): Ads 1, 4A, 5 pass unchanged; Ad 3 v3 (fixed-pay hook, +$5,000, "teachers read a room") and new Ad 4B (time off: Mike birthday + Jason, $6,700 best month, USD per Javi) pass r2 (Opus 8.4/8.5, Sol 8.6/8.7). Lines in `voice-segments/ad3.json`, `ad4b.json`. Report: `2026-11-03-mike-ads-audit.md`
- [x] Ads 3 and 4B recorded (3 Nov, Javi OK): TTS take3 / time1 (Whisper word-checked), Kling 15 min each, Opus edit → `ad3v3-final.mp4`, `ad4b-final.mp4` (configs `templates/ads/ad3v3.json`, `ad4b.json`; master tails extended 2.4s, ad tail 0.2s). Sol render review: APPROVE AFTER FIXES → CTA now held to the last frame in all 5 (html.ts skips the exit tween when an overlay runs to the end), 4B frame 1 "IN A SALES JOB?", 4B "NO." held longer, shorter silent tail. All 5 re-rendered, last frames checked. Not changed (minor): short title holds match approved style; 'coachable' 0.27s
- [x] Final audio + 1.2x (3 Nov, Javi's picks): template `audioFx` (high-pass 80 Hz, brown room tone -41 dB under the whole VO, VO -15 LUFS so the final lands ≈ -13.5 LUFS) + post-render `speed` 1.2/1.15 (picture + VO together, pitch kept, no new Kling) + `music` r-pulse2-0.mp3 mixed 18 LU under the rendered VO, full level from frame 1, 1.5s fade-out, 1s-crossfade loop when longer. No sfx. All 5 re-rendered (Ad 1 42.0s, Ad 3 48.2s, Ad 4A 36.2s, Ad 4B 49.1s, Ad 5 41.5s) + A/B `ad1-nomusic-final.mp4`. Last frames checked. Open: confirm the fal/ElevenLabs music licence covers paid ads (fallback: Meta Sound Collection, Artlist/Epidemic)
- [x] Javi's flow fixes (3 Nov): one-breath lines (Ad 1 Zane; Ad 3 "kept teaching and trained", "You don't have to quit"; Ad 4A Jay "most months and watching", "ready to give up, but I didn't"; Ad 4B "best month… He's left" merged) and "The thing is, you already know how to sell" in Ads 4A, 4B, 5. `voice_build.py` gained a per-line max pause (cuts every gap > N s down to N s); unchanged lines reused. New Kling takes `~/.rsa/ad-renders/<ad>-fix1-kling/` (master: tpad 1.2s clone + lanczos/unsharp/grain), configs repointed, fixed-time camera moves converted to word anchors, tail 0.2s. Ad 3: Sultana photo off frame 1, "9-to-5" caption merged. All 6 re-rendered, ≈ -13.9 LUFS, last frames checked
- [x] Mike's notes (3 Nov): Jay WhatsApp screenshot (Ad 4A) and Sultana Zoom photo (Ad 3) removed. Captions lower and smaller in `scripts/html.ts` (`capY` 1222→1262, `capSize` 70→60, min 46). Ads 1, 3, 4A, 4B, 5 re-rendered; zip `~/.rsa/ad-renders/RSA-Mike-Ads-Final.zip` (9:16 only, no Ad 1 no-music)
- Final set: Ad 1 (5 reasons), Ad 3 (Sultana v3), Ad 4A (Jay), Ad 4B (day off / Jason), Ad 5 (James). Ad 2 dropped
- Open for Javi: is Ad 5 staying? Zane thumbnail OK? For Mike: 45 days, "job" vs freelance, James's currency, Sultana's $5,000

## Blockers
- **RESOLVED, fal locked (2 Nov), unlocked later that day:** $30 topped up and card added (billing API returns 30.0), but every API and Playground call fails "User is locked: Exhausted balance". Known fal bug (GitHub #922/#1112/#1147); several Discord users hit it the same day. Support emailed from javier@nexusgrowthpartner.co (thread 1a19cb4fc25eda1f); replies take a few business days. No support in Discord (beware the fake "Support Desk" scam server).
- **Workaround:** Sync.so direct for lip-sync (free trial: 3×15s, sync-3, API; paid plan needed to remove watermark) + ElevenLabs Starter for the voice clone. Lesson: vet billing reliability (GitHub/Reddit/forums) before recommending any paid tool.
- Need raw Mike footage without burned-in captions
- Does Mike have a written placement guarantee?

## Budget
~$2 voice clone + ~$2/ad lip-sync + hooks ≈ $15–20 for 5 ads; $30 covers redos.

# Round 2: variations of the winners (started 28 Nov 2026)

Goal: new ads made as variations of the two winning Round 1 ads, same AI-Mike pipeline and rules as above.

## Decisions
- **References (Javi, 28 Nov): Zane "5 reasons" (`voice-segments/ad1.json`) and Sultana "Teacher" (`voice-segments/ad3.json`).** No other ad is a base.
  - **Zane:** best lead quality (£19.80 per $500+ lead, £22 per booked call, 5–27 Nov), but people drop early (avg watch 3s, ThruPlay 4.6%). Keep the body, fix the first 3 seconds.
  - **Sultana:** most volume and best watch time (ThruPlay 8.7%), but tiring (link CTR 3.69% → 3.14% → 2.91% over 3 weeks, CPM rising). Same teacher / keep-your-job story, fresh hooks.
- Jason, James and Jay are losers (Jason £36 lifetime, 0 leads; James and Jay already paused).
- Hooks are written as standalone first sentences so only the hook gets rendered and spliced onto the existing take (~$0.30 per hook swap vs ~$2.40 per full ad).
- **Spend (Javi, 28 Nov): use up the $4.08 once the scripts are approved: 4 hook swaps + 1 full ad.** The rest waits for Mike's top-up. Kling ai-avatar v2 standard is still $0.0562/s (checked 28 Nov).
- **Direction change (Javi, 28 Nov): 3–4 new ads with NEW students/themes, built on the winners' DNA, not more versions of the same stories.** Keep the live winners running alongside. The 6 variations in `round2-scripts.md` are shelved as backup. Proposed: Sam (bricklayer) and Kai (customer care) on Sultana DNA, Mike's own "burned by courses" story, James (cold caller) on Zane DNA → `round3-new-stories.md`. **Javi approved these 4 (28 Nov). Sam gets the $4 first;** the other 3 wait for Mike's top-up.
- **Facts confirmed (Javi, 28 Nov):** all of Mike's open questions (Sam placed + $8k, Kai's name and job, James's numbers, Mike's own story, students OK being named, 45 days) are already confirmed. Scripts in `round3-new-stories.md` are approved as written. Sam build started 28 Nov.
- **Sam built (28 Nov):** `~/.rsa/ad-renders/r3-sam-final.mp4` (+ `-4x5`, `-sheet.png`), 37.9s, -13.8 LUFS, Kling once, face stable, Astra approved r2. Config `templates/ads/r3-sam.json`; the proof chip gained optional `top`/`size`. fal spent $2.87 (voice $0.09, Kling $2.18, music $0.60), **$1.20 left**. Round 1 music `r-pulse2-0.mp3` was lost and regenerated from the same prompt (10–40s section). Waiting on Javi's review.
- **Javi's Sam review (28 Nov):** script read is "a lot better". Fixes: (1) no proof chip under the hook title on the opening frames, (2) no two cards back to back: after a card, go back to Mike's face (the "I'm not some special person" quote card is cut). Apply both to Kai, Mike and James too. **Keep the tight head-and-shoulders framing**: it's the look that's been getting sales, and it hides the hands.
- **Model check (28 Nov, `research-models-2026-11.md`):** nothing clearly beats Kling ai-avatar v2 standard + MiniMax 2.8. The only candidate is HeyGen Avatar 6 Turbo on fal ($0.05/s, native 1080p, released 17 Nov), with no head-to-head against Kling and a risk of looking hyped. An optional A/B costs ~$0.75–2.25 and needs Mike's written OK (HeyGen terms).
- **New-model testing (Javi, 28 Nov): test newer models once fal is topped up, as a way to find improvements, not because newer means better.** Plan: `model-test-plan.md`. Stage 1 is a blind lab test (15s per model, same still + Sam audio, ~$6 total); stage 2 runs the winner against Kling in Meta on the same script. First test: C1 HeyGen Avatar 6 Turbo ($0.75). Mike's written OK is needed first (HeyGen/ElevenLabs terms).
- **Sam Meta draft blocked (28 Nov):** the MCP can't read the AI disclosure or Sultana's URL parameters. Waiting on Javi to read both off "2 | Sultana | Teacher". Sam will be "3 | Sam | Bricklayer", PAUSED, enhancements off. Someone left an unpublished creative swap on "4 | Jason | Day off": don't "publish all".
- Voice clone `Voice0e36c0e41793649005` still works (test 28 Nov: `~/.rsa/ad-renders/voice/r3-voice-test.mp3`), so no reclone needed.
- **Never group RSA with courses (Javi, 28 Nov):** say "placement is something courses don't do", never "most courses" or "another course".
- Data sources: live Meta API + Convex `applications` (utm_content = ad ID) joined to GHL calendar events. Birdy has no RSA client; Close MCP is on another org.

## Checklist
- [x] Fresh winners pull with lead quality (28 Nov)
- [ ] 6 scripts (Zane 2 hook swaps + 1 new angle, Sultana the same) via ad-script skill, both graders → `round2-scripts.md`, `voice-segments/r2-*.json`
- [ ] Javi approves the scripts
- [ ] Voice test (the MiniMax clone may have expired; recloning costs $1.50) + 5s Kling price/splice test
- [ ] Renders + edits, Astra review, Javi approves
- [ ] Upload as drafts in Meta, Javi publishes

## Blockers
- **RESOLVED 30 Nov:** fal was topped up. Model tests still wait on Mike's written consent.
- **Kai, Mike, James built (30 Nov):** `~/.rsa/ad-renders/r3-{kai,mike,james}-final.mp4` (+ `-4x5`, `-sheet.png`), 32.7s / 41.7s / 42.7s, -13.7 to -14.0 LUFS. Kling ran once each and the faces held. Configs `templates/ads/r3-{kai,mike,james}.json`. Javi's Sam rules applied: no frame-1 chips, a face between every pair of cards, Sam's framing. Mike: "all my savings" and "not a course / a placement" became titles over his face, and Zane's thumbnail was dropped (no student photos). Astra r2: approved with notes (minor: short card openers, some 0.15–0.28s caption flashes on fast speech, same as Sam). fal spent $7.01; balance $44.19.
- **Javi's review (30 Nov):**
  - **Kai:** perfect.
  - **Mike:** fix the garbled "other way around" line (make it fluid, no breath pause), add Zane's photo, and simplify the green "coachable? PLACED" graphic.
  - **James:** fix the "$6,700" stutter and the mouth glitch on "one to two thousand", give "dialling all day." a finished tone before "Third", add James's photo, and the same graphic fix as Mike.
  - **All four:** the CTA "TRAINED + PLACED · NEXT 45 DAYS" goes on one line.
  - **Standing pacing rule:** fluid within a sentence, clear closure between numbered points.
  - **Photos are back in (Javi):** inside existing cards only. Mike had removed student photos on 3 Nov.
  - **Fixes done (30 Nov):** Mike and James each got a new voice and one Kling take, plus the photos and the plain "COACHABLE? / YOU GET PLACED." title. The CTA is on one line in all four. Old finals are in `~/.rsa/ad-renders/.backup-r3-v1/`. Astra approved; the audio was checked by machine only. fal spent $4.97, $39.22 left. Javi: "these ads are perfect", but Zane's photo looked scary, so a fix worker is swapping in a frame from his video.
- **Meta (30 Nov):**
  - Javi says the AI disclosure is sorted. Copy the URL parameters from the live ads.
  - An upload worker is creating "5 | Sam", "6 | Kai", "7 | Mike", "8 | James" PAUSED in ad set 120253611975220134.
  - Live, last 14 days: Sultana £1,165, 96 leads, £12.14 CPL (CTR falling). Zane £594, 52 leads, £11.42. Jason £5.66, 0 leads.
  - Recommendation: keep Zane + Sultana on, turn Jason off.
  - **Uploaded (30 Nov) as unpublished PAUSED drafts:** the account is in draft mode, so Javi publishes them.
    - Sam 120253928711640134, Kai 120253928714520134, Mike 120253928715690134, James 120253928715740134.
    - URL params, rebuilt from Convex leads: `utm_medium=paid&utm_source={{site_source_name}}&utm_id={{campaign.id}}&utm_content={{ad.id}}&utm_term={{adset.id}}&utm_campaign={{campaign.id}}`.
    - Enhancements are off. AI disclosure left unset (Javi: sorted). 9:16 only, like Sultana.
    - Jason's stray draft is still in the campaign: publish only the 4.
  - **Published 30 Nov (Javi asked):** only the 4 new ads, kept PAUSED. They're in Meta review ("in process"). Jason's stray draft wasn't published.
  - On/off proposal for Javi: on = Zane, Sultana, Sam, Kai, Mike, James; off = Jason.
  - **Applied 30 Nov (Javi: yes):** Jason paused. Sam, Kai, Mike and James set ACTIVE; they deliver once Meta's review passes. Zane and Sultana unchanged.
  - **Next:** a day 3–4 check (about 3–4 Dec). If any new ad has spent under about £20, move the new ones to a test ad set. Judge on cost per $500+ lead and booked calls.
- **Fix round done (30 Nov):**
  - **Mike:** re-voiced the line as "Now I do it the other way around, and I build relationships with the companies first." (one segment, max pause 0.1s; the old line had a 0.53s breath gap).
  - **James:** re-voiced the 1-2K/$6,700 line (the old one was squeezed to 0.08s pauses and rushed "$6,700"; now 0.15s) and "Second… instead of dialling all day." (now ends on a full stop). Gaps between the numbered points are now 0.35 / 0.45 / 0.35s.
  - **Kling:** one new full take each, in `~/.rsa/ad-renders/r3-{mike,james}-fix1-kling/`. The rest of the audio reuses the old segments byte for byte. Faces checked at 2 fps and at 10 fps on the changed spots.
  - **Photos:** `~/.rsa/ad-media/proof/zane-face.jpg` (thumbnail crop, no text) and `james-face.jpg` (YouTube 2:08). They sit inside the existing stat cards through the new screen item `{ "t": "photo" }`.
  - **Coachable graphic:** now a plain white title "COACHABLE? / YOU GET PLACED." on Mike and James. Kai and Sam are unchanged.
  - **CTA:** subs of 34 characters or fewer stay on one line in `html.ts`. Round 1's longer subs still wrap.
  - **Kai and Sam:** re-rendered for the CTA only.
  - **Backups:** old finals are in `~/.rsa/ad-renders/.backup-r3-v1/`.
  - **fal:** spent $4.97, $39.22 left.
  - **Review:** Astra r1 approved with notes. Its one note: nobody has listened by ear yet, since the audio was checked with Whisper, pause and pitch measurements. Not committed. Waiting on Javi's review.

## Open
- Lead quality isn't tracked: `qualified` is hardcoded in `convex/http.ts:280`, and shows and closes are never marked in GHL.
