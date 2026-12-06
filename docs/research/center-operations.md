# Blood centre operations and centre-facing software — research report

**Research target:** what blood centre / blood bank software provides at product-feature level, and how a national donor platform integrates with it.
**Date:** 2026-10-13. **Method:** direct reading of primary pages, forms and strategy PDFs (search quota was exhausted, so sources were reached by URL; see §4.4). Statements marked *(inferred)* are not confirmed by a source.

## 1. Overview

Blood centre software sits in two layers. The regulated core is the **Blood Establishment Computer System (BECS)** — WellSky Blood Centers, MAK-SYSTEM eProgesa, Haemonetics El Dorado/SafeTrace, Russia's АИСТ — which owns the donor medical record, collection, component manufacturing, testing, ISBT 128 labelling, inventory, distribution and recalls, and is validated as a medical device. Around it sits the **donor-engagement layer**: NHS Give Blood, Lifeblood's Donate Blood app, Vitalant's app, Canadian Blood Services' GiveBlood, the Russian "Служба Крови" app, and independent platforms such as DonorUA and DonorSearch that recruit donors for state blood centres they do not operate.

National platforms integrate with centres in three observed ways: (1) **as the front end of the BECS** (NHSBT, Lifeblood, Vitalant, CBS) — booking, questionnaire, results and "where your blood went" messages come from centre data; (2) **as a recruiting layer beside the centres** (DonorUA: "Automated system for recruiting and managing blood donors", 22 centres, recruitment time cut from 2–3 days in 2018 to 20 minutes; DonorSearch: centre directory, need signalling, badges, partner bonuses); (3) **as a national registry/exchange** (Russia's ЕИБД, operated by FMBA under Government decree № 901 of 31 May 2023, whose АИСТ subsystem exchanges donor, donation and test data daily between all connected organisations). Bedonor starts as (2) and should be designed to grow into (1)/(3).

## 2. Feature inventory

### 2.1 Appointment slots, capacity and session planning
- **Capacity is planned against demand by blood group, not just chairs.** NHSBT: "We carefully manage appointments to make sure we collect the right amount of blood to meet hospital demand"; sessions are scheduled "based on daily blood type requirements" and mobile teams "spread appointments out so that we are taking donations of the most in-demand blood each day". Priority groups are stated openly ("we particularly need donors who are O negative, B negative and Ro blood types"); female AB‑negative donors "will find it harder to make an appointment" because male AB donors are preferred.
- **Scale/rules:** "50,000 appointments to fill every week"; "27 main donor centres, where we have permanent teams" (open "most days", more slots) vs community venues ("church halls, sports centres, mosques, football stadiums and hotels") visited "2 or 3 times a year"; a mobile-venue donor "would normally expect … an appointment within 4 months"; the online system "is updated with cancellations"; 24/7 booking with a "real-time view of current appointment availability"; plasma donors "can book multiple appointments in advance"; reminders.
- **Slot length depends on donation type.** Lifeblood: blood "10 minutes to donate, 60 minutes for the whole appointment"; plasma "45 minutes … up to 1.5 hours"; platelets "60 minutes … about 2 hours". NHSBT West End: blood 5–10 min/≈1 h, platelets up to 90 min/≈2 h, plasma not offered there; floors keep separate schedules — capacity is per site, per area and per donation type.
- **Centre-side cancellations are a KPI.** NHSBT Business Plan 2026/27: "No more than 4.5% of booked appointments cancelled at short notice by NHSBT" (short notice = "within two days of booked appointment"), 3% by 2028/29; causes cited: "staff sickness, venue, equipment or transport issues".
- **BECS side:** WellSky Blood Centers "manage donor calls list, scheduling, and reminders, as well as assign vehicles, equipment, and staff" and "capture information for each drive and assess its productivity".
- **Walk-ins:** no major service documents a walk-in policy on the pages read; NHSBT and Lifeblood present appointment-only flows *(inferred: walk-ins are handled as staff-created same-day bookings)*.

### 2.2 Donor identification, check-in and queue management
- Lifeblood on-the-day flow: welcome "Have your ID ready" (~10 min) → questionnaire → private health check, finger-prick haemoglobin and blood pressure (5–10 min) → chair (10–15 min) → 5 min rest → refreshments (15 min).
- Digital donor cards: Lifeblood "Easy-access donor card … just a tap away"; CBS GiveBlood "Store and retrieve your donor card"; Vitalant app "access your donor ID", with Face ID and MFA.
- Haemonetics Donor360 (plasma centres): donors "skip the kiosks at the center and check in using a simple QR code scan"; an "in-center monitor" lists donors who completed the questionnaire but have not arrived, and staff can follow up "prospects who started but didn't complete". NexLynk DMS spans "donor questionnaire, screening, and queue management to plasma collection, donor payments, and quality assurance" to cut "door-to-collection times".
- NHSBT roadmap: "eDonor check in", "Single registration process", "Off Session Hb Testing, eDSC and Off-Session Screening". Russia: examination includes checking "базе данных донорства крови и ее компонентов" and regional health systems (order № 215н).

### 2.3 Pre-donation questionnaire and consent
- **NHSBT Donation Safety Check** exists in two versions: FRM421 (new and returning donors, 37 questions) and FRM420 (regular donors, 31 questions, framed "Since your last donation have you…"). Question blocks by look-back window: *ever* (medicines, HIV, HTLV/viral haemorrhagic fever contact, hepatitis, injected drugs incl. body‑building/tanning agents, syphilis/gonorrhoea, "ever been told that you should not give blood", heart/serious illness, operations, transfusion, CJD and dated historic-risk items); *last 7 days* (seen a doctor/dentist; OTC medicines); *last 2 weeks* (illness/fever); *last 4 weeks* (contact with infectious disease); *last 8 weeks* (vaccinations); *last 3 months* (sexual-risk block incl. new/multiple partner + anal sex, PrEP/PEP, drugs during sex, sex for money/drugs); *last 12 months* (tattoo/piercing, acupuncture, blood exposure, hepatitis contact); *travel* (outside UK, ≥6 months abroad, malaria/unexplained fever, ≥4 weeks in Central/South America/Mexico, birthplace).
- Each question carries a **DT CODE** (J, S/E, T/R, C, R, L, M/F, V, W) that triggers extra tests (e.g. malaria, T. cruzi, West Nile, HBV anti-core) — the questionnaire drives the testing panel.
- **Staff decision block** on the form: "Accept", "Suspend until …/…/…", "Withdraw", "Set Medical Bar", "Medical Referral", "Attention Clinical Support Team", plus "CST/Donor Records" sign-off.
- **Consent** (6 clauses): tests performed, "a sample of my blood will be kept for three years", "if my donation gives a positive result … I will be contacted", records kept "for a minimum of 30 years", alternative uses (research, QA), and that incomplete answers "could potentially cause patient harm or death".
- **Same-day electronic questionnaires:** Vitalant "Fast Track" must be completed "same day as your appointment, any time after 12:01 a.m."; the donor prints or saves a "ticket/pass" shown at check-in; saves "up to 20 minutes"; "If any of the above steps were not followed, you will have to answer the questions again". WellSky: "full CASI (Computer Assisted Self Interview) including health history, physicals, and consent forms"; Donor360: questionnaire "before their visit".

### 2.4 Health screening and vitals
- NHSBT: finger-prick Hb; "at least 125g/l for women and 135g/l for men"; a venous re-test "using different equipment" if borderline; failed Hb → "wait at least 3 months"; 500 ml water pre-donation; form fields "Hb Pass/Fail", "Session Hb result … g/L".
- Lifeblood: finger-prick Hb + blood pressure. Vitalant: medical-history review, staff "determine the best donation type for you", samples for typing and infectious-disease testing.
- Platelet-donor suitability is assessed at a normal appointment (veins, height/weight, samples), results "within 4 weeks"; some donors need "a short second appointment" for antibody testing (NHSBT).
- NHSBT strategy: "Post-donation testing of red cell donors which personalises their donation intervals".

### 2.5 Donation recording (outcomes, unit numbers, incidents)
- **Attendance outcome codes** (NHSBT Donation Record): "01 Donated, 02 Low Hb, 03 Other samples only, 04 No Donation – No numbers, 05 No Donation – Numbers issued, 06 No Donation – Pack labelled". Other fields: Donor No, Panel/Sub Panel, Group, Ethnic Code, "DONATION TYPE: Whole Blood / Apheresis / Autologous", Donation No, "PACK HOLD CODE", vein and arm used, "Needle adjusted Y/N", "Uneventful donation Y/N", "Incident Record", "Reconciliation", per-step staff signatures "in accordance with SOPs", and "Total / Award" (running count feeding milestone awards).
- **Unit identification (ISBT 128, ICCBBA):** the Donation Identification Number is "13-character globally unique" with "No duplication worldwide … in 100 years"; Facility Identification Number assigned by ICCBBA (US$250, one per processing location recommended); 8-character Product Code (5-char product description + collection type + division); 100×100 mm label with DIN upper-left, ABO/RhD upper-right, product code lower-left, expiry lower-right; all products from one donation event share the DIN; purpose: recalls, adverse-event investigations, the "donor to patient link". NHSBT: "labelled with a unique barcode so it can be traced at every stage".
- **Manufacturing controls (BECS):** WellSky "Over 40 safety checks in the labeling process", "Only transfusable products move to inventory with safety checks at packing", "returns, outdates, and product quarantine".
- **Adverse reactions:** NHSBT donor-facing categories: feeling faint/unwell, bruising and arm pain, arterial puncture ("rare"); donors are told to call if unwell within 2 weeks. *(inferred: centres code reactions per the ISBT/IHN donor-complication standard — vasovagal immediate/delayed, with/without injury; haematoma; nerve irritation; arterial puncture; citrate reaction for apheresis.)*
- Attempted donations are recorded and rewarded: Vitalant gives 100 points for an "Attempted donation (scheduled appointment)".

### 2.6 Deferral management
- **Model:** temporary ("Suspend until" date) vs permanent ("Withdraw", "Set Medical Bar"), with escalation ("Medical Referral", "Clinical Support Team"); donor-facing question "Have you ever been told that you should not give blood?" closes the loop. WellSky: "dynamic eligibility calculation" and "Deferral tracking through notification to the donor".
- **Rule examples with numbers.** NHSBT: age 17–65 first time, "up to 72 if you've donated before (or older if you donate regularly)"; weight 50–158 kg; intervals "every 12 weeks" (men), "every 16 weeks" (women), haemochromatosis "as often as every 6 weeks"; pregnant/baby in last 6 months; infection "healed and recovered … for at least 14 days"; new-partner anal sex 3 months; transfusion since 1 Jan 1980 permanent; low Hb 3 months. Vitalant (US): age 16 with consent, ≥110 lb, "eight weeks between whole blood donations", respiratory virus ≥5 days, tattoo/unregulated piercing 3 months, pregnancy 6 weeks, transfusion 3 months, injectable PrEP 2 years. Canada: whole blood "every 56 days for males, every 84 days for females", plasma "every 6–14 days", platelets "every 14 days". Russia (RU Wikipedia summarising orders): weight ≥50 kg; whole blood ≤5/yr men, ≤4/yr women, "не менее 60 дней" apart; tooth extraction 10 days; tattoo/acupuncture 1 year; ОРВИ 1 month; menstruation 5 days; abortion 6 months; 1 year after childbirth, 3 months after lactation; >2 months abroad → 6 months.
- Takeaway: eligibility date must be computed per donation type from last-donation and deferral records, and the centre's physician decision always overrides platform self-assessment.

### 2.7 Lab testing, results and donor notification
- NHSBT tests every donation for blood group, syphilis, HBV, HCV, HEV and HIV (serology + NAT), HTLV on first and selected donations, plus conditional malaria, T. cruzi, West Nile and CMV; "Any donation that is reactive on any one of the screening tests cannot be used"; "we will inform you and offer you appropriate advice".
- Russia: each donation tested for anti-HIV‑1/2 + p24, HBsAg, anti-HCV, syphilis, and NAT for HIV/HBV/HCV; results must reach ЕИБД "ежедневно, в течение одного рабочего дня"; fresh-frozen plasma is released from quarantine only when a later donor sample ("не менее чем через 4 месяца", SanPiN 3.3686‑21) is negative — АИСТ automates "карантинизации и выпуска … плазмы из карантина" even when the re-test was done elsewhere, "без очной явки донора".
- Donor-facing results: "Служба Крови" app — "viewing medical and laboratory test results in real-time" and "online consultations with blood service specialists"; Lifeblood app — blood type and "health statistics"; NHSBT app — "find out more about your blood type", "see your donation milestones".
- **"Where your blood went":** NHSBT — "When your donation has been issued to a hospital, you will receive a text message to let you know where it was used"; Lifeblood — "We'll send you a text to let you know which hospital your blood went to".

### 2.8 Donor recall, outreach and urgent-need broadcasting
- Notification types (Vitalant app): appointment reminders, Fast Track reminders, eligibility notifications, "when there is a need for donations", urgent-need alerts. Homepage banners: Vitalant "Urgent Need for Donors, Especially Type O-negative and Platelet Donors!"; Lifeblood "Blood supplies have fallen to their lowest level in a decade … We need 16,000 donors this week"; CBS shows "days of inventory on hand" per group and flags "especially needed" below 8 days.
- **Segmented recall:** NHSBT tracks donor bases per segment (O‑neg 111.6k, Ro 29.4k, B‑neg 20.6k, platelets 14.7k, plasma 12.5k; "Plasma donor base – donors that have donated plasma at least once in the previous 12 months"), uses "Marketing automation", and opened its London mobile centre first to "donors of Black heritage who have signed up to give blood but not yet donated" and "existing donors who have Ro blood"; goal: "donors donate less frequently and we can call on them when we really need them".
- DonorUA: donors register "аби адресно отримувати сповіщення, коли у вашому місті буде потрібна саме ваша кров"; weekly regional need posts on social channels incl. Telegram/Viber; a "Потрібні донори?" entry point for hospitals; donors see "recipients in your city who need your blood type".
- DonorSearch centre directory filters: "Цельная кровь / Плазма / Тромбоциты / Эритроциты / Гранулоциты", "Работают в СБ/ВС", "Работают вечером", "Можно сдавать без прописки", "Можно пройти типирование"; partner perks run "180 дней после подтвержденной донации".

### 2.9 Inventory, stock levels, expiry, thresholds, hospital ordering
- NHSBT publishes red-cell and platelet stock by ABO/Rh in **days of stock** ("O- 3.5 days, A- 11.0 days"), targets "6 days of stock" (red cells) and "minimum of 1 days' stock for platelets (except AB-)", updated Mon/Wed/Fri; shortage framework **Green → Pre-Amber → Amber → Red** ("severe, prolonged shortages which impact on clinical activity") with hospital actions (substitutions, reduced-dose platelets). Business-plan KPIs: "Blood stock stability 5.5–8.0 days" (2025/26 average 7.2, year-end 7.7), "OTIF (inc. Ro) 96.4%" → 97.7%, "Integrated blood stocks data management: minimum of 20 hospitals live".
- Hospital services: OBOS "online blood ordering system", VANESA "submit their blood stock usage, and get real-time reporting"; deliveries are routine, ad-hoc or emergency ("2,200 emergency deliveries"); "55% of red cell requests included specific characteristics".
- Shelf life (NHSBT): red cells "up to 35 days", platelets "up to 7 days", plasma "up to 3 years".
- WellSky Transfusion: "at-a-glance view of product availability", "Color-coded charts … number of products within specific expiration date ranges", "more than 60 built-in automated safety checks … including 15 at the time of transfusion".
- Open-source systems model stock as units per group, decremented on approved requests (sumitkumar1503; suraj-savle "real-time inventory monitoring").

### 2.10 Mobile drives, community sessions, pop-ups and drive coordinators
- NHSBT: community venues 2–3 visits/year; London mobile centre serving 18 venues, with accessibility notes ("steps to enter with no ramp or lift"); "50 mobile collection teams", "1,280 collection team staff", "300 vehicles".
- Lifeblood WA pop-up: "around 40 extra blood donations a day", 12-month trial; site selection weighs "proximity to our processing centres, population size, estimated donation rate, suitable venue availability, access to regional communities, and availability of qualified staff". Mobile centre pages show per-date hours and a booking link per location.
- Vitalant hosting: "either an inside location that meets specific requirements for staff and equipment or an outside location suitable for a bloodmobile"; an Account Manager; "online recruitment tool, Coordinator Portal, after signing our Blood Drive Coordinator Confidentiality Agreement"; "virtual blood drive" where donors give at any centre.
- Corporate programmes: DonorUA "Корпоративний день донора", "DonorUA for Teams" (30+ teams by 2023); DonorSearch "День Донора" at companies.

### 2.11 Patient blood requests and replacement donation (centre moderation)
- **DonorUA request form fields:** "Прізвище", "Ім'я", "По батькові", "Дата народження"; "Тип донації" (whole blood, platelets, plasma, granulocytes); "Група крові" with Rh; "Хвороба" (dropdown); "Центр крові" (dropdown of centres); "Місце лікування"; "Необхідна кількість донорів"; "Опишіть вашу ситуацію"; "ПІБ контактної особи, хто ви для реципієнта"; "Телефон"; "Електронна адреса"; "Шукаєте донора для себе?"; consent to personal-data processing; anti-fraud notice (report anyone asking for card numbers "від нашого імені"). One patient may need "5–7 донорів"; >7,500 requests processed.
- DonorSearch offers "Найти донора" (/helpme/); DonorUA moved centre addresses into the logged-in cabinet in wartime.
- Open-source patterns: patient requests "specific blood group and unit", admin "approve or reject", approved donor donations add to stock, statuses "Pending, Approved, Rejected"; donor-sync lets hospitals "Request blood directly from registered donors" with phone/email verification.

### 2.12 Reports and KPIs
- NHSBT reports: units collected (1.43m target), Ro units (55k = "53% of demand"), short-notice cancellation rate (≤4.5%), NPS (87→90), donor-base volume/mix by group, stock days, OTIF, system availability, regulatory non-compliance. Strategy baselines: "800,000 Active donors", "40%: Under 40 years old", "45%: Male", "1,424,000 whole blood donations", "80,300 component donations"; goals "20% increase donor base and donor retention", "17% increase in RhD neg donors".
- Vendor reporting: WellSky per-drive productivity and "utilization, inventory management, and patient history reports"; NexLynk door-to-collection analytics. DonorUA publishes "230,681 registered donors" and "8,612+ patient requests".
- Not found as published numbers: no-show (DNA) rate, deferral rate, registration-to-donation conversion *(inferred standard KPIs; NHSBT's "new donors less attrition" phrasing shows they are tracked internally)*.

### 2.13 Staff roles, permissions, audit trail, multi-site, national registry
- Segregation of duties is physical on the NHSBT form: separate signatures for registration, screening, set-up, "CD second check", venepuncture, needle removal, final pack/sample check, reconciliation; records kept ≥30 years under BSQR 2005/GDPR.
- BECS compliance: WellSky "FDA 510(k) cleared", cGMP guides, "WellSky Quality and Compliance" for documents/accreditation. ICCBBA recommends a FIN per processing site — unit numbers are site-scoped.
- **ЕИБД/АИСТ (Russia):** operator FMBA; АИСТ "обеспечивающая учет результатов исследования донорской крови … на этапах заготовки, хранения, транспортировки и клинического использования, а также информационный обмен между подключенными организациями"; connected organisations upload daily; the mechanism "позволяет устранить привязку донора к конкретной организации-заготовителю" and reduce "необоснованной утилизации плазмы". *(inferred: АИСТ's classic modules are registry/регистратура, physician/врач, laboratory, collection/заготовка, quarantine, storage, issue/экспедиция, reports.)*

### 2.14 Recognition handled on the centre side
- Milestones are centre data: NHSBT "Total / Award" on the donation record; Lifeblood "Donation history and milestone tracker", "New milestone recognition".
- Points: Vitalant whole blood 200, plasma/Power Red 400, platelets 775, attempted 100; expiry "a rolling 15 months from the date of their last donation"; gift cards over $600/year have tax consequences.
- State honours: "Почётный донор России" at 40 blood donations, or 60 plasma, or 25 blood + plasma to 40, or <25 blood + plasma to 60; annual payment 19,497.68 ₽ (2026), paid leave, priority care. DonorUA: 100 points per donation, "DonorUA Awards" at 40+ donations, donors upload the "довідка" to confirm. DonorSearch: virtual badges, souvenirs, top-donor ranking, ambassador programme.

## 3. Entities and statuses observed

| Entity | Fields / states seen |
|---|---|
| Donor | Donor No, panel/sub-panel, ABO/Rh, ethnic code, segment (O‑neg, Ro, B‑neg, platelet, plasma; "active" = donated in 12 months), eligibility date per donation type, total donations/award |
| Appointment | booked → attended / DNA / cancelled by donor / cancelled by centre (short notice ≤2 days); type; site + area; per-date hours for mobile sites |
| Attendance | outcome codes 01 Donated, 02 Low Hb, 03 Other samples only, 04–06 No donation (no numbers / numbers issued / pack labelled); Hb pass/fail + value |
| Questionnaire | version (new/returning vs regular), per-question DT codes, staff decision Accept / Suspend until / Withdraw / Medical bar / Medical referral; consent signed |
| Donation | DIN (13 chars), type (whole blood/apheresis/autologous), pack hold code, vein/arm, uneventful Y/N, incident record |
| Deferral | temporary (end date) / permanent; reason; set by screener or clinical team |
| Test result | per marker: negative / reactive → confirmatory; donor informed; sample retained 3 years |
| Component/unit | product code, ABO/RhD, expiry (RBC 35 d, platelets 7 d, plasma 3 y); quarantine → available → issued → returned / outdated / discarded |
| Stock | days of stock per group; Green / Pre-Amber / Amber / Red; hospital orders routine / ad-hoc / emergency; OTIF |
| Blood request | DonorUA fields (§2.11); Pending → Approved / Rejected; donors needed count; closed |
| Drive/session | venue, dates, hours, staff, vehicles, equipment, expected donations (≈40/day pop-up), coordinator |
| Reward | points per procedure, 15-month expiry, milestone awards, honorary status |

## 4. Lessons and ideas for Bedonor

### 4.1 Replicate
1. **Capacity by donation type and blood group.** Slots have type-specific durations and per-area capacity; centres should be able to cap bookings per group and show "especially needed" groups.
2. **Attendance outcome codes** (donated / low Hb / samples only / no donation) and "attempted donation" credit — this is what makes no-show, deferral and conversion KPIs computable.
3. **Two questionnaires** (first-time vs regular "since your last donation"), look-back windows, hidden per-question test triggers, staff decision block and timestamped consent; same-day completion rule with a QR pass.
4. **Deferral engine:** temporary with end date vs permanent, physician override, automatic next-eligible date per type, and donor notification when eligible again.
5. **Closing the loop:** "your donation went to hospital X" SMS/Telegram, blood-type reveal, milestone recognition, and results visible in the cabinet.
6. **Stock as days of supply with colour alerts** and a national shortage protocol; urgent-need broadcasts targeted by group, city and eligibility date.
7. **Mobile/corporate sessions** with a coordinator portal, per-date schedules and expected-donation targets.
8. **Short-notice cancellation rate, NPS and donor-base mix** as headline KPIs; **site-scoped ISBT 128-style unit numbering** kept out of the public portal.

### 4.2 Avoid
- Letting the platform decide medical eligibility — it pre-screens; the centre's screener records the decision.
- Publishing patient identity on requests; publish need (group, component, centre, count) only — DonorUA's anti-fraud warning shows requests attract scammers.
- Hiding centre data behind login by default; rebuilding BECS manufacturing/testing modules instead of integrating.

### 4.3 Uzbekistan adaptations
- Identity: PINFL/OneID/MyID as the donor key; a national deferral/test-result registry modelled on ЕИБД so a deferral at one centre is visible to all *(inferred need)*.
- **Replacement donation** should be a first-class request type: linked to hospital, patient (anonymised), centre and target donor count, with the centre approving/rejecting and closing when donors are credited — DonorUA's form is the template.
- Telegram as the primary channel for reminders, eligibility and urgent-need pushes; questionnaire in Uzbek (Latin/Cyrillic) and Russian; honorary-donor thresholds aligned with national law.
- Walk-in culture: offer a same-day queue ticket (QR) alongside appointments; show live wait estimates per centre *(inferred)*.

### 4.4 Gaps
Unreachable or unreadable: MAK-SYSTEM (TLS failure), Haemonetics eLDonor/eQue (pages removed; only plasma NexLynk/Donor360 found), eRaktKosh (geo-blocked), DonorUA Pro (host offline), DonorSearch centre cabinet and request form (JavaScript-only), yadonor.ru and redcrossblood.org (403), Uzbek blood-service sites, Lifeblood Teams page (404). The АИСТ module list is inferred; order № 215н was not read.

## 5. Sources

- NHSBT donor site https://www.blood.co.uk/ — pages read: the-donation-process (470 ml); the-nhsgiveblood-app; getting-an-appointment (+ appointment-availability, appointment-faqs: capacity by group, 50,000/week); who-can-give-blood, can-i-give-blood (rules); haemoglobin-and-iron (125/135 g/l); tests-we-carry-out; the-journey-of-a-blood-donation (shelf life, SMS); after-your-donation, if-youve-just-donated; about-our-donation-venues (+ london-west-end, mobile-blood-donor-centre); plasma/who-can-donate-plasma; platelets.blood.co.uk/become-a-platelet-donor; giving-blood-for-the-first-time.
- NHSBT forms FRM421/FRM420 (Donation Safety Check + Donation Record): https://nhsbtdbe.blob.core.windows.net/umbraco-assets-corp/38027/frm421-sample-only.pdf and …/38026/frm420-sample-only.pdf
- NHSBT hospital portal https://hospital.blood.co.uk/ and /business-continuity/blood-stocks/ (days of stock, Green/Pre-Amber/Amber/Red)
- NHSBT Business Plan 2026/27 https://nhsbtdbe.blob.core.windows.net/umbraco-assets-corp/39505/202627-nhsbt-business-plan.pdf (KPIs) and Blood Supply Strategy …/30201/31573-0251nd-blood-supply-strategy.pdf (operating model)
- Lifeblood https://www.lifeblood.com.au/ — /contact/donate-blood-app; /donors/blood-plasma-platelets/{making-a-donation, donation-process, on-the-day}; /blood/donor-centre/index; /donor-centre/nt/darwin-donor-centre; /donor-centre/act/canberra-mobile-donor-centre-brindabella; WA pop-up media release (2024)
- Vitalant https://www.vitalant.org/ — /app; /resources/rewards; /learn/blood-donation-process; /eligibility; /donate/health-history-questionnaire; /host-a-blood-drive/{learn-about-hosting-a-blood-drive, manage-your-blood-drive}
- Canadian Blood Services https://www.blood.ca/en (inventory days by group); /en/blood/am-i-eligible-donate-blood; GiveBlood app https://apps.apple.com/ca/app/id804765636
- WellSky https://wellsky.com/blood-centers/ , /hospital-donor-management-system/ , /blood-bank-software/
- Haemonetics https://plasma.haemonetics.com/software-solutions/nexlynk-dms , …/donor360
- ICCBBA / ISBT 128 https://www.iccbba.org/ , https://iccbba.org/faq/ , https://iccbba.org/our-standard/
- DonorUA https://donor.ua/ — /request (form fields), /faq, /about, /business, /centers
- DonorSearch https://donorsearch.org/ , /bloodstations/ (filters), https://partnership.donorsearch.org/
- Russia: "Служба Крови" app https://www.rustore.ru/catalog/app/com.hintsolutions.donor ; FMBA letter on ЕИБД/АИСТ https://transfusion.ru/2026/08-17-2.pdf (index https://transfusion.ru/); https://ru.wikipedia.org/wiki/Донорство_крови ; https://ru.wikipedia.org/wiki/Почётный_донор_России
- Open source: https://github.com/topics/blood-bank ; https://github.com/topics/blood-bank-management-system ; https://github.com/sumitkumar1503/bloodbankmanagement (roles, statuses); https://github.com/suraj-savle/blood-bank-management-system ; https://github.com/saad2134/donor-sync ; https://github.com/Devzstudio/BloodBank ; https://github.com/imShakil/BloodBank
- WHO Blood donor selection guidelines (overview page) https://www.who.int/publications/i/item/9789241548519
