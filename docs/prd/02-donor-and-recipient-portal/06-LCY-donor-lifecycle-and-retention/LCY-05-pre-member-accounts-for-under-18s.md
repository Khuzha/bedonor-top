# LCY-05 — Pre-member accounts for under-18s

| Field | Value |
|---|---|
| Feature ID | LCY-05 |
| Portal | Donor and Recipient Portal |
| Area | Donor Lifecycle and Retention (LCY) |
| Priority | V2 |
| Status | Draft |
| Depends on | ACC-01, PRV-01 |
| Related | ACC-02, ACC-04, ACC-05, ACC-06, ACC-07, BOT-01, BOT-04, CFG-05, CFG-06, CFG-07, CNT-01, DNR-01, DPR-01, DRV-07, DRV-08, GAM-02, GMA-01, GMA-03, LOC-01, NTF-01, NTF-02, NTF-03, NTF-05, PRA-01, PRV-03, PRV-04, PUB-02, PUB-09, REQ-05, RPT-05, SAF-02, SAF-03, SHD-07, SHD-08, USR-01, USR-02, USR-06 |

## 1. Summary

LCY-05 gives 16- and 17-year-olds a pre-member account [00 §2.1 Pre-member]: a minimal account created only with the written consent of a parent or other legal representative. It counts down to the 18th birthday, teaches what donating involves through short quizzes and, where enabled, lets the teenager help at donor days in supervised non-medical shifts. On the 18th birthday the holder converts the same account with their own fresh consent and goes straight to donor setup (DPR-01). Bedonor refuses donor registration under 18 (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9; ACC-01 BR-14) and a minor's data needs parental written consent (Personal Data Law ZRU-547 (2019) Art. 21), so today a 17-year-old who meets a station's team at a school donor day leaves with nothing. A pre-member holds no health data, makes no request, earns no recognition, has no public trace and never enters donor status ([02 §8.1.2] invariant 9). The Japanese Red Cross "Love Blood" service runs a pre-member tier with a countdown, quizzes and event search; Türk Kızılay recruits through its school programme; Singapore and Hong Kong let 16- and 17-year-olds donate with parental consent, which Uzbek law does not allow (national-services research §§2.5-2.8 and §4 item 12; gamification research §2.2).

## 2. Goals and non-goals

**Goals**

- G1: Where the feature is on, at least 30% of people shown the offer (S1) create an application.
- G2: At least 50% of applications are approved before they expire.
- G3: At least 60% of pre-members convert within the window; at least 25% of converted holders have a verified donation within six months of the 18th birthday.
- G4: Zero health fields, ranking rows, donor-audience memberships or SMS-delivered budgeted messages on pre-member accounts (monthly audit query).
- G5: Every withdrawal stops budgeted messages and starts deletion in the same commit.

**Non-goals** (owner): adult registration and the code service (ACC-01); the OneID integration (ACC-04); deletion execution (ACC-06); the consent log (PRV-01) and legal texts (PRA-01); donor setup (DPR-01); articles (CNT-01, PUB-02); shift mechanics (DRV-08) and events (SHD-07); typing of under-18s, which stays anonymous (DRV-07 BR-6); accounts for people under 16; school accounts (ACC-09); any donation, booking, walk-in intent, pledge or request by a person under 18.

## 3. Users and roles

No persona is 16 or 17; LCY-05 follows the design cues of [00 P1], the first-time donor a pre-member becomes, and serves [00 P6] at the desk and [00 P10] in support.

| Actor | In LCY-05 |
|---|---|
| Applicant | A 16- or 17-year-old who proved their own number (ACC-01); creates, shares or cancels an application; accepts no consent (ACC-01 BR-14) |
| Pre-member | Holder of an `account.pre_member` [02 §10.1.1]: own-account rights ([00 §4.1] rule 9), the pre-member home, quizzes, conversion; shifts under BR-22 as a shift-scoped `event_volunteer` [00 role event_volunteer] without list access |
| Parent | The consenting legal representative [00 §2.1 Legal representative]: approves with OneID or signs in person, sees status only, withdraws. An account holder acting as "parent" [02 §1.3], except that a parent who signed on paper may have no account |
| `centre_registrar`, `centre_coordinator`, `centre_admin` [00 P6, P8] | Record a parent's signed form or written withdrawal (proposed matrix row, OQ-6); the last two also open school sessions and accept pre-member shift sign-ups |
| `support_agent` [00 §4.6 M42] | Minimal account view in USR-01, sign-in help, signed withdrawal letters |
| `compliance_officer` [00 §4.6 M56, M57] | Texts, consent evidence, data-subject requests |
| `platform_admin` [00 §4.6 M50, M51, M55] | Flags (CFG-06), settings (CFG-05), quiz seed (CNT-01) |
| `platform_moderator` [00 §4.6 M44] | Approvals held under BR-8; reports about pre-member accounts |
| Every other role and the public | Nothing: pre-members are invisible to them |

## 4. User stories

1. As a 17-year-old refused at registration, I want to join with my mother's consent and see the days left, so that I am ready on my birthday.
2. As a parent with OneID, I want to see what is collected, approve from my phone and withdraw at any time.
3. As a parent without OneID, I want to sign a paper form at the station or at my child's school donor day.
4. As a registrar [00 P6], I want a checklist and a printed form, so that I know what to check.
5. As a pre-member, I want quizzes that never ask about my own health, and to help at a donor day under supervision while my parent is told.
6. As a new 18-year-old, I want to keep my account and become a donor in one step.
7. As a 15-year-old, I want to know when I can apply.

## 5. How it works

### 5.1 Entry points

The under-age outcome of ACC-01 (S9) and of the bot (BOT-01 BR-13) for a confirmed date of birth in the band (BR-1); leaflet and poster QR codes of school sessions (proposed ACC-01 source tag `pre_member_event`); the parent's link or QR code (P1); B1 in the Blood Center Portal; for holders S4 on the web and in the mini app (BOT-04) and message deep links; for parents P2 in their account settings.

### 5.2 Main flow

OneID route, web:

1. The applicant proves their number and enters given name, date of birth and region (ACC-01 S2-S6); the age gate finds an age in the band and S1 offers "Apply as a pre-member" (BR-1, BR-2).
2. S2 asks the optional district and the route; "Create application" issues a short code [00 §2.11 Short code], link and QR code with an expiry (BR-3, BR-4).
3. The applicant shares the link with a parent (Telegram share, copy, or the QR code on screen).
4. The parent opens it on their own device, signs in or registers on the adult path (ACC-01) and confirms the applicant's details on P1 (BR-7).
5. The parent picks the relationship, accepts the declaration and consent, may tick volunteering and signs with OneID (BR-5, BR-6, BR-9).
6. The account is created in `account.pre_member` and both are told (BR-13).
7. The holder uses S4: countdown, quizzes, events, and shifts when BR-22 holds.
8. On the 18th birthday the parental consent ends; conversion on S6 moves the account to `account.active` and opens DPR-01's setup (BR-29, BR-30).

### 5.3 Alternative flows

- **A1 In person at a site.** Route "We sign a form in person": the applicant brings a parent, both documents and the code; staff work B1 (BR-10, BR-11); the parent may link their account (BR-12).
- **A2 School session.** An `awareness` event in `event.in_progress` [02 §11.2] at a school, academic lyceum or college with "Pre-member sign-up" on; the event team works B1; offline, the paper fallback of section 8.
- **A3 Bot.** BOT-01 asks the same questions and shows the code, QR code and share link in the chat; printing hands off to the web.
- **A4 Route change** while the application is open; the code stays.
- **A5 Below the band.** ACC-01 BR-14 unchanged; S9 names the dates applications and registration open.
- **A6 Withdrawal, deletion, window end.** BR-27, BR-28, BR-31.

### 5.4 States and transitions

LCY-05 owns no machine. It creates accounts in `account.pre_member` and performs only the transitions [02 §10.1.1] gives that state ([00 §5.5] RF-3). Applications, consent statuses and quiz progress are records (section 7).

| State or transition | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `account.pre_member` [02 §10.1.1], creation | Minimal account of a 16- or 17-year-old | → `active`; → `pending_deletion` | Parent signing with OneID; `system` when staff transcribe a signed form (BR-13) | `phone_verification.verified` [02 §10.2.1]; `identity_level.level_0` [02 §8.4]; `telegram_link.linked` [02 §10.2.2] for bot applications; consent records (PRV-01); Notify holder and parent [personal, T] |
| `account: pre_member → active` | Conversion on or after the 18th birthday | As any `active` account | Holder (BR-30) | Fresh consent records; DPR-01 setup |
| `account: pre_member → pending_deletion` | Parent withdrew, holder asked, or window ended | → `deleted` (ACC-06); → `active` only by conversion after a window end (BR-31) | Parent, holder, `system` | Budgeted messages stop; open sign-ups `released`; Notify holder and parent [personal, T]; [02 §15.2] deletion column |
| `account: pending_deletion → deleted` | After `account.deletion_cooling_off_days` | Terminal | `system`, `compliance_officer` (ACC-06) | `phone_verification.detached`, `telegram_link.not_linked`; evidence kept (BR-34) |

Also read: the parent's `account.active`, `identity_level.level_2`, `identity_level.under_review` and flag `account.identity_review` [02 §10.2.3]; `event.in_progress`; the DRV-08 sign-up states `pending_acceptance`, `booked`, `released` and `completed`.

### 5.5 Screens and key UI elements

- **S1 Offer.** "You can register as a donor from DATE. Until then you can join as a pre-member with a parent's consent"; what is kept and for how long; "Apply as a pre-member", "Not now".
- **S2 Application.** Region (pre-filled), optional district, route ("My parent signs with OneID", "We sign a form in person"), privacy summary (`notice.privacy`), "Create application"; a note that the applicant needs their own number.
- **S3 Application status.** Code, QR code, "Share with my parent", "Print the form", what to bring, expiry, "Change route", "Cancel application"; outcome pages (approved, held, expired, cancelled, refused) in plain words.
- **S4 Pre-member home** (bo'lajak donor a'zo / предучастник). Countdown with the 18th birthday; "Get ready" topics with quiz progress; regional events, read only; "Help at a donor day" when BR-22 can hold; "Your parent's consent" card; settings and data rights; from the birthday the conversion card replaces the countdown. Load errors show "Could not load. Try again".
- **S5 Quiz.** One question per screen; after each answer the explanation and article link; summary; "Try again".
- **S6 Become a donor.** What changes, the three texts with summaries, "Agree and become a donor", "Not now".
- **P1 Parent approval.** A neutral line until sign-in; then the applicant's given name, date of birth (confirm or correct) and region, relationship, declaration, consent summary and full text, the unticked volunteering box, a note that OneID also verifies the parent's own account, "Sign with OneID"; result with the consent reference.
- **P2 Consents for minors.** One card per consent given (BR-26), "Change" for volunteering, "Withdraw consent" behind step-up (ACC-05).
- **B1 Pre-member consent** (Blood Center Portal). Code scan; applicant summary; check ticks; "Print form" (centre and parent copies); parent's full name and relationship; volunteering box as on the form; scan upload; the recorder's "I am not the applicant's parent or relative" tick; parent-link QR code; "Confirm: documents checked, signature witnessed"; "Record a written withdrawal or objection" by consent reference. Unconfirmed work shows "Not saved" ([00 §5.3] DP-1).

Channel matrix ([00 §5.2]) at V2:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: under-age outcome, leaflet QR code, parent link | Complete | Complete (BOT-01) | Handoff → bot for unlinked chats (BOT-04) | None | Handoff → web or bot |
| Identification of applicant, parent, holder | Complete (ACC-01) | Complete (linked chat) | Complete (linked chats) | None | Assisted: documents (BR-11) |
| Create, share, cancel the application | Complete | Complete; printing Handoff → web | Handoff → bot | None | None: staff never enter a number or code ([00 §4.7 SG-9]) |
| Parent approval with OneID | Complete | Handoff → web | Handoff → web | None | None |
| Signed form in person | None | None | None | None | Assisted (B1) |
| Countdown and quizzes | Complete | Notify | Complete | None | None |
| Volunteer sign-up | Complete (DRV-08) | Notify; Handoff → mini app | Complete | None | None |
| Parent status and withdrawal | Complete (P2) | Notify | Complete (P2) | Notify | Assisted (written withdrawal, B1) |
| Conversion at 18 | Complete (S6) | Notify; Handoff → mini app | Complete | Notify (link) | None |
| Recovery when a step fails | Complete ("This is no longer possible" with the current status, [02 R-4]) | Complete | Complete | Notify | Assisted (support, USR-06; desk for paper) |

## 6. Business rules

**Eligibility and application**

- **BR-1 Band.** Age comes from the confirmed date of birth for today in Asia/Tashkent ([01 §1.4] R-DATE-01, R-DATE-04: a 29 February birthday falls on 1 March in non-leap years). An application needs an age of at least `account.pre_member_min_age_years` (proposed) and below `eligibility.age.min_years` [01 §4.1], the CFG-06 flag "Pre-member accounts" on for the chosen region, and a free number (ACC-01 BR-10). Below the band ACC-01 BR-14 applies unchanged; from `eligibility.age.min_years` the person registers as an adult.
- **BR-2 Offer.** Only "Apply as a pre-member" turns the proof of number and the entries into an application instead of discarding them (amendment proposed to ACC-01 BR-14 and BOT-01 BR-13, OQ-6); "Not now" discards everything. The applicant accepts no consent or terms.
- **BR-3 Minimum data.** Application and account hold only the verified number, given name (ACC-01 rules), date of birth, region, optional district (SHD-01), language and SMS alphabet (LOC-01), the bot chat and the route; never a surname, PINFL, document number, sex, photo, email, school, blood group or any health, family or habit question.
- **BR-4 Validity.** One open application per number, valid `pre_member.application_valid_days` (proposed), with a reminder `pre_member.application_reminder_days` before expiry. At expiry, cancellation or refusal its data is erased and only anonymous counts remain. It never blocks the number: if ACC-01 binds the number to another account, the application is cancelled and its link answers "This application is no longer valid".

**Parental consent**

- **BR-5 Consenting adult.** One legal representative suffices, with relationship `parent`, `adoptive_parent` or `guardian_or_trustee` (working list, OQ-1), aged at least `eligibility.age.min_years` (by OneID or by document), not the applicant, accepting `declaration.parental` (proposed PRA-01 key), which attests the relationship and states the consequences of a false statement.
- **BR-6 Texts and scope.** The parent signs `consent.parental` (proposed PRA-01 key; printable; methods OneID electronic signature or signature with form reference; incorporating `terms.user` and `rules.community`): the data of BR-3, quiz progress and delivery records for the purposes of S4; no health data; no public display; no transfer except to processors (`OD-14` default) and, under the separate opt-in `consent.optin.pre_member_volunteering` (proposed), to shift supervisors; a term ending with the conversion window; the withdrawal routes of BR-27. PRV-01 records each acceptance with the fields of PRA-01 BR-22, the parent as giver and the account as subject (proposed to PRV-01). Each consent has a consent reference shown on P1, P2, the approval message and the parent's printed copy.
- **BR-7 Date of birth.** The parent confirms or corrects it on P1; in person, staff check it on the applicant's document. A corrected date re-runs BR-1; outside the band the approval is refused and the application erased ("Too young: you can apply from DATE"; "You are 18: register yourself"). The account stores the source, `parent_confirmed` or `document_checked`.
- **BR-8 Limits.** When an adult already holds consents in force for `pre_member.max_minors_per_parent_count` (proposed) pre-members, a further approval is held for `platform_moderator` review (SAF-03) before anything is created. A second approval by the same parent for the same given name and date of birth is refused as a duplicate.

**OneID route**

- **BR-9 Approval.** P1 needs the parent's account in `account.active`, without the flag `account.identity_review` or `identity_level.under_review`, and a OneID electronic signature through ACC-04 in the same session, which also raises the parent's account to `identity_level.level_2` (P1 says so first). MyID alone is not accepted (OQ-8). The link carries a single-use token that shows only "A pre-member application needs a parent's decision" until sign-in and dies with the application or after use. If OneID fails, P1 keeps the entries, offers a retry and the in-person route, and the application stays open.

**In-person route**

- **BR-10 Where and who.** At a site of a centre whose region has the flag on, by a `centre_registrar`, `centre_coordinator` or `centre_admin` with the site in scope; or at an `awareness` event in `event.in_progress` held at a school, academic lyceum or college whose "Pre-member sign-up" switch the event centre's `centre_coordinator` or `centre_admin` turned on (proposed to SHD-07), by those roles on the event team. Parent and applicant are present with documents and the code. Forms signed elsewhere, brought by the applicant alone or witnessed by school employees are refused.
- **BR-11 Recording.** On B1 the staff member ticks each check: the parent's identity document; relationship proof, being the applicant's birth certificate naming the parent or a guardianship or trusteeship decision (unverified names, OQ-1); the applicant's document showing the date of birth. They print `consent.parental` twice with code, applicant details, consent reference and version stamp (PRA-01 BR-17), witness the signature, type the parent's full name and relationship as written, set the volunteering box exactly as ticked, upload the scan and confirm. Only document types are stored, never numbers. Staff never sign, tick or type a number or code for anyone ([00 §4.7 SG-9]; PRA-01 BR-22); a recorder who is the applicant's parent or relative may not record and confirms this on B1 (extension of [00 §4.7 SG-2], proposed). The centre files the original under the consent reference for the PRV-04 consent-record period.
- **BR-12 Parent account link.** Optional in person: the parent scans B1's single-use QR code, valid `pre_member.parent_link_valid_minutes` (proposed), on their own signed-in phone and confirms; B1 shows "Parent account linked" with the masked number. The recorder's own account is refused. Without a link the parent gets no messages and no P2, and B1 disables the volunteering box.

**Creation and use**

- **BR-13 Creation.** The OneID signature or the B1 confirmation creates in one operation the account in `account.pre_member`, the binding `phone_verification.verified` with the application's method and time, `identity_level.level_0`, language settings, the BR-3 data with the date-of-birth source, the bot chat link (ACC-02), the consent records, the parent link and the source tag "pre-member" (ACC-01 BR-19). The system creates it from the applicant's own application; staff only transcribe (ACC-01 BR-17). SAF-03 runs its checks. Of two concurrent approvals the first committed wins; the other sees "Already approved" ([02 R-4]).
- **BR-14 Allowed.** Own-account rights ([00 §4.1] rule 9: ACC-05 security, NTF-02 preferences, SAF-02 reports and blocks, ACC-06 data rights); S4; quizzes; public pages as a guest ([00 §4.6 M01]); event listings, read only; shifts under BR-22.
- **BR-15 Refused.** Donor profile and self-declared group (DPR-01); saved self-checks (ELG-01, ELG-03); bookings, walk-in intents, pledges, the needs feed and request alerts; requests; PINFL and documents (ACC-03, ACC-04); tiers, badges, leaderboards, public profile, teams, referrals, partner offers and share cards (GAM-02 BR-18, GMA-01, GMA-03 BR-1, DPR-08); feature voting (PUB-09); claiming a typing result (DRV-07 BR-6). Refusals say "Available from DATE, when you turn 18", never a medical reason. Share links and family invitations (REQ-04, REQ-05) show the public card with "You can donate from DATE; share this with adults in your family".
- **BR-16 Invisible to donor work.** Pre-members never enter `donor_status` ([02 §8.1.2] invariant 9), RSP-01 matching, NTF-05 audiences or broadcasts, OUT-02 or OUT-04 lists, DNR-01 lookups, DNR-09 records or donor counts (PUB-09 BR-4).
- **BR-17 No health data.** No LCY-05 screen, quiz, message or form asks about the holder's health, body, weight, medicines, travel, tattoos, habits or family medical history, and pre-member surfaces have no free text. At a centre the document age refuses donation (Law 402-II Art. 9; [01 §1.5] L1) and nothing is recorded (DNR-01).

**Quizzes**

- **BR-18 Content.** A quiz is a CNT-01 item of the proposed type `quiz`: a topic, five single-choice general-knowledge questions, an explanation per answer and a PUB-02 article link; medical-category topics need CNT-01's medical review (CNT-01 BR-10). Until CNT-01 adds the type they are seeded from reviewed files in seven topics: who can donate and why at 18; the first visit; blood groups in general; myths and facts [03 §13]; replacement donation and the regular-donor family entitlement [00 §2.1 Regular donor]; preparing for a first donation; volunteering at donor days. No question asks about the respondent, urges donating before 18 or is emotive ([00 §5.6] WR-10).
- **BR-19 Progress.** Best score and completion date per topic, seen only by the holder; unlimited retakes; no ranking, badge, share card or reward; kept as private history after conversion.

**Messages**

- **BR-20 Journey.** Countdown messages at `pre_member.countdown_milestone_days` before the 18th birthday, a notice per new topic and, with the volunteering opt-in, open shifts in the region are [personal, B], promotional class (SHD-08), NTF-02 purposes "news" or "volunteering" (proposed by DRV-08): at most `pre_member.content_max_per_month_count` a calendar month, only between `pre_member.content_send_start_time` and `pre_member.content_send_end_time`, by bot and inbox, never SMS, none from the 18th birthday. No other feature's budgeted message reaches a pre-member.
- **BR-21 Transactional and parent messages.** Section 9; all [personal, T]. Parent messages go only to the linked parent account's verified number or chat ([00 §5.1] MS-5), in the parent's language, and name the state only, except shift notices (BR-24). Cascades win (MS-6).

**Volunteering**

- **BR-22 Conditions.** The CFG-06 flag "Pre-member volunteering" on for the event's region (seeded off, OQ-4); the volunteering opt-in in force; a linked parent; a `navigation` or `refreshments` shift on site at a `mobile_session`, `centre_drive` or `awareness` event (never `typing`), marked "Open to pre-members" by the event centre's `centre_coordinator` or `centre_admin`; ending by `pre_member.volunteer_latest_end_time` and before the 18th birthday; daily hours within `pre_member.volunteer_max_hours_per_day` and `volunteer_signup.max_hours_per_day` (DRV-08). Otherwise no sign-up button shows, and the reason does.
- **BR-23 Acceptance.** Always manual, by the event centre's `centre_coordinator` or `centre_admin`, never an `org_lead` (extension of DRV-08 BR-2 and BR-9, proposed). Supervisors see the given name and "Under 18", never number, age or date of birth; no desk, photo or outreach roles or list access (DRV-08 BR-4); photos exclude anyone who looks under 18 (DRV-08 BR-24); the holder accepts the volunteer rules (DRV-08 BR-10).
- **BR-24 Parent notice.** Each acceptance and material change (DRV-08 BR-20) sends the linked parent the event, date, times, meeting point and centre phone, as the sign-up screen announces. A change breaking BR-22 releases the sign-up with notices to both.
- **BR-25 Recognition.** No badge or certificate while the account is `pre_member` (GMA-01; DRV-08 BR-27 waits for level 1); the record stays and DRV-08 and GMA-01 decide after conversion (OQ-7).

**Parent status and withdrawal**

- **BR-26 Status only.** P2 shows per consent: given name, state ("Pre-member", "Ended at 18 on DATE", "Closed on DATE"), date, consent reference, version, route and volunteering; never quizzes, sign-ins, messages or other activity.
- **BR-27 Withdrawal.** The consenting parent withdraws on P2 after step-up, in writing at a desk with a document (staff record it on B1), or by a signed letter to support matching the form (support finds the consent from the holder's or parent's number in USR-01; in doubt it asks for a desk visit). Another legal representative's objection made in person with relationship proof counts as a withdrawal. In the same commit `account: pre_member → pending_deletion` (parent), budgeted messages stop, open sign-ups are `released` with the reason group `account_closed` ([02 §15.1] CS-7), and both are told. [02 §10.1.1] has no way back to `pre_member`, so the confirmation says the account will be deleted after `account.deletion_cooling_off_days` and the holder may apply again afterwards. Withdrawing only the volunteering opt-in releases open pre-member sign-ups and keeps the account.
- **BR-28 Holder deletion.** Through ACC-06: `account: pre_member → pending_deletion` (holder); the confirmation says it cannot be cancelled; the parent is told.

**Majority and conversion**

- **BR-29 18th birthday.** At 00:00 ([02 R-5]) the consent becomes `ended_majority`, not a withdrawal; the parent link, P2 actions and parent messages end after one final notice; journey messages and volunteering end; the conversion invitation goes at `quiet_hours.end_time`; the account stays `pre_member`.
- **BR-30 Conversion.** Until 23:59 of the day `account.pre_member_conversion_days` after the birthday, S6 shows the versions in force of `consent.ordinary_data`, `terms.user` and `notice.privacy`, nothing pre-ticked; agreeing records them as ACC-01 BR-16 does and moves `account: pre_member → active` (holder). Number, chat, settings, names, date of birth (read only; corrections via ACC-06), region and quiz and shift history stay; the level stays 0; DPR-01's setup opens pre-filled and grants the donor role. "Not now" keeps `account.pre_member`. Reminders go `pre_member.conversion_reminder_days` before the window ends.
- **BR-31 Window end.** At 00:00 after the window, `account: pre_member → pending_deletion` (`system`) with the execution date and "Become a donor instead". Converting during the cooling-off makes the account `active`, LCY-05's reading of the cancel transition of [02 §10.1.1] for a holder who is now an adult (OQ-5); otherwise ACC-06 executes.

**Staff, flags and records**

- **BR-32 Visibility.** B1 finds an open application only by code and a consent only by consent reference; once the account exists centre staff see nothing of it ([02 §10.1.1]). `support_agent` sees in USR-01 state, given name, region, route, consent status and the masked parent link, never quiz progress. Every view is audited.
- **BR-33 Flags.** A region's flag turned off blocks new applications, recordings and pre-member sign-ups there; existing accounts, conversions, withdrawals, deletions and due messages continue ([02 R-7]).
- **BR-34 Retention and audit.** Consent records and scans stay as evidence for the PRV-04 consent-record period after the consent ends, unlinked after deletion; the rest follows ACC-06 and [02 §15.2]. Audit ([02 R-2], PRV-03, [00 §4.7 SG-13]): applications and their endings; approvals, refusals and holds; B1 checks, recordings and links with actor, role and scope; withdrawals and objections with route; conversions; staff and support views.

| Parameter or setting | Default | Who can change |
|---|---|---|
| `eligibility.age.min_years` [01 §4.1] | As [01 §4.1] (legal, L1) | Rule profile only (RUL-01, CFG-01) after medical sign-off |
| `account.pre_member_conversion_days`, `account.deletion_cooling_off_days` [02 §16.8] | As [02 §16.8] ([02 §17 OI-11]) | Lead product manager in [02 §16.8]; ACC-06 for the cooling-off |
| `account.pre_member_min_age_years` (proposed for [02 §16.8]) | 16, as [00 §2.1 Pre-member] states | `platform_admin` by configuration release after legal confirms (OQ-1) |
| `pre_member.application_valid_days`; `pre_member.max_minors_per_parent_count`; `pre_member.parent_link_valid_minutes` (proposed) | 14; 5; 15 | `platform_admin`, configuration release |
| `pre_member.volunteer_latest_end_time`; `pre_member.volunteer_max_hours_per_day` (proposed) | 20:00; 4 | Same, after legal review |
| `pre_member.application_reminder_days`; `pre_member.conversion_reminder_days`; `pre_member.countdown_milestone_days` (proposed CFG-05 registered settings) | 3; 30 and 7; 365, 180 and 30 | `platform_admin` (CFG-05 BR-28) |
| `pre_member.content_max_per_month_count`; `pre_member.content_send_start_time`, `pre_member.content_send_end_time` (same) | 2, never above `contact_budget.promotional.max_count`; 16:00 to 20:00, always outside `quiet_hours.start_time` to `quiet_hours.end_time` | Same |
| CFG-06 flags "Pre-member accounts" and "Pre-member volunteering", per region | Off; volunteering off until OQ-4 closes | `platform_admin` (CFG-06) |
| Quiz seed (BR-18) | Seven topics in every enabled donor locale | `platform_admin` through CNT-01 review |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Application code, token, QR code | Short code; single-use token | Yes | One open per number (BR-4) | Erased when the application ends |
| Application status | `open`, `held`, `approved`, `expired`, `cancelled`, `refused` with `age_out_of_band`, `number_taken`, `duplicate`, `parent_not_eligible` or `review_refused` (proposed CFG-07 codes) | Yes | BR-4, BR-7, BR-8 | Record values, not lifecycle states |
| Route | `oneid`, `in_person` | Yes | Changeable while open | Applicant; B1 |
| Number, method, time | E.164; ACC-01 | Yes | ACC-01 BR-2 to BR-4 | Personal; becomes the binding |
| Given name | Text, 2-50 characters | Yes | ACC-01 | Personal; holder, parent, B1 before recording, supervisors, support |
| Date of birth and source | Date; `declared`, `parent_confirmed`, `document_checked` | Yes | BR-1, BR-7 | Personal; holder, parent on P1, B1 before recording, support |
| Region; district | SHD-01 codes | Region | SHD-01 | Personal; holder, support |
| Language, SMS alphabet; chat | LOC-01; ACC-02 | Yes; no | LOC-01 | Holder |
| Consent record | PRA-01 BR-22 fields; giver; subject; consent reference | Yes | BR-6 | Evidence; compliance officer |
| Consent status | `in_force`, `withdrawn` (by whom, route, time), `ended_majority`, `ended_account_closed` | Yes | BR-27 to BR-31 | Proposed to PRV-01; holder, parent |
| Volunteering opt-in | Yes or no, with history | Yes | BR-22, BR-27 | Holder, parent |
| Parent | Account link (required by OneID, optional in person); full name from OneID or as written; relationship | Yes | BR-5, BR-12 | The parent's personal data; parent, support (masked), compliance officer |
| OneID evidence | Transaction reference, time, result | OneID route | ACC-04 | No images, biometrics or document copies |
| In-person evidence | Centre, site or event, recorder, document types checked, scan, entered-from-paper flag | In person | BR-11 | Compliance officer; the recording centre's `centre_admin` |
| Quiz progress | Topic, version, best score 0-5, completed at | No | BR-19 | Holder only |
| Journey log; conversion | Kind, time, monthly count; window end, converted at | System | BR-20, BR-30 | Support |

Reference data: the relationship list; DNR-01's document types [03 §4] plus the birth certificate and guardianship or trusteeship decision (proposed); the quiz seed; the PRA-01 keys; the CFG-07 codes; the CFG-06 flags; the SHD-07 event switch.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | 16th or 18th birthday today; born 29 February; wrong device clock | Platform date in Asia/Tashkent with R-DATE-04 (BR-1) |
| E-2 | The applicant turns 18 before approval | Refused "You are 18: register yourself"; erased (BR-7) |
| E-3 | The parent corrects the date outside the band | Refused and erased with the right date or route (BR-7) |
| E-4 | Expired application; new one started | New code; nothing carried over (BR-4) |
| E-5 | Someone else registers the number meanwhile | Application cancelled; link void (BR-4) |
| E-6 | Parent and child share one number | One account per number (ACC-01 BR-10): a bound number signs in and sees no offer; S2 says the applicant needs their own number |
| E-7 | OneID down or signature fails | Entries kept; retry; in-person route (BR-9) |
| E-8 | Approver under 18 by OneID, or account suspended, banned, locked, under review or pending deletion | Refused neutrally; another parent or in person (BR-5, BR-9) |
| E-9 | Both parents approve at once | First commit wins (BR-13) |
| E-10 | One adult approves many applications, or the same child twice | Held or refused (BR-8); patterns to TRS-03 |
| E-11 | Someone falsely claims to be the parent | Declaration (BR-5); a report (SAF-02) opens identity review (USR-02); the real legal representative's objection ends the account (BR-27); a direct closure path is OQ-5 |
| E-12 | A form signed at home, brought by the applicant alone | Refused (BR-10) |
| E-13 | No relationship proof at the desk | Not recorded; the application stays open (BR-11) |
| E-14 | The recorder is the applicant's parent or relative | B1 refuses that person's confirmation and link; a colleague records (BR-11, BR-12) |
| E-15 | No connection at a school session | Paper fallback below |
| E-16 | A pre-member walks in to donate or comes to a typing event | Refused on document age, nothing recorded (BR-17); typing anonymous only (DRV-07 BR-6) |
| E-17 | A pre-member opens a request share link or family invitation | Public card with their donation date (BR-15) |
| E-18 | The pre-member's number becomes dormant or is reissued | ACC-05 rules; parent messages still reach the parent's own number |
| E-19 | The pre-member moves to a region with the flag off | Account continues; shifts only where on (BR-33) |
| E-20 | The linked parent account is deleted or, from V1, deceased | Consent stays in force; P2 and parent messages end; withdrawal by desk, letter or another representative (BR-27) |
| E-21 | A `reaccept` version of `consent.parental` | Existing scope kept (PRA-01 BR-19); a wider scope only after the parent accepts on P2 |
| E-22 | The holder declines the conversion texts | Stays `pre_member` until the window ends (BR-30) |
| E-23 | A date-of-birth correction pending at the birthday | Conversion waits for ACC-06; a later date restarts the countdown, an earlier one opens S6 |
| E-24 | Legal hold at the window end | ACC-06 postpones execution and tells the holder; conversion stays possible (BR-31) |
| E-25 | A shift moved past the latest end time, past the 18th birthday or to a typing event | Sign-up released with notices to both (BR-24) |
| E-26 | A pre-member misuses reports | SAF-03 limits; support may contact the linked parent; closure only under BR-27, BR-28, BR-31 (OQ-5) |
| E-27 | Parent and holder use different languages | Each gets their own; the form prints in the parent's (section 11) |

**Degraded connection and paper fallback** (in-person route, [00 §5.3]):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Find the application | Code typed instead of scanned | Not readable | Code written on a blank `consent.parental` form printed in advance (PRA-01 BR-17) | Code entered at back-entry; honoured when the form predates the expiry |
| Checks and signature | "Not saved" until confirmed (DP-1) | Not recorded | Ticks, parent's details, recorder's name and signature on the form | Typed with the original time and "entered from paper" (DP-6, DP-9) before the site's or event's close-out (RPT-05) |
| Creation and messages | Only after confirmation | Nothing created | None | Account created at back-entry; messages follow it (DP-8) |

**Offline and low-literacy** ([00 §5.2]):

- **OL-1 No connection.** Delivered messages stay readable; the code is printed on S3's PDF for the desk; school sessions fall back to paper.
- **OL-2 No smartphone.** An account needs the applicant's own number [02 §10.1]; any phone receives the transactional messages; S4 needs a browser. A parent without a smartphone signs in person and gets no messages (BR-12).
- **OL-3 Shared phone.** One number holds one account (E-6); bodies hold the given name and no health content; PIN lock under ACC-05.
- **OL-4 Low literacy.** Staff read the consent summary aloud; one question per screen; icons with words; plain-language variants (PUB-06).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl, ru, Karakalpak and donor English (LOC-01, LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen ([00 §5.1] MS-4).
- **OL-6 Data cost.** Quizzes and S4 are text only; the low-bandwidth mode applies (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing |
|---|---|---|---|---|---|---|
| Application created; expiring; refused, held or expired | BR-4, BR-7, BR-8 | Applicant | `personal` | T | Bot, SMS fallback | At once; reminder days before expiry |
| Account ready | BR-13 | Holder | `personal` | T | Bot, SMS fallback, inbox | At once |
| Approval confirmed, with consent reference and withdrawal routes | BR-13 | Linked parent | `personal` | T | Bot, SMS fallback, inbox | At once |
| Countdown, new topic, open shifts | BR-20 | Holder | `personal` | B (promotional) | Bot, inbox | Send window; monthly cap |
| Shift accepted or changed | BR-24 | Linked parent | `personal` | T | Bot, SMS fallback | At once |
| Consent withdrawn or account closing; volunteering changed | BR-27, BR-28 | Holder; linked parent | `personal` | T | NTF-01 cascade | At once; ACC-06 notices follow |
| Consent ended at 18 | BR-29 | Linked parent | `personal` | T | NTF-01 cascade | Birthday, `quiet_hours.end_time` |
| Conversion invitation, reminders, window ended | BR-29 to BR-31 | Holder | `personal` | T | NTF-01 cascade | Birthday morning; reminder days; at once |
| Held approval | BR-8 | `platform_moderator` | — | Task | Admin Portal | At once |

No message is `health` class; bot messages carry the official-handle footer ([00 §5.1] MS-7); NTF-03 assigns template keys. **Calls:** ACC-01, ACC-02, ACC-04, ACC-05, ACC-06, PRV-01, PRA-01, NTF-01, NTF-03, CFG-05, CFG-06, CNT-01, DRV-08, SHD-07, SHD-08, SAF-02, SAF-03, PRV-03, DPR-01. **Called by:** ACC-01 and BOT-01 (under-age outcome), USR-01, USR-06, DRV-08, RPT-05; NTF-05, PUB-09, GAM-02, GMA-01 and GMA-03 read the state to exclude pre-members.

## 10. Permissions and privacy

- **Who may do what.** Section 3. Proposed ACC-07 rows (OQ-6): "Pre-member surfaces (LCY-05, V2)", own-account rights of the holder only; "Record a parent's signed form or written withdrawal (LCY-05, V2)", `full` for `centre_registrar`, `centre_coordinator` and `centre_admin` within site or event scope, `read` for `compliance_officer`, `none` otherwise. Nobody signs, ticks or accepts for another person ([00 §4.7 SG-9]).
- **Data classes.** The minor's data and quiz progress are ordinary personal data; the parent's name, relationship, link, OneID evidence and the scan are the parent's personal data. Nothing is health data, so ZRU-547 Art. 25 and medical secrecy (Health Law 265-I Art. 45) are not engaged.

| Flow | Legal basis | Operator (`OD-14` default) |
|---|---|---|
| Application before approval | The applicant's own request, at most `pre_member.application_valid_days` (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4] LC-6; OQ-2) | Platform operator; Telegram and SMS gateways as processors |
| Pre-member account, quizzes, messages | Parental written consent, on paper or e-signed (ZRU-547 Art. 21; `OD-09` default by analogy) | Platform operator |
| Shift sign-ups to supervisors | `consent.optin.pre_member_volunteering` | Platform operator; centre staff under their undertaking (PRA-03) |
| Parent's details and evidence | Proof of the consent ZRU-547 Art. 21 requires, stated on P1 and the form; legal names it in the PRV-04 register | Platform operator; the recording centre files the paper for it (PRA-03, (unverified)); OneID as processor |
| Window after the 18th birthday | The parental consent's stated term, limited to the account and conversion messages (OQ-2) | Platform operator |
| After conversion | The holder's own ordinary-data consent (PRV-01) | Platform operator |

The minor never consents (ACC-01 BR-14); withdrawal follows BR-27; new text versions follow PRA-01 BR-19; retention and audit follow BR-4 and BR-34.

## 11. Localization and regional notes

- Working terms, final through LOC-03 and CFG-04: "Pre-member" (bo'lajak donor a'zo / предучастник); "Parent's consent" (ota-ona roziligi / согласие родителя); "Legal representative" (qonuniy vakil / законный представитель); "Trustee" (homiy / попечитель) and "Birth certificate" (tug'ilganlik haqida guvohnoma / свидетельство о рождении) are (unverified) legal terms (OQ-1).
- Applicant, holder and parent each keep their own language and SMS alphabet (LOC-01); the form prints in the parent's language and states that the uz-Latn text prevails (PRA-01 BR-8); texts address holders and parents formally ("Siz", "вы").
- Dates DD.MM.YYYY; ages, birthdays and midnight in Asia/Tashkent [03 §9], never the device clock. Regions per [03 §3]; schools, academic lyceums and colleges are where 16- and 17-year-olds study (working list, (unverified)).
- Families decide together and some prefer contact through a particular member [03 U15]: either parent may consent and chooses the account linked, and parent messages name the state only. Households share phones [03 U5], hence E-6.

## 12. Analytics and success metrics

Events, without free text: `pm_offer_shown` (age band, region, channel), `pm_application_created` (route), `pm_application_ended` (outcome, code), `pm_consent_recorded` (route, site or school, from paper), `pm_quiz_completed` (topic, score band), `pm_message_sent` (kind, channel), `pm_shift_signup` (state), `pm_withdrawal` (route, type), `pm_deletion` (cause), `pm_converted` (days after the birthday), `pm_first_donation` (days after conversion, from SHD-05). KPIs: G1 to G5; approvals by route and region; days to approval; age refusals; withdrawal rate; conversion and first-donation rates against 18-year-olds who were never pre-members; journey opt-outs.

## 13. Acceptance criteria

1. **AC-1 (BR-1, E-1).** Given the seeds and today 13.10.2027, when an applicant confirms 13.10.2011, then S1 offers the application; for 14.10.2011 nothing is stored and S9 names 14.10.2027 and 14.10.2029; for 13.10.2009 adult registration continues; a 29.02.2012 birth converts from 01.03.2030.
2. **AC-2 (BR-1, BR-33, E-6).** Given a region with the flag off, or a number bound to an account, then no offer shows and ACC-01 applies unchanged.
3. **AC-3 (BR-2, BR-3).** Given S1, when "Not now" is pressed, then nothing remains; when an application is created, then it holds only the BR-3 fields, no consent record exists, and S3 shows code, QR code, link and expiry.
4. **AC-4 (BR-4, E-4, E-5).** Given an open application, then a second on the same number is refused; after `pre_member.application_valid_days` it is erased, the reminder having gone `pre_member.application_reminder_days` before; when another person registers the number, it is cancelled and its link says so.
5. **AC-5 (BR-9, E-7).** Given the link opened signed out, then only the neutral line shows; when a level-0 parent signs with OneID, then the account is `account.pre_member` and the parent's account `identity_level.level_2`; a used link shows "Already used"; with OneID down, entries stay and the in-person route is offered.
6. **AC-6 (BR-5, E-8).** Given an approver whom OneID shows under `eligibility.age.min_years`, or whose account is `account.suspended`, then approval is refused and nothing is created.
7. **AC-7 (BR-5, BR-6).** Given P1 without relationship or declaration, then "Sign with OneID" is unavailable; after signing with volunteering ticked, PRV-01 holds `consent.parental`, `declaration.parental` and `consent.optin.pre_member_volunteering` with key, version, locale, channel OneID, method electronic signature and time, and P1 shows the consent reference.
8. **AC-8 (BR-7, E-2, E-3).** Given P1 on 13.10.2027 showing 01.05.2010, when corrected to 01.05.2012, then approval is refused with "you can apply from 01.05.2028" and the application erased; an applicant turned 18 before approval is told "register yourself".
9. **AC-9 (BR-8, E-10).** Given a parent at `pre_member.max_minors_per_parent_count`, when they approve another, then it is held with a `platform_moderator` Task and no account until approved; the same given name and date of birth again is refused.
10. **AC-10 (BR-10, E-12).** Given B1 at an enabled site, when the applicant comes alone with a form signed at home, then recording is refused; a school event without the switch offers no recording.
11. **AC-11 (BR-11, E-13, E-14).** Given B1, when a check, the parent's name, the relationship, the scan or the "not a relative" tick is missing, then "Confirm" is unavailable; no field accepts a document number; both printouts carry code, given name, date of birth, region, consent reference and version stamp.
12. **AC-12 (BR-12).** Given B1's QR code, when the parent scans it signed in within `pre_member.parent_link_valid_minutes`, then B1 shows "Parent account linked" with the masked number; later the code is void; the recorder's own account is refused; unlinked, the volunteering box is disabled.
13. **AC-13 (BR-13, E-9).** Given two approvals committed at once, then one account exists and the other approver sees "Already approved"; the account has `phone_verification.verified`, `identity_level.level_0`, the bot chat link, the date-of-birth source and the "pre-member" tag, and both are told.
14. **AC-14 (BR-14, BR-15, E-17).** Given a pre-member, when they open booking, an intent, a pledge, request creation, the PINFL step, leaderboards or voting, then each refuses with "Available from DATE, when you turn 18" and no medical wording; S4, quizzes, public pages and an invitation's public card work.
15. **AC-15 (BR-16).** Given an approved request and a national broadcast in the pre-member's region, then the pre-member has no `donor_status` and is in no RSP-01 match, NTF-05 audience, DNR-01 result or PUB-09 count.
16. **AC-16 (BR-17, E-16).** Given every LCY-05 screen, quiz and form, then none asks about health, body, medicines, travel, tattoos, habits or family medical history and none has free text; at a centre desk the document age refuses donation and nothing is recorded.
17. **AC-17 (BR-18, BR-19).** Given a quiz, when answered, then each answer shows its explanation and link, only the holder sees the best score, retakes work, and no badge, ranking, share card or reward results.
18. **AC-18 (BR-20).** Given three journey messages due in one month, then at most `pre_member.content_max_per_month_count` go, within the send window, by bot or inbox, never SMS; countdown messages fire at `pre_member.countdown_milestone_days`; nothing budgeted goes from the 18th birthday.
19. **AC-19 (BR-21, E-18, E-27).** Given an in-person consent without a link, then no parent message is sent; given a linked parent using ru and a holder using uz-Cyrl, then each gets their own language and the parent only the state; a dormant holder number does not stop parent messages.
20. **AC-20 (BR-22, BR-23).** Given the flag on, the opt-in in force and a linked parent, when the holder opens a `navigation` shift open to pre-members ending 19:00 before the birthday, then they can apply and only the event centre's `centre_coordinator` or `centre_admin` can accept, seeing the given name and "Under 18"; a `photo` shift, a `typing` event, or a shift ending after `pre_member.volunteer_latest_end_time` or on the birthday shows no sign-up.
21. **AC-21 (BR-24, BR-25, E-25).** Given an accepted sign-up, then the parent gets event, date, times, meeting point and phone; a move past the latest end time releases it with notices to both; a completed shift gives no badge or certificate while `pre_member`.
22. **AC-22 (BR-26).** Given P2, then the parent sees only given name, state, date, consent reference, version, route and volunteering; setting volunteering to "no" releases open pre-member sign-ups and keeps the account.
23. **AC-23 (BR-27, E-11, E-20).** Given a withdrawal on P2 after step-up, then in the same commit the account is `account.pending_deletion`, budgeted messages stop, open sign-ups are `released` with `account_closed`, both are told and no cancel is offered; another representative's objection recorded on B1 with relationship proof does the same.
24. **AC-24 (BR-28).** Given a holder's deletion request, then the confirmation says it cannot be cancelled, the account is `account.pending_deletion`, the parent is told and ACC-06 executes after `account.deletion_cooling_off_days`.
25. **AC-25 (BR-29).** Given 00:00 of the 18th birthday, then the consent is `ended_majority`, P2 shows "Ended at 18 on DATE" without actions, the parent gets one final notice, the journey and volunteering stop, and the invitation goes at `quiet_hours.end_time`.
26. **AC-26 (BR-30, E-22, E-23).** Given the window, when the holder agrees on S6, then the account is `account.active` with the same number, chat, settings, name, date of birth and quiz history at `identity_level.level_0`, and DPR-01's setup opens pre-filled; "Not now" keeps `account.pre_member`; a pending ACC-06 correction makes S6 wait.
27. **AC-27 (BR-31, E-24).** Given no conversion by the window end, then at 00:00 after it the account is `account.pending_deletion`; converting in the cooling-off makes it `account.active`; otherwise it becomes `account.deleted` with `phone_verification.detached` and `telegram_link.not_linked`; a legal hold postpones execution with a notice.
28. **AC-28 (BR-32, E-26).** Given a registrar after recording, when searching the holder's name or number, then nothing is found and a code finds only open applications; support sees state, given name, region, route, consent status and masked link but no quiz progress, audited; repeated reports by a pre-member hit SAF-03 limits.
29. **AC-29 (BR-33, E-19).** Given the flag turned off in a region, then new applications, recordings and pre-member sign-ups there are refused while existing accounts, conversions, withdrawals and due messages continue.
30. **AC-30 (E-15).** Given a school session offline, when forms are back-entered before close-out with codes and original times, then accounts are created "entered from paper", including for applications that expired after the form's date, and messages follow creation.
31. **AC-31 (BR-34, E-21).** Given an executed deletion, then consent records and scan remain unlinked for the PRV-04 period and BR-34's audit entries exist; given a `reaccept` version of `consent.parental`, then existing scope holds until the parent accepts on P2.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Electronic form of the parental written consent (BR-6, BR-9) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID", applied by analogy: a form signed in person or the OneID electronic signature | Legal / State Personalization Center | Methods of `consent.parental` in PRA-01 |
| `OD-14` | Operator of pre-member data and of the forms centres collect (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table; PRA-03 |
| [02 §17 OI-11] | `account.pre_member_conversion_days`; the proposed `account.pre_member_min_age_years` | [02 §16.8] | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | Parameters |

1. **OQ-1** Does a OneID signature by an adult whose relationship is attested, not verified, satisfy ZRU-547 Art. 21's parental written consent, and are the relationship list, the documents of BR-11 and the floor of 16 right? Recommended: yes with `declaration.parental`, relationship verified on the in-person route, 16 as [00 §2.1 Pre-member] states. Owner: legal with the State Personalization Center.
2. **OQ-2** What is the legal basis for holding an application before approval and the account between the 18th birthday and conversion? Recommended: the applicant's own request for at most `pre_member.application_valid_days`, then the consent's stated term limited to the account and conversion messages. Owner: legal.
3. **OQ-3** Does "withdrawn in the same form" (ZRU-547 Art. 21) require a OneID signature or a written statement? Recommended: execute any authenticated withdrawal at once, since stopping processing is protective. Owner: legal.
4. **OQ-4** Is there a statutory limit on volunteering by 16- and 17-year-olds, and is BR-22 enough? Recommended: flag off until legal confirms, then BR-22 as written. Owner: legal with product.
5. **OQ-5** For the owner of `02-lifecycles`: confirm that conversion during the cooling-off after a window end returns to `active` (BR-31); add "consent found invalid", triggered by `compliance_officer`, to `pre_member → pending_deletion` (E-11, E-26); add `account.pre_member_min_age_years` to [02 §16.8]. Recommended: adopt. Owner: lead product manager.
6. **OQ-6** For other owners: ACC-01 BR-14 and BOT-01 BR-13 (keep entries for an application), ACC-01 BR-19 (tag `pre_member_event`); PRA-01 keys `consent.parental`, `declaration.parental`, `consent.optin.pre_member_volunteering`; the ACC-07 rows of section 10 and the SG-2 extension; DRV-08 BR-2, BR-9 and BR-29; the CNT-01 type `quiz`; giver and subject in PRV-01; the SHD-07 switch; CFG-07 codes; CFG-05 registered settings. Recommended: adopt. Owner: lead product manager with each owner.
7. **OQ-7** Should completed shifts and quizzes count toward recognition after conversion? Recommended: no at V2; revisit with data. Owner: product with GMA-01.
8. **OQ-8** Should a parent verified by MyID alone be accepted? Recommended: no; the OneID electronic signature is the electronic written form PRA-01 BR-16 allows. Owner: legal.
9. **OQ-9** May school staff witness forms when no centre team attends? Recommended: no at V2; they hold no undertaking (PRA-03). Owner: product with the RBTC and legal.
