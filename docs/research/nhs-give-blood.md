# Research: NHS Blood and Transplant – Give Blood (blood.co.uk + NHS Give Blood app)

Research date: 13 Oct 2026. Scope: England's national blood service as a reference model for Bedonor. Facts come from blood.co.uk, my.blood.co.uk, hospital.blood.co.uk, the App Store / APKPure listings, NHSBT news items, a vendor case study, SHOT, and UK-wide (JPAC/SNBTS) documents where NHSBT does not publish the detail itself. Anything not directly sourced is marked "(inferred)".

## 1. Overview

NHS Blood and Transplant (NHSBT) runs blood donation for England: roughly 800,000 active donors give about 1.4 million donations a year; hospitals need ~4,300 donations every day and NHSBT fills ~50,000 appointments a week. Collection happens at 27 permanent donor centres (older pages still say 25) and at thousands of temporary "community" venues (church halls, sports centres, mosques, football stadiums, hotels) that a mobile team visits 2–3 times a year. There are three donation programmes: whole blood (all venues), platelets (donor centres only) and plasma for medicines (3 dedicated plasma centres). Since 10 Oct 2022 plasma is also recovered from every whole-blood donation for immunoglobulin manufacture.

The donor-facing product is one account (my.blood.co.uk) shared by the website and the NHS Give Blood app (iOS/Android, developer NHSBT, built by Savant): 2.49 million app transactions a year, 1.3 million of them bookings; 80% of new donors arrive digitally and 70% of traffic is mobile. The service is appointment-led, demand-driven (slots are opened or restricted by blood group) and automated around reminders, "where your blood went" messages and a credit-based recognition scheme.

## 2. Feature inventory

### 2.1 Eligibility content and "Can I give blood?" checker

- Public pages: "Who can give blood", "Can I give blood?", and an A–Z "Health & Eligibility" knowledgebase on my.blood.co.uk (articles addressed by id, e.g. `?id=p32&title=Pregnancy`). The knowledgebase and the interactive checker (`my.blood.co.uk/Check/0`, CTA "Check you can donate") are JavaScript apps, so the question flow could not be read; the app calls the same tool "Can you give".
- Copy: "Save up to 3 lives in 1 hour"; "We assess your eligibility to give blood based solely on your own individual experiences" (post-2021 FAIR policy); "Have an appointment booked? It is important to check you are able to donate before coming to give blood."
- Base rules (whole blood): fit and healthy; weight 50–158 kg (7 st 12 lb – 25 st); age 17–65 for first-time donors; returning donors accepted up to their 72nd birthday and regular donors beyond 72 if they gave a full donation in the last 2 years (JPAC change effective 31 Jan 2025); "suitable veins (we'll check this on the day)".
- Platelet and plasma donors must usually have given blood before; plasma donors are 17–65 (over 65 only if donated in the last 2 years).

### 2.2 Deferral rules observed (whole blood unless stated)

| Reason | Rule |
|---|---|
| Permanent | most cancers; some heart conditions; received blood/blood products since 1 Jan 1980; HIV or HTLV positive; hepatitis B/C carrier; organ transplant; ever injected non-prescribed drugs (incl. bodybuilding, tanning, chemsex agents) |
| Sexual risk (FAIR, since 2021) | 3 months after anal sex with a new partner or multiple partners; 3 months after oral PrEP/PEP (2 years after injectable PrEP); 3 months after sex with a partner who has HIV/HTLV/hepatitis/syphilis, a sex worker or a drug injector; 3 months after chemsex or payment for sex; 3 months after an STI diagnosis (chlamydia/herpes/warts excepted) |
| Infection | 14 days after full recovery; no donation with a cold sore or active infection; report illness within 2 weeks after donating |
| Pregnancy | not during pregnancy and for 6 months after delivery; permanent exclusion if transfused during pregnancy/delivery |
| Skin penetration | 4 months after tattoo, piercing, acupuncture (unless certified practitioner), cosmetic skin-piercing treatment, or a needle-stick type injury |
| Medical care | seen a doctor/dentist or waiting to in last 7 days → assessed; medicines in last 7 days → assessed; antibiotics → wait after last tablet; endoscopy/operations → assessed |
| Vaccination | COVID vaccine: donate same day if well; other vaccinations in last 8 weeks → assessed |
| Travel (malaria) | donate 4 months after return; donations given 4–12 months after return are tested for malarial antibodies; after 12 months no test; lived ≥6 months in a malarial area → 4 months after leaving; had malaria → 3 years after recovery (UK-wide rule published by SNBTS; applied by NHSBT) |
| Haemoglobin | below threshold → deferred at least 3 months (NHSBT); SNBTS states 6 months if Hb is healthy-but-low, 12 months if lower |
| Occupation / safety | emergency services, bus/train/HGV drivers, working at height or depth in next 24 h → assessed |
| Demand-based | some donors are asked not to book (see 2.7) |

### 2.3 Donation types and intervals

| Type | Interval / cap | Duration | Credits | Where |
|---|---|---|---|---|
| Whole blood, 470 ml | men every 12 weeks, women every 16 weeks; haemochromatosis donors possibly every 6 weeks | 5–10 min needle time, ~1 h visit | 1 | all venues |
| Platelets (apheresis) | as often as every 2 weeks; "for many, every 4 to 8 weeks"; UK cap 24/year with 14-day minimum (JPAC, via SNBTS) | up to 90 min, ~2 h visit | 2 (double), 3 (triple), 3 (platelets+plasma) | 25 donor centres |
| Plasma for medicines | as often as every 2 weeks; many give up to 6 times a year; blood donors switch 4 weeks after last blood donation and stop giving blood while on plasma | 35–45 min donation, just over 1 h visit; "up to 90 minutes" on eligibility page | 2 | Birmingham, Reading, Twickenham |

Component shelf life shown to donors: red cells 35 days, platelets 7 days, plasma up to 3 years. Body recovery copy: haemoglobin takes 6–12 weeks to return, platelets and white cells "a few days".

### 2.4 Registration and the online donor account (my.blood.co.uk)

- Sign-up flow: (1) "answer some basic questions to check you're able to start the registration process", (2) register and validate your email, (3) complete personal details, (4) log in and book. Separate intents for blood and plasma (`sign-up/?intent=blood`); phone registration via 0300 123 23 23.
- Data held per donor (privacy notice): name, address, DOB, gender, phone(s), donor ID, NHS number, ethnicity, blood group and donation test results, attendance history, health information relevant to eligibility, and app location (with permission). Records are kept a minimum of 30 years (Blood Safety and Quality Regulations 2005). Donor data is never sold; addresses may be checked against NHS records.
- Account features: "Find and book donation appointments"; "Change or cancel appointments if your plans change" (at least 3 days' notice); "View your donation timeline, including past and future appointments" (history for the last 5 years); "See your blood type, after your first donation"; "Update your personal details"; Manage My Account (details, password, favourite venues); suggested venues and dates on login; custom search by place and date range (default window 120 days, extendable) with filters for days of week, time of day and "Available Appointments Only".
- Terms: users must keep details accurate and passwords confidential; NHSBT may terminate access for use "detrimental to the Service or to other users".

### 2.5 NHS Give Blood app

- Listings: iOS id534496135 (4.8★, 7.9k ratings, iOS 15.6+, 32 MB, English only); Android `com.savant.mobile.nhs.nhsgiveblood` (v4.9.2, Sep 2026, Android 9+). "This app is for use by whole blood donors and plasma donors who book appointments in England only." A web account is required before first login.
- Feature copy: "real-time view of current appointment availability"; "book and manage appointments anytime, 24/7"; "find where to donate close to your current location"; "receive messages when help is needed"; "find out more about your blood type"; "see your donation milestones"; "check guidelines about medicines, health conditions and travel"; eligibility questionnaire; venue pages with maps, travel and parking; "instant alerts about blood donation needs for specific blood groups"; digital donor card (app-only) and milestone certificates/badges.
- Home screen (redesigned to NHS App standards): next date you can donate, blood group, donation types made, credits, next appointment with "View on a map", add to phone calendar, change booking; navigation Home, Appointments, Guidance, "About you" (blood-type videos), Settings. Search suggests a venue, embeds Google Maps and flags days with limited slots. Facebook/Apple login was dropped at the redesign; a "forgotten details" link covers recovery.
- 2026 release notes: "General enhancements to the feature which allows donors with our most needed blood types to request appointments" – i.e. donors of priority groups can request a slot rather than only search (details not published).
- App accessibility statement: partially WCAG 2.1 AA; VoiceOver/TalkBack, 200% text scaling, landscape supported.

### 2.6 Venues: donor centres vs community sessions

- Donor centres (27): permanent teams, open most days including evenings and weekends, "much quicker appointment" availability, many offer platelets; plasma only at the 3 plasma centres. Community sessions: temporary venues visited 2–3 times a year; a new donor who can only use a mobile session "can expect an appointment within 4 months".
- Venue page fields (e.g. London West End, 26 Margaret Street): address; opening hours per day, per floor; donation types with durations ("Blood ~1 hour, 5–10 minute donation"; "Platelets ~2 hours, up to 90 minutes"); directions by tube/bus/bike/car; parking; wheelchair access; facilities (free Wi-Fi, refreshments, toilets); 360° virtual tour; sign-up and log-in CTAs. Platelet pages add "discounted or free car parking" and a find-nearest-centre tool by postcode or geolocation.
- Policy shift (2017): "making more use of pre-booked appointments and moving away from walk-in sessions"; walk-ins may wait and are offered vacant slots on the day.

### 2.7 Appointment booking, cancellation and demand-based availability

- Channels: online account, app, phone, and (plasma only) in person at the centre. "The further in advance you book, the more choice you'll have"; "We'll send you a reminder a few days before"; "Our online booking system is updated with cancellations", so check the day before for last-minute slots.
- Donor cancellation: 3 days' notice "so we can offer your appointment to another donor".
- NHSBT-side cancellation (Appointment FAQs): "With 50,000 appointments to fill every week, we sometimes need to cancel appointments because of unexpected circumstances, such as staff sickness, venue, equipment or transport issues", and appointments of some blood types are cancelled to prioritise types urgently needed. Cancellation notices cannot be opted out of.
- Availability is blood-group-aware: "O negative" donors see more slots, "AB positive" fewer; regular donors get more appointments than first-timers; female AB-negative donors are deprioritised; female AB-positive donors are asked not to give blood at all until contacted ("If demand for AB positive blood rises, we contact our AB positive female donors directly") because antibodies after pregnancy can harm plasma recipients – they are redirected to plasma donation. Priority groups today: O negative, B negative, Ro, and donors of Black heritage.
- Shortage levers: 1,000 extra weekly appointments, extended hours, seven-day opening (Tooting), weekend mobile teams, and a daily published list of centre availability (press: "centres with more than 10 slots that day"; not verified on-page).

### 2.8 Reminders and the pre-donation communications journey

- Established journey: five touchpoints across email, SMS and direct mail in the two weeks before a donation. NHSBT has now stopped posting appointment reminder letters (trial rolled out to all donors; "more efficient, reduce our environmental impact and save money"); donors keep text, email and app reminders, and the Donation Safety Check still arrives by post.
- WhatsApp pilot (dotdigital case study): a message 48 h before the slot headed "Please Confirm", personalised with name, donation type, venue and time, with one-tap Confirm / Reschedule buttons; confirmation triggers a thank-you noting a donation "can save up to three lives in a single hour". Staffed 8am–8pm, 7 days, auto-replies otherwise. Results: 83% open rate; no-shows among Black heritage donors fell from 25% to 15%, white donors 10% to 7%; projected +1,080 Ro donations a year. First-appointment no-show among Black heritage donors was 58%.
- Terms list the purposes (eligibility, opportunities to donate, appointment confirmation and preparation, how the donation was used, service changes, research, retention) and channels (letter, phone, text, email, push, in-app inbox). Non-optional: transactional emails, appointment cancellations, stem-cell match notifications. Preferences change via helpline or contact form; no self-service preference centre was found.

### 2.9 Donation Safety Check questionnaire (DSC / Donor Health Check)

Posted before every appointment and reviewed in a private interview. NHSBT's form is unpublished; the UK-harmonised SNBTS sample (NATF 155/19) shows the structure, 43 questions in sections – All donors (fit and well; seen a doctor/dentist in 7 days; prescribed medicines excluding HRT/contraception; other medicines in 7 days; unhealed wounds; family CJD; infection symptoms in 2 weeks; contact with infectious disease in 4 weeks; vaccinations in 8 weeks; safety-critical job or working at height/depth in 24 h; job title; pregnant or in last 6 months) – New donors or inactive 2+ years (serious illness; heart; operations/endoscopy; jaundice/hepatitis; ever transfused incl. COVID plasma; skin specialist; allergies; fainting; growth hormone before 1986; brain/spinal surgery before Aug 1992; born or mother born in Central/South America/Mexico; sex with someone with HTLV; fertility treatment) – Returning donors ("Since you last gave blood…": serious illness, tests, operations, transfusion, HTLV) – Travel (born outside UK; abroad ≥6 months continuously; malaria or unexplained fever; ≥4 weeks in Central/South America/Mexico; any travel outside UK in last 12 months with where/when) – Blood safety (ever diagnosed with HIV/HTLV/hepatitis B or C/syphilis; ever injected drugs; sex with someone who had viral haemorrhagic fever; in last 4 months tattoo/piercing/acupuncture/cosmetic skin treatment or risky injury; in last 3 months payment for sex, STI, PrEP/PEP, chemsex, partners at risk, new or multiple partners with follow-up on anal sex). Ends with a signed declaration that the donor read the Donor Information leaflet and answered truthfully.

### 2.10 On-the-day process and health screening

Arrive with the DSC → welcome, read consent booklet, drink 500 ml of water over ~5 minutes → private health screening (donor carer confirms identity, asks confidential questions from the form; medical queries go to a registered nurse) → finger-prick haemoglobin test (copper-sulphate screen replaced by a HemoCue capillary reading in 2018; borderline cases get a venous sample "similar to a blood test at your GP") – minimum 125 g/L for women, 135 g/L for men → donation chair: name, address and DOB re-checked, cuff applied, antiseptic, a single needle attempt ("no second attempts on alternative veins"), bag on an agitator scale that stops at 470 ml, 5–10 minutes → pressure roll for 30 minutes, plaster for 6 hours, at least 15 minutes' rest and 2 drinks, care-advice card. Low Hb: staff explain, give an iron leaflet and set a return date (≥3 months). "If you become unwell (other than a cold or cold-sore) within 2 weeks following your donation" call 0300 123 23 23. NHSBT does not market a "mini health check"; health feedback is limited to Hb and the blood group after the first donation. Platelet assessment adds a vein check, height/weight for safe volume, a platelet-count sample (results within 4 weeks) and an antibody-test visit for donors assigned female at birth.

### 2.11 After the donation: testing, results, journey messages

- Every unit is tested (UK list via SNBTS; NHSBT lists HIV, hepatitis B/C/E, HTLV, syphilis): HIV, HTLV, hepatitis A/B/C/E, syphilis, high-level parvovirus B19, plus malaria, West Nile virus or Chagas depending on travel history. Reactive samples go to a reference laboratory; confirmed infections are notified in writing or by phone with confidential advice and referral; false reactives block donation until cleared. First donation also establishes ABO/Rh and subtype; Ro donors are told "after your first donation".
- "Where your blood goes": since 14 Jun 2016 donors with a mobile number automatically get a text when their donation is dispatched, naming the hospital (wording unpublished); from 4 Nov 2019 an email with a Google map shows the processing centre and receiving hospital (~4,000 emails a day against ~5,000 units issued; opt-out available). Donor reaction: "It makes it more personal to know exactly which hospital received your blood donation."

### 2.12 Recognition: credits, milestones, badges, donor cards

- Credits (2.3) accumulate across blood, platelets and plasma; historic donations from Scotland, Wales, NI or abroad are added where documented.
- Milestones: 1 credit – welcome email/letter and digital donor card in the app; 5 – bronze donor card; 10 – badge and certificate; 25 – silver card, badge, certificate; 50 – gold card, badge, certificate; 75 – emerald card, badge, certificate; 100 – ruby card, commemorative medal, badge, certificate; 150 – certificate; 250 – medal, badge, certificate; 500+ – special framed certificate. Items are posted; donors can opt out of physical gifts "for financial or environmental reasons".
- Digital badges (30 Sep 2022): one badge for each of credits 1–5, then 10, 25, 50, 75, 100, shown in the account/app timeline and shareable online "to inspire your friends and family". Local councils and newspapers still celebrate milestone donors publicly.

### 2.13 Blood stocks, alert levels and appeals

- hospital.blood.co.uk publishes days of stock per group for red cells (target 6 days) and platelets (minimum 1 day, except AB-) plus a status: Green ("supply meets demand"), Pre-Amber ("reduced availability of blood for a short or a prolonged period"), Amber (reduced availability "which impacts on clinical activity"), Red ("severe, prolonged shortages which impact on clinical activity"). Snapshot Oct 2026: O- 3.5 days, O+ 5.2, A+ 7.4, A- 11.0, B+ 6.7, B- 5.1, AB+ 8.2, AB- 5.2; Pre-Amber for O and B negative. The NBTC shortage plan rations red cells to defined patient categories in Amber/Red (not re-fetched here).
- National Amber Alert, 25 Jul 2024 (second ever): O negative at 1.6 days, all groups 4.3 days, after the London hospital cyber-attack plus unfilled centre appointments; hospitals restricted O-type blood to essential cases; donors told to "urgently book and fill appointments at donor centres"; 1,000 extra weekly appointments, 12,000 slots to fill in two weeks. England stayed Amber into 2025; Christmas-week shortfall ~3,000 units (900+ O negative). Appeals quantify the ask: 200,000 new donors, 140,000 first-timers a year, 12,000–16,600 new Black heritage donors, base growing from 800,000 to 1 million.

### 2.14 Targeted recruitment: O negative, Ro, Black heritage, rare types

- O negative is branded "First Responders": ~8% of people but 13% (16% in other releases) of hospital red-cell demand; air ambulances carry it. Regional appeals name "missing" O negative donors and ask them to return.
- Ro subtype: 2–3% of donors, 40–47% of Black heritage donors; demand growing 10–15% a year (~15,000 sickle-cell patients). Interventions: donors told they are Ro after first donation; a priority booking line (0300 303 2737); request to donate Wednesday–Friday because sickle-cell hospitals want units under 7 days old; extended hours in Birmingham, Manchester, Sheffield, Leeds and London; campaigns #InOurBlood, the B Positive choir of sickle-cell patients, ITV2's "Blood Squad", partner Dalgety Teas; area targets such as 4,000 new donors in London, 670 Birmingham, 620 Manchester (40,000 nationally). Ethnicity captured at registration enables segmentation.
- Rare types: >600 antigens / 36 extra systems; NHSBT tests every unit, tells rare donors, may call them "when it's urgently needed" and shares units UK-wide and internationally.

### 2.15 Platelet and plasma programmes

Platelets: dedicated microsite (platelets.blood.co.uk) with "register your interest" and an assessment (`my.blood.co.uk/platelet-assessment`); wanted groups A negative, AB negative, A positive (A negative is "the universal platelet type"); ages 17–65 (to 70 if donated in 2 years); can "regularly spare up to 2 hours" and reach one of 25 centres; donors can "book, move and cancel appointments online and in the mobile app months in advance" and are prompted to check eligibility; contact Contact.platelets@nhsbt.nhs.uk. Plasma: three centres with addresses; plasma "could be used to treat over 50 diseases"; ~17,000 immunoglobulin patients a year in England; dedicated sign-up intent; donor testimonial "it takes me 1 hour every 2 weeks".

### 2.16 Feedback, concerns and complaints

Channels: online form (secure.blood.co.uk/ContactUs/complaint), phone 0300 123 23 23, email customer.services@nhsbt.nhs.uk, post (Charcot Road, London NW9 5BG), Text Relay 18001 0300 1232323, SMS text-chat 07860 034343. SLA: acknowledgement within 3 working days, full response within 18 working days (longer if complex), complaints accepted within 12 months of the event; escalation to the Parliamentary and Health Service Ombudsman; advocacy partners (The Advocacy People, POhWER); published complaint policy (POL96). Notable copy: describe "your personal experience and how the situation affected you"; "AI-generated text can sometimes make complaints more complex than necessary".

### 2.17 Accessibility and language support

Website statement: partially compliant with WCAG 2.2 AA (monthly Silktide monitoring; 15 known issue types incl. alt text, contrast, PDFs, captions); zoom to 400%, keyboard and screen-reader use. Alternative formats on request: audio CD, braille, BSL, large print, accessible PDF. No interpreter or multilingual content offered; the app is English-only.

### 2.18 Content and engagement

"The Donor" magazine (stories, "Ask the Experts", iron advice), news, blood-type explainer videos, a journey-of-your-blood video, 360° venue tours, and an "Appointment FAQs" page written to defuse the common complaints (cancellations, no slots, delays, being turned away, type-specific appeals).

## 3. Entities and statuses observed

- Donor: new / registered-not-donated / active / lapsed (>2 years → full "new donor" questionnaire) / deferred temporary (return date) / deferred permanent; age rule (returning before 72nd birthday, regular beyond with a donation in 2 years). Attributes: donor ID, NHS number, ethnicity, sex at birth (drives Hb threshold, interval, platelet antibody test, AB policy), group + subtype flags (Ro, rare), donor type, credits, next eligible date, favourite venues, contact channels.
- Appointment: available → booked → (reminded: T-14…T-2 touchpoints; WhatsApp confirm at 48 h) → confirmed / rescheduled / cancelled by donor (≥3 days) / cancelled by service (ops or blood-type) → attended / not seen (no-show) / turned away (eligibility) / deferred (low Hb).
- Venue: donor centre (permanent, floors, per-day hours, platelets yes/no) vs community session (date-bound, 2–3 visits/year); plasma centre.
- Donation: type (whole blood 470 ml; platelets double/triple; platelets+plasma; plasma), credits, test status (screened → reactive → reference-lab confirmed / cleared), component fate (processed → issued to hospital X → SMS + map email).
- Recognition: credit milestones, physical awards (cards bronze/silver/gold/emerald/ruby, badges, certificates, medals), digital badges, opt-out flag.
- Stock: per-group days of stock, targets, status Green / Pre-Amber / Amber / Red; national alert with hospital actions and donor appeal; appointment-release levers.
- Complaint: received → acknowledged (3 wd) → responded (18 wd) → escalated (Ombudsman).

## 4. Lessons and ideas for Bedonor

Replicate
- One donor account across web and a Telegram mini-app/bot, with a home screen showing next eligible date, blood group, credits, next appointment, map and calendar export.
- An eligibility rules engine: per-sex/per-type intervals (12/16 weeks; platelets 14 days; plasma 2 weeks), deferral reasons with durations and automatic "you can donate again from <date>" messages; a public A–Z knowledgebase and self-check quiz; a digitised, pre-fillable Donation Safety Check whose answers expire per visit and whose "new/lapsed donor" block appears only when the last donation is >2 years old.
- Demand-aware scheduling: centres set capacity per blood group; needed groups see more slots and can "request an appointment"; "please wait until we contact you" segments; service-side cancellations carry a reason the donor sees.
- Multi-touch reminders (email + SMS + Telegram) with one-tap Confirm/Reschedule 48 h before and automatic slot re-release.
- Closing the loop: on issue, send "your donation went to <hospital>"; with consent, tell a replacement donor that the patient request they donated for was fulfilled.
- Credits by donation type, milestone awards at 1/5/10/25/50/75/100/150/250/500, shareable digital badges, tiered donor cards, opt-out for physical gifts; sharing stays donor-initiated.
- Centre-facing stock board (days of stock per group, targets, Green/Pre-Amber/Amber/Red) and an admin-triggered alert that restricts hospital use and opens donor appeals by group and district.
- Venue pages (hours, donation types and durations, transport, parking, accessibility, photos); community sessions as date-bound events run by a centre's mobile team.
- Complaint SLAs (acknowledge 3 days, answer 18 days) and an accessibility statement from day one.

Avoid
- English-only product with no interpreter route; web-only registration before app use; dropping social login without an alternative; cancelling appointments by blood type without in-product explanation (NHSBT needed an FAQ page to manage the frustration); paper questionnaires by post; eligibility rules scattered across pages and a checker that cannot be deep-linked.

Uzbekistan adaptations
- Uzbek (Latin and Cyrillic), Russian and English; +998 phone OTP as primary identity, OneID/MyID and PINFL for verified donors; Telegram for reminders and "where your blood went", SMS fallback.
- Replacement donation as a first-class flow: a patient request links invited donors, the centre confirms attendance, the credit counts toward the same milestone ladder.
- Deferral durations, age/weight limits and the questionnaire parameterised to Uzbek Ministry of Health rules rather than copied from JPAC; Ro targeting matters less, but rare phenotypes, Rh-negative scarcity and regional imbalances justify the same group-aware scheduling.
- Alert statuses and hospital rationing categories agreed with the health authority before launch; NHSBT's amber alert only worked because hospitals had pre-agreed actions.

## 5. Sources

1. https://www.blood.co.uk/who-can-give-blood/ – age, weight, intervals, permanent and temporary exclusions.
2. https://www.blood.co.uk/who-can-give-blood/can-i-give-blood/ – checker link, 14-day infection rule, 3-day cancellation notice, knowledgebase URLs.
3. https://www.blood.co.uk/the-donation-process/ and /what-happens-on-the-day/ – 500 ml, 470 ml, 5–10 min, aftercare numbers.
4. https://www.blood.co.uk/the-donation-process/giving-blood-for-the-first-time/ – sign-up steps and 5-step day flow.
5. https://www.blood.co.uk/using-your-online-account/ and https://www.blood.co.uk/news-and-campaigns/the-donor/improving-your-online-service – account features, search filters, favourite venues, digital donor card.
6. https://www.blood.co.uk/the-donation-process/the-nhsgiveblood-app/ – app feature copy and store links.
7. https://apps.apple.com/gb/app/nhs-give-blood/id534496135 and https://apkpure.com/nhs-give-blood/com.savant.mobile.nhs.nhsgiveblood – store descriptions, versions, "request appointments" note.
8. https://www.blood.co.uk/news-and-campaigns/the-donor/latest-stories/updates-to-the-nhs-give-blood-app/ and /our-new-nhs-give-blood-app/ – home screen, navigation, social login removal.
9. https://www.blood.co.uk/the-donation-process/recognising-donors/ – credits per donation type and milestone awards.
10. https://www.blood.co.uk/news-and-campaigns/news-and-statements/new-digital-badges-for-donation-milestones – digital badges launch.
11. https://www.blood.co.uk/news-and-campaigns/news-and-statements/blood-donors-texted-when-their-blood-goes-to-hospitals/ and /blood-donors-get-a-map-showing-where-their-blood-has-gone – journey messages.
12. https://www.blood.co.uk/news-and-campaigns/news-and-statements/nhs-calls-national-blood-shortage-amber-alert/ – July 2024 alert numbers.
13. https://hospital.blood.co.uk/business-continuity/blood-stocks – status definitions and stock snapshot.
14. https://www.shotuk.org/news/amber-alert-declared-in-england-for-group-o-stocks-on-25-july-2024/ – hospital actions under amber.
15. https://www.blood.co.uk/the-donation-process/getting-an-appointment-to-give-blood-or-plasma/appointment-faqs/ – cancellation reasons, blood-type prioritisation.
16. https://www.blood.co.uk/who-can-give-blood/getting-an-appointment-to-give-blood and /the-donation-process/further-information/appointment-availability – booking channels, 4-month expectation, AB-negative deprioritisation.
17. https://www.blood.co.uk/why-give-blood/the-need-for-blood/group-ab and /group-o – AB-positive female policy, O negative facts.
18. https://www.blood.co.uk/news-and-campaigns/news-and-statements/changes-to-appointment-reminder-letters – end of postal reminders, DSC by post.
19. https://dotdigital.com/case-studies/nhs-blood-transplant – five-touchpoint journey, WhatsApp confirmation results.
20. https://www.scotblood.co.uk/html-document/donor-health-check-form-sample-natf-155-19-html/ – UK donor health check questions (SNBTS sample).
21. https://www.blood.co.uk/the-donation-process/further-information/haemoglobin-and-iron/ and https://www.blood.co.uk/news-and-campaigns/the-donor-autumn-2018/new-haemoglobin-test/ – Hb thresholds, HemoCue, 3-month deferral.
22. https://www.scotblood.co.uk/html-document/testing-for-blood-borne-infections-natl-042-05-html/ – UK test list and positive-result handling.
23. https://www.blood.co.uk/why-give-blood/blood-types/, /demand-for-different-blood-types/, /ro-blood/, /rare-blood-types/ – group percentages, shelf life, Ro and rare-donor handling.
24. https://www.blood.co.uk/news-and-campaigns/the-donor/changes-to-help-bring-in-ro/ and /news-and-statements/nhsbt-explains-recent-communication-to-ro-donors/ – Ro interventions, Wed–Fri request.
25. https://www.blood.co.uk/news-and-campaigns/news-and-statements/urgent-appeal-for-5-200-new-black-blood-donors-in-key-areas/ – area targets, B Positive choir.
26. https://platelets.blood.co.uk/ and /who-can-donate-platelets – platelet eligibility and assessment; https://www.blood.co.uk/news-and-campaigns/the-donor/latest-stories/i-need-to-keep-giving-don-t-i/ – frequency copy.
27. https://www.blood.co.uk/plasma/who-can-donate-plasma, /plasma/where-to-donate-plasma/, /news-and-campaigns/the-donor/latest-stories/head-to-head-blood-and-plasma/, /news-and-statements/every-blood-donation-session-now-providing-plasma-for-medicine/ – plasma rules, centres, recovered plasma.
28. https://www.blood.co.uk/the-donation-process/about-our-donation-venues/ and /london-west-end/ – venue types and venue page fields.
29. https://www.blood.co.uk/privacy and https://www.blood.co.uk/terms-and-conditions/ – data held, contact channels, non-optional messages, retention.
30. https://www.blood.co.uk/concerns-and-complaints/ – complaint channels and SLAs.
31. https://www.blood.co.uk/accessibility/ and https://www.blood.co.uk/mobile-app-accessibility/ – accessibility statements and alternative formats.
32. https://www.verdict.co.uk/blood-donation-nhs-digital/ – app transaction volumes and digital share.
33. https://en.wikipedia.org/wiki/Blood_donation_in_England – history, FAIR summary.
34. JPAC change notification CN 22-2024 (upper age limit for returning donors) and SNBTS travel/low-Hb leaflets via search summaries – age-72 rule, malaria durations, 6/12-month Hb deferral.
