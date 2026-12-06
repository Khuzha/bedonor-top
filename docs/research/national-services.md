# National blood services: donor-facing digital features

Research target: Lifeblood (Australia), Canadian Blood Services, DRK-Blutspendedienste (Germany), Magen David Adom (Israel), Türk Kızılay (Turkey), HSA/Singapore Red Cross, Hong Kong Red Cross BTS, Japanese Red Cross (ラブラッド), SNBTS (Scotland).
Purpose: raw research input for Bedonor PRDs (features, flows, rules, edge cases). Architecture is out of scope.
Date: 2026-10-13. Method: web search + page reads of official sites, app-store listings, press releases, FAQs, Wikipedia and local guides in EN/DE/TR/JA/HE. Items marked "(inferred)" or "(not verified)" were not confirmed by a primary source. Hosts that refused connections (ha.org.hk, mdais.org JS pages, kolzchut.org.il, pc.co.il) are listed in the gaps.

---

## 1. Overview

All nine services are monopoly or near-monopoly national collectors (Red Cross / Red Crescent societies, NHS, government agencies). Their digital products therefore do not need "find a donor for my patient" marketplaces; they optimise the donor lifecycle: recruit, book, screen, check in, donate, thank, recall. Common building blocks observed:

- A donor account keyed by a donor number issued at the first donation, usually with a **digital donor card** carrying a barcode/QR used for check-in (DRK, JRC, CBS, Lifeblood, HSA, HK).
- **Slot-based appointment booking** with reminders (push/SMS/email/LINE), calendar export and in-app cancel/reschedule. Appointment holders get queue priority over walk-ins (HSA, SNBTS appointment-only).
- **Pre-donation questionnaire at home** (CBS Q-Pass, HSA eHAQ, JRC 事前問診, DRK Spende-Check/Reise-Check, HK self-evaluation, Scotblood 16-question quiz) with the explicit rule that the final eligibility decision is made on site.
- **Eligibility countdown / status-driven home screen**: "when you can give again" (Lifeblood, DRK dashboard, JRC 次回献血可能日, Kızılay Bağış Bilgilerim, HSA "schedule next appointment 12 weeks later").
- **Sharing of health results** with the donor: Hb, blood pressure, pulse, bleed time, volume (CBS, Lifeblood), full lab panel 2–5 days later (JRC 15 items), Gesundheitscheck behind 2FA (BRK).
- **Recognition**: count-based milestones with physical items (pins, cards, certificates, medals, quaich, mugs), annual ceremonies on World Blood Donor Day, plus newer **points/loyalty** schemes (JRC 20-point gifts, HK GIFT·OF·LIFE, Lifeblood opt-in gifts).
- **Group/team programmes** (Lifeblood Teams, CBS Partners for Life, Kızılay Kan Bağış Ligi, HK Elite Partners, SRC Blood Champion awards) with public tallies and annual pledges.
- **Supply signalling** to the public (CBS days-on-hand widget and "Blood Signal", HSA stock info in app, JRC blood-type-specific 献血依頼 requests, Kızılay 50,000-unit alarm).
- **Side benefits**: MDA blood insurance for donor and family — the single most relevant idea for a country where relatives are asked to bring replacement donors.

---

## 2. Feature inventory

### 2.1 Lifeblood (Australian Red Cross Lifeblood)

**App: "Lifeblood"** (formerly "Donate Blood"; rebranded v3.0 on 18 Aug 2025; iOS 16.4+; English only; 4.9★ from 40K ratings; 13+).
- Register as a donor; book and manage appointments and "sync with your calendar"; find nearest centre with hours and directions.
- "Watch your donation tally grow"; "Check when you can give life again with the donation countdown"; eligibility check and FAQ.
- Digital donor card ("now just a tap away"), redesigned v3.1 (29 Sep 2025) with Apple Wallet.
- Health statistics: "view their latest health readings, see how they compare within their ranges" plus articles; blood pressure is shown; screening Hb is measured at every donation; ferritin tested at first donation and every 10 blood donations.
- Milestones section ("because some things deserve a humble brag"), donation history and milestone tracker, inbox/message centre, pinned "donor support", a "News" feed (new bandages, limited-edition gifts), check-in functionality, team statistics (v3.7.85, Oct 2026).
- Plasma emphasis: plasma every 2 weeks (~90 min), whole blood every 12 weeks; "plasma is needed every 33 seconds"; top donors exceed 900 donations (record 1,173).

**Lifeblood Teams** (group programme).
- Team types: Community, Workplace, Recipient (e.g. "Bleed4Brent" started by a parent of a child with leukaemia).
- Creator becomes a **Lifeblood Champion**; anyone (org, school, club, friends) can start; join via Teams → My Teams → search → submit; you need not be an active donor to register.
- "Every donation from here on will count towards your team tally" (no retroactive counting mentioned). Champions book up to 7 people online; 8+ or transport by phone (13 14 95).
- Public tally lookup by team name (no login); champions see monthly / year-to-date tallies.
- **Blood drives**: 12 national drives with windows (e.g. Tertiary 14 Feb–14 May; Tech 1 Jul–30 Sep; Defence 1 Sep–30 Nov); teams automatically contribute during the window; promo kits (posters, intranet, social).
- **Donate with a Friend** (app-only): inviter must be a prior donor, invitee only registered; add friend under Account → My friends via generated link; book "With a friend" for same date/time; friend has 12 hours to confirm; one friend per booking; both must do the same donation type; separate bookings (one cancels, the other stays); seating together is best-effort.

**Recognition**: opt-in **gifts program** (from 28 Nov 2022) – limited-edition donor-only gifts (t-shirts, mugs, socks) at donation goals; rationale: >70% of donors supportive of more recognition, 40,000 first-time donors never return, >60% make fewer than three donations. 2022: 27,810 donors reached milestones over 25, 2,703 reached 100. Historic badges at 12/25/50/75/100.

### 2.2 Canadian Blood Services (GiveBlood)

**App: GiveBlood** (all provinces except Quebec; EN/FR following device language; 4.9★/56.7K; 500k+ installs; watchOS/visionOS builds).
- Book / view / cancel; map of centres with services and amenities; bookmark favourite locations; available time slots; calendar + reminders; notification settings; sign-up and profile.
- **Donor card** stored in app; donation history with social sharing; "Your Impact" visualisation; **selfie frames** (v4.12.2).
- **Q-Pass**: complete the donor questionnaire at home on the day, the app "will retrieve your Q-pass" (QR code) to present at check-in.
- Stats: blood type, number of donations, latest hemoglobin, bleed time, collection volume; compatible blood types.
- Partners for Life team view and team progress.

**Partners for Life** (>8,000 teams; >225,000 donations/year). Models: group donation (reserve a block of appointments, invite the team; Lifebus transport in some regions), adopt a donor centre, social-media champion, **pledge-based** (annual pledge Jan 1–Dec 31, "If you have already donated this year, the count will be retroactive to January 1"). Join: create account → "partners" → "join a team" → select → book via team bookings or individually. Champions sign a Code of Conduct; CBS may replace a champion; team results page and social sharing; "giving in honour" of a memory, recipient, milestone or celebration; milestone donors get "a token of appreciation".

**Supply signalling**: homepage inventory widget for all 8 types — status label ("Good supply"), days of inventory on hand (seen: AB+ 17, A+ 8, O+ 6, O− 5), rule "especially needed when below 8 days", CTA "Find a donor centre"; cross-links to plasma, organ/tissue and the stem cell registry. **Blood Signal** = emergency appeal activated when inventory is critical (e.g. 2013: ~12,000 unfilled appointments, 51,000 needed); channels seen: website banner, social, media. Push/email as Blood Signal channels: (inferred).

**Recognition**: milestones at 1st, 10, 25, 50, 75, 100, 125, 150, 175, 200, 250, then every 50. Items: pin only (1, 10, 125, 175…), pin + card (25, 250, 350…), pin + card + certificate (50, 100, 150, 200), pin + certificate (75, 300, 400…). Pins at the centre; cards/certificates mailed within 4–8 weeks; donors may opt out of physical certificates by phone. National awards (Lifetime Achievement, Logan Boulet, Partnership, etc.).

**Rules**: age 17+; whole blood every 56 days (registered male) / 84 days (registered female); plasma 6–56 days by programme; platelets 14 days; tattoo/piercing 3 months; online eligibility quiz ("ABCs of eligibility").

### 2.3 DRK-Blutspendedienste (Germany) — Blutspende-App & Digitaler Spenderservice

One app shared by the regional DRK services (West, Nord-Ost, NSTOB, Baden-Württemberg–Hessen, BRK Bayern); web twin at spenderservice.net. Login with **Spendernummer** (issued after first donation) + email; first-time donors can reserve a slot without an account.
- **Digitaler Blutspendeausweis**: barcode "ersetzt den gedruckten Ausweis vollständig", scanned contactlessly at Anmeldung together with photo ID. Data: Spendernummer, Name, Geburtsdatum, Blutgruppe; the QR variant adds Adresse, Geschlecht, Rhesus- and Kell-Faktor (useful with poor connectivity). Apple Wallet (iOS), PassWallet/PassAndroid (Android), no Google Wallet. Activation requires consent in "Spenderservice → Blutspendeausweis"; revoking consent deletes the card. DRK West stopped issuing plastic cards on 1 Jan 2021.
- **Dashboard** adapts to Spendestatus (just donated / in Wartezeit / spendefähig): shows Spendefähigkeit, reservations, Terminvorschläge nearby, Spendehistorie; last-donation date is imported the day after donating.
- **Terminreservierung** "in drei Klicks"; reserve, move, cancel without extra registration; BRK uses an **Ampelsystem** (traffic-light colours for free slots); 40,000+ Blutspendeaktionen per year; export to calendar; email reminders; "Meine Spendeorte" preferred locations drive email invitations instead of postal letters.
- **Spende-Check** (quick eligibility) and **Reise-Check** (travel deferral) in app; reminder the day before with a quick Spende-Check; on the day: preparation hints + digital card; after donation: "persönliche Rückmeldung" and motivation for the next donation; Spenderbefragung (feedback survey).
- Spendehistorie with **Spendebestätigung as PDF** per donation; Blutgruppe under "Meine Daten"; BRK: **Gesundheitscheck / Laborwerte** downloadable behind two-factor authentication; address change; Push and dashboard messages; nationwide donor **Forum**; Gewinnspiele; free hotline 0800 11 949 11.
- **Rules** (BW-Hessen FAQ): 18+, ≥50 kg, 56-day interval, men max 6 / women max 4 donations per 365 days; tests incl. HIV, HAV/HBV/HCV, syphilis, parvovirus B19, West Nile (May–Nov); tattoo 4 months; dental 24 h; no payment (refreshments only).
- **Ehrungen**: Blutspendeehrennadel since 1953; since 1999 at 10, 25, 50, 75, 100 … 300 but regionally different: BRK 3, 10, 25, 50 …; Hamburg 50/100/150/200 (100+ at city hall); DRK West diamonds from 50; NSTOB/Mecklenburg-Vorpommern dropped badges in 2019 for artist-designed mugs ("Heldenpott") at 5, 10, 25, 50. Urkunde for 3/10 handed out on site; at 25 the pin on site and certificate by post; ceremonies by local Red Cross or mayors.
- Wait-time: no live queue/wait-time feature found; the model relies on slot reservation. (gap)

### 2.4 Magen David Adom (Israel)

- **"My MDA" (מד"א שלי) app**: ambulance request, chat/video with dispatch, sharing personal/family medical data with crews, first-aid courses and certificates, volunteering, medical news — and **blood donation**: real-time list of nearby donation points with hours and navigation (pc.co.il). MDA requires donors to **schedule an appointment** at donation sites; the site list is updated daily on mdais.org/blood-donation. Languages: (not verified; mdais.org pages did not render).
- Volunteer-built aggregator dam.org.il: daily drives searchable by city and date range (both optional), map refreshed every 10 minutes, MDA permanent stations shown in pink, link into MDA's appointment system; rule shown in UI: first-time donors over 60 and repeat donors over 65 may only use permanent stations; over 65 need annual physician approval.
- **Blood insurance (ביטוח דם)** — the distinctive benefit: a voluntary donor receives personal civil insurance for themselves, spouse and children (dam.org.il wording: "immediate family"); valid one year starting two months after the donation; renewed by donating again; while valid, covered persons "are entitled to receive any amount of blood and its components at any hospital … without having to find suitable donors themselves".
- **Rules** (dam.org.il Q&A): age 17 with parental form, 18+ free; ≥50 kg; whole blood every 3 months (may be tested ~2.5 weeks early), platelets monthly, plasma monthly; 480 cc; tattoo/piercing 4 months; antibiotics +3 days; insulin-dependent diabetes and anaemia excluded; process up to 20–25 minutes; valid ID required; 1,500 units needed per day; blood type by phone (03-5300400), letters only if a problem is found; ~290,000 units/year, 90% from mobile units.

### 2.5 Türk Kızılay (Turkish Red Crescent)

**App: "Türk Kızılay Mobil Kan Bağışı"** (launched 9 Dec 2021; iOS/Android; App Store 1.9★ from 88 ratings — crash complaints, e.g. "Bağışlarım sekmesi çalışmıyor").
- Login by **SMS verification**; new donor registration even without prior donation; profile photo, contact preferences (iletişim tercihleri); without login: donation points map and FAQ ("bilgi bankası").
- **Randevu**: filter donation points by il (province), tarih (date), ekip türü (team type: fixed centre vs mobile team); map by current location with navigation; choose bağış noktası, bağış türü (tam kan, aferez, kök hücre), date, time; confirmation by **e-mail and SMS**; cancel and rebook.
- **Bağış geçmişi** (history) and **kan grubu belgesi** (blood-group certificate) downloadable "tek tıkla" — the FAQ tells donors to download the app to get their blood-group card.
- **Ödül Kriterleri**: progress graphics toward medals; earned medals shown on profile. Scheme: 10th donation Bronz madalya, 25th Gümüş, 35th Altın, 45th Plaket; presented by Kan Bağışı Merkezleri from 14 June (World Blood Donor Day) of the following year.
- **SMS programme** (FAQ): donors are texted when their blood is used, on their birthday, and about mobile campaigns; opt-out on request.
- **Rules**: 18–65 (first-timers under 61; 65–70 once a year with doctor approval); >50 kg; men every 90 days, women every 120 days; TC kimlik mandatory; HBV/HCV history permanently excluded; HAV/HEV 12 months.
- **kanver.org** web: "Randevu Al", "Bağış Noktaları", "Bağış Bilgilerim" (history, next eligible date, medals); **Kan Bağış Ligi** — fans donate in the name of football clubs, public ranking (Galatasaray 19,696; Fenerbahçe 17,693; Beşiktaş 12,535; Trabzonspor 3,328 …; 18 clubs) with the message "birlik algısını mücadele duygusunun önüne geçirmek"; **"1 Kan 3 Can 3 Fidan"** (one donation = three lives = three saplings); **"Okulumda KANpanya Var"** school programme with the Ministry of Education since 2006 (EU project 2014–16: 20,632 donation teams, 890,292 units); "#KanDostum İyilik Sensiz Olmaz" is an awareness campaign, not a referral mechanic.
- **Stock**: target daily stock ~100,000 units, "alarm" below 50,000; 8,000–10,000 units collected and used per day; network of 18 regional blood centres, 68 donation centres, 80 fixed points, ~150 mobile teams/day at ~300 locations. A public per-group stock dashboard was not found on the homepage (gap).

### 2.6 HSA Singapore / Singapore Red Cross (DonateBlood)

**App: DonateBlood** (HSA; 4.8★/2,929; English; iOS 15.6+; all services behind **Singpass**).
- Schedule appointment; fill the Donor Health Assessment Questionnaire and Declaration (eHAQ) at booking — "to save time at the Bloodbank"; questionnaire later got multi-language support; update particulars via Singpass; donation history; **donor card**; locate blood banks; request mobile-drive information; news; **blood stock information**; appointment reminder defaults to one day before. Review themes: forced Singpass re-logins, repeated T&C acceptance, profile/bloodbank sync issues.
- Web portal donateblood.hsa.gov.sg: My Donation Appointment, Donation History, Update My Particulars, Health Assessment Form, Donor Card.
- **Queue rule**: "Making an appointment … gives you priority in the queue"; walk-ins join the walk-in queue; phone booking 6220 0183. No live queue numbers found (gap).
- Process: registration 5–10 min at check-in counter with photo ID (NRIC/work pass/passport; foreigners without local address need a citizen guarantor) → questionnaire → weight + finger-prick Hb (men 13.0, women 12.5 g/dl) → screening interview with BP/pulse/temperature 10–15 min → donation 5–10 min (350–450 ml; apheresis up to 45 min) → rest 10 min → "schedule next appointment 12 weeks later (4 weeks apheresis)"; total 45–60 min. Five bloodbanks; apheresis only at HSA.
- Rules: 16+ with parental consent, ≥45 kg; cold 1 week, fever 4 weeks, antibiotics 7 days, COVID 28 days, tattoo 3 months; country A–Z travel deferral list (e.g. Netherlands 28 days for West Nile); online "Check eligibility" self-help.
- **Recognition (SRC)**: 5th and 10th medallions collectable at any bloodbank; **Youthphoria** (16–25) at 20; Bronze 25; Silver 50 men / 35 women; Ruby 75/50; Gold 100/70; Diamond 125/100; Champion of Champions 150/125; Titanium 175/135; Medal for Life 200/150 — engraved medals at the Champion Blood Donor Recognition Ceremony on World Blood Donor Day, with collection letters; extra appreciation for donating in your birthday month and the **HOPE Programme** (≥3 donations/year). Organisational **Blood Champion** Gold (>350 units) / Silver-Merit (>150 units). Stats: 60,000 regular donors, 70% repeat, youth 36% (2009); Youth Donor Club / Youth Ambassador Programme; "Blood Donor Tree" family campaign.

### 2.7 Hong Kong Red Cross Blood Transfusion Service (HK Blood)

**App: HK Blood** (EN + Traditional Chinese; 1.8★/284 — login failures and missing records; login via **iAMSmart** or biometrics).
- Book next appointment; look up donation records; search where to donate; **self-evaluate eligibility**; news and promotions; push notifications.
- Earlier gamification: "collecting & exchanging blood type characters and build your own village" — removed ("blood villagers will be dismissed") with the 2024 UI update.
- **GIFT·OF·LIFE loyalty programme** (announced 22 Aug 2024): points after each donation, redeem "latest and limited blood donation souvenirs"; v2.2.0 (Feb 2026) added points detail and **expiry reminder**. Exact points per donation/expiry: (not retrieved — host blocked).
- Web **eDONOR**: check records and book within the next 30 days at any donor centre; the website lists locations, hours and **estimated waiting times** per centre.
- Rules: first donation 16–66 (continue to 76 if donated in last 2 years); >41 kg; 16–17 parental consent, 3/yr with ≥150 days; men 5/yr ≥75 days; women 4/yr ≥105 days; flu/fever 14 days; medication 7 days; tattoo/piercing/acupuncture 12 months; group donation from 3 people, mobile team from 50; 10 donor centres (approx. 9:30–21:30).
- **Awards**: Annual Donor Award Ceremony for donors reaching **25 donations or any multiple**: 4,081 awardees in 2024/25 (record), 127,800 donors gave ~219,200 units; **Elite Partnership Award** to 31 partners (corporates, community orgs, blood-vehicle operators, universities, secondary schools); University Blood Donation Marathon (13 institutions, 2,800+ units, 1,200 first-timers).

### 2.8 Japanese Red Cross — 献血Web会員サービス「ラブラッド」(Love Blood)

- Web member service since Nov 2018 (replaced 複数回献血クラブ, unified national real-time reservations); app since 28 Sep 2022 (2.9★/1,257; iPhone only; Dec 2023 chatbot for medication/vaccination pre-screening). Physical 献血カード issuance/renewal ended 4 Jan 2026; reception is "unified on the app".
- **Registration**: 本会員 with 10-digit 献血者コード + date of birth (code recovery by phone number + DOB); **プレ会員** (pre-member, app-only) for under-16s / never-donated: countdown to eligible age, quizzes earning points, events/volunteer search, reserve first donation.
- **予約**: all permanent 献血ルーム nationwide; deadline previous day 17:00, some venues up to 1–3 hours before; cannot reserve for 15–30 min after donating (record sync); cancel in app before the deadline, else phone.
- **事前問診** in app; cannot pre-decide eligibility; corrections on site.
- **Check-in**: show the app barcode (献血者コード); fallback without phone: kana name + DOB + address verification.
- **献血記録**: history since April 2005; **検査結果** 2–5 days after donation: 生化学検査 7 items (ALT, γ-GTP, total protein, albumin, cholesterol, glycoalbumin…) and 血球計数 8 items (RBC, Hb, WBC, platelets…); 血液型; **次回献血可能日** on the dashboard (earlier dates are not bookable).
- **ポイント**: three types — 献血ポイント (donating), 予約ポイント (only if you donate at the reserved date/place; forfeited otherwise), 応諾ポイント (when 献血依頼 contact setting is "yes" and you respond); blog-reported values: 400 mL 10 pts, 200 mL 2 pts, component 4 pts (varies by period); **20 points = one 記念品** (daily goods, original goods; no cash); expire **396 days** after the last reception; conditions: member on donation day, email/LINE deliverable, 献血依頼 consent on; redemption via app, pick-up or mail per blood centre.
- **Notifications**: email, **LINE**, push: 献血依頼 (type-specific requests — platelets, RBC, Rh-negative, HLA matches), next-eligible-date reminders, events, campaigns; collab drops (Attack on Titan LINE stickers for download; Sumikko Gurashi kits for the first 30,000).
- **回数表彰**: gifts at 10/30/50; 銀色有功章 at 70; 金色有功章 at 100; 感謝状 at 200 and every 100 thereafter; 処遇品 (drinks, snacks, daily goods) on the day.
- Standards (general JRC rules, not re-verified here): 400 mL men 17–69 / women 18–69, ≥50 kg; men 12 weeks, women 16 weeks; yearly 1,200 mL / 800 mL; component donations every 2 weeks. 2018 baseline: 2.7 M donors/year, 1.76 M donating once.

### 2.9 SNBTS — Scottish National Blood Transfusion Service (Scotblood)

- No native app found; **online donor account** (donor.scotblood.co.uk): find a session, make/view/cancel appointments, update details; "All our sessions are run by appointment"; phone 0345 90 90 999; 16-question online eligibility check; **SMS** for appointment reminders (opt-in via "Reminder" dropdown) and last-minute session status; next invitation after ~16 weeks.
- Session flow: health check form (medical, lifestyle, travel; "more than 200 rules"), new donors receive a donor card with blood group and donor number, 500 ml water on arrival, finger-prick Hb (second sample if borderline), consent statement, 5–15 min donation, rest + snack; after-care: no strenuous exercise/alcohol/smoking for a period; **report illness within two weeks** by phone (24h medical line) or email — "critical for determining blood usability".
- Rules: first-time 17–65, continue to 72 and beyond with a donation in the last 2 years; ≥50 kg; women 17–19 need >168 cm or >65 kg or chart assessment; 12 weeks whole blood; plasma/platelets every 4 weeks, ideally 4–6/yr; MAT test for platelet donors; malaria 4 months; tattoo 4 months; tests incl. HEV, HTLV, sickle, HbA1c (some); positive results → contact and support.
- **Awards**: bronze 10, silver 25, gold 50, **100 = badge + quaich** (Scottish cup); annual Donor Award Ceremony (Glasgow City Chambers; 2016 attendees had ≥75 donations and ≥25 years) with the Scottish Blood Donor Association; NHSBT England (not SNBTS) has moved to digital badges.

---

## 3. Entities and statuses observed

| Entity | Attributes / statuses seen |
|---|---|
| Donor | donor number (Spendernummer, 献血者コード 10 digits, NRIC/TC kimlik-linked), blood group + Rh (+ Kell in DRK QR), gender-specific interval rules, **status**: eligible / in waiting period / just donated / deferred (temporary, permanent) / pre-member (JRC) / over-age with doctor approval (MDA, Kızılay) |
| Donor card | physical (being phased out: DRK 2021, JRC 2026) → digital with barcode/QR, wallet pass; consent-gated (DRK); downloadable blood-group certificate (Kızılay) |
| Appointment | slot at fixed centre or mobile team; states: reserved → reminded (day-before) → checked-in → donated / no-show / cancelled / rescheduled; "with a friend" link with 12-hour confirmation (Lifeblood); block reservation for a team (CBS); booking windows (HK next 30 days; JRC until 17:00 previous day) |
| Questionnaire | Q-Pass / eHAQ / 事前問診 / Spende-Check: completed-at-home with QR; valid for the day; never final (on-site decision) |
| Donation | type (whole blood 350–480 ml, 200/400 ml, plasma, platelets, apheresis, stem cell), measurements (Hb, BP, pulse, temp, volume, bleed time), confirmation PDF, lab results (2–5 days), "blood used" event (Kızılay SMS) |
| Team / partner | champion (code of conduct), members, join by search, pledge (calendar year), tally (public), drive window, Elite/Champion partner awards, league ranking by club |
| Milestone / award | count thresholds (tables differ per country and gender), items (pin, card, certificate, medal, quaich, mug, engraved medal), delivery (on site, mailed 4–8 weeks, annual ceremony on 14 June), opt-out |
| Points ledger | earn events (donation, reservation kept, request accepted, quiz), expiry (396 days), threshold redemption (20), souvenir catalogue with limited stock, expiry reminder |
| Inventory signal | per blood type days-on-hand with status label and "needed below N days", national alarm thresholds (50,000 units), emergency appeal state (Blood Signal), type-specific requests pushed to matching donors |
| Site / session | fixed centre, mobile team, hours, estimated waiting time (HK), slot availability traffic light (BRK), permanent-station-only rules for older donors (MDA) |
| Notification | push, email, SMS, LINE, postal invitation (replaceable by email), dashboard message; contact preferences and opt-outs |
| Blood insurance policy | insured persons, start = donation + 2 months, duration 1 year, renewal by donating |
| Post-donation illness report | 14-day window, phone/email, drives discarding the unit |

---

## 4. Lessons and ideas for Bedonor

**Replicate**
1. Donor number + digital card with barcode/QR as the backbone of check-in; include blood group, Rh and (optionally) Kell in the QR payload so blood centres can read it offline (DRK). Allow adding to Apple/Google Wallet and a downloadable blood-group certificate (Kızılay).
2. Status-driven home screen: "you can donate again in N days" with gender-specific intervals and annual caps as configurable rules (DRK 56 days/6–4 per year, Kızılay 90/120 days, HK 75/105 days). Block booking before the eligible date (JRC).
3. Home questionnaire → QR pass (CBS Q-Pass, HSA eHAQ) with the explicit rule that eligibility is decided on site; add a travel check (DRK Reise-Check) and a medication/vaccine chatbot (JRC).
4. Appointment priority over walk-ins (HSA) and a slot availability traffic light (BRK). Day-before reminder with a mini self-check (DRK); SMS/Telegram channel for session cancellations (SNBTS).
5. Health results back to the donor: Hb, BP, pulse, volume (CBS/Lifeblood) and lab panels a few days later (JRC 15 items) — a strong retention hook; guard sensitive results with 2FA (BRK) and handle positive infectious results through a human contact flow (SNBTS).
6. Recognition stack: count milestones with physical items delivered via the centre or post, plus an annual ceremony on 14 June; gender-adjusted thresholds (Singapore) are worth copying because women donate less often; youth tier (Youthphoria 20 at age 16–25) and 5th/10th medallions collectable at any centre.
7. Points/loyalty with clear rules: reservation-kept bonus and request-accepted bonus (JRC) directly reward the behaviours the centres need; 396-day expiry nudges annual return; expiry reminders (HK).
8. Teams: champion role, public tally, pledge per calendar year with retroactive counting (CBS), blood-drive windows (Lifeblood), football-club league (Kızılay) — in Uzbekistan this could map to mahallas, universities, companies and Pakhtakor/Bunyodkor-style clubs.
9. Supply transparency: per-type days-on-hand with "needed below 8 days" (CBS) and type-specific requests to matching donors (JRC 献血依頼; Kızılay SMS).
10. "Your blood was used" SMS and birthday SMS (Kızılay) — cheap, emotional, measurable.
11. Blood insurance for donor and family (MDA): a regular voluntary donor's relatives get blood without having to find replacement donors — the most direct lever against Uzbekistan's replacement-donation habit.
12. Pre-member accounts for under-18s with a countdown and quizzes (JRC), school programme (Kızılay "Okulumda KANpanya Var").

**Avoid**
- Mandatory government SSO for every action (HSA Singpass, HK iAMSmart) produced the worst-rated apps (1.8★–2.9★) with forced re-logins and missing records; use OneID/MyID for identity binding once, then phone + OTP/Telegram login.
- Crashing history tabs (Kızılay) and records not syncing with the centre system (HSA): donation history must be the most reliable screen.
- Game mechanics that are later removed (HK blood villagers): keep gamification tied to real behaviour (donations kept, requests answered).
- Physical-only awards with no in-app trace (SNBTS/DRK): show milestone progress and item status (earned / to collect / mailed) in the app.

**Uzbekistan adaptations**
- Trilingual UI (uz-Latn, uz-Cyrl, ru) + en; questionnaire translated (HSA added multi-language questionnaires after launch — do it from day one).
- Telegram bot for reminders, session status, type-specific appeals and "blood used" messages; SMS as fallback (+998).
- Identity: PINFL as the donor key, OneID/MyID for one-time verification; QR card for centres with weak connectivity (DRK offline QR payload).
- Replacement donation: model a "donate for a patient" link (Lifeblood Recipient Teams) plus the MDA-style family entitlement so replacement converts into regular voluntary donation.
- Mobile teams dominate collection in Israel (90%) and Turkey (~150 teams/day): the booking model must treat mobile sessions as first-class sites with their own slots and navigation.
- Interval and age rules must be a configurable rule set per centre (observed ranges: 56–120 days; age 16/17/18 to 60–76).

---

## 5. Comparison matrix

Legend: ✔ confirmed, ~ partial/indirect, ✖ not found, ? unverified.

| Feature | Lifeblood AU | CBS CA | DRK DE | MDA IL | Kızılay TR | HSA SG | HK RCBTS | JRC JP | SNBTS SCO |
|---|---|---|---|---|---|---|---|---|---|
| Native donor app | ✔ (4.9★) | ✔ (4.9★) | ✔ | ✔ (multi-purpose) | ✔ (1.9★) | ✔ (4.8★) | ✔ (1.8★) | ✔ (2.9★) | ✖ web account |
| Digital donor card / barcode-QR check-in | ✔ Wallet | ✔ card + Q-Pass QR | ✔ barcode+QR, Wallet | ✖ | ~ blood-group certificate | ✔ donor card | ? (eDONOR) | ✔ barcode, cards ended 2026 | ✖ physical card |
| Home questionnaire → pass | ~ eligibility check | ✔ Q-Pass | ✔ Spende-/Reise-Check | ✖ | ✖ | ✔ eHAQ | ✔ self-evaluation | ✔ 事前問診 + chatbot | ✔ 16-q quiz, paper form |
| Appointment booking + cancel | ✔ + calendar | ✔ + calendar | ✔ 3 clicks, Ampel | ✔ required | ✔ SMS/email confirm | ✔ priority queue | ✔ 30-day window | ✔ until 17:00 prev. day | ✔ appointment-only |
| Queue / wait-time info | ✖ | ✖ | ✖ (slots) | ✖ | ✖ | ~ priority rule | ✔ estimated wait on web | ✖ | ✖ |
| Next-eligible countdown | ✔ | ~ | ✔ dashboard | ✖ | ✔ Bağış Bilgilerim | ~ "12 weeks later" | ✖ | ✔ 次回献血可能日 | ~ invite at 16 wks |
| Health results to donor | ✔ BP etc. | ✔ Hb, bleed time, volume | ✔ Laborwerte (BRK, 2FA) | ~ phone | ✖ | ✖ | ✖ | ✔ 15 lab items | ✖ |
| Milestone recognition | ✔ app milestones + gifts | ✔ 1/10/25/50… pins | ✔ Ehrennadel / mugs | ✖ | ✔ 10/25/35/45 medals | ✔ 5…200 medals, gender-adjusted | ✔ 25 & multiples ceremony | ✔ 10/30/50/70/100 | ✔ 10/25/50/100 quaich |
| Points / loyalty | ~ opt-in gifts | ✖ | ✖ | ✖ | ✖ | ✖ | ✔ GIFT·OF·LIFE | ✔ 20-pt gifts, 396-day expiry | ✖ |
| Teams / partners | ✔ Teams, drives, friend | ✔ Partners for Life | ✖ (Forum only) | ✖ | ✔ Kan Bağış Ligi, schools | ✔ Blood Champion orgs | ✔ Elite Partners | ✖ | ✖ |
| Stock signal to public | ~ appeals | ✔ days-on-hand + Blood Signal | ✖ | ✖ | ~ alarm thresholds in media | ✔ in app | ✖ | ✔ type-specific requests | ✖ |
| Deferral / illness self-report | ~ | ~ | ✔ Spende-Check | ✖ | ✖ | ✖ | ✔ | ✔ | ✔ 14-day phone/email |
| "Blood used" / impact message | ~ lives saved | ✔ Your Impact | ✔ Rückmeldung | ✖ | ✔ SMS | ✖ | ✖ | ✖ | ✖ |
| Donor benefit | ✖ | ✖ | ✖ | ✔ blood insurance | ✖ | ✖ | ✖ | ✖ | ✖ |
| Languages | EN | EN/FR | DE | ? | TR (store says EN) | EN (+ questionnaire langs) | EN/繁中 | JA | EN |

---

## 6. Sources

1. https://apps.apple.com/au/app/lifeblood/id1438603103 — Lifeblood app description, version history (v3.0 rebrand, Wallet card, team stats).
2. https://www.lifeblood.com.au/contact/donate-blood-app — app page: milestones section, pinned inbox/health stats/support, news.
3. https://www.lifeblood.com.au/donors/other-ways-to-help/lifeblood-teams — team types, Champion role.
4. https://www.lifeblood.com.au/faq/donating-group — joining teams, tally counting, 7-person online booking, public tally lookup.
5. https://www.lifeblood.com.au/donors/other-ways-to-help/lifeblood-teams/donate-with-a-friend — friend booking rules (12-hour confirm, one friend, same type).
6. http://www.lifeblood.com.au/donors/other-ways-to-help/lifeblood-teams/about-blood-drives — national drive windows, champion kits.
7. https://www.lifeblood.com.au/news-and-stories/media-centre/media-releases/lifeblood-gifts-program-boost-donations — opt-in gifts program, retention statistics.
8. https://www.lifeblood.com.au/news-and-stories/media-centre/media-release/bloody-legends-australias-top-donors-reach-mega-milestone — plasma every 2 weeks, 900+ donation donors.
9. https://www.lifeblood.com.au/news-and-stories/vital-reads/2022-stats-and-snacks — 27,810 milestone donors, 2,703 at 100 (via search summary).
10. https://apps.apple.com/us/app/giveblood/id804765636 — GiveBlood features, Q-pass, selfie frames, EN/FR.
11. https://mwm.ai/apps/giveblood/804765636 — GiveBlood ratings, Your Impact, stats in reviews.
12. https://www.blood.ca/en/ways-donate/partners-life — Partners for Life models, code of conduct.
13. https://www.blood.ca/en/ways-donate/partners-life/group-donations-and-pledge-based-partnerships — 8,000 teams, pledge Jan–Dec, retroactive counting, join steps.
14. https://www.blood.ca/en/article-tags/blood-signal — Blood Signal activation examples.
15. https://www.blood.ca/en — inventory widget (days on hand, "below 8 days" rule), cross-promotion.
16. https://www.blood.ca/en/blood/recognition-programs — milestone table and delivery rules.
17. https://www.blood.ca/en/blood/am-i-eligible-donate-blood/abcs-eligibility — intervals 56/84 days, platelets 14 days.
18. https://www.blutspende.de/app — DRK BW-Hessen app: dashboard, digital Ausweis, Wallet, services.
19. https://www.blutspendedienst.com/services/digitaler-blutspendeausweis — BRK card data incl. QR fields, activation/consent, wallet.
20. https://www.blutspendedienst.com/services/blutspende-app — BRK app: Ampelsystem, Reise-Check, Gesundheitscheck with 2FA.
21. https://www.pharma-relations.de/digital-health/drk-neuer-digitaler-begleiter-erleichtert-den-weg-zur-blutspende~n16052 — App 2.0: status dashboard, day-before reminder, feedback.
22. https://www.spenderservice.net/ — Digitaler Spenderservice feature list.
23. https://www.blutspende-leben.de/app — NSTOB app page: email invitations, forum, giveaways.
24. https://www.blutspendedienst-west.de/magazin/blutspende/hinweis-zur-nutzung-der-blutspende-app — physical cards discontinued 1 Jan 2021.
25. https://www.blutspendedienst-west.de/magazin/blutspende/blutspende-app-digitaler-spenderservice — Spendestatus, preferred locations, forum.
26. https://www.blutspende.de/magazin/blutspende-hautnah/alle-infos-auf-einen-klick-die-blutspende-app — last-donation import, push, survey.
27. https://terminreservierung.blutspendedienst.com/ — reservation login options, unauthenticated first-timers.
28. https://www.blutspende.de/blutspende/haeufig-gestellte-fragen-faq — German donor rules (56 days, 6/4 per year, tests).
29. https://www.drk-blutspende.de/services — Nord-Ost services, 40,000 actions/year, hotline.
30. https://de.wikipedia.org/wiki/Blutspendeehrennadel — Ehrennadel thresholds by region, Heldenpott mugs.
31. https://play.google.com/store/apps/details?id=il.org.mda.mymada&hl=en_US — My MDA app features (via search summary).
32. https://www.pc.co.il/news/113488/ — MDA blood-donation app: real-time nearby points (via search summary; page 403 on fetch).
33. https://www.kolzchut.org.il/he/ביטוח_אישי_אזרחי_לתורמי_דם — blood insurance rules (via search summary; page 403 on fetch).
34. https://www.dam.org.il/qa/ — Israeli donor Q&A: age, intervals, 480 cc, insurance, results by phone.
35. https://www.dam.org.il/where-to-donate/ — daily drive map, filters, permanent stations, age rules.
36. https://afmda.org/news/blood-donation/ — appointments required, daily site list.
37. https://apps.apple.com/tr/app/türk-kızılay-mobil-kan-bağışı/id1570115004?l=tr — Kızılay app features, rating, crash reviews.
38. https://www.iletisim.gov.tr/turkce/yerel_basin/detay/turk-kizilay-mobil-kan-bagisi-uygulamasi-kullanima-sunuldu — launch 9 Dec 2021, booking flow, Ödül Kriterleri.
39. https://www.kanver.org/Haberler/HaberDetay/6808 — app feature summary.
40. https://www.iletisim.gov.tr/turkce/yerel_basin/detay/kizilay-gonullu-kan-bagiscilarini-onurlandiriyor — medal thresholds 10/25/35/45, 14 June presentation.
41. https://www.kanver.org/EKutuphane/sss — Kızılay FAQ: 18–65, 90/120 days, SMS when blood used, blood-group card in app.
42. https://www.kanver.org/ and https://www.kanver.org/KanHizmetleri/KanLigi — kanver portal actions, Kan Bağış Ligi club rankings.
43. https://www.kanver.org/KanHizmetleri/KanBagisiRandevu — web booking flow and Bağış Bilgilerim.
44. https://www.kanver.org/sayfa/ana-sayfa/okulumda-kanpanya-var/247 — school programme numbers.
45. https://www.aa.com.tr/tr/gundem/turk-kizilayin-kan-stoklari-alarm-veriyor/2800560 — stock thresholds and network size (via search summary).
46. https://apps.apple.com/sg/app/donateblood/id1574378554 — DonateBlood features, Singpass, review themes.
47. https://www.hsa.gov.sg/blood-donation/donation-process/during-donation/ — step timings, Hb thresholds, next appointment rule.
48. https://www.hsa.gov.sg/blood-donation/donation-process/how-to-prepare/ — appointment priority, questionnaire at booking.
49. https://www.hsa.gov.sg/blood-donation/can-i-donate — eligibility and deferrals.
50. https://giveblood.sg/ — eligibility summary, five bloodbanks.
51. https://www.redcross.sg/give-blood/recognising-my-efforts/ — full award tiers, HOPE, birthday recognition.
52. https://www.hsa.gov.sg/announcements/national-blood-programme-honours-outstanding-donors-on-world-blood-donor-day/ — donor statistics, youth programmes.
53. https://apps.apple.com/hk/app/hk-blood/id1387423207?l=en-GB — HK Blood features, GIFT OF LIFE, iAMSmart, languages, rating.
54. https://www5.ha.org.hk/RCBTS/hkblood-intro?lang=en — app intro incl. blood-type village (via search summary; host refused fetch).
55. https://www5.ha.org.hk/rcbts/news/news20240822?lang=en — GIFT OF LIFE announcement (via search summary; host refused fetch).
56. https://www.info.gov.hk/gia/general/202506/14/P2025061400681.htm — 2025 award ceremony numbers, Elite Partners.
57. https://alea.care/resources/blood-donation-hong-kong — HK eligibility, eDONOR 30-day booking, waiting-time info.
58. https://www.jrc.or.jp/donation/club/ — ラブラッド overview, pre-member, notifications.
59. https://www.jrc.or.jp/donation/blood/news/2022/0928_028549.html — app launch, pre-questionnaire.
60. https://www.jrc.or.jp/donation/blood/news/181102_005478.html — 2018 launch, unified reservations, donor statistics.
61. https://apps.apple.com/jp/app/献血web会員サービス-ラブラッド/id1629819569 — app description, chatbot, reviews.
62. https://www.bs.jrc.or.jp/bc9/okinawa/2022/09/post-175.html — member benefits, request notifications.
63. https://www.kenketsu.jp/Faq — official FAQ: deadlines, barcode, results 2–5 days, points conditions, cards ended Jan 2026.
64. https://kenketsumap.com/guide/loveblood and https://kenketsumap.com/guide/point and https://kenketsumap.com/guide/kinenhin — points rules, lab items, awards (secondary guide).
65. https://www.living-web.net/献血カードのアプリが誕生… — collab download campaigns.
66. https://www.scotblood.co.uk/giving-blood/faqs/ — intervals, tests, booking channels.
67. https://donor.scotblood.co.uk/dwp/portal/dwa — online donor account features.
68. https://www.scotblood.co.uk/giving-blood/can-i-give-blood/ — eligibility, 16-question checker.
69. https://www.scotblood.co.uk/giving-blood/what-happens-when-i-give-blood/ — session flow, illness reporting window.
70. https://www.scotblood.co.uk/news/do-we-have-your-number/ — SMS reminders (via search summary; page 404 on fetch).
71. https://www.sabs.org.uk/snbts-glasgow-blood-donor-awards-2016/ — award ceremony criteria.
72. https://www.blood.co.uk/the-donation-process/recognising-donors/ — UK award tiers incl. Scottish quaich (via search summary).
