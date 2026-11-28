# Background music for the AI Mike ads

Research only, 2026-11-03. Each claim is tagged **[data]**, **[terms]** (a licence page) or **[opinion]** (a practitioner view or my own judgement).

## The answer

- **Use music.** Put a continuous, low, steady bed under every ad by default, as in Mike's winners. Run one ad with no music as an A/B test, since "jay" and "home vid" won without it.
- **Style:** warm and understated, with no melody. Soft felt piano or Rhodes chords over a muted pulse. 88–96 BPM, major or neutral mood, flat energy from the first frame to the last. No vocals, no build, no drop, no risers, no "epic" strings and no trap beat.
- **Of the three beds already tested:** pick the lo-fi piano or the electronic pulse; prompt A below combines the two. Drop the ambient pads: with no pulse they feel sleepy, like meditation music.
- **Level:** the bed sits **18 dB under the voice** while Mike talks (range 16–20). With the voice at −14 LUFS, the bed measures about −32 LUFS on its own. It starts at full level on frame 1 (no fade-in), holds steady and fades out about 1s after the last word.
- **Licensing, safest route:** for a free option with zero doubt, use **Meta Sound Collection**. It is cleared for ads, on Facebook and Instagram only. For a human-made library, use **Artlist Pro** or **Epidemic Sound Pro**, which cover paid ads and client work. To keep using **ElevenLabs Music**, first check which plan made the beds. Creator and Pro are "For Individual Use Only"; Scale (companies under 10 staff) and Business (under 50) clearly cover a company.

## 1. Music or no music?

- **Meta:** "over 75% of Reels views on Instagram include sound." Meta says to add audio: voiceover, music, ASMR or sound effects. [data, Meta] ([Meta for Developers, 2024](https://developers.facebook.com/blog/post/2024/11/07/unlock-the-power-of-reel-ads/))
- **Meta:** Reels ads with **music and voice-over** scored +15 points higher on "positive response" (relevance, likeability, purchase intent, authenticity) than ads **without sound**. [data, Meta, 2023] Caveat: it compares against silence, not against voice only, so it doesn't settle "voice only vs voice + music". ([Social Media Today](https://www.socialmediatoday.com/news/meta-reels-ad-options-simplified-music-tool-promotion/653410/), [Booyah summary](https://www.booyah.com/blog/why-you-should-use-creative-designed-specifically-for-reels/))
- **Nielsen, more than 600 TV ads:** ads with music scored higher on creativity, empathy, emotive power and information power. Plain background music helped information power most. [data, but TV and 2015] ([Nielsen](https://www.nielsen.com/insights/2015/i-second-that-emotion-the-emotive-power-of-music-in-advertising/))
- **No public controlled test** compares voice only with voice + music for lead-gen talking-head ads on Meta. The closest Meta experiment (Insign × Acrylic) compared artist tracks with a royalty-free track and had no "no music" version. [data, gap] ([Insign](https://www.insign.us/topics/how-music-shapes-video-ad-performance-insights-from-a-meta-experiment))
- **Mike's own account is the best evidence here:** most winners have a bed about 16 dB under the voice. "jay" and "home vid" won with little or no music, both lo-fi selfie formats. [data, internal] (`ai-ads/winners-breakdown.md`, `ai-ads/edit-style.md`)
- **Does music make an AI voice sound more or less real?** No modern study tests this. An old IBM patent describes using low noise, music or reverb to mask glitches in synthetic speech. Recent TTS research works the other way, keeping music out of the voice. [data, weak] ([IBM patent US20040102975](https://patents.justia.com/patent/20040102975), [arXiv 2103.03049](https://arxiv.org/pdf/2103.03049))
  - **My view [opinion]:** a quiet bed plus room tone helps. It covers the seams between TTS segments and the over-clean, airless sound of TTS. A loud or busy bed does the opposite: it makes the ad read as a "faceless AI video". Check the voice alone first, as `research-realism-sol.md` says.

## 2. Genre, tempo, energy, instruments

- **No lyrics:** lyrics hurt comprehension and verbal memory. Instrumental lo-fi showed no reliable effect. Speech recognition is worst over music with vocals. Familiar music distracts more than unfamiliar music. [data, lab studies, not ads] ([PMC10162369](https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/), [Journal of Cognition](https://journalofcognition.org/articles/273))
  - **What it means here:** no vocals, vocal chops or recognisable songs. That is also one more reason to drop "Marathon".
- **Sparse texture:** keep the bed sparse, with sustained pads or gentle piano and no busy percussion. Nothing in it should pull attention from the speech. [opinion, music libraries and tool blogs] ([fluxnote](https://fluxnote.io/guides/faceless-shorts-music-selection-guide-2026), [RouteNote BPM guide](https://licensing.routenote.com/blog/?p=8778))
- **Tempo:** the blogs suggest 60–80 BPM for talking heads, without test data. [opinion] I'd go **88–96 BPM**. These ads cut about 1.6 times per 10s and use kinetic titles, so 60–80 BPM would drag and sound sad. [opinion, mine]
- **Mood, for this offer [opinion, mine]:** it has to sound like a credible career move, not a "get rich" pitch.
  - **Use:** warm, steady, slightly hopeful, major or neutral key.
  - **Avoid:** sad minor piano (sob story), inspirational piano with strings and a big build (the guru-ad cliché), trap or hype beats, risers and drops, cinematic hits, ticking-clock suspense, and anything with a hook you'd hum.
- **Shape:** flat energy start to finish, so it sits under any cut and never peaks against a line.

## 3. Mix

- **Level:** measured on Mike's top spender ("5 reasons"), the bed sits **about 16 dB under the voice** [data, internal]. Practitioner ranges run from 10–20 dB to 18–24 dB under speech [opinion] ([nemovideo](https://www.nemovideo.com/blog/ai-video-editing/how-to-balance-voiceover-and-background-music), [overseeros](https://www.overseeros.com/blog/background-music-volume-under-voiceover)).
  - **Recommendation:** −18 dB. If the TTS seams are audible, try −16.
  - **Earlier notes:** `research-realism.md` says −22 to −26 dB, which is quieter than the winners. It was probably a fader or peak figure, so use the loudness difference instead.
  - **How to measure:** compare integrated LUFS with `ffmpeg -i bed.wav -af ebur128 -f null -`. Voice at −14 to −16 LUFS means the bed alone at about −32 to −34 LUFS.
- **Ducking:** with a bed this low, keep a fixed level and add light ducking at most (3–4 dB, about 50 ms attack, about 400 ms release). For timed ads, set levels by hand rather than with auto-ducking. [opinion] ([nemovideo](https://www.nemovideo.com/blog/ai-video-editing/how-to-balance-voiceover-and-background-music))
- **EQ the bed, not the voice:** cut below about 60 Hz on the bed (the voice already has an 80 Hz high-pass). Dip the bed 3 dB around 2–4 kHz, the band where words are understood. [opinion, standard mixing practice]
- **By section [opinion, mine]:**
  - **Hook (0–3s):** music at full bed level from frame 1, with no fade-in. A fade-in reads as "produced".
  - **Proof cards:** keep the same level. A small lift (+2 dB) only during pauses with no speech.
  - **CTA:** keep the bed under the CTA and fade it out about 1s after the last word. Don't swell into the CTA, which is a guru tell. Optional test: cut the music on the final CTA line for emphasis.
- **Jeremy's SOPs:** "Subtle background music (20-30% volume)" and "don't let it overpower your voice". [opinion, SOP] 20–30% on an editor's volume slider is roughly −10 to −14 dB of gain on the music track. That is not the same as dB under the voice, so use the 16–20 dB difference above.

## 4. Licensing for paid Meta ads

| Source | Safe for Mike's paid FB/IG ads? | What the terms say |
|---|---|---|
| **Meta Sound Collection** | **Yes**, on Meta only | Free, royalty-free, "can be used for commercial purposes like ads". Scope is limited to Meta's products. [terms, from a secondary copy of the Instagram Help page; the primary page wouldn't load] ([Soundstripe](https://www.soundstripe.com/blogs/royalty-free-music-for-instagram-ads), [usethirdchair](https://usethirdchair.com/blog/meta-sound-collection-explained-for-brands-and-rights-holders)). Not the same as Instagram's in-app music picker, which is personal and non-commercial. |
| **Artlist** | **Yes, on Pro** | The Pro licence lists "Client work, Paid ads". The Social licence bars paid media. [terms] ([Artlist pricing](https://artlist.io/page/pricing), [Social licence PDF](https://help-center.artlist.io/media/g2tebxpm/social-license-06242024.pdf)) |
| **Epidemic Sound** | **Yes, on Pro** | Pro covers ads "as long as it's an online campaign and you're not a major corporation or publisher, or government entity". Creator is personal use only. [terms] ([Epidemic Pro](https://www.epidemicsound.com/our-plans/pro-plan)) |
| **ElevenLabs Music** | **Yes, depending on the plan** | Terms updated 2026-10-09. All paid plans allow "all online and offline commercial use" except film, TV, radio and studio games. **Eligibility:** Creator and Pro are "For Individual Use Only" (not defined), Scale is for entities under 10 staff, Business under 50. Free has no downloads and requires attribution. Output keeps the terms of the plan it was made on. You must review output for clearance. [terms] ([Eleven Music terms](https://elevenlabs.io/eleven-music-model-specific-terms)) **Action:** check which plan made the three test beds. If it's Creator or Pro, regenerate on Scale or confirm with ElevenLabs before spending. |
| **YouTube Audio Library** | **No** | Licensed for YouTube videos. Some tracks are CC BY and need attribution, checked track by track. [terms, secondary] ([LicenseOrg](https://licenseorg.com/guide/music-audio/youtube-audio-library)) Note: Jeremy's VSL SOP lists it as a source, but it isn't safe for FB ads. |
| **Pixabay** | **Risky** | The licence allows free commercial use and edits. It warns that some content "may be subject to additional intellectual property rights", and checking is your job. [terms] ([Pixabay licence](https://pixabay.com/service/license-summary/)) |
| **Suno** | **Unclear** | Paid plans reportedly give commercial rights, but the terms have been shifting since the Warner deal (Nov 2025). Primary terms not checked. [secondary] ([Music in Africa](https://www.musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership)) |
| **Udio** | **No** | Downloads have been disabled since the UMG settlement (Oct 2025). [news] ([Digital Music News](https://www.digitalmusicnews.com/2025/10/31/udio-umg-deal-downloads-resumed-48-hours/)) |
| **Stable Audio** | **Probably, on paid tiers** | Commercial use on paid tiers. Ad use is claimed but not confirmed in the primary terms. [secondary] ([Stability licence](https://stability.ai/license), [Dynamoi](https://dynamoi.com/learn/ai-music-distribution/can-i-distribute-stable-audio-commercially)) |

**Also from Jeremy (Hammer Them):** "do not use copyrighted music when organically posting them, otherwise you won't be able to use the content via paid engagement campaigns." This applies if Mike posts and then boosts. [SOP] (`/Users/javilopez/Downloads/Nexus/3. KNOWLEDGE BASE /ad-strategies/hammer-them-ad-strategy.md` L135, L309)

## 5. Jeremy Haynes

The knowledge base has no detailed Jeremy guidance on music genre or mix. What it does say:

- **Ad SOP:** "Music - Subtle background music (20-30% volume)". The checklist includes "Add subtle background music". (`.../3. KNOWLEDGE BASE /PDF"s/Notion-SOPs/ad_sop/1_Creating_the_Ad/06_editing_and_visual_design.md` L15, L21)
- **VSL SOP:** "Add background music to set the tone. Keep it subtle (20-30% volume). Use royalty-free music (Epidemic Sound, Artlist, or YouTube Audio Library)". (`.../vsl_sop/1_Making_the_VSL/05_editing_and_optimization.md` L162-166)
- **VSL production SOP:** "Use music (sparingly)… don't let it overpower your voice." (`.../vsl_sop/1_Making_the_VSL/04_production_and_recording.md` L233-235)
- **Hammer Them:** no copyrighted music in organic posts (see section 4).
- **Caveat:** the Notion SOPs read like summaries, not Jeremy's transcripts. The ad-script skill also lists "music" under "Not found in source" (`~/.claude/skills/ad-script/reference/jeremy-vsl.md` L243).

## ElevenLabs Music prompts (instrumental, 46s)

Set the length to 46s (`music_length_ms: 46000` in the API) and turn instrumental on. Mix each at **−18 dB under the voice**.

**A. Warm keys + pulse (recommended)**
> Instrumental background bed for a spoken-word video ad, 46 seconds, 92 BPM, D major. Soft felt piano and warm Rhodes playing a simple four-chord progression in long sustained chords. Muted soft kick on beats 1 and 3, a quiet shaker, and a round, warm sub bass. No lead melody, no vocals, no build, no drop, no risers, no fills. Constant low energy from the first second to the last, mellow and dry, uncluttered midrange to leave space for a voice. Calm, credible and quietly optimistic. Ends cleanly on the home chord at 46 seconds.

**B. Minimal electronic pulse**
> Instrumental underscore for a talking-head video, 46 seconds, 96 BPM, neutral mood leaning hopeful. A steady muted synth pluck pulsing in eighth notes, a soft analog pad holding two chords, a gentle sub bass and a very light, soft kick. No melody, no vocals, no arpeggio runs, no drops, no risers, no cinematic hits. Even, unchanging energy throughout, subtle and modern, not techy or dramatic. Sits far in the background under speech. Ends with a short natural decay at 46 seconds.

**C. Organic, muted guitar**
> Instrumental background music for a documentary-style interview, 46 seconds, 88 BPM, G major. A clean electric guitar playing a soft, repeating fingerpicked pattern with a muted tone, a warm low pad underneath, a light brushed snare and a soft bass. No lead melody, no vocals, no strings swell, no build or climax. Intimate, honest and steady, like a real person telling their story. Consistent volume start to finish, leaving room for a voice in the midrange. Ends gently at 46 seconds.

**Before you use any of them:** listen at −18 dB under the real voice on a phone speaker. Reject any take that has a hummable melody, a swell or a change of energy.

## Sources

- Meta: [Unlock the power of Reels ads](https://developers.facebook.com/blog/post/2024/11/07/unlock-the-power-of-reel-ads/); +15-point stat via [Social Media Today](https://www.socialmediatoday.com/news/meta-reels-ad-options-simplified-music-tool-promotion/653410/) and [Booyah](https://www.booyah.com/blog/why-you-should-use-creative-designed-specifically-for-reels/); Sound Collection for Reels ads, [Music Business Worldwide (2022)](https://musicbusinessworldwide.com/meta-offers-royalty-free-music-library-to-instagram-reels-advertisers)
- Studies: [Nielsen 2015](https://www.nielsen.com/insights/2015/i-second-that-emotion-the-emotive-power-of-music-in-advertising/); [lyrics vs instrumental, PMC10162369](https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/); [Journal of Cognition](https://journalofcognition.org/articles/273); [Insign Meta music experiment](https://www.insign.us/topics/how-music-shapes-video-ad-performance-insights-from-a-meta-experiment); [IBM masking patent](https://patents.justia.com/patent/20040102975)
- Mix and style (practitioner): [nemovideo](https://www.nemovideo.com/blog/ai-video-editing/how-to-balance-voiceover-and-background-music); [overseeros](https://www.overseeros.com/blog/background-music-volume-under-voiceover); [fluxnote](https://fluxnote.io/guides/faceless-shorts-music-selection-guide-2026); [RouteNote BPM](https://licensing.routenote.com/blog/?p=8778)
- Licences: [Eleven Music terms](https://elevenlabs.io/eleven-music-model-specific-terms); [Artlist pricing](https://artlist.io/page/pricing); [Artlist Social licence](https://help-center.artlist.io/media/g2tebxpm/social-license-06242024.pdf); [Epidemic Pro](https://www.epidemicsound.com/our-plans/pro-plan); [Pixabay](https://pixabay.com/service/license-summary/); [Stability licence](https://stability.ai/license); [Suno/WMG](https://www.musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership); [Udio/UMG](https://www.digitalmusicnews.com/2025/10/31/udio-umg-deal-downloads-resumed-48-hours/); [YouTube Audio Library](https://licenseorg.com/guide/music-audio/youtube-audio-library); Sound Collection scope via [Soundstripe](https://www.soundstripe.com/blogs/royalty-free-music-for-instagram-ads) and [usethirdchair](https://usethirdchair.com/blog/meta-sound-collection-explained-for-brands-and-rights-holders)
- Internal: `ai-ads/winners-breakdown.md`, `ai-ads/edit-style.md`, `ai-ads/research-realism.md` §4, `ai-ads/research-realism-sol.md` L115; Jeremy SOP paths in section 5.
- **Not verified at the source:** Meta's Sound Collection terms page and Instagram Help page (both failed to load); the Epidemic Sound help article (403); Suno's and Stable Audio's current terms.
