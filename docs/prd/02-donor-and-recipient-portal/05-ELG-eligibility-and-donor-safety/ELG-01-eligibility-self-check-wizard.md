# ELG-01 — Eligibility self-check wizard

| Field | Value |
|---|---|
| Feature ID | ELG-01 |
| Portal | Donor and Recipient Portal |
| Area | Eligibility and Donor Safety (ELG) |
| Priority | MVP |
| Status | Draft |
| Depends on | RUL-03, RUL-04, PUB-02 |
| Related | Build on it: ELG-03 (V1), BOT-03 (V1). Rules and content it reads: RUL-01, RUL-02, RUL-05, SHD-03, CFG-02, CFG-03, CFG-06, CFG-07, ONB-05, CNT-01, PRA-01. Profile and history it reads: DPR-01, RSP-06, SHD-05, DEF-01, ACC-03. Features it opens: ACC-01, ACC-02, DPR-01, APT-01, APT-02, APT-07, GAM-01, BOT-04. Readers of its self-deferral: DPR-02, RUL-02, LCY-02, RSP-01, RSP-03, RSP-05, NTF-05, SHD-08, OUT-01, OUT-02, DNR-01, DNR-02, DNR-09, USR-06. Entry points: PUB-01, PUB-03, REQ-04, REQ-05, CNT-02, BOT-01. Platform: PRV-01, PRV-02, PRV-03, NTF-01, NTF-02, NTF-03, CFG-05, SAF-03, ACC-05, ACC-06, USR-02, LOC-01, LOC-02, LOC-03. V1: APT-05, DPR-09, SAF-04, DRV-07, GRW-01, NTF-04, PUB-06, PRV-04, USR-09, LOC-04, SCH-07. V2: LCY-05, NTF-07, BOT-06 |

## 1. Summary

The eligibility self-check [00 §2.5 Eligibility self-check] is a short, deep-linkable questionnaire on the web and in the Telegram mini app. Before anyone travels to a centre, it tells a guest or a donor whether they can probably donate, should wait until a date, or should talk to the centre physician first, and it names the rule behind each answer. It serves first-time donors [00 P1] who fear that a cold, a tattoo or their weight rules them out, relatives invited to donate for a patient [00 P3] who must decide tonight, regular donors after an illness [00 P2] and examining physicians [00 P7] who want fewer wasted visits. A signed-in donor may save the result as a self-deferral [00 §2.5 Self-deferral]: requests to donate pause until a date and centres see a neutral note at check-in, but nothing is blocked and nothing is decided. The check is advisory (level L4 [01 §1.5]), keeps no answers and never replaces screening, where the centre physician decides. Comparable services: NHS Give Blood's eligibility checker, the German Red Cross (DRK) Spende-Check, the Scottish National Blood Transfusion Service's online check and DonorUA's two-minute test.

## 2. Goals and non-goals

- **Goals:**
  - G1: 70% of started checks reach a result, with a median time of 3 minutes or less (section 12).
  - G2: 25% of checks with an `eligible` headline lead, within the same check, to planning (APT-07, APT-02), a venue page (APT-01) or registration (ACC-01).
  - G3: In each launched region, deferrals at screening for codes the self-check covers fall quarter on quarter after launch (RPT-01 counts by code).
  - G4: No answer set that maps to a deferral code returns `eligible`. The RBTC's sample answers are run against every question-set and catalogue version before it takes effect ("Try with sample answers" in CFG-02).
  - G5: No answer or result is stored, logged or messaged (BR-21), and evaluation errors stay below 0.5% of completed checks.
- **Non-goals:** the official questionnaire and screening (RUL-05, DNR-02) and the home questionnaire (APT-05, V1); travel, medicine and vaccine lookups (ELG-03, V1); chat dialogues (BOT-03, V1); centre deferrals and their notices (DEF-01, LCY-02); next-eligible dates and the home layout (RUL-02, DPR-02); articles (PUB-02, CNT-01); editing questions, mappings, codes and lists (CFG-02); availability and non-medical breaks (RSP-06); accounts for under-18s (LCY-05, V2); free-form medical advice, which stays with the centre physician (DNR-02).

## 3. Users and roles

Personas: [00 P1] (primary), [00 P2], [00 P3] as an invitee, [00 P6] and [00 P7] at the desk, [00 P9] for configuration and [00 P10] for support.

| Role | Rights in ELG-01 |
|---|---|
| `guest` | Runs the check; nothing is kept; cannot save [00 §4.6 M02] |
| `donor` | Runs the check with their profile values and history, or for someone else as a guest (BR-25); saves, replaces and removes their own self-deferral (BR-13 to BR-16) |
| `requester`; invitee (REQ-05, not a role) | As `guest` or `donor`; a start from a request or invitation keeps its context for planning (BR-23) |
| `family_proxy` (V1) | Runs the check for a dependant and saves on the dependant's profile through the `donor` column ([00 §4.6] note M10; BR-25) |
| `centre_registrar` | Sees "Paused by the donor until DATE (self-check)" at check-in and in DNR-09, never a code ([00 §4.6] note M21; BR-19) |
| `centre_nurse` (proposed), `centre_physician` | As the registrar, plus kept class A source codes at the site where the donor checks in (BR-19); only the physician's recorded acceptance ends the self-deferral [00 §4.7 SG-1] |
| `centre_admin` | No access to checks; the centre's tightened values (ONB-05) apply to checks started from its pages (BR-3) |
| `centre_coordinator` | No access; outreach and call lists respect the pause (BR-15; OUT-01, OUT-02) |
| `platform_admin` | Publishes question sets, mappings and lists in CFG-02 after RBTC sign-off; sets the parameters and the CFG-06 flag (BR-24) |
| `compliance_officer` (proposed) | Owns the notice and acknowledgement texts in PRA-01 (OQ-7) and instructs the consent switch after `OD-09` (BR-29) |
| `support_agent` | Sees only "Paused by the donor until DATE" in the support console (PRV-02); never saves, removes or reads a reason and points the donor to S12 [00 §4.7 SG-9] |
| `platform_analyst` (proposed, V1) | Section 12 aggregates only [00 §4.7 SG-11] |

## 4. User stories

1. As a first-time donor [00 P1], I want to know whether my cold, my tattoo or my weight rules me out, so that I am not turned away in front of my friends.
2. As a relative invited to donate tonight [00 P3], I want an answer without registering, so that I go now or ask someone else to go.
3. As a regular donor recovering from flu [00 P2], I want requests paused until I can donate, so that I am not asked while unwell.
4. As a 17-year-old, I want the date from which I can donate, so that I do not travel for a refusal.
5. As someone with a long-term illness, I want to be told to talk to the physician rather than get a false "yes", so that I neither waste a trip nor risk my health.
6. As a donor checking for my mother, I want her answers kept apart from my profile, so that her result is right and my record is untouched.
7. As a donor told by a centre to wait, I want that decision shown first, so that the self-check never contradicts it.
8. As a centre physician [00 P7], I want self-deferrals shown as information, never as decisions, so that I decide on the day.
9. As a registrar [00 P6], I want to see that a donor paused themselves, without any reason, so that I can ask them to tell the physician.
10. As someone sharing a phone, I want my answers gone when I close the check, so that nobody else sees them.
11. As a donor whose pause has ended, I want one neutral reminder to check again, so that I come back when I can.

## 5. How it works

### 5.1 Entry points

- **Public pages:** "Check if you can donate" on the PUB-01 home (CNT-02's `self_check` widget), PUB-02 articles and the deferral A–Z, PUB-03 centre pages and APT-01 venue pages, REQ-04 request pages (REQ-04 BR-10) and REQ-05 invitation pages. A start from a centre, venue, request or invitation carries that context (BR-3, BR-23).
- **Donor surfaces:** the DPR-02 home in every state except `donor_status.age_limit_reached` and `donor_status.permanently_deferred`; "Check again" on S12; the APT-07 and APT-02 planning screens.
- **Telegram:** a "Can I donate?" button in BOT-01's guest and linked menus and a self-check start code, both opening S1 in the mini app (BOT-04; proposed to BOT-01, OQ-5).
- **Messages and print:** the re-check prompt (BR-17) lands on S1 after sign-in; poster and leaflet QR codes open S1 and carry no personal data.
- **From V1:** BOT-03 in chat (BR-22); DRV-07's follow-up journey after a typing event (DRV-07 BR-20); GRW-01 invitation pages; SAF-04's late-cancellation step "I am unwell or pregnant" (A6).

### 5.2 Main flow

1. **S1 Start.** The system shows the purpose, "The centre physician decides on the day", "Your answers are not saved", the PRA-01 notice (OQ-7) and the expected time. A signed-in donor chooses "For me" or "For someone else" (BR-25). For "For me" the system first applies BR-18 (centre status) and shows any active self-deferral apart (BR-14). "Start" fixes the question-set, catalogue and rule-profile versions for the check (BR-2) and records nothing. During the CFG-03 Ramadan observance period the fasting question comes next (BR-8).
2. **S2 About you.** Date of birth and sex. A donor checking for themselves sees the DPR-01 values read-only, with "Not right? Edit your profile". The system computes the age on the check date; an age below the minimum or above the upper limit ends the check with S10's age result (BR-12).
3. **S3 Weight and height.** For a donor, pre-filled from the latest centre measurement with its date (DPR-01 BR-23) and editable for this check only; "I don't know" is allowed (BR-5).
4. **S4 Donation type.** The offered types (BR-7). A guest picks one; a donor sees their willing types (RSP-06) pre-ticked and may change the selection for this check only.
5. **S5 Last donation.** A guest answers "Never", a date with its type, or "I don't remember". A donor sees the last recorded donation and may add "I donated more recently" for this check only (BR-7).
6. **S6.1 to S6.10 Health topics**, one topic per screen in the order of section 7, skipping topics that sex or the considered types filter out. "Yes" asks the date with its precision and, where the code allows, "Still ongoing" or a sub-choice (BR-5, BR-6).
7. **S7 Private questions:** optional (BR-11).
8. **S8 On the day:** fasting, a light meal, heavy or harmful work after donating (BR-8).
9. **S9 Check your answers.** Every answer with "Change"; a changed answer re-asks the questions that depend on it and drops the others (E-28).
10. **S10 Result.** "See my result" sends the answers for one evaluation (BR-3). The result shows the headline, per-type lines, cause lines, conditions, advice, actions and "Checked on" (BR-4 to BR-12, BR-23); on failure, BR-20 applies.
11. **S11 Pause requests** (optional, offered under BR-13). The donor reviews the end date, the covered types and their plans, ticks the acknowledgement and saves. The system re-evaluates on the current date (BR-26) and creates `deferral.self_declared` [02 §8.3].
12. **S12 Pause card** shows on the DPR-02 home while the self-deferral is active. "Close" on any screen discards the check (BR-21).

### 5.3 Alternative flows

- **A1 Guest saves.** On S10 a guest taps "Sign in to pause requests". ACC-01 or ACC-02 runs and, for a new donor, DPR-01's setup (ACC-01; DPR-01 BR-5). Within `self_check.idle_discard_minutes` the person returns to S10 with the answers kept; the profile values replace S2 to S5, the result is recomputed and any change is shown before S11 (BR-21, E-3).
- **A2 Centre status leads.** A donor with a told centre deferral or the age limit sees that status first, and the check stops or continues as BR-18 sets out.
- **A3 Replacing a pause.** A donor with an active self-deferral finishes a new check; S11 shows both end dates, and the confirmed save withdraws the old record (BR-14).
- **A4 From a request, invitation or venue.** The context travels to the plan actions (APT-01 BR-25), the centre's tightened values apply (BR-3), and nothing about the patient is shown.
- **A5 For someone else.** A signed-in donor runs the check as a guest, with no pre-fill and no save (BR-25). From V1 a `family_proxy` may choose a dependant.
- **A6 From a late cancellation (V1).** SAF-04's "I am unwell or pregnant" opens S1. After S11 the person returns to the cancellation step, where SAF-04 BR-8 reads the saved pause.
- **A7 Age stop.** S2 gives an age below `eligibility.age.min_years` or above `eligibility.age.physician_approval_max_years`, and S10 shows only the age result (BR-12).
- **A8 Failure.** The question set, rule profile, profile or evaluation is unavailable: no result, the answers stay for "Try again" (BR-20).
- **A9 Re-check prompt.** The deep link opens S1, signed in, headed "Your pause has ended. Check again to see whether you can donate."
- **A10 Chat (V1).** BOT-03 runs the topics BR-22 allows and hands the rest to the mini app.

### 5.4 States and transitions

The check itself has no lifecycle. A saved self-deferral is a `deferral` record in `deferral.self_declared` [02 §8.3], whose self-declared part ELG-01 owns, and it feeds `donor_status` [02 §8.1]. ELG-01 adds no state and no transition ([00 §5.5] RF-3). End reasons are CFG-07 `record_change` keys; the keys for `withdrawn` await OQ-4.

| State or transition | Meaning | Allowed transitions | Who or what triggers | ELG-01 side effects |
|---|---|---|---|---|
| `deferral.self_declared` | Saved from S11: code TS-16 [01 §5.3], end date, basis and covered types (BR-13) | → `ended`; → `withdrawn` | `donor` (BR-13), including from V1 a donor acting as `family_proxy` on a dependant's profile ([02 §1.3]) | Donor status and soft dates recomputed [02 §8.2]; S12 shown; asks to donate paused (BR-15) |
| `deferral: self_declared → ended`, reason `end_rule_met` | 00:00 Asia/Tashkent of the end date | Terminal | `system` | Basis "produced": LCY-02 BR-13 decides the eligible-again notice; basis "default": the re-check prompt (BR-17) |
| `deferral: self_declared → ended`, reason `cleared_at_visit` | The physician accepted the donor at any centre: `attendance: in_screening → accepted` [02 §7.1] | Terminal | `centre_physician` | None; S12 disappears |
| `deferral: self_declared → ended`, reason `superseded` | A centre deferral (`deferral.active`) covering every type the self-deferral covers was recorded (DEF-01) | Terminal | `system` | None from ELG-01; DEF-01 notifies by class; BR-27 if that deferral is untold |
| `deferral: self_declared → withdrawn` | The donor removed it (BR-16) or replaced it with a new save (BR-14) | Terminal | `donor` | Silent; status recomputed |
| `donor_status.self_deferred` | Derived while a self-deferral blocks every willing type and no stricter state applies [02 §8.1] | As [02 §8.1.1] | `system` | BR-15 suppression |

A merge of duplicate accounts ends the earlier-ending of two self-declared records through the merge cascade (E-8; OQ-9).

### 5.5 Screens and key UI elements

- **S1 Start:** heading "Can you donate? Check in about 3 minutes"; the three lines of step 1 and a link to the PRA-01 notice; for signed-in donors "For me" and "For someone else" (and dependants from V1); "Start". Variants: BR-18's centre status, which replaces "Start" when it ends the check; an active pause (S12 content) above "Start"; the switched-off state (BR-24). Loading shows a skeleton; an error reads "The self-check is not available right now" with a link to PUB-02's "Who can donate".
- **S2 to S9:** one question, or one short topic, per screen; "Yes", "No" and "Not sure" on every health question; dates as "Exact date", "Month and year" or "I don't remember"; "Still ongoing" where the code has an ongoing start event; "Why we ask" (CFG-02 text) under each question; "Back" keeps answers; a progress bar by section; "Close" on every screen with "Close and delete your answers?". From V1, S6.3, S6.6 and S6.7 add "Look it up" (ELG-03 BR-25). Validation errors are plain ("Enter a date that has passed"; "Enter your weight in kilograms").
- **S10 Result**, in this order: told centre deferrals (BR-18); the headline (BR-4; wording in section 11); one line per considered type; one line per cause in its class wording with "Why?" (BR-9); conditions (BR-3, BR-5, BR-7, BR-11, BR-12); the active pause apart with "Remove pause" (BR-14); advice from S8 (BR-8); "The centre physician decides on the day after measuring your haemoglobin, blood pressure, pulse, temperature and weight" (BR-10); actions (BR-23), including "Pause requests" (BR-13) or, for guests, "Sign in to pause requests"; "Checked on DD.MM.YYYY HH:MM". There is no share, print, download, copy or QR control, and the result never appears in the page address. Other states: BR-20, BR-26 and BR-28.
- **S11 Pause requests:** "Until DD.MM.YYYY" with where the date comes from ("from your answers" or "for DAYS days; check again then"); "Pause longer" (date picker up to the maximum); covered types ("All donation types" or a list); plans dated inside the pause, each with "Change" and "Cancel"; "This replaces your current pause until DATE" when one exists; the tick "Show my reason to the centre physician" only where BR-13 allows it; the PRA-01 acknowledgement with its tick; "Save", disabled until ticked. Errors: "This is no longer possible" with the current pause ([02 R-4]); "We could not save. Nothing was changed. Try again".
- **S12 Pause card** (on the DPR-02 home and in the mini app): "Requests paused by you until DD.MM.YYYY", the types when not all, "The centre physician decides on the day", "Check again", "Remove pause" (confirmation "Remove your pause? Requests to donate may reach you again."), and "Show my reason" behind step-up confirmation [00 §2.13 Step-up confirmation] when source codes are kept.
- **Accessibility at MVP:** every control has a text label that screen readers announce, every step works by keyboard and no text sits inside images; full WCAG 2.1 AA arrives with PUB-06 (V1).

Channel matrix at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete | Handoff → mini app (menu button and start code, OQ-5); Complete from V1 (BOT-03) | Complete | None: no keyword or USSD item, even from V2 (BOT-06 covers status and dates only) | Handoff → web (poster and leaflet QR codes) |
| Identification | Not needed; sign-in only to pre-fill or save (ACC-01, ACC-02) | Linked chat (BOT-01) opens the mini app signed in | Launch data (BOT-04); an unlinked person acts as a guest | None | None |
| Answer the questions | Complete | Handoff → mini app; Partial from V1: S2 to S5, S8 and class A topics (BR-22) | Complete | None | None: the official questionnaire covers the same ground at screening (DNR-02) |
| See the result | Complete | Handoff → mini app; Partial from V1: outcome and date of class A causes and waiting periods (BR-22) | Complete | None | None: results never reach staff (BR-10) |
| Save, replace or remove a pause | Complete | Handoff → mini app | Complete | None | None: staff never save or remove it [00 §4.7 SG-9]; the physician's acceptance ends it (BR-19) |
| See the pause card (S12) | Complete | Handoff → mini app | Complete | None | None: staff see only the neutral note (BR-19) |
| Re-check prompt | Partial: the deep link lands on S1 after sign-in; inbox from V1 (NTF-04) | Notify: neutral line with "Open" | Partial: as web | Notify: neutral line with a link, while `sms.budgeted_fallback.recall` is on | None |
| Recovery: failure, expired launch, stale save | Complete ("Try again" with answers kept, BR-20) | Complete ("Open again" relaunches the mini app; answers are not kept, E-2) | Complete | None | Assisted: screening decides on the day |

## 6. Business rules

**Access, form and evaluation**

- **BR-1 Access.** Anyone may run the check signed out, at any identity level and without a phone number ([00 §4.6 M02]; [02 §8.4]). Saving needs a signed-in account in `account.active` with a complete donor profile (DPR-01); identity level 0 is enough (ACC-03). Accounts in `account.suspended`, `account.banned` or `account.pending_deletion` run the check only as guests (BR-30). People under 18 run it as guests and stop at S2 (BR-12).
- **BR-2 Question set.** The check shows only the RUL-05 questions that the active CFG-02 questionnaire version publishes for the self-check surface, with their plain-language texts, "Why we ask", look-back windows, filters and mappings (CFG-02 BR-17 to BR-22). The versions in force when "Start" is tapped stay for the whole check (CFG-02 BR-7), except across midnight (BR-26). Version 1 is the seed of section 7, signed off by the RBTC (CNF-40, CNF-41). The look-back window of a pre-check item is the duration of the code it maps to, or the longest duration where it maps to several, rendered from the parameters, so a parameter change moves the window with it ([00 §5.5] RF-2). No free text is asked or accepted.
- **BR-3 Evaluation.** Each "See my result" runs one evaluation. RUL-01 evaluates at level L4 with the RUL-03 codes ([01 §5.1] R-DEF-05; [01 §7.1] R-QST-05), the RUL-04 thresholds and RUL-02 dates, under the rule profile in force on the check date (BR-6). A check started from a centre's page, venue, request or invitation applies that centre's tightened values ([01 §1.5] R-OVR-01; ONB-05); otherwise the result adds "Some centres apply stricter rules". The check never loosens a value and never applies an exception that needs a physician: shortening ([01 §5.1] R-DEF-03), TD-09's fractionation exception (CNF-34) or a written conclusion. Texts render values from parameters, never from numbers written into copy ([00 §5.5] RF-2).
- **BR-4 Outcome.** For each considered type the outcome is the first that applies: `age_limit`, `see_physician`, `not_before_date`, `eligible`.
  - `not_before_date` carries a date: the later of the latest end among the type's cause lines ([01 §5.1] R-DEF-01) and the type's waiting-period date (BR-7). When the latest-ending cause ends on an event (pregnancy, TD-06a; plasma clearances, TS-06), it carries that end condition instead of a date.
  - `see_physician` still lists the dated lines.
  - There is one line per code: when two answers produce the same code, the line keeps the latest end. An end on or before the check date has no effect and shows as "No effect any more".
  - Headline: if every type is `age_limit`, the age result; else if any type is `eligible`, "You can probably donate", naming the types when not all are eligible; else if any type has a date, "Not yet: you can donate from DATE" with the earliest date and its type; else if any type has an end condition, "Not yet" with that condition; else "Talk to the centre physician first".
  - A type whose date falls on or after the day the person passes `eligibility.age.physician_approval_max_years` becomes `age_limit`, worded "By then you will have passed the upper age for donation" (BR-12).
- **BR-5 Mapping.**
  - (a) A dated event ends at its start plus the code's duration ([01 §1.4] R-DATE-02 to R-DATE-05).
  - (b) "Still ongoing" computes as if the condition ended on the check date, labelled "at the earliest", and never before a linked end (TD-06b never before the TD-06a end).
  - (c) "Pregnant now" gives the end condition "DURATION after the birth", rendered from `deferral.after_delivery_months`, never a date.
  - (d) `see_physician` follows TS-13, every PD or PL mapping, TD-22 (CNF-32), TS-20's physician review for PD-04 (CNF-31), a fever or illness of unknown cause, and weight or height at or below `eligibility.weight.min_kg` or `eligibility.height.min_cm` [01 §4.2] (TS-03; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Arts. 24, 44; CNF-06). In the self-check TS-03 applies to every type, a stricter advisory reading of Art. 24 than the code's whole-blood scope (OQ-11). An unknown weight or height adds the condition "The centre weighs and measures you".
  - (e) Answer semantics: "Not sure" whether something happened or applies gives `see_physician` (TS-13). "I don't know which" for the kind of an event that did happen (vaccine, painkiller, hepatitis of a contact, sexually transmitted infection) takes the most restrictive candidate code, marked "assumed". "I don't remember" for a date follows BR-6.
  - (f) An event dated before the item's look-back window counts for nothing.
  - (g) Plasma clearances that are not valid, or "Not sure" (PQ-15), give TS-06 on plasma only, with the end condition "when your certificates are valid" ([01 §4.3] R-CLR-01).
  - (h) A mapping with a raised class floor (CFG-02 BR-19) uses the raised class for wording (BR-9).
- **BR-6 Dates.** The check asks for dates, never times. "Month and year" means the last day of that month, or the check date when that month has not yet ended. "I don't remember" means the check date ([01 §1.4] R-DATE-07), except for the last donation (BR-7). Codes counted in hours (TD-04b, TD-07) run from the end of the stated day (R-DATE-05). Dates after the check date are refused; "Still ongoing" covers current conditions. The check date is the Asia/Tashkent date when the evaluation runs ([00 §5.6] WR-7), never the device date.
- **BR-7 Types and waiting period.**
  - Offered types are those with SHD-03's "donor-bookable" or "walk-in intent" flag that pass the SHD-03 BR-6 offer check at a site of the start's centre or, without centre context, at any connected site. A type whose L1 restriction [01 §4] the declared sex or age fails is hidden (SHD-03 BR-9): double red cells need `eligibility.red_cells_double.male_only` [01 §4.2] and `eligibility.red_cells_double.min_age_years` [01 §4.1], and once the weight is known `eligibility.red_cells_double.min_weight_kg` [01 §4.2] (CNF-23); with an unknown weight the type stays with that condition. Whole blood is always offered; when the start's centre offers no donor-facing type, the check runs without that centre's context and says so on S4.
  - Considered types: a guest's chosen type ("Not sure" means whole blood); a donor's willing types ([02 §8.2] rule 4) or, when none are recorded, whole blood. A donor may change the selection for this check only. A willing type not offered at the start's centre is named on S4 as "Not offered here".
  - Type-limited codes (TS-06, TS-07) touch only their types ([01 §5.1] R-DEF-02).
  - The waiting-period date of each type comes from RUL-02's interval, cap and plasma-break inputs only: verified donations, self-reported donations as soft inputs ([01 §3.1] R-INT-07) and, for a donor, a more recent donation added on S5 for this check. Deferral records never enter it, neither centre deferrals nor the donor's own self-deferral: told centre deferrals act through BR-18, untold ones and the self-deferral not at all.
  - A guest's waiting period comes from S5. An unknown previous type takes the latest-ending interval to the considered type. "I don't remember" gives no waiting-period line and the condition "The centre checks when you last donated". Every guest result adds "The centre checks the yearly limit".
  - While sex is not verified, and always for guests, the stricter values apply ([01 §3.1] R-INT-08). Lines read "Waiting period: from DATE", with "Based on what you told us" when only soft inputs hold the date, and never use a deferral word [00 §2.17].
- **BR-8 On the day.** PQ-12 to PQ-14 [01 §7.4] ask about the day the person plans to donate and add advice only: never donate while fasting, but come after the fast is broken, having eaten and drunk; eat a light meal; no heavy or harmful work, professional driving or work at height for at least `eligibility.heavy_work.min_rest_hours` after donating (Regulation 2556 Art. 49; [01 §4.4] R-SCR-08). During the CFG-03 Ramadan observance period the fasting question comes right after S1, and its advice links APT-01's evening filter (`venue_finder.evening_from_time`) and SCH-01's Ramadan evening sessions (SCH-01 BR-22). Fasting copy needs RBTC and religious-adviser approval (CNF-41) and never rules on whether donating breaks a fast ([03 §13]; [03 U15]).

**Result wording**

- **BR-9 Wording by class** [01 §5.4] (CNF-33).
  - Class A lines show the code's personal reason text (CFG-02 BR-15) with its start and end: "Tattoo, piercing or acupuncture on 31.08.2026: you can donate from 01.03.2027".
  - Class B lines read "Because of one of your health answers:" followed by "you can donate from DATE", the end condition, or "talk to the centre physician first".
  - Class C lines read "One of your answers needs a private talk with the centre physician", followed by "You can donate from DATE" when the line is dated.
  - These are fixed self-check strings (LOC-03, RBTC-approved), not the deferral-notice wordings of [00 §5.1], because nothing has been deferred. "Why?" on a line opens the code's primary article (CNT-01 BR-23) or its entry in the PUB-02 deferral table, carrying nothing that ties the visit to the check (BR-21). Class B and C details appear only after that tap.
- **BR-10 The physician decides.** Every result says that the centre physician decides on the day (Regulation 2556 Art. 21; [01 §4.4] R-SCR-03; [02 R-11]) after measuring haemoglobin, blood pressure, pulse, temperature and weight (RUL-04). `eligible` reads "You can probably donate", never "You can donate". Results never reach staff, the support console or a requester.
- **BR-11 Private block.** The class C questions (S7) are optional, behind "These questions are asked at the centre in private. Answer them here to know in advance; nothing is kept." with "Answer" and "Skip". If they are skipped, the result adds "Some questions are asked only at the centre". They appear on the web and in the mini app only (BR-22; OQ-6).
- **BR-12 Age.** Age is counted on the check date in Asia/Tashkent, and a 29 February birthday falls on 1 March ([01 §1.4] R-DATE-04).
  - Below `eligibility.age.min_years` [01 §4.1] (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9): the check stops with "You can donate from DATE", the 18th birthday, and offers no save.
  - Above `eligibility.age.physician_approval_max_years`: the check stops with `age_limit`: a thank-you and "Other ways to help" (PUB-01), never in medical words.
  - Above `eligibility.age.routine_max_years`: the condition "A centre physician must approve donation at your age" (CNF-18), shown to a donor only while the flag `age_approval_needed` [02 §8.1] is set and always to a guest, together with "Donation is possible until DATE", the day before the upper limit applies.
  - First-time (the donor flag `first_time` [02 §8.1]; a guest with no donation within `eligibility.lapsed_after_months`) and above `eligibility.age.first_time_max_years`: also "Your first donation can only be at a centre, not at a mobile session" while `eligibility.age.first_time_over_max_fixed_site_only` holds (CNF-19).
  - A date of birth more than 100 years before the check date asks "Is this date right?" once.

**Self-deferral**

- **BR-13 Save.**
  - **When.** Offered on S10 to a signed-in donor (BR-1) checking for themselves, or from V1 to a proxy for a dependant (BR-25), when at least one considered type is `not_before_date` or `see_physician` because of a code mapped from an S6 or S7 answer. It is not offered when the only causes are waiting periods, age, TS-03 or TS-06, which a date does not settle, nor while a told centre deferral covers every considered type (BR-18); a told deferral covering only some types does not change the save.
  - **Acknowledgement.** "Pause requests to donate until DATE. Centres where I check in will see that I paused, and the physician decides on the day." The text comes from PRA-01 (OQ-7) and is accepted with a tick; PRV-01 records key, version, channel and time (PRA-01 BR-22).
  - **Record.** `deferral.self_declared` [02 §8.3] with code TS-16 [01 §5.3]; start on the check date (SAF-04 BR-8 relies on this); the end below; covered types: the union of the types of every triggering code ([01 §5.1] R-DEF-02), so all types when any trigger names none; the question-set, catalogue and rule-profile versions; channel; the acknowledgement reference; save time; origin "self-check".
  - **End.** The latest end among the triggering lines. With an ongoing, undated, end-condition or `see_physician` trigger, at least the check date plus `deferral.self_declared_default_days` [02 §16.6] ([01 §1.4] R-DATE-02). Never later than the check date plus `deferral.self_declared_max_days` (proposed); a longer computed end is capped and S11 says "We can pause requests for up to DAYS days. Check again then." "Pause longer" lets the donor choose a later date up to the same maximum. Later parameter or rule changes never move a saved end (CFG-02 BR-7).
  - **Basis.** "Produced" when every trigger had a computed date, none was ongoing, the end was not capped and "Pause longer" was not used; otherwise "default".
  - **Source codes.** The class A trigger codes are kept only when every trigger is class A, the donor holds an active health-data consent [00 §2.12 Health-data consent] and ticks "Show my reason to the centre physician"; otherwise the record keeps only TS-16 (OQ-2).
- **BR-14 One at a time.** A donor holds at most one `deferral.self_declared`. A new check ignores it in the evaluation (BR-7) and shows it apart on S1 and S10 ("You paused requests until DATE"). S11 then reads "This replaces your current pause until DATE", and the confirmed save withdraws the old record and creates the new one in one step, so the new end may be earlier or later. ELG-01 replaces because it asks every topic again; ELG-03's narrower saves merge instead (ELG-03 BR-18).
- **BR-15 Effects.** A self-deferral stays at level L4 ([01 §1.5] R-OVR-03):
  - It never blocks booking, intents, pledges or check-in ([02 §8.3.2] invariant 9). Plans dated before its end are flagged "verify at desk" (APT-02, APT-07, RSP-03), and its end acts as the soft date of each covered type [02 §8.2].
  - While `donor_status.self_deferred` holds, no budgeted message that asks the donor to donate, pledge or book is delivered: request alerts, shortage appeals, recall and promotional messages (GAM-07's included), and the asks that the contact budget exempts [00 §2.11 Contact budget]: saved or subscribed requests, family invitations to pledge, the own-group shortage opt-in and, from V1, rare-donor call-ups (DEF-08). Such messages are dropped, never queued, and the check runs at every send and broadcast stage, not only when the audience is built (as LCY-02 BR-10). Neither the SHD-08 emergency override [00 §4.7 SG-12] nor CNT-05 emergency mode (V1) lifts it ([00 §5.1] MS-8).
  - A self-deferral that does not block every willing type acts only through the soft dates of the types it covers (RSP-01, NTF-05, OUT-01).
  - Transactional messages, plan reminders (APT-04) and non-asking updates on the donor's own or invited requests continue. Existing plans stay; S11 and S12 list those dated inside the pause with "Change" and "Cancel".
  - OUT-02 call lists show "Paused by the donor until DATE", and staff do not call to ask for a donation while it holds (proposed to OUT-02, OQ-10).
  - From V1, SAF-04 reads a self-deferral that covers a plan's date as a protected reason (SAF-04 BR-8).
- **BR-16 Removal.** "Remove pause" on S12, S1 or S10, with one confirmation: `deferral: self_declared → withdrawn`. It is silent and the donor's own change, so no eligible-again or interval-end notice follows (LCY-02 BR-13, BR-14). An end date is never edited: the donor checks again (BR-14) or removes the pause.
- **BR-17 End.** The record ends at 00:00 Asia/Tashkent of its end date (`end_rule_met`).
  - Basis "produced": LCY-02 sends its eligible-again notice if the donor enters `donor_status.eligible` or `donor_status.prospective` (LCY-02 BR-11, BR-13).
  - Basis "default": ELG-01 sends one re-check prompt [health, B (recall)] after `quiet_hours.end_time` that day (CFG-05, the Ramadan window included). It is sent only if, at send time, the donor is in `donor_status.eligible` or `donor_status.prospective`, has no plan dated on or after the end date (the plan states of LCY-02 BR-17 (c)), is not flagged `contact_restricted`, holds no newer self-deferral and allows NTF-02's "reminders" purpose. A prompt held back by the recall budget waits for the next allowed morning and is re-checked then; it lapses `self_check.recheck_prompt_lapse_days` (proposed) after the end date.
  - No reminder precedes the end (LCY-02 BR-12). `cleared_at_visit`, `superseded` and `withdrawn` send nothing.
- **BR-18 Centre status first.** For a signed-in donor checking for themselves:
  - In `donor_status.age_limit_reached`, or with a told permanent deferral, S1 shows that status in DPR-02's wording and asks no questions; nothing can be saved.
  - With a told centre deferral that has no end date the donor can see (class C, or undated class A or B) and covers every offered type, S1 shows its LCY-02 wording (LCY-02 BR-3, BR-4) and "Your centre will tell you when you can donate again", and asks no questions.
  - Any other told centre deferral leads S10 in its LCY-02 wording, and no type it covers gets a date before its end; while it covers every considered type, no save is offered (BR-13).
  - An untold deferral of any kind is never hinted at: the check behaves as if it did not exist ([02 §8.3] flag `donor_informed`; [02 §8.1.2] invariant 5), and a later plan meets LCY-02 BR-8's neutral refusal (E-12).
- **BR-19 Centres.** At check-in (DNR-01) and in DNR-09 the self-deferral shows as "Paused by the donor until DATE (self-check)", never as a deferral, at related centres and at any centre during check-in; kept source codes show only to the `centre_nurse` and `centre_physician` holders of the site where the donor checks in (DNR-09 BR-10). Every such read is audited (PRV-03) and falls under Health Law 265-I Art. 45. It never counts in deferral KPIs (RPT-01) and is never shown to other centres outside check-in ([02 §8.3.2] invariant 9). The physician's acceptance (`attendance: in_screening → accepted`, DNR-02) ends it with `cleared_at_visit`; a centre deferral covering every type it covers ends it with `superseded` (BR-27 when that deferral is untold); a narrower centre deferral, a samples-only outcome or a donor who leaves before a decision leaves it running. Staff never save, edit or remove it [00 §4.7 SG-9].

**Reliability, privacy and channels**

- **BR-20 Fail closed.** If the question set, the rule profile, the evaluation or, for a signed-in donor, the profile and history cannot be read, no result is shown and nothing defaults to `eligible`. S10 reads "We could not work out your result" with "Try again", and the answers stay in the open check. A donor whose profile cannot be read may "Continue without my profile" as a guest, with no save. A failed save creates nothing and says so; a retry evaluates again first.
- **BR-21 No stored answers.** Answers and results exist only in the open check. They are never kept on the account (except the BR-13 record), in persistent storage on the device or the server, in links, messages, logs, error reports, analytics beyond section 12, or support tools. They are discarded on "Close", sign-out, closing the page, tab or mini app, or after `self_check.idle_discard_minutes` (proposed) without interaction. Activity in ACC-01 and DPR-01 during A1 counts as interaction, so a guest's result survives registration in the same tab or mini app. Browser back and forward navigation never restores a closed check.
- **BR-22 Chat (V1).** BOT-03 may ask S2 to S5, S8 and the topics whose codes are all class A, and may show in chat only the outcome and date of class A causes and waiting periods. Class B and C topics, S7 and every other result open the mini app with "Your result is ready in the app". Chat messages stay in the person's Telegram history, which is why nothing else is asked there.
- **BR-23 Actions.** By headline: `eligible`: "Plan a visit" (APT-07 or APT-02 through APT-01), "How to prepare" (PUB-02) and, for guests, "Register" (ACC-01). `not_before_date`: "Plan from DATE" and "Pause requests" (BR-13). `see_physician`: "Find a centre and call" (APT-01 venue phones), the screening article (PUB-02) and "Pause requests" where BR-13 allows. `age_limit`: "Other ways to help" (PUB-01). A donor whose last donation Bedonor lacks also gets "Add a past donation" (GAM-01). A request, invitation or venue context travels with the plan action (APT-01 BR-25). Actions show only while enabled for the region and centre (CFG-06; APT-01 BR-20). A result "For someone else" offers only "Find a centre" and PUB-02.

**Operations and other cases**

- **BR-24 Launch gate and switch.** The self-check has one national CFG-06 flag, turned on only after the RBTC has signed off question-set version 1 (CNF-40, CNF-41) and PRA-01 holds the notice and acknowledgement texts (OQ-7). While it is off, entry points open PUB-02's "Who can donate" and S1 reads "The self-check is not available right now"; an open check's evaluation is refused with the same text. Saved self-deferrals keep running and ending under BR-15 to BR-17, and S12 still offers "Remove pause".
- **BR-25 For someone else.** "For someone else" runs the check as a guest: no profile values, history, centre status (BR-18) or willing types, and no save; the result says "This result is for the person you checked for". From V1 a `family_proxy` may choose a dependant (DPR-09): the dependant's profile values, history and centre status apply, the save lands on the dependant's profile and the acknowledgement names the dependant ([00 §4.6] note M10).
- **BR-26 Midnight and new versions.** The check date is fixed when the evaluation runs. If "Save" is tapped on a later Asia/Tashkent date, S11 evaluates again on the new date and shows any change before saving. If a new question-set, catalogue or rule-profile version took effect in between, the result is withdrawn with "The rules changed. Please check again" and nothing is saved.
- **BR-27 Superseded by an untold deferral.** When the superseding centre deferral is untold (`donor_informed` not set), S12 keeps showing the pause as it was until the pause's own end date and then disappears silently; "Remove pause" on it only hides the card; no ELG-01 message is sent ([02 §8.1.2] invariant 5).
- **BR-28 Abuse and load.** SAF-03 throttles evaluations and saves per device, network and account without storing answers; beyond its limits S10 reads "Too many checks. Try again later". A result has no address or identifier by which it could be reopened, and the evaluation reveals nothing beyond the published rules (PUB-02).
- **BR-29 Consent switch.** While `self_check.save_requires_health_consent` (proposed) is off, the save rests on the ordinary-data consent and the logged acknowledgement (section 10). If legal and the State Personalization Center decide under `OD-09` that a self-deferral is health data needing the second consent tier, the switch is turned on: S11 is offered only to donors with an active health-data consent, and others see "Turn off requests until DATE", which opens RSP-06's "unavailable until" with that date. Existing records keep running.
- **BR-30 Account states.** In `account.suspended`, `account.banned` or `account.pending_deletion` the person runs the check only as a guest. An existing self-deferral keeps running and stays removable from their own data on the restricted screens (proposed reading of [02 §10.1.1]); no re-check prompt is sent, because budgeted messages stop ([02 §10.1.2] invariant 6). Deletion, death (V1) and merges follow E-8.

| Parameter | Default | Who can change |
|---|---|---|
| `deferral.self_declared_default_days` | As [02 §16.6] (OI-08) | `platform_admin` |
| `deferral.self_declared_max_days` (proposed for [02 §16.6]) | 365 | `platform_admin` |
| `self_check.idle_discard_minutes` (proposed) | 30 | `platform_admin` |
| `self_check.recheck_prompt_lapse_days` (proposed) | 7 | `platform_admin` |
| `self_check.save_requires_health_consent` (proposed) | Off | `platform_admin` on the written instruction of the `compliance_officer` after `OD-09` |
| ELG-01 flag in CFG-06, national scope | Off until BR-24's gate is met, then on | `platform_admin` |
| Rule values: `eligibility.*` [01 §4], `interval.*` and `cap.*` [01 §3], deferral durations [01 §5.2], [01 §5.3] | Seeded by RUL-01 | `platform_admin` after medical sign-off: durations in CFG-02, other values in CFG-01 from V1 |
| Question set, mappings, look-back windows, malaria-area list (CNF-29) | Section 7 seed | `platform_admin` in CFG-02 with RBTC sign-off (CFG-02 BR-6) |

Read, not owned: `quiet_hours.end_time`, `contact_budget.recall.*` and `sms.budgeted_fallback.recall` (CFG-05); `venue_finder.evening_from_time` (APT-01).

## 7. Data

Fields of the open check, all discarded under BR-21:

| Field | Type | Required | Validation / allowed values | Notes (sensitivity; who sees it) |
|---|---|---|---|---|
| For whom | Self, someone else; a dependant from V1 | Signed-in only | BR-25 | Session |
| Date of birth | Date, DD.MM.YYYY | Yes | Not after the check date; more than 100 years before it asks for confirmation once | Personal; a donor's own value is shown read-only from DPR-01 |
| Sex | Female, male, "Prefer not to say" | Yes | One choice | Personal; "Prefer not to say" shows the women's questions and keeps the stricter values (BR-7) |
| Weight | Kilograms, one decimal, comma or point | No | 30.0 to 250.0, or "I don't know" | Health; pre-filled from DPR-01 BR-23 with its date; never written back |
| Height | Centimetres, whole number | No | 100 to 230, or "I don't know" | Health; as weight |
| Considered types | SHD-03 type codes | Yes, at least one | BR-7 | Session |
| Last donation | "Never"; a date with its precision and type (or "Not sure"); "I don't remember" | Guests | BR-6, BR-7 | Health |
| More recent donation (donors) | A date with its precision and type | No | After the last recorded donation; not after the check date | Health; never written; GAM-01 offered |
| Answer to each shown question | Question code and version; "Yes", "No" or "Not sure"; a sub-choice or "I don't know which"; a date with its precision (exact, month and year, "I don't remember"); "Still ongoing" | Each shown question except S7 | BR-5, BR-6 | Health; S7 answers are class C |
| Private block | Answered or skipped | System | — | Session |
| Result | Per type: outcome, date or end condition, waiting-period date, "Based on what you told us"; lines (code, class, start, end, "assumed", "No effect any more"); conditions; advice; versions; check date and time | System | BR-4 | Health; only the person sees it, on S10 |
| Check context | Entry-point category; centre, venue, request or invitation reference | System | — | Passed only to the plan actions (BR-23) |

Stored only on save:

| Field | Type | Required | Validation / allowed values | Notes (sensitivity; who sees it) |
|---|---|---|---|---|
| Self-deferral | `deferral` record in `deferral.self_declared`: code TS-16; start; end; basis ("produced", "default"); capped flag; covered types; source codes (class A only) with the "show to physician" flag; question-set, catalogue and rule-profile versions; origin; channel (web, mini app; bot from V1); acknowledgement reference (PRV-01); save time; end or withdrawal reason (CFG-07) and time | On save | BR-13 to BR-17 | Section 10 classes; the donor; centres as BR-19 sets out; support sees "Paused by the donor until DATE" only; retention in section 10 |

Reference data: the RUL-05 questionnaire in CFG-02 with self-check flags, plain-language texts, "Why we ask", look-back windows and mappings; the RUL-03 catalogue with classes, durations, applies-to, personal reason texts and public guidance; the RUL-01 profile and centres' tightened values (ONB-05); RUL-02's interval and cap inputs; SHD-03 types, flags and offer check; CFG-02's malaria-area list; CFG-03's Ramadan observance period; CNT-01's code map; PRA-01's notice and acknowledgement keys; CFG-07's `record_change` keys. All of it arrives as seeded configuration [00 §2.15 Seeded configuration] until its editor exists: CFG-02 and CFG-03 edit theirs at MVP, CFG-01 the rule values from V1.

Seed of version 1, imported through CFG-02 (CNF-40, CNF-41). Codes as in [01 §5.2], [01 §5.3] and [01 §6]; classes as in [01 §5.4]; look-back windows render from each code's duration parameter (BR-2).

| Screen | Topic and answers | Source [01 §7] | Codes and outcome |
|---|---|---|---|
| S2 | Date of birth; sex | Q-H3, Q-O1 | Age rules (BR-12); sex selects the women's questions, type filters and values (BR-7) |
| S3 | Weight and height | Q-O2 | At or below the limits: TS-03 (A), `see_physician` (BR-5) |
| S4 | Donation types | — | BR-7 |
| S5 | Last donation | Q-O4 | Waiting period (BR-7) |
| S6.1 | Unwell now, with its kind; a fever within Q-08's look-back, with its cause; COVID-19 | Q-01, Q-08, PQ-08 | Cold, flu or sore throat: TD-03 (A). COVID-19: TD-25 (B). Another infection: TD-20 (B). Something else, or a fever of unknown cause: TS-13 (B), `see_physician` |
| S6.2 | Alcohol | PQ-01 | TD-07 (A), counted from the end of the stated day |
| S6.3 | Antibiotics; painkillers, fever reducers or aspirin, with "Aspirin or another blood-thinning medicine?" when platelets are considered; regular treatment or tablets | PQ-02, Q-03, Q-04 | TD-04a (A); TD-04b (A) on every type, plus TS-07 (A) on platelets; TS-13 (B), `see_physician` |
| S6.4 | For female and "Prefer not to say": period; pregnant now; a birth within `deferral.after_delivery_months`; a miscarriage or abortion; breastfeeding | PQ-03, Q-W1 to Q-W3, PQ-04 | TD-05 (A); TD-06a (B), end condition; TD-06a (B); TD-01d (B; miscarriage CNF-28); TD-06b (B), never before the TD-06a end |
| S6.5 | Tattoo, piercing or acupuncture; endoscopy or biopsy; surgery without a hospital stay; surgery with a hospital stay; tooth extraction; other dental treatment; another hospital stay; transfusion of blood or plasma; albumin; removal of an organ other than a reproductive organ; organ transplant; cornea, dura mater or stem-cell graft | PQ-04, Q-07, Q-13, Q-14, Q-15, Q-18 | TD-01b (A; CNF-26); TD-01a (B); TD-01e (B); TS-13 (B; CNF-28); TD-01c (A); TS-13 (B; CNF-28); TS-13 (B); TD-02 (B); TS-13 (B; CNF-28); PD-16 (C), `see_physician`; PD-20 (C), `see_physician`; TD-01h, TD-01i, TD-01g (B; CNF-27) |
| S6.6 | Rabies vaccine; COVID-19 vaccine; another vaccine: live, killed, toxoid or "I don't know which"; Mantoux test | PQ-07, Q-09 | TD-18 (A); TD-24 (A); TD-15, TD-16 or TD-17 (A), an unknown kind taking the latest-ending, "assumed"; TD-19 (A) |
| S6.7 | Back after more than `deferral.stay_abroad.trigger_months` abroad; malaria; a stay in a malaria area (list linked once confirmed) | PQ-05, PQ-06 | TD-23 (A; CNF-30); TD-11a (A); TD-11b (A; CNF-29) |
| S6.8 | Hepatitis (jaundice) ever; brucellosis; typhoid; rheumatic fever, and whether it left lasting heart or joint problems; another infection; an allergy flare | Q-05, PQ-10, PQ-11 | TS-13 (B; CNF-35), `see_physician`; TD-09 (B); TD-14 (B); TD-08 (B), with lasting problems PL-05 (C), `see_physician`; TD-20 (B); TD-21 (A) |
| S6.9 | A long-term illness from Q-02's list, worded positively, or another; a doctor said not to donate | Q-02, Q-06 | TS-13 (B), `see_physician` |
| S6.10 | Plasma only: hepatitis certificate, chest X-ray and ECG valid | PQ-15 | Not valid or "Not sure": TS-06 (A) on plasma, end condition |
| S7 | Private, optional: contact with a person living with HIV; contact with hepatitis B or C, A, or of unknown type; casual unprotected sex; treatment for a sexually transmitted infection (syphilis, another, "I don't know which"); shared needles, syringes or scarifiers; night sweats, weight loss, chills, unexplained diarrhoea or swollen glands; held in a penitentiary institution | PQ-09, Q-11, Q-12, Q-16, Q-17, Q-10, Q-19 | TD-10 (C); TD-12 (C), TD-13 (B), unknown TD-12 "assumed"; TS-19 (C; CNF-31); PD-06 (C) `see_physician`, TS-19 (C), unknown `see_physician`; TS-20 (C; CNF-31), dated, with physician review for PD-04, `see_physician`; TS-13 raised to class C, `see_physician`; TD-22 (C; CNF-32), `see_physician` |
| S8 | Fasting on the day; a light meal; heavy or harmful work, professional driving or work at height after donating | PQ-12 to PQ-14 | Advice only (BR-8) |

The birth question looks back over `deferral.after_delivery_months`, longer than Q-W2's official window (OQ-3). The HIV-contact item uses PQ-09's window (`deferral.hiv_contact_months`); the hepatitis-contact item uses Q-11's wording with the window of `deferral.hepatitis_bc_contact_months`.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| E-1 | Midnight passes between the result and "Save"; the device clock or time zone differs | The Asia/Tashkent server date is used; S11 evaluates again on the new date and shows changes before saving; a new version withdraws the result (BR-6, BR-26) |
| E-2 | Evaluation, question set or profile unavailable; connection lost; mini-app launch data expired | No guessed result; answers stay in the open check for "Try again"; a relaunched mini app starts afresh because nothing was stored (BR-20, BR-21) |
| E-3 | A guest signs in, or anyone switches language or script mid-check | Answers stay; on sign-in the profile values replace S2 to S5, marked "From your profile", the result is recomputed and a changed outcome is shown before S11; texts re-render in the new language (LOC-01) |
| E-4 | Two saves at once (web and mini app) | The first committed wins; the other sees "This is no longer possible" with the current pause ([02 R-4]) |
| E-5 | A centre deferral is recorded during a self-deferral | If it covers every type the pause covers: `superseded`; if narrower: the pause keeps running; if untold: BR-27 (BR-19) |
| E-6 | A donor checks for a relative | "For someone else": guest mode, no pre-fill, no save; proxies for dependants from V1 (BR-25) |
| E-7 | Account suspended, banned or pending deletion | The check runs only as a guest; an existing pause keeps running and stays removable; no re-check prompt (BR-30) |
| E-8 | Deletion executed; death (V1); merge of duplicate accounts | Deletion: the self-deferral is erased with the account (section 10; OQ-8). Death: every message stops (USR-09) and the record is kept with the account until archiving. Merge: the record with the later end survives with the union of covered types, and the other ends with the reason group `duplicate_merged` ([02 §15.1] CS-7; OQ-9) |
| E-9 | Unsure whether a place is a malaria area | The CFG-02 list (CFG-02 BR-16) is linked once the RBTC confirms it (CNF-29); "Not sure" gives `see_physician`; "Look it up" from V1 (ELG-03) |
| E-10 | A plan dated on or after the end date, or a waiting period that follows the end | No re-check prompt; the plan's reminders or LCY-02's interval-end notice follow (BR-17) |
| E-11 | Region or centre not open for planning (CFG-06) | The check works; actions read "Planning through Bedonor is not yet available here" with the centre phones (APT-01 BR-20) |
| E-12 | Untold centre deferral | Invisible to the check; a plan meets LCY-02 BR-8's neutral refusal (BR-18) |
| E-13 | Age below the minimum; the 18th birthday is today; born on 29 February | Stop with the date; on the birthday itself the check continues; a 29 February birthday counts from 1 March (BR-12) |
| E-14 | The upper age is passed before a computed date | That type becomes `age_limit` with "By then you will have passed the upper age for donation" (BR-4) |
| E-15 | Sex "Prefer not to say" | The women's questions are shown, double red cells are hidden and the stricter values apply (BR-7) |
| E-16 | Pregnant now | `not_before_date` with the end condition and no date; a save gets the default end with "Pause longer"; S11 points to RSP-06 for a longer break (BR-5, BR-13) |
| E-17 | Computed end beyond `deferral.self_declared_max_days` (for example TD-11a, TD-08, TD-09) | The pause ends at the maximum with basis "default", and S11 says so (BR-13) |
| E-18 | The same code from two answers (a fever and another infection) | One line with the latest end (BR-4) |
| E-19 | A class A trigger and a class B or C trigger together | No source code is kept, whatever the tick (BR-13) |
| E-20 | Health-data consent withdrawn while a pause keeps source codes | The codes are deleted at once; the pause continues without them (PRV-01) |
| E-21 | Weight or height unknown | Condition "The centre weighs and measures you"; double red cells stay with their weight condition (BR-5, BR-7) |
| E-22 | The weight answer differs from the last measurement | The answer is used for this check only; DPR-01 keeps the measurement (DPR-01 BR-23) |
| E-23 | A donor's profile lacks date of birth or sex | Asked on S2 for this check only; a save needs a complete profile, so S11 opens DPR-01's setup first (BR-1) |
| E-24 | A donation recorded today, or a pending self-report | A waiting-period line, marked "Based on what you told us" when only soft inputs hold the date (BR-7) |
| E-25 | A donor gave blood after the last recorded donation | Added on S5 for this check only; "Add a past donation" (GAM-01) is offered (BR-7, BR-23) |
| E-26 | A guest does not remember the last donation | No waiting-period line; the condition "The centre checks when you last donated" (BR-7) |
| E-27 | No willing type recorded, or a willing type not offered at the start's centre | Whole blood is considered; S4 names "Not offered here: TYPE" (BR-7) |
| E-28 | An answer changed on S9 changes the branching (sex, type, a "Yes" becoming "No") | Answers of the dropped branch are discarded and dependent questions are asked again |
| E-29 | CFG-03 moves the Ramadan period while a check is open | The period in force at evaluation decides the advice; dates read "expected" until announced ([03 U12]) |
| E-30 | The malaria-area list is not yet confirmed | S6.7 asks without the list link; "Not sure" gives `see_physician` (CNF-29) |
| E-31 | A code is retired or relabelled after a save | The record keeps its code and versions; labels render from the latest active version (CFG-02 BR-7, BR-9) |
| E-32 | A parameter changes after a save | Saved ends never move (BR-13) |
| E-33 | Samples only, or the donor leaves before a decision | The pause keeps running (BR-19) |
| E-34 | Desk without connection, or a mobile session | The note is not shown; nothing depends on it and screening decides; from V1 SCH-07's offline packages may carry it |
| E-35 | A pause saved just before a late cancellation (V1) | Allowed; SAF-04 BR-8 compares the save time with the event (A6) |
| E-36 | RSP-06 "unavailable until" and a self-deferral both set | Both apply; asks resume only when neither holds |
| E-37 | Repeated removal and re-saving | Allowed; each change is audited; SAF-03 throttles beyond its limits (BR-28) |
| E-38 | Scripted or repeated checks, or scraping of rules | SAF-03 throttling; the rules are public in PUB-02 anyway (BR-28) |
| E-39 | Untrue answers, to get a "yes" or to pause | Advisory only: the official questionnaire and the physician decide (DNR-02); ELG-01 applies no sanction |
| E-40 | The next person on a shared phone opens the site or mini app | Nothing from the check is restored; S12 shows a kept reason only after step-up (BR-21) |
| E-41 | A new pause or a plan before the prompt's morning | Re-checked at send time; not sent (BR-17) |
| E-42 | The recall budget holds the prompt | It waits for the next allowed morning and lapses after `self_check.recheck_prompt_lapse_days` (BR-17) |
| E-43 | Account in `identity_level.under_review`, or `account.locked` | Under review: saving still works, since level 0 suffices; locked: guest only until the lock ends |
| E-44 | A pre-member (V2) | Runs as a guest and stops at the age rule; no save (LCY-05 BR-15) |
| E-45 | The CFG-06 flag goes off while a check is open | The evaluation is refused with BR-24's text; saved pauses are untouched |
| E-46 | Rheumatic fever with lasting problems; organ removal; organ transplant | PL-05, PD-16 or PD-20: `see_physician` in class C wording, never "you cannot donate" (BR-5, BR-9) |
| E-47 | Contact with hepatitis of unknown type | TD-12 marked "assumed", in class C wording (BR-5) |
| E-48 | The superseding centre deferral is untold | BR-27 |
| E-49 | Legal rules under `OD-09` that a self-deferral needs written consent | BR-29's switch; for the evaluation itself, OQ-12 |
| E-50 | A told centre deferral covers some types only | It leads S10 for those types; the other types are evaluated and may be saved (BR-18) |

**Offline and low-literacy** [00 §5.2]

- **OL-1 No connection:** questions already loaded stay answerable; the result needs a connection (BR-20); the desk needs nothing from the check, and the QR card works offline (DPR-03).
- **OL-2 No smartphone:** the official questionnaire covers every topic at the desk (DNR-02); a relative may check "For someone else" (BR-25); proxy profiles from V1 (DPR-09); there is no SMS or USSD version (BOT-06 covers status and dates only).
- **OL-3 Shared phone:** nothing is kept (BR-21); class B and C lines hide their reasons (BR-9); S12 shows a kept reason only after step-up; the re-check prompt is a neutral notice; PIN lock (ACC-05).
- **OL-4 Low literacy:** one question per screen, short RBTC plain-language sentences ([01 §7.1] R-QST-08), icons with words, "Why we ask" under every question and "Not sure" always available; simplified variants from V1 (PUB-06) and voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); the prompt's SMS in GSM-7 Latin unless the person chose Cyrillic (LOC-01).
- **OL-6 Data cost:** text only, no images or video, one evaluation request per result and articles only on tap; reduced-data mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Re-check prompt | `deferral: self_declared → ended` (`end_rule_met`) with basis "default" (BR-17) | The donor; from V1, the proxy for a dependant's pause (proposed) | `health` | B (recall) | Linked bot chat, or SMS while `sms.budgeted_fallback.recall` is on: the neutral notice "You have a new message" with "Open" and the official-handle footer ([00 §5.1] MS-7); content on the web and in the mini app after sign-in: "Your pause has ended. Check again to see whether you can donate." with "Check again" and "Not now" | Once, after `quiet_hours.end_time` on the end date; NTF-02 purpose "reminders"; recall budget (SHD-08); conditions re-checked at send ([02 R-4]); lapses after `self_check.recheck_prompt_lapse_days`; account cascades override it ([00 §5.1] MS-6); only to verified numbers and linked chats (MS-5) |

Nothing else is sent. No answer, result, reason or save confirmation is ever messaged ([01 §8.3] N-01, N-08): the save is confirmed on screen and on S12, and the eligible-again notice after a "produced" pause belongs to LCY-02 (LCY-02 BR-11, BR-13).

**Calls:** RUL-01 (evaluation), RUL-02 (waiting periods), CFG-02 (question set, catalogue, malaria list), SHD-03 (types, flags, offer check), DPR-01 and SHD-05 (profile, measurements, history), RSP-06 (willing types), DEF-01 (told centre deferrals), ONB-05 (tightened values), CFG-03 (Ramadan period), CFG-06 (flags), CNT-01 and PUB-02 ("Why?" and articles), PRA-01 and PRV-01 (notice and acknowledgement), SAF-03 (throttling), ACC-01, ACC-02 and DPR-01 setup (A1), APT-01, APT-02, APT-07 and GAM-01 (actions), NTF-01 with NTF-02, NTF-03 and SHD-08 (the prompt), CFG-07 (end reasons), PRV-03 (audit).

**Read by:** DPR-02 (S12 and status), RUL-02 (soft dates), LCY-02 (endings), RSP-01, RSP-05, NTF-05, SHD-08, OUT-01 and OUT-02 (suppression), APT-02, APT-07 and RSP-03 ("verify at desk"), DNR-01, DNR-02 and DNR-09 (the desk note and the ending at acceptance), USR-06 (support line); from V1 SAF-04 (protected reasons), BOT-03 (chat), ELG-03 (reusing BR-13 to BR-17), SCH-07 (offline packages), DRV-07 and GRW-01 (entry points).

## 10. Permissions and privacy

- **Rights.** As section 3 ([00 §4.6 M02], notes M10 and M21; [00 §4.7 SG-1, SG-9, SG-11]).
- **Data classes.** Answers and results are health data, special data under Personal Data Law ZRU-547 (2019) Art. 25 [00 §2.12 Health data], processed only inside the open check to produce the person's own result (BR-21). A self-deferral without source codes says only that the donor paused requests until a date. Bedonor's default reading is that this is a pause instruction, held on the ordinary-data consent [00 §2.12 Ordinary-data consent] plus the logged acknowledgement and shown with health-class protection. The reading is (unverified) and sits uneasily with the glossary, which lists deferrals among health data, so legal and the State Personalization Center decide under `OD-09`; until then the PRD stays changeable through `self_check.save_requires_health_consent` (BR-29). Kept source codes are health data and need the health-data consent and the tick (BR-13). Centre reads fall under Health Law 265-I Art. 45 (medical secrecy).

| Data flow | Legal basis ([00 §5.4] LC-8) | Operator (`OD-14` default) |
|---|---|---|
| Evaluating answers in the open check | Consent by "Start" after the PRA-01 notice, limited to producing the result and never stored; whether this meets ZRU-547 Art. 25 is (unverified) under `OD-09` (OQ-12) | Platform operator |
| Pre-filling from the profile and history | The consents those records rest on (PRV-01); measurements and verified donations come from centre records | Platform operator; the centres for their records |
| Saving a self-deferral | Ordinary-data consent plus the logged acknowledgement (BR-13); the health-data consent once BR-29's switch is on | Platform operator |
| Keeping class A source codes | Health-data consent plus the tick (BR-13) | Platform operator |
| Centre view at check-in and in DNR-09 | Health Law 265-I Art. 45; the donor's acknowledgement; every read audited (PRV-03) | The centre, for the visit |
| Re-check prompt | The "reminders" messaging choice (NTF-02) on the ordinary-data consent | Platform operator; Telegram and the SMS gateways as processors |
| Analytics | Anonymised statistics (section 12) | Platform operator |
| Mini app and bot | As the flows above; class B and C content never in chat (BR-22) | Platform operator; Telegram as processor |

- **Notices.** The S1 notice and the S11 acknowledgement are PRA-01 texts in four languages (keys proposed in OQ-7). PRV-01 records each acknowledgement with PRA-01 BR-22's evidence fields. A guest's "Start" is not recorded: the notice version shown is known from the check's versions, never tied to a person.
- **Retention.** Nothing from a check is kept. A self-deferral stays in the donor's history after it ends, with its source codes deleted at the end, until the account is deleted (PRV-04 may set less from V1). At deletion it is erased with the account, because no issuing centre holds it. [02 §15.1] CS-3 says that no cascade deletes a deferral, so this exception is proposed to the owner of 02-lifecycles (OQ-8). After a death (V1) it stays with the account until archiving [02 §10.1.1]; merges follow E-8.
- **Audit** (PRV-03; [02 R-2]): save (actor, channel, versions, acknowledgement reference, covered types, end, basis), replacement, removal, every end with its reason, deletion of source codes on consent withdrawal, changes to `self_check.save_requires_health_consent`, and every staff read of the note and of source codes (DNR-01, DNR-09) with role and site. Guest checks and evaluations leave no trail.
- **Minimum disclosure.** Requesters, invitees, hosts, the public and other centres outside check-in never see a self-deferral ([02 §8.1.2] invariant 7; [02 R-12]).

## 11. Localization and regional notes

- uz-Latn (default), uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04). The 2026 and older Latin spellings are both accepted (LOC-01; [03 §8], [03 U9]). Language and script are the person's choice, never inferred from the region.
- Medical texts (questions, plain-language versions, reason texts and guidance) are RBTC-approved in each language, never raw transliterations (CFG-02 BR-15; [01 §7.1] R-QST-09). Q-02 appears only in its approved positive wording (R-QST-08; CFG-02 BR-22).
- Working headlines until LOC-03 review: "You can probably donate" (Ehtimol, qon topshira olasiz / Скорее всего, вы можете сдать кровь); "Not yet: you can donate from DATE" (Hozircha emas: DATE dan boshlab topshira olasiz / Пока нет: сдать кровь можно с DATE); "Talk to the centre physician first" (Avval markaz shifokori bilan maslahatlashing / Сначала посоветуйтесь с врачом центра); "Thank you: donation is not possible at your age" (Rahmat: yoshingiz bo'yicha qon topshirish mumkin emas / Спасибо: по возрасту донация невозможна).
- Dates are DD.MM.YYYY with month names in the chosen language, times use the 24-hour clock, and everything runs in Asia/Tashkent; weight accepts a decimal comma or point ([03 §9]).
- The women's and private questions use discreet RBTC wording, and the sex question offers "Prefer not to say". Because phones are often shared within families [03 §13], reasons stay hidden by default (BR-9).
- Ramadan dates read "expected" until announced ([03 §10], [03 U12]); copy never rules on the fast ([03 §13], [03 U15]).
- The check asks for no phone number; the save path uses ACC-01's +998 handling [03 §5]. Region names in any centre context follow [03 §3].

## 12. Analytics and success metrics

Per-check events carry a random check identifier and no account, phone, chat, device, network address or request identifier, and no answer or code:

- `self_check_started`: entry-point category (public page, request or invitation, venue, home, bot, prompt, poster), channel, language, signed in or not, for whom (self, someone else, dependant), centre context or not.
- `self_check_step_viewed`: screen code.
- `self_check_completed`: headline outcome, outcome per type, whether a save was offered, private block answered or skipped, duration band, version identifiers.
- `self_check_abandoned`: the last screen code.
- `self_check_action`: the action chosen (plan, venue, register, pause requests, article, add a past donation).
- `self_check_error`: error category.

Daily totals with no check identifier: counts per code and outcome, with class C codes counted together as "private"; counts of "Not sure" and "I don't know which" per question; by channel and language.

KPIs: the section 2 goals; the "Not sure" rate per question (input for RBTC rewording); outcomes by entry point; self-deferrals saved per 100 results that offered a save; self-deferrals removed within a day (target below 10%); the share ending `cleared_at_visit`; re-check prompts sent and the checks started from them.

## 13. Acceptance criteria

Dates assume the seeded parameter values and a check date of 13.10.2026 unless stated.

1. **AC-1 (BR-1, BR-21)** Given a guest, when a check completes and the page closes, then nothing is stored, logged, linked or messaged, and no save is offered.
2. **AC-2 (BR-1, E-23)** Given a signed-in donor whose profile lacks sex, when "Pause requests" is tapped, then DPR-01's setup opens first and the save follows only once the profile is complete.
3. **AC-3 (BR-2)** Given `deferral.tattoo_piercing_needle_months` changed in the version in force, when the tattoo question is shown and answered, then both its look-back window and the computed end follow the new value.
4. **AC-4 (BR-2, BR-26, E-1)** Given a check started on question-set version N, when version N+1 takes effect at 00:00 before "See my result", then the result is withdrawn with "The rules changed. Please check again"; given no new version, when "Save" is tapped at 00:02 for a result computed at 23:58, then S11 evaluates again on the new date and shows any change before saving.
5. **AC-5 (BR-3)** Given a start from a venue whose centre tightened a value in ONB-05, when evaluated, then the tightened value applies; given no centre context, then the result adds "Some centres apply stricter rules"; given brucellosis recovery 18 months ago, then TD-09's date applies and no exception is mentioned.
6. **AC-6 (BR-4)** Given a tattoo and a later-ending cold, when evaluated, then both lines show and the later end is the date.
7. **AC-7 (BR-4)** Given whole blood and plasma considered and plasma certificates "Not sure", when evaluated, then the headline is "You can probably donate" naming whole blood, and the plasma line reads "when your certificates are valid".
8. **AC-8 (BR-4, BR-5)** Given a dated trigger and a long-term illness, when evaluated, then the headline is "Talk to the centre physician first" and the dated line is still listed.
9. **AC-9 (BR-4, E-18)** Given a fever caused by an infection and "another infection" with a later recovery date, when evaluated, then one TD-20 line shows, with the later end.
10. **AC-10 (BR-4, E-14)** Given a guest born on 01.11.1960 with a tattoo on 01.10.2026, when evaluated, then the type is `age_limit` with "By then you will have passed the upper age for donation".
11. **AC-11 (BR-5)** Given "Still breastfeeding" after a birth on 01.03.2026, when evaluated, then the date is 01.03.2027, the TD-06a end, labelled "at the earliest".
12. **AC-12 (BR-5, E-16)** Given "Pregnant now", when evaluated, then the line shows the end condition rendered from `deferral.after_delivery_months`, no date, and the headline "Not yet" with that condition.
13. **AC-13 (BR-5, E-21, E-22)** Given a measured weight above `eligibility.weight.min_kg` and an answer at it, when evaluated, then every type is `see_physician` with TS-03 and DPR-01 still shows the measurement; given "I don't know", then the condition "The centre weighs and measures you" shows.
14. **AC-14 (BR-5)** Given "Not sure" whether a tattoo happened, when evaluated, then `see_physician`; given a vaccine of unknown kind, then the latest-ending of TD-15 to TD-17 applies, marked "assumed".
15. **AC-15 (BR-5, BR-9, E-46, E-47)** Given organ removal other than a reproductive organ, rheumatic fever with lasting problems, or contact with hepatitis of unknown type, when evaluated, then the first two give `see_physician` and the third TD-12 marked "assumed", all in class C wording and never "you cannot donate".
16. **AC-16 (BR-6)** Given a tattoo in "August 2026", when evaluated, then it starts on 31.08.2026 and ends on 01.03.2027; "I don't remember" starts on 13.10.2026 and ends on 13.04.2027; a date after 13.10.2026 is refused.
17. **AC-17 (BR-6)** Given alcohol on 20.10.2026, when evaluated on 21.10.2026, then TD-07 ends on 23.10.2026, counted from the end of 20.10.2026.
18. **AC-18 (BR-7)** Given a guest whose last whole-blood donation was on 01.09.2026 and who declares male, when evaluated, then the stricter value applies (`interval.whole_blood_to_whole_blood.female_months`, from 01.12.2026) and the line reads "Waiting period", with no deferral word.
19. **AC-19 (BR-7, BR-14)** Given a donor with an active self-deferral ending 30.11.2026 and an untold centre deferral, when a new check is evaluated, then neither changes any waiting-period date or line.
20. **AC-20 (BR-7, E-15)** Given a guest who declares female, "Prefer not to say", or male under `eligibility.red_cells_double.min_age_years`, when S4 shows, then double red cells are not offered; given a male guest with an unknown weight, then it is offered with its weight condition; "Prefer not to say" also shows the women's questions.
21. **AC-21 (BR-7, E-24, E-25, E-26)** Given a guest who does not remember the last donation, when evaluated, then no waiting-period line shows but "The centre checks when you last donated" and "The centre checks the yearly limit" do; given a donor who adds a more recent donation on S5, then its waiting period applies for this check only, nothing is written and "Add a past donation" is offered; a date held only by a pending self-report reads "Based on what you told us".
22. **AC-22 (BR-7, E-27)** Given a donor whose only willing type is not offered at the start's centre, when S4 shows, then whole blood is considered and S4 names "Not offered here".
23. **AC-23 (BR-8, E-29)** Given the CFG-03 Ramadan observance period, when a check starts, then the fasting question comes right after S1 and "Yes" adds only advice that links evening sessions; given the period moved during the check, then the period in force at evaluation decides.
24. **AC-24 (BR-9)** Given a class B trigger and a class C trigger, when the result shows, then the lines read "Because of one of your health answers: …" and "One of your answers needs a private talk with the centre physician"; "Why?" opens the code's article with nothing that identifies the check.
25. **AC-25 (BR-10, BR-11)** Given any result, when shown, then it says that the physician decides on the day, and an `eligible` headline reads "You can probably donate", never "You can donate"; a skipped private block adds "Some questions are asked only at the centre".
26. **AC-26 (BR-12, E-13)** Given a date of birth of 14.10.2008, when S2 is completed, then the check stops with "You can donate from 14.10.2026" and no save; on 14.10.2026 it continues; given 29.02.2008 checked on 28.02.2026, then it stops with "from 01.03.2026".
27. **AC-27 (BR-12)** Given a guest born on 01.10.1960, when S2 is completed, then the check stops with the thank-you and no medical words; given a guest born on 01.11.1960 with no donation within `eligibility.lapsed_after_months`, then the result shows the physician-approval and fixed-site conditions and "Donation is possible until 31.10.2026"; given a donor of the same age without the flag `age_approval_needed`, then no approval condition shows.
28. **AC-28 (BR-13)** Given a `see_physician` result from a long-term illness, when saved, then a TS-16 record with basis "default" ends on 12.11.2026 (`deferral.self_declared_default_days`) and covers every type.
29. **AC-29 (BR-13, E-17)** Given TD-11a ending in 2029, when saved, then the end is 13.10.2027 (`deferral.self_declared_max_days`), the basis is "default" and S11 says so; "Pause longer" beyond that date is refused.
30. **AC-30 (BR-13)** Given causes that are only waiting periods, age conditions, TS-03 or TS-06, when S10 shows, then "Pause requests" is not offered.
31. **AC-31 (BR-13, E-19, E-20)** Given only class A triggers, when saved without the health-data consent or without the tick, then only TS-16 is kept; with both, the class A codes are kept; given a class C trigger as well, then no source code is kept whatever the tick; when the consent is later withdrawn, then kept codes are deleted and the pause continues.
32. **AC-32 (BR-14)** Given an active pause ending 30.11.2026, when a new check gives an end of 10.11.2026, then S11 shows both dates, and after confirmation the old record is `withdrawn` and the new one ends on 10.11.2026.
33. **AC-33 (BR-15)** Given a pause blocking every willing type, when request alerts, a shortage appeal, an update asking for donors on a saved request, a recall message or a GAM-07 nudge are sent, then none reaches the donor and none is queued; appointment reminders and updates on the donor's own request still arrive; the SHD-08 emergency override does not lift the pause.
34. **AC-34 (BR-15)** Given a pause, when the donor books a slot inside it, then the booking succeeds, is flagged "verify at desk" and appears on S12 with "Change" and "Cancel".
35. **AC-35 (BR-15)** Given a self-deferral that does not block every willing type (for example an ELG-03 platelet-only pause), when matching runs, then only the covered types' soft dates move and `donor_status.self_deferred` is not set.
36. **AC-36 (BR-16)** Given a pause, when it is removed, then it is `withdrawn` and no eligible-again or interval-end notice follows.
37. **AC-37 (BR-17, E-10)** Given a "produced" pause ending as the donor becomes eligible, then LCY-02's notice goes and no prompt; given a "default" pause ending on 20.11.2026 with nothing planned, then one prompt goes after `quiet_hours.end_time` that day; given a waiting period after the end or a contact restriction, then none.
38. **AC-38 (BR-17, E-41, E-42)** Given a "default" pause ending on 20.11.2026 and a walk-in intent declared on 19.11.2026 for 25.11.2026, then no prompt is sent; given an exhausted recall budget on 20.11.2026, then the prompt waits for the next allowed morning, is re-checked and lapses after `self_check.recheck_prompt_lapse_days`.
39. **AC-39 (BR-18)** Given a donor in `donor_status.age_limit_reached`, with a told permanent deferral, or with a told class C deferral covering every offered type, when S1 opens, then the status shows and no question is asked.
40. **AC-40 (BR-18)** Given a told class A deferral until 01.12.2026 covering every type and a tattoo on 12.10.2026, when evaluated, then the centre line leads, the tattoo line ends on 12.04.2027, no type gets a date before 01.12.2026 and no save is offered.
41. **AC-41 (BR-18, E-12)** Given an untold class C deferral, when the donor checks, then S1, S10 and S11 are identical to those of a donor without it.
42. **AC-42 (BR-18, E-50)** Given a told TS-06 plasma deferral, when the donor checks whole blood and plasma, then the plasma line leads with the centre wording and whole blood is evaluated and may be saved.
43. **AC-43 (BR-19)** Given a pause, when the donor checks in at a site, then the registrar sees "Paused by the donor until DATE (self-check)" without a code, the site's nurse and physician also see kept codes, an unrelated centre outside check-in sees nothing, every read is audited and RPT-01 deferral counts exclude it.
44. **AC-44 (BR-19, E-5, E-33)** Given a pause covering every type, when the physician records acceptance, then it ends `cleared_at_visit` silently; when a centre deferral covering every type is recorded, then it ends `superseded`; a TS-06 plasma deferral, a samples-only outcome or a donor leaving before a decision leaves it running.
45. **AC-45 (BR-20, E-2)** Given an evaluation failure, when "See my result" is tapped, then no result shows, the answers remain and "Try again" evaluates again; given a profile that cannot be read, then "Continue without my profile" runs as a guest with no save; given a failed save, then nothing is created.
46. **AC-46 (BR-21, E-40)** Given an open check, when `self_check.idle_discard_minutes` pass without interaction, "Close" is tapped or the mini app closes, then the answers are gone and browser back does not restore them; given a guest who registers through A1 within that time, then the result returns.
47. **AC-47 (BR-22)** Given a BOT-03 check (V1), when it reaches a class B topic, S7 or a class B result, then it hands off to the mini app with "Your result is ready in the app".
48. **AC-48 (BR-23, E-11)** Given an `eligible` guest result where APT-07 is enabled, then "Plan a visit", "How to prepare" and "Register" show; in a region not open for planning, the actions read "Planning through Bedonor is not yet available here".
49. **AC-49 (BR-23)** Given a check started from a request page, when "Plan a visit" is tapped, then the request context travels to the plan and no patient data shows.
50. **AC-50 (BR-24, E-45)** Given the CFG-06 flag off, when an entry point is used, then PUB-02's "Who can donate" opens and S1 reads "The self-check is not available right now"; an open check's evaluation is refused; an existing pause keeps running and can be removed.
51. **AC-51 (BR-25, E-6)** Given a signed-in donor choosing "For someone else", when the check runs, then no profile value, history or centre status is used and no save is offered.
52. **AC-52 (BR-27, E-48)** Given a pause superseded by an untold class C deferral, when the donor opens the home, then S12 shows as before until the pause's end date, "Remove pause" only hides it, and no message is sent.
53. **AC-53 (BR-28, E-37, E-38)** Given evaluations or saves from one device beyond SAF-03's limits, then S10 reads "Too many checks. Try again later"; each save and removal below the limits is audited.
54. **AC-54 (BR-29, E-49)** Given `self_check.save_requires_health_consent` on and a donor without the health-data consent, when S10 shows, then "Turn off requests until DATE" opens RSP-06 with that date and no self-deferral is offered; existing pauses keep running.
55. **AC-55 (BR-30, E-7)** Given a suspended account with an active pause, when the person opens the check, then it runs as a guest, the pause stays removable and no re-check prompt is sent at its end.
56. **AC-56 (E-3)** Given a guest mid-check, when signing in, then the answers stay, profile values replace S2 to S5, and a changed outcome is shown before S11.
57. **AC-57 (E-4)** Given two saves committed at once, then the first wins and the other sees "This is no longer possible".
58. **AC-58 (E-8)** Given a pause, when the account deletion is executed, then the pause is erased; given two merged accounts with pauses ending 30.11.2026 and 15.12.2026, then the 15.12.2026 record survives with the union of types and the other ends with `duplicate_merged`.
59. **AC-59 (E-9, E-30)** Given the malaria-area list not yet confirmed, when S6.7 shows, then no list link appears; "Not sure" gives `see_physician`.
60. **AC-60 (E-28)** Given an answered women's block, when sex is changed to male on S9, then those answers are discarded and the result ignores them.
61. **AC-61 (E-31, E-32)** Given a saved pause, when its code's label changes or `deferral.self_declared_default_days` changes, then the end and codes stay and labels render from the latest version.
62. **AC-62 (E-34, E-39)** Given a self-deferred donor at a desk without connection, or a donor whose self-check said "probably", when screening proceeds, then the visit runs as for anyone and the physician decides.
63. **AC-63 (E-35, E-36)** Given (V1) a pause saved at 09:10 and a late cancellation committed at 09:12, then SAF-04 sees a covering pause saved before the event; given RSP-06 "unavailable until 05.12.2026" and a pause until 30.11.2026, then no alert reaches the donor on 01.12.2026.
64. **AC-64 (E-43, E-44)** Given an account in `identity_level.under_review`, when a pause is saved, then it succeeds; given `account.locked`, then the check runs only as a guest; given a pre-member (V2), then the check stops at the age rule with no save.

## 14. Open questions

Register dependencies ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Consent for the evaluation on "Start"; the reason-free pause (BR-29, section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | `self_check.save_requires_health_consent`; the CFG-06 flag (BR-24); OQ-12 |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-04 | Whether red-cell apheresis types are offered (BR-7) | Offered only where a centre enables them (ONB-05) | RBTC | SHD-03 offer check |
| CNF-06 | Weight and height boundary (BR-5) | Art. 24 applies; either condition triggers the written conclusion | MoH | `eligibility.weight.min_kg`, `eligibility.height.min_cm` |
| CNF-18 | Upper age and physician approval (BR-12) | As stated | MoH + RBTC | `eligibility.age.*` parameters |
| CNF-19 | First-time donors above the first-time age; lapse (BR-12) | As stated | RBTC | `eligibility.age.first_time_*`, `eligibility.lapsed_after_months` |
| CNF-23 | Double red cells restrictions (BR-7) | As stated | RBTC | `eligibility.red_cells_double.*` |
| CNF-26 | Acupuncture under TD-01b (section 7) | Both defer 6 months | RBTC | CFG-02 mapping |
| CNF-27 | Graft deferrals (section 7) | 6 months as written | MoH | CFG-02 mapping |
| CNF-28 | Miscarriage, inpatient surgery, other dental treatment, albumin (section 7) | Miscarriage 6 months (as abortion); the others physician review | RBTC | CFG-02 mapping |
| CNF-29 | Malaria areas (section 7, E-9) | 6 months; list maintained in CFG-02 | RBTC | CFG-02 list |
| CNF-30 | Stay abroad (section 7) | Continuous stay, 6 months from return | MoH | CFG-02 mapping; ELG-03 for detail |
| CNF-31 | Sexual risk, other infections, shared needles (S7) | 6 months from the last exposure; other STIs 6 months after recovery | MoH + RBTC | CFG-02 mapping |
| CNF-32 | Release from a penitentiary institution (S7) | Physician review plus a test sample before collection | RBTC | CFG-02 mapping |
| CNF-33 | Class of every code (BR-9) | As in §5.2, §5.3, §5.4 | RBTC + legal | CFG-02 class field |
| CNF-34 | Brucellosis exception (BR-3) | Physician review; plasma to fractionation only by recorded exception | RBTC | Never applied by the check |
| CNF-35 | Past hepatitis (S6.8) | Physician review (no automatic permanent deferral) | RBTC | CFG-02 mapping |
| CNF-40 | Plain-language wording, Q-02 (BR-2) | Allowed with the official text kept on the signed form | RBTC | CFG-02 texts |
| CNF-41 | Pre-check questions and fasting advice (BR-8) | As in §7.4 | RBTC (fasting wording also a religious adviser) | CFG-02 texts; launch gate (BR-24) |
| OI-08 | `deferral.self_declared_default_days` (BR-13) | [02 §16.6] | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | Parameter |

| # | Product question | Recommended default |
|---|---|---|
| OQ-1 | Add `deferral.self_declared_max_days` to [02 §16.6], and record `self_check.idle_discard_minutes`, `self_check.recheck_prompt_lapse_days` and `self_check.save_requires_health_consent` as product parameters | Yes: 365 days, 30 minutes, 7 days, off |
| OQ-2 | Keep source codes for class B triggers | No: class A only, and only when every trigger is class A |
| OQ-3 | Q-W2's official window is shorter than TD-06a's duration | Ask with the `deferral.after_delivery_months` window; the RBTC confirms under CNF-41 and the gap is added to [01 §7.5] |
| OQ-4 | CFG-07 keys for `deferral: self_declared → withdrawn` | `removed_by_donor` and `replaced_by_new_check` in `record_change` |
| OQ-5 | A "Can I donate?" button and a self-check start code in BOT-01 (BOT-01 BR-26's routing table) | Add both, opening S1 in the mini app, before and after linking |
| OQ-6 | Offer the private block at all | Yes: optional, web and mini app only (BR-11) |
| OQ-7 | PRA-01 keys for the S1 notice and the S11 acknowledgement, absent from PRA-01's MVP seed | Add `notice.self_check` and `declaration.self_deferral` from legal's files; the CFG-06 flag stays off until both are active (BR-24) |
| OQ-8 | Erasing `deferral.self_declared` at account deletion, against [02 §15.1] CS-3 | Erase it: no issuing centre holds it and it decides nothing; the owner of 02-lifecycles adds the exception with ACC-06 |
| OQ-9 | Two self-declared records after a merge (USR-02) | Keep the later end with the union of covered types; end the other with the reason group `duplicate_merged` |
| OQ-10 | OUT-02 call lists and manual asks for self-deferred donors | Show "Paused by the donor until DATE" and make no donation ask until it ends; proposed to OUT-02 |
| OQ-11 | TS-03 on every type in the self-check, although the code names whole blood | Keep the stricter advisory reading; the MoH confirms with CNF-06 |
| OQ-12 | If legal rules that evaluating answers needs written consent (`OD-09`) | Switch the personal result off with the CFG-06 flag and point entry points to PUB-02 until a compliant route exists; evaluating on the person's device is the alternative to assess |
