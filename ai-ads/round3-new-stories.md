# Mike Round 3: four new stories on the winners' DNA (28 Nov 2026)

**All 4 pass both graders** after one fix round: Opus 8.2–9.1, GPT-6.2-Astra 9.1–9.6. These are scripts only. Nothing has been rendered, no fal calls were made and nothing changed in Meta. The live Sultana and Zane ads keep running alongside them.

## Scorecard

| Ad | DNA | Hook (spoken) | Opus r1 → r2 | Astra r1 → r2 | Result | Note |
|---|---|---|---|---|---|---|
| **R3-SAM** · bricklayer | Sultana | "If you work a trade, every rained-off day is a day you don't get paid." | 8.6 → 8.6 | 8.7 → 9.1 | PASS | Income line dated |
| **R3-KAI** · customer care | Sultana | "If you work in customer service, you're on the phones all day, just not on commission." | 8.6 → 8.2 | 8.1 ✗ → 9.2 | PASS | Commission payoff fixed |
| **R3-MIKE** · burned by courses | new theme | "If you paid for a sales course and never got placed, that was me." | 9.0 → 9.1 | 9.3 ✗ → 9.6 | PASS | Both graders' top pick |
| **R3-JAMES** · cold caller | Zane | "If you're a setter or a cold caller, here's four reasons to move into closing." | 8.4 → 8.5 | 9.2 → 9.3 | PASS | Bridge to placement fixed |

✗ = failed that grader in round 1: Kai on A5 (the hook's reason wasn't the body's), Mike on compliance (8: "$1,500 → $9,000 in one month" read as a one-month jump).

**Length.** The live Zane ad is 152 words by the same count and ships in 42.0 s (≈ 3.62 words/s after the speed-up). At that rate:

| Ad | Spoken words | Hook | At 2.9 w/s (render) | Shipped |
|---|---|---|---|---|
| R3-SAM | 160 | 15 w · 5.2 s | 55 s | ≈ 44 s |
| R3-KAI | 146 | 16 w · 5.5 s | 50 s | ≈ 40 s |
| R3-MIKE | 159 | 14 w · 4.8 s | 55 s | ≈ 44 s |
| R3-JAMES | 159 | 15 w · 5.2 s | 55 s | ≈ 44 s |

Every hook is one standalone first sentence ending on a clean break. Spoken lines are saved in `voice-segments/r3-sam.json`, `r3-kai.json`, `r3-mike.json` and `r3-james.json` (`[text, gap_after, max_pause?]`, the same shape as `ad1.json` / `ad3.json`). All four are full new takes (voice + Kling). No spoken line says "guarantee", "100%", "another course", "most courses" or "other courses".

---

## The scripts

### R3-SAM: Rained off (Sultana DNA, trades)

**Why Sultana DNA:** it's the same shape as the teacher ad that wins on volume and watch time. It calls out one job, names that job's own pain ("rained off"), then shows a student from that job who started on the side, got placed, and has a real number, and ends on "you already have what matters". **Adapted honestly:** Sam didn't keep his job the way Sultana did. He trained on the side, on the days rain kept him off site, and quit early. So the ad says "started on the side" and "he'd left the building site", and never says "kept his job".

Tags: Hook type: Circumstance opener (DRAC Part 2 §3), job call-out + job pain | Awareness: problem-aware | Sophistication: stage 5 (identification) | Strategy: standard DR to the VSL | Reason: leave work where the weather decides your pay, by getting placed in remote sales | Format: talking head + cards, case study | Length: 160 words ≈ 55 s at 2.9 w/s (≈ 44 s shipped)

```
HOOK (0-5.2 s)
  First frame: Mike to camera + proof chip "SAM · EX-BRICKLAYER · ~$8,000/MO IN SALES"
  On-screen text: "WORK A TRADE?" / "RAINED OFF = NO PAY"
  Spoken: "If you work a trade, every rained-off day is a day you don't get paid."
BODY
  [card "SAM · BRICKLAYER · ON SITE ~7AM · £1,500/MO"] "My student Sam was a bricklayer, on site around seven every morning, earning about fifteen hundred pounds a month."
  [card "TRAINED WHILE STILL ON SITE → PLACED"] "So he trained with me while he was still laying bricks, and then I placed him."
  [card "WITHIN 5 MONTHS · ~$8,000/MO IN SALES · OFF THE SITE"] "Within five months, he was doing about eight thousand dollars a month in sales, and he'd left the building site."
  [quote card "\"I'M NOT SOME SPECIAL PERSON … I LAY BRICKS.\" · SAM"] "He'll tell you he's not some special person, he just laid bricks and put the work in."
  [Mike, push-in · "YOU ALREADY HAVE WHAT MATTERS"] "And if you work a trade, you already have what matters, because you turn up even when you don't feel like it."
  [cards "COACHABLE?" → "PLACED WITH COMPANIES I WORK WITH" → "ROLE DOESN'T WORK OUT? NEXT ONE."] placement line
CTA
  "Click the link below to get trained and placed in a remote sales job in the next forty-five days." | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you work a trade, every rained-off day is a day you don't get paid.", 0.3],
 ["My student Sam was a bricklayer, on site around seven every morning, earning about fifteen hundred pounds a month.", 0.3, 0.08],
 ["So he trained with me while he was still laying bricks, and then I placed him.", 0.25, 0.08],
 ["Within five months, he was doing about eight thousand dollars a month in sales, and he'd left the building site.", 0.3, 0.08],
 ["He'll tell you he's not some special person, he just laid bricks and put the work in.", 0.3],
 ["And if you work a trade, you already have what matters, because you turn up even when you don't feel like it.", 0.3],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.6 (hook 9, compliance 9) · Astra 9.1 (hook 9, compliance 9) · PASS

### R3-KAI: On the phones, not on commission (Sultana DNA, customer service)

**Why Sultana DNA:** it calls out one job (customer service) with that job's own pain: you're on the phones all day, but not on commission. Then comes a student from that job. Kai kept his job while he trained, Mike placed him, and he took his sales calls in the evenings. Then a real number, just over $5,000 in commission in one month, then "you already have the skill that matters". Commission runs through the whole ad: the hook, the result and the skill line. That keeps it a different reason from Sultana's "second income without quitting". It uses Kai's own customer-care version, not the phone-store one.

Tags: Hook type: Circumstance opener (DRAC Part 2 §3), job call-out + job pain | Awareness: problem-aware | Sophistication: stage 5 (identification) | Strategy: standard DR | Reason: you already do the phone work; get placed where it pays commission | Format: talking head + cards, case study | Length: 146 words ≈ 50 s at 2.9 w/s (≈ 40 s shipped)

```
HOOK (0-5.5 s)
  First frame: Mike + proof chip "KAI · EX-CUSTOMER CARE · $5,000+ COMMISSION IN A MONTH"
  On-screen text: "CUSTOMER SERVICE?" / "ON THE PHONES ALL DAY" → "JUST NOT ON COMMISSION"
  Spoken: "If you work in customer service, you're on the phones all day, just not on commission."
BODY
  [card "KAI · CUSTOMER CARE · 1,800/MO"] "My student Kai worked in customer care on about eighteen hundred a month."
  [card "KEPT HIS JOB → TRAINED → PLACED · SALES CALLS IN THE EVENINGS"] "He kept his job while he trained with me, and once I placed him, he took his sales calls in the evenings."
  [card "FIRST 2 MONTHS · $5,000+ COMMISSION IN ONE MONTH · SINCE WENT FULL TIME"] "Within his first two months, he made just over five thousand dollars in commission in one month, and he's since quit that job to do this full time."
  [Mike, push-in · "SAME PHONE SKILL. NOW ON COMMISSION."] "So if you're on the phones all day, you already have the skill that matters, you're just not on commission for it."
  [placement cards as R3-SAM] placement line
CTA
  "Click the link below…" | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you work in customer service, you're on the phones all day, just not on commission.", 0.3],
 ["My student Kai worked in customer care on about eighteen hundred a month.", 0.3, 0.08],
 ["He kept his job while he trained with me, and once I placed him, he took his sales calls in the evenings.", 0.25, 0.08],
 ["Within his first two months, he made just over five thousand dollars in commission in one month, and he's since quit that job to do this full time.", 0.3, 0.08],
 ["So if you're on the phones all day, you already have the skill that matters, you're just not on commission for it.", 0.3],
 ["If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.2 (hook 8, compliance 9) · Astra 9.2 (hook 9, compliance 10) · PASS

### R3-MIKE: That was me (new theme: burned by courses)

**Why this theme:** it's for people who already paid for a course or a mentor and got nothing. That's a buyer the winners don't speak to, and the VSL's #1 objection ("I've been scammed before", VSL 09:29). Mike's own story is the proof: the training was good, nobody placed him, and two years of outreach got him no role. That's why he builds the company relationships first. Zane is the student proof, since he paid a mentor who never placed him. Per Javi's 28 Nov rule, it never groups RSA with courses. It says "This isn't a course. It's a placement, and placement is something courses don't do."

Tags: Hook type: "You're Doing This, But…" opener adapted to a past purchase (DRAC Part 2 §3) + founder story | Awareness: solution-aware | Sophistication: stage 4 (new mechanism: relationships first) | Strategy: standard DR | Reason: placement is what the course didn't give you | Format: founder story talking head + cards | Length: 159 words ≈ 55 s at 2.9 w/s (≈ 44 s shipped)

```
HOOK (0-4.8 s)
  First frame: Mike to camera + chip "MIKE · NEVER PLACED → NOW I PLACE PEOPLE"
  On-screen text: "PAID FOR A SALES COURSE?" / "NEVER GOT PLACED?" → "THAT WAS ME."
  Spoken: "If you paid for a sales course and never got placed, that was me."
BODY
  [card "ALL MY SAVINGS · GOOD TRAINING · NO ROLE"] "I drained my savings on one, and the training was good, but when it finished, nobody placed me anywhere."
  [card "2 YEARS · ~50 COMPANIES A DAY · NO ROLE"] "Then I spent two years sending videos to about fifty companies a day, and I still couldn't land a role."
  [Mike, push-in · "RELATIONSHIPS FIRST"] "So now I do it the other way round, and I build relationships with the companies first."
  [Zane thumbnail · "NEVER PLACED" → "OLD SALES JOB · $1,500/MO" → "AFTER PLACEMENT · $9,000 IN A MONTH"] "My student Zane had paid a mentor who never placed him, so I trained him, placed him, and he went from fifteen hundred dollars a month to nine thousand."
  [white card "NOT A COURSE." → "A PLACEMENT."] "This isn't a course. It's a placement, and placement is something courses don't do."
  [placement cards as R3-SAM] placement line
CTA
  "Click the link below…" | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you paid for a sales course and never got placed, that was me.", 0.3],
 ["I drained my savings on one, and the training was good, but when it finished, nobody placed me anywhere.", 0.3],
 ["Then I spent two years sending videos to about fifty companies a day, and I still couldn't land a role.", 0.35, 0.08],
 ["So now I do it the other way round, and I build relationships with the companies first.", 0.3],
 ["My student Zane had paid a mentor who never placed him, so I trained him, placed him, and he went from fifteen hundred dollars a month to nine thousand.", 0.3, 0.08],
 ["This isn't a course. It's a placement, and placement is something courses don't do.", 0.35],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 9.1 (hook 9, compliance 9) · Astra 9.6 (hook 9, compliance 10) · PASS

### R3-JAMES: Four reasons to move into closing (Zane DNA, setters and cold callers)

**Why Zane DNA:** it's the same shape as the ad with the best lead quality and cheapest booked call. It calls out people who already sell, gives a named student's before and after money up front, then a numbered list in Mike's natural voice, ending on "And the fourth one, the big one, is placement." The bridge is Mike's own VSL logic: "your skills aren't the problem, access to the roles is". That replaces the live ad's "you don't need another course", which the 28 Nov rule bans.

Tags: Hook type: Label call-out + listicle (live Zane pattern) | Awareness: problem-aware | Sophistication: stage 4 | Strategy: standard DR | Reason: move up from setting to closing, with placement as the big one | Format: talking head + cards, numbered reasons | Length: 159 words ≈ 55 s at 2.9 w/s (≈ 44 s shipped)

```
HOOK (0-5.2 s)
  First frame: Mike + proof chip "JAMES · EX-SETTER · 1-2K/MO → $6,700 IN A MONTH"
  On-screen text: "SETTERS + COLD CALLERS:" / "4 REASONS TO MOVE INTO CLOSING"
  Spoken: "If you're a setter or a cold caller, here's four reasons to move into closing."
BODY
  [card "SETTER · 1-2K/MO" → "~2 MONTHS INTO CLOSING · $6,700 IN A MONTH"] "My student James was a setter on one to two thousand a month, and about two months into closing, he made six thousand seven hundred dollars in a month."
  [title "1 · NO COLD CALLING"] "First, you stop cold calling, because the people you speak to have booked the call."
  [title "2 · 3-4 CALLS A DAY"] "Second, James takes three or four calls a day, instead of dialling all day."
  [title "3 · PAID ON THE SALE"] "Third, you close the deal, so you're paid on the sale, not for booking it."
  [title "4 · PLACEMENT"] "And the fourth one, the big one, is placement."
  [Mike, push-in · "YOUR SKILLS AREN'T THE PROBLEM. ACCESS IS."] "If you can handle cold calls, your skills aren't the problem, access to the roles is."
  [placement cards as R3-SAM] placement line
CTA
  "Click the link below…" | On-screen: CLICK BELOW · TRAINED + PLACED · NEXT 45 DAYS
```

```json
[
 ["If you're a setter or a cold caller, here's four reasons to move into closing.", 0.25],
 ["My student James was a setter on one to two thousand a month, and about two months into closing, he made six thousand seven hundred dollars in a month.", 0.3, 0.08],
 ["First, you stop cold calling, because the people you speak to have booked the call.", 0.25],
 ["Second, James takes three or four calls a day, instead of dialling all day.", 0.25],
 ["Third, you close the deal, so you're paid on the sale, not for booking it.", 0.25],
 ["And the fourth one, the big one, is placement.", 0.35],
 ["If you can handle cold calls, your skills aren't the problem, access to the roles is.", 0.25],
 ["So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.3],
 ["Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0]
]
```

**Grades:** Opus 8.5 (hook 8, compliance 9) · Astra 9.3 (hook 9, compliance 10) · PASS

---

## Next steps

- [ ] Mike: confirm "placed in the next 45 days" (every CTA). The VSL says "90 days training, then I place you" (VSL 06:59). Astra fails funnel match on this in both rounds until the two agree.
- [ ] Mike: **Sam.**
  - Was he placed? Only Mike's ad #12 says so: "Two weeks of training. Then I placed him". His testimonial never says it.
  - Is "about $8,000 a month in sales" his commission or the sales he closed?
  - Which figures are right? The testimonial says £1,500 → about $8,000 (mixed currencies). Ad #12 says £3,000 → £6,000.
  - Is "every rained-off day is a day you don't get paid" true for the trades you're targeting?
- [ ] Mike: **Kai.**
  - Is "Kai" his name? It's never said on camera; only the landing page calls him that.
  - Which job did he have? His own video says customer care. Ad #9 says he sold phones in a store.
  - What currency was the 1,800 a month in?
- [ ] Mike: **your own story.** The VSL says two years of outreach (05:29) and "three years, all my savings" (09:29). The ad says all your savings plus two years of sending videos. Is that right?
- [ ] Mike: **James.**
  - What currency was his 1–2K a month as a setter in?
  - When did he make the $6,700? The video says about two months into the role. The landing page says his first month.
- [ ] Mike: OK for Sam, Kai, James and Zane to be named in AI-voiced ads. Sam and Kai are new to the ads.
- [ ] Javi: pick the run order. Both graders rank Mike first, then James and Sam, then Kai.
- [ ] Javi: target R3-SAM at the UK and Ireland. "Rained off" and "£" are UK words; in the US the phrase is "rained out".
- [ ] Edit: all four are full new takes (voice + Kling). Use the cards as listed. R3-MIKE shows Zane's real YouTube thumbnail at the Zane beat only, not on frame 1.

---

<details><summary>Meta copy per ad (primary text, headline, button)</summary>

**R3-SAM** · Headline: Off the Site. Placed in Sales. · Button: Learn More
> If you work a trade, every rained-off day is a day you don't get paid.
> My student Sam was a bricklayer, on site around 7am, earning about £1,500 a month.
> He trained with me while he was still laying bricks, and then I placed him.
> Within five months, he was doing about $8,000 a month in sales, and he'd left the building site.
> If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**R3-KAI** · Headline: Customer Service → Placed in Sales · Button: Learn More
> If you work in customer service, you're on the phones all day, just not on commission.
> My student Kai worked in customer care on about 1,800 a month.
> He kept his job while he trained with me, and once I placed him, he took his sales calls in the evenings.
> Within his first two months, he made just over $5,000 in commission in one month, and he's since gone full time.
> If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**R3-MIKE** · Headline: Not a Course. A Placement. · Button: Learn More
> If you paid for a sales course and never got placed, that was me.
> I drained my savings on one, then spent two years sending videos to about 50 companies a day, and still couldn't land a role.
> So now I build relationships with the companies first, and if you're coachable, I train you and place you with them.
> Zane was on $1,500 a month in his old sales job.
> He'd paid a mentor who never placed him.
> I trained him and placed him, and he went on to make $9,000 in a month.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

**R3-JAMES** · Headline: Stop Dialling. Get Placed Closing. · Button: Learn More
> If you're a setter or a cold caller, here are 4 reasons to move into closing.
> My student James was a setter on 1-2K a month, and about two months into closing, he made $6,700 in a month.
> First, the people he speaks to have already booked the call.
> Second, he takes three or four calls a day.
> Third, he's paid on the sale, not for booking it.
> And the fourth one, the big one, is placement.
> If you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.
> Click the link below to get trained and placed in a remote sales job in the next 45 days.

</details>

<details><summary>Brief and diagnosis</summary>

- **Offer:** a mentorship that ends in a remote high-ticket sales job. The click goes to the VSL page, then the application, then the confirmation page, where the team calls within 12 hours. There's no self-booking.
- **Mass desire:** earn more and own your time without starting a business. Each ad starts from a different job's pain: weather-dependent pay (trades), phone work with no commission (customer service), a course that didn't place you (burned buyers), and the setter's ceiling (setters and cold callers).
- **Awareness:** Sam, Kai and James are problem-aware. Mike is solution-aware, since they already bought a solution. **Sophistication:** stage 4–5. Remote-closing offers are everywhere, so each ad leans on identification (a student from your exact job) or on the mechanism: relationships first, then training and placement, then re-placement.
- **Dog Food reasons used:** get off the weather (Sam), get paid commission for phone work you already do (Kai), placement is the missing piece (Mike), move up from setting to closing (James). None of them repeats the live winners' reasons, which are keep your job (Sultana) and go remote (Zane).
- **Rules applied** (PLAN.md and the 28 Nov brief):
  - Line one names who the ad is for.
  - Placement is the headline. Mike's connected spoken style is used, with numbers as words.
  - The fixed 45-day CTA appears in the voice, on screen and in the primary text.
  - There are no disclaimers and no "guarantee" or "100%".
  - RSA is never grouped with courses.
  - Every hook is one standalone sentence.
- **Proof** comes only from the student testimonials, Mike's VSL and Mike's own earlier ads. Every row is in the review packet's provenance table (`/tmp/ad-script/mike-r3/packet-r1.md`, with transcripts from `t3/find-mike-ad-scripts:Ad Strategy/Sources/`). Where sources conflict, the student's own testimonial wins, and the conflict is listed under Next steps.
- **Not done:** the skill's HTML report and in-thread render. The brief asked for the markdown file and a short hand-back instead.

</details>

<details><summary>Open risks</summary>

- **45 days vs 90 days.** This is the only check the set fails: Astra's funnel match, in both rounds. The CTA is client-fixed, so it's kept and flagged for Mike.
- **The results are dated.** Sam's is from Aug 2025, Kai's from Aug 2025, Zane's from Nov 2025 and James's from Jan 2026. The scripts avoid "today" and "now earning", and say "within five months", "within his first two months", "in a month" or "about two months into closing".
- **The VSL opens on "you're probably earning around $2,500 a month or more"** (Opus). The Sam, Kai and James ads bring in people on £1,500, 1,800 and 1–2K, who may feel "not me" in the VSL's first seconds. That's a VSL fix, not an ad fix.
- **All four hooks open "If you…"** (both graders). Client rule 1 forces this, and the set still varies by reason, audience and format. Next round, try a Label opener ("Bricklayers, …").
- **R3-SAM's "rained off" is UK language.** Target it at the UK and Ireland.
- **Every ad is an AI-Mike talking head + cards** (client rule). Andromeda may group them together.

</details>

<details><summary>Review log</summary>

**Round 1** (packet `/tmp/ad-script/mike-r3/packet-r1.md`): Opus passed all 4, scoring 8.4–9.0. Astra passed Sam (8.7) and James (9.2). It failed Kai (8.1, A5 = 4: the hook sells commission, the body sold "no time after work" and keeping the job) and Mike (9.3, compliance 8: "$1,500 → $9,000 in one month" in the primary text and on a card).

**Fixes applied:**
- **Sam:**
  - "Today he's making" became "Within five months, he was doing about eight thousand dollars a month in sales". The old line turned a dated "in sales" figure into a current income claim, which both graders flagged.
  - The £ is off the frame-1 chip.
  - "on site by seven… earning" replaces "for seven… on".
  - The quote card gets an ellipsis.
  - The tag is now stage 5.
- **Kai:**
  - Commission is now the thread through the whole ad (Opus's fix): line one is cut, the result line says "in commission", and the skill line ends "you're just not on commission for it".
  - The chip drops "NOW".
- **Mike:**
  - The Zane card is now two beats ("OLD SALES JOB $1,500/MO" → "AFTER PLACEMENT $9,000 IN A MONTH"), and the primary text is rewritten to match (Astra blocker).
  - The frame-1 chip is now about Mike (Opus).
  - The VSL line now reads "about fifty", "still couldn't land a role".
  - The coachable condition is back in the primary text.
- **James:**
  - The bridge is now "your skills aren't the problem, access to the roles is" (Opus major).
  - Reason three is now "paid on the sale, not for booking it".
  - The primary text matches the spoken list.
  - Lines were trimmed to stay under 45 s.
- **All:** primary text is one sentence per line.

**Rejected, with reasons:**
- **Astra's Sam hook** ("…and lose pay when you get rained off, listen to Sam"): both graders scored the current hook 9. It's the same job-pain form as the live Sultana winner, and the rewrite is longer and weaker. Its accuracy is on Mike's list instead.
- **Astra's Kai hook** ("Kai got into remote sales without quitting his job first"): it would copy Sultana's reason and drop the job pain. Opus agreed in round 2.
- **Opus's Sam add** "so the rain doesn't decide his pay anymore": it doesn't fit the 45 s budget.
- **Opus's James edits:** the switch to "you" in reason two was rejected, because Astra named "James takes three or four calls a day" the best line. The solution-aware retag was rejected, because the copy does the problem-aware job.

**Round 2** (packet `/tmp/ad-script/mike-r3/packet-r2.md`): all 4 pass both graders, and every round-1 blocker and major is resolved. Astra's set verdict still fails funnel match on 45 vs 90 days (see Open risks).

**Post-audit polish** (no hook, CTA or claim changes):
- **Sam:** "on site by seven" became "on site around seven". Astra pointed out that Sam said "for about 7am".
- **Kai:** "…as soon as he finished, I placed him, so he took his sales calls in the evenings, around his job" became "…and once I placed him, he took his sales calls in the evenings". Both graders flagged the wrong "so".
- **Kai's card:** now "SINCE WENT FULL TIME".
- **James's result card:** split into two beats (Opus).
- **Not applied:**
  - Opus's "paid on what you close, not just what you book". It would change a claim, and Astra scored the current line 9–10.
  - Opus's split of Mike's "and I build…". Astra named it the best line.

</details>
