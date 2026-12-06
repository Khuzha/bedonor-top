# DPR-02 — Status-driven home dashboard

| Field | Value |
|---|---|
| Feature ID | DPR-02 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Donor Profile and Home (DPR) |
| Priority | MVP |
| Status | Draft |
| Depends on | DPR-01, RUL-02 |
| Related | Built on it: APT-07, BOT-04. Readers of `donor_status`: RSP-01, RSP-03, RSP-05, RSP-06, APT-01, APT-02, NTF-05, SHD-08, OUT-01, OUT-02, LCY-02, DNR-01, DNR-09, GAM-06, LCY-04, ELG-01. Inputs: SHD-05, DEF-01, ELG-01, ACC-01, ACC-03, ACC-05, RSP-06, SHD-01, SHD-02, SHD-03, ONB-03, ONB-05, CFG-03, CFG-06, PRV-01. Cards and actions it hosts: LCY-01, LCY-02, GAM-02, GAM-03, GAM-06, GAM-07, STK-02, RSP-02, REQ-03, CNT-01, CNT-02, DPR-03, DPR-04, DPR-05, APT-01, APT-02, APT-03, APT-04, RSP-03. Controls: NTF-01, NTF-03, PRV-03, LOC-01, LOC-03, ACC-06, USR-04. V1: DPR-07, DEF-02, ELG-05, GAM-04, LCY-04, GRW-01, GRW-06, ELG-03, CNT-03, OUT-03, SAF-04, DPR-09, NTF-04, PUB-06, BOT-03, OUT-04, LCY-03; V2: BOT-06 |

## 1. Summary

DPR-02 is the donor's home on the web portal and in the Telegram mini app, and the owner of the composite donor status `donor_status` [02 §8.1] that matching, booking, segments, the staff record and the deferral notices also read. The home answers three questions on one screen: can I donate, from when for each donation type, and what should I do next. Its headline follows the state the donor may see: ready for a first donation, eligible now, waiting period with a countdown per donation type, paused by the donor, deferred (shown neutrally until step-up) or past the upper age. Below it sit the next walk-in intent, appointment or pledge visit with a countdown and, on the day, the map and the QR code; the after-donation card; needs near the donor from the published need levels; badges to claim; regular-donor status with the tier and Faxriy progress widgets; and one next recommended action. From V1 it adds "results pending" and "plasma return due". It serves [00 P1], who needs a first-visit path and a reason to come back, [00 P2], who wants honest dates and few messages, and [00 P4], who manages a request while donating. DRK's dashboard adapts to "just donated / waiting period / eligible", NHS Give Blood's home shows the next date, blood group and next appointment with a map, the Japanese Red Cross and Lifeblood show a next-eligible countdown, the American Red Cross a next-appointment countdown, and DonorSearch combines planned donations, a next-date calculator, honorary-donor progress and centre needs; the American Red Cross kept promoting to a deferred donor, which this home never does (research reports national-services, nhs-give-blood, american-red-cross, donorsearch).

## 2. Goals and non-goals

- **Goals:**
  - G1 Consistency: in the monthly sample audit, 100% of dates on the home equal the dates APT-07 and APT-02 validate for the same donor and type under the national rule profile.
  - G2 Privacy: zero home renders that show an untold deferral, any deferral reason, code or category, deferral wording for a waiting period, or `health` content without a valid step-up (monthly audit of analytics events and scripted checks).
  - G3 Activation: at least 35% of donors whose home first opens in `donor_status.prospective` declare a walk-in intent or book within 30 days of completing the profile.
  - G4 Return: at least 40% of donors whose donor-visible status enters `donor_status.eligible` have a plan or an attendance within 30 days (shared with LCY-02 G4).
  - G5 Reliability: the status card is readable within 3 seconds for 75% of home opens on mobile networks; "Status unavailable" appears on fewer than 0.5% of home views.
- **Non-goals** (owner in brackets): next-eligible dates and their computation (RUL-02); deferral records, deferral notices and the status screen "My donation status" with its wording (DEF-01, LCY-02); interval-end, eligible-again and reminder messages (LCY-02); the self-check and self-deferrals (ELG-01); planning, booking, changing, cancelling and reminders (APT-07, APT-02, APT-03, APT-04); pledges (RSP-03); the venue finder (APT-01); the profile, group display and group conflicts (DPR-01); the donor card (DPR-03); history and documents (DPR-04); the blood-group reveal (DPR-05); recognition rules and their own screens (GAM-02, GAM-03, GAM-06, GAM-07); need levels (STK-02); the needs feed (RSP-02); the requester dashboard (REQ-03); banners (CNT-02); post-visit messages (LCY-01); the public home (PUB-01); the staff donor record (DNR-09); the mini-app shell and its sign-in (BOT-04); the inbox (NTF-04, V1); chat dialogues (BOT-03, V1); health results (DPR-07, V1); plasma recall (ELG-05, V1).

## 3. Users and roles

| Role | What the role does in DPR-02 | Basis |
|---|---|---|
| `donor` | Own home: status, per-type dates, plans, cards and the primary action; identity level 0 suffices | [00 §4.6 M08] own; plan actions are M06 inside APT-02, APT-03, APT-07 |
| Account holder without a donor profile (for example a `requester`) | Reduced home: "Become a donor", own requests, the self-check (BR-25) | [00 §4.1] rule 9 |
| `family_proxy` (V1) | The home of each dependant (BR-33) | [00 §4.6 M10] |
| Centre roles (`centre_registrar`, `centre_nurse`, `centre_physician` and the others) | No access to the home; status and hard dates in DNR-09 within PRV-02 scope | M08 none; M15 |
| `support_agent` | No access; never sees `donor_status` (USR-01 BR-16); points callers to the home or the centre | M08 none |
| `platform_moderator`, `compliance_officer`, `platform_analyst` | No access to the home; `compliance_officer` reads the status audit through OPS-01 (V1); `platform_analyst` sees only the aggregates of section 12 | M08 none; [00 §4.7] SG-11 |
| `platform_admin` | Changes the `donor_home.*` parameters by configuration release | Section 6 |
| `system` | Derives and recomputes `donor_status`, writes its audit, sends the age-limit thank-you | [02 §1.3] |

Personas: [00 P1], [00 P2], [00 P4]; [00 P6] and [00 P7] through DNR-09; [00 P10] through USR-06. A `guest` sees the public home (PUB-01), never this one.

## 4. User stories

1. As a first-time donor [00 P1], I want the home to say I can come, what to bring and where, so that I plan my first visit in one tap.
2. As a student [00 P1], I want a countdown per donation type after I donate, so that I know when whole blood and plasma are possible again.
3. As a regular donor [00 P2], I want my next date, my regular-donor end date and my Faxriy progress on one screen, so that I plan around school holidays.
4. As a donor on the day of my visit, I want the address, a map, the hours and my QR code at the top, so that I find the station and check in quickly.
5. As a mother managing a request for her child [00 P4], I want my request's progress on my home even while I cannot donate, without asks to donate.
6. As a donor sent home with a cold, I want nothing medical on the home until I enter my PIN, because my family uses my phone.
7. As a donor past the upper donation age, I want to be thanked and to keep my history and recognition, not to be asked to donate.
8. As a donor with little mobile data, I want a text-first home that loads maps only when I need them.
9. As a centre physician [00 P7], I want nothing on a donor's home to hint at a deferral I have not discussed with them.
10. As a support agent [00 P10], I want to tell a caller where to find their dates without seeing them myself.
11. Unhappy paths: the status cannot be computed; a plan was cancelled by the centre; my region has no connected centre; the home said "You can donate" but the physician defers me on the day.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| Sign-in on the web (ACC-01, ACC-02): the default landing page of the Donor and Recipient Portal | Home |
| Telegram: "Open Bedonor" in the linked menu (BOT-01 B11), the menu button and bot deep links without another target (BOT-04) | Home in the mini app |
| Completion of DPR-01 setup (DPR-01 main flow step 5) | Home, offering DPR-01 step 4 |
| "Home" in the portal navigation; "Back to home" after a plan, claim or check | Home |
| From V1, the dependant switcher (DPR-09) | The dependant's home |

### 5.2 Main flow

1. The donor opens the home. The session (ACC-01, ACC-02) or the mini app's launch data (BOT-04) identifies the account; BR-25 checks the account state and the profile.
2. DPR-02 reads the donor-visible status and its flags (BR-3) for the status types (BR-2), with each type's hard and soft dates from RUL-02 (BR-4).
3. It reads the donor's open plans (APT-02, APT-07, RSP-03) and any open attendance (DNR-04), and asks each card owner for its card (BR-16).
4. It composes the zones in the order of BR-17, hides `health` content without a valid step-up (BR-8) and picks one primary action (BR-23).
5. The status card renders first; the other cards load and fail independently (BR-31).
6. The donor acts. A primary or card action opens its owner's flow pre-filled; the owner re-checks at commit ([02 R-4]); the home reloads on return.
7. In the background every input change and the 00:00 run recompute `donor_status` for all readers (BR-1); the first entry into `donor_status.age_limit_reached` sends the thank-you (BR-27).

### 5.3 Alternative flows

- **A1 First donation.** In `donor_status.prospective` the status card carries the first-visit guide (S5) and "Plan your first visit". After `attendance.completed` the status becomes `waiting_period`, LCY-01's card appears and, while DPR-05's reveal is pending, the blood-group tile says "Your blood group is ready".
- **A2 Between donations.** `waiting_period` shows the per-type countdown; within `walk_in_intent.planning_horizon_days` of the first date the primary action becomes "Plan for DATE".
- **A3 Plan day.** With `walk_in_intent.expected_today`, or an appointment or pledge visit dated today, the plan card leads with "Show my QR", the map and the site's hours (BR-13); during the visit it reads "Your visit is in progress" (BR-15).
- **A4 Self-deferral.** In `donor_status.self_deferred` the status card is ELG-01's pause card; planning stays possible and is flagged "verify at desk" by its owners.
- **A5 Centre deferral.** In `temporarily_deferred`, `deferred_pending_review` or `permanently_deferred` the headline is "Open your donation status"; after step-up one planning line shows (BR-9); "Details" opens LCY-02 S1.
- **A6 Untold deferral.** The home renders as if the record did not exist (BR-10); a plan attempt gets only "Please contact your centre" from LCY-02 BR-8 at commit.
- **A7 Upper age.** The flag `age_approval_needed` adds "Physician approval at the desk" (BR-7); `age_limit_reached` turns the home into the thank-you home (S6) and sends one message (BR-27).
- **A8 Reduced and restricted homes.** No donor profile, incomplete profile, waitlisted region and restricted account states follow BR-25.
- **A9 Telegram.** The bot has no home at MVP; "Open Bedonor" opens the mini app; a Telegram launch is not a step-up, so `health` content asks for the PIN (BR-26).
- **A10 No connection.** The last home without `health` content, labelled with its time, and the offline QR card (BR-30).
- **A11 No smartphone.** The registrar reads the hard dates in DNR-09 and may create an intent (SCH-03); the LCY-02 interval-end SMS carries the date.
- **A12 Proxy (V1).** BR-33.

### 5.4 States and transitions

DPR-02 owns `donor_status` [02 §8.1] and adds no state, flag or transition ([00 §5.5] RF-3). Meanings, transitions and headline precedence are those of [02 §8.1] and [02 §8.2]; the table adds what the home does in each state.

| State | Meaning | Allowed transitions | Who/what triggers | DPR-02 side effects |
|---|---|---|---|---|
| `donor_status.prospective` | No verified donation yet [02 §8.1.1] | As [02 §8.1.1] | `system`, on inputs from `centre_registrar` and `centre_nurse` (DNR-04), `centre_physician` and `centre_lab` (DEF-01), `donor` (ELG-01, GAM-01, RSP-06) and dates | "Ready for your first donation"; S5; "Plan your first visit" |
| `donor_status.eligible` | At least one status type possible today | As [02 §8.1.1] | As above | "You can donate"; "Plan a visit" |
| `donor_status.waiting_period` | Only intervals, caps or a plasma break hold every status type | As [02 §8.1.1] | As above | "Next donation from DATE" with countdown; never a deferral word |
| `donor_status.self_deferred` | The donor's own pause | As [02 §8.1.1] | As above | ELG-01 S12 as the status card; "Check again" |
| `donor_status.temporarily_deferred`, `.deferred_pending_review` | A centre deferral blocks every status type | As [02 §8.1.1] | As above | Shown only once told (BR-3); neutral headline; BR-9 line after step-up; needs card replaced (BR-18) |
| `donor_status.permanently_deferred` | Permanent deferral, always class C | As [02 §8.1.1] | As above | As above; no self-check and no plan action |
| `donor_status.age_limit_reached` | Past the upper donation age | As [02 §8.1.1] | `system` (birthday, date-of-birth correction, rule-profile change) | S6; message (BR-27); later plans released through their owners |
| Flags `soft_dates`, `first_time`, `lapsed`, `age_approval_needed` | [02 §8.1.1] | — | `system` | Lines of BR-6 and BR-7 |
| Flags `review_before_next_donation`, `contact_restricted`, `pledge_restricted` | [02 §8.1.1] | — | `system` | Nothing on the home, except SAF-04's banner and plan limits for `pledge_restricted` from V1 (BR-32) |

The home also reads, without owning them: `appointment.*`, `walk_in_intent.*` and `pledge.*` [02 §6], [02 §4]; `attendance.*` [02 §7.1]; the flag `deferral.donor_informed` [02 §8.3]; `badge_award.earned` [02 §12.1]; `need_level.*` [02 §14.1]; `request.*` [02 §3.1]; `account.*` [02 §10.1] and `identity_level.*` [02 §8.4]; from V1 the flag `plasma_held` of `donation_processing` [02 §7.3].

### 5.5 Screens and key UI elements

- **S1 Home.** Greeting with the given name ("Salom, Jasur"); the zones of BR-17; a quick-action row "My card" (DPR-03), "Find a venue" (APT-01), "History" (DPR-04), "Profile" (DPR-01). Loading shows placeholders, never zeros, a colour or "You can donate".
- **S2 Status card.** Headline (BR-5); "The centre physician decides on the day"; one line per status type (BR-6); flag lines (BR-7); the primary action (BR-23); "See all dates" opening LCY-02 S1. Error: "Status unavailable. Try again".
- **S3 Plan card.** Kind and date line, countdown, site, address, landmark and hours, donation type, "Please confirm" or "Confirmed", "Verify at desk"; actions "Show my QR", "Directions", "Show map", "Call", "Change", "Cancel", "Add to calendar"; "N more plans" (BR-11 to BR-15).
- **S4 My plans.** Every open plan in date order with the S3 content and actions; empty state "No plans yet" with the primary action.
- **S5 First-visit guide** (in `prospective`; linked from the lapsed line). Four steps from the CNT-01 first-visit article: check you can donate (ELG-01); choose a place and day (APT-01); bring your identity document (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12; [01 §15]); prepare as [01 §15] advises. "What you get": your blood group after the first visit (DPR-05) and release from work or study on the examination and donation days (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 20; Labor Code ZRU-798 Art. 283; the employer certificate in DPR-06 from V1).
- **S6 Thank-you home** (`age_limit_reached`). "Thank you for your donations" and "Under the current donor age rules you can no longer donate blood", with history, documents and recognition and "Other ways to help" (CNT-01 content on PUB-01). A donor with no verified donation sees only the age line and "Other ways to help".
- **S7 Reduced homes.** No donor profile, incomplete profile, waitlisted region (BR-25).

Cards (BR-16; zone letters from BR-17):

| Card | Content owner | Shown when | Class | From |
|---|---|---|---|---|
| A Announcements strip | CNT-02 (BR-9, BR-10 there); CNT-03 and OUT-03 levels from V1 | Live items for the account's regions | `public` | MVP |
| A Account banners | ACC-05 (dormant or foreign-marked number), ACC-06 (pending deletion), ACC-03 (identity review); SAF-04 cooling-off from V1 | The condition holds | `personal` | MVP; V1 |
| B Status card | DPR-02; LCY-02 wording; ELG-01 S12 in `self_deferred` | A complete profile | `personal`; deferral line `health` | MVP |
| C Plan card | DPR-02 from APT-02, APT-07, RSP-03 | An open plan (BR-11) | `personal` | MVP |
| C Your requests | REQ-03 | BR-21 | `personal` | MVP |
| D After your donation | LCY-01 S1 and S2 | From `attendance.completed` or `attendance.under_collected` until LCY-01's window closes (LCY-01 BR-17) | `personal` | MVP |
| D Badges to claim | GAM-03 | `badge_award.earned` awards exist (BR-19) | `personal`; group-revealing badges `health` | MVP |
| D or F Blood-group tile | DPR-01 (BR-24, BR-36 there), DPR-05 | A complete profile; in zone D while DPR-05's reveal is pending | `health` | MVP |
| D Results pending | DPR-02 under [02 §7.3.2] invariant 3; DPR-07 | BR-32 | `personal` | V1 |
| D Plasma return due | ELG-05 ([01 §9.3] R-QUA-03) | `plasma_held` with the retest window open | `health` | V1 |
| D Award waiting | GAM-04 | GAM-04's home card | `personal` | V1 |
| E Needs near you, or Other ways to help | STK-02, RSP-02, CNT-01 | BR-18 | `public`; group highlight `health` | MVP |
| D or F Regular donor | GAM-07 S2 | As GAM-07 sets; in zone D while `regular_donor_status.expiring` | `personal` | MVP |
| F Tier | GAM-02 S4 | A complete profile | `personal` | MVP |
| F Faxriy donor path | GAM-06 S4 | As GAM-06 sets | `personal` | MVP |
| F Your impact | LCY-04 (BR-17 there) | As LCY-04 sets | `personal` | V1 |
| G Add your PINFL; What you already know | ACC-03 S1; DPR-01 step 4 | BR-22 | `personal` | MVP |
| G Invite friends; partner offers line | GRW-01; GRW-06 | As their owners set | `personal` | V1 |
| H Can I donate?; Travel, medicines and vaccines | ELG-01; ELG-03 from V1 | Every state except `age_limit_reached` and `permanently_deferred` (ELG-01 5.1) | `public` | MVP; V1 |

Channel matrix at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open the home | Complete (landing after sign-in) | Handoff → mini app ("Open Bedonor", BOT-01) | Complete | None | None |
| Identification | Complete (ACC-01 code or ACC-02 widget; a code sign-in counts as a step-up) | Complete (linked chat, BOT-01) | Complete (launch data, BOT-04; not a step-up) | None | Assisted (document, QR card, or name and date of birth, DNR-01) |
| See status and per-type dates | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | Notify (LCY-02 interval-end SMS); keywords from V2 (BOT-06) | Assisted (hard dates in DNR-09) |
| See a told deferral line | Complete after step-up | None | Complete after step-up (PIN or code) | None | Assisted (physician; class C in person or by phone, [01 §8.3] N-02) |
| Next plan with countdown, map and QR | Complete | Notify (APT-04 reminders) | Complete | Notify (APT-04 reminders) | Assisted (plan found by QR, intent code or PINFL, DNR-01) |
| Primary action: plan a visit | Complete | Handoff → mini app; in chat from V1 (BOT-03) | Complete | None | Assisted (staff-created intent or booking, SCH-03) |
| Confirm, change or cancel a plan | Complete | Partial: Confirm and Reschedule on reminders (BOT-02); cancel in the mini app | Complete | None | Assisted |
| Claim a badge; recognition widgets | Complete | Partial: claim from the badge message (BOT-02) | Complete | None | Assisted (tier and counts told from DNR-09) |
| Needs near you | Complete; group highlight after step-up | None; regional channels from V1 (NTF-06) | Complete; group highlight after step-up | None | None |
| Recovery: stale action or failed card | Complete (per-card retry; current state, [02 R-4]) | Complete ("This is no longer possible", BOT-02) | Complete | Notify | Assisted |

## 6. Business rules

**Donor status**

- **BR-1 One derivation.** DPR-02 alone derives `donor_status` ([02 R-1]) for every complete donor profile (DPR-01 BR-4) from the inputs of [02 §8.1] and the dates of [02 §8.2], with the headline precedence of [02 §8.1]; no reader keeps a copy, and an incomplete profile has no status. It recomputes at once on every input change that [02 §8.1.2] invariant 2 lists and at 00:00 Asia/Tashkent every day ([02 R-5]; [02 §16.6]); an input counts once committed and the first committed input wins ([02 R-4]). Each change of state or flag writes an audit entry with the previous and new values, the causing input and the time ([02 R-2]), never a reason text. Nobody sets the status by hand ([02 R-10]).
- **BR-2 Status types.** The types the status is computed over ([02 §8.2] rule 4) are the donor's willing types (RSP-06), or whole blood when none is set, minus multicomponent and autologous donation (staff-only, SHD-03 BR-11, BR-22), minus types whose L1 restriction the donor fails (SHD-03 BR-9), minus types no reachable site offers. A site is reachable when it is `site.active` at a `centre.active` centre, receives donors for the type (ONB-03, ONB-05) and lies in the region of the donor's DPR-01 home, RSP-06 second location or valid RSP-06 temporary location. If nothing remains, the status types are whole blood alone. Programme types count without a qualification at MVP and only with a valid one from V1 (DEF-06).
- **BR-3 Two readings.** The full reading uses every deferral record and serves matching, suppression and validation: RSP-01, RSP-05, NTF-05, SHD-08, OUT-01, OUT-02, LCY-02 BR-9, DNR-09, and APT-02, APT-07 and RSP-03 at commit. The donor-visible reading leaves out centre deferrals whose `deferral.donor_informed` is unset [02 §8.3] and serves every surface the donor sees: this home, LCY-02 S1 and S2, APT-01 BR-19, APT-07's planning screens and interval calendar, ELG-01, GAM-06 BR-19, LCY-04, BOT-03 (V1) and BOT-06 (V2). It never shows a state, date or line that only an untold record produces ([02 §8.1.2] invariant 5). Both readings use the same states; "what DPR-02 shows" in other PRDs means the donor-visible reading.
- **BR-4 Dates from RUL-02 only.** Each status type shows RUL-02's soft date under the national rule profile, the date APT-07 and APT-02 warn against; the hard date only decides the BR-6 label ([02 §8.2] reader table). A centre's stricter value (ONB-05 BR-23) shows at that venue (APT-01 BR-19), never on the home. The home computes no interval, cap or age itself.

**Status card**

- **BR-5 Headline.** By donor-visible state:

| State | Headline | Under the headline | Health protection |
|---|---|---|---|
| `prospective` | "Ready for your first donation" (Birinchi donatsiyaga tayyorsiz / Вы готовы к первой донации) | Type lines, S5, flag lines | None |
| `eligible` | "You can donate" (Qon topshirishingiz mumkin / Вы можете сдать кровь) | Type lines, flag lines | None |
| `waiting_period` | "Next donation from DATE" (Keyingi donatsiya: DATE dan / Следующая донация — с DATE) with "in N days" | Chip "Waiting period" (kutish davri / период ожидания между донациями); type lines | None |
| `self_deferred` | ELG-01 S12: "Requests paused by you until DATE" | S12 body and actions; type lines with the soft label | "Show my reason" behind step-up (ELG-01) |
| `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred` | "Open your donation status" (Donorlik holatingizni oching / Откройте ваш статус донора) | Nothing before step-up; BR-9 after it | BR-8 |
| `age_limit_reached` | S6 | S6 | None |

  DATE is the earliest soft date among the status types. Every state except `age_limit_reached` shows "The centre physician decides on the day" ([02 R-11]).
- **BR-6 Type lines.** One line per status type and per willing type removed only for reachability, in SHD-03 BR-22 order: "TYPE: today", "TYPE: tomorrow" or "TYPE: from DD.MM.YYYY · in N days". Labels: "Based on what you told us; the centre checks on the day" when the soft date is later than the hard date (LCY-02 BR-2); "Checked at the desk" on a programme type without a qualification; "Not offered near you" with "Find a venue" on a type no reachable site offers, the whole-blood fallback of BR-2 included; "See your donation status", without a date, on a type whose date rests on a told type-limited deferral (LCY-02 BR-6; APT-01 BR-19). Types failed under L1 are never listed. A waiting period is never called a deferral ([00 §2.17]).
- **BR-7 Flag lines.** `age_approval_needed`: "Physician approval at the desk". `first_time` with an age above `eligibility.age.first_time_max_years` while `eligibility.age.first_time_over_max_fixed_site_only` holds [01 §4.1]: "Your first donation can only be at a centre's own site". `lapsed` (`eligibility.lapsed_after_months` [01 §4.1]): "Welcome back. At your visit you will answer the full questionnaire" (RUL-05), linking S5. Sex neither state-verified nor desk-confirmed while the dates for the declared sex would be earlier ([01 §3.1] R-INT-08; DPR-01 BR-31): "Dates may move earlier once a centre has checked your document". `review_before_next_donation` and `contact_restricted` never show.
- **BR-8 Health protection.** Content classed `health` [00 §5.1] shows only while the session holds a step-up younger than `account.step_up_validity_minutes` (ACC-05 BR-28): the BR-9 line; the group highlight (BR-18); the blood-group tile value (BR-20); names and images of badges that reveal a group or phenotype (BR-19); from V1 the plasma-return card. Without it they read "Open your donation status", "Show my group", "Show", "New badge" and "You have an update about a donation", each of which starts the step-up (PIN or code). Leaving the home or idling past the window hides them again. `health` content is never in the offline copy (BR-30), previews, notifications or share images.
- **BR-9 Deferral line after step-up.** In a centre-deferral state the card adds LCY-02 BR-8's planning line for the told records: told dated class A or B, "You can plan from DATE"; told undated, "Your centre will tell you when you can donate again"; told class C or permanent, "Please contact your centre". It names the issuing centre and offers "Details" (LCY-02 S1), never the category, reason, code or class ([01 §5.4]; [00 §5.1]). The first display of a told record on the home counts as its first view for LCY-02 BR-7.
- **BR-10 No trace of untold records.** Headline, type lines, cards, the needs card, recognition widgets and the primary action come from the donor-visible reading only, so nothing on the home differs because of a deferral the donor has not been told of; the refusal at commit is LCY-02 BR-8's.

**Plans**

- **BR-11 Plans shown.** Open plans are appointments in `appointment.requested`, `.booked`, `.reminded` or `.confirmed`, walk-in intents in `walk_in_intent.declared` or `.expected_today`, and pledge visits in `pledge.pledged` or `.confirmed` with a planned date and no appointment or intent serving them ([02 §2.2]). The plan card shows the earliest by date and time and "N more plans" opening S4. A plan shows from its commit and leaves when its owner ends it.
- **BR-12 Plan card content.** Kind and date: "Booked: DATE at TIME"; "Requested: waiting for CENTRE's answer"; "You plan to come: DATE"; "Pledged visit: DATE" with a link to the request's public card (REQ-04), never the patient. Countdown "Today", "Tomorrow" or "In N days". Site name, address and landmark (mo'ljal) in the interface's script [03 §7]; the site's hours that day (ONB-05 with the CFG-03 calendar); donation type; "Please confirm" in `appointment.reminded`; "Confirmed" for `appointment.confirmed`, `pledge.confirmed` or the intent flag `donor_confirmed` ([02 §1.2]); "Verify at desk" when the owner flagged it or the date is before the type's soft date.
- **BR-13 Map and QR.** On the plan date the card loads the site map (SHD-02) without a tap ([02 §6.2] `expected_today`), offers "Directions" with Yandex, Google and 2GIS links [03 §7], and puts "Show my QR" first: APT-07's intent QR for an intent, else the DPR-03 card. Before that day the map loads only after "Show map".
- **BR-14 Plan actions.** "Confirm" (APT-04); "Change" and "Cancel" (APT-03 for appointments, APT-07 for intents, RSP-03 for pledge visits, with their late-cancellation and late-withdrawal rules); "Call" (the site's phone, ONB-02); "Add to calendar" (APT-02). Each runs under its owner's rules and re-checks at commit; a refused action shows the owner's message and the plan's current state ([02 R-4]).
- **BR-15 Visit in progress.** While an attendance of the donor is in `attendance.checked_in`, `.in_screening`, `.accepted` or `.in_collection` [02 §7.1], the plan card reads "Your visit at SITE is in progress" with "My card", and no other card asks for anything.

**Cards**

- **BR-16 Cards show their owners' data.** Each card shows only what its owner exposes, with the owner's visibility and wording, and opens the owner's screen. DPR-02 computes no recognition, level, request coverage or result and never shows a card its owner hides.
- **BR-17 Zones and order.** A: account banners and the announcements strip; B: status card; C: plan card, then "Your requests"; D: action cards; E: needs near you or other ways to help; F: progress (regular donor, tier, Faxriy path, blood-group tile, impact from V1); G: prompts; H: help. Zone D order: an LCY-01 check awaiting an answer; plasma return due (V1); a badge whose claim deadline is within `badge_award.deadline_reminder_days` [02 §16.10]; blood group ready (DPR-05); regular-donor status in `regular_donor_status.expiring`; other earned badges; results pending (V1); award waiting (V1). At most `donor_home.action_cards_max` action cards are expanded; the rest sit under "N more updates".
- **BR-18 Needs near you.** The area is the region of the valid RSP-06 temporary location, else of the DPR-01 home (CNT-02 BR-9 (d) order). The card lists up to `donor_home.needs_max_sites` sites with a published level (STK-02 BR-19), nearest first from the RSP-06 location that applies, else from the home district's centroid (SHD-02); the device location is never used. Per site: "Especially needed" and "Also needed" groups with the level time; `need_level.unknown` reads "No current information" ([02 §14.1.2] invariant 3); levels in words and shapes, never colour alone. The donor's group is highlighted only after step-up (BR-8), as the donor's own screens display it and with its label (DPR-01 BR-20, BR-36); with no known group nothing is highlighted and all groups show (STK-02 BR-20 (c)); no copy says a group can stand in for another (STK-02 BR-20 (b)). Under the sites, "N requests near you could use your help" gives the count of the donor's RSP-02 feed with "Open", never a request card. In `self_deferred` that line reads "You paused requests until DATE". In centre-deferral states and `age_limit_reached` the card is replaced by "Other ways to help" (CNT-01 content on PUB-01). With no reachable site: "No connected centre near you yet". The card never causes a message (STK-02 BR-20 (a)).
- **BR-19 Badges to claim.** `badge_award.earned` awards (GAM-03), the nearest claim deadline first, then by earned date, up to `donor_home.badges_max_shown`, each with one-tap "Claim" (GAM-03), and "See all". A badge of a family that reveals a group or phenotype shows as "New badge" until step-up. A claim on an award no longer `earned` shows "This is no longer possible" ([02 R-4]).
- **BR-20 Recognition widgets and blood-group tile.** GAM-07 S2, GAM-02 S4 and GAM-06 S4 render as their owners define, hiding rules included, and keep "regular" and "Faxriy" for the legal statuses ([02 §12.2.2] invariant 7; [00 §2.17]). The blood-group tile reads "Not known yet: your centre checks it at your first visit"; "Your blood group is ready" while DPR-05's reveal is pending, opening DPR-05; otherwise "Show" (BR-8), then the group in LOC-01 notation with its [01 §8.4] label, or "Being re-checked by your centre" (DPR-01 BR-20). It never shows a value DPR-01 withholds from the donor.
- **BR-21 Your requests.** When the account is the requester or an accepted delegate of a request in `request.draft`, `.pending_moderation`, `.needs_changes`, `.active`, `.partially_covered` or `.covered` [02 §3.1], the card lists up to `donor_home.requests_max_shown` of them, most recently updated first, with REQ-03's state label and coverage, and "See all" (REQ-03). It shows in every donor state, since request updates continue during deferrals (LCY-02 BR-9), and never shows a donor's identity or why a donor did not come ([02 R-12]).
- **BR-22 Prompts.** "Add your PINFL" (ACC-03 S1) shows at `identity_level.level_0` once the donor has a `donation.verified` record, a self-reported donation awaiting evidence (GAM-01) or declared past donations (DPR-01 BR-26), because documents, Faxriy counting and verification need level 1 (ACC-03 G-8 to G-10). "What you already know" (DPR-01 step 4) shows while unanswered. Each prompt can be dismissed and returns after `donor_home.prompt_snooze_days`; neither shows under `identity_level.under_review`, where ACC-03's review notice shows instead.

**Next recommended action**

- **BR-23 Selection.** One primary action, the first that applies:
  1. `account.pending_deletion`, or the status unavailable (BR-31): none.
  2. An open attendance (BR-15): "My card".
  3. A plan dated today: "Show my QR".
  4. An appointment in `appointment.reminded`: "Confirm my visit".
  5. An LCY-01 check awaiting an answer: "Tell us how you feel".
  6. From V1, plasma return due without an open plan: "Plan a visit", pre-filled by ELG-05.
  7. No open plan dated in the future, by donor-visible state: `prospective`, "Plan your first visit"; `eligible`, "Plan a visit"; `waiting_period`, "Plan for DATE" when the earliest soft date is within `walk_in_intent.planning_horizon_days` [02 §16.4]; `self_deferred`, "Check again" (ELG-01); centre-deferral states, "Open your donation status"; `age_limit_reached`, "Other ways to help".
  8. Otherwise the action of the first expanded action card, or none.

  "Plan" actions open, pre-filled with LCY-02 BR-22's suggestion (site, type, date), the flow the site's walk-in policy gives (APT-01 BR-18): APT-07 "I plan to come", APT-02 "Book a time", or hours and "Directions" for a walk-in-only site; "Another centre or date" opens APT-01. With no qualifying site, or with planning off for the region (CFG-06), the action is "Find a venue".
- **BR-24 Guardrails.** The home never invites a donation before the donor-visible date of the type, in a centre-deferral state or at the age limit (LCY-02 BR-9; [02 §12.3.2] invariant 5); never shows more than one primary action; never triggers a message; and its copy is non-emotive ([00 §5.6] WR-10).

**Variants, channels and account conditions**

- **BR-25 Home variants.** Without a donor profile: "Become a donor" (DPR-01), "Your requests", "Can I donate?" and need levels without a highlight. With an incomplete profile: "Finish your profile" (DPR-01 BR-5) above the same. In a region not yet open: DPR-01's waitlist status with requests and the self-check. Under `account.pending_deletion`: ACC-06's banner leads, new-plan actions and prompts are hidden and open plans stay visible until execution ([02 §10.1.1]). `account.suspended` and `account.banned` open USR-04's restricted landing instead of the home; for `suspended`, DPR-02 supplies a read-only status line without actions, since it is the person's own data and walk-in donation stays possible ([02 §15.1] CS-6; OQ-6). Under `account.locked` an open session keeps the home, but step-up is refused (ACC-05 BR-3), so `health` content stays hidden. A confirmed minor (ACC-01 BR-15) has no donor status ([02 §8.1.2] invariant 9) and sees ACC-01's notice. `deleted`, `deceased` and `merged` accounts have no home.
- **BR-26 Telegram.** The mini app renders this home; BOT-04 owns the shell and the launch-data sign-in, which is not a step-up (ACC-05 BR-26 (b)). The bot shows no home at MVP; from V1, BOT-03's "my status and next date" uses the donor-visible reading and hands deferral states and every `health` line to the mini app.

**Messages**

- **BR-27 Age-limit thank-you.** On an account's first entry into `donor_status.age_limit_reached`, if it holds at least one `donation.verified` record, DPR-02 sends one "Thank you for your donations" message [personal, T] ([02 §8.1.1]); at most one is ever sent per account, even after a correction and a new entry. It is re-checked just before sending and dropped if the state was left. On entry DPR-02 asks APT-03, APT-07 and RSP-03 to cancel or release the plans dated on or after the entry date with reason `not_eligible_on_date`, under their own notices ([02 §8.1.1]); plans ended this way stay ended if the state is later left ([02 §15.1] CS-4).
- **BR-28 Nothing else is sent.** Status changes reach donors only through their owners' messages (LCY-02, GAM-07, DEF-01, APT-03, APT-07, RSP-03; CFG-01 from V1). Cards are not messages and use no contact budget (SHD-08).

**Time, freshness, offline and failures**

- **BR-29 Time and freshness.** Dates, "today" and countdowns are computed in Asia/Tashkent by calendar days ([01 §1.4] R-DATE-01; [00 §5.6] WR-7); device time never counts. A home brought back to the foreground after 00:00 or after `donor_home.stale_after_minutes` reloads; until then actions re-check at commit.
- **BR-30 Offline copy.** Without a connection the web portal and the mini app show the last home loaded on that device if it is at most `donor_home.offline_display_hours` old, with "Last updated DD.MM.YYYY HH:MM", the plan card and "My card" (DPR-03, readable offline); every other action is disabled. The copy never holds `health` content or the needs card, is replaced at the next load and is removed at sign-out. An older copy is not shown: "Connect to the internet to see your status".
- **BR-31 Partial failure.** Each card loads and fails on its own ("Could not load. Try again"). When the status cannot be derived, the status card reads "Status unavailable. Try again", never `eligible` and never a deferral, and no primary action shows; quick actions stay.

**From V1**

- **BR-32 V1 cards.** "Results pending" ("Your donation of DATE is being tested. What your centre releases will appear in Health results") shows from collection until the centre releases the non-sensitive panel (DEF-02, DPR-07) or `donation_processing.results_pending_display_days` [02 §16.5] pass, only for donations collected at centres that record results in Bedonor (`OD-13`), whatever the outcome ([02 §7.3.2] invariant 3); it serves the donor-app duty of Presidential Resolution PP-348 (09.08.2022) Appendix 1 item 14.1 as [01 §8.3] N-05 reads it. At MVP no centre records results in Bedonor, so it never shows. "Plasma return due" shows ELG-05's line ([01 §9.3] R-QUA-03) behind step-up. "Award waiting" (GAM-04), "Your impact" (LCY-04), "Invite friends" (GRW-01), the partner-offers line (GRW-06), "Travel, medicines and vaccines" (ELG-03), national-alert cards (CNT-03 BR-14) and the cooling-off banner (SAF-04) follow BR-16 and BR-17; while `pledge_restricted` holds, "Plan" offers walk-in and intent actions only (SAF-04 BR-19).
- **BR-33 Proxy homes.** From V1 a `family_proxy` switches between their own home and each dependant's (DPR-09); a dependant's home uses the dependant's status, plans and cards, and its `health` content needs the proxy's step-up.

**Configurable parameters**

| Parameter | Default | Rule | Who can change |
|---|---|---|---|
| `donor_home.action_cards_max` | 4 | BR-17 | `platform_admin` by configuration release (seeded configuration [00 §2.15]; no editor) |
| `donor_home.needs_max_sites` | 3 | BR-18 | As above |
| `donor_home.badges_max_shown` | 3 | BR-19 | As above |
| `donor_home.requests_max_shown` | 2 | BR-21 | As above |
| `donor_home.prompt_snooze_days` | 30 days | BR-22 | As above |
| `donor_home.stale_after_minutes` | 30 minutes | BR-29 | As above |
| `donor_home.offline_display_hours` | 72 hours | BR-30 | As above |
| Read only: `eligibility.age.*` and `eligibility.lapsed_after_months` [01 §4.1]; `interval.*` and `cap.*` through RUL-02 [01 §3.3, §3.4]; `walk_in_intent.planning_horizon_days` [02 §16.4]; `badge_award.deadline_reminder_days` [02 §16.10]; `donation_processing.results_pending_display_days` [02 §16.5] (V1); `quarantine.plasma.*` [01 §9.2] (V1); `account.step_up_validity_minutes` (ACC-05); `quiet_hours.*` (CFG-05) | As their sources | BR-4 to BR-32 | Their owners: the rule profile through RUL-01's seed and CFG-01 from V1; [02 §16]; ACC-05 and CFG-05 settings |

`donor_home.*` values are feature configuration, not rule-profile or lifecycle values ([00 §5.5] RF-2); OQ-5 proposes them for the index of shared names. MVP assumes seeded data: the RUL-01 rule profile until CFG-01 (V1); CNT-01's first-visit and "Other ways to help" articles with RBTC medical review (CNF-64); LOC-03 strings in uz-Latn, uz-Cyrl and ru; CFG-06 regional flags; GMA-01's seeded badge definitions.

## 7. Data

DPR-02 derives the status and composes the home at render; it stores only the items marked "Stored".

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Donor-visible status | Enum: the eight `donor_status` states [02 §8.1.1] | Derived for every complete profile | BR-1, BR-3 | Personal; a centre-deferral state is health. Self and the BR-3 donor-facing readers |
| Full status | Same enum | Derived | BR-1, BR-3 | Health. Never on a donor surface; matching, suppression and validation readers; DNR-09 |
| Flags | Set of the seven [02 §8.1.1] flags | Derived | — | Only the BR-7 flags reach the donor |
| Status types | List of SHD-03 type codes | Derived | BR-2; never MCA or AUT | Personal. Self, APT-07, RSP-01 |
| Type line | Type; hard date; soft date (DD.MM.YYYY); days until; label `none`, `soft`, `checked_at_desk`, `not_offered_near_you` or `see_status` | Derived | From RUL-02 (BR-4, BR-6) | Personal. Self |
| Status change entry | Previous and new state and flags; causing input type and reference; time (Asia/Tashkent) | Stored | One per change (BR-1) | Audit (PRV-03); DNR-09 within PRV-02 scope; no reason text |
| Plan card item | Kind `appointment`, `walk_in_intent` or `pledge_visit`; owner reference; state; date; slot time or site hours; site name, address and landmark in both scripts; coordinates; donation type; flags `verify_at_desk`, `donor_confirmed`; public request card reference | Derived | Owners' records (BR-11, BR-12) | Personal. Self |
| Primary action | Action key; target; pre-fill (site, type, date) | Derived | BR-23 | Analytics only |
| Prompt dismissal | Card key; dismissed at; returns on | Stored, optional | BR-22 | Personal. Self |
| Offline copy | Last render without `health` content; rendered at | Stored on the device only | BR-30 | Personal. Self |
| Age-limit message record | Account; entry date; sent at, or skipped with a reason; template version | Stored | Once per account (BR-27) | Personal. `support_agent` sees delivery metadata (USR-06) |

Reference data: SHD-03 donation types, their order and L1 restrictions; ONB-03 sites and ONB-05 walk-in policies, hours and offered types; the CFG-03 holiday calendar; SHD-01 regions and SHD-02 centroids and map links; STK-02 published levels; CNT-01 articles; CNT-02 announcements; LOC-03 strings; CFG-06 flags; the CFG-07 reason code `not_eligible_on_date`.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | A centre records a donation while the donor saves a self-deferral | Both apply in commit order ([02 R-4]); the next load shows the result (BR-1, BR-29) |
| E-2 | Home left open past 00:00; the donor acted on another device | Reload on return to the foreground; stale actions refused with the current state (BR-29, BR-14) |
| E-3 | Device in another time zone; donor abroad | Asia/Tashkent dates and countdowns (BR-29) |
| E-4 | Untold class C deferral; laboratory-driven class B awaiting the physician; imported record | Home unchanged (BR-10); planning gets only "Please contact your centre" at commit (LCY-02 BR-8); matching and asks stop through the full reading (BR-3) |
| E-5 | Told deferral opened in the mini app; step-up expires on screen | Neutral headline until PIN or code; the line hides again after the window (BR-8) |
| E-6 | Several told deferrals; a type-limited deferral | Headline by the [02 §8.1] precedence; "See your donation status" on the covered type (BR-6) |
| E-7 | Pending or rejected (not duplicate) self-reported donation; self-declared deferral | Soft label; plans allowed with "Verify at desk" (BR-6, BR-12; [02 §8.2]) |
| E-8 | Sex not verified and the declared sex's dates would be earlier | Stricter dates with the BR-7 line |
| E-9 | No willing type; none reachable; a type failed under L1 | Whole blood; "Not offered near you"; not listed (BR-2, BR-6) |
| E-10 | Plasma or platelets chosen at MVP | Counted and labelled "Checked at the desk" (BR-2, BR-6) |
| E-11 | Home in a region not open, or planning off for the region (CFG-06) | Status still derived; primary action "Find a venue"; "No connected centre near you yet" (BR-18, BR-23) |
| E-12 | A centre applies a stricter cap | Home date unchanged; the venue shows "At CENTRE from DATE" (BR-4) |
| E-13 | Plan cancelled by the centre, site closed, or the date made ineligible by a new centre record | The owner's notice and alternatives; the card shows the current state or leaves (BR-11, BR-14; [02 §6.3] invariant 7) |
| E-14 | Several open plans | Earliest on the card; "N more plans" (BR-11) |
| E-15 | Plan dated before the type's soft date | "Verify at desk" (BR-12) |
| E-16 | Intent lapsed or appointment no-show after close-out | Card leaves; primary action recomputed; no blame wording (BR-11, BR-23; [02 §6.2]) |
| E-17 | Pledge visit with no booking or intent | "Pledged visit" with the public request card, never the patient (BR-12) |
| E-18 | Deferral recorded during screening | "Visit in progress" until the outcome; the status card follows the commit; notices are DEF-01's and LCY-02's (BR-15) |
| E-19 | Donation recorded at another site on the planned day | The plan ends under its owner; LCY-01's card appears (BR-11, BR-16) |
| E-20 | Badge revoked or claimed elsewhere before "Claim" | "This is no longer possible" (BR-19) |
| E-21 | Badge revealing the group | "New badge" until step-up (BR-19) |
| E-22 | Level stale or unknown; STK-02 unavailable; facility not allowed to publish | "No current information"; per-card error; site absent (BR-18, BR-31) |
| E-23 | Group unknown or self-declared; conflict undisclosed or "Being re-checked"; health-data consent withdrawn | No highlight; label shown; last disclosed group; no highlight; no highlight (BR-18, BR-20; DPR-01 BR-20, BR-33, BR-36) |
| E-24 | A card owner does not answer | That card reads "Could not load. Try again"; the others render (BR-31) |
| E-25 | RUL-02 or a status input unavailable | "Status unavailable. Try again"; no primary action; never `eligible` (BR-31) |
| E-26 | No donor profile; incomplete profile; waitlisted region | BR-25 variants |
| E-27 | Pending deletion; suspended; banned; locked; deleted, deceased or merged | BR-25 |
| E-28 | Under-age date confirmed after registration (ACC-01 BR-15) | No donor status; ACC-01's notice (BR-25) |
| E-29 | Routine upper age passed; first-timer above `eligibility.age.first_time_max_years`; upper limit passed | BR-7 lines; S6 and BR-27 |
| E-30 | Registered above the upper age with no verified donation | S6 without thanks; no message (BR-27) |
| E-31 | Date of birth corrected out of and back into `age_limit_reached` | Recomputed; ended plans stay ended; no second message (BR-27) |
| E-32 | Lapsed donor | "Welcome back" line linking S5 (BR-7) |
| E-33 | Duplicate accounts merged | Survivor's status recomputed; plans move under [02 §15.2]; no DPR-02 message (BR-1, BR-28) |
| E-34 | Rule-profile change (CFG-01, V1) | Dates recompute; CFG-01's message; new dates on the home (BR-4, BR-28) |
| E-35 | Donor shows "You can donate" at the desk to contest a deferral | The physician decides ([02 R-11]); the card always says so (BR-5) |
| E-36 | Shared phone; another person's Telegram opens the mini app | The greeting names whose home it is; `health` content behind step-up; PIN lock (BR-8; OL-3) |
| E-37 | Interface language or script switched; 2026 alphabet | Re-rendered at once; DD.MM.YYYY; plural forms per locale (section 11) |
| E-38 | Eligible date is a holiday or the suggested site is closed | Status unaffected; the suggestion takes the next open day (BR-23; LCY-02 BR-22) |
| E-39 | No connection | BR-30 |
| E-40 | Donor deferred while managing a request | "Your requests" stays; no asks (BR-21, BR-24) |
| E-41 | Ramadan | No change to status or actions; fasting guidance is APT-04's; the thank-you waits for the end of quiet hours (BR-27) |
| E-42 | Results pending at a centre that does not record results; MVP | Not shown (BR-32) |
| E-43 | Proxy switching between homes (V1) | BR-33 |

**Offline and low-literacy** [00 §5.2]

- **OL-1 No connection:** the BR-30 copy with the plan card and address; the QR card works offline (DPR-03); the desk reads hard dates in DNR-09.
- **OL-2 No smartphone:** the registrar tells the next date from DNR-09 and may create an intent (SCH-03); the LCY-02 interval-end SMS carries the date; SMS and USSD "status" from V2 (BOT-06) under BR-3; proxy homes from V1 (DPR-09).
- **OL-3 Shared phone:** the greeting names the account holder; deferral states read "Open your donation status"; every `health` element needs a step-up (BR-8); the PIN lock (ACC-05 BR-30); nothing medical in previews.
- **OL-4 Low literacy:** one primary action; icons with words; "in N days" as a number beside the date; need levels in words and shapes; help at the desk; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); dates DD.MM.YYYY.
- **OL-6 Data cost:** text first; maps only on the plan day or after "Show map" (BR-13); small badge images loaded when scrolled into view; no video; reduced-data mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Thank you for your donations | First entry into `donor_status.age_limit_reached` with a verified donation (BR-27) | Donor | `personal` | T | Bot, SMS fallback in GSM-7 Latin unless Cyrillic was chosen; inbox from V1 (NTF-04); `hold_in_quiet_hours` (NTF-01 BR-15) | Once per account; given name; no age figure or medical word; link to the home; official-handle footer ([00 §5.1] MS-7) |
| None for any other status change | BR-28 | — | — | — | — | Owners: LCY-02 (interval end, eligible again, deferral-end reminder, correction), GAM-07, DEF-01, APT-03, APT-07, RSP-03; CFG-01 from V1 |

NTF-01 delivers only to verified destinations ([00 §5.1] MS-5) and applies account-state suppression ([02 §10.1.2] invariant 6); the cascades of [02 §15] override the message ([00 §5.1] MS-6). NTF-03 assigns the template key.

- **Calls:** RUL-02, SHD-05, DEF-01, ELG-01, DPR-01, ACC-03, ACC-05, RSP-06, SHD-01, SHD-02, SHD-03, ONB-02, ONB-03, ONB-05, CFG-03, CFG-06, APT-01, APT-02, APT-03, APT-04, APT-07, RSP-03, REQ-04, DNR-04, LCY-01, LCY-02, GAM-02, GAM-03, GAM-06, GAM-07, STK-02, RSP-02, REQ-03, CNT-01, CNT-02, DPR-03, DPR-04, DPR-05, NTF-01, NTF-03, PRV-01, PRV-03, LOC-01, LOC-02, LOC-03; from V1 DPR-07, DEF-02, ELG-05, GAM-04, LCY-04, GRW-01, GRW-06, ELG-03, CNT-03, OUT-03, SAF-04, DPR-09, NTF-04, PUB-06.
- **Called by:** BOT-04 (the mini app opens the home), BOT-01 (B11), ACC-01 (landing), DPR-01 (after setup), USR-04 (the suspended status line, OQ-6); the readers of `donor_status` under BR-3: RSP-01, RSP-03, RSP-05, RSP-06, APT-01, APT-02, APT-07, NTF-05, SHD-08, OUT-01, OUT-02, LCY-02, DNR-01, DNR-09, GAM-06, LCY-04, ELG-01; from V1 OUT-04, LCY-03, ELG-05, BOT-03; from V2 BOT-06.

## 10. Permissions and privacy

| Data | Donor | Centre staff | Support and platform roles | Public |
|---|---|---|---|---|
| Donor-visible status, dates, plans, cards | Own ([00 §4.6 M08]) | None on the home; status and hard dates in DNR-09 within PRV-02 scope (M15) | None: `support_agent` sees no `donor_status` (USR-01 BR-16) | Never ([02 §8.1.2] invariant 7) |
| Told deferral line | Own, after step-up | DNR-09 | None | Never |
| Group highlight, blood-group tile, group-revealing badge names | Own, after step-up | DNR-09 within PRV-02 scope | None | Only through DPR-08's toggles |
| Status change audit | Through a data-subject request (ACC-06; PRA-02 from V1) | DNR-09 within PRV-02 scope | `compliance_officer` through OPS-01 (V1) | Never |
| Need levels, announcements | Public content | — | — | Public |

| Data flow | Class | Legal basis | Operator (`OD-14` default) |
|---|---|---|---|
| Status, dates, plans and recognition on the home | Personal | Ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; `consent.ordinary_data`, PRV-01) and the right of access (ZRU-547 Art. 31) | Platform operator |
| Centre-deferral states, the told line, plasma return (V1) | Health data (ZRU-547 Art. 25); medical secrecy (Health Law 265-I Art. 45) | Health-data consent (PRV-01; form per `OD-09`) and the right of access; wording per [01 §5.4] (CNF-33) | Issuing centre; platform as processor |
| Group highlight and tile | Health data | Health-data consent for centre values; the ordinary-data consent for a self-declared group (DPR-01 OQ-6) | Recording centre; platform operator for a self-declared group |
| Full reading used for matching and suppression | Health data, state only | Health-data consent, for the donor's safety; the state only, never the reason | Issuing centre; platform as processor |
| Age-limit thank-you | Personal | Ordinary-data consent | Platform operator; Telegram and SMS gateways as processors |

The bases stay (unverified) until `OD-09` and `OD-14` are settled ([00 §5.4] LC-8). Nobody acts on the home on another person's behalf ([00 §4.7] SG-9); the step-up belongs to the account holder. Retention: no copy of `health` content is kept; status change entries follow PRV-03 and, from V1, PRV-04; dismissals last as long as the account; the offline copy lives only on the device; analytics are pseudonymised and reported in aggregate. Audit (PRV-03; [02 R-2]): every status change with its cause; first views through LCY-02 BR-7; step-ups (ACC-05); the age-limit message outcome; plan actions in their owners' audit.

## 11. Localization and regional notes

- Interface in uz-Latn (default), uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-01, LOC-04); the revised 2026 Latin alphabet and legacy spellings are both accepted [03 U9]; Telegram's "uz" maps to uz-Latn [03 §8].
- The working labels of BR-5 are drafts; final strings go through LOC-03 and CFG-04 with native-speaker review (unverified). "Waiting period" is "kutish davri" / "период ожидания между донациями", never "chetlatish" / "отвод" [00 §2.5].
- Dates DD.MM.YYYY; countdowns use each locale's plural forms ("через 1 день", "через 2 дня", "через 5 дней"; "3 kundan keyin"); long date forms follow [03 §9] and stay (unverified) [03 U11]; all times Asia/Tashkent.
- The greeting uses the given name in the donor's chosen script [03 §8]; site names, addresses and landmarks show in the interface's script, the landmark kept because people navigate by it [03 §7], [03 U8]; region names follow [03 §3].
- Groups use LOC-01 BR-18 notation ("B(III) Rh−") and show only behind step-up (BR-8).
- Holidays and Ramadan affect only venue hours and suggestions through CFG-03 [03 §10]; the home gives no fasting advice [03 §13].

## 12. Analytics and success metrics

- **Events** (never with a date of birth, group, reason, code or deferral class): `home_viewed` (channel, donor-visible state, step-up held, offline copy); `home_card_shown` (card key, zone, position); `home_card_action` (card key, action); `home_primary_action` (action key, state); `home_step_up` (element that asked, completed); `home_plan_created` (attributed through APT-07 or APT-02); `home_card_failed` (card key); `home_status_unavailable`; `age_limit_message` (sent, or skipped with a reason).
- **KPIs:** G1 to G5; median days from profile completion to the first plan in `prospective`; primary-action tap rate by state; share of donors with an open plan on their first eligible date; card failure rate per owner; share of mini-app views that needed a step-up for `health` content.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 | Status types whole blood only; `waiting_period`; soft date 15.12.2026 | 00:00 Asia/Tashkent on 15.12.2026 | The status is `eligible`, the home reads "You can donate", RSP-01 reads `eligible`, and one audit entry records the cause "date reached" |
| AC-2 | BR-1, E-1 | A centre records a donation and the donor saves a self-deferral at the same moment | Both commit | The status reflects both inputs in commit order and the next home load shows it |
| AC-3 | BR-1, E-33 | A duplicate account with a verified donation is merged into the donor's account | The merge executes | The survivor's status is recomputed from the merged ledger and DPR-02 sends no message |
| AC-4 | BR-2, BR-6, E-9 | Willing types whole blood and platelets; no reachable site offers platelets | The home renders | The headline uses whole blood only; the platelet line reads "Not offered near you" with "Find a venue" |
| AC-5 | BR-2, E-9 | No willing type set in RSP-06 | The status is derived | The status types are whole blood |
| AC-6 | BR-2, BR-6, E-9 | A woman with double red cells among her willing types | The home renders | No double-red-cell line appears |
| AC-7 | BR-2, BR-6, E-10 | Plasma among the willing types at MVP | The home renders | The plasma line reads "Checked at the desk" and counts for the headline |
| AC-8 | BR-3, BR-10, E-4 | A donor in `eligible` receives a class C deferral without `deferral.donor_informed` | The home opens | "You can donate", the same cards and the same primary action show; RSP-01 no longer matches the donor |
| AC-9 | BR-3, E-4 | As AC-8 | An intent is confirmed in APT-07 | Only "Please contact your centre" with the issuing centre's contacts appears (LCY-02 BR-8) |
| AC-10 | BR-4, E-12 | A centre's stricter whole-blood cap that the donor has reached there | The home and that centre's venue page render | The home date is unchanged; the venue shows "At CENTRE from DATE" |
| AC-11 | BR-4, BR-28, E-34 | From V1, a CFG-01 change of the whole-blood interval effective 01.03.2027 | 01.03.2027 arrives | The home shows the recomputed date and DPR-02 sends nothing |
| AC-12 | BR-5, E-35 | A complete profile without a verified donation or deferral | The home opens | "Ready for your first donation", S5, "The centre physician decides on the day" and "Plan your first visit" |
| AC-13 | BR-5, BR-23 | Today 24.11.2026; `waiting_period`; whole-blood soft date 15.12.2026; `walk_in_intent.planning_horizon_days` at its seed | The home opens | "Next donation from 15.12.2026", "in 21 days", the "Waiting period" chip, no deferral word, and the primary action "Plan for 15.12.2026" |
| AC-14 | BR-23 | As AC-13 with soft date 20.01.2027 | The home opens | No plan action; the first expanded action card's action, or none |
| AC-15 | BR-5 | `self_deferred` until 10.12.2026 | The home opens | ELG-01's "Requests paused by you until 10.12.2026" with "Check again" as the primary action; plan actions stay; the reason needs a step-up |
| AC-16 | BR-8, BR-9, E-5 | A told class A deferral until 05.12.2026; the mini app opened without a step-up | The home opens, then the PIN is entered | First only "Open your donation status"; after the PIN "You can plan from 05.12.2026" with the issuing centre's name, without category, reason or code; LCY-02 BR-7 records the first view once |
| AC-17 | BR-9 | A told class C deferral after staff contact | The home opens after step-up | "Please contact your centre" with the issuing centre's name |
| AC-18 | BR-8, E-5 | AC-16's line on screen | The donor idles past `account.step_up_validity_minutes` | The line hides and "Open your donation status" returns |
| AC-19 | BR-6, E-7 | A pending self-reported whole-blood donation makes the soft date later than the hard date | The home renders | The line carries "Based on what you told us; the centre checks on the day" |
| AC-20 | BR-6, E-6 | A told type-limited deferral on platelets; willing types whole blood and platelets; whole blood possible | The home renders | "You can donate"; the platelet line reads "See your donation status" without a date |
| AC-21 | BR-7, E-29 | A donor past `eligibility.age.routine_max_years` without a valid approval | The home renders | "Physician approval at the desk" |
| AC-22 | BR-7, E-29 | A `prospective` donor older than `eligibility.age.first_time_max_years` | The home renders | "Your first donation can only be at a centre's own site" |
| AC-23 | BR-7, E-32 | The last verified donation is older than `eligibility.lapsed_after_months` | The home renders | "Welcome back. At your visit you will answer the full questionnaire" with a link to S5 |
| AC-24 | BR-7, E-8 | Declared male; sex neither state-verified nor desk-confirmed; a certificate-verified whole-blood donation | The home renders | The stricter date shows with "Dates may move earlier once a centre has checked your document" |
| AC-25 | BR-11, E-14 | An intent on 20.11.2026 and an appointment on 25.11.2026 | The home opens on 18.11.2026 | The card shows the intent, "In 2 days" and "1 more plan" |
| AC-26 | BR-11, BR-23, E-16, E-19 | An intent for 20.11.2026 | It lapses at the site's close-out; separately, a donation is recorded that day at another site | The plan card leaves without blame wording and the primary action is recomputed; after the donation LCY-01's card shows |
| AC-27 | BR-12, BR-23 | An appointment in `appointment.reminded` | The home opens and "Confirm my visit" is tapped | "Please confirm" shows on the card; the appointment becomes `appointment.confirmed` through APT-04 |
| AC-28 | BR-12, E-15 | An intent dated between its type's hard and soft dates | The home renders | The card shows "Verify at desk" |
| AC-29 | BR-12, E-17 | A pledge visit on 22.11.2026 with no booking or intent | The home opens | "Pledged visit: 22.11.2026" with the public request card link and no patient detail |
| AC-30 | BR-13 | An intent for tomorrow | The home opens today, then tomorrow | Today the map waits for "Show map"; tomorrow it loads, "Show my QR" leads and "Directions" offers Yandex, Google and 2GIS |
| AC-31 | BR-14, E-13 | The centre cancelled the intent while the home was open | "Cancel" is tapped | "This is no longer possible" with the current state and the owner's alternatives |
| AC-32 | BR-15, E-18 | The donor's attendance is in `attendance.in_screening` | The home opens | "Your visit at SITE is in progress", the primary action "My card", and no card asks for anything |
| AC-33 | BR-16 | GAM-07 hides its card for the donor | The home renders | No regular-donor card and no count of DPR-02's own |
| AC-34 | BR-17 | Six action cards qualify; `donor_home.action_cards_max` = 4 | The home renders | The first four in BR-17 order expand and "2 more updates" holds the rest |
| AC-35 | BR-18, E-22 | Home in Samarqand viloyati; a valid temporary location in Toshkent shahri; one Tashkent site's level stale; one facility not allowed to publish | The home renders without a step-up | Up to `donor_home.needs_max_sites` Tashkent sites, nearest first; the stale site reads "No current information"; the unpublished facility is absent; nothing is highlighted |
| AC-36 | BR-18, E-23 | A donor with no known group; another whose health-data consent was withdrawn | The home renders after step-up | All groups show and none is highlighted for either |
| AC-37 | BR-18 | `self_deferred`; later `temporarily_deferred` | The home renders | First the levels with "You paused requests until DATE" instead of the request line; then "Other ways to help" instead of the card |
| AC-38 | BR-18, E-23 | A disclosed laboratory-confirmed B+ group | The home renders after step-up | B+ is highlighted with "Confirmed by laboratory"; no copy suggests another group can stand in |
| AC-39 | BR-18, BR-23, E-11 | `eligible`; no open plan; no reachable site, or planning off for the region in CFG-06 | The home renders | The primary action is "Find a venue" and the needs card reads "No connected centre near you yet" when no site is reachable |
| AC-40 | BR-19, E-21 | An earned seasonal badge with a claim deadline in 2 days, an older earned badge and an earned group-revealing badge | The home renders without a step-up | The seasonal badge first; the group-revealing badge as "New badge"; "Claim" on each |
| AC-41 | BR-19, E-20 | A badge revoked after the home loaded | "Claim" is tapped | "This is no longer possible" |
| AC-42 | BR-20 | DPR-05's reveal is pending | The home renders | "Your blood group is ready" in zone D opens DPR-05, and no group value appears before it |
| AC-43 | BR-21, E-40 | A donor in `temporarily_deferred` who is the requester of an `active` request | The home renders | "Your requests" shows its state and coverage; no card asks the donor to donate |
| AC-44 | BR-22 | `identity_level.level_0` with a verified donation | The home renders and the prompt is dismissed | "Add your PINFL" shows, then stays hidden for `donor_home.prompt_snooze_days`; under `identity_level.under_review` ACC-03's notice shows instead |
| AC-45 | BR-23 | `eligible`; no open plan; a favourite site with the intent-plus-walk-in policy | "Plan a visit" is tapped | APT-07 opens pre-filled with LCY-02 BR-22's site, type and date |
| AC-46 | BR-23 | `waiting_period` and an unanswered LCY-01 check | The home renders | "Tell us how you feel" is the primary action |
| AC-47 | BR-23, E-38 | `eligible`; the suggested favourite site is closed for a public holiday today | "Plan a visit" is tapped | The flow opens with the site's next open day; the status stays `eligible` |
| AC-48 | BR-24 | Any centre-deferral state, or `age_limit_reached` | The home renders | No plan invitation appears and no message is sent |
| AC-49 | BR-25, E-26 | An account without a donor profile, with one `pending_moderation` request | The home renders | "Become a donor", "Your requests", "Can I donate?" and levels without a highlight |
| AC-50 | BR-25, E-26 | An incomplete profile; separately, a profile in a waitlisted region | The home renders | "Finish your profile" leads; the other shows DPR-01's waitlist status with requests and the self-check |
| AC-51 | BR-25, E-27 | `account.pending_deletion` with an open intent | The home renders | ACC-06's banner leads; the intent stays visible; no new-plan action or prompt shows |
| AC-52 | BR-25, E-27 | `account.suspended` | The holder signs in | USR-04's restricted landing with a read-only status line and no actions shows instead of the home |
| AC-53 | BR-25, E-27 | `account.locked` with an open mini-app session | "Show" is tapped on the blood-group tile | The step-up is refused with ACC-05's unlock time; the rest of the home stays |
| AC-54 | BR-25, E-28 | An account whose under-age date was confirmed (ACC-01 BR-15) | The home opens | No status card; ACC-01's notice shows |
| AC-55 | BR-26 | A linked Telegram user taps "Open Bedonor" | The mini app opens | The home shows without a login; the blood-group tile and deferral lines ask for a PIN |
| AC-56 | BR-27, E-41 | A donor with a verified donation reaches the upper age limit of [02 §8.1.3] on 05.12.2026 and holds an intent for 10.12.2026 | 00:00 on 05.12.2026 | `age_limit_reached`; S6; one thank-you at `quiet_hours.end_time` (in Ramadan, its Ramadan end time); the intent becomes `walk_in_intent.cancelled` with `not_eligible_on_date` under APT-07's notice |
| AC-57 | BR-27, E-30, E-31 | AC-56's donor has the date of birth corrected out of and back into the state; a new account registers above the upper age with no verified donation | The state is entered again; the new account's home opens | No second message; the new account sees S6 without thanks and receives no message |
| AC-58 | BR-28 | A donor moves from `waiting_period` to `eligible` | 00:00 | DPR-02 sends nothing; LCY-02's interval-end notice is the only message |
| AC-59 | BR-29, E-2, E-3 | The home open at 23:50 Tashkent time on 14.12.2026 on a device set to UTC+3 | It returns to the foreground at 00:10 Tashkent time | It reloads with Tashkent dates and the new countdown |
| AC-60 | BR-30, E-39 | A home loaded 20 hours earlier; no connection | The mini app opens | "Last updated", the plan card and "My card" show; no `health` content and no needs card; other actions disabled; a copy older than `donor_home.offline_display_hours` gives "Connect to the internet to see your status" |
| AC-61 | BR-31, E-24, E-25 | RUL-02 does not answer; STK-02 does not answer | The home opens | "Status unavailable. Try again", no primary action, quick actions present; the needs card reads "Could not load. Try again"; the other cards render |
| AC-62 | BR-32, E-42 | MVP | A donation is recorded | No "Results pending" card appears |
| AC-63 | BR-32 | From V1, a donation collected at a centre that records results in Bedonor; `plasma_held` set on another donation | Day 3 after collection, no panel released | "Results pending" shows and leaves when the panel is released or after `donation_processing.results_pending_display_days`, whatever the result; "You have an update about a donation" shows ELG-05's line only after step-up |
| AC-64 | BR-33, E-43 | From V1, a proxy with one dependant | The proxy switches to the dependant | The dependant's status, plans and cards show; `health` content asks for the proxy's step-up |
| AC-65 | E-37 | The interface switched from uz-Latn to ru | The home re-renders | Labels in Russian, "через 5 дней", dates DD.MM.YYYY |
| AC-66 | E-36 | A shared phone with the PIN lock on | The mini app opens | ACC-05's PIN screen comes first; after it the greeting names the holder |

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| [02 §17] OI-08 | Daily recomputation at 00:00 (BR-1) and the reminder lead LCY-02 reads | [02 §16.6] | DPR-02 with LCY-02, DEF-01, ELG-01, ACC-03 | [02 §16.6] parameters; DPR-02 confirms the donor-status part as stated |
| CNF-18 | Upper ages: `age_approval_needed`, `age_limit_reached` (BR-7, BR-27) | As [01 §4.1] | Ministry of Health with RBTC | Rule profile |
| CNF-19 | First-time upper age with the fixed-site rule; lapse threshold (BR-7) | As [01 §4.1] | RBTC | Rule profile |
| CNF-14 | Calendar-month arithmetic and rolling windows behind every date (BR-4) | As [01 §1.4] and [01 §3.4] state | Ministry of Health with RBTC | Rule profile through RUL-02 |
| CNF-33 | Classes behind the BR-9 line | As [01 §5.4] | RBTC with legal | Class read per record (CFG-02) |
| `OD-09` | Consent behind `health` content (BR-8, section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Reads PRV-01's consent state |
| `OD-13` | Centres that can show "Results pending" (BR-32, V1) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | The centre's recorded stance (ONB-01) |
| `OD-14` | Operators (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| `OD-10` | "Plasma return due" (BR-32, V1) | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RBTC | ELG-05 reads `quarantine.plasma.*` |
| [03 U9], [03 U11] | Alphabet and date formats (section 11) | Both alphabets accepted; DD.MM.YYYY | LOC-01 owner with native-speaker review | LOC-01 and LOC-03 |

**Questions for the product owner**

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | STK-02 BR-20 (c) asks DPR-02 to highlight the donor's group, while DPR-01 BR-24 and ACC-05 BR-28 put every group value behind health protection | Highlight only after step-up, using the group the donor's own screens display (BR-18); align STK-02 BR-20 (c) and its AC-39 | STK-02 author with the lead product manager |
| OQ-2 | LCY-02 OQ-1: keep the home card neutral in deferral states until step-up? | Yes; after step-up only LCY-02 BR-8's planning line (BR-9), details on LCY-02 S1 | Product with the LCY-02 author |
| OQ-3 | Name the donor-visible reading of BR-3 in the glossary ([00 §2.5]), since GAM-06, APT-01, LCY-02 and LCY-04 rely on "what DPR-02 shows" | Yes, as "donor-visible status" | Lead product manager |
| OQ-4 | Reachability of status types by region (BR-2) rather than by RSP-06's travel radius | Region at MVP; review with RSP-06 data after three months | Product with the RSP-06 author |
| OQ-5 | Index the `donor_home.*` parameters in [00 §7] | Yes | Lead product manager |
| OQ-6 | A read-only status line on USR-04's suspended landing (BR-25) | Yes: own data, and a suspended person may still walk in ([02 §15.1] CS-6) | USR-04 author |
| OQ-7 | Age-limit thank-you only once per account and only after a verified donation (BR-27) | Yes | Product |
| OQ-8 | The unverified-sex line of BR-7 | Show it only when the declared sex's dates would be earlier | Product with RBTC |
| OQ-9 | "Results pending" classed `personal`, not `health` (BR-32, V1) | `personal`, since it never depends on the outcome ([02 §7.3.2] invariant 3) | Legal with the DEF-02 author |
| OQ-10 | Group-revealing badge names behind step-up on the home (BR-19) | Yes; GAM-03 applies the same in its catalogue and claim messages | GAM-03 author |
