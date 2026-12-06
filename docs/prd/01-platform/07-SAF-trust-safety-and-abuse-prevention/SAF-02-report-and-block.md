# SAF-02 — Report and block

| Field | Value |
|---|---|
| Feature ID | SAF-02 |
| Portal | Platform (cross-cutting) |
| Area | Trust, Safety and Abuse Prevention |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | SAF-05, USR-04, TRS-01 (depend on this feature); SAF-01, SAF-03, SAF-04, TRS-02, CFG-05, CFG-06, CFG-07, NTF-01, NTF-02, NTF-03, BOT-01, BOT-02, BOT-04, REQ-03, REQ-04, REQ-05, RSP-01, RSP-02, RSP-03, RSP-04, RSP-05, RSP-06, PUB-03, PUB-04, APT-01, DPR-08, GAM-05, GMA-01, GMA-03, MOD-01, MOD-03, ONB-02, ONB-06, DNR-09, OUT-01, OUT-02, CNT-01, CNT-02, USR-01, USR-02, USR-06, ACC-05, ACC-06, ACC-07, PRV-02, PRV-03, PRV-05, PRA-01, LOC-01, LOC-02, LOC-03; V1: TRS-03, NTF-04, USR-07, USR-09, PRV-04, PRA-02, PRA-04, PRA-05, PRA-06, ACC-09, GRW-02, GRW-04, GRW-05, DRV-08, DPR-09, CNT-03; V2: LCY-05, NTF-07 |

## 1. Summary

SAF-02 gives every person who meets Bedonor a short way to tell the operator that something is wrong, and a way to stop one other account from reaching them. "Report" sits one tap from every reportable thing: a request card, a pledged donor or a requester, a message relayed through the bot, a public donor profile or leaderboard row, centre and platform content, a message from a centre or from Bedonor, and a phone number, bot, channel or website outside Bedonor that pretends to be Bedonor or asked for money. The reporter picks one `report_reason` code (CFG-07), may add a description, screenshots and the number or handle that contacted them, and the system attaches a snapshot of what they saw. Each submission joins the single open moderation report about its subject [00 §2.14 Moderation report] or opens one, sets its priority and lands in the global moderation queue that platform moderators work under TRS-01; the reporter receives a reference, a "received" notice and, when the item is decided, a generic outcome, and is never named to the person reported. A personal block [00 §2.14 Personal block] takes effect at once and stops relay messages, request matching, alerts, new pledges and invitations between two accounts, without telling the other person and without ever stopping a donation or a centre's work. Staff use the same intake for staff referrals, and support files reports and blocks for people who ask by phone or chat. Reference platforms: Roktoshare, Blood Link and Friends2Support put report and block next to donors and requests, and the matching-platforms research documents the "travel money" scam and number harvesting that SAF-02 is built to catch, and finds no reason catalogue or feedback to reporters on those platforms, which Bedonor adds. The American Red Cross routes support by purpose, which SAF-02 mirrors by sending service complaints and wrong venue details to their own routes rather than to the moderation queue.

## 2. Goals and non-goals

- **Goals:**
  - "Report" is one tap away on every surface listed in 5.1; a report with a reason only takes at most three taps, two from a shortcut.
  - At least 70% of opened report forms end in a submission; median time from opening the form to sending under 30 seconds when no details are added.
  - At least 98% of signed-in submissions whose item is decided receive their outcome notice (BR-14) within one hour of the decision, or of the end of the quiet-hours window.
  - Zero cases in which a reported person is shown who reported them.
  - Zero relay messages, request alerts or new pledges between two accounts after a block between them commits.
  - At least 99% of submissions about a subject that has an open item attach to it instead of opening a second item; the share of user submissions ending `report.actioned` is reported monthly by reason and subject type.
- **Non-goals** (owner in brackets): triage, interim hides, actions, reviewer notes, SLA escalation and the platform moderators' console (TRS-01); auto-holds and the PII checklist (SAF-05); the masked contact relay itself, scam warnings and pattern detection (SAF-01); throttling values, the light challenge, duplicate accounts and blocklists (SAF-03; TRS-03 from V1); sanctions and their notices (USR-04; ladder SAF-04, V1); appeals against decisions (SAF-04 with MOD-01 and TRS-02); fraud cases and takedown requests to Telegram (TRS-03, V1); disclosures to the police or courts (PRA-04, V1); complaints about a service, a centre visit or staff conduct (USR-06 at MVP, USR-07 from V1); wrong hours, addresses or phones of a venue (APT-01 `venue_info_report`); opting out of messages (NTF-02) and a centre's do-not-contact flag (DNR-09); hiding one's own profile (DPR-08) and leaderboard hide-on-request (GMA-03); the texts of the reason codes (CFG-07); security incidents and access anomalies (PRA-05, PRA-06, V1).

## 3. Users and roles

| Actor | What they do in SAF-02 |
|---|---|
| `guest` [00 role guest] | Reports public subjects without files (BR-6); cannot block |
| Account holder: `donor`, `requester` and every other role in a personal capacity | Reports and blocks as an own-account right ([00 §4.1] rule 9); follows, adds information to and withdraws own submissions; manages the block list |
| `invitee` (not a role) | Reports the request whose family link they hold, as a guest or a donor (REQ-05) |
| `family_proxy`, `team_champion`, `org_lead`, `event_volunteer` (V1) | Report and block on their own objects through the donor rights |
| Centre roles (`centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator`, `centre_admin`) | Staff referrals for subjects within their scope (BR-20); `centre_moderator` and `centre_admin` see the "Reported" marker on their centre's requests (BR-16) |
| `regional_coordinator` (V1) | Reads the marker on requests of its viloyat ([00 §4.6 M44]) |
| `platform_moderator` [00 P10] | Works items in TRS-01 with submissions, snapshots, files and reporter identity ([00 §4.6 M44]); asks reporters questions (BR-13); files staff referrals |
| `support_agent` [00 P10] | Files reports and adds or removes blocks on a person's behalf (BR-21, BR-34); sees counts and states, never evidence (USR-01 BR-24) |
| `platform_admin` [00 P9] | Keeps the settings of section 6 and the guest-reporting flag ([00 §4.6 M51]) |
| `compliance_officer` | From V1, items escalated to it (PRA-05, PRA-06; M44 note); data-subject requests covering SAF-02 data (ACC-06; PRA-02 from V1) |
| `system` | Validates, snapshots, attaches, opens, re-opens and closes duplicates, sets priority, sends notices |

Personas: [00 P1, P2, P3, P4, P6, P10].

## 4. User stories

1. As a relative who needs donors tonight [00 P3], when a "donor" phones me and asks for transport money, I want to report the number in two taps and be told not to pay, so that nobody else is cheated.
2. As a first-time donor [00 P1], when a requester keeps writing to me through the bot, I want to block them from the message itself, so that it stops without a confrontation.
3. As a regular donor [00 P2], when a Telegram channel uses my alias and photo to collect money, I want to report the channel with a screenshot, so that Bedonor can act against the impersonation.
4. As the mother of a child with thalassaemia [00 P4], when a request shows my child's photo, I want the report treated as urgent, so that the photo does not stay public for days.
5. As a reporter, I want to know that my report arrived and how it ended, so that I trust the route, without being exposed to the person I reported.
6. As a donor who blocked someone by mistake, I want to unblock them from my settings, so that we can be in contact again.
7. As a desk registrar [00 P6], when a family shows me messages in which a pledged donor demands money, I want to refer that donor to platform moderators from the pledge list.
8. As a platform moderator [00 P10], I want every report about one subject in one item, with a snapshot, a reason and the reporter's history, so that I decide quickly and fairly.
9. As a person reported in bad faith, I want nothing to change for my request or profile until a platform moderator decides, so that a grudge cannot take my request down, and I want repeated false reporting to be noticed.
10. As a guest who saw a fake Bedonor bot, I want to report it without registering, so that warning Bedonor costs me nothing.
11. As a person who cannot use the app, I want support to file the report or the block for me, so that I am protected too.

## 5. How it works

### 5.1 Entry points

| Surface (owner) | Subject (BR-2) | Who | Shortcut or preset |
|---|---|---|---|
| Request card and final page (REQ-04, PUB-04); request detail in the needs feed (RSP-02); pledge detail (RSP-03) | `request` | Guests on public pages; signed-in users | "Someone asked me for money" → `scam_or_payment_request`; "This is a fake copy" → `impersonation` (REQ-04 BR-9) |
| Request alert in the bot (RSP-05, BOT-02) | `request` | Matched donors | "Report" link → mini app (BOT-04) |
| Relayed message in the bot (SAF-01) | `person` (the sender) | Both sides of the relay | Inline "Report" and "Block" |
| Pledge row on the requester dashboard (REQ-03); pledge detail on the donor side (RSP-03) | `person` | Requester and accepted delegate; pledged donor | "Report" and "Block" in the row menu |
| "Someone contacted me and asked for money" on the requester dashboard (REQ-03) | `outside_contact` | Requester | `scam_or_payment_request` |
| Public donor profile, leaderboard row, badge feed (DPR-08, GAM-05) | `person` | Anyone; blocking only when signed in | Privacy problem → `personal_data_exposed` |
| Centre and venue pages (PUB-03, APT-01); badge pages (GMA-01); articles (CNT-01); banners (CNT-02) | `published_content` | Anyone | "Report wrong information" stays APT-01's |
| "Report a fake bot or channel": bot Help (BOT-01), page footers, impersonation warnings (CNT-02) | `outside_contact` | Anyone, including unlinked chats | `impersonation` |
| "Report this message" link in the footer of centre and platform messages in the bot (OUT-01, NTF-05, CNT-02) | `message` | The person who received it | — |
| "My reports" and "Blocked people" in the account menu, web and mini app | — | Account holders | Follow, add information, withdraw; unblock |
| Staff launchers: request view (MOD-01), pledge list (MOD-03), staff donor record (DNR-09), user view (USR-01 BR-29), support ticket (USR-06) | Any subject in the viewer's scope | Staff | `staff_referral` |
| V1: organisation, team, event and virtual campaign pages, shift screens (ACC-09, GRW-02, GRW-04, GRW-05, DRV-08) | `organisation`, `team`, `event_page`; `person` | As those features allow | — |

### 5.2 Main flow

Reporting, signed in, web or mini app ([00 P3] reports a pledged donor who asked for money):

1. On the pledge row the requester taps "Report" (xabar berish / сообщить о нарушении, working terms). S2 opens with the subject line: the donor's alias as REQ-03 shows it and the request code.
2. S2 lists the reasons offered for a `person` (BR-3), each with its CFG-07 explanation. The requester taps "Asks for money" (`scam_or_payment_request`).
3. S3 shows "What happened? (optional)", "Add screenshots", "Number or Telegram name they used (optional)", "When did it happen? (optional)", "Also block this person" ticked (BR-32), and two lines: what platform moderators will see, and that the person is not told who reported (BR-5, BR-11). The requester types the caller's number and taps "Send report".
4. The system checks the reporter and the limits (BR-1, BR-7), stores the files, takes the snapshot (BR-5) and commits the submission with its reference; it then attaches, opens, re-opens or closes as a duplicate (BR-8), sets the priority (BR-9) and, because "Also block" was ticked, commits the block (BR-24).
5. S4 shows the reference, "Received", the usual review time for the item's priority from `report.review_sla_hours`, the scam warning [00 §2.14 Scam warning] in its current PRA-01 text, and "Blocked" with "Undo".
6. Notify reporter "received" [personal, T] (section 9). The item appears in TRS-01 with the submission, snapshot, contact and files.
7. A platform moderator works the item in TRS-01. When it ends `report.actioned` or `report.dismissed`, the reporter receives one outcome notice (BR-14) and S5 shows the closed status (BR-15).

Blocking in the Telegram bot ([00 P1] receives unwanted relay messages):

1. A relayed message arrives with "Reply" (SAF-01), "Report" and "Block" (bloklash / заблокировать, working terms).
2. The donor taps "Block". The bot asks for confirmation, listing in one line each what the block does (BR-24) and that the other person is not told (BR-26).
3. On "Block" the block commits at once: the relay closes both ways, matching and new pledges between the two stop, and the requester's view of the donor's pledge becomes a count without alias, tier or date. The bot answers "Blocked" with "Undo" and "Also report".
4. Nothing is sent to the other person.

### 5.3 Alternative flows

- **A. Guest report.** On a public page a guest taps "Report"; S2 and S3 omit files and blocking; the SAF-03 light challenge runs before sending; S4 shows the reference and the guidance, and nothing is sent later (BR-6). "Sign in to follow this report" keeps the draft through ACC-01 and sends it as a signed-in submission.
- **B. Report from a relayed message in the bot.** "Report" shows the reason buttons (CFG-07 picker labels) and "Cancel"; after a reason, "Send report" or "Add details", which accepts text, screenshots and forwarded messages until "Send report". A draft without activity for `report.bot_draft_expiry_minutes` is discarded and the bot says so. Other subjects open the mini app (BOT-04) with the subject pre-filled.
- **C. Fake bot, channel, website or number.** From BOT-01 Help, a footer or a CNT-02 warning, the person types a handle, link or number, or forwards a suspicious message to the bot. The value is checked against the official contacts first (BR-18); the subject is the `outside_contact`.
- **D. Outside caller from the requester dashboard.** "Someone contacted me and asked for money" opens S3 with `scam_or_payment_request` and the contact field required; S4 adds the advice to keep recruiting through the family link and the centre (REQ-05).
- **E. Staff referral.** A staff member taps "Refer to platform moderators" on a request, pledge, donor record, user view or ticket, writes the note, may attach files and mark "Urgent" with a justification (BR-20).
- **F. Support on behalf.** After the USR-06 identity check, `support_agent` files the report or the block from the ticket, marked on behalf (BR-21, BR-34).
- **G. Joining, re-opening, duplicates.** A submission about a subject with an open item attaches to it; one bringing something new to an item dismissed within `report.reopen_window_days` re-opens it; one bringing nothing new is closed at once as a duplicate (BR-8).
- **H. Follow-up.** S6 offers "Withdraw" while the item is `report.pending_review` (BR-12), "Add information" while it is open, and the platform moderator's question with "Answer" when one was asked (BR-13).
- **I. Blocking from a pledge row, a pledge detail or a public profile.** As in 5.2, with "End delegation and block" when the other person is an accepted delegate or the author of a co-managed request (BR-24 (e)) and the warning about a number already shared (BR-27).
- **J. Unblocking.** S8 lists the blocks; "Unblock" ends one at once after confirmation (BR-28).
- **K. Refusals.** A limit (BR-7), a cooling-off that blocks `file_report` (SAF-04, V1), a suspended or banned account (BR-1) or an archived subject (EC-42) refuses the report with the reason in neutral words and the support route (USR-06). Blocking is never refused by a sanction (SAF-04 BR-18).

### 5.4 States and transitions

SAF-02 owns the `report` machine with TRS-01 [02 §2.1]; it triggers only the intake transitions below and adds no state or transition ([00 §5.5] RF-3). TRS-01 owns `report: pending_review → in_review`, `in_review → actioned, dismissed, escalated, pending_review`, `escalated → actioned, dismissed`, and `system` applies `actioned → dismissed` when an appeal against the decision is upheld (SAF-04) [02 §13.1].

| State or transition [02 §13.1] | Meaning in SAF-02 | Who/what triggers | Side effects |
|---|---|---|---|
| New item in `report.pending_review` | First submission or referral about a subject that has no open item and no item dismissed within `report.reopen_window_days` (BR-8) | reporter (signed in, or guest under BR-6), `support_agent` on behalf, staff by referral | Priority (BR-9); SLA starts; Notify reporter "received" [personal, T]; centre marker (BR-16); hand-off to GMA-03 for leaderboard rows (BR-10) |
| `report: pending_review → cancelled` | The last user submission was withdrawn before review and no other source holds the item (BR-12) | reporter | Nothing sent to others; evidence kept, marked withdrawn |
| `report: pending_review → dismissed` (`duplicate_item`) | A submission bringing nothing new about a subject dismissed within the re-open window: a new item is opened and closed at once, linked to the decided item (BR-8) | `system` | Notify reporter of the outcome [personal, T] |
| `report: dismissed → in_review` | Re-open: within `report.reopen_window_days` a submission or added information brings something the item does not hold (BR-8) | `system` | TRS-01 assigns a platform moderator other than the one who dismissed it |
| Read only: `report.in_review`, `report.escalated`, `report.actioned`, `report.dismissed`, `report.archived` | The status the reporter sees (BR-15); outcome notices (BR-14); archiving of submissions (section 10) | TRS-01, `system` | — |

SAF-02 also reads `account.active` with its flag `restricted`, `account.pending_deletion`, `account.suspended`, `account.banned`, `account.deleted`, `account.merged` and, from V1, `account.deceased` and `account.archived` [02 §10.1] (BR-1, BR-14, BR-23, BR-31); `request.pending_moderation` and the flag `request.on_hold` [02 §3.1] (BR-8, BR-16); and `pledge.waitlisted`, `pledge.pledged` and `pledge.confirmed` [02 §4.1] (BR-24). A personal block and a submission are records, not lifecycles: a block exists from its commit until it is removed or deleted under BR-31; a submission is created, may be marked withdrawn and leaves with its item at `report.archived`.

### 5.5 Screens and key UI elements

- **S1 Report entry.** "Report" in the overflow menu or row menu of every surface in 5.1, and the shortcuts where 5.1 lists them; never on the person's own objects (BR-1).
- **S2 Reason.** The subject line ("Request 123456", "Donor A.K. who pledged to request 123456", "Telegram @example_bot"); the reasons for the subject type (BR-3) as short labels with icons and a one-line explanation; "Other" last. The four needs that BR-3 routes away (wrong venue details, "This message is not for me", "Too many messages", a problem with a centre visit or staff) appear as separate links to their own routes.
- **S3 Details.** The fields of BR-4 for the reason; the official-contact notice (BR-18); "Also block this person" (BR-32); the two transparency lines (BR-5, BR-11); for urgent reasons a safety line (OQ-7); "Send report". Errors keep the input: file too large or of the wrong type, limit reached, "Not sent. Check your connection and try again".
- **S4 Sent.** Reference, status "Received", usual review time, guidance by reason (scam line, safety line), "Block this person" when it applies and was not chosen, "My reports".
- **S5 My reports** (mening xabarlarim / мои сообщения о нарушениях, working terms). Own submissions, newest first: subject line, reason label, date, status (BR-15), a dot when a platform moderator asked a question. Empty: "You have not reported anything." Error: last loaded list with its time.
- **S6 Report detail.** Timeline (received, being reviewed, closed with the outcome wording), the platform moderator's question and "Answer", "Add information" while open, "Withdraw" while received. Never shows other reporters, the platform moderator or the action taken.
- **S7 Block dialog.** One line each on what stops (messages through Bedonor, being matched to each other's requests, new pledges and invitations), what continues (donating at a centre, centre and Bedonor messages, public pages), that the person is not told, the shared-number warning (BR-27), the delegation step (BR-24 (e)); "Block", "Cancel"; afterwards "Blocked", "Undo", "Also report".
- **S8 Blocked people** (bloklanganlar / заблокированные, working terms). Entries per BR-30 with "Unblock" and a confirmation; empty state "You have not blocked anyone." Reached only from the account menu; there is no "add" button (BR-23).
- **S9 Staff referral** (Blood Center Portal, Admin Portal). Subject pre-filled from the screen, note (required), files, "Urgent" with justification, "Send to platform moderators"; afterwards the item's state in the staff inbox.
- **Bot.** Reason buttons; "Add details", "Send report", "Cancel"; confirmations with the reference; the block confirmation with "Block" and "Cancel", then "Undo" and "Also report"; every bot message carries the official-handle footer ([00 §5.1] MS-7).

Channel matrix ([00 §5.2]; SAF-02 is a PLT feature used on every donor surface):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: "Report" on a subject | Complete | Complete for relayed messages ("Report" button) and Help → "Report a fake bot" (BOT-01); Handoff → mini app from request alerts and other subjects | Complete | None: support by phone instead (BR-21) | Assisted: staff referral (BR-20) |
| Identify the reporter | Signed in (ACC-01, ACC-02), or guest for public subjects (BR-6) | Linked chat; an unlinked chat only as a guest for fake bots (BR-6) | Launch data (BOT-04) | None | The staff member is the referrer; the person who told them is not recorded as a reporter (BR-20) |
| Reason and details | Complete; files when signed in | Complete: buttons, text, screenshots, forwarded messages | Complete | None | Assisted |
| Confirmation and reference | Complete | Complete (chat reply) | Complete | Notify only when support filed it (BR-21) | Assisted: staff tell the person the referral was made |
| Follow, add information, answer, withdraw | Complete (S5, S6) | Notify (received, question, outcome) with Handoff → mini app | Complete | Notify (outcome and question with a link) | None |
| Block a person | Complete (pledge rows, pledge detail, public profiles) | Complete on relayed messages; Handoff → mini app elsewhere | Complete | None | None: staff never block for a person; support may (BR-34) |
| Manage the block list | Complete (S8) | Handoff → mini app | Complete | None | None; support on request (BR-34) |
| Recovery when a step fails | Complete: draft kept, retry, support link | Complete: "Report" again; expired drafts announced | Complete | None | Assisted by support (USR-06) |

## 6. Business rules

**Reporting**

- **BR-1 Who may report.** Every account holder whose account is `account.active` (flag `restricted` included) or `account.pending_deletion` may report, at any identity level and in any region ([00 §4.1] rule 9; [02 §10.1]). A cooling-off that blocks `file_report` (SAF-04, V1) shows SAF-04's blocked-action screen instead; holders of `account.suspended` or `account.banned` see their existing submissions but file none. Guests report under BR-6, staff refer under BR-20 and support files on behalf under BR-21. "Report" is never offered on one's own account, profile or content, or on a request one authors or co-manages as an accepted delegate.
- **BR-2 Subjects and keys.** A submission concerns one subject. Two submissions concern the same subject when type and key are equal; a report about a relayed message is a report about its sender, so that one person's conduct sits in one item.

| Subject type | Covers | Key | Snapshot (BR-5) |
|---|---|---|---|
| `request` | A request's card, story, updates and photo (REQ-01, REQ-03, REQ-04) | The request | The card and story version the reporter saw, photo, state, request code, responsible centre |
| `person` | An account acting as donor, requester, delegate or invitee: its public profile (DPR-08), its conduct in a pledge and the messages it sent through the relay (SAF-01) | The account | Profile fields as shown; the context (pledge, request code, relay); for a relayed message, that message and up to `report.relay_context_messages_count` earlier messages of the conversation from both sides, with times |
| `published_content` | A notice, photo or contact on a centre or venue page (ONB-02, PUB-03), badge art (GMA-01), an article (CNT-01) or a banner or announcement (CNT-02) | The content item | The version shown |
| `message` | A message from a centre or from Bedonor received in the bot or by SMS (OUT-01, NTF-05, CNT-02), and in the inbox from V1 (NTF-04) | The broadcast, or the single message when it is not part of one | The rendered message, sending centre or platform, time, channel |
| `outside_contact` | A phone number, Telegram account, bot, channel or group, or a website outside Bedonor that pretends to be Bedonor, a centre or a hospital, asked for money or spreads fake requests | The normalised value: a number in E.164, a Telegram handle in lower case without "@", or a link's host and path | The values given; a forwarded message's text, media and origin where Telegram supplies them; files |
| From V1: `organisation`, `team`, `event_page` | ACC-09 profiles; GRW-02 team names and pages; SHD-07 event, virtual campaign and joint donation pages (GRW-04, GRW-05) | The object | The page version shown |

- **BR-3 Reasons.** Each submission carries exactly one person-selectable `report_reason` code of CFG-07; system and internal-only codes never appear in pickers, and `staff_referral` only under BR-20. Pickers show the codes offered for the subject type in CFG-07 order, `other` last, with CFG-07 picker labels and explanations (CFG-07 BR-5):

| Subject type | Codes offered |
|---|---|
| `request` | `scam_or_payment_request`, `fake_or_misleading`, `impersonation`, `personal_data_exposed`, `minor_in_photo`, `offensive_content`, `spam`, `other` |
| `person` | `scam_or_payment_request`, `harassment_or_threats`, `safety_concern`, `impersonation`, `fake_or_misleading`, `offensive_content`, `spam`, `personal_data_exposed`, `minor_in_photo`, `other` |
| `published_content` | `impersonation`, `fake_or_misleading`, `personal_data_exposed`, `offensive_content`, `other` |
| `message` | `scam_or_payment_request`, `impersonation`, `personal_data_exposed`, `offensive_content`, `other` |
| `outside_contact` | `scam_or_payment_request`, `impersonation`, `fake_or_misleading`, `harassment_or_threats`, `other` |
| V1 objects | `fake_or_misleading`, `impersonation`, `scam_or_payment_request`, `offensive_content`, `personal_data_exposed`, `minor_in_photo`, `spam`, `other` |

A shortcut presets a code (5.1) that S3 lets the reporter change. Four needs are routed away and create no item: wrong venue details go to APT-01's `venue_info_report`; "This message is not for me" opens ACC-05's wrong-person route; "Too many messages" opens NTF-02 preferences; "A problem with a centre visit or staff" opens support (USR-06; the complaint route USR-07 from V1). A code retired while the form was open is refused at commit with the other input kept (CFG-07 BR-16).
- **BR-4 Details and evidence.** Everything is optional unless stated:
  - (a) Description: plain text up to `report.description_max_chars`; required with `other`, where CFG-07 BR-8's limit for a person's `other` note applies instead.
  - (b) Files: signed-in reporters only; up to `report.evidence_max_files` images (JPEG, PNG, WebP, HEIC), each at most `report.evidence_max_file_mb`; location and device metadata removed on upload. A submission commits only when every file is stored; otherwise nothing is sent and S3 keeps the input.
  - (c) Contact used: a phone number normalised as ACC-01 BR-2 (landlines and numbers outside +998 are accepted here), a Telegram handle in Telegram's format (5 to 32 Latin letters, digits or underscores, starting with a letter; "@" optional) or a link of up to 200 characters. Offered with `scam_or_payment_request`, `harassment_or_threats`, `safety_concern` and `impersonation`; required for `outside_contact`.
  - (d) When it happened: a date with an optional time, Asia/Tashkent, not in the future.
  - (e) How the reporter knows the subject: set by the system when a pledge, an invitation, a relay conversation or a request links them; otherwise one optional choice: "I pledged or was asked to", "I am the patient or family", "I saw it shared", "Other".
  - (f) In the bot, forwarded messages are evidence with whatever text, media and origin Telegram delivers (OQ-9).
  - Report text is never public and is never auto-held; SAF-05's phone, card, money and link patterns found in it are highlighted for the platform moderator and never block sending.
- **BR-5 Snapshot.** At commit the system attaches a read-only snapshot of the subject as BR-2 lists it. Later edits, closures, hides or deletions of the subject never change the snapshot. S3 tells the reporter in one line what platform moderators will see, naming the conversation when a relayed message is reported.
- **BR-6 Guests.** A guest may report a `request` (public card and final page), a `person` (public profile, leaderboard row, badge feed), `published_content` and an `outside_contact`, from public pages and from an unlinked bot chat (BOT-01 Help). Guests attach no files, pass the SAF-03 light challenge before sending on the web, receive the reference on S4 or in the chat reply and nothing afterwards, and cannot follow, withdraw or add information. S3 offers "Sign in to follow this report", which keeps the draft through ACC-01 and sends it as a signed-in submission. Guest submissions are marked, count in the item's total and never count toward BR-9's distinct reporters. `platform_admin` can switch guest reporting off per region with a CFG-06 flag (proposed); guests then see "Sign in to report". Signed-in reporting and blocking are never switched off.
- **BR-7 One submission per reporter; limits.** While an item is open, a reporter's further report on the same subject becomes added information on their submission, with no new count and no new reference. One guest submission per subject per device per day is accepted. Submissions per account, per guest device and per network are limited by SAF-03, with the interim seeds of section 6 until SAF-03 is live. A refusal sends nothing, keeps the draft and shows, in the same words for every limit, when reporting is possible again and the support route (USR-06).
- **BR-8 Attach, open, re-open or close as a duplicate.** At commit, against the state at that moment ([02 R-4]):
  1. If an item about the subject is open (`report.pending_review`, `report.in_review` or `report.escalated`), whatever its source (user report, auto-hold, pattern detector, capped resubmission, referral), the submission attaches to it ([02 §13.1.2] invariant 2).
  2. Otherwise, if an item about the subject reached `report.dismissed` less than `report.reopen_window_days` ago: a submission that brings something the item does not hold (a description, a file, a contact, a relayed message, or a reason not yet on the item) makes `system` re-open it (`report: dismissed → in_review`), and TRS-01 assigns it to a platform moderator other than the one who dismissed it; a submission that brings nothing new opens a new item that `system` closes at once as a duplicate (`report: pending_review → dismissed`, `duplicate_item`), linked to the decided item.
  3. Otherwise the submission opens a new item in `report.pending_review`.
  Information added within the window to a submission closed as a duplicate re-opens the decided item under step 2 and moves the submission to it. Each reporter can trigger one re-open per item.
- **BR-9 Priority.** An item is urgent when an attached submission or source carries an urgent `report_reason` code (CFG-07 BR-17), a staff referral is marked urgent (BR-20), or the number of distinct signed-in reporters reaches `report.urgent_after_distinct_reporters_count`; otherwise it is standard. The review SLA follows `report.review_sla_hours` for the priority, counted from creation or from the moment the item became urgent. Priority never falls automatically; TRS-01 may lower it with a note.
- **BR-10 A report changes nothing by itself.** A submission never hides, holds, edits or ends its subject, never restricts an account and never changes matching, ranking or a public surface: the subject stays as it is until a platform moderator acts in TRS-01 ([02 §13.1] `pending_review`; REQ-04 BR-9). Two effects belong to their owners: content already held by SAF-05 stays held, and a `personal_data_exposed` submission about a leaderboard row is passed at once to GMA-03, which hides the donor's rows under GMA-03 BR-17. Report counts are never public and never reach ranking or matching.
- **BR-11 Reporter confidentiality.** The reporter's identity and alias, description, files, contact, time of submission and the existence of other reporters are never shown to the person reported, the author of the content, requesters, invitees, donors, centres, hospitals, organisations or other reporters ([02 §13.1.2] invariant 1). Only platform moderators working the item and, from V1, the `compliance_officer` on items escalated to it see them; `support_agent` sees a person's own submissions only while helping that person (USR-01 BR-24). Notices about actions (TRS-01, USR-04) carry the action, its reason code and the route for an appeal against the decision only. S3 says plainly that the person is not told who reported but may guess from the context of a conversation.
- **BR-12 Withdrawal.** A reporter may withdraw their submission while the item is `report.pending_review`. If no other user submission and no other source remains, `report: pending_review → cancelled`; otherwise only the submission is marked withdrawn. From `report.in_review` on, "Withdraw" is replaced by "Add information" with the line "Already under review". Withdrawn submissions keep their snapshot and files, marked withdrawn, until the item is archived, so that a withdrawal made under pressure does not erase evidence; they receive no outcome.
- **BR-13 Adding information; questions.** While the item is open, a signed-in reporter may add text, files or a contact within the BR-4 limits for the submission as a whole. A platform moderator may ask the reporter a question through TRS-01; it appears on S6 with a notice (section 9) and is answered with "Add information". The item does not wait for the answer: TRS-01 decides on what it holds.
- **BR-14 Outcome feedback.** When an item reaches `report.actioned` or `report.dismissed`, each signed-in reporter whose submission is not withdrawn receives one outcome notice with the reporter wording of the outcome (CFG-07 marks `review_outcome` [owner for reporters]):

| Item outcome | Reporter wording (English working text) |
|---|---|
| `report.actioned`, any code | "We reviewed your report and took action under the community rules. We do not share details of what we did." |
| `report.dismissed` with `no_breach_found` or `hold_cleared` | "We reviewed your report and did not find a breach of the community rules. If something new happens, report it again." |
| `report.dismissed` with `insufficient_evidence` | "We could not confirm the problem from the information we have. You can add details in My reports until DATE." (DATE: the dismissal plus `report.reopen_window_days`) |
| `report.dismissed` with `duplicate_item` | "This was already reported and reviewed. If you have new information, add it in My reports." |

No outcome goes to guests, to withdrawn submissions, or to reporters whose account is `account.suspended` or `account.banned` ([02 §10.1.2] invariant 6), `account.deleted` or, from V1, `account.deceased` (at MVP NTF-01 BR-9 suppresses messages while a DNR-09 death report is open); a merged reporter's notice goes to the surviving account. An escalated item sends its outcome when it ends. After a re-open, a reporter who already had an outcome receives a new one only if the outcome group changed. When an appeal against the decision reverses an action (`report: actioned → dismissed`, [02 §13.3]), no message is sent and S6 shows "Decision reviewed".
- **BR-15 What the reporter sees.** S5 and S6 derive the status: `report.pending_review` → "Received"; `report.in_review` and `report.escalated` → "Being reviewed"; `report.actioned` → "Closed: action taken"; `report.dismissed` → "Closed: no breach found", "Closed: not enough information" or "Closed: already reviewed" by code; a withdrawn submission → "Withdrawn"; after an appeal against the decision reverses the action → "Decision reviewed". At `report.archived` the submission leaves S5. The reporter never sees that an item is escalated, who reviews it, the action taken or other reporters.
- **BR-16 Centres and other third parties.** The `centre_moderator` and `centre_admin` of the centre responsible for a reported request see on MOD-01's request view, and on the ONB-06 staff-bot card, a "Reported" marker with the item's state, priority, reason codes and number of submissions; never reporters, descriptions, contacts or files, unless a platform moderator shares selected evidence when asking the centre about request facts (TRS-01, `report.escalated`, [02 §13.1.2] invariant 6). The marker follows the request on a transfer (MOD-01, TRS-02). From V1 the same applies to a centre's events, and `regional_coordinator` reads the marker for requests of its viloyat ([00 §4.6 M44]). Requesters, delegates, invitees, donors, hospitals and organisations never see that anything they authored or appear in was reported; they see only actions taken (TRS-01).
- **BR-17 Health and third-party data in reports.** S3 asks reporters not to add anyone's health details or documents. Health information that a report reveals is special data (Personal Data Law ZRU-547 (2019) Art. 25) and may be under medical secrecy (Health Law 265-I Art. 45): it stays inside the item, visible only under BR-11, is never passed to centres, hospitals or the reported person, and is deleted at archiving. A number, handle or link given as a contact is shown in full only in the platform moderator's item view (elsewhere numbers are masked as ACC-01 BR-2 masks them and handles and links are hidden), is passed to SAF-01's pattern detection and, from V1, to TRS-03, and is never shown to the reporter's counterpart or to centres.
- **BR-18 Official contacts.** Before an `outside_contact` submission is sent, the value is compared with the official-handle list (CFG-05; [00 §2.11 Official handle]) and the contacts centres publish (ONB-02); Cyrillic letters typed in a handle are read as the Latin letters they look like before comparing. On a match S3 says "This is an official Bedonor account" or "This is the official contact of CENTRE" and offers to report a message from it (`message`) or to contact support; sending anyway is allowed and the submission is marked "matches an official contact".
- **BR-19 Reporting each other.** Each party may report the other. A counter-report attaches under BR-8 like any submission and reveals nothing of the first report; TRS-01 shows platform moderators the linked items.

**Staff and support**

- **BR-20 Staff referrals.** Staff open or join items through the launchers of 5.1 for subjects their role and scope let them see ([00 §4.7 SG-6]), with the code `staff_referral`, a staff note of 10 to 500 characters (CFG-07 BR-8), optional files and an optional "Urgent" tick that needs a one-line justification. Centre staff refer requests and persons met within their scope (MOD-01, MOD-03, DNR-09); platform roles refer any subject (USR-01, USR-06). Keys, snapshot and BR-8 apply; a referral is a source, not a reporter, for BR-9. The referring staff member sees the item's state and the reporter wording of its outcome in the staff portal inbox (NTF-01 BR-13), never the platform moderator's notes. Nobody refers a subject they authored or are part of ([00 §4.7 SG-2]).
- **BR-21 Support on behalf.** After the USR-06 identity check, `support_agent` may file a report for an account holder who asks through the support chat, by phone or by email, with the reason the person states. It is recorded as filed on behalf, with the agent and the ticket ([00 §4.7 SG-9]), and the person receives the notices of section 9 as their own. A caller without an account is helped with a staff referral that names no reporter.
- **BR-22 Misuse of reporting.** Each submission whose item ends `report.dismissed` with `no_breach_found` or `insufficient_evidence` counts against its reporter. USR-01 BR-24 shows platform moderators the reporter's dismissed share, and SAF-03 receives the counts as an abuse signal. A platform moderator who judges a reporter's pattern abusive opens an item about that reporter with `staff_referral`; an actioned finding uses `repeated_unfounded_reports`, which from V1 feeds SAF-04's conduct track and can block `file_report` (SAF-04 BR-16). A single report made in good faith is never sanctioned, and reports never create reliability events.

**Personal blocks**

- **BR-23 Who may block whom.** An account holder whose account is `account.active` (flag `restricted` included) or `account.pending_deletion` may block another account that they can identify in context: a donor pledged to their request, as REQ-03 shows them; the requester or accepted delegate of a request they pledged to (RSP-03); the sender of a relayed message (SAF-01); a public donor profile seen while signed in (DPR-08); from V1, team members and champions (GRW-02), hosts and participants of donor-created events (GRW-04, GRW-05), volunteers and shift leads (DRV-08) and organisation leads (ACC-09). There is no search for people to block. Nobody can block themselves, a centre, a hospital, Bedonor, an official bot or channel, or staff acting in a role, whose messages come from the centre or the platform. Guests cannot block. A cooling-off never prevents blocking (SAF-04 BR-18); holders of `account.suspended` or `account.banned` keep their blocks and may view or remove them, but add none.
- **BR-24 What a block does.** The block commits at once and applies in both directions between the two accounts ([02 §13.1.2] invariant 7):
  - (a) Relay: SAF-01 closes the conversation both ways; messages not yet delivered are dropped; a further attempt by either side shows SAF-01's "This conversation is closed", the wording it uses for every closure.
  - (b) Matching: RSP-01 excludes the donor from every request whose author or accepted delegate is in a block with them, which also keeps the donor out of OUT-02's proposed candidates for those requests (registry searches still find them, unmarked); RSP-05 sends no alert; RSP-02 and, when signed in, PUB-04 hide those requests from both people.
  - (c) New pledges are refused both ways, including through family invitation links and waitlists (RSP-03, REQ-05), with "Pledging to this request is not available to you" and the walk-in alternative; RSP-03 uses the same wording for every refusal that is not about eligibility or coverage. The public card stays readable.
  - (d) Open pledge visits (`pledge.waitlisted`, `pledge.pledged`, `pledge.confirmed`) between the two stay: the donor keeps reminders and may still donate and be credited (RSP-04, MOD-03). From the block on, the requester sees each such visit, and its credit, only in the counters, without alias, tier or planned date, and updates or thanks from the requester are not delivered to that donor (REQ-03).
  - (e) Delegation: neither can offer a delegation to the other or accept one from the other (REQ-03). Blocking the accepted delegate of one's request, or the author of a request one co-manages, is possible only with "End delegation and block", which ends the delegation in the same step.
  - (f) From V1, team, event, shift and organisation invitations between the two are refused; shared memberships continue, as DRV-08 edge 16 describes for volunteers and leads.
- **BR-25 What a block never does.** A block never stops a person donating, being checked in or being credited to a request or case; never changes centre or staff work, transactional messages from Bedonor or centres, public pages, leaderboards or team tallies; never changes what platform moderators see; never creates a moderation item; and never stops either person reporting the other.
- **BR-26 Silence.** The blocked person receives no message, and no screen says that they were blocked: refusals use wordings shared with other causes (BR-24). `support_agent` never confirms a block to the blocked person and answers with the same neutral wording.
- **BR-27 Numbers already shared.** When the donor had chosen to share a number instead of using the relay ([00 §2.11 Masked contact relay], RSP-03), S7 warns that Bedonor cannot take back a number already shared and suggests blocking it in the phone and in Telegram.
- **BR-28 Unblocking.** S8 lists the blocks; "Unblock" ends one at once after confirmation and tells nobody. Nothing the block stopped resumes: dropped messages are not delivered, alerts not sent are not sent, refused pledges and invitations are not created, and the requester sees the details of pledges made before the block again.
- **BR-29 Limits.** New blocks per account are limited by SAF-03, with the interim seed of section 6 until SAF-03 is live; the number of blocks in force is not limited. A refusal names the time a new block is possible and the support route.
- **BR-30 Block list entries.** Each entry shows the label the blocker saw when blocking (the alias or masked name the context showed, never a phone number, PINFL or document number), the context (pledge with request code, relay, public profile; from V1 team, event, shift or organisation) and the date. Later changes to the other account do not change the label.
- **BR-31 Blocks and account states.** Restriction, suspension, ban and `account.pending_deletion` of either account leave the block in force. When either account becomes `account.deleted`, the block is deleted (ACC-06). A merge combines the block lists of the two accounts, dropping blocks between them (USR-02). From V1 a block involving an `account.deceased` account stays until `account.archived` and is then deleted, so that a death reported in error and reversed leaves it in place (USR-09). From V1 a proxy's blocks cover the dependant profiles it manages (DPR-09).
- **BR-32 Report and block together.** S3 offers "Also block this person" for a `person` subject when BR-23 lets the reporter block them; it is pre-ticked for `scam_or_payment_request`, `harassment_or_threats` and `safety_concern` and commits with the submission. After a block, S7 and the bot offer "Also report". Neither action creates the other unless the person chooses it.
- **BR-33 Block signals.** The number of distinct accounts that blocked an account within a rolling window is passed to SAF-03, and from V1 to TRS-03, as a signal under the window and threshold they set. It is never shown to users, centres or support and never opens an item by itself.
- **BR-34 Support and blocks.** `support_agent` may see whether a block exists between two accounts only while handling a ticket of one of them, and may add or remove a block at that holder's request, from a context the holder names, recorded as on behalf ([00 §4.7 SG-9]). Every such read and change is audited.

**General**

- **BR-35 Availability.** Reporting and blocking work in every region whatever the regional enablement (CFG-06; [00 §2.15 Regional rollout]), subject only to BR-6's guest flag; kill switches on pledging, fan-out, the board or guest request submissions [00 §2.15 Kill switch] never block them. Reporting needs no identity level and no consent beyond the account's ordinary-data consent [00 §2.12 Ordinary-data consent].
- **BR-36 Time and concurrency.** All times are Asia/Tashkent, and SLA working days follow the CFG-03 holiday calendar ([02 R-5]). Each step is checked at commit ([02 R-4]): a withdrawal after `report.in_review` committed, a pledge after a block committed, or a report about a subject archived meanwhile is refused with the current status; of two submissions racing to open an item, the first opens it and the second attaches.

Parameters. Existing parameters keep their values in their home sections ([00 §5.5] RF-2). The new ones are proposed for [02 §16.11] (OQ-1); at MVP they are seeded configuration [00 §2.15 Seeded configuration] that `platform_admin` changes by configuration release, with no editor.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `report.review_sla_hours` [02 §16.11] | As [02 §16.11] | TRS-01; `platform_admin` by configuration release | BR-9, S4 |
| `report.reopen_window_days` [02 §16.11] | As [02 §16.11] | As above | BR-8, BR-14 |
| `report.archive_after_days` [02 §16.11] | As [02 §16.11] | As above, within the PRV-04 schedule (V1) | BR-12, BR-15, section 10 |
| `pledge.contact_relay_close_hours` [02 §16.2] | As [02 §16.2] | RSP-03 | The relay window that BR-24 (a) closes early |
| `report.description_max_chars` (proposed) | 1,000 | `platform_admin` | BR-4 |
| `report.evidence_max_files` (proposed) | 5 | `platform_admin` | BR-4 |
| `report.evidence_max_file_mb` (proposed) | 10 | `platform_admin` | BR-4 |
| `report.relay_context_messages_count` (proposed) | 20 | `platform_admin` with `compliance_officer` review | BR-2, BR-5 |
| `report.urgent_after_distinct_reporters_count` (proposed) | 3 | `platform_admin` | BR-9 |
| `report.bot_draft_expiry_minutes` (proposed) | 30 | `platform_admin` | 5.3 B |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| Interim submission limits (BR-7) | Per account: 10 submissions in a rolling 24 hours; per guest device: 3 a day; per network address: 20 guest submissions an hour; the light challenge on every guest submission | SAF-03 (proposed seed) |
| Interim block limit (BR-29) | 50 new blocks per account in a rolling 24 hours | SAF-03 (proposed seed) |
| Guest reporting per region (BR-6) | On in every region | `platform_admin` (CFG-06 flag, proposed) |
| Reasons per subject type (BR-3) | As BR-3 | Product, by release |
| Reporter wordings (BR-14), status labels (BR-15), scam and safety lines | uz-Latn, uz-Cyrl and ru as written here; the scam line from PRA-01 | NTF-03 templates and LOC-03 strings, seeded until CFG-05 and CFG-04 edit them; safety line OQ-7 |

## 7. Data

Submission (one per reporter, or per referral, per item):

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to whom) |
|---|---|---|---|---|
| Reference | Text: "MR-" and 7 digits | System | Unique per submission; never the item's number | Reporter; platform moderators |
| Item | Reference to the `report` item | System | BR-8 | Platform only |
| Subject type | Enum: `request`, `person`, `published_content`, `message`, `outside_contact`; from V1 `organisation`, `team`, `event_page` | Yes | BR-2 | The reporter sees a plain label |
| Subject key | Object reference or normalised value | Yes | BR-2 | Platform only |
| Subject line | Text, up to 80 characters | System | Built from what the reporter saw: request code, alias, handle | Reporter |
| Reporter | Account reference, or `guest` | Yes | BR-1, BR-6 | Personal. Moderators working the item; `compliance_officer` on escalation (V1) (BR-11) |
| Filed by | Enum: `self`, `support_on_behalf` (agent, ticket), `staff_referral` (role, scope) | Yes | BR-20, BR-21 | Platform |
| Channel | Enum: `web`, `mini_app`, `donor_bot`, `support`, `staff_portal`, `staff_bot` | Yes | — | Platform |
| Reason | CFG-07 `report_reason` key with family version | Yes | BR-3; CFG-07 BR-16 at commit | Reporter (picker label); platform moderators |
| Description | Plain text | With `other` | BR-4 (a) | Personal; may hold third-party or health data (BR-17); platform moderators only |
| Files | Images, up to `report.evidence_max_files` | No | BR-4 (b); signed-in only | Moderators only |
| Contact used | E.164 number, Telegram handle or link | For `outside_contact` | BR-4 (c) | Third-party personal data; masked outside the platform moderator's view (BR-17) |
| When it happened | Date, optional time | No | Not in the future | Moderators |
| How connected | Enum: `pledged`, `invited`, `relay`, `request_side`, `patient_or_family`, `saw_shared`, `other` | No | BR-4 (e) | Moderators |
| Snapshot | Read-only copy | System | BR-2, BR-5 | Moderators; a centre only as shared under BR-16 |
| Also block | Yes/no | No | BR-32 | Reporter; platform |
| Urgent and justification | Yes/no; text up to 200 characters | Staff only | BR-20 | Moderators |
| Staff note | Text, 10-500 characters | Referrals | CFG-07 BR-8 | Staff who may see the item |
| Added information | Entries: time, text, files, contact; a platform moderator's question and its answer | No | BR-13 | Reporter (own); platform moderators |
| Withdrawn at | Date and time | No | BR-12 | Reporter; platform moderators |
| Matches an official contact | Yes/no | System | BR-18 | Moderators |
| Outcome notice | Time sent, outcome group | System | BR-14 | Platform |
| Guest signals | The device and network signals SAF-03 uses | Guests, system | Kept only for SAF-03's window | Platform |

Item attributes that SAF-02 sets (TRS-01 owns the rest): priority (`urgent`, `standard`) with its cause (code, staff, count) and time (BR-9); counts of signed-in reporters, guests and referrals (BR-6, BR-9); the decided item a duplicate links to (BR-8).

Personal block:

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to whom) |
|---|---|---|---|---|
| Blocker | Account reference | Yes | BR-23 | Personal. The blocker; support under BR-34; platform moderators in an item about either account |
| Blocked account | Account reference | Yes | Not the blocker; never a centre, hospital or official account | Never shown to the blocked account (BR-26) |
| Created at; created by | Date and time; `self` or `support_on_behalf` | Yes | — | Blocker; platform |
| Context | Enum: `pledge`, `relay`, `public_profile`; from V1 `team`, `event`, `shift`, `organisation`; with the request or object code | Yes | BR-30 | Blocker |
| Label | Text, up to 60 characters | Yes | The alias or masked name as seen; no numbers or identifiers | Blocker |

Reference data: CFG-07 families `report_reason` and `review_outcome` (codes, picker labels, explanations); the official-handle list (CFG-05); centres' public contacts (ONB-02); the reasons per subject type (BR-3); the reporter wordings and status labels (BR-14, BR-15); the scam line (PRA-01) and the safety line (OQ-7).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | Two people report the same subject at the same moment and no item is open | The first commit opens the item; the second attaches (BR-8, BR-36) |
| EC-2 | The same person reports the same subject twice | Added information on the first submission; no new count (BR-7) |
| EC-3 | The reporter withdraws as a platform moderator takes the item | The first commit wins; if `report.in_review` committed first, "Already under review" with "Add information" (BR-12) |
| EC-4 | The subject is edited, hidden, closed or deleted after the report | The snapshot is unchanged and the item is decided on it (BR-5) |
| EC-5 | An invitee reports a request still in `request.pending_moderation` | Item opened; the centre sees the "Reported" marker before deciding (BR-16) |
| EC-6 | A user reports content already auto-held | Attaches to the SAF-05 item; the content stays hidden (BR-8, BR-10) |
| EC-7 | The handle or number reported is official or a centre's published contact | Official-match notice; sending anyway is marked (BR-18) |
| EC-8 | A caller who saw a family's post elsewhere asks for transport money; the family has only the caller's number | `outside_contact` from REQ-03 or a public card, with the number; the scam line on S4; SAF-01 pattern detection; TRS-03 from V1 ([03 §11]) |
| EC-9 | A fake copy of a request card with a phone or card number circulates | `request` with `impersonation` (REQ-04 BR-9); a guest describes where they saw it, a signed-in reporter attaches a screenshot |
| EC-10 | The reporter is in immediate danger | `safety_concern` is urgent (BR-9); S4 tells them to call the police or an ambulance (OQ-7); Bedonor does not contact the authorities for them; disclosures to authorities follow PRA-04 (V1) |
| EC-11 | A child's photo on a request or profile | `minor_in_photo` is urgent; TRS-01 decides an interim hide within the SLA (BR-10) |
| EC-12 | A relative says a request names the patient without consent | `personal_data_exposed` is urgent; TRS-01 checks the PRV-05 representation with the centre |
| EC-13 | The reported person files a counter-report | Attaches like any submission; reveals nothing of the first (BR-19) |
| EC-14 | Many reports against a genuine request (brigading) | No automatic effect (BR-10); guests do not raise priority (BR-6); dismissed submissions count against their reporters (BR-22) |
| EC-15 | The reporter is suspended, deleted, merged or, from V1, deceased before the decision | No outcome under BR-14; a deletion pseudonymises the submission and the item continues (section 10) |
| EC-16 | The reported account is deleted, or from V1 deceased, before the decision | Decided on the snapshot ([02 §15.2]); nothing is sent to them |
| EC-17 | An unlinked Telegram chat reports a fake bot | Guest submission; the chat reply carries the reference; nothing later (BR-6) |
| EC-18 | The person has blocked the Bedonor bot in Telegram | Not a personal block; NTF-01 handles the broken link (NTF-01 EC-8); outcomes fall back to SMS |
| EC-19 | The person uses Telegram's own block on the bot to stop one requester | Relayed messages say that "Block" there stops only this person, while blocking the Bedonor bot stops every Bedonor message |
| EC-20 | A relay message is in transit when the block commits | Dropped; neither side is told (BR-24 (a), BR-26) |
| EC-21 | A block and a pledge between the same two commit together | First commit wins; a pledge that committed first stays under BR-24 (d) (BR-36) |
| EC-22 | A requester blocks a pledged donor who asked for money | The pledge stays; relay closed; the requester sees a count only; "Also report" pre-ticked; releasing the pledge is a TRS-01 action |
| EC-23 | A donor blocks a requester who keeps writing | Relay closed; the requester no longer sees the donor's alias or planned date (BR-24 (d)); the donor may still donate, or withdraw under RSP-03 |
| EC-24 | The donor had shared a number | S7 warns that it cannot be taken back (BR-27) |
| EC-25 | The person to block is an accepted delegate, or the author of a co-managed request | "End delegation and block" (BR-24 (e)) |
| EC-26 | The blocked person opens the blocker's family invitation link | The status is visible; the pledge is refused with the shared wording (BR-24 (c)) |
| EC-27 | A blocked donor walks in with the request or case code | Checked in, served and credited as anyone (BR-25) |
| EC-28 | Two staff members of one centre are in a personal conflict | Blocks apply only to personal interactions; staff work is unchanged (BR-25); workplace matters go to the centre administrator |
| EC-29 | A person wants a centre to stop writing | Not a block (BR-23): NTF-02 preferences, or the centre's DNR-09 do-not-contact flag |
| EC-30 | Many people block one requester | A signal to SAF-03 and, from V1, TRS-03 (BR-33); never shown; no item |
| EC-31 | A donor blocks many requesters to stop alerts | Allowed within the daily limit (BR-29); S7 links to availability settings (RSP-06) and preferences (NTF-02) |
| EC-32 | A blocked person registers a new account | Blocks do not carry over; the person blocks and reports again; SAF-03 duplicate detection, TRS-03 from V1 |
| EC-33 | The new holder of a reissued number receives a message meant for the previous holder | "This message is not for me" opens ACC-05; no item (BR-3; [03 §5]) |
| EC-34 | The limit is reached during a real emergency | The refusal names support (USR-06), whose routes stay open (BR-7) |
| EC-35 | A report in Russian Cyrillic reaches a platform moderator who reads Uzbek Latin | The original text is kept; LOC-02 transliteration is a reading aid; TRS-01 routes by language (section 11) |
| EC-36 | Files show other people's numbers, faces or documents | Visible to platform moderators only; deleted at archiving (BR-17, section 10) |
| EC-37 | Centre or hospital staff asked for money, or a visit went badly | Not a user report: S2 sends service and staff complaints to support (USR-06; USR-07 from V1); a misfiled report is turned into a ticket in TRS-01 |
| EC-38 | A kill switch stops pledging, fan-out or the board in a region | Reporting and blocking continue (BR-35) |
| EC-39 | A reported request is transferred to another centre | The marker moves with it (BR-16) |
| EC-40 | The "received" notice fails (Telegram down) | S4 and S5 show the submission; NTF-01 retries; nothing is lost |
| EC-41 | Telegram hides a forwarded message's origin | The text and media are accepted without it (BR-4 (f), OQ-9) |
| EC-42 | The subject was archived (for example a request archived under PRV-04) | "This can no longer be reported here" with the support route (BR-36) |
| EC-43 | A file upload fails or a file is too large or of the wrong type | Nothing is committed; the file is refused with the limit and other input kept (BR-4 (b)) |
| EC-44 | Pre-member accounts (V2) | Report and block as donors do (LCY-05 BR-14) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** Reporting and blocking need a connection. On the web the draft stays on the page with "Not sent"; in the bot, Telegram sends the taps when the connection returns, and a draft older than `report.bot_draft_expiry_minutes` is discarded with a message. The safety line on S4 does not depend on Bedonor.
- **OL-2 No smartphone.** The person reports through support by phone (BR-21) or tells the desk, where staff refer (BR-20); support adds or removes blocks on request (BR-34).
- **OL-3 Shared phone.** Notices name only the reference and the status, never the subject or the person; S5 and S8 sit behind sign-in and the PIN lock (ACC-05); a block sends no message to anyone.
- **OL-4 Low literacy.** Reasons are short labels with icons on one screen; shortcuts preset the reason; no text is required except with `other`; voice is V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); reports are accepted in any language; SMS in GSM-7 Latin.
- **OL-6 Data cost.** The form is text-only until the person adds a file; the bot path sends only what the person adds.

**Degraded connection and paper fallback** ([00 §5.3]) for the staff side:

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Staff referral (MOD-01, MOD-03, DNR-09) | Shown as sent only when confirmed (DP-1) | Not possible; urgent fraud or safety matters go by phone to the support line (USR-06) | None required: paper a family shows is photographed and attached when online | Filed when online; the note gives the original time and "entered late" |
| "Reported" marker on a request in moderation | Last loaded marker with its time | Shown on the ONB-06 staff-bot card when the desk computer is offline (DP-4) | None | None |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Report received | A signed-in submission commits (BR-8) | Reporter | `personal` | T | Linked bot (in the bot, the chat reply is the notice); inbox from V1 (NTF-04); SMS only for submissions support filed on behalf (BR-21) | Immediate; reference, "Received", usual review time from `report.review_sla_hours`, the scam or safety line for the reason; nothing about the subject |
| Question from a platform moderator | TRS-01 question (BR-13) | Reporter | `personal` | T | Bot with an "Answer" link; SMS fallback with a link; inbox from V1 | Urgent items at once; for standard items, a question raised inside the CFG-05 quiet-hours window is sent when it ends |
| Report outcome | Item → `report.actioned` or `report.dismissed` (BR-14) | Reporters eligible under BR-14 | `personal` | T | Bot; SMS fallback with the reference and a link, GSM-7 Latin, no reason text (CFG-07 BR-11); inbox from V1 | Once per item, again only if the outcome group changes; an outcome decided inside the quiet-hours window is sent when it ends, as outcomes are not urgent |
| Referral state and outcome | A staff referral joins, and its item is decided | Referring staff member | Staff-work notice | — | Staff portal inbox (NTF-01 BR-13) | No reporter, evidence or platform moderator notes |

The "Reported" marker (BR-16) and the GMA-03 hand-off (BR-10) are displays and calls, not messages. No SAF-02 message is `health` or `public`, none is budgeted, and SAF-02 never sends anything to a reported or blocked person: notices of actions belong to TRS-01 and USR-04. Every message goes only to verified destinations (MS-5), carries the official-handle footer in the bot (MS-7), tells no third party anything about a report (MS-3) and yields to the cascades of [02 §15] (MS-6). NTF-03 assigns the template keys.

- **Calls:** CFG-07 (codes, texts, validation at commit), CFG-05 (official handles, quiet-hours window), CFG-06 (guest flag), SAF-01 (relay closure; contacts for pattern detection), SAF-03 (limits, light challenge, abuse and block signals), SAF-05 (pattern highlighting; auto-hold items to attach to), TRS-01 (items, assignment, questions, outcomes), GMA-03 (leaderboard hand-off), RSP-01, RSP-02, RSP-03, RSP-05, REQ-03, REQ-05 and PUB-04 (block effects), ACC-01 (number normalisation and masking; sign-in from the guest form), ACC-05 (wrong-person route), APT-01 (venue information route), NTF-01, NTF-02, NTF-03, BOT-02, BOT-04, LOC-01, LOC-02, LOC-03, PRV-03, USR-02 (merge of block lists), ACC-06 (deletion).
- **Called by:** REQ-03, REQ-04, PUB-03, PUB-04, APT-01, RSP-02, RSP-03, RSP-05, DPR-08, GAM-05, GMA-01, CNT-01, CNT-02, BOT-01, OUT-01, NTF-05, MOD-01, MOD-03, ONB-06, DNR-09, USR-01, USR-06, SHD-01 (E20); from V1 NTF-04, TRS-03, CNT-03, ACC-09, GRW-02, GRW-04, GRW-05, DRV-08; from V2 LCY-05.

## 10. Permissions and privacy

| Capability | Who |
|---|---|
| File a report | Account holders under BR-1 ([00 §4.1] rule 9); guests for public subjects (BR-6) |
| Follow, add information to and withdraw own submissions | The reporter; `support_agent` at the reporter's request, marked on behalf (BR-21) |
| Staff referral | Centre roles within their scope; `platform_moderator`, `platform_admin`, `support_agent`, `compliance_officer` (BR-20; matrix row proposed, OQ-2) |
| Read submissions, files, contacts, snapshots and reporter identity | `platform_moderator` working the item ([00 §4.6 M44]); from V1 `compliance_officer` on items escalated to it (M44 note) |
| Read counts and states | `support_agent` and `platform_admin` (USR-01 BR-24; M44 read) |
| Read the "Reported" marker | `centre_moderator`, `centre_admin` of the responsible centre; `regional_coordinator` from V1 (BR-16) |
| Block, unblock, view own block list | The account holder (BR-23); `support_agent` at the holder's request (BR-34) |
| Know that a block exists | The blocker; `support_agent` under BR-34; `platform_moderator` in an item about either account |
| Settings of section 6 and the guest flag | `platform_admin` ([00 §4.6 M51]) |

- **Personal data.** Reporter identity, description, files, contacts given, snapshots of other people's content and messages, guest device and network signals, block records. No health data is asked for; health details that appear follow BR-17. The reported person's data is processed only inside the item.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator |
|---|---|---|
| Submissions, files, snapshots, questions and answers from account holders; staff referrals | The terms of use and community rules accepted at registration (PRA-01 `rules.community`, CR-6), under ZRU-547 Art. 18 per the research, (unverified); legal names the ground in the PRV-04 register | Platform operator (`OD-14` default) |
| Guest submissions and their device and network signals | Steps taken at the person's own request under the notice on S3 (ZRU-547 Art. 18 per the research, (unverified)) | Platform operator |
| Reported account holders' data in snapshots | The terms and community rules they accepted, as above | Platform operator |
| Numbers, handles and links of people outside Bedonor | Prevention of fraud and impersonation as a legitimate interest (ZRU-547 Art. 18 per the research, (unverified); OQ-4) | Platform operator |
| Health details revealed in a report | Not collected on purpose; special data (ZRU-547 Art. 25) and possibly medical secrecy (Health Law 265-I Art. 45), kept only inside the item and deleted at archiving (BR-17; OQ-4) | Platform operator |
| Personal blocks | The terms of use, as an own-account setting (ZRU-547 Art. 18 per the research, (unverified)) | Platform operator |

Processors (`OD-14` default): Telegram for bot reports and notices; the SMS gateways for SMS notices [03 §5].

- **Retention.** Submissions, snapshots, files, contacts, questions and answers stay with their item until `report.archived`, `report.archive_after_days` after its end state; archiving deletes or anonymises the reporter's identity, the description, files, contacts and snapshot, and keeps codes and outcomes for KPIs ([02 §13.1]). A legal hold and, from V1, a TRS-03 case file keep them (PRV-04). Withdrawn submissions follow their item (BR-12). Guest signals are kept only for SAF-03's window. A reporter's account deletion pseudonymises their submissions at once and they stay to archiving. A block lasts while it is in force and is deleted on unblocking or under BR-31; the audit entries of its creation and removal follow PRV-03.
- **Data-subject rights** (ZRU-547 Art. 31; ACC-06; PRA-02 from V1). Access covers the person's own submissions, without platform moderator notes or other reporters, and their block list. A reported person's access request is answered with the actions and codes about them, never with reporters' identities or evidence that would reveal them (OQ-4). Correction of a submission is done by adding information (BR-13).
- **Audit** (PRV-03; [02 R-2]): submission created (subject type, reason, channel, filed by); information added; withdrawal; re-open triggered and duplicate closed; priority raised and its cause; outcome notice sent; staff referral; support acting on behalf; every staff read of submissions, files and contacts; block created and removed, with on-behalf marking; support reads of block existence; changes to the settings of section 6.

## 11. Localization and regional notes

- Reason labels and explanations come from CFG-07 in uz-Latn, uz-Cyrl and ru, with Karakalpak and donor English from V1 (LOC-04); labels fit Telegram buttons (CFG-07 BR-5). Wordings of BR-14 and BR-15 are NTF-03 templates and LOC-03 strings in the same languages.
- The interface word for "Report" must differ from the word the complaint route uses (USR-07), so that people tell the two routes apart. "Shikoyat" and "жалоба" are the usual words for a complaint, so the working labels follow the glossary term [00 §2.14 Moderation report]: "xabar berish" and "сообщить о нарушении" (working terms, unverified until CFG-04 review).
- Reporters write in any language or script; the text is kept as written, LOC-02 transliteration helps platform moderators read and search it, and TRS-01 routes items to platform moderators by language. Messages to the reporter use their interface language.
- Numbers in the contact field follow ACC-01 BR-2 and are displayed per [00 §5.6] WR-6; Telegram handles are Latin only, and look-alike Cyrillic letters are read as Latin for the official check (BR-18).
- Dates are DD.MM.YYYY and times Asia/Tashkent [03 §9]; SLA working days follow the CFG-03 calendar.
- SMS notices are GSM-7 Latin with plain apostrophes unless the person chose Cyrillic letters ([00 §5.1] MS-4; [03 §5]).
- Some women prefer that strangers do not contact them directly ([03 §13], [03 U15]): "Block" sits on every relayed message, and a block hides the donor's alias and planned date from the requester (BR-24 (d)).
- Families often recruit relatives for a replacement case ([03 §11]); a block between relatives never stops either of them donating for the patient's case or being credited (BR-25).
- Look-alike bots and channels are common [03 §6]: the fake-bot entry is in the bot Help, page footers and every impersonation warning (5.1), and the scam line uses the "transport money" wording families know.

## 12. Analytics and success metrics

Events, aggregated and never shown per person outside moderation: `report_opened` (subject type, entry, channel, signed in or guest); `report_submitted` (subject type, reason, channel, filed by, description given, files count, contact given, also block, result: attached, new, re-opened or duplicate, priority); `report_abandoned` (last step); `report_refused` (limit, own subject, archived subject, sanction, guest flag off); `report_withdrawn`; `report_information_added` (asked or not); `report_outcome_notified` (outcome group, hours since submission); `official_match_shown` (sent anyway or not); `block_created` (context, with a report or alone, self or support); `block_removed` (days in force); `block_refusal_shown` (relay closed, pledge refused); `staff_referral_filed` (role, subject type, urgent).

KPIs: the targets of section 2; the actioned share of user submissions by reason and subject type, with an alert when a reason stays below a tenth for a month; the guest share of submissions and its actioned share; median time from submission to outcome by priority (with TRS-01); the number of reporters with more than five submissions of which most were dismissed; unblocks within 24 hours below 10% of blocks; the share of blocks that come with a report; scam reports per 1,000 pledges trending down after the first quarter (with SAF-01).

## 13. Acceptance criteria

1. **AC-1 (BR-1, 5.1)** Given a signed-in donor on a request card they did not author, when they tap "Report", then S2 shows the `request` reasons; given their own request, then no "Report" is shown; given an account in `account.suspended`, then S5 lists its earlier submissions and a new report is refused with the support route.
2. **AC-2 (BR-3, REQ-04 BR-9)** Given a public card, when "Someone asked me for money" is tapped, then S3 opens with `scam_or_payment_request` preset and one more tap on "Send report" commits the submission.
3. **AC-3 (BR-2, BR-8)** Given no item about request R, when a donor submits `fake_or_misleading`, then one item about R opens in `report.pending_review` with standard priority and S4 shows a reference of the form MR-1234567.
4. **AC-4 (BR-8, BR-9)** Given an open standard item about R, when another reporter submits `minor_in_photo`, then the submission attaches, no second item exists and the item becomes urgent.
5. **AC-5 (BR-6, BR-9)** Given `report.urgent_after_distinct_reporters_count` at 3 and an open standard item with two signed-in reporters, when a guest submits, then the item stays standard; when a third signed-in reporter submits, then it becomes urgent.
6. **AC-6 (BR-7)** Given a reporter with a submission on an open item, when they report the same subject again, then their input is added to the first submission, the count is unchanged and no new reference is issued.
7. **AC-7 (BR-8)** Given an item dismissed inside `report.reopen_window_days`, when a new submission adds a file, then `system` moves it `dismissed → in_review` and TRS-01 assigns a platform moderator other than the one who dismissed it; when a new submission adds nothing new, then a new item is opened and closed at once with `duplicate_item` and the reporter sees "Closed: already reviewed".
8. **AC-8 (BR-10)** Given a live request reported five times, when no platform moderator has acted, then its card, pledges, alerts, ranking and board position are unchanged.
9. **AC-9 (BR-10)** Given a leaderboard row, when anyone reports it with `personal_data_exposed`, then GMA-03 hides the donor's rows at once and an item opens.
10. **AC-10 (BR-5)** Given a submission about a request whose story the requester edits afterwards, then the item's snapshot still shows the version the reporter saw.
11. **AC-11 (BR-2, BR-5)** Given a relayed message reported from the bot, then the item is about the sender's account and holds that message and up to `report.relay_context_messages_count` earlier messages of the conversation with times.
12. **AC-12 (BR-11)** Given an actioned item, when the reported person reads the action notice and every screen of their account, then nothing shows the reporter's identity or alias, the description, files, contact, submission time or the number of reporters.
13. **AC-13 (BR-12)** Given an item in `report.pending_review` with one user submission, when the reporter withdraws, then `report: pending_review → cancelled` and the evidence stays, marked withdrawn; given a second submission on the item, then only the first is marked withdrawn and the item stays.
14. **AC-14 (BR-12, BR-36)** Given a platform moderator takes the item as the reporter taps "Withdraw", when `report.in_review` committed first, then the withdrawal is refused with "Already under review" and "Add information".
15. **AC-15 (BR-14)** Given an item that ends `report.actioned`, then each signed-in reporter whose submission is not withdrawn receives one notice with the actioned wording and no detail of the action, and guests and withdrawn submissions receive nothing.
16. **AC-16 (BR-14)** Given a reporter whose account is `account.suspended` when the item is decided, then no outcome notice is sent and S6 shows the status when they next sign in.
17. **AC-17 (BR-14, section 9)** Given a decision inside the CFG-05 quiet-hours window, then the outcome is sent when the window ends; sent by SMS, it holds the reference and a link and no reason text.
18. **AC-18 (BR-14, BR-15)** Given an actioned item whose action an appeal against the decision reverses, then no message is sent and S6 shows "Decision reviewed".
19. **AC-19 (BR-6)** Given a guest on a public card, then files cannot be added, the light challenge runs before sending, S4 shows the reference and nothing is sent later; "Sign in to follow this report" keeps the draft through ACC-01 and sends it signed in.
20. **AC-20 (BR-6)** Given the guest flag off in Toshkent shahri, when a guest taps "Report" there, then "Sign in to report" is shown, and signed-in reporting and blocking still work.
21. **AC-21 (BR-7)** Given an account at the interim submission limit, when it submits again, then nothing is sent, the draft is kept and S3 shows when reporting is possible again and the support route.
22. **AC-22 (BR-4)** Given the reason `other` and an empty description, then "Send report" is disabled; given one file more than `report.evidence_max_files` or a file above `report.evidence_max_file_mb`, then that file is refused and other input kept; given an upload failure, then nothing commits and "Not sent" shows.
23. **AC-23 (BR-18)** Given "@BeDonor_Bot" typed when the official handle is bedonor_bot, then S3 says it is an official account and offers `message` reporting or support; sending anyway marks the submission "matches an official contact".
24. **AC-24 (BR-17)** Given a scam submission with +998 90 123 45 67 as the contact, then support sees +998 90 *** ** 67, the platform moderator's item view shows the full number, and SAF-01 receives it for pattern detection.
25. **AC-25 (BR-16)** Given an open urgent item about a request in `request.pending_moderation`, then the centre moderator sees "Reported" with state, priority, reason codes and count and no reporter, text, contact or file, and the requester sees nothing of it.
26. **AC-26 (BR-20)** Given a registrar on a MOD-03 pledge row, when they refer the donor with a 5-character note, then sending is refused; with a 40-character note and "Urgent" with a justification, then an urgent item opens or is joined with `staff_referral` and the registrar's staff inbox shows its state.
27. **AC-27 (BR-21)** Given a caller verified by support who has no linked chat, when the agent files a report for them, then it is recorded as on behalf with the ticket and the caller receives the received notice by SMS and later the outcome.
28. **AC-28 (BR-22)** Given a reporter with many submissions dismissed `no_breach_found`, then USR-01 shows platform moderators the dismissed share and SAF-03 receives the counts, and no restriction applies unless a platform moderator opens and actions an item about the reporter.
29. **AC-29 (BR-23, BR-24, BR-26)** Given a relayed message, when the donor taps "Block" and confirms, then the relay closes both ways at once; when the requester writes again, they see "This conversation is closed"; nothing is sent to the requester about the block.
30. **AC-30 (BR-24 (b), (c))** Given donor D blocked requester R, when R's new request is approved, then D is neither matched nor alerted nor proposed to OUT-02, the request is absent from D's feed, and D can read its public card but "Pledge" shows "Pledging to this request is not available to you" with the walk-in alternative.
31. **AC-31 (BR-24 (d), BR-25, BR-28)** Given D pledged to R's request, when R blocks D, then D's pledge and reminders stay and R sees it only in the counters; if D donates at the centre the credit is recorded and R's counters rise; when R unblocks D, R sees the pledge details again.
32. **AC-32 (BR-24 (e))** Given X is the accepted delegate of R's request, when R blocks X, then the dialog offers only "End delegation and block" and both commit together.
33. **AC-33 (BR-27)** Given the donor had shared a number, when the requester blocks them, then S7 warns that Bedonor cannot take back a shared number.
34. **AC-34 (BR-23)** Given a centre's outreach message in the bot, then no "Block" is offered, while "Report this message" and the NTF-02 preference link are.
35. **AC-35 (BR-26, BR-34)** Given D blocked R, when R asks support why they cannot pledge, then the agent sees that a block exists only within R's ticket, answers with the neutral wording, and the read is audited.
36. **AC-36 (BR-28)** Given a block that the blocker removes, then BR-24 stops applying from that moment and messages dropped during the block are never delivered.
37. **AC-37 (BR-31)** Given a block, when the blocked account becomes `account.deleted`, then the block is deleted; when two accounts of one person merge, then their block lists combine without blocks between them.
38. **AC-38 (BR-32)** Given a `harassment_or_threats` report from a relayed message, then "Also block this person" is pre-ticked and sending commits both; unticked, only the report commits.
39. **AC-39 (BR-35)** Given a kill switch on pledging in a region, then reporting and blocking still work there.
40. **AC-40 (BR-3, EC-37)** Given "This message is not for me" on a message, then ACC-05's wrong-person route opens and no item is created; given "Report wrong information" on a venue page, then APT-01's form opens and no item is created; given "A problem with a centre visit or staff", then the support route opens and no item is created.
41. **AC-41 (BR-36)** Given a block and a pledge between the same two committed together, when the block commits first, then the pledge is refused with the shared wording; when the pledge commits first, then it stays under BR-24 (d).
42. **AC-42 (BR-36, EC-42)** Given a subject archived while the form was open, when the reporter sends, then the submission is refused with "This can no longer be reported here" and the support route.
43. **AC-43 (BR-13)** Given an item in `report.in_review`, when a platform moderator asks the reporter a question, then the reporter receives the question notice, S6 shows it with "Answer", the answer is added to the submission, and the item's state does not depend on the answer.
44. **AC-44 (BR-15)** Given submissions on items in each state, then S5 shows "Received" for `report.pending_review`, "Being reviewed" for both `report.in_review` and `report.escalated`, the closed label that matches each dismissal code, and "Withdrawn" for a withdrawn submission; when an item reaches `report.archived`, its submissions leave S5.
45. **AC-45 (BR-19)** Given A reported B, when B reports A, then B's submission attaches or opens an item under BR-8 and nothing B sees mentions A's report.
46. **AC-46 (BR-29, BR-30)** Given an account at the interim block limit, when it blocks again, then the block is refused with the time a new block is possible; given a block made from a pledge row, then S8 shows the alias as seen, the context with the request code and the date, and no number, and the label stays the same after the other account changes its alias.
47. **AC-47 (BR-33)** Given an account blocked by many distinct accounts within SAF-03's window, then SAF-03 receives the count, no item opens, and no screen for users, centres or support shows it.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Adopt `report.description_max_chars`, `report.evidence_max_files`, `report.evidence_max_file_mb`, `report.relay_context_messages_count`, `report.urgent_after_distinct_reporters_count` and `report.bot_draft_expiry_minutes` into [02 §16.11], and the interim limits into SAF-03? | Adopt as section 6 states; review after the first quarter | Lead product manager (owner of `02-lifecycles`, [02 §17] OI-16); SAF-03 author |
| OQ-2 | Add "Report submission", "Staff referral" and "Outside contact" to [00 §2.14], and a matrix row "Refer a subject to the global moderation queue" (centre roles own within scope, platform roles full, others none)? | Adopt as BR-2 and BR-20 use them | Lead product manager (owner of `00-glossary-and-roles`); ACC-07 |
| OQ-3 | Should guests report without a one-time code? | Yes, for public subjects only, without files, behind the light challenge and the regional flag; revisit if the guest actioned share stays below a third of the signed-in share for a quarter | Product |
| OQ-4 | Legal basis for keeping outside contacts from scam reports and passing them to pattern detection; handling of incidental health details; answering a reported person's access request | Legitimate interest in preventing fraud (ZRU-547 Art. 18 per the research, (unverified)); health details kept inside the item and deleted at archiving; access answered with actions and codes, never reporters or revealing evidence | Legal (`OD-14`, PRV-04) |
| OQ-5 | From V1, should a pledge withdrawal made in the same flow as a block and an urgent-reason report against the requester be exempt from late-withdrawal events (SAF-04)? | Yes, exempt once the report is actioned; otherwise it counts as usual | SAF-04 author |
| OQ-6 | Should a block also hide each person's public profile from the other on leaderboards, team pages and badge feeds? | No at MVP; revisit with GRW-02 (V1) | Product |
| OQ-7 | Wording and numbers of the safety line for `safety_concern` | "If you are in danger now, call the police or an ambulance", without numbers until the operator confirms the national emergency numbers (unverified) in a PRA-01 text | Platform operator with legal |
| OQ-8 | Should a reporter be able to lodge an appeal against a dismissal? | No: appeals are for the person affected ([02 §13.3]); the reporter adds information within `report.reopen_window_days` or uses the complaint route (USR-07, V1) | Product with the SAF-04 author |
| OQ-9 | Does the bot receive forwarded messages with text, media and origin as BR-4 (f) assumes? | Assume yes and accept whatever arrives; confirm at integration | BOT-01 owner |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | The platform operates report and block records; Telegram and the SMS gateways process notices | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register; the legal-basis table of section 10 |
| `OD-12` | Terms of the complaint route that reporters use when they disagree with an outcome (OQ-8) | Configurable SLAs seeded with NHSBT-style values | Legal | USR-07 parameters |
| `OD-09` | Reports never ask for health data, so SAF-02 has no health-data consent step | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-17; a PRV-01 consent step can be added if legal requires one |
| [02 §17] OI-16 | Review SLA, re-open window, archiving and the parameters proposed here | [02 §16.11] and section 6 | TRS-01, SAF-04, USR-04, TRS-02 | Parameters |
