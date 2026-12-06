# Bedonor — competitive research summary

Date: 13 October 2026. Audience: product owner. Purpose: condense the ten detailed reports in `docs/research/` into the takeaways that should shape the PRDs. Facts come from those reports; items they marked "(inferred)" are flagged the same way. Architecture is out of scope.

## 1. Reference platforms and topics

### 1.1 DonorSearch (Russia) — `donorsearch.md`

Russia's largest donor community (494k users, 1,073 centres in 17 countries including Uzbekistan, ~340k verified donations, under ten staff) and the closest analogue to Bedonor; since 2014 it focuses on "managing donor flows", not emergency search.

1. **Verified-donation ledger** as the single currency: tiers, 93 badges, Top-100, perks, souvenirs and referrals count only confirmed donations. Verification is manual certificate moderation (7 days, coded rejection reasons) because the state refused an API, their biggest cost; Bedonor's centre portal should confirm donations instead.
2. Recipient card fields to copy: patient, centre, eight group flags or "any", component including granulocytes, donors required, search-until date, daily slots, instructions, responses, found/required counter; statuses moderation→in progress→donors found→completed/rejected; a plain explanation that replacement blood replenishes the bank.
3. **Donor traffic light** per group (critical/need/no-need/unknown) parsed nightly from the state portal; centre notices with expiry; filters for no local registration, weekend, evening, typing.
4. Planning with component intervals, reminders, favourite centres, joint donations with slots and a team badge; booking stays external (Gosuslugi), a structural weakness.
5. Gamification that works: tier chips (0/1/5/10/20/60/100), milestone path, yearly "active donor" badge with claim deadline, seasonal and loyalty-to-centre badges, claim button (18–20% activation), pinned badges, Top-100 by period, scope and filters with "my place" and opt-out, physical pins yearly.
6. Partner perks valid 180 days after a confirmed donation (city-limited offers hurt loyalty); referrals count after the invitee's second confirmed donation; ambassadors brought 1,603 donors in 2025.
7. Unity organiser cabinet (events with slots, checklists, reports, organisation badges). Avoid: fundraising badges in the donor path, a web-wrapper app (delisted, moving to a Telegram web-app), no centre approval of requests.

### 1.2 NHS Give Blood (England) — `nhs-give-blood.md`

800k active donors, 50,000 appointments a week, 27 centres plus thousands of community venues; 80% of new donors arrive digitally.

1. One account across web and app; home screen shows next eligible date, blood group, credits, next appointment, map, calendar export.
2. **Blood-group-aware booking**: O-negative donors see more slots, AB-positive women are asked to wait until contacted, priority groups can "request an appointment". Cancelling by blood type without in-product explanation caused lasting frustration.
3. Eligibility engine: per-sex intervals (12/16 weeks), platelets and plasma two weeks, deferral durations, public A–Z knowledgebase and self-checker.
4. Donation Safety Check (43 questions) before every visit, extended block only for new or lapsed (>2 years) donors; still on paper, a gap.
5. **Reminder journey**: five touchpoints over two weeks; a WhatsApp "Please confirm" 48 h before with one-tap Confirm/Reschedule got 83% opens and cut no-shows among Black-heritage donors from 25% to 15%.
6. **"Where your blood went"**: SMS naming the hospital since 2016, map email since 2019 (~4,000 a day, opt-out).
7. Credits by type (whole blood 1, plasma 2, platelets 2–3); milestones at 1/5/10/25/50/75/100/150/250/500 with cards, medals, certificates, shareable digital badges; opt-out of physical gifts.
8. Stock board in days of supply per group with Green/Pre-Amber/Amber/Red; the July 2024 Amber alert worked because hospitals had pre-agreed rationing actions.
9. Complaint SLAs (3 working days to acknowledge, 18 to answer); English-only; avoid.

### 1.3 American Red Cross — `american-red-cross.md`

40% of the US supply; app with 5M+ downloads and 19M+ appointments; 2014 no-show baseline 50%.

1. **RapidPass**: health questionnaire on the day of donation only, explicit acknowledgements, reading embedded per question, printable/QR receipt scanned by staff; 75% of users leave 5–15 minutes sooner.
2. Scheduler: search by ZIP or sponsor code; per-procedure "next eligible date" hides what the donor cannot book; AB plasma limited to confirmed AB donors; "DRIVE FULL", inline slots, conflict detection, calendar add, share text; reminders 24 h and 1 h before, centre-cancellation notices, a 90-day notification inbox.
3. **Health loop**: temperature, pulse, BP and haemoglobin per attempt with trends; blood type after the first donation; A1C and sickle-cell-trait screening with "not medical advice" disclaimers.
4. Blood Journey notifications (up to three destinations with a map) became "often inoperative" when data lagged; needs an explicit status pipeline.
5. **Rewards formula**: base 100 + procedure + blood-type + need bonus; caps mirror safe frequency; deferred attempts earn; 12-month expiry; 500 points = $10 e-gift card; segment recognition (Universal Hero O-, AB Elite, Platelet, Rare).
6. Badges (Hatrick, Summertime Hope, #BloodSelfie), team leaderboard, $5–10 refer-a-friend for new or lapsed donors.
7. **SleevesUp virtual drives**: campaign page with story, days-left and pledges/goal counters, sharing, MatchUp campaign-vs-campaign, the closest analogue to a patient request shared by relatives.
8. Failures: promo texts to deferred donors, no "eligible again" notice, points posting a week later with no pending state, confusing offer stacking, US-specific consent and tattoo rules.

### 1.4 Other national services — `national-services.md`

Lifeblood (AU), Canadian Blood Services, DRK (DE), MDA (IL), Türk Kızılay, HSA (SG), Hong Kong RCBTS, Japanese Red Cross, SNBTS.

1. Backbone everywhere: donor number plus a **digital card with barcode/QR** used at check-in (DRK's QR carries group, Rh and Kell for offline reading), wallet passes.
2. Home questionnaire → QR pass (CBS Q-Pass, HSA eHAQ, JRC), always with "eligibility is decided on site"; DRK adds a travel check, JRC a medication chatbot.
3. Status-driven dashboards and next-eligible countdowns; JRC blocks booking before the eligible date; appointment holders get queue priority over walk-ins (HSA).
4. **Health results back to the donor**: CBS shows Hb, bleed time and volume; JRC 15 lab items within 2–5 days; BRK keeps lab values behind 2FA.
5. JRC points reward donating, keeping a reserved slot and answering a shortage request separately; 20 points = a gift; 396-day expiry; HK sends expiry reminders.
6. Teams: Lifeblood Teams (community, workplace, **recipient**; Donate with a Friend with 12-hour confirmation), CBS Partners for Life (8,000 teams, calendar-year pledge counted retroactively, champion code of conduct), Kızılay's football-club league.
7. Supply signalling: CBS days-on-hand widget ("especially needed below 8 days") and Blood Signal; JRC type-specific requests; Kızılay texts donors when their blood is used.
8. **MDA blood insurance**: a voluntary donor's household gets blood for a year without finding replacement donors, the most direct lever against replacement culture.
9. Avoid: government SSO on every action and unsynced records (HK 1.8★, JRC 2.9★, Kızılay 1.9★); mechanics later removed (HK "blood villagers"); physical-only awards with no in-app trace. Mobile teams dominate collection (Israel 90%): mobile sessions must be first-class venues.

### 1.5 Matching platforms — `matching-platforms.md`

DonorUA, eRaktKosh, Simply Blood, Blood Link, Friends2Support, J Blood Match, Damu-Sasa and others.

1. Three models: **coordinator-mediated** (DonorUA: first donor within 20 minutes, 7,000–8,600 requests closed), **self-service** with automated review (Simply Blood: 2–5 minutes, contacts exchanged after acceptance), **public directories** of donor phones (Friends2Support) that attract harassment and scams.
2. eRaktKosh models the centre decision: the chosen bank **accepts or rejects** and the patient gets an SMS; public stock search shows units with "last updated", stale outside metros.
3. DonorUA request form: patient name and birth date, donation type, group or "Any", diagnosis list, centre, place of treatment, donors needed, situation, contact person and relation, consent; Ukrainian-only; contacts visible only after a donor plans a donation.
4. Verification layers: coordinator call-back, hospital requisition plus ID review (Blood Link), organisation badges, OTP phones. Nobody publishes a **rejection-reason taxonomy, appeal flow or request TTL**; Bedonor must define them.
5. Matching = compatible groups + city or adaptive radius (5–25 km) + cooldown + availability + verification, with a human fallback queue; fatigue controls: two calls per donor per month (BloodConnect), availability toggle, weekly digests.
6. Abuse: "travel money" scams by fake donors, copy-paste fundraising posts, paid-blood middlemen, recirculated stale requests. Controls: document review, contact masking, one-tap report, no money in-product, donation only at licensed centres.
7. Gamification: DonorUA points by component (plasma 50, blood 100, platelets 150, granulocytes 300), 60+ partner perks; Blood Link levels 1/3/7/12/20; DonorUA for Teams (paywalled tiers, avoid).
8. DonorUA's free centre tool (slot planning, questionnaire printing, result delivery, closing requests); bot-first access: J Blood Match runs registration, requests and matching entirely in chat.

### 1.6 Uzbekistan context — `uzbekistan-context.md`

1. Legal base: Law 402-II (2002, amended to 2025), MoH Regulation 2556 (2014), Cabinet Resolution 202 (honorary donor), PP-348 (2022), PP-19 (2026–2030). Free and paid donation are both legal; policy favours unpaid.
2. Scarcity: ~10 donations per 1,000 people (WHO recommends 30), ~300k donors; 2030 targets 900k donors and 1M donations. **Replacement donation** fell from 85% to ~50% (donor mix 70% relatives, 26% volunteers, 2% paid).
3. Rules to encode: age 18+ (60–65 in practice), ≥50 kg, Hb 128/120 g/L, pulse 60–80, BP 90–170/60–90; whole blood men 5/year every ≥2 months, women 4/year every ≥3 months; plasma 7–14 days, ≤20/year, ≤12 L; platelets ≥14 days; a published deferral table.
4. Benefits that become features: two paid days off, meal allowance 3% of minimum wage, free blood for regular donors (3+/year) and close relatives, Honorary Donor at 40 free whole-blood or 60 component donations (15 BRV ≈ 6.6M so'm, free transport, 14 June ceremony).
5. Network: Republican Blood Transfusion Centre, 13 regional stations, 2 republican stations, 13 hospital blood departments, 13 mobile units (14 more planned), two private plasma centres.
6. Digital gap: qonber.uz has a basic form and a partly stale stock table; Donortop.uz is offline; the state "Qon xizmati" system ordered for 2023 was not delivered; e-accounting is due March 2027; be compatible, do not wait.
7. Identity and channels: PINFL (14 digits) is the stable key, OneID and MyID verify, names vary across scripts; +998 numbers; Telegram reaches 76% of the internet audience; Google, Yandex and 2GIS maps.
8. Languages and data: Uzbek Latin (new alphabet approved September 2026) and Cyrillic, Russian, Karakalpak. Under ZRU-547 health data needs written or electronic consent; since March 2026 only biometric data must stay in-country. Campaign rhythm: monthly Donor Week, mahalla mobilisation.

### 1.7 Medical and domain rules — `medical-rules.md`

1. Six rule families: thresholds, intervals and caps, temporary and permanent deferrals, testing and notification, plasma quarantine, compatibility and shelf life. Store every rule with source, version and effective date; Regulation 2556 is the default profile.
2. Intervals are a **previous→next type matrix**, asymmetric (RU: whole blood→plasma 30 days, plasma→whole blood 14), sex-specific, with count caps, volume caps and "break after N procedures" counters (UZ: one month after 10 plasmaphereses). Thresholds differ by donation type and sex; low Hb is a short deferral with a retest date.
3. Deferral catalogue with JPAC-style "Must not donate if / Accept if" copy, reused by self-check, staff screening and "why was I deferred".
4. Testing: HIV, HBV, HCV, syphilis minimum; UZ adds ALT, brucellosis and malaria, with two-stage ELISA+PCR mandatory from 1 October 2026. Reactive results never appear in-app; confirmed positive → permanent deferral, unit withdrawal, look-back; indeterminate → timed retest.
5. **Plasma quarantine** (RU ≥120 days, UA 6 months): a plasma donation becomes usable only when the donor returns, the strongest case for scheduled recall reminders.
6. Compatibility: O-negative universal red cells, AB plasma, A-negative platelets, Kell matters; shelf life (red cells 35–42 days, platelets 5–7, plasma 36 months) sets urgency.
7. Donor adverse-event taxonomy (categories A–F, grades 1–5) with self-report within 14 days; Belarus stock bands (61–100/31–60/0–30%); PP-348 requires telling donors their blood was used within five days.
8. Ethics: never gamify frequency beyond legal intervals or reward paid donation; reward regularity, plasma-retest returns and recruiting.

### 1.8 Gamification and retention — `gamification.md`

1. Proven levers: SMS naming the hospital raised return from 62.6% to 70.3% (OR 1.49, confirmed by a Thai RCT); a deferral-end reminder one week before doubled return odds (OR 2.01); non-emotive wording beat emotive; SMS beats calls on cost.
2. Symbolic awards work when public: Italian donors bunch before medal thresholds only where ceremonies are publicised; China's honour card raised donations 3.6% in year 2 and 7.7% in year 5.
3. Money is risky: SEK 50 halved women's willingness and a charity option offset it; incentives partly displace donors between nearby drives; tickets, gifts and paid time off are the safest extrinsic options.
4. Gamification evidence is thin (8.8% of app studies target retention): build on feedback, timing, identity and public honour, and measure.
5. Mechanics catalogue: tier chips, milestone path, annual active-donor badge with claim deadline, multi-year streak, loyalty and seasonal badges; leaderboards with period, scope, filters, "my place", opt-out; teams with champion, pledge, tally, sub-teams; points with expiry and credit for kept reservations and answered requests.
6. Uzbekistan path: Faxriy donor counters (40 whole-blood/60 component, free only, projected date, "application-ready" state for the 14 June order); regular-donor status (3+/year) shown as family blood protection; team types oila, mahalla, ish joyi, universitet, bemor uchun; opt-in leaderboards.

### 1.9 Blood-centre operations — `center-operations.md`

1. Two layers: the regulated BECS (donor record, collection, testing, labelling, inventory) and the engagement layer. Platforms integrate as a BECS front-end (NHS, Lifeblood), a recruiting layer beside centres (DonorUA, DonorSearch) or a national registry (Russia's ЕИБД). Bedonor starts as a recruiting layer built to grow into both others.
2. Capacity is planned per site, area, donation type and **blood group** (blood ~1 h, plasma ~1.5 h, platelets ~2 h); NHSBT caps short-notice centre cancellations at 4.5%. Check-in by digital card/QR, with an in-centre monitor of donors who completed the questionnaire but have not arrived.
3. Two questionnaire versions (new/returning 37 questions vs regular 31 "since your last donation"), look-back windows, per-question codes triggering extra tests, staff decision block (Accept/Suspend until/Withdraw/Referral), timestamped consent.
4. **Attendance outcome codes** (donated, low Hb, samples only, no donation) make no-show, deferral and conversion KPIs computable; attempted donations earn credit.
5. Deferral engine: temporary with end date or permanent, physician override, eligibility date per type, automatic "eligible again" notice.
6. Daily lab results to a registry; plasma quarantine release automated even when the retest happened elsewhere.
7. Stock in days of supply with Green→Red alerts, hospital online ordering; segmented recall bases (O-negative, Ro, platelet, plasma donors).
8. Request moderation (Pending→Approved/Rejected) publishes need, never patient identity. KPIs: units collected, cancellation rate, NPS, stock days.
9. Avoid letting the platform decide eligibility or rebuilding BECS modules; add a same-day QR queue ticket for walk-in culture (inferred).

### 1.10 Drives, events and organisations — `drives-and-organizations.md`

1. Organised collection is half the supply (Vitalant >50% from coordinator drives; CBS 225k donations from 8,000 teams; DRK West 11,000 sessions a year).
2. Host application owned by the centre: organisation type (CBS lists 30), expected-donor band, prior experience, venue type; a representative fixes date, format and goal; minimums 20–30 donors, 8–12 weeks lead, 4–5 hour windows, 10–15 minutes per donor.
3. Checklists at 12 weeks, 2 weeks, 1 week and 1 day; every donor gets an appointment; recruit beyond the goal.
4. Coordinator portal: schedule donors, lists by blood type, email campaigns, printed schedules, results and trends, behind a confidentiality agreement.
5. **Attribution codes** (sponsor code, link, QR), one code per appointment, 14-day retroactive attribution; CBS counts team donations back to 1 January.
6. Recruitment kits: email and chat templates, scripts, posters, "barometer" progress screens, sector packs. Gifts must go to every participant and need centre approval.
7. Virtual drives and MatchUp; typing events ("My blood group": 200k typed, 10k became donors in five months); student and corporate programmes with seasons, minimum units and certificates; volunteer roles scoped by city.
8. Campaign calendar anchored on 14 June; Uzbekistan has no fixed national donor day but has the February "Biz donormiz!" wave and the monthly Donor Week. Avoid self-service physical drives without centre acceptance; mobile-team capacity is the real constraint.

## 2. Feature comparison matrix

Legend: Yes / Partial / No; n/a = not needed by that model. Others = Lifeblood, CBS, DRK, JRC, Kızılay, HSA, HK, MDA, SNBTS.

| Capability | DonorSearch | NHS Give Blood | Red Cross | DonorUA | eRaktKosh | Lifeblood / CBS / others |
|---|---|---|---|---|---|---|
| Verified donation ledger | Yes (moderated certificates) | Yes (centre data) | Yes (centre data) | Yes (certificates) | Partial | Yes (centre data) |
| Government identity binding | No | Partial (donor ID) | Partial (photo ID) | No | Yes (Aadhaar) | Yes (Singpass, iAMSmart) |
| Digital donor card / QR check-in | Partial (partner wallet) | Yes | Yes (Wallet) | No | Partial | Yes (DRK QR, Q-Pass) |
| Platform-owned slot booking | No (plans only) | Yes | Yes | Partial | Partial | Yes |
| Blood-group-aware capacity | No | Yes | Partial (AB plasma) | No | No | Partial (slot colours) |
| Online questionnaire / day pass | No | Partial (paper) | Yes (RapidPass) | Partial (print) | Partial | Yes (Q-Pass, eHAQ) |
| Patient blood requests | Yes (recipient cards) | No | Partial (pledges) | Yes (coordinated) | Yes (thalassemia) | Partial (recipient teams) |
| Centre approves / rejects requests | Partial (NGO) | n/a | n/a | Partial (coordinators) | Yes (SMS result) | n/a |
| Matching, alerts, contact masking | Partial (city feed) | Partial (appeals) | Partial (geo alerts) | Yes (masked contacts) | Yes | Partial (JRC, Kızılay) |
| Public stock / need per group | Yes (traffic light) | Yes (days, Green→Red) | Partial (alerts) | Partial | Yes (last updated) | Yes (CBS days) |
| "Where your blood went" | No | Yes (SMS, map) | Yes (unreliable) | No | No | Partial (Kızılay SMS) |
| Health results to donor | No | Partial (group, Hb) | Yes (vitals, A1C) | Partial | No | Yes (JRC, CBS) |
| Tiers, badges, physical awards | Yes (7 tiers, 93 badges, pins) | Yes (badges, cards, medals) | Yes (badges, merch) | Partial (state honours) | No | Partial (medals, ceremonies) |
| Leaderboards | Yes (Top-100) | No | Yes (teams) | Yes (teams) | No | Partial (club league) |
| Points / partner perks | Yes (180-day) | No | Yes (e-gift cards) | Yes (by component) | No | Partial (JRC, HK) |
| Teams, drives, virtual drives | Yes (Unity, joint donations) | Partial (kits) | Yes (sponsor portal, SleevesUp) | Yes (Teams, events) | Partial (camps) | Yes (Teams, Partners for Life) |
| Replacement donation modelled | Partial (explained) | No | No | Partial | Partial | Partial (MDA insurance) |

## 3. What Bedonor should replicate, adapt and avoid

**Replicate (proven, low risk)**
- Centre-confirmed donation ledger as the only currency; certificate upload with a pending state for history only.
- One account with a status-driven home screen, digital card/QR, favourite centres.
- Centre-owned slot booking with capacity by type and blood group, visible reasons for restrictions and cancellations, 48 h one-tap Confirm/Reschedule, 24 h and 1 h reminders.
- Same-day questionnaire with acknowledgements and QR pass, first-time vs regular versions, eligibility decided on site.
- Eligibility and deferral engine on Uzbek rules with JPAC-style copy, "eligible again" notices and a deferral-end reminder one week before.
- Stock traffic light per facility and group with a freshness timestamp; urgent-need alerts by group and region; "blood used" message within five days; vitals and blood group back to the donor.
- DonorSearch-style gamification (tiers, milestone path, annual, seasonal and loyalty badges, claim, pin, Top with filters and opt-out), physical awards with delivery states, a 14 June ceremony.
- Organiser portal, teams with calendar-year pledges and sub-teams, attribution codes, automatic post-event reports; referral gated at two confirmed donations; perks gated by a 180-day window.

**Adapt (good ideas that need local change)**
- Recipient cards + DonorUA form + eRaktKosh accept/reject → request pipeline: requester → centre approval with coded rejection reasons → fan-out → pledges → centre confirms each donation → auto-close with TTL; patient identity hidden, diagnosis optional.
- SleevesUp campaigns and Lifeblood recipient teams → "Team <patient>" pages shared on Telegram; pledges become bookings at the approving centre.
- MDA blood insurance + PP-348 free-blood entitlement → a visible "family protection" status that converts replacement donors into regular ones.
- NHS credits and Red Cross points → points by component and need, caps mirroring Uzbek intervals, credit for kept reservations and answered requests, no cash; perks per PP-348.
- RapidPass and Q-Pass → Telegram deep link to the day-of questionnaire; offline QR carrying group, Rh and Kell.
- Honorary tracking → Faxriy donor counters exactly per Resolution 202 (free only, 40/60, awarded once).

**Avoid**
- Public donor phone directories; unverified requests going live; money or "transport reimbursement" in-product; diagnosis as required free text.
- Manual certificate moderation as the main verification path; booking delegated to an external portal.
- Promotional messages to deferred donors; points without a pending state; confusing offer stacking.
- Government SSO on every action; web-wrapper apps; single-language UI; email as a required identifier; mechanics unrelated to donation (fundraising badges, virtual villages); gamifying frequency beyond legal intervals; rewarding paid donation.
- Leaderboards exposing health data without consent; reactive results or deferral reasons in push notifications; paywalled organisation features; stock data without timestamps.

## 4. Uzbekistan-specific constraints and opportunities

**Constraints**
- Replacement donation is ~50% of supply and informal; requests live in Telegram groups today. Model it explicitly or lose it.
- Rules are national (Regulation 2556) and differ from RU/UK (Hb 128 g/L for men, pulse 60–80, 2/3-month sex-specific intervals, 6-month tattoo and surgery deferral) and version-sensitive (two-stage testing from October 2026).
- Health data is special-category under ZRU-547: written or electronic consent, database registration, biometric data in-country, leaderboards opt-in.
- Age 18+ only; paid donation is legal but excluded from honorary counting, so every donation carries a paid/free flag.
- Low digital maturity at regional stations, no state API; the 2027 e-accounting system will expect PINFL and INN/SHIF codes.
- Three scripts and languages at launch (uz-Latn, uz-Cyrl, ru), name transliteration, Karakalpak and English later.
- Walk-in culture and mobile-team collection mean sessions without fixed slots must still be bookable and countable.

**Opportunities**
- Telegram-first: bot or web-app for OTP login, reminders, request broadcasts by group and region, questionnaire links, "blood used" messages, shareable badge cards; SMS fallback.
- Identity levels: phone OTP → self-declared PINFL → OneID/MyID verified, letting centres confirm donations without certificate photos.
- Legal benefits as features: employer certificate for the two paid days, meal allowance, regular-donor status (3+/year) with family entitlement, Faxriy donor progress and the 14 June list.
- A pre-loaded network (Republican Centre, 13 regional stations, hospital departments, mobile units) with per-facility stock and approval queues; mahalla, university, company, military and Red Crescent organisers.
- No functioning competitor: qonber.uz and Donortop.uz leave matching and gamification empty; PP-348 and PP-19 fund the campaigns Bedonor can instrument.

## 5. Sources index

Each report ends with its own numbered source list.

| Report | Use it for |
|---|---|
| `donorsearch.md` | Recipient cards, traffic light, badges, Top-100, bonuses, referral, Unity cabinet, API entities |
| `nhs-give-blood.md` | Group-aware booking, reminder journey, Donation Safety Check, credits, stock alerts, complaint SLAs |
| `american-red-cross.md` | RapidPass, scheduler, Health Charts, Blood Journey, rewards formula, SleevesUp, sponsor portal |
| `national-services.md` | Digital cards, Q-Pass/eHAQ, JRC points, Lifeblood Teams, Partners for Life, MDA insurance |
| `matching-platforms.md` | DonorUA and eRaktKosh request flows, matching, fan-out and spam controls, scam patterns |
| `uzbekistan-context.md` | Laws and resolutions, blood-service network, PINFL/OneID/MyID, Telegram, personal-data law |
| `medical-rules.md` | Interval matrices, thresholds, deferral tables, testing, quarantine, compatibility, shelf life |
| `gamification.md` | Mechanics catalogue, retention evidence, incentive risks, Faxriy donor path |
| `center-operations.md` | BECS integration, capacity, questionnaires, outcome codes, deferral management, stock KPIs |
| `drives-and-organizations.md` | Host applications, coordinator portals, attribution codes, kits, virtual drives |
| `00-feature-inventory.md` | Companion feature inventory (not summarised here) |
