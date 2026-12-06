# Community blood-request matching platforms — research report

**Target:** DonorUA (Ukraine), eRaktKosh (India), Friends2Support, BloodConnect, Simply Blood, LifeBank (Nigeria), Damu-Sasa (Kenya), J Blood Match (Nigeria), Blood Link / RedLife / GeoBlood (Pakistan), BADHAN / BloodLine / Roktoshare / RoktoLagbe / Blood Hero / Peyeci (Bangladesh), Facebook Blood Donations, plus academic prototypes (BLOODR, "BloodConnect" JSIR 2025) and scam reporting.
**Purpose:** raw research input for Bedonor PRDs (features, flows, business rules, edge cases). Architecture is out of scope.
**Date:** 2026-10-13. Items marked **(inferred)** are my interpretation, not a documented fact.

---

## 1. Overview

Community matching platforms sit between three worlds: a **registry of willing donors**, a **stream of requests** from patients/relatives/hospitals, and the **licensed blood centres** where donation actually happens. None of the studied platforms collects blood itself; all of them say so explicitly ("BloodConnect is not a blood bank", "Blood Link is not a blood bank", "Roktoshare is not a medical institution").

Three operating models were observed:

1. **Coordinator-mediated** (DonorUA, BloodConnect, Sankalp, All India Blood Helpline): a request lands in a coordination centre; humans verify it, then the system fans out notifications to donors in the right city with the right blood group. DonorUA reports first donor scheduled "within 20 minutes" of a form submission and 7,000–8,600 patient requests closed since 2015.
2. **Self-service marketplace** (Simply Blood, RedLife, I Save Life, RoktoLagbe, J Blood Match bot, Facebook Blood Donations): the requester posts, software verifies (OTP, documents, or an "AI agent" review of 2–5 minutes at Simply Blood), compatible nearby donors are pushed an alert and accept/decline; contacts are exchanged only after acceptance.
3. **Public directory** (Friends2Support, PakDonor, Peyeci): donors' names and phone numbers are listed openly by blood group and city; seekers call directly. Cheap and resilient, but it is the model most exposed to harassment and scams; Friends2Support must print "Do not pay any amount to any person promising supply of blood packets or arranging donors" on its home page.

Separately, **state/blood-bank systems** (eRaktKosh in India; the Ukrainian UTCC platform; Damu-Sasa and LifeBank as B2B SaaS/logistics) expose stock availability and accept formal requests (thalassemia patients, hospitals) that a blood bank **accepts or rejects**, which is exactly the "blood centre approves/rejects requests" behaviour Bedonor needs.

Across platforms the recurring design problems are the same: fake or stale requests, "travel money" scams, donor fatigue from over-notification, donors who pledge and do not show up, and leakage of patient contact data. The best-run platforms solve these with document verification, contact masking, eligibility cooldowns, per-donor contact caps, proof-of-donation uploads and reporting/blocking tools.

---

## 2. Feature inventory

### 2.1 Donor registration and profile

- **DonorUA (app.donor.ua):** free registration; eligibility stated as 18+ with no upper age limit, ≥50 kg (some centres require 60 kg). Profile holds blood group, Rh and city of residence; login via email/password, Facebook or Google. Recognised by the Ministry of Health as a donor registry. Cabinet (кабінет донора) sections: planned donations (Запланувати кроводачу), donation history (Донації) with certificate upload, blood centres (Де здати кров), recipients (Реципієнти), events (Події), reviews of centres (Відгуки), documents (Документи), bonus programme (Бонусна програма), help (Довідка), favourite blood centres (Улюблені центри крові), statistics and badges, notification settings incl. Telegram.
- **eRaktKosh donor portal:** mobile number verified by OTP, blood group, date of birth, location; once registered the profile "becomes searchable for emergency donor requests"; "My Donations" lets donors register, track and maintain a profile; donor certificates issued; a Rajasthan integration lets donors submit health details and get an immediate eligibility status.
- **Friends2Support:** registration after OTP; User ID + password issued by SMS; profile = name, location, blood group, mobile; app supports edit profile, change password, delete account.
- **BloodConnect emergency-donor form:** full name, email, phone, date of birth, gender, blood group (8 ABO/Rh values), city/region; eligibility copy: healthy adults ≥45 kg, 18–65, "can donate every 3 months (platelets weekly, max 24 times yearly)"; donors can deregister at any contact.
- **J Blood Match (Telegram/Messenger bot):** phone, gender, age, blood group, town, local government area, state.
- **Blood Link (Pakistan):** sign up → set blood group → receive alerts → accept → donate only at authorised hospital/blood bank → upload proof; verified identity (CNIC/documents, per home page).
- **Roktoshare:** name, phone, blood type, district; organisations can bulk-upload donor CSVs with duplicate-phone filtering.
- **RoktoLagbe:** "OTP-checked. No fake profiles. Blue checkmark on every donor"; stores only blood group and donation history as medical data.
- **All India Blood Helpline:** blood group, donor category (whole blood / platelet-SDP / COVID plasma), name, contacts, **residence and workplace pincodes** (two locations per donor is a useful idea).
- **Facebook:** sign-up from profile "About" section: blood type and whether you have donated before; optional shareable donor status.

### 2.2 Donor availability and eligibility cooldown

- DonorUA's cabinet "auto-calculates the next eligible donation date" ("не треба відмічати донації, алгоритм сам рахує коли донор знову може здавати кров"). The Ukrainian UTCC platform states 450 ml per whole-blood donation, minimum 60-day interval, max 6 per year.
- Roktoshare keeps a **shared eligibility record**: 90 days (men) / 120 days (women) after the last donation; colour status green (ready), yellow (days remaining), grey (unavailable); donors toggle available/unavailable.
- RoktoLagbe enforces a 90-day cooldown automatically. BADHAN and BloodLine BD auto-calculate the next possible donation date and notify donors when eligible again.
- Friends2Support hides a donor from search for 90 days after a reported donation and re-lists on day 91; sends thank-you SMS after donation and a reminder SMS at 90 days.
- J Blood Match: post-donation feedback locks the donor from further requests until eligible (men 3 months, women 4 months).
- Blood Link: "Turn availability off anytime"; I Save Life sends eligibility reminders.
- Edge cases seen: donors who donated outside the platform (DonorUA lets them add past donations with a certificate); component-specific intervals (platelets weekly at BloodConnect vs whole blood quarterly); gender-specific intervals.

### 2.3 Blood request creation

Who may create: patient or relative (DonorUA, Simply Blood, Roktoshare, J Blood Match, RedLife, All India Blood Helpline), anyone on behalf of someone (Damu-Sasa: "anyone can request blood for others"), registered hospital/doctor (DonorUA AID hospital cabinet, BLOODR clinics, Damu-Sasa licensed professionals, LifeBank hospitals), thalassemia patients to a chosen blood bank (eRaktKosh), Pages and users (Facebook).

Field sets observed:

- **DonorUA "Потрібні донори?" form:** recipient surname, name, patronymic, date of birth; donation type (Тип донації: whole blood / platelets / plasma / granulocytes); blood group incl. "Any" (Будь-яка); diagnosis from a 500+ item list (Хвороба); blood centre (Центр крові); place of treatment (Місце лікування); number of donors needed (Необхідна кількість донорів); free-text situation; contact person name and relation to the recipient; phone; email; consent to personal-data processing. Must be filled in Ukrainian; "takes no more than 2 minutes".
- **J Blood Match:** blood type, number of units, required date, hospital location, medical reason (ailment/accident).
- **All India Blood Helpline:** blood group, patient name and age, hospital pincode, treatment purpose, contact person name and phone.
- **Simply Blood (2026 site):** patient + contact-person details "no signup wall"; units needed, **replacement availability**, related (compatible) blood groups, urgency level; hospital via smart search with 3 nearby suggestions.
- **RedLife:** location, blood group, contact. **I Save Life:** hospital details, blood group, contact, urgency notes. **BLOODR:** emergency vs normal flag.
- **eRaktKosh thalassemia request:** patient registers, picks a blood bank, submits units/date; request is shared with that bank immediately.
- **GeoBlood guidance:** get "the exact blood group, component and number of units from the treating doctor" before posting, and check the hospital's own bank first to avoid duplicate requests.

### 2.4 Request verification and moderation

- **DonorUA:** the coordination centre reviews every form, then notifies donors; hospitals register through DonorUA AID — the director or an authorised person submits a form, coordinators verify the data and create a facility account (instructions emailed). Early design included cabinets for administrators, regional coordinators and blood centres and a doctors' cabinet for collecting requests.
- **Blood Link:** three-step review — requester uploads identity proof and the hospital-issued blood requisition form; staff check "completeness of blood requisition documents"; only approved requests trigger alerts.
- **Simply Blood:** "Our AI agent reviews the request in 2–5 minutes, then it goes live to nearby donors" (anti-fraud automation).
- **BloodConnect:** the helpline calls the requester back to collect the details, then volunteers search donor databases; policy explicitly gives no guarantee of a donor.
- **Roktoshare:** poster accounts require verification "within 2 minutes" (phone/email/district); organisations and hospitals get verified badges.
- **eRaktKosh:** the receiving blood bank "may accept/reject the request based on requested blood units availability; if approved, an SMS is sent to the patient", who then coordinates collection on the transfusion date.
- **Facebook:** requests are "special posts" from users or Pages; blood centres can push notifications to nearby sign-ups.
- Not documented anywhere: a formal **rejection-reason taxonomy** or appeal flow **(gap; Bedonor should define one)**.

### 2.5 Matching logic

- **Compatibility:** all platforms match on ABO/Rh; RoktoLagbe and BLOODR explicitly include compatible (not only identical) groups; Simply Blood asks for "related blood groups"; DonorUA allows "Any" group on a request.
- **Geography:** DonorUA = same city + nearest blood centre; BLOODR = same city/region with optional neighbouring areas; Simply Blood = 5 km (search) / 10 km (donor broadcast on the chosen date); JSIR prototype = hospital staff pick a radius preset 5/10/15/20/25 km, Haversine distance, then blood-group filter; BADHAN/Blood Hero/Peyeci show nearest donors on a map/list; All India Blood Helpline matches on residence or workplace pincode.
- **Eligibility/last donation:** Roktoshare, RoktoLagbe, J Blood Match and Friends2Support exclude donors inside their cooldown.
- **Availability and verification:** Blood Link alerts only verified donors with availability on; RoktoLagbe only verified donors; student projects also weigh notification consent and urgency **(inferred from unverified projects, treat as idea)**.
- **Fallback:** Simply Blood handles unmatched requests manually against its 50–60k database; DonorUA coordinators phone hospitals, centres and volunteers and monitor social media (YouScan) for unmet needs.

### 2.6 Notification fan-out and spam control

Channels: in-app push (all apps), SMS (BloodLine BD, Blood Bank Pakistan, Damu-Sasa, RoktoLagbe, Simply Blood), WhatsApp (RoktoLagbe), Telegram/Viber (DonorUA bot; J Blood Match; DonorFu), Facebook Messenger (J Blood Match), email (Simply Blood, BloodConnect), voice calls (BloodConnect, DonorFu), USSD (Damu-Sasa *483*277#, LifeBank), web push even with browser closed (JSIR prototype), third-party reach (Damu-Sasa pushed appeals to Little Cab's 1 M users; Facebook notifies nearby sign-ups).

Spam controls observed:

- **Contact caps:** BloodConnect "we ensure not to call a person more than 2 times a month"; camp news by email/message, calls only for emergencies.
- **Scope limits:** Blood Link "alerts only for compatible blood groups"; "turn availability off anytime"; "structured coordination flow" rather than "social chaos".
- **Opt-in channel choice:** DonorUA donors enable Telegram in cabinet notification settings and are told to disable Mute; weekly regional needs are also broadcast on social media.
- **Cooldown exclusion** (2.2) removes ineligible donors from every fan-out.
- **Radius sizing:** JSIR prototype found 1 donor at 1 km vs 10 at 4 km in its test city — radius must be adaptive **(inferred)**.
- Facebook's old group model (DonorFu critique): "some groups overactive and cluttered with off-topic requests, others dormant" — the reason to centralise.

### 2.7 Donor pledge, acceptance and contact exchange

- **Simply Blood:** donor sees nearby requests and accepts; "the donor and requester get each other's number in less than few seconds"; phone never shown publicly.
- **DonorUA:** donor plans a donation for a recipient in the cabinet; **recipient contact information becomes visible only after planning a donation**.
- **Roktoshare / J Blood Match / RedLife / BLOODR:** accept or decline; accepted donors' contacts shared with the requester (J Blood Match), or the recipient calls donors who then meet at the facility; BLOODR lets the donor book an appointment at the requesting clinic.
- **BloodConnect:** donor details shared with the requester only after a match; not liable "in case a donor refuses to donate blood at any stage".
- **Blood Link:** "no direct contact sharing before donation"; coordination through the foundation.
- **RoktoLagbe / GeoBlood:** masked channel / in-app messaging; patient never sees the number.
- **Facebook:** responder's info hidden "unless you choose to provide your details"; reply via WhatsApp, Messenger or phone.
- **Friends2Support:** opposite model — public phone number, "Report" button next to each listing for unreachable donors.
- Edge cases: donor accepts then no-shows (Roktoshare suspends profiles after repeated no-shows "after investigation"); multiple donors accept for one slot (no platform documents over-booking rules **(gap)**); donor wants to pay/expects money (J Blood Match: recipient covers transport, donation itself free; Sankalp enrols only voluntary non-remunerated donors).

### 2.8 Fulfilment confirmation, closure and expiry

- **Proof of donation:** DonorUA "automated donation approval upon certificate upload" (photo/scan in cabinet, used to unlock bonuses); Blood Link proof upload for level recognition; JSIR prototype QR check-in at the centre (99.1% scan accuracy; failures from expired codes) that logs attendance and history.
- **Feedback loops:** J Blood Match post-donation feedback; BADHAN/Roktoshare donation records; Friends2Support thank-you SMS.
- **Blood-bank side closure:** eRaktKosh accept/reject + SMS; LifeBank order delivered (45–52 minutes), Bluetooth-locked box opened only by the intended recipient.
- **Expiry:** no platform publishes an explicit request TTL **(gap)**; the harm of stale requests is documented — old donation-drive messages recirculated on WhatsApp months later as "plasma" requests (Deccan Herald fact-check) and Friends2Support's 90-day auto-hide shows the pattern of time-boxing state.
- DonorUA uses closed-request counts (7,000+) and "matching completed in under 20 minutes" as KPIs.

### 2.9 Blood-centre directory, stock and need levels

- **eRaktKosh public search:** state → district → blood group → Rh → component (Whole Blood, Packed Red Cells, Platelets, FFP, Cryoprecipitate); results show bank name, units in stock, contacts and **"last updated time"**; app sorts banks by distance with call/navigate; known weakness: uneven stock-update compliance outside metros, ~10% of districts without a connected centre.
- **DonorUA:** favourite centres show stock and the recipients attached to that centre; MoH monitoring since June 2020 (40 facilities). **UTCC:** each centre shows per-group demand level (high need / adequate / medium).
- **LifeBank:** hospitals see all blood available in Lagos, filter by type, location, urgency; order via web/app/phone/SMS/USSD.
- **RedLife:** 24/7 blood banks with directions and stock updates; GeoBlood lists hospital banks to prevent duplicate requests.

### 2.10 Appointments and reminders

- DonorUA: select centre, donation type, date, time; reminders sent; "most centres operate first-come". Taxi for Donor (free rides in 26 cities) and Uber promo codes (≤150 UAH) reduce logistics friction.
- Damu-Sasa: online booking "to avoid crowding", personalised booking links per hospital, SMS reminders, Google Calendar integration, pre-donation guidance (sleep, hydration, nutrition).
- eRaktKosh: appointment scheduling and donation reminders; camps listed by state/district with date, venue, organiser, contact.
- JSIR prototype: appointment generates a QR token encoded with donor identity and date.

### 2.11 Gamification, rewards and recognition

- **DonorUA points:** plasma 50, whole blood 100, platelets 150, granulocytes 300 per verified donation; 60+ partner rewards (30% cinema, 15–25% retail, free lessons, 50% first therapy session); lifecell "Гігапоміч" gives 10 GB to 80–100 donors monthly, activated after cabinet verification, used within 14 days. Cabinet shows donation statistics and badges; DonorUA Awards for 40+ donations; state statuses: Honorary Donor (40 whole-blood or apheresis doses or 60 plasma) and Distinguished Donor (100/120/100). Donor levels as a named ladder were **not found in public sources (unverified)**.
- **DonorUA for Teams:** companies create communities and unlimited sub-teams competing on donations, top-contributor leaderboards, open/private corporate days, Corporate Awards; Pro/Premium unlocked at 20+/100+ members.
- **Blood Link levels:** Spark 1+, Pulse 3+, Life Saver 7+, Guardian 12+, Anchor 20+ verified donations.
- RedLife: badges for regular giving, virtual drives, challenges; I Save Life: downloadable certificates; JSIR prototype: milestone certificates and redeemable points tied to QR check-in. Blood Hero was criticised for lacking "incentive to top donors".

### 2.12 Hospital and blood-centre portals

- **DonorUA for blood centres (free):** access to 130k+/230k donors for campaigns, work-schedule and slot planning "to avoid queues", automated questionnaire printing, delivery of test results to donors, tools for mobile teams, YouScan monitoring, closing recipient requests; onboarding via info@donor.ua with technical/legal support. Hospital accounts via DonorUA AID (2.4).
- **Damu-Sasa (SaaS, 2-month trial, annual subscription per module):** six modules — donor relationship management, referral management, inter-hospital collaboration (see surpluses/shortages, redistribute units), e-learning, internal inventory tracking "from appeal to transfusion", haemovigilance and reporting; 180+ hospitals, 10k+ licensed professionals who can place orders.
- **eRaktKosh components:** biometric donor management (blocks donors by health status/history), processing/TTI, centralised inventory, waste, rare-donor registry, alerts/notifications; statutory reporting; barcoded units.
- **LifeBank:** aggregates inventory from ~25 banks, dispatch via motorbikes/boats, cold chain at 10 °C, blockchain safety records (planned).

### 2.13 Organisations, teams and volunteers

Roktoshare lets NGOs/blood banks manage donor networks, upload CSV lists, run team chat and get verified badges; BADHAN runs units in 14 universities and 29 colleges with a volunteer org module; BloodConnect is "zero full-time employees", city chapters and student volunteers; DonorUA has ~300 volunteers, hubs in 6 cities, ambassadors and Red Brunch donor meet-ups; Blood Link has chapters, partner organisations and 50+ volunteers.

### 2.14 Abuse and scam patterns and the controls used

Patterns documented:

- **"Travel money" scam:** fraudsters posing as donors (often "medical students") call families, agree to donate, then demand transport money before the donation — ₹2,000 in Hyderabad cases; Tk 5,000 then Tk 1,000 from the same family via mobile money in Dhaka; at least ten rings monitored the "Plasma Bank of Bangladesh" Facebook page and harvested numbers from hospitals and groups.
- **Fake fundraising posts:** copy-paste stories across groups where only the child's name/diagnosis/hospital change but bank details stay the same (identity-guard reports); arXiv study: 832 scammer accounts, medical-donation scams via phone calls (74% of Telegram channels) and PayPal/crypto/crowdfunding links; emotional profile descriptions and logos of real associations as avatars.
- **Paid blood and middlemen:** Simply Blood's founder found his donated unit sold for ₹1,500; private banks reselling camp blood at ₹1,500–50,000.
- **Stale/recirculated requests** and **harassment of donors** whose numbers are public (Peyeci's stated motivation).

Controls:

- Public warnings (Friends2Support: "F2S has no agents, does not arrange blood/donors and does not collect money"; Blood Link: donations "voluntary and unpaid"; Roktoshare: no payment to donors or fees).
- Document review of hospital requisition + ID (Blood Link); coordinator call-back (BloodConnect, DonorUA); AI pre-screen (Simply Blood); organisation verification badges (Roktoshare).
- OTP/verified phones (eRaktKosh, F2S, BADHAN, RoktoLagbe, I Save Life), CNIC identity (Blood Link), Aadhaar linkage (eRaktKosh).
- Contact masking (2.7), one-tap block/report (Roktoshare, Blood Link, F2S), moderation teams, suspension for repeated no-shows.
- Routing donation strictly through licensed centres so money never changes hands in the app.

### 2.15 Privacy of patient and donor data

DonorUA requires explicit consent to personal-data processing and hides recipient contacts until a donation is planned; Facebook hides responders by default; Simply Blood lets a request be raised "without sharing the contact details in public"; RoktoLagbe minimises medical data to blood group + history; BloodConnect shares requester data only after a match and keeps content from third parties; eRaktKosh's app collects no personal data and location can be switched off. The DonorUA form collects a diagnosis — sensitive data that Bedonor should treat as optional or coded **(inferred)**.

### 2.16 Access channels beyond the app

Telegram/Viber bot notifications (DonorUA), Telegram + Messenger bot for both registration and requests (J Blood Match), USSD and SMS for feature phones (Damu-Sasa, LifeBank), no-install web with five languages (RoktoLagbe), QR posters on digital signage (BLOOD SOS concept), group-scraping bot that routes Facebook posts to donors by Messenger/SMS/voice (DonorFu).

### 2.17 Education and content

DonorUA: Кровопедія, 2-minute eligibility test, FAQ with numeric rules (Hb ≥125/135 g/L, BP 100–180/60–100, tattoos 6 months, antibiotics 14 days, dental 7–10 days, no meds 72 h, no alcohol 48 h), myths, life stories; Damu-Sasa physician-written e-learning; BloodConnect street plays and tattoo-studio myth busting; Sankalp donor-safety information.

---

## 3. Entities and statuses observed

| Entity | Attributes seen | Statuses / states seen |
|---|---|---|
| Donor | ABO/Rh, DOB/age, gender, weight (self-declared), city/district (+ workplace pincode), phone (OTP), identity doc (CNIC), channels & consent, favourite centres, points/badges/level, donation history, next eligible date | unverified → verified; available / unavailable; eligible (green) / cooldown (yellow, days left) / blocked (grey); suspended (no-shows); deregistered |
| Request | patient name/DOB, diagnosis/purpose, component (whole blood, platelets, plasma, granulocytes), blood group or "Any", units / donors needed, hospital & department, chosen blood centre, deadline/required date, urgency (critical/high/normal), replacement availability, contact person + relation, consent | submitted → under review → approved (live) / rejected → donors notified → pledged (n/m) → fulfilled / partially fulfilled → closed; expired/stale **(inferred)** |
| Pledge / response | donor, request, accepted/declined time, appointment, proof upload | accepted → scheduled → checked-in (QR) → donated (verified) / no-show / cancelled |
| Donation | type, date, centre, certificate/scan, points earned, QR log | pending verification → verified → counted toward level/award |
| Blood centre / hospital | name, address, hours, contacts, stock by component/group, need level, "last updated", reviews | registered → verified (coordinator) ; stock levels high need / adequate / medium |
| Organisation / team | members, sub-teams, leaderboard, verified badge | basic / Pro / Premium (Teams) |
| Camp / event | date, venue, organiser, contact, open/private | listed → registered donors → held |
| Reward / bonus | partner, discount, activation, validity (14 days for lifecell GB) | earned → activated → used/expired |

---

## 4. Lessons and ideas for Bedonor

**Replicate**

1. **Two-stage request pipeline** (DonorUA + Blood Link + eRaktKosh): requester form (fields in 2.3, with "Any group", component, donors-needed count, deadline, replacement flag) → blood centre moderation with document check → only then fan-out. Add a rejection-reason list and resubmission, which nobody publishes today.
2. **Compatibility + city/radius + cooldown + availability** as the base matching filter; make radius adaptive (5–25 km presets) and fall back to a coordinator queue when zero donors match (Simply Blood manual fallback).
3. **Contact masking until acceptance** (Simply Blood, DonorUA, RoktoLagbe) and in-app/Telegram messaging; never list donor phones publicly (Friends2Support's model attracts harassment and scams).
4. **Fatigue controls:** per-donor cap on emergency alerts (BloodConnect's 2 calls/month is a usable starting rule), channel opt-in, "availability off", cooldown exclusion, digest for non-urgent needs (DonorUA weekly regional needs).
5. **Proof-of-donation and closure:** certificate/photo upload or centre-side confirmation (QR check-in) that unlocks points; request auto-closure when pledged donors ≥ needed and a TTL with reminders to the requester ("still needed?").
6. **Gamification ladder:** DonorUA point weights by component (50/100/150/300), Blood Link thresholds (1/3/7/12/20), team leaderboards (DonorUA for Teams), annual awards and the state honorary-donor track; partner rewards (telecom data packs, taxi codes, cinema) are proven low-cost motivators.
7. **Blood-centre portal:** slot planning to avoid queues, questionnaire pre-fill, test-result delivery, stock and need-level publishing with "last updated" visible (eRaktKosh), inter-centre stock visibility (Damu-Sasa).
8. **Bot-first access:** DonorUA's Telegram subscription from cabinet settings and J Blood Match's bot that does registration, requests and matching entirely in chat — the right default for Uzbekistan.

**Avoid**

- Public donor directories with phone numbers; unverified self-posted requests going live instantly; mandatory single-language forms (DonorUA's Ukrainian-only form); diagnosis as a free/required field; collecting money or allowing "transport reimbursement" inside the product; relying on stock data without timestamps (eRaktKosh's rural staleness).

**Uzbekistan adaptations**

- UI and bot in Uzbek Latin, Uzbek Cyrillic and Russian; phone-OTP on +998 numbers as the primary identity, with OneID/MyID/PINFL for donor identity verification at higher trust levels (Blood Link's CNIC pattern).
- Model **replacement donation** explicitly: a request can be "replacement for patient X at centre Y" and relatives' recruited donors can be attached to it, with the centre confirming each donation (Simply Blood's "replacement availability" field; hospital practice noted in the brief).
- Telegram as the main notification and acceptance channel (Viber/SMS fallback), USSD/SMS for regions with feature phones.
- Publish scam warnings in the request and donor screens, with one-tap report and a moderation queue; cooperate with centres so every donation is logged by the centre, not only by the donor.

---

## 5. Sources

1. https://donor.ua/ — DonorUA home: menu, stats (230,681 donors, 8,612 requests), bonus programme, projects.
2. https://www.donor.ua/faq — eligibility numbers, 100 points per donation, awards after 40 donations, YouScan monitoring.
3. https://www.donor.ua/news/2543 — cabinet update: auto next-donation date, certificate auto-approval, recipient contacts after planning, favourite centres with stock, badges, Telegram.
4. https://www.donor.ua/news/2553 — Telegram bot subscription from cabinet settings.
5. https://www.donor.ua/news/2619 — free digital solution for blood centres; 7,000+ requests, matching under 20 min.
6. https://www.donor.ua/request — "Потрібні донори?" form field list.
7. https://www.donor.ua/pages/2528 — cabinet sections, appointment flow, Uber codes.
8. https://www.donor.ua/business/bonus-program — points by component, 60+ partners.
9. https://www.donor.ua/pages/2676 — Honorary/Distinguished donor thresholds and process.
10. https://www.donor.ua/news/2894 — lifecell 10 GB bonus rules.
11. https://teams.donor.ua/ — DonorUA for Teams gamification and tiers.
12. https://lb.ua/blog/iryna_slavinska/581136_znayti_donoriv_krovi_2_hvilini_yak.html — request review by coordination centre, 20-minute first donor, 7,000 requests in 9 years.
13. https://uk.wikipedia.org/wiki/ДонорUA — history, Taxi for Donor, MoH partnership.
14. https://uadn.net/?p=33668 and https://archive.kyivpost.com/article/content/ukraines-it-edge/ukrainian-tech-startup-aims-to-encourage-blood-donation-412073.html — early matching description, cabinets for coordinators/blood centres, planned bots.
15. https://donor.utcc.gov.ua/ — Ukrainian state platform: 60-day interval, 6/yr, per-centre need levels.
16. https://www.thebloodapp.com/blogs/eraktkosh-explained-... — eRaktKosh registration fields, search filters, app features, limitations.
17. https://vajiramandravi.com/current-affairs/e-raktkosh/ — six components, objectives, 3,800+ centres.
18. https://en.vikaspedia.in/health/health-directory/e-blood-banks (via search excerpt) — thalassemia request accept/reject + SMS workflow.
19. https://apps.apple.com/in/app/ebloodservices/id1539399743 — IRCS request tracking app.
20. https://www.omnicuris.com/medshots/daily_updates/rajasthan-blood-donation-app-eraktkosh-integration — eligibility status, barcode/GPS tracking.
21. https://www.friends2support.org/ and https://apps.apple.com/in/app/friends2support-org/id634310816 — public directory, OTP, scam warning, report option.
22. https://thebetterindia.com/8472/friends2support-friends-by-blood-relation/ — 90-day hide, SMS lifecycle.
23. https://bloodconnect.org/, /get-involved/, /privacy/, /contact-us/ — donor form, 2 calls/month, 15 working days, helpline call-back, liability.
24. https://en.wikipedia.org/wiki/Simply_Blood, https://startuptalky.com/simply-blood-first-virtual-blood-donation-platform/, https://thelogicalindian.com/my-social-responsibility/simply-blood/, https://simplyblood.com/ — accept-then-exchange numbers, 10 km, manual fallback, AI review 2–5 min, replacement field.
25. https://en.wikipedia.org/wiki/LifeBank_(Nigeria), https://medical-technology.nridigital.com/..., https://borgenproject.org/lifebank/ — hospital ordering channels, 45–52 min delivery, inventory aggregation.
26. https://techpoint.africa/2023/05/01/kenyan-healthtech-damu-sasa-blood-available/, https://solve.mit.edu/solutions/32713, https://www.businessdailyafrica.com/..., https://gadgets-africa.com/2022/02/07/donate-blood-online-in-kenya/ — modules, USSD, SMS reminders, SaaS pricing, Little Cab appeals.
27. https://www.bloodlink.pk/, /faq, /for-donors — document review, levels Spark–Anchor, alerts only for compatible groups, proof upload.
28. https://apkpure.com/redlife/com.redlife.app — RedLife request fields, badges, phone-number protection.
29. https://www.geoblood.org/blood-donors/pakistan/ — masked messaging, doctor-confirmed units.
30. https://apkpure.com/badhan-search-donate-blood/com.badhan.blood.badhan — BADHAN flow (Login > OTP > Registration > Blood Group > Nearest Donors), dashboards, next-date calc.
31. https://roktoshare.com/ — eligibility 90/120 days, colour states, org CSV upload, no-show suspension.
32. https://tool.teamzlab.com/roktolagbe/ — OTP blue check, masked channel, push+SMS+WhatsApp, 90-day cooldown.
33. https://futurestartup.com/2015/09/14/blood-hero-the-new-app-for-making-blood-donation-simple/ and https://scientificbangladesh.com/blood-donors-can-be-found-on-peyeci-... — GPS directories, text-only contact option.
34. https://primeprogressng.com/spotlight/to-save-lives-this-nonprofit-links-blood-donors-to-recipients-using-telegram-bot-facebook-messenger — J Blood Match bot fields, contact sharing, post-donation lock.
35. https://pmc.ncbi.nlm.nih.gov/articles/PMC5682362/ — BLOODR roles, region matching, emergency flag, appointment booking.
36. JSIR 84(12) 2025, Nandini et al., "BloodConnect: Proximity Based Blood Donation Network" (PDF via or.niscpr.res.in) — radius presets 5–25 km, Haversine, VAPID push, QR check-in, rewards.
37. https://www.engadget.com/2017-09-28-facebook-blood-donations-india.html, https://about.fb.com/news/2019/06/us-blood-donations/, https://gulfnews.com/news/asia/india/facebook-launches-blood-donation-centre-... — sign-up fields, hidden responder info, 70 M sign-ups, Pakistan pilot stat.
38. https://www.deccanchronicle.com/nation/crime/scammers-make-money-with-blood-donation-888999 — ₹2,000 travel-allowance scam, police advice.
39. https://archive.dhakatribune.com/bangladesh/nation/2020/08/31/covid-19-patients-fall-victim-to-plasma-donation-fraud (via search excerpt) — Tk 5,000 fare scam, ten rings, number harvesting.
40. https://arxiv.org/html/2412.15621v1 — donation-scam study: channels, payment methods, detection signals.
41. https://www.allindiabloodhelpline.org/ — request and donor form fields, pincode matching.
42. https://www.sankalpindia.net/blood-donation-organization — 24x7 helpline, voluntary non-remunerated donors.
43. https://www.red-dot.org/ko/project/blood-sos-26581 and https://devfolio.co/projects/donorfu — BLOOD SOS signage/QR concept; DonorFu group-scraping bot.
44. https://apps.apple.com/app/id1477443463 — I Save Life request fields, eligibility reminders, certificates.
45. Google Play listings (via search excerpts): Blood Bank Pakistan (SMS to donors on request), BloodLine BD (push/SMS to thousands of donors, eligibility reminder, thalassemia DB).
