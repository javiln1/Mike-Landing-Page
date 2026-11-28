# Mike Round 2: variations of the two winning AI-Mike ads (28 Nov 2026)

**All 6 pass both graders** (Opus 8.3–8.8, GPT-6.2-Astra 9.3–9.6), after one fix round. These are scripts only: nothing has been rendered, no fal calls were made and nothing changed in Meta.

## Scorecard

| Ad | Hook (spoken) | Opus r1 → r2 | Astra r1 → r2 | Result | Note |
|---|---|---|---|---|---|
| **Z2-A** · Zane, hook swap | "Salespeople, here's five reasons to go remote, and most courses skip the fifth one." | 7.7 → 8.4 | 8.1 → 9.3 | PASS | Hook rewritten in r1 |
| **Z2-B** · Zane, hook swap | "If you can close deals over the phone, here's five reasons to go remote." | 8.5 → 8.3 | 9.1 → 9.3 | PASS | Lead-quality hedge |
| **Z2-C** · Zane, new angle | "If you're in sales, the remote roles I place people in aren't on LinkedIn or Indeed." | 8.6 → 8.8 | 9.5 → 9.6 | PASS | Strongest of the set |
| **S2-A** · Sultana, hook swap | "Teachers, you don't have to quit your job to build a second income." | 7.9 → 8.3 | 8.5 → 9.3 | PASS | Control for S2-B |
| **S2-B** · Sultana, hook swap | "If you love teaching but not the pay, you don't have to choose." | 8.5 → 8.7 | 9.0 → 9.5 | PASS | Both graders' Sultana pick |
| **S2-C** · Sultana, new angle | "If you're a teacher, you're already better at sales than you think." | 8.2 → 8.6 | 9.0 → 9.4 | PASS | First-frame chip fixed |

<details><summary>Dropped hooks (r1)</summary>

- **Z2-A r1:** "Salespeople, here's five reasons to stop selling on someone else's clock." Failed both graders. The hook promised control over your time, but the body's big reason is placement (hard rule 4). Opus also called it a stock freedom claim.
- **S2-A r1:** "You don't have to quit teaching, or any nine-to-five, to build a second income." Failed on length (Astra) and on saying "don't quit" three times (Opus). Its wording also read like an audience definition dropped into the middle of the sentence.

</details>

**Length at 2.9 words/s, and shipped.** The live edits are sped up after the render: Zane's 155 words ship at 42.0 s and Sultana's 183 words at 48.2 s. The hook swaps keep the live bodies, so at 2.9 words/s they're over 45 s, the same as the live ads. Shipped, all six come in under 45 s.

| Ad | Spoken words | Hook | At 2.9 w/s | Shipped (measured live rate) |
|---|---|---|---|---|
| Z2-A | 154 | 14 w · 4.8 s | 53 s | ≈ 42 s |
| Z2-B | 154 | 14 w · 4.8 s | 53 s | ≈ 42 s |
| Z2-C | 130 | 16 w · 5.5 s | 44.8 s | ≈ 35 s |
| S2-A | 163 | 13 w · 4.5 s | 56 s | ≈ 43 s (live is 48.2 s) |
| S2-B | 163 | 13 w · 4.5 s | 56 s | ≈ 43 s |
| S2-C | 126 | 12 w · 4.1 s | 43.4 s | ≈ 33 s |

---

## The scripts

Every hook is one standalone first sentence ending at a clean sentence break, so production renders only the hook and splices it onto the existing take. Spoken lines are also saved in `voice-segments/r2-*.json`: `[text, gap_after, max_pause?]`, the same shape as `voice-segments/ad1.json` and `ad3.json`, so `voice_build.py --segments` can read them.

### Z2-A: Most courses skip the fifth (Zane hook swap)

**What changed and why:** the live Zane ad loses people in the first 3 s: average watch is 3 s, ThruPlay 4.6% and link CTR 1.66%. Its frame 1 is a slow conditional plus a listicle promise, and it shows no proof. This version opens on a one-word call-out ("Salespeople,"). It then opens a loop on the fifth reason, which the body already pays off ("And the fifth one, the big one, is placement… you don't need another course"), so viewers have a reason to stay past the list. Zane's result moves to frame 1, the way Sultana's outcome title does in the ad with twice the watch time. The body that books the best calls (£22 per booked call) is unchanged.

Tags: Hook type: Label (Hormozi, secondary) + listicle with an open loop | Awareness: problem-aware | Sophistication: stage 4 | Strategy: standard DR, hook test on a live winner | Reason: go remote from a 9-5 sales job, with placement as the big one | Format: Classic Talking Head + cards | Length: 154 words ≈ 53 s at 2.9 w/s (≈ 42 s shipped)

```
HOOK (0-4.8 s)  new render, spliced onto the live Zane take
  First frame: Mike to camera + Zane's real YouTube thumbnail card, chip "ZANE: $1,500/MO → $9,000 IN ONE MONTH"
  On-screen text: "9-5 SALESPEOPLE:" / "5 REASONS TO GO REMOTE" → at "most courses": "#5 IS THE ONE COURSES SKIP"
  Spoken: "Salespeople, here's five reasons to go remote, and most courses skip the fifth one."
BODY + CTA  live take, unchanged
CTA on-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["Salespeople, here's five reasons to go remote, and most courses skip the fifth one.", 0.25],
 ["My student Zane made the switch and went from making fifteen hundred dollars a month in his old sales job to making nine thousand.", 0.3, 0.08],
 ["First, you can work from anywhere. Second, you set your own hours. Third, you get paid for what you close, not for looking busy. Fourth, you're not fighting three people for the same week off in August.", 0.25],
 ["And the fifth one, the big one, is placement.", 0.35],
 ["If you already know how to sell, you don't need another course. You just need to get in front of the right companies.", 0.25],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0.0]
]
```

**Grades:** Opus 8.4 (hook 8, compliance 9) · Astra 9.3 (hook 9, compliance 9) · PASS

### Z2-B: Close on the phone (Zane hook swap)

**What changed and why:** this is the same first-3 s fix, built on the call-out of the account's best-quality ad (brown top 1, 58 booked calls: "If you can sell over the phone…"). It names a skill instead of a topic, which filters for working closers and protects the £19.80 cost per $500+ lead. It's also 1 word shorter than the live hook. "9-5" goes on screen to filter out people who already sell remotely.

Tags: Hook type: skill-stack conditional (Hormozi Conditionals, secondary; brown top 1 pattern) | Awareness: problem-aware | Sophistication: stage 4 | Strategy: standard DR, hook test | Reason: as Z2-A | Format: Classic Talking Head + cards | Length: 154 words ≈ 53 s at 2.9 w/s (≈ 42 s shipped)

```
HOOK (0-4.8 s)
  First frame: Mike + Zane thumbnail card, chip "ZANE: $1,500/MO → $9,000 IN ONE MONTH"
  On-screen text: "CLOSE DEALS BY PHONE IN A 9-5?" → at "five reasons": "5 REASONS TO GO REMOTE"
  Spoken: "If you can close deals over the phone, here's five reasons to go remote."
BODY + CTA  live take, unchanged
```

```json
[
 ["If you can close deals over the phone, here's five reasons to go remote.", 0.25],
 ["My student Zane made the switch and went from making fifteen hundred dollars a month in his old sales job to making nine thousand.", 0.3, 0.08],
 ["First, you can work from anywhere. Second, you set your own hours. Third, you get paid for what you close, not for looking busy. Fourth, you're not fighting three people for the same week off in August.", 0.25],
 ["And the fifth one, the big one, is placement.", 0.35],
 ["If you already know how to sell, you don't need another course. You just need to get in front of the right companies.", 0.25],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0.0]
]
```

**Grades:** Opus 8.3 (hook 8, compliance 9) · Astra 9.3 (hook 9, compliance 9) · PASS

### Z2-C: Not on LinkedIn (Zane new angle)

**What changed and why:** this is a new reason, not a reworded hook. The roles Mike fills aren't posted anywhere, so placement is the whole point, and courses skip it. It keeps the same promise (placement), the same proof (Zane) and the same sales-job call-out that gives Zane the best lead quality. Zane's real backstory proves the point: he spent his savings on another mentor who never placed him. The hook is a curiosity reveal that works with the sound off, which goes straight at the 3 s drop-off. The ad is 130 words, the shortest Zane ad yet.

Tags: Hook type: hidden truth (swipe file A) + call-out | Awareness: solution-aware | Sophistication: stage 4, leads with the mechanism | Strategy: standard DR | Reason: access; the roles are filled through relationships, so placement is what you need | Format: Talking Head + cards, short case study | Length: 130 words ≈ 44.8 s at 2.9 w/s (≈ 35 s shipped)

```
HOOK (0-5.5 s)
  First frame: Mike to camera, big text, no logos
  On-screen text: "SALESPEOPLE:" / "THESE REMOTE ROLES AREN'T ON LINKEDIN"
  Spoken: "If you're in sales, the remote roles I place people in aren't on LinkedIn or Indeed."
BODY
  [Mike, push-in] "They're filled through people like me, who have relationships with the companies that are hiring."
  [Zane thumbnail · "SPENT HIS SAVINGS · NEVER PLACED"] "My student Zane was stuck in a sales job, and he'd spent his savings on another mentor who never placed him."
  [card "TRAINED → PLACED · $9,000 IN ONE MONTH"] "So I trained him, then I placed him, and he went from making fifteen hundred dollars a month to making nine thousand."
  [Mike, beat · "COURSES DON'T DO THIS"] "And placement is something courses don't do."
  [cards "COACHABLE?" → "PLACED WITH COMPANIES I WORK WITH" → "ROLE DOESN'T WORK OUT? NEXT ONE."] placement line
CTA  "Click the link below…" | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you're in sales, the remote roles I place people in aren't on LinkedIn or Indeed.", 0.3],
 ["They're filled through people like me, who have relationships with the companies that are hiring.", 0.3],
 ["My student Zane was stuck in a sales job, and he'd spent his savings on another mentor who never placed him.", 0.3],
 ["So I trained him, then I placed him, and he went from making fifteen hundred dollars a month to making nine thousand.", 0.3, 0.08],
 ["And placement is something courses don't do.", 0.35],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0.0]
]
```

**Grades:** Opus 8.8 (hook 8, compliance 9) · Astra 9.6 (hook 10, compliance 9) · PASS

### S2-A: You don't have to quit (Sultana hook swap)

**What changed and why:** Sultana is tiring. Link CTR fell from 3.69% to 3.14% to 2.91% and CPM is rising, so the audience needs a new first line and a new first frame. This swap leads with the myth-bust from the old "quit 9-5" winner as a direct call-out to teachers. At 13 words it's half the length of the live 24-word hook. One existing segment is also cut from the take ("You don't have to quit your job to start."). That stops the point being made three times and brings the ad under 45 s shipped (live: 48.2 s). Treat it as the control for S2-B.

Tags: Hook type: Label + myth-bust (swipe file G) | Awareness: problem-aware | Sophistication: stage 3–4 | Strategy: standard DR, hook test on a fatiguing winner | Reason: a second income without quitting your job | Format: Talking Head + cards, case study | Length: 163 words ≈ 56 s at 2.9 w/s (≈ 43 s shipped)

```
HOOK (0-4.5 s)  new render, spliced onto the live Sultana take
  First frame: Mike to camera + chip "SULTANA · STILL TEACHING · +$5,000/MO"
  On-screen text: "TEACHERS + ANY 9-5:" / "YOU DON'T HAVE TO QUIT" / "TO BUILD A SECOND INCOME"
  Spoken: "Teachers, you don't have to quit your job to build a second income."
BODY  live take, minus the segment "You don't have to quit your job to start."
  (cut on the sentence break after "…on top of her salary.", covered by the +$5,000/month card)
CTA on-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["Teachers, you don't have to quit your job to build a second income.", 0.3],
 ["My student Sultana is a full-time teacher. She was marking books until late most nights, and she knew she'd be on the same pay next year as this year.", 0.3],
 ["And she didn't think she could build a second income without quitting her job.", 0.3],
 ["So she kept teaching and trained with me in her evenings and weekends until she was ready to take live calls, and then I placed her.", 0.25, 0.08],
 ["She picked it up fast, because teachers already know how to listen and read a room.", 0.3],
 ["Today she's still teaching, and she's making five thousand dollars a month on top of her salary.", 0.3],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.3 (hook 8, compliance 9) · Astra 9.3 (hook 9, compliance 9) · PASS

### S2-B: Love teaching, not the pay (Sultana hook swap)

**What changed and why:** this is a fresh emotional entry to the same keep-your-job story, a Jeremy circumstance opener only teachers feel. The body pays it off exactly ("still teaching… five thousand a month on top of her salary"). The viewer reaches the tension ("not the pay") in about 2.8 s, which suits the ad that already holds the best watch time. It has the same segment cut as S2-A (≈ 43 s shipped). Both graders' top Sultana pick.

Tags: Hook type: Circumstance opener (DRAC Part 2 §3) | Awareness: problem-aware | Sophistication: stage 3–4 (identification) | Strategy: standard DR, hook test | Reason: a second income without quitting your job | Format: Talking Head + cards, case study | Length: 163 words ≈ 56 s at 2.9 w/s (≈ 43 s shipped)

```
HOOK (0-4.5 s)
  First frame: Mike + chip "SULTANA · STILL TEACHING · +$5,000/MO"
  On-screen text: "LOVE TEACHING?" / "NOT THE PAY?" → at "choose": "YOU DON'T HAVE TO CHOOSE."
  Spoken: "If you love teaching but not the pay, you don't have to choose."
BODY + CTA  as S2-A (live take minus one segment)
```

```json
[
 ["If you love teaching but not the pay, you don't have to choose.", 0.3],
 ["My student Sultana is a full-time teacher. She was marking books until late most nights, and she knew she'd be on the same pay next year as this year.", 0.3],
 ["And she didn't think she could build a second income without quitting her job.", 0.3],
 ["So she kept teaching and trained with me in her evenings and weekends until she was ready to take live calls, and then I placed her.", 0.25, 0.08],
 ["She picked it up fast, because teachers already know how to listen and read a room.", 0.3],
 ["Today she's still teaching, and she's making five thousand dollars a month on top of her salary.", 0.3],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.7 (hook 9, compliance 9) · Astra 9.5 (hook 9, compliance 9) · PASS

### S2-C: Better at sales than you think (Sultana new angle)

**What changed and why:** this is a new reason. It answers "I'm not a salesperson," the main objection for a non-sales teacher audience, with Mike's own line that the best closers are the best listeners. The story stays the same (Sultana, still teaching, placed, $5,000 on top of her salary). It's a new body and a new opening for an audience tired of "the pay is fixed". The ad is 126 words, the shortest in the set.

Tags: Hook type: "You Already Know" opener adapted to identity (DRAC Part 2 §3) | Awareness: problem- to solution-aware | Sophistication: stage 4 (identification + a simple why) | Strategy: standard DR | Reason: you already have the skill that matters in sales | Format: Talking Head + cards, case study | Length: 126 words ≈ 43.4 s at 2.9 w/s (≈ 33 s shipped)

```
HOOK (0-4.1 s)
  First frame: Mike + chip "SULTANA · STILL TEACHING · +$5,000/MO"
  On-screen text: "TEACHERS:" / "YOU'RE BETTER AT SALES THAN YOU THINK"
  Spoken: "If you're a teacher, you're already better at sales than you think."
BODY
  [white card "NOT THE LOUDEST" → "THE BEST LISTENERS"] "The best closers aren't the loudest in the room, they're the best listeners."
  [Mike] "And teachers already know how to listen."
  [Sultana card] "My student Sultana is a full-time teacher, and she picked up sales fast."
  [card "EVENINGS + WEEKENDS → PLACED"] "She kept teaching, trained with me in her evenings and weekends, and then I placed her."
  [card "+$5,000/MONTH ON TOP OF HER SALARY"] "Today she's still teaching, and she's making five thousand dollars a month on top of her salary."
  [cards as Z2-C] placement line
CTA  "Click the link below…" | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you're a teacher, you're already better at sales than you think.", 0.3],
 ["The best closers aren't the loudest in the room, they're the best listeners.", 0.25],
 ["And teachers already know how to listen.", 0.3],
 ["My student Sultana is a full-time teacher, and she picked up sales fast.", 0.3],
 ["She kept teaching, trained with me in her evenings and weekends, and then I placed her.", 0.25, 0.08],
 ["Today she's still teaching, and she's making five thousand dollars a month on top of her salary.", 0.3],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.6 (hook 8, compliance 9) · Astra 9.4 (hook 9, compliance 9) · PASS

---

## Next steps

- [ ] Mike: confirm "placed in the next 45 days" (every CTA). The VSL says "90 days training, then I place you" (VSL 06:59), so Astra's set check fails funnel match until the two agree.
- [ ] Mike: confirm Sultana's $5,000/month on top of her salary is still current.
- [ ] Mike: confirm Zane and Sultana are OK with new AI-voiced lines. Z2-C newly says Zane "spent his savings on another mentor who never placed him" (his own words, testimonial 02:07 and 01:28).
- [ ] Javi: OK reusing the "Zane paid another mentor" story in Z2-C. It was cut from Ad 1 in Round 1.
- [ ] Javi: pick which run first. Graders' picks: Z2-A or Z2-B (they split), Z2-C, S2-B, S2-C, with S2-A as S2-B's control.
- [ ] Edit: render only the hook for Z2-A/B and S2-A/B and splice it at the first sentence break. For S2-A/B, also cut segment 6 ("You don't have to quit your job to start.") and cover the cut with the +$5,000 card.
- [ ] Edit: Z2-C and S2-C are full new takes (voice + Kling), cards as listed. Show no LinkedIn or Indeed logos, text only.

---

<details><summary>Meta copy per ad (primary text, headline, button)</summary>

**Z2-A** · Headline: Not a Course. A Placement. · Button: Learn More
> Salespeople, here are 5 reasons to go remote, and most courses skip the fifth.
> My student Zane went from $1,500 a month in his old sales job to $9,000 in one month.
> The fifth is placement. If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**Z2-B** · Headline: Close From Home. Get Placed. · Button: Learn More
> If you can close deals over the phone, here are 5 reasons to go remote.
> My student Zane went from $1,500 a month in his old sales job to $9,000 in one month.
> You don't need another course. You need to get in front of the right companies. If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**Z2-C** · Headline: Not on LinkedIn. Placed by Me. · Button: Learn More
> If you're in sales, the remote roles I place people in aren't on LinkedIn or Indeed.
> They're filled through people who have direct relationships with the companies hiring.
> My student Zane spent his savings on another mentor who never placed him. I trained him, placed him, and he went from $1,500 a month to $9,000 in one month.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**S2-A** · Headline: Keep Your Job. Get Placed. · Button: Learn More
> Teachers, you don't have to quit your job to build a second income.
> My student Sultana is a full-time teacher. She trained in her evenings and weekends, then I placed her, and she's making $5,000 a month on top of her salary.
> If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**S2-B** · Headline: Still Teaching. Placed in Sales. · Button: Learn More
> If you love teaching but not the pay, you don't have to choose.
> My student Sultana is still teaching, and she's making $5,000 a month on top of her salary in remote sales.
> She trained in her evenings and weekends, then I placed her.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**S2-C** · Headline: Teach by Day. Placed in Sales. · Button: Learn More
> If you're a teacher, you're already better at sales than you think.
> The best closers aren't the loudest in the room. They're the best listeners.
> My student Sultana is a full-time teacher, and she picked up sales fast, because teachers already know how to listen and read a room.
> She trained in her evenings and weekends, I placed her, and she's making $5,000 a month on top of her salary.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

</details>

<details><summary>Brief and diagnosis</summary>

- **Offer:** a mentorship that ends in a remote high-ticket sales job. The click goes to the VSL page, then the application, then the confirmation page.
- **Mass desire:** earn more and own your time without starting a business. Zane family: salespeople in 9-5 jobs. Sultana family: teachers and anyone in a 9-5 on fixed pay who want a second income without quitting.
- **Awareness:** problem-aware (they feel the cap) to solution-aware (they know remote sales exists). **Sophistication:** stage 4. Remote-closing offers are everywhere, so the claim leans on the mechanism: placement through Mike's relationships, re-placement if a role doesn't work out, and "not another course".
- **Dog Food reasons used:** go remote (Z2-A/B), access to roles that aren't posted (Z2-C), keep your job and add an income (S2-A/B), you already have the skill (S2-C).
- **Rules applied** (PLAN.md): line one names who it's for; placement in every headline; Mike's connected spoken style with numbers as words; the fixed 45-day CTA in voice, on screen and in the primary text; no disclaimers; no "guarantee" or "100%".
- **Proof used** (all from the RSA Proof Bank or the live Round 1 lines): Zane $1,500/month sales job → $9,000 in a month, and his savings spent on a mentor who never placed him (testimonial 03:34, 02:07, 01:28). "These roles are not on Indeed. They're not on LinkedIn. They're filled through people just like me" (VSL 04:35). "Direct relationships with companies who are hiring" (VSL 07:55). "The placement. This is what every other offer fails at" (VSL 07:55). Re-placement (VSL 08:09). Sultana: teacher, evenings and weekends, placed, $5,000/month on top of her salary (VSL 01:45; live ad). "The best closers aren't the loudest in the room. They're the best listeners." (Ad #18). "Teachers already know how to listen and read a room" (live Sultana line). Brown top 1 call-out pattern (winners-breakdown.md).

</details>

<details><summary>Open risks</summary>

- **45 days vs 90 days.** This is the only check that failed the set (Astra, funnel match). The CTA is client-fixed and was kept; Mike must confirm it.
- **The VSL says experienced salespeople are "the worst people I've ever trained" (VSL 02:43)**, and that Zane "never sold anything". The Zane ads send salespeople to that page (Opus). This is a VSL fix, not an ad fix, and live Ad 1 still has the best lead quality.
- **S2-A attracts side-hustle browsers** (Opus): watch the cost per $500+ lead against S2-B.
- **S2-B is for teachers only**, so expect it to tire faster. Plan its replacement early.
- **Every ad is AI-Mike talking head + cards** (client rule). Andromeda may group them together, so try a new format in a later round.

</details>

<details><summary>Review log</summary>

**Round 1** (packet `/tmp/ad-script/mike-r2/packet-r1.md`): Opus passed Z2-B, Z2-C and S2-B. Astra passed Z2-B, Z2-C and S2-C.
- Z2-A failed both graders on A5 / hard rule 4: the "clock" hook didn't match the placement payoff.
- S2-A failed both graders: Astra on A11 (over 45 s shipped), Opus on its 7.9 average ("don't quit" said three times).
- S2-B failed Astra on A11 (over 45 s shipped).
- S2-C failed Opus on the A1 gate: frame 1 had no desire, only "SULTANA · FULL-TIME TEACHER".

**Fixes applied:**
- Z2-A: new hook; "9-5" added on screen.
- Zane chips: "$9,000 IN ONE MONTH" instead of "/MO". Not "last month", because the interview is from Nov 2025.
- Z2-A primary text: lead-in removed. Z2-B primary text: bridge line added. Z2-B on screen: "9-5" added.
- Z2-C: "And placement is the part…" replaces "And that's the part…"; "direct" dropped to stay at 130 words.
- S2-A: new 13-word hook, on-screen rewritten, segment 6 cut.
- S2-B: segment 6 cut.
- S2-C: frame-1 chip "STILL TEACHING · +$5,000/MO"; the long line split; primary text gains the "picked it up fast" step.

**Rejected, with reasons:**
- 45-day CTA change: client-fixed; flagged for Mike instead.
- Astra's S2-A hook "Teachers, keep teaching.": too thin to carry the desire.
- Astra's S2-B hook "Love teaching but want a second income?": loses the tension both graders scored 9. The segment cut fixes the length instead.
- Astra's S2-C hook rewrite and Opus's Z2-C hook trim: both hooks already passed both graders.
- Opus's Z2-C "who train you first": over the 45 s budget, and the CTA already says "get trained".

**Round 2** (packet `/tmp/ad-script/mike-r2/packet-r2.md`): all 6 pass both graders, and every round-1 blocker is resolved. Astra's set verdict still fails funnel match on 45 vs 90 days (see Open risks).

**Post-audit polish** (no hook, CTA or claim changes):
- Primary texts: "$9,000 in one month" (Opus).
- S2-A on screen: "TEACHERS + ANY 9-5:" instead of "TEACHERS (OR ANY 9-5):" (Opus).
- S2-C spoken: "she picked up sales fast" instead of "picked it up fast", so "it" has a clear antecedent (Opus; same word count).

</details>
