# Uzbekistan Context for Bedonor: Law, Blood Service, Digital Services, Ecosystem

Research date: 2026-10-13. Scope: the legal framework for blood donation, the structure of the national blood service, how people currently find donors, and ecosystem facts (identity, messaging, maps, languages, geography, personal-data rules) that shape Bedonor's business rules. Architecture is out of scope. Deductions not backed by a source are marked "(inferred)".

---

## 1. Overview

Uzbekistan (~37 million people, median age 27, ~50% urban, 89% internet penetration) runs a state blood service regulated by the Ministry of Health (Sog'liqni saqlash vazirligi). The core statute is the Law "On donation of blood and its components" (Qon va uning tarkibiy qismlari donorligi to'g'risida), No. 402-II of 30 August 2002, in force 12 September 2002, amended by ZRU-405 (25.04.2016), ZRU-879 (22.11.2023), ZRU-957 (07.09.2024), ZRU-1041 (28.02.2025) and ZRU-1109 (30.12.2025). No separate 1996 donation law was found; the 1996 act is the general Law "On protection of citizens' health" (No. 265-I of 29.08.1996, amended through 17.12.2025), which supplies medical-confidentiality and consent rules. Medical detail sits in Ministry of Health Regulation No. 2556 of 15.01.2014 "Procedure for donating blood and its components" (Qon va uning tarkibiy qismlarini topshirish tartibi to'g'risidagi nizom); the honorary donor programme in Cabinet of Ministers Resolution No. 202 of 23.07.2014; coordination rules in Cabinet Resolution No. 324 of 27.11.2014.

Reform agenda: Presidential Resolution PP-348 of 09.08.2022 ("On measures to further improve blood service institutions and develop the voluntary donor movement", beg'araz donorlik harakati) and PP-19 of 20.01.2026 (blood service development 2026-2030). The problem is scarcity: 6.8 donations per 1,000 people in 2021, ~10 per 1,000 in 2025 versus the WHO-recommended 30; ~300,000 voluntary donors; blood collected 130.6 t (2023), 148 t (2024), 153 t (2025). Targets for 2030: 900,000 donors, 1 million donations a year, 30 per 1,000, reserves of 450,000 litres; funding 308 bn so'm in 2026 and 1.75 trn for 2026-2030. Replacement donation (relatives donating for a specific patient, qarindosh donorlar) was 85% of donations a decade ago and about 50% in 2022. There is no functioning public donor-matching platform: the Republican Blood Transfusion Center's site qonber.uz has a basic application form, raw stock counts and a Telegram contact; the volunteer project Donortop.uz is offline; urgent needs circulate on social networks and Telegram.

---

## 2. Feature inventory (facts and rules that become product requirements)

### 2.1 Legal status of donation: principles, voluntary vs paid, age

- Art. 4 of Law 402-II: voluntariness (ixtiyoriylik), harmlessness to the donor, safety of use. Art. 8: donation "on a free (beg'araz / безвозмездно) and paid (pulli / платной) basis"; autologous donation (autodonorlik) permitted. Art. 9: only persons aged 18+ who passed a medical examination; examination and health documents are free.
- Art. 2 definitions: donor = "a natural person who voluntarily gives part of his/her blood and its components for medical needs"; components = plasma and cells (qon plazmasi va hujayralari).
- Art. 18 donor duty: disclose known past and present diseases at screening.
- Art. 19 (as amended 2016): frequency "not more than five times a year", single collection "not more than 500 ml plus 40 ml for laboratory tests" (previously 4 times, 400 + 20 ml). Operational practice of the Republican Center (director A. Saidov, 2025-2026): 450 ml, up to 4 times a year, age 18-60. No statutory upper age; 65 by physician decision is cited in guidance (nchpl.uz).
- Roles: Ministry of Health sets procedures (Arts. 10, 19); local executive authorities must build donor culture and conditions (Art. 14, strengthened by ZRU-1109); employers (Art. 15) must release donors without penalty except emergencies threatening safety or state security, provide premises for on-site sessions and apply statutory guarantees; NGOs may recruit (Art. 16).
- Confidentiality: the donation law has no dedicated article; it flows from Health Law Art. 45 (tibbiy sir / врачебная тайна: fact of seeking care, health status, diagnosis; disclosure without consent only in enumerated cases) and from the Personal Data Law (health = special category, see 2.13). qonber.uz states the physician's decision is made "while maintaining medical confidentiality".

### 2.2 Donor guarantees: days off, meals, money

- Law Art. 17: health-protection guarantees, compensation for harm to health, free meal (bepul ovqatlanish). Art. 20: release from work with average earnings on the examination day and the donation day (students from classes, military from duty, per ZRU-957); one additional paid rest day immediately after each donation, attachable to annual leave at the donor's request.
- Labor Code ZRU-798 of 28.10.2022 (in force 30.04.2023), Art. 283 "Guarantee payments to employees in case of donation" (per kadrovik.uz): same releases; if the donation falls in annual leave, a weekend or a public holiday, another rest day is given at the employee's wish; average wage preserved.
- Meal allowance: unified nationally at 3% of the minimum wage (PP-348): 27,000 so'm in 2022, 35,000 cited in 2025; MROT is 1,360,000 so'm from 1 Sept 2026, so ~40,800 (inferred). Before donation a drink or sweet tea; after, a meal or money (Reg. 2556 Art. 22).
- Paid donation rates reported: ~330,000 so'm per 600 ml plasma from Rh-negative donors, ~240,000 from immune donors (Gazeta.uz 2022); 223,926 so'm per litre of plasma per month for "permanent donors" (Anhor.uz); private Haemalogic pays 100,000-400,000 per donation (nchpl.uz). Immune-donor pay is indexed to public-sector raises (PP-348).
- Regular donors (3+ donations a year) and close relatives get blood free during inpatient treatment (PP-348). No hazardous work on the donation day and the next day (PP-348). Honorary reward and donor payments are exempt from personal income tax (buxgalter.uz).
- Documents issued: a certificate (spravka / ma'lumotnoma) for the two paid days and meal money; after a repeat donation a "Donor guvohnomasi" (donor certificate) signed by the facility director; persons rejected at screening get a document of time spent (Reg. 2556 Arts. 40, 42).

### 2.3 Honorary donor programme ("O'zbekiston Respublikasi faxriy donori")

- Basis: Law Art. 21; Cabinet Resolution 202 of 23.07.2014 (regulation, badge description, certificate); ZRU-1041 of 28.02.2025 (Senate 21.02.2025).
- Threshold: at least 40 free whole-blood donations or 60 free component donations ("kamida qirq marta ... yoki ... kamida oltmish marta bepul"). Paid donations do not count. Non-citizens may be awarded. Awarded once in a lifetime as a rule.
- Process: Ministry of Health divisions and territorial bodies nominate; the Minister issues an order; badges are presented each 14 June (World Blood Donor Day) in a ceremony with a certificate (guvohnoma). Badge: brass crescent 28 x 32 x 3 mm, red blood drop, laurel, "FAXRIY DONOR" plate; worn on the left below state awards.
- Reward and benefits: one-time payment of 15 BRV (5 before 2025): 5.6 M so'm in Feb 2025 (BRV 375,000), ~6.1 M at BRV 412,000, 6.6 M at BRV 440,000 from 1 Sept 2026; annual leave at a convenient time; free urban public transport (except route taxis / private shuttles); out-of-queue sanatorium vouchers; Kun.uz (2022) also lists priority consultations at state facilities.
- Scale: 26 badge holders in 2015-2022, 129 by 2024.

### 2.4 Medical eligibility and deferral rules (Regulation 2556 plus Republican Center practice)

- Documents (Reg. 2556 Art. 12): citizens - passport, ID card or new-model driving licence; foreigners - ID card or national passport; military - military ID.
- Thresholds (Arts. 23-24): haemoglobin >= 128 g/L men (Hct 40%), >= 120 g/L women (38%); pulse 60-80; BP 90-170 / 60-90; temperature 36-37 C; weight <= 50 kg or height <= 150 cm only with a written therapist's conclusion (practice: minimum 50 kg).
- Intervals and volumes (Arts. 36, 43, 46-47): whole blood - men up to 5/year with >= 2 months between, women up to 4/year with >= 3 months (practice: 4/year, 450 ml; nchpl.uz states the gaps the other way round, so treat 2-3 months as the range); plasma - <= 600 ml per procedure, 7-14 day gaps, <= 20 procedures and <= 12 L per year; platelet apheresis - >= 14 days.
- Screening (Arts. 25, 27): pre-donation finger-prick Hb and group; post-donation ABO/Rh, irregular antibodies, ALT, HBsAg, anti-HCV, HIV 1/2, syphilis, brucellosis, malaria in endemic areas; results valid 7 days. Two-stage ELISA/PCR from 1 Jan 2024 (PP-348), compulsory everywhere from 1 Oct 2026 (PP-19).
- Questionnaire (Appendix 1): name, DOB, sex, identification number; current health and medications; chronic diseases; reproductive history; recent infections, vaccinations, surgeries; risk behaviours (unprotected sex, IV drugs, incarceration); transfusion history; contact with infectious patients; written consent to HIV/hepatitis/syphilis testing.
- Absolute contraindications (mutlaq kontrendikatsiyalar, 21 items): malignancies and blood diseases; prion diseases; insulin-dependent diabetes and irreversible metabolic disorders; drug/alcohol addiction; serious cardiovascular disease (angina, arrhythmia, stage II-III hypertension, atherosclerosis, myo/endocarditis); viral hepatitis, HIV/AIDS, TB, syphilis, typhus, brucellosis, glanders; severe asthma, emphysema, gastric ulcer, cirrhosis, cholangitis; glaucoma, severe myopia, retinal detachment; psoriasis, pyoderma, deep mycoses; radiation sickness; transplant recipients; psychiatric illness; connective-tissue disease; osteomyelitis.
- Temporary deferrals (vaqtinchalik) per qonber.uz: endoscopy, biopsy, tattoo, piercing, tooth extraction, surgery - 6 months; transfusion - 6 months; flu/ARVI - 1 month after recovery; antibiotics - 2 weeks; analgesics/salicylates - 3 days; menstruation - 5 days after end; delivery - 1 year, lactation - 3 months after weaning; abortion - 6 months; alcohol - 48 hours; contact with HIV - 12 months, hepatitis B - 6 months, hepatitis A - 3 months; brucellosis recovered - 2 years; vaccines - 1 month, rabies vaccine - 1 year; tuberculin test - 2 weeks; acute allergy - 2 months; COVID-19 vaccination - 1 month, COVID-19 recovery - 2 months; malaria - 3 years; recent incarceration - screening plus initial testing.
- Preparation: no fatty/fried/spicy food for days, no alcohol 48 h, no aspirin-type drugs 2 days, sleep, light breakfast.
- Retention: donor account cards 50 years, other registration documents 5 years (Art. 17).
- Autologous donation (2026 procedure, Nova24/Repost): free, at the operating hospital, written consent of donor or representative; up to 30 days before surgery, 1-2 hours before, or intra-operatively; excluded with HIV, HBV/HCV markers, syphilis or Hct < 25%. Whether the 2026 act replaces Regulation 2556 could not be verified.

### 2.5 Donation flow at a centre (qonber.uz, hematology.uz)

Reception (qabulxona): identity check, lookup in the facility's donor database, questionnaire. Laboratory: finger-prick Hb. Physician: vitals, final decision, confidentiality. Cafeteria: juice or weak tea with biscuits or broth. Donation: whole blood 450 ml in 10-15 min; plasma ~30 min; platelets ~1.5 h; also erythrocyte and leukocyte apheresis; single-use sets; bandage 2-4 h. Exit: certificate for two paid days plus meal money. Hours: Republican Center Mon-Fri 08:00-16:00, Sat 08:00-15:00; regional stations typically Mon-Fri 09:00-17:00, Sat 09:00-15:00. Online applicants are called back by staff.

### 2.6 Blood service structure

- Composition (Law Art. 12 as amended 2023; PP-348): Republican Blood Transfusion Center (Respublika qon quyish markazi, Tashkent, Sh. Rustaveli 138, +998 71 250 14 25, Telegram @SaxiyQahramon, resp.kon.kuyish.m@ssv.uz); Scientific-Production Enterprise "Qon preparatlari" (blood products plant, M. Riyoziy-1, 2); regional stations/centres (viloyat qon quyish stansiyasi); blood collection departments in specialised centres; blood departments in district/city medical associations; departmental stations (e.g. Railway station, Military Clinical Hospital); and since 2022-2023 pharmaceutical producers of blood products.
- Counts (Anhor.uz, Jan 2026): 1 republican centre, 1 production enterprise, 13 territorial stations, 2 republican stations, 13 hospital blood departments, 13 Isuzu mobile units (three donors at once, refrigeration, sterilisation); PP-19 adds 14 vehicles and targets +50% collection via mobile teams. PP-348 funded 15 apheresis devices, 14 PCR and 15 immunoassay analysers, new stations in Tashkent and Syrdarya regions, a Nukus laboratory (69.862 bn so'm).
- Regional stations listed on qonber.uz/contacts, one per region: Karakalpakstan (Nukus), Andijan, Bukhara, Jizzakh, Kashkadarya (Karshi), Navoi, Namangan, Samarkand, Surkhandarya (Termez), Syrdarya (Gulistan), Tashkent region (Chirchik), Fergana, Khorezm (Urgench). Many list personal mail.ru/gmail accounts and mobile numbers, a sign of low digital maturity.
- Other actors: Republican Specialised Centre of Hematology (own transfusion department); V. Vakhidov Surgery Centre; Red Crescent Society (15 branches, 212 local units, 45,317 volunteers, a head of medical assistance and blood services); "Yuksalish" movement; Youth Affairs Agency; private plasma: Haemalogic (Tashkent, Mon-Sat 07:30-14:30) and Haematech LLC (2022), allowed after regulation changes (EBRD GEFF).
- Standards: GMP by May 2023; unified SOPs and a "need-processing-delivery" process system mandatory from 1 Oct 2026; maternity hospitals must keep emergency reserves (PP-19).

### 2.7 Existing digital services and how people find donors

- qonber.uz (Uzbek/Russian): sections About, For donors (rights, health, contraindications, procedure, reserves), Services, News, Contacts. /apply collects only full name, email, phone, collection point (14 regional branches) and date/time. /register asks name, email, password; no PINFL, DOB, blood group, consent text or OTP. /uz/donorship/bloodreserve shows, per facility, counts of frozen erythrocytes, erythrocyte mass and cryoprecipitate/albumin for O/A/B/AB +/- with a "Zahira kuni" date per facility ranging from July 2025 to October 2026, i.e. partly stale.
- Telegram: contact @SaxiyQahramon; mobile-team schedules are announced on Telegram. Telegram reaches 76% of the internet audience (~25 M users, Wunder Digital 2025); ~124,000 Uzbek channels.
- Planned state systems: PP-348 ordered a "Qon xizmati" information system by Dec 2023 with online registration and appointments, real-time stock by group, inter-agency integration, a mobile app and lab-result notifications; no launched national donor app was found (the "Sluzhba Krovi" store app is Russian). PP-19 schedules an "electronic accounting of blood products" system for 1 March 2027 (EMR integration, hospital online ordering, emergency-service integration, live stock), implying the 2023 plan was not fully delivered (inferred).
- Donortop.uz (Ilkhom Boltaboyev): donor-patient matching project; now "stopped by the administrator".
- Ad hoc: when stock is low, centres phone registered donors, then post on social networks (Gazeta.uz 2022); families post "qon kerak" requests in Telegram groups and Facebook; hospital channels relay them (channel names not verified). Directories (2GIS, Golden Pages, Top.uz) list stations. No donor e-service exists on my.gov.uz.

### 2.8 Replacement (relative) donation

- Hospitals ask relatives to donate before surgery or during oncology/transplant care (~2,000 kidney and 120+ liver transplants done). Donor mix: 70% relatives, 26% volunteers, 2% paid (Anhor.uz); 85/15 relatives vs voluntary a decade ago, ~50/50 in 2022. The state prioritises voluntary donation (PP-348, PP-19).
- Mechanics (inferred): the relative donates at a station or hospital department, gets a certificate, and the hospital records the patient's quota as replenished; the blood need not match the patient's group. Stations historically paid ~25-30 USD per donation (IWPR); informal paid-donor markets around "bring a donor" demands are a risk to design against (not verified by a primary source).

### 2.9 Campaigns and incentives in use

- "Qon donorligi haftaligi": the second week of every month (PP-348): celebrity/athlete/religious-leader videos, TV/radio, social media, free concert/sport tickets, marathons, festivals; sessions at ministries, universities, schools, military/police units, workplaces and mahallas; SMS reminders via mobile operators; Youth Agency volunteers.
- From 1 Jan 2026 (PP-19): national monthly campaign "Together we save lives"; annual donor days in military/law-enforcement bodies; workplace donor days; mobile units at markets, parks, campuses.
- Examples: Ministry of Justice "Mehr ulash" day (1 Nov 2024: 67 donors, ~32 L in half a day, annual since 2021); "Biz donormiz!" by Yuksalish (19-25 Feb 2025) in all 14 regions with fixed dates and hours, walk-in only; 700+ L in 2024; 1.5 M citizens need transfusions yearly (Afisha.uz).

### 2.10 Identity: PINFL, ID card, OneID, MyID

- PINFL (JShShIR): 14 digits, assigned at birth, immutable; encodes sex/century digit, date of birth, region code, serial, check digit; printed on the ID card back ("Shaxsiy raqami / Personal number") and the passport data page; retrievable on my.soliq by document number and DOB. The Unified Digital Health Platform (dhp.uz FHIR guide) uses PINFL as the primary patient identifier; passport/ID numbers are two Latin letters plus seven digits (e.g. AC1234567); provider codes: INN (9 digits) and SHIF (3 letters + 6 digits).
- ID card: full name, DOB, citizenship, place of birth, sex, PINFL, card number, issue/expiry/issuer, photo, signature (16+); chip with fingerprints and e-signature certificates (16+); validity 2/5/10 years by age; 218,000 so'm, one business day; voluntary 2021-2022, mandatory 2023-2030; passports invalid from 1 Jan 2031; domestic use only.
- OneID (id.egov.uz / sso.egov.uz): OAuth 2.0; open to state and commercial organisations after application, agreement and test environment; returns PINFL, passport data, full name, DOB, phone, address; login via password, ID card, MyID face, mobile app or ERI signature; community SDKs exist.
- MyID (UZINFOCOM): remote face identification against state records; 22+ M users, 350+ M identifications, 400+ integrations (34 banks, 31 payment systems, 7 operators); iBeta ISO/IEC 30107-3 level 1; mobile SDKs; pricing not public. Third-party "non-doc" KYC (PINFL + selfie) is offered by Didit.

### 2.11 Phones, SMS, Telegram

- Format +998 XX XXX XX XX (nine national digits). Operator codes (Golden Pages): Beeline 90, 91, 92; Ucell 93, 94, 50; Mobiuz 97, 88, 87; Uzmobile 99, 77 (95 legacy); Perfectum 98, 80; Humans 33. 33.9 M mobile connections (92%), 94-96% on 3G/4G/5G.
- SMS gateways: Eskiz.uz (JWT, batch, pull status; ~85 so'm per SMS reported), PlayMobile (HTTP Basic, webhooks), OperSMS (service/transactional 115 so'm, promotional 160, untyped 365), TextUp, Sayqal. Sender names need registration through a contracted legal entity (inferred; Eskiz docs could not be fetched).
- Telegram Gateway delivers verification codes for ~$0.01 (SMS up to 50x more); Telegram Login Widget and bot "share contact" are common local patterns (inferred).
- Audience (DataReportal 2025, Kursiv Nov 2025): 32.7-33.1 M internet users (89%; 94% by Aug 2025 per Anhor); 11.7-14.1 M social identities, 68% male; Instagram 11.7-14.1 M; Facebook 2.3 M; TikTok 2.6 M (blocked); YouTube leads by reach; 82% prefer mobile.

### 2.12 Maps, geography, languages, names

- Maps: among Uzbek sites that embed maps, Google Maps 65.3%, Yandex Maps 33.9%, OSM 2.1% (wmtips). Yandex has detailed navigation for Tashkent, Andijan, Namangan, 1 M user-added objects since 2020; 2GIS has a 3D Tashkent map (217,000 buildings, 35,000 organisations) and lists blood stations.
- Geography: 14 first-level units (Karakalpakstan, 12 viloyats, Tashkent city); 175 districts (tuman) and 31 cities (2021); ~8,973-10,000 mahallas (~3,000 residents each; Association of Mahallas since Dec 2023). Mahalla is not a formal tier but is the main mobilisation channel (PP-348).
- Scripts: Uzbek Latin official since 1993, yet "a significant part of the population, media and internet resources continue to actively use Cyrillic" (Forbes.kz, Sept 2026); the Senate approved a revised Latin alphabet in Sept 2026 (28 letters + apostrophe replacing digraphs; old spellings stay valid during transition). State sites run Cyrillic, Latin and Russian. Karakalpak is co-official in Karakalpakstan (Latin since 1994, revised 2016; Cyrillic still used). Education runs in seven languages.
- Names: documents carry Familiyasi, Ismi, Otasining ismi; patronymics appear as "-ovich/-ovna" or "<father> o'g'li / qizi" (inferred). The same name has multiple spellings across scripts (Sh/Ш, O'/Ў, G'/Ғ, apostrophe variants), so PINFL, not name, is the stable key (inferred).

### 2.13 Personal data and health data

- Law "On Personal Data" ZRU-547 of 02.07.2019 (in force 01.10.2019): Art. 4 definitions; Art. 5 principles; Art. 18 grounds (consent, contract, legal duty, legitimate interest, public benefit, anonymised statistics, public sources); Art. 21 consent - any provable form for ordinary data, written (incl. electronic document) for special data, parental written consent for minors, withdrawal in the same form; Art. 25 special data includes health; Art. 31 duties - register the database in the State Register, destroy data once the purpose is met, provide access and correction, notify the subject of third-party transfers within three days, protect data; authority: State Personalization Center under the Cabinet of Ministers.
- Localisation (Art. 27-1, April 2021): originally all citizens' data on servers in Uzbekistan registered in the State Register (reported to deter 87% of surveyed foreign entrants). Amendment of 26 March 2026: only biometric, genetic and telecom-user data must stay in-country; other data may be stored abroad with adequacy, approved standard contractual clauses or approved international standards (this unblocked Apple Pay / Google Pay).
- Health Law 265-I: Art. 45 medical confidentiality; Art. 26 informed voluntary consent; Art. 19 minors from 14 may consent to care (donation still requires 18).
- Constants: BRV 375,000 (early 2025), 412,000 (Sept 2025), 440,000 (1 Sept 2026); MROT 1,271,000 -> 1,360,000 (1 Sept 2026).

---

## 3. Entities and statuses observed

- Donor: first-time / repeat; free (beg'araz) / paid (pulli); regular (3+ per year -> free blood for family); immune (paid plasma); autologous; honorary (faxriy donor, 40/60 free donations, once). Attributes: PINFL, document type/number, name in Latin and Cyrillic, DOB, sex, weight, height, blood group (qon guruhi), Rh (rezus), phone, region/district/mahalla, employer, student/military flag.
- Eligibility state: eligible; temporarily deferred until <date> with reason code; permanently deferred; pending physician decision. Screening: pre-donation Hb/group; post-donation infection panel valid 7 days; two-stage ELISA/PCR.
- Donation: type (whole blood 450-500 ml, plasma <= 600 ml, platelets, erythrocytes, leukocytes), date, facility or mobile session, certificate issued, compensation (meal money or paid fee), counts toward the badge only if free.
- Documents: Donor guvohnomasi; employer certificate (spravka); badge certificate; written consent to infection testing; written consent for special personal data.
- Facility: Republican Center; production enterprise; regional station; hospital blood department; departmental station; mobile unit; private plasma centre. Attributes: address, phones, weekday/Saturday hours, Telegram, email, stock table.
- Stock (qon zaxirasi): per facility x group/Rh x product (frozen RBC, RBC mass, cryoprecipitate/albumin, plasma) with reserve date; the state shows raw counts, so low/normal/high must be derived.
- Request (qon kerak): not formalised today; observed fields in posts: patient, hospital, group/Rh, component, units, urgency, contact phone.
- Campaign: monthly Donor Week; national monthly campaign; "Biz donormiz!"; workplace or mobile session with date, time, venue, organiser, donors, litres.
- Geography: viloyat -> tuman/shahar -> mahalla. Identity session: OneID authorisation; MyID verification; OTP via Telegram Gateway or SMS.

---

## 4. Lessons and ideas for Bedonor

Replicate
- Make the published rules executable: an eligibility and deferral engine on Regulation 2556 thresholds and the qonber.uz deferral table (whole blood 60 days men / 90 days women, 4 per year in practice, 5 by law; plasma 7-14 days, 20 per year, 12 L; platelets 14 days; age 18-60 with physician override to 65; >= 50 kg; Hb 128/120); store "next eligible date" per donation type and use it in reminders.
- Count honorary progress exactly as Resolution 202 does: free donations only, 40 whole-blood or 60 component, badge once; show progress and projected date; keep a separate paid-donation counter.
- Turn legal benefits into features: auto-generated employer certificate for the two paid days (Labor Code Art. 283), "regular donor" status at 3 donations per 12 months, meal allowance computed from MROT, 14 June honorary lists.
- Use the centre network as backbone: pre-load the 14 regional stations, the Republican Center and the production enterprise with hours and contacts; make mobile sessions and workplace/university days first-class appointment slots (PP-348 wants 50% of collection via mobile teams).
- Stock visibility per facility and group with freshness and derived low/normal/high, fixing the stale-date problem on the state site.

Avoid
- Treating whole blood as the only product; plasma and platelets have their own intervals, durations and pay.
- Requiring email; the market is phone- and Telegram-first.
- Matching people by name; use PINFL or document number and store names in both scripts.
- Enabling paid or informal blood offers; paid donation is legal only through the blood service and policy pushes free donation.
- Ignoring replacement donation; it is half of all donations and will otherwise stay in Telegram groups.

Uzbekistan adaptations (candidate rules)
- Requests name the hospital/centre, patient (or anonymised ID), group/Rh, component, units, deadline and a verifying contact; the responsible centre approves or rejects and can mark "replacement donation accepted" so relatives' donations link to the patient case while still counting as free donations.
- Identity levels: 0 phone (Telegram Gateway code or SMS); 1 self-declared PINFL/ID; 2 OneID or MyID verified (needed for certificates, badge counting, centre-side matching). Derive sex from PINFL only after verification.
- Data: host in Uzbekistan or a jurisdiction meeting the 2026 adequacy/SCC conditions, keep biometric results in-country, register the database in the State Register, take written/electronic consent for health data and a separate opt-in for leaderboards, and restrict test results to the donor and the centre.
- Block registration under 18. Ship Uzbek Latin, Uzbek Cyrillic and Russian first, Karakalpak and English later, with a transliteration layer; adopt the 2026 alphabet for new strings.
- Region -> district -> mahalla pickers; station auto-assignment by region; Yandex or Google Maps with 2GIS fallback for Tashkent. Validate +998 and operator codes; store E.164.
- Notifications: Telegram bot primary (reminders, next eligible date, stock alerts for the donor's group, campaign news), SMS fallback with registered sender name and approved templates; align pushes with the monthly Donor Week and national campaign calendar.
- Gamification: leaderboards per region and per workplace/university (how campaigns run), badges tied to legal milestones (first donation, regular at 3/yr, 10/20/30 toward faxriy donor), partner perks modelled on PP-348's tickets and sport passes; leaderboards opt-in because health data is special-category.
- Centre portal: capacity per facility and mobile session, questionnaire pre-fill, deferral entry with reason code and auto end date, stock editing with mandatory reserve date, request moderation queue, certificate export; keep donation and product identifiers compatible with PINFL and INN/SHIF codes for the 2027 electronic accounting system.

---

## 5. Sources

1. https://lex.uz/acts/49695 - Law 402-II "On donation of blood and its components" (RU), text and amendment history.
2. https://lex.uz/docs/-46727 - Same law in Uzbek; article titles and terminology.
3. https://lex.uz/docs/-2320451 - MoH Regulation 2556 (15.01.2014): eligibility, intervals, contraindications, questionnaire, documents, retention.
4. https://lex.uz/docs/2434762 - Cabinet Resolution 202 (23.07.2014): honorary donor badge criteria, process, reward.
5. https://www.lex.uz/acts/2504025 - Cabinet Resolution 324 (27.11.2014): coordination, transport, supply norms.
6. https://lex.uz/ru/docs/6148392 - Presidential Resolution PP-348 (09.08.2022): targets, "Qon xizmati" IS, incentives, Donor Week.
7. https://www.gazeta.uz/ru/2026/01/22/blood-service/ - PP-19 (20.01.2026) programme 2026-2030: targets, e-accounting, financing.
8. https://anhor.uz/news/3-4/ and https://www.norma.uz/novoe_v_zakonodatelstve/sovershenstvuetsya_sistema_slujby_krovi - PP-19 dates (SOPs 1 Oct 2026, e-accounting 1 Mar 2027).
9. https://www.gazeta.uz/ru/2025/02/26/blood-donor/ - ZRU-1041 benefits; 129 honorary donors; 7 per 1,000.
10. https://www.gazeta.uz/ru/2022/08/02/blood-donation/ and https://www.gazeta.uz/oz/2022/07/22/donor/ - replacement vs voluntary (85/15 to 50/50), plasma pay, facility list, social-media donor search.
11. https://anhor.uz/news/uzbekistan-580/ and https://upl.uz/obshestvo/59499-news.html - 2025 statistics, facility counts, mobile units, practice thresholds.
12. https://anhor.uz/news/skolyko-stoit-litr-krovi/ - donor mix 70/26/2, plasma pay 223,926 so'm/L.
13. https://qonber.uz/ (+ /apply, /register, /contacts, /uz/donorship/rights, /uz/donorship/bloodreserve, /uz/donate/contraindications, /uz/donate/order) - Republican Center: forms, stock, deferrals, procedure, contacts.
14. https://www.hematology.uz/uz_blood_donation.html and https://www.hematology.uz/ru/ru_compensation.html - Hematology centre procedure and compensation.
15. https://www.nchpl.uz/ru/posts/donor-krovi - practical donor guide (documents, Haemalogic pay, honorary 6.6 M so'm).
16. https://www.norma.uz/novoe_v_zakonodatelstve/minzdrav_utochnil_poryadok_sdachi_krovi_i_ee_komponentov_donorami and https://www.norma.uz/uz/novoe_v_zakonodatelstve/izmeneny_normy_dlya_donorov - commentary on Regulation 2556 and the 2016 norm change.
17. https://repost.uz/samomu-sebe-vixodit and https://nova24.uz/news/v-uzbekistane-utverdili-poryadok-sdachi-donorskoj-krovi-i-autodonorstva/ - 2026 autologous donation procedure.
18. https://kadrovik.uz/doc?id=705693_... - Labor Code ZRU-798 Art. 283 donor guarantees.
19. https://buxgalter.uz/publish/doc/text158399_kakie_dohody_ne_oblagayutsya_ndfl_pri_donorstve_krovi and https://buxgalter.uz/ru/publish/doc/text189777_razmery_brv_mrot_bvip_i_mpr_v_uzbekistane - tax exemption; BRV/MROT 2026.
20. https://lex.uz/docs/4396428 - Law "On Personal Data" ZRU-547: consent, special data, Art. 27-1, State Register.
21. https://www.spot.uz/ru/2021/01/26/personal-data/ and https://www.spot.uz/ru/2026/03/27/personal-data/ - localisation rule 2021 and 2026 relaxation.
22. https://lex.uz/acts/41329 - Health Law 265-I: Art. 45 confidentiality, Art. 26 consent, Art. 19 minors.
23. https://id.egov.uz/ ; https://www.spot.uz/ru/2026/10/01/myid/ ; https://build.fhir.org/ig/uzinfocom-org/digital-health-ig/ru/identifiers.html - OneID, MyID, national health identifiers.
24. https://www.spot.uz/ru/2021/08/25/idcard/ and https://kun.uz/ru/news/2026/01/26/kak-uznat-svoy-pinfl - ID card fields and validity; PINFL structure.
25. https://www.goldenpages.uz/cellular/ ; https://www.bitrix24.ru/apps/app/vebpult.opersms_sms_shlyuz_uzbekistan/ ; https://core.telegram.org/gateway - operator codes; OperSMS pricing; Telegram Gateway.
26. https://www.uzdaily.uz/en/telegram-76-reach-youtube-no-1-e-commerce-on-the-rise-inside-uzbekistans-digital-landscape/ ; https://datareportal.com/reports/digital-2025-uzbekistan ; https://uz.kursiv.media/2025-11-09/kak-internet-menyaet-uzbekistan-glavnye-czifry-za-2025/ - digital audience.
27. https://www.wmtips.com/technologies/maps/country/uz/ ; https://zamin.uz/en/technology/222336-yandex-maps-launches-revolutionary-navigation-in-three-major-cities-of-uzbekistan.html ; https://kun.uz/en/61556915 - map providers.
28. https://forbes.kz/articles/uzbekskiy-alfavit-na-latinitse-senatory-odobrili-izmeneniya-61055f and https://ru.ruwiki.ru/wiki/Каракалпакская_письменность - scripts and alphabets.
29. https://www.sng-wofi.org/country_profiles/uzbekistan.html and https://en.wikipedia.org/wiki/Association_of_Mahallas_of_Uzbekistan - administrative units and mahallas.
30. https://www.gazeta.uz/oz/2025/02/18/blood-donation/ ; https://gov.uz/ru/adliya/news/view/26151 ; https://www.kun.uz/news/2022/06/08/ozbekistonda-har-oyning-ikkinchi-haftasi-qon-donorligi-haftaligi-etib-belgilanadi - campaigns.
31. https://www.ifrc.org/national-societies-directory/red-crescent-society-uzbekistan ; https://www.goldenpages.uz/company/?Id=108524 ; https://www.ipotekabank.uz/en/news/health_en - Red Crescent; Haemalogic.
32. https://anhor.uz/society/donorstvo-v-uzbekistane-pochemu-to-mnogie-lyudi-dumayut-chto-sdav-krovy-oni-chto-to-teryayut/ ; https://iwpr.net/ru/global-voices/uzbekistan-v-strane-nedostatok-donorskoy-krovi - 2014 interview; historical paid-donor budgets.
33. https://uz.wikipedia.org/wiki/Oʻzbekiston_Respublikasi_faxriy_donori - badge description and 14 June ceremony.
34. https://donortop.uz/ - former volunteer matching project (offline).
