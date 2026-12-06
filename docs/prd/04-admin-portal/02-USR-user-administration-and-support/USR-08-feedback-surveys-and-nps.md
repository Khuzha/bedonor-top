# USR-08 — Feedback surveys and NPS

| Field | Value |
|---|---|
| Feature ID | USR-08 |
| Portal | Admin Portal |
| Area | User Administration and Support (USR) |
| Priority | V1 |
| Status | Draft |
| Depends on | NTF-01, DNR-04, LCY-01 |
| Related | NTF-02, NTF-03, NTF-04, SHD-08, BOT-02, BOT-03, BOT-04, DPR-02, SAF-01, SAF-05, USR-06, USR-07, TRS-03, RPT-01, ANA-01, ANA-03, CNT-01, CFG-05, CFG-06, CFG-07, PRA-01, PRA-03, PRV-03, PRV-04, GMA-03, DNR-09, LCY-03, CNT-05 |

## 1. Summary

USR-08 asks donors and requesters what giving blood and using Bedonor is like and turns the answers into scores that centres and the operator act on. It runs three surveys [00 §2.16 Survey]: a post-visit survey the day after a visit at which blood was collected, a first-timer follow-up three weeks after a first donation, and a twice-yearly platform NPS for a random sample. Invitations arrive in the Telegram bot with one-tap answers; comments reach the centre without the respondent's name after screening and, when held, review by a support agent [00 P10]. Centre directors [00 P8] get scores and comments weekly; the operator [00 P9] gets regional and national scores, and comment themes feed centre KPIs (RPT-01) and content priorities (CNT-01). DonorSearch runs a post-donation survey (NPS +64 in 2024), NHSBT reports donor NPS as a headline KPI and DRK surveys donors in its app. Service quality drives loyalty (Martín-Santana 2022) and Lifeblood counts 40,000 first-time donors who never return, so the first-timer follow-up measures intention while it can still be acted on (Bagot 2016).

## 2. Goals and non-goals

**Goals**

- G1: ≥20% of bot-delivered post-visit and first-timer invitations and ≥10% of periodic ones answered; reviewed after the first wave.
- G2: a displayable visit score (BR-19) over a rolling three months for ≥80% of enabled centres with ≥300 qualifying visits a quarter.
- G3: zero invitations to excluded people and zero released comments with health content, identifiers or contact data in the monthly audit sample of 200.
- G4: ≥95% of held comments decided within `survey.comment.review_sla_working_days`.

**Non-goals** (owner): complaints and the support inbox (USR-07, USR-06); reaction and illness reports (LCY-01, ELG-04); conversion and post-closure journeys (LCY-03, REQ-08); impact messages (LCY-04); the KPI dashboard and centre league tables (RPT-01, ANA-03); public statistics (PUB-09); templates, preferences, caps and delivery (CFG-05, NTF-02, SHD-08, NTF-01); public reviews of centres; staff surveys.

## 3. Users and roles

| Role | In USR-08 |
|---|---|
| `donor` [00 P1, P2] | Receives post-visit, first-timer and periodic invitations; answers own; switches surveys off (NTF-02) |
| `requester` [00 P3, P4] | Periodic invitations as a requester (BR-23) |
| `support_agent` [00 P10] | Full ([00 §4.6 M42]): reviews held comments, tags themes, escalates, pauses waves; sees who wrote a comment only with a recorded purpose (BR-16) |
| `platform_admin` [00 P9] | Reads scores and released comments (M42); edits settings and the flag ([00 §4.6 M51]); uses content signals ([00 §4.6 M55]) |
| `platform_moderator`, `super_admin`, `compliance_officer` | Read (M42); fraud escalations reach `platform_moderator` (TRS-03); `compliance_officer` handles data-subject requests and audits |
| `centre_admin` [00 P8] | Own centre's feedback page: scores, released comments, read marks, action notes (M42 "own") |
| `centre_moderator`, `centre_coordinator`, `regional_coordinator`, `platform_analyst` | Score tiles in RPT-01 ([00 §4.6 M37]) and aggregates in ANA ([00 §4.6 M59]); never comments ([00 §4.7 SG-11]) |
| Other roles, `guest` | Nothing; hosts and families never learn who was asked or answered ([00 §5.1] MS-3) |

## 4. User stories

1. As a first-time donor [00 P1], I want to say in one tap how my visit went and what would bring me back.
2. As a frequent plasma donor [00 P2], I want to be asked rarely, so that surveys never feel like spam.
3. As a donor, I want my comment to reach the centre without my name unless I ask for contact, so that I can be honest.
4. As a relative whose patient died [00 P3], I want no survey for a long time.
5. As a station director [00 P8], I want weekly scores and comments beside regional and national values, so that I fix waiting and attitudes.
6. As a support agent [00 P10], I want held comments with highlighted matches, so that I decide quickly.

## 5. How it works

### 5.1 Entry points

Bot invitations with buttons (BOT-02) and a mini-app deep link (BOT-04); a home card "Tell us about your visit" (proposed to DPR-02) and the inbox (NTF-04) while an invitation is open; the "Surveys" switch (NTF-02). Staff: Admin Portal → Support → Feedback; Blood Center Portal → KPI dashboard (RPT-01) → "Donor feedback"; Tasks and staff-bot notices (ONB-06).

### 5.2 Main flow: post-visit survey

1. Staff record `attendance.completed` or `attendance.under_collected` [02 §7.1.1] (DNR-04); USR-08 checks BR-1 to BR-6 and schedules one invitation (BR-7).
2. At the due time it re-checks (BR-9) and hands NTF-01 a budgeted `personal` message (BR-8): "Thank you for your visit to CENTRE on DATE. How likely are you to recommend donating blood there to a friend or relative?", buttons 0 to 10 with labelled ends, "The centre sees answers without your name", the BR-13 line and "Stop surveys".
3. A tap saves the score (BR-10); BOT-02 then shows the driver questions one at a time ("Good", "OK", "Poor", "Skip").
4. "Add a comment" waits for one text message (BR-11); "Contact me?" follows a comment (BR-12).
5. The last answer ends it ("Thank you. Your answers help CENTRE improve") with any BR-14 pointer; the comment joins the next weekly batch (BR-17) or is held (BR-15); scores update daily (BR-18).

### 5.3 Alternative flows

- **A. Web and mini app:** the link opens S1, one question per screen, without sign-in (BR-10).
- **B. First-timer follow-up (BR-21, BR-22):** return intention, up to three things that would make returning easier, and "Is there anything you wish you had known before your first donation?"; the end screen links to matching help (reminders in NTF-02, venues in APT-01, teams in GRW-02) and changes nothing for the person.
- **C. Periodic wave (BR-23, BR-24):** "How likely are you to recommend Bedonor to a friend or relative?", the reason and "What should we improve first?".
- **D. Contact me (BR-12), held comment (BR-15, BR-16), no Telegram link (BR-8):** a USR-07 case; review; home card, inbox and, where enabled, an SMS link.

### 5.4 States and transitions

USR-08 owns no machine and adds no state ([00 §5.5] RF-3): invitations, comments and waves carry record values. It reacts to `attendance` outcomes, `donation: verified → reversed` [02 §7.2], the account cascades [02 §15.2] and `request.closed` with `patient_died` [02 §3.3].

| Invitation value | Meaning | Next | Trigger | Side effects |
|---|---|---|---|---|
| `scheduled` | Due time and send-by set | `sent`, `skipped`, `cancelled` | `system` (BR-7, BR-22, BR-24) | None |
| `skipped` | Never sent: `not_eligible`, `report_exists`, `gap_rule`, `budget`, `preference`, `no_destination`, `switch_off`, `send_by_passed` | Terminal | `system` | Analytics only |
| `sent` | Handed to NTF-01 | `answered`, `expired`, `cancelled` | `system` | Home card, inbox item |
| `answered` | Core question answered; changeable in the window | `completed` | respondent, `system` | Counts in scores |
| `completed` | Finished, or closed after an answer (window end, report, cascade, "Stop surveys") | Terminal | respondent, `system` | Card removed |
| `expired` | Window ended unanswered | Terminal | `system` | Card removed |
| `cancelled` | Closed unanswered: `report_exists`, `account_cascade`, `compassionate`, `context_changed`, `preference`, `switch_off` | Terminal | `system`, respondent | Buttons answer "This survey has closed. Thank you." |

Comments: `released` at the next batch, or `held` → `released`, `released_redacted` or `suppressed`, each optionally escalated (BR-16); `released` → `withdrawn` (BR-20); deletion removes them (BR-26). Waves: `planned` → `in_field` → `finished`, or `paused`, `stopped`.

### 5.5 Screens and key UI elements

- **S1 Survey page** (web, mini app): centre name and visit month, one question, progress, large buttons with words, "Skip", "Finish", the BR-13 line; "Not saved — try again" keeps the answer.
- **A1 Feedback overview** (Admin Portal): filters (survey, period, region, centre, site, segment, channel, language); NPS with margin, answers, response rate, trend, drivers, themes; "Not enough answers yet"; CSV of suppressed aggregates.
- **A2 Review queue:** held comments oldest first, SLA timer, highlighted matches, actions, themes; respondent hidden.
- **A3 Waves:** frame, sample, sent and answered per region and segment; "Pause", "Resume", "Stop" with a reason.
- **B1 Donor feedback** (Blood Center Portal): the centre's scores beside regional and national values, drivers, themes, weekly batches with "Mark as read" and action notes; empty state "No feedback yet".

Channel matrix at V1 [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: invitation | Partial: home card, inbox (NTF-04) | Complete | Complete | None; Notify (link) where enabled | None |
| Identification | Invitation link or sign-in (ACC-01) | Linked chat (BOT-01) | Launch data (BOT-04) | Invitation link | None |
| Score and drivers | Complete | Complete (BOT-02) | Complete | Handoff → web | None |
| Comment, contact me | Complete | Comment Complete (BOT-03), else Handoff → mini app; contact Handoff → mini app | Complete | Handoff → web | None |
| Stop surveys | Complete (NTF-02) | Complete | Complete | Partial: STOP ends all budgeted messages | None ([00 §4.7 SG-9]) |
| Recovery | Complete ([02 R-4]) | Complete | Complete | Notify | None |

There is no desk path, so staff cannot administer or steer answers (BR-20).

## 6. Business rules

**Scope**

- **BR-1 Switches.** The CFG-06 flag "Feedback surveys" (proposed, off) must be on for the collecting centre and its region (post-visit, first-timer) or the account's home region (waves), at scheduling and at sending; off stops sending (`switch_off`) and the administrator may also close open invitations. Private plasma centres stay off while CTR-05 keeps them profile-only (`OD-04`). CNT-05 emergency mode skips invitations in its region [00 §2.8 Mass-casualty emergency mode].

**Who is asked**

- **BR-2 Trigger.** Only `attendance.completed` and `attendance.under_collected`, once per attendance however often replayed; other outcomes, GAM-01 self-reports and DNR-07 imports never (OQ-1). Outcomes kept only in a centre's own system never reach Bedonor (`OD-13`).
- **BR-3 Accounts.** `account.active` or `account.locked` with a `telegram_link.linked` chat or a `phone_verification.verified` number ([00 §5.1] MS-5); never another account state ([02 §10.1.2] invariant 6), a dependant profile (DPR-09) or a desk record without an account.
- **BR-4 Exclusions.** Nothing to holders of an active platform role; no periodic invitation to holders of any active centre, hospital or regional role; no post-visit or first-timer survey about a centre where the holder has an active role ([00 §4.7 SG-2], extended) or that centre's do-not-contact flag (DNR-09 BR-24), or after an LCY-01 report or Task, an ELG-04 report, `adverse_reaction.reported` or a class C or permanent deferral following the visit (LCY-01 BR-13, BR-28).
- **BR-5 Compassionate exclusion.** The requester, accepted delegates and family-link invitees (REQ-05) of a request closed with `patient_died` get nothing for `survey.compassionate_exclusion_days`, and their open invitations close at once (`compassionate`) [00 §2.2 Compassionate closure]; other pledged donors are unaffected. A death report cancels everything (DNR-09 BR-21; USR-09).
- **BR-6 Frequency.** Per account: one post-visit invitation per `survey.post_visit.min_gap_days`, one periodic per `survey.periodic.min_gap_months`, one first-timer follow-up ever, and none within `survey.any.min_gap_days` of another invitation except the first-timer follow-up. Ties: first-timer, post-visit, periodic.

**Timing and delivery**

- **BR-7 Post-visit timing.** Due at the end of collection (else the commit) plus `survey.post_visit.delay_hours`; send-by at the end of collection plus `survey.post_visit.send_by_hours`. Outcomes committed later (back-entry, V1 offline sync [02 R-8]) are `skipped` (`send_by_passed`).
- **BR-8 Delivery.** Invitations are `personal` and budgeted in class `promotional` under a new NTF-02 purpose "Surveys" (proposed, on by default) [00 §2.11 Budgeted message]; NTF-01 applies preferences, quiet hours and the contact budget (SHD-08), and an invitation never takes the last free place of `contact_budget.all_classes.max_count` (proposed to SHD-08). SMS goes only while `survey.sms_invitation.enabled` and `sms.budgeted_fallback.promotional` are both on, as a GSM-7 Latin link on the platform line (CFG-05 BR-25). A refusal, or a wait past send-by, is `skipped`.
- **BR-9 Re-check and window.** At sending, outcome, ledger record, account, destination, flags and BR-2 to BR-6 are re-read ([02 R-4]). An invitation is answerable for `survey.response_window_days` (waves: `survey.periodic.window_days`); later taps get "This survey has closed. Thank you." No reminders are sent.

**Answering**

- **BR-10 Answers.** Voluntary; only the core question is required. Each answer is saved as a code when given (scores 0 to 10) and can be changed until the window ends, the last one winning. Buttons work only in the chat linked to the invitation's account; links carry a token for that invitation only and show only the centre name and visit month.
- **BR-11 Comments.** Text only, up to `survey.comment.max_length_chars`; the bot waits `survey.bot_comment_wait_minutes` (BOT-03) and answers photos, voice and stickers "Only text can be saved" without storing them. The field says: "Your comment goes to the centre without your name. Please do not write names, phone numbers or anything about your health."
- **BR-12 Contact me.** Offered after a comment; "Yes" shows who will see name, phone, answers and comment, records the consent text version (PRA-01, PRV-01) and opens a USR-07 case (USR-06 ticket while USR-07 is off); that comment never enters a batch.
- **BR-13 No health questions.** No question asks about symptoms, reactions, health, deferrals, results or a patient. Every post-visit and first-timer invitation and screen carries "Feeling unwell after donating? Tell your centre", linking to LCY-01's problem route (ELG-04 from V1) and the centre phone (ONB-02).

**Screening and review**

- **BR-14 Screening.** Each comment runs SAF-05's detectors (phone numbers, links, payment and "transport money" wording, abusive words), identifier patterns (PINFL, passport and ID card numbers [03 §4], card numbers) and the CFG-05 BR-11 health-term list across scripts (LOC-02); any match holds it. A health match shows at once "It sounds like you may not feel well. Tell your centre here or call PHONE; if you feel very unwell, call EMERGENCY"; a payment match shows SAF-01's scam warning with "Report" (SAF-02).
- **BR-15 Review.** Within `survey.comment.review_sla_working_days` a `support_agent` releases a held comment, releases it redacted ("[removed]" replaces the matches and the original is destroyed at commit) or suppresses it with a code of the proposed CFG-07 family `survey_comment_suppression` (`personal_data`, `health_content`, `abusive`, `spam_or_unrelated`, `other`); any decision may add an escalation (BR-16). Released comments carry one to three themes (section 7), suggested by keywords and confirmed on held ones; `survey.comment.qa_sample_count` released comments per language are checked weekly.
- **BR-16 Escalation.** Fraud or money demands → a TRS-03 item with the account link, inside the platform; hygiene, safety or conduct concerns → an immediate "service alert" Task to the centre's `centre_admin` without identity; health content → one system-sent pointer message to the respondent (OQ-2). Opening the identity behind a comment needs a recorded purpose and is audited.
- **BR-17 Release.** Every `survey.comment.release_weekday` at `survey.comment.release_time` the previous week's released comments reach the centre with survey, visit month, themes and site; the site reads "not shown" if it had fewer than `disclosure.min_cell_size_count` qualifying visits that month (GMA-03 BR-16). Visit date, donation type and first-time status never appear. `centre_admin` marks comments read and adds internal action notes that respondents never see. A closed centre's comments stay with the platform.

**Scores**

- **BR-18 Formulas.** NPS = 100 × (P − D), an integer from −100 to 100, where P and D are the shares answering 9-10 and 0-6; margin 1.96 × 100 × √((P + D − (P − D)²) / n). Driver score = share of "Good" among Good, OK and Poor; return intention = share of "Definitely" or "Probably"; response rate = answered ÷ sent. Recomputed daily by month, quarter and rolling three and twelve months.
- **BR-19 Display.** A score shows only when n ≥ `survey.score.min_responses_count`, never set below `disclosure.min_cell_size_count` (K); counts below K read "fewer than K" with ANA-01 BR-20's secondary suppression. Breakdowns (site, donation type, first-time, replacement visit, channel, language) follow the same rule, else "Not enough answers yet".
- **BR-20 Integrity.** Responses whose attendance was reversed or moved to another person leave the scores and their comments are `withdrawn`. Centres never learn who was invited or answered. A month-on-month move of `survey.anomaly.nps_shift_percent` or more, with n at or above the display threshold, opens a review Task for `support_agent` and `platform_admin`, never an automatic action; asking donors for a given score is barred by the platform terms (proposed to PRA-03).

**First-timer follow-up**

- **BR-21 First-time donor.** The attendance created the donor's first `donation.verified` record and no earlier donation was declared [00 §2.1 First-time donor]. Under-collected visits count, with "visit" wording; a reversal cancels an unsent follow-up.
- **BR-22 Timing.** Due at `survey.first_timer.send_time` on the later of the visit date plus `survey.first_timer.follow_up_day` days and the first day after the `aftercare.illness_report_window_days` window [01 §14.4], so the follow-up never overlaps LCY-01 reporting; send-by `survey.first_timer.send_by_days` later.

**Periodic waves**

- **BR-23 Frames.** One segment per account per wave, in this order: requesters whose last request ended (`request.fulfilled`, `request.expired`, `request.closed`, `request.cancelled`) at least `survey.periodic.requester_min_days_after_end` days earlier, with none in `request.pending_moderation`, `request.active`, `request.partially_covered` or `request.covered`; recent donors (last verified donation within `eligibility.lapsed_after_months` [01 §4.1]); lapsed donors; prospective donors registered at least `survey.periodic.min_account_age_days` earlier. BR-3 to BR-6 apply.
- **BR-24 Sampling and control.** A wave opens on the first Tuesday of each month in `survey.periodic.wave_months`, or the first Tuesday after the CFG-03 Ramadan period if that Tuesday falls inside it. Per region and segment the sample is `survey.periodic.target_responses_count` divided by the previous wave's response rate in that cell (first wave: `survey.periodic.assumed_response_percent`), capped by the frame, drawn at random and spread over `survey.periodic.send_days` working days within `survey.periodic.send_hours`. `support_agent` pauses, resumes or stops a wave with a reason; `platform_admin` holds the CFG-06 kill switch.

**Outputs and rights**

- **BR-25 Outputs.** Centre scores feed RPT-01's tile; regional and national scores go to ANA-01 and ANA-03 as metrics (proposed); a monthly content-signals report (themes by language, released first-timer comments) goes to CNT-01 editors. No survey figure is public at V1 (OQ-5) and comments are never exported in bulk.
- **BR-26 Rights and retention.** Answers are part of access and export requests (PRA-02). "Stop surveys" closes the open invitation (`cancelled` with `preference`, or `completed` if already answered), stops future ones and keeps past answers. Account deletion deletes comments and de-links answers [00 §2.12 Anonymisation]; answers are de-linked after `survey.response.link_retention_days` and comments deleted after `survey.comment.retention_days` (PRV-04).

Parameters (proposed, registered under CFG-05 BR-28):

| Parameter | Default | Who can change |
|---|---|---|
| `survey.post_visit.delay_hours`, `.send_by_hours`, `.min_gap_days`; `survey.any.min_gap_days` | 24; 72; 90; 30 | `platform_admin` with a checker (CFG-05 BR-14) |
| `survey.response_window_days`; `survey.periodic.window_days` | 7; 14 | Same |
| `survey.first_timer.follow_up_day`, `.send_time`, `.send_by_days` | 21; 11:00; 3 | Same |
| `survey.periodic.wave_months`, `.min_gap_months`, `.send_days`, `.send_hours` | April and October; 12; 5; 10:00 to 18:00 | Same |
| `survey.periodic.target_responses_count`, `.assumed_response_percent`, `.min_account_age_days`, `.requester_min_days_after_end` | 200 per region and segment; 15; 30; 30 | Same |
| `survey.score.min_responses_count`; `survey.anomaly.nps_shift_percent` | 30; 20 | Same |
| `survey.comment.max_length_chars`, `.review_sla_working_days`, `.qa_sample_count`, `.release_weekday`, `.release_time`; `survey.bot_comment_wait_minutes` | 500; 2; 20; Monday; 09:00; 30 | Same |
| `survey.compassionate_exclusion_days`; `survey.comment.retention_days`; `survey.response.link_retention_days` | 365; 730; 400 | Same, with `compliance_officer` |
| `survey.sms_invitation.enabled` | Off | Same |
| CFG-06 flag "Feedback surveys" | Off per region and centre | `platform_admin` |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Survey definition | Key (`post_visit`, `first_timer_follow_up`, `periodic_nps`), version, questions (code, type, required, options, condition), effective date | Yes | Seeded [00 §2.15 Seeded configuration]; texts in LOC-03, translated in CFG-04 | Not personal; structure changes by release after product and legal review |
| Invitation | Survey version, account, context (attendance, first donation, or wave and segment), due, send-by, sent, window end, value, reason, NTF-01 reference | Yes | BR-2 to BR-9 | Personal; `support_agent` with a purpose |
| Context snapshot | Centre, site or session with event code (SHD-07), region, donation type, first-time, replacement visit (SHD-06), planned visit, language, channel | Yes | Taken at scheduling | Personal while linked; aggregates otherwise |
| Answer | Question code, value (0-10 or up to three option codes), time, channel, changed flag | Core only | BR-10 | Personal, not health data |
| Comment | Text, language and script, screening flags, value, decision code, reviewer, themes, batch, action note (up to 500 characters) | No | BR-11, BR-14 to BR-17 | De-identified for centres |
| Contact me | Yes or no, consent text version, case reference | No | BR-12 | Identified, to USR-07 |
| Wave | Months; frame, sample, sent, answered per region and segment; value; pause or stop reason | Yes | BR-23, BR-24 | Aggregates |

Seeded question sets, version 1:

- **Post-visit:** visit NPS (required); drivers "Waiting time", "Staff courtesy and care", "Explanations about what would happen", "Cleanliness and comfort of the venue" and, only for visits that served an appointment, walk-in intent or pledge visit, "Planning your visit with Bedonor"; comment; contact me.
- **First-timer:** return intention (Definitely, Probably, Not sure, Probably not, Definitely not; required); up to three enablers (suitable hours, a closer venue, a reminder when I can donate again, coming with friends or colleagues, shorter waiting, more information, nothing — I will come back, other); "wish I had known" comment; contact me.
- **Periodic:** platform NPS (required); reason; "What should we improve first?" (finding where and when to donate, booking and reminders, blood requests, the Telegram bot, recognition, language and clarity, something else).
- **Themes:** waiting, staff attitude, information, venue and hygiene, hours and location, booking and reminders, bot and app, documents, refreshments, recognition, requests, other.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Outcome corrected to a non-qualifying outcome | Unsent: `cancelled` (`context_changed`); answered: kept, the visit happened |
| 2 | `donation: verified → reversed`, or attendance moved to another person ([02 §7.1.2] invariant 7) | Wrong person's invitation cancelled, answers out of scores, comment `withdrawn`; the right person invited if before send-by |
| 3 | LCY-01 report while the survey is open | Unanswered: `cancelled` (`report_exists`); answered: closed as `completed`, answers kept |
| 4 | Plasma donor every two weeks; two centres in one week | First qualifying visit only (BR-6) |
| 5 | Budget full or one all-classes place left; quiet hours | `skipped` (`budget`); held by NTF-01, `skipped` past send-by |
| 6 | Bot blocked mid-survey; dormant number without chat | Continue from the inbox; dormant numbers get only public content ([02 §10.2.4]), so `skipped` (`no_destination`) at send-by |
| 7 | Suspension, deletion request, merge or death in the window | Cascade ([02 §15.2]): unanswered invitations `cancelled` (`account_cascade`), answered ones closed; a merge moves records to the survivor and recomputes gaps |
| 8 | Double tap; bot and web at once; mis-tapped score | Last committed answer wins, one response; changeable in the window |
| 9 | Comment names a nurse, a patient or a phone | Staff names allowed; patient names and numbers held and redacted |
| 10 | "I fainted at home" | Held; pointer at once; redacted or suppressed; one pointer message; no identity to the centre |
| 11 | "The registrar asked me for money" | Held; TRS-03 item; de-identified service alert |
| 12 | Comment in Karakalpak, Tajik or mixed scripts | Stored as written; theme "other" if unreadable; searchable across scripts |
| 13 | Small hospital blood department | Scores hidden below the threshold, rolling twelve months offered; site hidden on comments |
| 14 | Mobile session or drive (SHD-07) | Counted for the centre and event code; hosts see nothing (OQ-6) |
| 15 | Replacement donor | Surveyed like anyone; nothing about the patient; compassionate exclusion only for family |
| 16 | Centre urges donors to give tens | Anomaly Task (BR-20) |
| 17 | Centre suspended or closed after the visit | Survey still sent; a closed centre's comments stay with the platform |
| 18 | Wave paused for an incident | Unsent invitations wait; after the wave's end `skipped` |
| 19 | Respondent deletes the account | Comments deleted, answers de-linked; aggregates unchanged |

**Offline and low-literacy** [00 §5.2]

- **OL-1 No connection:** nothing works offline; an open invitation waits in the inbox until its window ends.
- **OL-2 No smartphone:** an SMS link only where enabled, otherwise not surveyed and counted as a coverage gap (section 12); the desk never collects answers.
- **OL-3 Shared phone:** invitations reveal only a centre visit [03 U5]; answers are never shown back; PIN lock (ACC-05).
- **OL-4 Low literacy:** one question per message, labelled scale ends, icons with words, "Skip"; plain language (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru; Karakalpak and donor English with LOC-04; SMS in GSM-7 Latin.
- **OL-6 Data cost:** text only, no images.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing |
|---|---|---|---|---|---|---|
| Post-visit invitation | BR-7 | Donor | `personal` | B (`promotional`) | Bot; inbox; SMS link if enabled | BR-7 to BR-9 |
| First-timer invitation | BR-22 | Donor | `personal` | B (`promotional`) | Same | BR-22 |
| Periodic invitation | BR-24 | Sampled account | `personal` | B (`promotional`) | Bot; inbox | BR-24 |
| Health pointer | BR-16 | Respondent | `personal` | T | Bot, SMS fallback | Once per invitation |
| Feedback batch ready | BR-17 | `centre_admin` | `personal`, content behind sign-in | T | Portal notice, staff bot (ONB-06) | Weekly |
| Service alert; anomaly; review overdue | BR-16, BR-20, BR-15 | `centre_admin`; `support_agent`, `platform_admin` | `personal` | T | Portal Task, staff bot | At once |

NTF-03 assigns the keys. **Reads:** DNR-04, SHD-04, SHD-05, SHD-06, SHD-07, REQ-05, LCY-01, ELG-04, DEF-01, DNR-09, ACC-08, NTF-02, SHD-08, CFG-03, CFG-06, CNT-05, ONB-02. **Calls:** NTF-01, BOT-02, BOT-03, BOT-04, NTF-04, DPR-02, SAF-01, SAF-05, USR-06, USR-07, TRS-03, PRV-03. **Called by:** RPT-01, ANA-01, ANA-03, CNT-01, PRA-02.

## 10. Permissions and privacy

- **Rights:** [00 §4.6 M42] as in section 3, tiles under M37, aggregates under M59; nobody answers for another person ([00 §4.7 SG-9]); scope is checked at every action (SG-6).
- **Data classes:** answers and comments are personal data. Health content is not collected but redacted at review, the original destroyed, because health data needs written or electronic-document consent (Personal Data Law ZRU-547 (2019) Art. 25) and falls under medical secrecy (Health Law 265-I Art. 45).

| Flow | Legal basis | Operator (`OD-14` default) |
|---|---|---|
| Invitations | Account terms naming service-quality surveys as a messaging purpose (PRA-01), with the NTF-02 opt-out | Platform operator; Telegram and SMS gateways as processors |
| Answers and comments | Consent given by answering after the survey notice (ZRU-547 Art. 21; form unverified, OQ-4) | Platform operator |
| Visit facts for targeting | As in LCY-01: the centre's record read under PRA-03 (unverified; owner legal) | Platform operator |
| De-identified comments and scores to centres | PRA-03 agreement | Platform operator |
| Contact me | Explicit consent with its text version (PRV-01) | Platform operator; the centre under PRA-03 |

- **Retention:** BR-26; aggregates stay as statistics; PRV-04 schedules it.
- **Audit** (PRV-03): skips and cancellations with reasons, review decisions, every opening of a respondent's identity with its purpose, comment-page openings by any role, wave pauses and stops, escalations; setting changes in CFG-05.

## 11. Localization and regional notes

Working wordings, final through LOC-03 and CFG-04: "How was your visit?" (Tashrifingiz qanday o'tdi? / Как прошёл ваш визит?); "Stop surveys" (So'rovnomalarni to'xtatish / Больше не присылать опросы). Formal "Siz" and "вы", non-emotive ([00 §5.6] WR-10), both scale ends labelled; visit month in words, dates DD.MM.YYYY in Asia/Tashkent ([00 §5.6] WR-7); centre names in the respondent's script (LOC-02). Some donors prefer contact through family or female staff [03 U15], so contact happens only on request. No question asks sex or age.

## 12. Analytics and success metrics

Events, without free text: invitation scheduled, skipped (reason), sent (channel), answered, completed, expired, cancelled (reason); comment submitted (flags), decided (decision, hours), escalated; contact me; wave drawn, paused, finished; batch opened. KPIs: section 2 goals; response rate by survey, channel, language, region and segment; coverage (surveyed ÷ qualifying visits) and the share of visits by donors without a linked chat; visit NPS by centre and driver; platform NPS by segment; first-timer intention against actual return within twelve months (with LCY-03).

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-24).** Given the centre flag switched off before the due time, or CNT-05 emergency mode in the region, then `skipped` (`switch_off`); given a wave month whose first Tuesday falls in the Ramadan period, then the wave opens on the first Tuesday after it.
2. **AC-2 (BR-2).** Given `attendance.completed` replayed twice, then one invitation; given `attendance.deferred_at_screening`, a GAM-01 self-report or a DNR-07 import, then none.
3. **AC-3 (BR-3, BR-4).** Given a `suspended` account, a dependant profile, a `support_agent`, a registrar of the collecting centre or that centre's do-not-contact flag, then nothing is sent; given an LCY-01 report before sending, then `skipped` (`report_exists`), and after sending an unanswered invitation is `cancelled`.
4. **AC-4 (BR-5).** Given a request closed with `patient_died`, then the requester's open invitation closes at once and nothing reaches the requester, delegates or family invitees for `survey.compassionate_exclusion_days`; a pledged donor outside the family keeps theirs.
5. **AC-5 (BR-6, edge 4).** Given a post-visit invitation inside `survey.post_visit.min_gap_days`, then a new qualifying visit is `skipped` (`gap_rule`); given a periodic invitation inside `survey.any.min_gap_days`, then a first donation still gets its follow-up.
6. **AC-6 (BR-7, BR-9).** Given collection ending at 10:00 on 03.03.2027, then the invitation is due at 10:00 plus `survey.post_visit.delay_hours`; a back-entry after send-by is `skipped` (`send_by_passed`); a tap after the window gets the closed message; no reminder is ever sent.
7. **AC-7 (BR-8, edges 5, 6).** Given one free all-classes place, then `skipped` (`budget`); given a due time at 23:00, then it waits for `quiet_hours.end_time`; given no linked chat and SMS invitations off, then no SMS and the home card shows; given a dormant number without chat, then `skipped` (`no_destination`) at send-by.
8. **AC-8 (BR-10, edge 8).** Given a score of 3 changed to 8 in the window, then 8 counts; a callback from another chat or a forged token is refused; simultaneous bot and web answers leave one response.
9. **AC-9 (BR-11, BR-12).** Given a voice message while the bot waits for a comment, then "Only text can be saved" and nothing is stored; given "Contact me — Yes", then the consent version is recorded, a USR-07 case holds identity and comment, and no batch contains it.
10. **AC-10 (BR-13).** Given any survey version, when released, then no question mentions symptoms, health, deferral, results or a patient, and every post-visit and first-timer screen shows the unwell link.
11. **AC-11 (BR-14, edges 9, 10).** Given a comment with "+998 90 123 45 67" or "I fainted at home", then it is `held`, the health pointer shows at once for the second, and neither enters a batch before a decision.
12. **AC-12 (BR-15, BR-16, edge 11).** Given "release redacted", then the centre sees "[removed]" and the original no longer exists; given a money demand escalated, then the TRS-03 item has the account link and the `centre_admin` Task has none; opening an identity without a purpose is refused.
13. **AC-13 (BR-17, edges 12, 13).** Given comments for 01.03.2027 to 07.03.2027, then they appear on 08.03.2027 at 09:00 labelled "March 2027" with themes; a site under K visits that month shows "site not shown"; no visit date or donation type appears; a uz-Cyrl comment is found by a Latin search; notes stay internal.
14. **AC-14 (BR-18, BR-19).** Given 40 answers with 24 promoters, 10 passives and 6 detractors, then NPS is 45 ± 23; given 25 answers, then "Not enough answers yet" with the count; given 6 answers and K = 10, then the count reads "fewer than 10".
15. **AC-15 (BR-20, edges 2, 16).** Given an attendance moved to another person after an answer, then the response leaves the scores and its comment is `withdrawn`; given a centre NPS moving from 20 to 55 with n above the display threshold, then a review Task opens and nothing changes for the centre.
16. **AC-16 (BR-21, BR-22).** Given a first donation recorded `under_collected`, then the follow-up is due at `survey.first_timer.send_time` on the later BR-22 date and says "visit"; a donor who declared earlier donations gets none; a reversal before sending cancels it.
17. **AC-17 (BR-23, BR-24, edge 18).** Given an account that is a requester whose request ended long enough ago and a recent donor, then it is sampled only as a requester; an account with a live request is in no frame; given a 10% response rate last wave, then the cell's sample is 2,000 capped by the frame; a wave resumed after its end leaves unsent invitations `skipped`.
18. **AC-18 (BR-25, edges 14, 17).** Given centre scores, then RPT-01 shows the rolling-three-month visit NPS with its count and no public page shows a survey figure; a drive visit counts for the centre and event and its host sees nothing; a closed centre's comments reach only A2.
19. **AC-19 (BR-26, edges 7, 19).** Given "Stop surveys" before any answer, then the invitation is `cancelled` (`preference`), after the score it closes as `completed` with the score kept, and the purpose is off either way; given account deletion, then comments are deleted and answers de-linked with aggregates unchanged; given a merge, then responses move to the survivor.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Surveys at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Per-centre CFG-06 flag following CTR-05 |
| `OD-12` | Response terms of contact-me cases (BR-12) | Configurable SLAs seeded with NHSBT-style values | Legal | USR-07 settings |
| `OD-13` | Which centres produce triggers (BR-2) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Triggers follow outcomes recorded on Bedonor; integrations (OPS-03) add others |
| `OD-14` | Operator of survey data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-65 | First-timer timing (BR-22) | 14 days; check on day 3 | RBTC | Rule-profile parameter |

1. **OQ-1** Survey visits ending `attendance.deferred_at_screening` (class A only), `aborted` or `samples_only`? Recommended: not at V1; revisit with DEF-01 and DNR-05 data. Owner: product with the RBTC and `compliance_officer`.
2. **OQ-2** Forward health-flagged comments with identity to the collecting centre's physicians? Recommended: no; point the donor to LCY-01 or ELG-04. Owner: RBTC with legal.
3. **OQ-3** Keep invitations in class `promotional` with the last-place rule, or give surveys their own budget class? Recommended: `promotional`. Owner: SHD-08 author.
4. **OQ-4** Is answering after a notice valid consent under ZRU-547, or is a separate opt-in [00 §2.12 Opt-in] needed? Recommended: notice plus answering. Owner: legal.
5. **OQ-5** Publish centre scores (PUB-03) or the national NPS (PUB-09)? Recommended: never centre scores at V1; the national NPS decided in PUB-09. Owner: product with the RBTC.
6. **OQ-6** Give drive hosts an aggregate satisfaction figure (DRV-05)? Recommended: not at V1. Owner: DRV-05 author.
7. **OQ-7** Enable SMS invitations for donors without Telegram? Recommended: off until coverage data show bias; promotional SMS templates need gateway approval [03 U6]. Owner: product with finance.
8. **OQ-8** Homes for the `survey.*` settings (CFG-05), the "Surveys" purpose (NTF-02), the home card (DPR-02) and the `survey_comment_suppression` family (CFG-07)? Recommended: as proposed here. Owners: those features' authors.
9. **OQ-9** A "what stopped you" survey for first-timers who become lapsed? Recommended: V2, designed with LCY-03. Owner: product.
