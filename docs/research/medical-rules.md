# Medical and domain rules for donor-platform business logic

Research report for Bedonor product managers. Scope: rule tables a product can encode as *configurable* business rules (eligibility thresholds, intervals, deferrals, testing, quarantine, compatibility, shelf life, adverse reactions, post-donation advice, ethics). It is not clinical guidance. Jurisdictions compared: Uzbekistan (UZ), Russia (RU), UK, US, EU directive, Ukraine (UA), Belarus (BY), WHO. Items marked **(inferred)** or **(recalled, verify)** were not read verbatim from a source in this session.

---

## 1. Overview

Every blood service in the world runs the same pipeline: **register → screen (questionnaire + physical + finger-prick haemoglobin) → collect → test every unit → quarantine plasma → release/discard components → recall donor for the next donation**. The product-relevant logic lives in six rule families:

1. **Eligibility thresholds** (age, weight, haemoglobin, blood pressure, pulse, temperature) — checked at every visit.
2. **Interval and annual-cap rules** — different for whole blood, plasma, platelets, red-cell apheresis, granulocytes, and asymmetric between donation types (e.g. RU: after whole blood you wait 30 days for plasma but after plasma only 14 days for whole blood).
3. **Deferral rules** — temporary (reason → duration) and permanent (reason → lifetime block).
4. **Testing and notification rules** — every donation is tested for at least HIV, HBV, HCV, syphilis; a confirmed positive blocks the donor, withdraws all their units and triggers look-back; an indeterminate result triggers a timed retest.
5. **Quarantine rules** — fresh frozen plasma is held frozen until the donor is re-tested after a fixed period (RU: ≥120 days) — the strongest reason a platform must *recall* donors on a schedule.
6. **Compatibility and shelf-life rules** — drive the "who is needed now" signal (stock by ABO/RhD, universal O RhD-negative K-negative red cells, AB plasma, short platelet life).

**Uzbekistan already has a national rule set**: Law No. 402-II "On donation of blood and its components" (30.08.2002, amended 2025) and the MoH *Regulation on the procedure for donating blood and its components* (Order 423 of 16.12.2013, registered No. 2556 on 15.01.2014; amended 2016 and 2022). Its numbers (18+, Hb ≥128/120 g/L, pulse 60–80, BP 90–170/60–90, whole blood men 5×/yr every ≥2 months, women 4×/yr every ≥3 months, plasma ≤600 mL/session and ≤12 L/yr) must be the **default profile** in Bedonor, with other jurisdictions available as reference profiles.

---

## 2. Feature inventory (rule families)

### 2.1 Donation-type catalogue (volumes, durations, who)

**What it does:** defines the selectable donation types with their volume, chair time and donor prerequisites. **Used by:** donors (choose type), centres (schedule, configure), admins (enable per centre).

| Type | Typical volume | Chair time | Prerequisites / notes | Sources |
|---|---|---|---|---|
| Whole blood (цельная кровь / yaxlit qon) | UK 450 mL ±10% (≈470–475 mL in pack), ≤15% of estimated blood volume (EBV); RU 450 ± 50 mL; UZ ≤500 mL excl. anticoagulant + 40 mL samples, volume set by the examining therapist; US ≈475 mL ("1 pint"); UA 450 mL | needle time ≤10 min (UA); whole visit ≈1 h (US Red Cross) | ≥50 kg everywhere; UZ: standard volume not applied if weight <50 kg or height <150 cm | Red Book 3.7; Order 1166n; UZ Reg. 2556 ¶43–44; Stanford; DonorUA |
| Plasma apheresis (плазмаферез) | RU 10 mL/kg, ≤750 mL excl. anticoagulant; UZ ≤600 mL/dose; UA ≤800 mL/session; UK machine computes safe volume from height/weight; apheresis total ≤880 mL incl. anticoagulant (UK) | ≈40 min (UA); up to 90 min visit (UK); 1 h 15 min (US) | Total protein ≥60 g/L (EU/UK), 65–85 g/L (RU); UZ plasma donors need six-monthly epidemiological clearance, annual chest X-ray, ECG, blood/urine tests | 1166n; UZ Reg. 2556 ¶46; blood.co.uk/plasma; Red Cross |
| Platelet apheresis (тромбоцитаферез) | one donation yields several adult doses (US); UA ≈200 mL platelet concentrate | up to 2 h (UK); 2.5–3 h (US) | Platelet count ≥150×10⁹/L (EU, UA), ≥180×10⁹/L pre and ≥100×10⁹/L post (RU); UK: prior blood/platelet donation, vein check, HLA-antibody screen for donors assigned female at birth; aspirin deferral 2 days (US) | JPAC; platelets.blood.co.uk; 1166n; Red Cross |
| Double red cells ("Power Red", двойной эритроцитаферез) | 2 units of red cells | ≈1.5 h (US) | RU: men only, age ≥20, ≥70 kg, Hb ≥140 g/L, ≤2/yr; UK: ≥70 kg, Hb ≥140 g/L, interval ≥26 weeks; US: Hb ≥13.3 g/dL, height/weight chart, every 112 days ≤3/yr; ideal groups O+, O−, A−, B− | 1166n; JPAC; Red Cross |
| Granulocytes (гранулоцитаферез) | one unit, transfused within 24 h | 1–2 h (UA) | Donor stimulation 8–12 h before (UA); RU ≤3/yr, 30/60-day intervals; component must be irradiated (UK) | DonorUA; 1166n; Red Book 7.6.1 |
| Autologous (аутодонорство) | per patient plan | — | UZ regulated separately (Law art. 8; MoH reg. No. 3763 of 28.01.2026); US Hb ≥11.0 g/dL | lex.uz; 21 CFR 630.10 |

**UX detail worth copying:** US Red Cross labels each type with the "ideal blood types" (platelets A+, A−, B+, O+, AB+, AB−; plasma AB; Power Red O, A−, B−) so the booking screen can steer donors by their group.

### 2.2 Minimum intervals and annual limits

**What it does:** computes `next_eligible_date` per donation type from the donor's last donations, sex and jurisdiction profile. **Used by:** donor app (countdown), centre portal (booking validation), gamification (streaks must respect it).

**Russia — Order 1166n, Appendix 7 (calendar days from previous to next donation):**

| Previous ↓ / Next → | Whole blood | 1-unit RBC apheresis | 2-unit RBC apheresis | Plasma | Platelets | Granulocytes |
|---|---|---|---|---|---|---|
| Whole blood | 60 | 60 | 90 | 30 | 30 | 30 |
| 2-unit RBC apheresis | 120 | 120 (inferred) | 120 | 30 (inferred) | 30 (inferred) | 30 (inferred) |
| Plasma | 14 | 14 | 14 | 14 | 14 | 14 |
| Platelets | 14 | 14 | 14 | 14 | 14 | 14 |
| Granulocytes | 30 | 30 | 30 | 30 | 30 | 60 |

Annual caps (RU): whole blood men ≤5, women ≤4; plasma ≤16 L/yr (excl. anticoagulant and samples); double RBC ≤2/yr; granulocytes ≤3/yr; platelets limited by counts, no numeric cap.

**Cross-jurisdiction comparison:**

| Rule | UZ (Reg. 2556) | RU (1166n) | UK (JPAC/Red Book) | US (FDA/Red Cross) | EU 2004/33 / UA | BY (blood.by) | WHO 2012 |
|---|---|---|---|---|---|---|---|
| Whole blood → whole blood | men ≥2 months, women ≥3 months | 60 days | min 12 weeks; recommended average 16 (men 12 w, women 16 w) | 56 days (8 weeks) | UA 60 days | 60 days; 90 days after every 5th | PDF blocked — verify |
| Whole blood per year | men 5, women 4 | men 5, women 4 | women 3, men 4 (Red Book); Wales same | up to 6 | UA 6 (both sexes) | — | verify |
| Plasma → plasma | 7–14 days; ≤20 procedures/yr; 1-month break after every 10; ≤12 L/yr | 14 days; ≤16 L/yr | ≥2 weeks; plasma+platelets ≤26 per 12 months | 28 days, ≤13/yr (Red Cross "AB Elite"); source-plasma centres 2×/7 days (Wikipedia) | UA 14 days, ≤26/yr, 12 L/yr | 14 days | verify |
| Platelets → platelets | 14 days | 14 days | ≥2 weeks (≤26 incl. plasma) | 7 days, ≤24/yr | UA 14 days | 14 days | verify |
| Whole blood → apheresis | 1 month | 30 days | 4 weeks | — | — | 30 days | — |
| Apheresis → whole blood | (not stated) | 14 days | 4 weeks since component and ≥12 weeks since last whole blood | — | — | 30 days | — |
| Double red cells | — | 120 days, ≤2/yr | ≥26 weeks | 112 days, ≤3/yr | — | — | — |
| Haemochromatosis donors | — | — | every 6 weeks | — | — | — | — |
| Teen donors | — | — | — | 16–18 y: whole blood every 168 days, double red yearly (Stanford) | — | — | — |

**Edge cases a rules engine must handle:** asymmetric matrix (RU plasma→blood 14 d vs blood→plasma 30 d); sex-specific intervals (UZ, UK); the "break after every N procedures" counter (UZ: 1 month after 10 plasmaphereses; BY: 90 days after every 5th whole blood); annual caps counted on a rolling 12 months (UK) vs calendar year (RU "в календарном году"); volume caps (L/yr) in addition to count caps; a failed/aborted collection ("недовзятие") may or may not count — **(inferred: treat <300 mL as not counting but still deferring per centre rule)**.

### 2.3 Eligibility thresholds (on-the-day screening)

**What it does:** hard-stops or warns during pre-donation screening; stores the measured values. **Used by:** centre staff; donor sees a plain-language reason.

| Parameter | UZ (Reg. 2556 ¶23) | RU (1166n) | UK (JPAC/Red Book) | US (21 CFR 630.10 / Red Cross) | EU 2004/33 / UA | BY |
|---|---|---|---|---|---|---|
| Age | ≥18, no upper limit | ≥18 (Law 125-FZ: legally capable), no upper limit; double RBC ≥20 | ≥17; first-timers <66th birthday; returning <72nd; after 72 only if ≥1 full donation in previous 24 months and then ≥1 per 24 months; plasma 17–65 (over 65 if donated in last 2 years); platelets 17–65 (to 70 if donated in last 2 years) | ≥17 (16 with parental consent by state); no upper limit | 18–65; 17–18 with consent; first-time >60 at physician discretion; >65 with annual physician permission; UA 18+, no upper | 18–65 |
| Weight | <50 kg or height <150 cm → standard volume not allowed | ≥50 kg; BMI 18.5–40; double RBC ≥70 kg | ≥50 kg; max 158 kg (blood.co.uk); women <20 y with low weight/height need EBV ≥3500 mL; ≤15% EBV per donation; apheresis extracorporeal volume ≤16% EBV; double RBC ≥70 kg | ≥50 kg (110 lb); extra height/weight table for ≤18 y and Power Red | ≥50 kg; UA ≥50 (some centres 60) | ≥55 kg |
| Haemoglobin | men ≥128 g/L (Hct 40%), women ≥120 g/L (Hct 38%) | men ≥130, women ≥120 g/L; Hct ≥0.40/≥0.38; double RBC ≥140 | women ≥125, men ≥135 g/L; upper limits 165/180; double RBC ≥140; plasma-only 120/130 | women ≥12.5 g/dL (Hct 38%), men ≥13.0 (Hct 39%); max 20 g/dL; Power Red ≥13.3 | ≥125 F / ≥135 M | — |
| Blood pressure | systolic 90–170, diastolic 60–90 mmHg | 90–149 / 60–89 | no numeric limit; treated hypertension OK if medication unchanged 4 weeks; hypotension accepted if no faints; Red Book: BP measurement "not recommended" at sessions | 90–180 / 50–100 | UA 100–180 / 60–100 | — |
| Pulse | 60–80 regular | 55–95 | symptom-based | 50–100 regular | UA 50–100 | — |
| Temperature | 36–37 °C | ≤37.0 °C | — | ≤37.5 °C (99.5 °F) | — | — |
| Extra labs | ALT, express ABO/Rh | platelets ≥180×10⁹/L; WBC 4–9; total protein 65–85 g/L (plasma); RBC ≥4.0/3.8×10¹²/L | FBC at first component donation and annually; platelet count every plateletpheresis; serum protein ≥60 g/L | — | protein ≥60 g/L; platelets ≥150×10⁹/L | first visit: medical extract, chest X-ray, gynaecologist (women), ECG (apheresis) |

**Rule-engine note:** thresholds differ by *donation type* (double RBC and plasma have their own Hb lines) and by *sex*; a low-Hb failure is a short deferral with a retest date **(UK practice — duration not retrieved; inferred 3–6 months)**; RU explicitly: abnormal CBC/biochemistry → ≥30 days until normalised.

### 2.4 Temporary deferral catalogue (reason → duration)

**What it does:** maps a coded reason to a deferral end date; drives questionnaire logic and "why can't I donate" explanations. **Used by:** centre staff (apply), donor (self-check), admin (maintain catalogue per jurisdiction).

| Reason | UZ (Reg. 2556 + 2022 amendment) | RU (1166n, 2020) | UK (JPAC) | US (Red Cross/FDA) | EU 2004/33 / UA (МОЗ z0896-05) | BY |
|---|---|---|---|---|---|---|
| Tattoo / piercing / acupuncture | 6 months (tattoo, piercing listed with endoscopy, biopsy, surgery, miscarriage, tooth extraction as "6 months" — verify item boundaries) | 120 days | 4 months (presumes HCV NAT); acupuncture by qualified/licensed practitioner with sterile needles: accept | tattoo in regulated state: accept; unregulated state 3 months; piercing with reusable equipment 3 months; acupuncture accept | 6 months, or 4 months with negative HCV NAT (UA) | 6 months |
| Dental work | tooth extraction: see above | not listed (superseded Order 364: 10 days) | 24 h fillings/scale-and-polish; 7 days extraction, root canal, crown, implant; 3 months invasive dental outside UK/ROI | accept if no infection; oral surgery 3 days | minor dental: until next day; minor surgery 1 week | — |
| Surgery | 6 months | 120 days (surgery, abortion) | major 4 months; other 7 days; outside UK/ROI 3 months; 7 days after post-op anticoagulant | case-by-case | major 6 months (4 with NAT); minor 1 week | 6 months; trauma 3 months |
| Endoscopy | 6 months | not separately listed | flexible endoscope 4 months; rigid: accept if well and not awaiting results | — | flexible 6 months (4 with NAT) | — |
| Transfusion received | 6 months | 120 days | permanent if since 1 Jan 1980 anywhere (vCJD) | 3 months | 6 months (4 with NAT) (recalled, verify) | — |
| Pregnancy / delivery / termination | 1 year after delivery; 3 months after end of lactation | 1 year after delivery; 90 days after end of lactation; abortion 120 days | no donation while pregnant; 6 months after delivery or termination; early miscarriage (<12 weeks) may be accepted after follow-up; breastfeeding not itself a reason; HLA/HNA/HPA retest after pregnancy for component donors | 6 weeks after delivery | 6 months after delivery/termination | — |
| Menstruation | 5 days after end | not listed (Order 364 had 5 days) | OK to donate; defer if period missed, under investigation for heavy periods or uncontrolled pain | not addressed | — | — |
| Acute respiratory infection / flu / tonsillitis | 1 month after recovery | 30 days after recovery (ангина, грипп, ОРВИ); other infections 120 days | must not donate if infected, <2 weeks from recovery, <7 days after systemic antibiotics/antifungals/antivirals; colds while recovering: accept | defer if fever or productive cough; otherwise 24 h after symptoms pass | 2 weeks after full recovery (UA) | ОРВИ 15 days; flu 1 month; pneumonia 6 months |
| COVID-19 illness | 2 months after uncomplicated recovery (2022) | treated as ARVI 30 days (inferred) | ≥7 days after symptoms resolve; long COVID 6 months after all symptoms resolve | — | 28 days (UA) | 1 month |
| COVID-19 vaccine | 1 month after completing course (2022) | recombinant vaccine 30 days | no deferral | non-live: none; live/unknown: 2 weeks | none if well (UA; some centres 14–20 days) | — |
| Inactivated vaccines / toxoids | 1 month | 10 days | accept if well | flu, RSV, Tdap, HPV, Shingrix: none; hepatitis B 21 days | none | 10 days |
| Live attenuated vaccines | 1 month (BCG, yellow fever, MMR, plague, typhoid, brucellosis, tularemia) | 30 days | 4 weeks (smallpox 8 weeks) | MMR/varicella/Zostavax 4 weeks; mumps, oral polio, yellow fever 2 weeks; ACAM2000 8 weeks | 4 weeks | 30 days |
| Rabies vaccine / immunoglobulins | rabies 1 year; Mantoux test 2 weeks | rabies 1 year; HBV or TBE immunoglobulin 120 days | post-exposure 12 months and cleared; pre-exposure accept | — | post-exposure 1 year (recalled) | — |
| Antibiotics | 2 weeks after end | 14 days | reason for treatment decides; 7 days after systemic course (acute infection) | oral: after course; injectable 10 days; prophylactic (acne etc.) accept | — | 10 days (prep advice) |
| Analgesics / aspirin / anticoagulants | analgesics, salicylates 72 h | 3 days | — | aspirin: whole blood none, platelets 2 days; clopidogrel 14 days; warfarin stop + 7 days; DOACs stop + 2 days | — | aspirin 5 days |
| Alcohol | 48 h | 48 h | — | — | UA 48 h (prep) | 48 h |
| Allergy flare | — | 60 days after acute phase | — | accept if well | — | — |
| Peptic ulcer / kidney disease flare | — | 1 year | — | — | — | — |
| Contact with hepatitis / HIV patient | HIV contact 12 months; HBV/HCV contact 6 months; HAV contact 3 months | 120 days | partner infected: 3 months since last contact | hepatitis exposure 3 months | — | — |
| Sexual risk | — | questionnaire only | 3 months: anal sex with new partner, PrEP/PEP, STI treatment, partner HIV/HTLV/hepatitis/syphilis positive | 3 months individual assessment (since Aug 2023); oral PrEP 3 months; injectable PrEP 2 years | high-risk behaviour: permanent (EU) | — |
| Malaria area | stay 4–6 months after last exposure; had malaria 3 years | had malaria 3 years; typhoid 1 year | visitors 12 months (or 4 months with antibody test); former residents 4 months + test; had malaria >3 years + test; 6 months if T. cruzi/tropical-virus area | travel 3 months; lived >5 years 3 years; treated malaria 3 years | visitors 6 months (4 with test); UA 6 months–3 years | — |
| Stay abroad | >2 months abroad → 6 months (2022) | "epidemic area" questionnaire item | by country index (GDRI) | travel form | WNV area 28 days | — |
| Other infections | brucellosis 2 years | typhoid 1 year; other infectious/parasitic 120 days | — | babesiosis 2 years; Zika 120 days; mpox 21 days; Ebola exposure 8 weeks | brucellosis, osteomyelitis, Q fever, TB 2 years; syphilis 1 year after cure; toxoplasmosis 6 months | — |
| Release from prison | after initial screening | — | — | >72 h detention → 12 months | — | — |
| Equivocal/indeterminate serology | — | ≥120 days + repeat testing; alloantibodies → ≥180 days | confirmatory testing | — | — | — |
| Specific drugs | — | — | — | isotretinoin, finasteride 1 month; dutasteride 6 months; acitretin 3 years; etretinate permanent; teriflunomide/leflunomide 2 years | — | — |

**Notable UX:** JPAC publishes each entry with "Must not donate if / Accept if" wording — ideal copy structure for a self-assessment wizard. NHSBT asks donors to **report any illness within 14 days** after donating (component recall trigger).

### 2.5 Permanent deferrals

| Jurisdiction | Permanent list (abridged) | Source |
|---|---|---|
| UZ Reg. 2556 (Appendix 2, section I) | malignant tumours and blood diseases; TSE (kuru, CJD); insulin-dependent diabetes; drug addiction, alcoholism, toxicomania; angina, acute arrhythmia, grade II–III hypertension; HBV, HCV, HIV/AIDS, syphilis, leprosy, TB; asthma, respiratory failure; active peptic ulcer; cirrhosis; glaucoma, high myopia (≥6 D); widespread psoriasis, lupus; decompensated kidney disease; radiation sickness; organic CNS disease; mental disorders; diffuse connective-tissue disease. 2022 amendment removed brucellosis from the permanent list and reworded "mental illness" | lex.uz 2320451 / 6311228 |
| RU 1166n (Appendix 2, section 2) | HIV, HBV, HCV, syphilis, TB, brucellosis, plague, tularemia, leprosy; malignancies; blood/immune disorders; organic CNS disease; complete deaf/blind/mute; mental disorders (acute or dangerous); hypertension II–III, IHD, thrombophlebitis, endocarditis, myocarditis, valve defects; asthma, bronchiectasis, emphysema; cirrhosis, chronic liver disease, recurrent cholecystitis, achylic gastritis; decompensated kidney disease; connective-tissue diseases, chronic osteomyelitis; psoriasis, eczema, pyoderma, pemphigus; major surgery with disability I–II; disability groups I–II; female sex for double RBC; repeated non-specific viral-marker reactions; repeated alloimmunisation; repeated anti-A1 extra-agglutinins | legalacts.ru / sudact.ru |
| UK (NHSBT/JPAC) | most cancers; certain heart conditions; blood products received since 1 Jan 1980; HIV; organ transplant; HBV/HCV carrier; injected non-prescribed drugs | blood.co.uk |
| US (Red Cross/FDA) | HIV/AIDS or ART use; HBV/HCV ever; leukaemia/lymphoma; CJD or genetic family history; dura mater graft; cadaveric growth hormone; xenotransplant; Ebola disease; hidradenitis suppurativa; etretinate; Chagas/leishmaniasis; sickle cell disease (whole blood/Power Red) | Red Cross alphabetical criteria |
| EU 2004/33 / UA | serious cardiovascular or CNS disease; coagulopathy; insulin-treated diabetes; HBV, HCV, HIV-1/2, HTLV I/II, babesiosis, kala-azar, Chagas; malignancy (except cured in situ); TSE; IV/IM non-prescribed drug use; xenotransplant; high-risk sexual behaviour; UA adds major organ resection/transplant | legislation.gov.uk; DonorUA /pages/4 |

### 2.6 Pre-donation questionnaire (анкета донора / Donor Health Check)

**What it does:** structured self-report, signed, stored per donation; answers feed deferral rules. **Used by:** donor (fill online before visit — UA DonorUA lets donors pre-fill in their account and print a PDF, but many centres require re-completion in front of the doctor), centre (review in confidential interview).

**Russia, Order 1166n, Appendix 1 — 16 questions (verbatim topics):** 1 good health now; 2 ever had infectious diseases (HIV, HBV/HCV, syphilis, TB, malaria); 3 heart disease, high/low BP; 4 severe allergies, asthma; 5 seizures, nervous-system disease; 6 diabetes, cancer; 7 contact with infectious patients; 8 sexual contact with HIV/HBV/HCV/syphilis-infected persons; 9 stayed in epidemic-risk territories; 10 ever used narcotics/psychotropics; 11 vaccinations or surgery in last year; 12 medicines now or in last 30 days (incl. antipyretics); 13 alcohol in last 48 h; 14 under dispensary observation/doctor's care; 15 women: pregnant now, pregnancy in last year, breastfeeding; 16 acupuncture, piercing, tattoo in last 120 days.

**Uzbekistan Reg. 2556:** questionnaire covers current health, chronic diseases, medicines, recent infections/fever (2022: "fever" reworded to "raised body temperature"), vaccinations, sexual history, transfusions, tattoos/piercings, hepatitis/brucellosis/syphilis/HIV exposure, pregnancy/menstruation/nursing.

**Ukraine (DonorUA page 2258):** how you feel; fever/sore throat/cold; ate in last 4 h; alcohol last 48 h; tooth extraction last 10 days; medicines last month; vaccinations; under medical supervision; last year: ear piercing, acupuncture, tattoo; last 6 months: transfusion, surgery, contact with hepatitis/STI/HIV; last 2 weeks: drug injections; current symptoms (weight loss, night sweats, dizziness); travel (malaria); donation history; women: pregnancy within 6 weeks, menstrual timing. Ends with a liability statement: concealing HIV/STI status is punishable by law.

**UK Donor Health Check:** covers "general health, lifestyle, travel history, past medical history and medication" (Red Book 3.3); on-the-day finger-prick Hb (125/135 g/L). Exact item list not retrieved (knowledge base behind login).

**EU Annex II:** establishments must give donors written information (nature of donation, deferral reasons, data protection, right to withdraw, obligation to report later events, that abnormal results will be communicated) and obtain identification, medical history questionnaire plus interview, and a **signed declaration** that the donor read, understood, could ask questions and answered truthfully.

**US AABB DHQ:** AABB pages were unreachable (404); topics are consistent with the FDA 21 CFR 630.10 list (TTI risk behaviours, receipt of blood, signs/symptoms, non-sterile percutaneous inoculation, travel to endemic areas) **(structure recalled, verify)**.

### 2.7 Registration, identity and on-the-day flow

| Step | UZ (Reg. 2556 / 2022 amendment) | RU (1166n / 125-FZ) | UK | BY |
|---|---|---|---|---|
| Identity | citizens: passport, ID card or new-format driving licence; military: service documents; foreigners/stateless: ID card, national passport or citizenship document; donor gets an identification number in the unified database | passport required (125-FZ art. 12); registration by medical registrar from an identity document; foreigners need ≥1 year lawful residence | ID; online account | passport; military ID; medical extract; chest X-ray; gynaecologist; ECG (apheresis) |
| Records | donor account card, medical card (paid donors), free-donor card, daily log, journal of positive results; exclusion justification and date forwarded to the National Donor Centre | deferral reason written to the national blood-donation database and medical record | — | — |
| Screening | anamnesis, physical exam, temperature 36–37, BP, pulse, weight, express Hb/ABO/Rh | anamnesis incl. risk factors; physical exam (weight, temperature, BP, skin); Hb incl. non-invasive methods; informed voluntary consent | questionnaire + interview, Hb finger-prick; BP not routinely measured | — |
| Consent | — | informed voluntary consent mandatory | signed DHC | — |
| After | sweet drink before; meal or cash compensation after; "Донор гувоҳномаси" (donor certificate); release from work with average pay on exam and donation day plus one additional day (Law art. 20); no hazardous/night work on donation day and the next (ПП-348) | free meal or regional cash equivalent; day off + extra day (Labour Code, recalled) | refreshments; 30-min pressure dressing | 30-min observed rest |

### 2.8 Laboratory testing of every donation and positive-result handling

| Jurisdiction | Tests on every donation | Positive/indeterminate handling |
|---|---|---|
| WHO (fact sheet) | HIV, HBV, HCV, syphilis mandatory; only 10 reporting countries cannot screen all four | — |
| UZ (Reg. 2556; ПП-348; ПП-19) | ABO and Rh; immune (incomplete) antibodies; HBsAg; anti-HCV; HIV-1/2 antibodies/antigen; syphilis; ALT; brucellosis; malaria (endemic areas). Two-stage ELISA + PCR screening ordered from 01.01.2024 (ПП-348) and "mandatory two-stage screening" from 1 Oct 2026 (ПП-19) | donor must be warned that blood is destroyed and they are removed from donation when HIV, HBV, HCV or other transfusion-transmissible markers are found; exclusion recorded and sent to the National Donor Centre; plasma donors re-cleared every 6 months by epidemiological service |
| RU (Decree 797; 1166n) | ABO, RhD incl. weak D, Kell K, C/c/E/e, alloantibody screen, HIV, HBV, HCV, syphilis markers; molecular (NAT) testing mandatory for all seronegative samples | all units from that donor identified and immediately withdrawn; look-back on previously transfused components (797 ¶53); equivocal serology → retest after ≥120 days; repeated non-specific reactions → permanent deferral; blood-group discrepancy → defer until confirmed |
| UK (NHSBT) | ABO/Rh and antibodies; syphilis; HBV (HBsAg, anti-HBc, NAT); HCV (Ab + NAT); HEV; HIV (Ag/Ab + NAT); HTLV (first donation and selected later ones); HAV and parvovirus B19 (per NHSBT page); conditional: malaria antibody, T. cruzi, West Nile (30 May–1 Nov travel), CMV | reactive → confirmatory tests → clinical staff inform the donor and give specific advice → cannot donate |
| US (FDA/Red Cross) | ABO/Rh, antibody screen, HIV-1/2, HBV, HCV, HTLV, syphilis, WNV, T. cruzi (once), Babesia in listed states **(recalled, page unavailable)**; results take ≥48 h (Wikipedia) | permanent deferral for HIV/HBV/HCV positives; notification by letter/phone (inferred) |
| UA | HIV, HBV, HCV, syphilis, ALT; NAT at larger centres (inferred) | liability statement in questionnaire |

**Business logic to encode:** a "reactive" result must never surface in the donor app before confirmatory testing and a clinician contact (EU Annex II: the establishment, not an automated system, informs); a confirmed positive flips the donor to *permanently deferred*, voids all in-stock components from that donor, and opens a look-back case on issued ones.

### 2.9 Plasma quarantine (карантинизация плазмы) and donor recall

| Item | Rule | Source |
|---|---|---|
| Duration | RU: stored at ≤−25 °C for **not less than 120 days** from collection with use prohibited until the donor's blood sample is retested; UA: six-month quarantine; UZ regulation: duration not extracted, plasma donors re-cleared every 6 months | Decree 797 ¶51–52; DonorUA 2129; lex.uz 6311228 |
| Release | after the period, if no transfusion-transmissible markers on the repeat donor sample, FFP is released with the quarantine period written on the label | Decree 797 ¶52 |
| Positive donor | all units withdrawn | Decree 797 ¶53 |
| Donor does not return | not addressed in Decree 797; Russian practice is pathogen inactivation or use for fractionation, otherwise discard **(inferred)** | — |
| Why it matters | the donation's value is only realised if the donor comes back ≥120 days later (or donates again, which counts as the retest). This is the single strongest reason for scheduled reminders: "your plasma from 12 March is waiting for your return visit after 10 July" | — |

### 2.10 Compatibility matrices and "universal" donors

**Red cells (ABO + RhD), recipient → compatible donors (Lifeblood):** O− ← O−; O+ ← O−, O+; A− ← A−, O−; A+ ← A+, A−, O+, O−; B− ← B−, O−; B+ ← B+, B−, O+, O−; AB− ← AB−, A−, B−, O−; AB+ ← all. **O negative = universal red-cell donor** (UK: 14% of donors; Australia 7%).

**Plasma:** AB plasma (positive or negative) can be given to anyone (Lifeblood); RU Decree 797: in an emergency AB plasma may be transfused to a recipient of any group; Rh/K compatibility not required for plasma in adults.

**Platelets:** Decree 797: RhD/K compatibility not required for apheresis or additive-solution platelets; emergency: group O or AB platelet concentrates to any recipient. NHSBT states "A negative is the universal platelet type". ABO-identical preferred **(inferred from the above)**.

**Kell (K):** RU tests every donation for K and requires red cells "identical or compatible by ABO, RhD and K"; emergency red cells are O RhD-negative **K-negative**. UK/BSH practice gives K-negative red cells to females of child-bearing potential **(recalled, BSH page content not retrievable)**.

**Population frequencies (UK donors):** O+ 36%, A+ 28%, O− 14%, A− 8%, B+ 8%, B− 3%, AB+ 2%, AB− 1%; 77% RhD-positive. Uzbekistan's own distribution was not found (gap). Product use: compute "stock vs demand" per group and show a Belarus-style "donor traffic light".

### 2.11 Component shelf lives (drives stock status and urgency)

| Component | RU (Decree 797 Appendix 2) | UK (Red Book ch. 7) | US (21 CFR 610.53 / Red Cross) |
|---|---|---|---|
| Whole blood / red cells | +2…+6 °C, shelf life per anticoagulant/additive (not numeric in decree) | red cells in additive solution: 35 days at 4 ±2 °C; 280 ±60 mL; Hct 0.50–0.70 | CPD 21 days; CPDA-1 35 days; additive solution 42 days (1–6 °C); frozen ≤−65 °C 10 years; open system 24 h |
| Platelets | +20…+24 °C, 5 days with continuous agitation; 7 days with pathogen inactivation | 22 ±2 °C with agitation, 5 days; 7 days only with bacterial screening or pathogen inactivation; ≥240×10⁹ per unit | 20–24 °C, 5 days |
| Plasma (FFP) | ≤−25 °C, 36 months | ≤−25 °C, 36 months; thawed: 4 h at 22 °C or 120 h at 4 °C, never refrozen | ≤−18 °C, 1 year |
| Cryoprecipitate | ≤−25 °C, 36 months | 36 months (inferred from FFP rule) | 1 year |
| Granulocytes | +20…+24 °C, 24 h, no agitation | 22 ±2 °C, no agitation, transfuse by midnight of day 1, must be irradiated | 24 h |

UA DonorUA tells donors red cells keep "21, 35 or 42 days depending on preservative" and plasma up to 3 years — good donor-facing copy.

### 2.12 Donor adverse reactions and reporting

- **Classification standard:** UK Red Book 5.10 adopts the AABB/ISBT/IHN *Standard for Surveillance of Complications Related to Blood Donation* (2014) with categories **A local complications** (haematoma, arterial puncture, nerve injury), **B vasovagal reactions** (with/without loss of consciousness, with/without injury; immediate vs delayed), **C apheresis complications** (citrate reaction, haemolysis, air embolism), **D allergic reactions**, **E major cardiovascular events**, **F other**. Severity grades 1 (mild) to 5 (death); **Grade ≥3 = serious donor complication**, reported annually to the regulator (MHRA) and requiring written follow-up procedures. The 2014 PDF itself was unreachable (ISBT/AABB 404) — grade definitions and the "delayed = after leaving the site" window are **(recalled, verify)**.
- **Rates:** one study: 2% of donors have some reaction, mostly minor; bruising <1% (Wikipedia, citing literature). Physiology for donor copy: plasma volume restored in 2–3 days; red cells in ≈36 days (range 20–59) (Wikipedia).
- **Prevention rules already encoded elsewhere:** UK EBV ≥3500 mL for small young women; ECV ≤16% EBV; citrate reinfusion ≤0.015 mmol/kg/min intermittent / 0.010 continuous (Red Book 3.7); 500 mL water before donation (NHSBT); applied muscle tension (Red Cross).
- **Product implication:** an adverse-event form on the centre portal with category, grade, imputability, "delayed" flag (donor-reported via app within 24 h–14 days), and a deferral suggestion (e.g. UK: donors who faint are deferred/limited — inferred).

### 2.13 Preparation and post-donation advice (donor-facing copy)

| Phase | UK (NHSBT) | US (Red Cross) | UA (DonorUA) | BY (blood.by) |
|---|---|---|---|---|
| Before | hydrate for days; healthy meal, avoid fatty food; iron-rich food; full night's sleep; drink 500 mL water at appointment; loose sleeves; no vigorous exercise before/after | iron-rich food; extra 16 oz water; avoid fatty foods; rest | 72 h no medicines; 48 h no alcohol; 24 h donor diet (no dairy, eggs, fatty meat, fast food); 1.5–2 L water/day for plasma donors | light breakfast; no fatty/fried/spicy/dairy the day before; no antibiotics 10 days, aspirin 5 days, alcohol 48 h, smoking 2 h |
| Immediately after | pressure dressing 30 min; plaster 6 h; ≥2 drinks and a snack; faint → lie down; bleeding → sit, raise arm, press ≥5 min | refreshments; bandage several hours; bleeding → pressure and raise arm 5–10 min | rest 15 min; inform staff if unwell | observed rest 30 min |
| Rest of day | no heavy lifting with donation arm; avoid hot bath; no heavy exercise 24 h | extra four 8-oz glasses, no alcohol 24 h; no heavy lifting/vigorous exercise; avoid injury-prone activity 24 h if dizzy | no driving 2 h; no heavy lifting with arm 2–3 h; no intense exercise 12 h; no alcohol ≥8 h; extra fluids and regular meals 2 days; iron recovers ≈21 days | no driving or smoking 1–2 h; no alcohol or exercise 24 h |
| Report back | call 0300 123 23 23 if ill within 2 weeks or if you doubt your blood's safety | call 1-866-236-3276 with health concerns | — | — |

### 2.14 Ethics, compensation and honorary status

- **WHO position:** "an adequate and reliable supply of safe blood can be assured by a stable base of regular, voluntary, unpaid blood donors", who have the lowest infection prevalence. 80 countries collect >90% from voluntary unpaid donors (70 at 100%); **59 countries still depend on family/replacement or paid donors for >50%**; voluntary unpaid donations grew by 11.6 million between 2013 and 2023; donation rates 28.9 / 18.2 / 8.5 / 4.5 per 1000 by income group; women give ≈29% globally (WHO fact sheet). Melbourne Declaration (2009) and WHA63.12 set the 100% VNRBD goal **(recalled; WHO page 404)**. Paid plasma remains common in the US (donors paid $25–50; up to 2×/week) (Wikipedia).
- **Uzbekistan:** Law 402-II allows both free and paid donation and prohibits coercion; ПП-348 (2022) explicitly builds a "free (безвозмездное) donor movement"; ПП-19 (2026) targets 900,000 free donors and 30 donations per 1000 by 2030; replacement/relative donors exist as a formal category in Reg. 2556. Benefits: free meal or compensation (meal norm = 3% of minimum wage, ПП-348); paid release on exam and donation day plus one extra day (Law art. 20); regular donors (≥3 donations/yr) and close relatives receive blood free of charge when hospitalised (ПП-348); **Honorary Donor badge "Ўзбекистон Республикаси фахрий донори": ≥40 free whole-blood donations or ≥60 component donations** (Cabinet Res. 202/2014), award on 14 June, one-time payment 15× base calculation unit (ЗРУ-1041/2025), leave at convenient time, free city transport (not taxi), priority sanatorium vouchers.
- **Russia:** 125-FZ: free meal (or regional cash equivalent); Honorary Donor of Russia at ≥40 blood donations, or ≥25 blood plus plasma totalling 40, or ≥60 plasma donations; indexed annual payment (10,557 ₽ base in the text fetched); rights to leave at convenient time and priority care. Paid donation allowed only in cases set by MoH (rare phenotype, apheresis) **(recalled)**.
- **Ukraine:** Honorary Donor at 40 whole blood, 40 apheresis or 60 plasma; Distinguished Donor at 100 blood, 120 plasma or 100 platelets.
- **UK/EU:** non-remunerated; EU Annex II requires written confirmation that the donor may withdraw at any time without embarrassment.

### 2.15 Stock "traffic light" (Belarus pattern)

blood.by publishes per ABO/RhD group a percentage with three bands: **61–100%** — bookings and donations run as scheduled; **31–60%** — additional booking slots opened; **0–30%** — donations accepted both by appointment and same-day walk-in. ПП-348 requires the Uzbek donor app to show "real-time blood inventory data by group" and to notify donors that their blood was used within five days — both map directly onto this pattern.

---

## 3. Entities and statuses observed

| Entity | Attributes seen in sources | Statuses / values |
|---|---|---|
| Donor | identity document type/number, PINFL-style ID in unified database (UZ), sex, DOB, weight, height, ABO/RhD/K phenotype, category (free / paid / active / reserve / relative-replacement / immune plasma — UZ Reg. 2556), honorary-status counters, last donation per type | eligible; temporarily deferred (reason code, until date); permanently deferred; pending confirmation (reactive test); alloimmunised (RU ≥180 days); quarantine retest due; self-deferred |
| Screening visit | questionnaire answers (16 Q RU), consent signature, temperature, BP, pulse, weight, Hb/Hct, platelet count, protein (apheresis), examiner, decision | passed; deferred (temporary/permanent); aborted |
| Donation | type (WB / plasma / platelets / 1- or 2-unit RBC / granulocytes / autologous), volume (excl. anticoagulant), sample volume, start/end time, device | planned; collected; under-collected; tested; quarantined (plasma); released; discarded; withdrawn/recalled (look-back) |
| Test result | ABO, RhD (incl. weak D), K, C/c/E/e, antibody screen, HBsAg, anti-HBc, HCV Ab/NAT, HIV Ag/Ab/NAT, syphilis, HEV/HTLV (UK), ALT/brucellosis/malaria (UZ), two-stage ELISA→PCR (UZ 2024/2026) | negative; reactive; confirmed positive; indeterminate (retest ≥120 days RU); group discrepancy |
| Component unit | type, group/phenotype, collection date, expiry (per 2.11), storage temperature, irradiated/pathogen-reduced, quarantine release date on label | in quarantine; available; reserved; issued; expired; destroyed |
| Deferral rule | reason code, jurisdiction profile, duration (days/months/years or "until normalised"), applies-to donation types, source document and version | active; superseded (e.g. RU Order 364 → 1166n changed tattoo 1 year → 120 days, dropped menstruation/tooth-extraction deferrals) |
| Adverse event | category A–F, grade 1–5, immediate/delayed, imputability, follow-up | reported; under investigation; closed; regulator-reported (grade ≥3) |
| Honorary status | counters per type (UZ 40 blood / 60 components; RU 40/25+plasma=40/60; UA 40/40/60 and 100/120/100) | in progress; eligible; awarded (date, order) |

---

## 4. Lessons and ideas for Bedonor

**Replicate**
1. **Jurisdiction profiles in a rules engine.** Encode UZ Reg. 2556 (+2016, +2022 amendments) as the default profile with every rule carrying `source`, `version`, `effective_from`; keep RU 1166n, UK JPAC, EU/UA as reference profiles. Rules change (RU 2020 rewrite; UZ 2022 COVID lines; US 2023 individual risk assessment) — never hard-code.
2. **Interval matrix, not a single "56 days".** Store a previous→next type matrix plus sex-specific whole-blood intervals (UZ men 2 months / women 3 months), per-type annual counts (UZ 5/4), volume caps (12 L plasma/yr), and "break after N procedures" counters (UZ: 1 month after 10 plasmaphereses). Compute and display `next_eligible_date` per type.
3. **Deferral catalogue with JPAC-style copy** ("Must not donate if… / Accept if…") in uz-Latin, uz-Cyrillic, ru, en, used by a self-check wizard, by staff screening, and by the "why was I deferred" screen.
4. **Plasma-quarantine recall engine.** Reminder sequence at day 120/150/170 (configurable 120–180) tied to the specific donation; centre dashboard of "plasma awaiting donor return"; count the return visit as both retest and new donation.
5. **Result handling that is safe by design.** Reactive results never shown in-app; a "please contact the centre" task for staff; confirmed positive → permanent deferral + unit withdrawal + look-back case; indeterminate → timed retest (RU 120 days).
6. **Stock traffic light per group** (Belarus bands 61–100 / 31–60 / 0–30%) and "your blood was used" notification within 5 days (ПП-348 requirement), using shelf-life clocks (platelets 5–7 days!) to prioritise who to call.
7. **Honorary-donor and benefits tracker**: UZ counters (40 blood / 60 components, free donations only), free-blood entitlement for ≥3 donations/yr and close relatives, auto-generated certificates for the two paid days off and meal compensation (3% of minimum wage).
8. **Adverse-event capture** with the A–F / grade 1–5 taxonomy and donor self-report (delayed faint, bruise) via the app.

**Avoid**
- Gamifying *frequency* beyond the legal intervals or rewarding paid/replacement donation; WHO and ПП-348 point to voluntary unpaid regular donors. Badges should reward regularity within limits, returning for plasma retest, first-time-to-regular conversion, and recruiting others.
- Exposing lab results or deferral reasons that imply infection status in push notifications (confidentiality duty in Law 402-II art. 9 and EU Annex II).
- Copying US-only rules (tattoo accepted in regulated states, 7-day platelets) into the UZ default.

**Uzbekistan adaptations**
- **Replacement donation flow:** Reg. 2556 formally recognises relatives/replacement donors; a recipient's request can list "replacement donors", but the platform should screen them against the same eligibility rules, record them as *reserve* donors, and nudge them into regular free donation (ПП-19 goal: 900,000 free donors).
- **Identity:** accept passport, ID card, new-format driving licence (2022 amendment) and map to PINFL/OneID; foreigners by passport/ID.
- **Local thresholds differ from RU/UK:** Hb 128 g/L for men, pulse 60–80, BP 90–170/60–90, max 500 mL whole blood, plasma 600 mL and 20 procedures/yr, stay abroad >2 months → 6-month deferral, COVID vaccine 1 month, COVID illness 2 months, brucellosis and malaria lines (endemic-area stay 4–6 months) — all present in the regulation and absent elsewhere.
- **Testing roadmap:** two-stage ELISA+PCR (2024) and mandatory two-stage screening from 1 Oct 2026 — the donation record needs fields for both stages.
- **Scripts and languages:** regulation text is Uzbek-Cyrillic on lex.uz; UI needs Uzbek Latin + Cyrillic + Russian; keep original legal terms (беғараз/безвозмездный, фахрий донор, карантин) visible in staff screens.

---

## 5. Sources

1. https://lex.uz/uz/docs/2320451 — Uzbek MoH Regulation on the procedure for donating blood and components (Order 423 of 16.12.2013, reg. 2556 of 15.01.2014): thresholds, intervals, volumes, contraindications, procedure (Uzbek text; Russian page 2320453 shows metadata only).
2. https://lex.uz/uz/docs/2975827 — 2016 amendment (2556-1): whole-blood volume ≤500 mL set by therapist; 5/4 donations per year, 2/3-month intervals.
3. https://lex.uz/uz/docs/6311228 and https://lex.uz/ru/docs/6311230 — 2022 amendment (2556-2): identity documents, records, six-monthly hepatitis clearance, National Donor Centre reporting, stay-abroad 6 months, COVID vaccine 1 month, COVID illness 2 months.
4. https://lex.uz/uz/docs/46727 — Law of Uzbekistan No. 402-II "On donation of blood and its components" (30.08.2002): definitions, age 18, rights, two paid days, honorary donor.
5. https://lex.uz/ru/docs/2434764 — Cabinet Resolution No. 202 (23.07.2014) on the Honorary Donor badge: 40 blood / 60 components, benefits.
6. https://lex.uz/ru/docs/2504025 — Cabinet Resolution No. 324 (27.11.2014) implementing the law: free/paid basis, 18+, release from work, blood-service coordination.
7. https://lex.uz/ru/docs/6148392 — Presidential Resolution ПП-348 (09.08.2022): free donor movement, 15× BRV award, meal 3% of min wage, free blood for ≥3/yr donors and relatives, unified database and app, ELISA+PCR, 2025 targets.
8. https://lex.uz/ru/docs/8011653 — Presidential Resolution ПП-19 (20.01.2026): blood service 2026–2030 targets, e-tracking, mandatory two-stage screening from 01.10.2026.
9. https://lex.uz/ru/docs/7411401 — Law ЗРУ-1041 (28.02.2025): honorary donor payment 15× BRV, rights.
10. https://lex.uz/ru/docs/4731279 — ПП-4592 (10.02.2020): haematology/transfusiology development, voluntary donor programmes.
11. https://legalacts.ru/doc/prikaz-minzdrava-rossii-ot-28102020-n-1166n-ob-utverzhdenii/ — Russian MoH Order 1166n: questionnaire (16 Q), thresholds, deferral table, interval matrix, annual limits, procedure.
12. https://sudact.ru/law/prikaz-minzdrava-rossii-ot-28102020-n-1166n/ — second rendering of Order 1166n (permanent list, double-RBC rules, 16 L plasma, 750 mL).
13. https://legalacts.ru/doc/postanovlenie-pravitelstva-rf-ot-22062019-n-797-ob-utverzhdenii/ — Russian Government Decree 797: tests per donation, NAT, 120-day plasma quarantine, shelf lives, ABO/Rh/K compatibility and emergency rules, withdrawal on positive markers.
14. https://legalacts.ru/doc/federalnyi-zakon-ot-20072012-n-125-fz-o/ — Russian Federal Law 125-FZ: donor definition, passport, free meal, Honorary Donor thresholds and payment.
15. https://ru.wikipedia.org/wiki/Донорство_крови — superseded Russian rules (tattoo 1 year, tooth extraction 10 days, menstruation 5 days, abortion 6 months) for rule-version history.
16. https://www.blood.co.uk/who-can-give-blood/ — NHSBT eligibility: ages 17–65/72, 50–158 kg, 12/16-week intervals, permanent and 3-month sexual-risk rules.
17. https://www.jpac.org.uk/guidelines/wb/index/ — JPAC Donor Selection Guidelines entries used: age, frequency-of-donation, haemoglobin-estimation, weight, blood-pressure-high/low, body-piercing, acupuncture, dental-treatment, surgery, endoscopy, transfusion, pregnancy, breastfeeding, periods, immunisation-live, coronavirus-infection, malaria, antibiotic-therapy, infection-acute, sexually-transmitted-disease, rabies.
18. https://www.jpac.org.uk/guidelines/red-book/chapters/3/ (3-5, 3-6, 3-7, 3-14, 3-15) — Red Book donor care: age, 3/4 donations per year, 26 apheresis per year, 450 mL ±10%, ≤15% EBV, ECV ≤16%, protein ≥60 g/L, FBC annually.
19. https://www.jpac.org.uk/guidelines/red-book/chapters/5/5-10/ and /5-9/ — donor adverse events (SSCRBD categories A–F, grades 1–5, MHRA reporting), report illness within 14 days.
20. https://www.jpac.org.uk/guidelines/red-book/chapters/7/ (7-3-2, 7-4-1, 7-5-1, 7-6-1) — UK component specifications and shelf lives.
21. https://www.blood.co.uk/the-donation-process/further-information/tests-we-carry-out/ — NHSBT tests on every donation and notification.
22. https://www.blood.co.uk/the-donation-process/after-your-donation/ and /preparing-to-give-blood/ — NHSBT post-donation and preparation advice.
23. https://www.blood.co.uk/plasma/who-can-donate-plasma/ and http://platelets.blood.co.uk/become-a-platelet-donor/ — UK plasma and platelet donor eligibility.
24. https://www.blood.co.uk/why-give-blood/blood-types/ — UK blood group distribution, universal red cell and platelet statements.
25. https://www.welsh-blood.org.uk/giving-blood/ — Welsh Blood Service: 17–66 first-time, 12/16 weeks, 4/3 per year.
26. https://www.law.cornell.edu/cfr/text/21/630.10 — US FDA donor eligibility (weight, temperature, BP, pulse, Hb/Hct).
27. https://www.law.cornell.edu/cfr/text/21/610.53 — US FDA dating periods (component shelf lives).
28. https://www.redcrossblood.org/donate-blood/how-to-donate/eligibility-requirements/eligibility-criteria-alphabetical.html (read via r.jina.ai proxy) — US Red Cross A–Z deferral criteria.
29. https://www.redcrossblood.org/donate-blood/how-to-donate/types-of-blood-donations.html and .../types-of-blood-donations/blood-components.html and .../before-during-after.html (via proxy) — donation types, frequencies, durations, component storage, post-donation advice.
30. https://stanfordbloodcenter.org/donate-blood/donation-faq/ — US teen-donor intervals, 475 mL.
31. https://www.legislation.gov.uk/eudr/2004/33/annex/III and /annex/II — EU Directive 2004/33/EC eligibility criteria and donor information/consent requirements.
32. https://donor.ua/pages/4, /pages/5, /pages/1014, /pages/2129, /pages/2247, /pages/2436, /pages/2676, /pages/2258 — DonorUA (Ukraine): contraindications, intervals, donation types, recovery, medical examination, honorary donor, questionnaire.
33. https://blood.by/kak-stat-donorom/ and https://blood.by/donorskij-svetofor/ — Belarus donor rules and the donor traffic light.
34. https://www.who.int/news-room/fact-sheets/detail/blood-safety-and-availability — WHO fact sheet: VNRBD position, country statistics, mandatory four tests.
35. https://www.who.int/publications/i/item/9789241548519 — WHO Blood Donor Selection guidelines (2012) landing page; PDF (IRIS, NCBI Bookshelf) blocked in this session — numeric WHO recommendations not transcribed.
36. http://www.lifeblood.com.au/donors/blood-plasma-platelets/learn/blood/blood-types — Australian Lifeblood red cell and plasma compatibility matrix.
37. https://en.wikipedia.org/wiki/Blood_donation — adverse-reaction rate, recovery physiology, US plasma rules, paid plasma, test turnaround.
