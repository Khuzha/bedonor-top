# RPT-03 — Milestone verification and honorary nomination

| Field | Value |
|---|---|
| Feature ID | RPT-03 |
| Portal | Blood Center Portal |
| Area | Reports, Registers and Recognition Ops (RPT) |
| Priority | V1 |
| Status | Draft |
| Depends on | GAM-06, GMA-02, DNR-09 |
| Related | Built on it: GAM-04, GMA-04. Reads: SHD-05, DNR-01, DNR-08, GMA-08, GMA-03, RSP-06, DPR-01, DPR-03, DPR-09, ACC-03, ACC-04, CTR-01, CTR-05, ONB-02, ONB-03, ONB-05, CFG-03, CFG-05, CFG-06, CFG-07. Sends through: NTF-01, NTF-03, NTF-04, BOT-02. Cascades from: USR-02, USR-04, USR-09, ACC-06, CTR-02. Read by: CTR-03, CTR-04, PUB-09 |

## 1. Summary

RPT-03 is the centre's working side of recognition in the Blood Center Portal, with three lists. **Milestone awards** (`milestone_award` [02 §12.5]; [00 §2.9 Physical award]): items to hand over at the desk after an identity check, to post, or to present. **Ceremonies**, above all the award-day ceremony on `recognition.faxriy.award_day` [01 §12.2]: invitations, answers and marking. **Honorary nominations** [00 §2.9 Honorary nomination]: donors in `faxriy_progress.application_ready` [02 §12.4] whose counted history the centre checks before its authorised signatory nominates them for the state title "O'zbekiston Respublikasi faxriy donori" (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21; Cabinet Resolution 202 (23.07.2014) item 2). "Milestone verification" means confirming at release that an award is still valid, not on hold and going to the right person; earning stays in GAM-04, counting in GAM-06, and consent, consolidation, the Ministry export and the order record in GMA-04. It serves registrars [00 P6], centre coordinators and directors [00 P8], and donors such as [00 P2], who cannot see today whether a pin or a nomination is coming; Ministry units nominate on paper, and 129 people held the title by 2024 (research: uzbekistan-context §2.3). Canadian Blood Services hands pins over at the centre and mails cards, NHS Give Blood and CBS let donors opt out of physical gifts, Türk Kızılay presents medals from 14 June, and DonorSearch mails physical badges (research: gamification §2.4, §2.13).

## 2. Goals and non-goals

**Goals**
- G1: 100% of items handed over, posted or presented carry an identity-check method or a posting record, and an audit entry.
- G2: At least 80% of `to_collect` awards reach `delivered` before `expired`; at least 90% of mail items are posted by their due date (proposed).
- G3: Every donor `application_ready` 30 days before a cut-off has a decision at the lead (submitted or "Not this cycle") by that cut-off; at most 5% of submitted nominations are returned by GMA-04 for identity or history defects (proposed).
- G4: Nothing about a donor leaves Bedonor through RPT-03 ([02 §12.4] invariant 3), and no RPT-03 screen, print or message shows medical data.

**Non-goals:** earning, the delivery choice, address capture, the souvenir rule, opt-out, the collect and mail timers and their donor notices (GAM-04); item types and delivery methods (GMA-02); counters, readiness and recording a title already held (GAM-06); consent to nomination and publication, de-duplication, the Ministry export, the transfer notice and the order record (GMA-04); public honour lists (PUB-09 with CTR-04); verifying or correcting donations (DNR-08, GMA-08, DNR-04, SHD-05); event pages (SHD-07); souvenir stock (GMA-05, V2); the degree certificates of Presidential Resolution PP-348 (09.08.2022) unless CNF-55 confirms them; any payment (R-BEN-01 [01 §13]).

## 3. Users and roles

| Role | In RPT-03 | Source |
|---|---|---|
| `centre_registrar` [00 P6] | Identifies donors at the desk; hands over `to_collect` items and Faxriy badges (BR-4); records a donor's desk choice, ceremony answer or title answer on the donor's behalf; never posts or marks ceremony entries | [00 §4.6 M37] note; ACC-07 P-17 |
| `centre_coordinator` | Posts items and records returns; creates and runs ceremonies, attaches and marks entries; reads nominations | M37 read and note; [02 §12.5] |
| `centre_admin` [00 P8] | Runs ceremonies and marks entries; owns nominations; submits only with the authorised-signatory designation | M37 full; [00 §4.4]; ACC-07 BR-24 |
| `centre_moderator` | Reads the centre's lists and worksheets | M37 read |
| `regional_coordinator` (V1) | Counts per centre and the viloyat's ceremony calendar (S8), never named rows, since the role sees centres "in aggregate" [00 §4.3] | M37 read |
| `platform_admin` [00 P9] | Reads every list (audited); assigns or reassigns leads and returns nominations in GMA-04 | M37 read; M54 |
| `platform_moderator` [00 P10] | Answers queries on GMA-08 records; runs the anti-gaming reviews behind BR-5 holds | M53 |
| `platform_analyst`; `compliance_officer` | Aggregates only ([00 §4.7 SG-11]); audit search | M37; M58 |
| `donor` [00 P2]; `family_proxy` (V1) | Answers invitations and collects; a proxy does both for a dependant (DPR-09) | M09 own |

`centre_nurse`, `centre_physician`, `centre_lab` and `centre_inventory` have no access (M37 none); a person with several roles has their union ([00 §4.1]).

## 4. User stories

1. As a registrar [00 P6], I want a waiting award shown as soon as I identify the donor, even when they came only to collect it, so that I hand it over after one identity check.
2. As a centre coordinator, I want one list of items to post with due dates so that nothing waits in a drawer.
3. As a centre coordinator, I want the right donors invited to the 14 June ceremony automatically, up to the hall's capacity, so that I know who is coming.
4. As a station director [00 P8], I want application-ready donors listed with their counted history and the checks still missing so that I nominate them before the cut-off.
5. As a donor [00 P2], or as the proxy of a father without a smartphone, I want to answer an invitation with one tap or by phoning the centre.
6. Unhappy paths: a returned parcel waits at the desk; a decline leaves the item at the centre; a returned nomination comes back with its reason; nothing is released while an account is restricted, a death is reported or records are under review; a correction ends a nomination without saying why.

## 5. How it works

### 5.1 Entry points
- Portal menu "Recognition" (E'tirof / Признание) with tabs "Milestone awards" (Marra mukofotlari / Награды за рубежи), "Ceremonies" (Taqdirlash marosimlari / Церемонии награждения) and "Honorary nominations" (Faxriy unvonga taqdim etish / Представления к званию).
- Desk banners shown by DNR-01 after identification, with or without check-in: "Award to hand over"; at any connected centre "Please check the identity document (requested by CENTRE)"; at the lead's desk also "Ask whether the donor holds the Faxriy title" (proposed to DNR-01).
- The DNR-09 Recognition tab, Tasks, the weekly digest and staff bot notices "You have a new task" (ONB-06).
- Donors: invitation buttons (BOT-02), the SMS link, the inbox (NTF-04) and page S7 on the web and in the mini app (BOT-04).

### 5.2 Main flow
**A. Desk hand-over.** 1. GAM-04 creates an `earned` award and BR-1 assigns its handling centre; the donor picks collection (`earned → to_collect`) or nothing yet. 2. The registrar identifies the donor in DNR-01, without check-in when they came only to collect (BR-3). 3. S2 checks identity (BR-4) and "Handed over" commits `to_collect → delivered`; for an `earned` award without a method, "Take it now" does both steps (BR-3).

**B. Posting.** 1. A mail choice puts the item under "To post" with a due date (BR-6). 2. The centre coordinator prints the label, posts and records it: `→ mailed`. 3. A returned parcel is recorded: `mailed → to_collect` (BR-8).

**C. Ceremony.** 1. A centre coordinator or administrator creates the ceremony and opens invitations (BR-9). 2. `system` attaches awards up to capacity (`earned → ceremony_listed`) and invites donors (BR-10, BR-11). 3. Declines release items to the desk and free seats until the list closes; accepted invitees get a reminder (BR-12). 4. Faxriy entries join at `consolidated` and are invited after the order (BR-13). 5. Staff mark every entry; the ceremony becomes "Completed" (BR-14).

**D. Nomination.** 1. On `faxriy_progress.application_ready` RPT-03 fixes the lead (BR-18) and tasks its `centre_admin`s (BR-19). 2. The administrator works the worksheet and queries other centres' records (BR-20 to BR-22). 3. An authorised signatory submits: `application_ready → nominated`; GMA-04 asks the donor's consent (BR-23). 4. GMA-04 outcomes return (BR-25), and `consolidated` adds the donor to the award-day ceremony (BR-13).

### 5.3 Alternative flows
- **Dependant (V1):** the `family_proxy` receives and answers the invitation and collects with their own card or document (BR-4, BR-32).
- **No Telegram or smartphone:** SMS with the centre's phone and a link; staff record answers given by phone or in person on the donor's behalf ([00 §4.7 SG-9]).
- **Region where nominations are not yet enabled (CFG-06):** worksheets run in preparation mode; "Submit nomination" stays disabled with "Nominations are not open in your region yet".
- **Engagement-layer centre (`OD-13` default):** the own-records check uses the centre's own donor system (BR-21).
- **Connection lost or platform unavailable:** section 8.

### 5.4 States and transitions
RPT-03 owns no machine ([02 R-1]) and adds no state or transition ([00 §5.5 RF-3]). It triggers these transitions of `milestone_award` (owner GAM-04) and `faxriy_progress` (owner GAM-06), with the actors of [02 §12.5] and [02 §12.4]:

| Transition | Rule | Actor | Side effects |
|---|---|---|---|
| `milestone_award: earned → to_collect` | "Take it now" (BR-3) | `donor`, recorded on behalf by `centre_registrar` (ACC-07 P-17) | None; the hand-over commits in the same action |
| `milestone_award: to_collect → delivered` | Hand-over (BR-4) | `centre_registrar`, `centre_coordinator` | Souvenir period starts; GAM-04 deletes the address |
| `milestone_award: earned → mailed`; `to_collect → mailed` | Posting (BR-6) | `centre_coordinator` | Notify donor with the expected date [personal, T] (GAM-04) |
| `milestone_award: mailed → to_collect` | Return (BR-8) | `centre_coordinator` | Notify donor [personal, T] (GAM-04) |
| `milestone_award: earned → ceremony_listed` | Attachment (BR-10) | `system`; `centre_coordinator` manually | Invitation [personal, T] (BR-11) |
| `milestone_award: ceremony_listed → delivered` | "Presented" (BR-14) | `centre_coordinator`, `centre_admin` | As for `delivered` |
| `milestone_award: ceremony_listed → to_collect` | Decline (BR-11), "Did not attend" (BR-14), cancellation (BR-15), death (BR-30) | `system` for decline, cancellation or death; `centre_coordinator`, `centre_admin` | Notify donor [personal, T] (GAM-04), replaced by the cancellation notice; none after a death |
| `faxriy_progress: application_ready → nominated` | Submission (BR-23) | `centre_admin` with the authorised-signatory designation | Consent request and reminder [personal, T] (GMA-04) |

It reads every other state of both machines, the flags `nomination_declined` and `not_in_order`, and the states of `account`, `identity_level`, `donation` and `centre`. Its own items carry attribute statuses, not machines (Q-8):

| Item | Statuses and transitions | Triggered by |
|---|---|---|
| Ceremony | "Planned" → "Invitations open" → "List closed" → "Held" → "Completed"; "Planned", "Invitations open" or "List closed" → "Cancelled" | Organiser opens and cancels; `system` closes the list (BR-12), sets "Held" at the start time and "Completed" when every entry is marked, and cancels under BR-31 |
| Answer | "Invited" → "Accepted" or "Declined"; "Accepted" → "Declined" until the start; "Invited" → "No answer" at the start; "Accepted" → "Invited" on a date change | Donor or proxy; staff on behalf; `system` |
| Faxriy entry | "Awaiting order" → "Order recorded" → "Badge presented" or "Hand over at desk" → "Handed over"; any open status → "Presented elsewhere" or "Removed" | `system` from GAM-06 and GMA-04; staff |
| Worksheet | "Not started" → "In preparation" → "Ready to submit" → "Submitted" → "Outcome recorded"; "Submitted" → "In preparation" when returned; "Not started" or "In preparation" → "Not this cycle"; any open status → "Ended" | Centre administrator; `system` |
| Query | "Open" → "Answered: correct", "Answered: corrected" or "Withdrawn" | Record owner; raiser; `system` when its worksheet ends |

### 5.5 Screens and key UI elements
- **S1 Milestone awards.** Tabs "New" (`earned`, filters "To post", "Waiting for a ceremony", "Not reachable"; `queued` for information), "To hand over" (`to_collect`), "Posted" (`mailed`), "Closed" (`delivered`, `opted_out`, `expired`, `revoked`). Rows per BR-2; filters; watermarked print; "Items needed" per item type, including `queued` awards released at the next souvenir period. Empty: "No awards to hand over". Errors: "Not loaded — retry"; "This award changed — refresh" ([02 R-4]).
- **S2 Hand-over panel.** DNR-09 header, item, hold label, check method with document type and last three characters, "Handed over", "Take it now", "Print award certificate" (the PUB-10 document GAM-04 issued); an unconfirmed save shows "Not saved" ([00 §5.3 DP-1]).
- **S3 Posting.** The address (only here), "Print label", posting fields, "Record return".
- **S4 Ceremonies.** List by date; ceremony page with details, the CFG-03 Ramadan window when relevant, answers against capacity, "Milestone awards" and "Faxriy" sections with each invitation's delivery status, and "Open invitations", "Attach", "Move", "Edit", "Cancel", "Print list"; a marking mode with one large button per entry and no "mark all".
- **S5 Honorary nominations.** Cycle selector; banner with the recommended submission date and the cut-off; sections "To decide", "Led by another centre", "Submitted this cycle", "Pending verifications that would complete a threshold", "Not this cycle", "Awarded".
- **S6 Worksheet.** Content of BR-20; read-only automatic checks, each failing one with its reason; confirmations; queries; "Ask the desk to check the document", "Ask the donor", "Record title answer", "Not this cycle", "Hand over lead", "Submit nomination", "Print centre file copy".
- **S7 Invitation page (donor).** Ceremony name, date, time, venue with landmark and map links (SHD-02), items, "A family member may come with you", "I will attend", "I cannot attend", the centre's public phone; after the start time only the result.
- **S8 Regional view (V1; CTR-04).** Per centre: awards by state, overdue postings, ceremonies with date, venue and answer counts, nominations by worksheet status; no names.

## 6. Business rules

**Milestone awards**

- **BR-1 Handling centre.** Each award is on exactly one centre's lists: (1) the collection centre the donor chose in GAM-04; else (2) the first centre on the donor's preferred-centre list (RSP-06); else (3) the centre of the donor's latest centre-recorded counted donation; else (4) the regional station of the home viloyat (DPR-01; CTR-01, [03 §3]). A candidate counts only if it is `centre.active`, CTR-05 allows recognition operations (`OD-04` default) and CFG-06 enables RPT-03 for it when the award is assigned; a later switch-off blocks actions there without moving awards ([02 R-7]). In `earned` and `queued` the choice is recomputed whenever the donor's choices, preferred centres or region, or a centre's state change; from `to_collect` on it changes only by the donor's GAM-04 choice, a desk move (BR-3) or BR-31. With no eligible candidate the award is on no list and GAM-04 offers mail posted by `platform_admin` (assumption, Q-6).
- **BR-2 Lists.** Registrars see their sites' awards and awards without a site; other centre roles see the whole centre. Rows show name (Familiya Ism), donor number, item, milestone, earned date, method, site, due date (posting, collect-window end or ceremony) and hold label; never a phone, an address (except S3), blood group, donation dates or medical data. `revoked` reads "No longer valid" without a reason; `queued` reads "Next item from 01.01.YYYY" and cannot be handed over.
- **BR-3 Desk identification, desk choice and moves.** A hand-over follows a DNR-01 identification by QR, PINFL, document number or exact lookup ("donor at the desk", DNR-09 BR-3); a person who came only to collect is not checked in, so no attendance exists. For an `earned` award without a method whose item allows collection, "Take it now" records the donor's choice on their behalf ([00 §4.7 SG-9]; ACC-07 P-17) and commits `earned → to_collect` and `to_collect → delivered` together after the BR-4 check, or neither. Every other choice is the donor's in GAM-04. An award handled elsewhere shows "Held at CENTRE" and, at the donor's request, moves here with its state kept, unless GMA-02 marks the item personalised; items are otherwise generic stock, so a move moves the record, not a parcel.
- **BR-4 Identity check at release.** Each hand-over records one method: `qr_card` (donor card QR shown by the donor, DPR-03), `id_document` (type and last three characters of an identity document matching the account) or, for a dependant (DPR-09, V1), `proxy_document` (the registered `family_proxy`'s own card or document). Faxriy badges need `id_document`. Nobody else collects, with or without a letter; staff never release their own award ([00 §4.7 SG-2]); each hand-over covers one award and no bulk action exists.
- **BR-5 Holds.** Hand-over, posting, attachment, presentation and submission are blocked, with a neutral label and never a reason, while: (a) a record is held under GMA-03 BR-19 and, without the held records, the award's milestone or the counter's threshold would not be met, extending to physical items and nominations the review [02 §7.5 C-6] applies to leaderboards (proposed) ("On hold — records under review"); (b) the account is `account.suspended` or `account.banned` ("Platform account restricted"; [02 §12.5] invariant 5); (c) it is `account.deceased` (V1) or has a DNR-09 death report "Reported" or "Verified" ("Check the donor record"; DNR-09 BR-21); (d) `identity_level.under_review` ("Identity under review"); (e) the account flag `merge_proposed` is set ("Possible duplicate account"). `account.locked` holds nothing; `account.pending_deletion` blocks only attachment and submission. Holds lift when the condition ends; GAM-04 timers keep running (Q-4).
- **BR-6 Posting.** An award shows under "To post" when the donor chose mail in GAM-04, from `earned` or `to_collect`, for an item GMA-02 allows by mail and does not post centrally. It is due `milestone_award.posting_due_working_days` working days after the choice, counted on the centre's opening days (ONB-05) without its region's CFG-03 holidays ([02 R-5]). A `centre_coordinator` records the posting date (between the choice and today), service and optional tracking number, committing `→ mailed`; GAM-04's notice gives the posting date plus `milestone_award.mail_window_days`. The label carries the donor's name and address and the centre's public phone (ONB-02), never the donor's phone ([00 §4.7 SG-8]). An item unposted at its due date creates one Task for the centre's `centre_coordinator`s and stays in the digest.
- **BR-7 Address.** Shown only on S3 to `centre_coordinator` and printed only on the label; every view and print is audited. GAM-04 deletes it at `delivered` ([02 §12.5] invariant 4) and, proposed, on a return (Q-6).
- **BR-8 Returns.** A centre coordinator's return record (date not before posting; code `returned_undeliverable`, proposed CFG-07 family `award_delivery`) or the donor's GAM-04 report `reported_not_received` commits `mailed → to_collect` at the handling centre. A parcel back after the award reached `delivered` through the mail window changes no state: it is restocked as "Returned after delivery", a Task asks the centre's `centre_coordinator`s to arrange collection, and the later hand-over is a note with its BR-4 method (Q-10). A parcel for an item already collected at the desk is simply restocked.

**Ceremonies**

- **BR-9 Ceremony.** A `centre_coordinator` or `centre_admin` creates a ceremony (section 7 B) dated today or later, at a centre site or an external venue. A centre has at most one `award_day` ceremony per calendar year, dated `recognition.faxriy.award_day` by default and movable; others are `other`. Opening invitations later than `milestone_award.ceremony_invitation_lead_days` before the date shows "Short notice"; a ceremony still "Planned" then creates one Task for its organiser.
- **BR-10 Attachment.** While "Invitations open", `system` attaches the handling centre's `earned` awards for which the donor chose a ceremony or GMA-02 makes the item ceremony-only, with no BR-5 hold, a donor with a verified destination (BR-32) and no other ceremony, earliest earned first (ties in creation order), until milestone entries answered "Invited" or "Accepted" fill the capacity: `earned → ceremony_listed`. A decline frees a seat for the next waiting award until the list closes. The rest wait under "Waiting for a ceremony", flagged "Not reachable" where no destination exists. A `centre_coordinator` may attach an `earned` award without a method whose item allows ceremonies, or a not-reachable donor's award once the donor agreed in person or by phone (recorded on behalf). Faxriy entries do not use capacity.
- **BR-11 Answers.** Each attachment sends one invitation (BR-32) with "I will attend" and "I cannot attend" (BOT-02, S7); staff may record an answer given by phone or in person, on behalf with its channel ([00 §4.7 SG-9]). "I cannot attend" commits `ceremony_listed → to_collect` (code `declined_invitation`) and is final. "I will attend" may change until the start time; later answers are refused with the current status ([02 R-4]). A donor at the desk before the ceremony who wants the item now is recorded as declining on behalf and served under BR-4 in the same action.
- **BR-12 List close and reminder.** At 23:59 on the day `milestone_award.ceremony_list_close_days` before the date the list closes: no new milestone attachments, and later declines free no seat. Faxriy entries may be invited until 23:59 on the day before. Each "Accepted" invitee without a BR-5 hold gets one reminder `milestone_award.ceremony_reminder_days` before the date, at the start of the centre's opening hours (ONB-05), or at `quiet_hours.end_time` (CFG-05) when the centre is closed that day.
- **BR-13 Faxriy entries.** When `faxriy_progress` enters `consolidated`, the lead's `award_day` ceremony of the cycle's year gets an entry "Awaiting order"; without one, the lead's `centre_admin`s get a Task and the entry joins once it is created. Nothing is sent before GMA-04 records `faxriy_progress.awarded` ([02 §12.4] invariant 5); the entry then reads "Order recorded" and one invitation goes if the ceremony is at least one day ahead, otherwise, or if the donor cannot attend, it becomes "Hand over at desk". GMA-04 may mark it "Presented elsewhere" when the Ministry presents the badge itself, ending RPT-03 messages for it. On `not_in_order` or a drop to `in_progress` it becomes "Removed" silently. Badge and certificate are the Ministry's; RPT-03 records only where and when they were handed over.
- **BR-14 Marking.** From the start time a `centre_coordinator` or `centre_admin` marks each milestone entry "Presented" (`ceremony_listed → delivered`) or "Did not attend" (`ceremony_listed → to_collect`, code `did_not_attend`), whatever its answer, and each Faxriy entry "Badge presented" or "Hand over at desk"; an entry with a BR-5 hold takes only "Did not attend" or "Hand over at desk". "Hand over at desk" becomes "Handed over" when a desk role at the lead releases the badge with `id_document`. Entries unmarked `milestone_award.ceremony_marking_days` after the date create one Task for the organiser and stay in the digest; the ceremony is "Completed" only when every entry is marked.
- **BR-15 Changes and cancellation.** A change of time or venue keeps answers and notifies every invitee who has not declined. A change of date resets "Accepted" to "Invited" and re-sends the invitation; a date inside the close period closes the list at once. Cancelling needs a `ceremony_cancellation` code (proposed CFG-07 family: `venue_unavailable`, `organiser_unavailable`, `too_few_acceptances`, `centre_unavailable`, `other`) and a note; the organiser moves each milestone entry to another open ceremony of the centre (state kept, new invitation) or releases it (`ceremony_listed → to_collect`, code `ceremony_cancelled`), and Faxriy entries return to "without a ceremony" with a Task for the lead's `centre_admin`s. Each invitee gets one cancellation notice saying where the item waits, instead of GAM-04's `to_collect` notice.
- **BR-16 No publication.** Ceremony and nomination lists are internal and printed only under BR-29. RPT-03 publishes nothing and asks no publication consent: honour lists are compiled in PUB-09 with CTR-04 under PUB-09's own consent gate (PUB-09 BR-16; [02 §12.5] invariant 6). Ceremony photographs stay outside Bedonor at V1 (CNT-04, V2).

**Honorary nominations**

- **BR-17 Contributing centres and lists.** A contributing centre is the collecting facility of at least one of the donor's counted records ([02 §7.5]), whether centre-recorded, verified for it in DNR-08 or imported by it in DNR-07; GMA-08 verifications for closed or unknown centres make no centre contributing. While the donor is `application_ready`, every contributing centre and the lead list them; from `nominated` on only the lead does ([02 §12.4] "Visible to whom"), keeping an `awarded` donor under "Awarded" for the order's cycle and the next. Rows: name, donor number, identity level and source, counters with reached dates, state and flags, lead, Task due date, worksheet status; never deferral or medical data.
- **BR-18 Lead.** On entry into `application_ready`, unless the donor already has a lead for the open cycle, `system` fixes the lead: the eligible contributing centre with most of the donor's records on counters at or above threshold (ties: latest collection date). Eligible means `centre.active`, nominations allowed by CTR-05, and a `centre_admin` with a usable authorised-signatory designation (ACC-07 BR-24) who is not the donor; CFG-06 gates only submission (BR-21). Failing that, the home viloyat's regional station leads if eligible; otherwise `platform_admin` gets a GMA-04 Task to assign one. Later records never move the lead. It changes only when (a) it hands over, with a reason of 20 to 300 characters, to the next eligible centre that has not handed over this cycle; (b) `platform_admin` reassigns it in GMA-04; or (c) it becomes `centre.suspended` or `centre.closed`, when the next eligible centre in this order leads. Confirmations stay with the worksheet; the new lead's `centre_admin`s get the Task; other contributing centres read and answer queries on their own records.
- **BR-19 Cycles and Tasks.** Cycle Y takes submissions from 00:00 on the day after `faxriy_progress.nomination_cutoff` of year Y−1 to 23:59 on the cut-off of year Y, for the order presented on `recognition.faxriy.award_day` of year Y ([02 §17 OI-15]). The recommended submission date is the cut-off minus `faxriy_progress.consent_answer_days`. The lead's `centre_admin`s get one Task on each entry into `application_ready` without `nomination_declined` (including a GMA-04 return and `not_in_order`, which arrives after the next cycle has opened), and at the next cycle's start after "Not this cycle" with any code but `donor_request`. While `nomination_declined` is set, the cycle open when it was set has no Task and no submission unless the donor asks staff to be nominated (date and channel recorded); "To decide" shows "Declined or did not answer"; from the following cycle a signatory may submit again. The Task is due on the recommended date while it lies ahead, else on the cut-off, with one reminder `faxriy_progress.centre_task_reminder_days` before (none if already past); submission, "Not this cycle" or the worksheet's end closes it.
- **BR-20 Worksheet.** One per donor and cycle, at the lead. A centre role opens it as a DNR-09 record open (DNR-09 BR-1, BR-4, BR-5): route `related` at a contributing centre, or `task_link` with the purpose "honorary nomination" at a non-contributing lead (proposed to DNR-09, Q-11); opens count toward the view caps. Platform roles read nominations in GMA-04, audited (PRV-03). It shows names in both scripts with previous surnames (LOC-02), date of birth, masked PINFL or document, identity level and source with the `desk_checked` date ([02 §8.4]); each counter against `recognition.faxriy.whole_blood_count` or `recognition.faxriy.component_count`, apart while `recognition.faxriy.mixed_counting` is `separate`, with its reached date; the paid counter as information without the immune-plasma line (`recognition.faxriy.counts_paid`); and each record on a counter at threshold with collection date, type, collecting centre, verification source and basis chip, the `replacement` chip on the viewer's own records only (DNR-09 BR-7), and "Counted under a rule the Ministry of Health has yet to confirm" where a CNF-54 default applies. It never shows deferrals, results, reactions, screening values, exclusions or `excluded_from_counts` records.
- **BR-21 Checks before submission.** "Submit nomination" is enabled only while all of these hold, re-checked at submission:
  1. Automatic, never overridable: `faxriy_progress.application_ready`; a counter at threshold under the rule version in force; account `active` or `locked`; identity level 1 or 2, not `under_review`; no BR-5 hold; no open query; nominations allowed for the lead (CTR-05, CFG-06).
  2. Identity: `identity_level.level_2`, or `level_1` with `desk_checked` ([02 §8.4] invariant 2). Otherwise the administrator raises the DNR-01 banner at every connected centre and may, once per cycle, "Ask the donor" (BR-32).
  3. Own records: where the lead collected counted records, confirmation that they match its donor account cards (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17), or its own donor system at an engagement-layer centre (`OD-13`).
  4. CNF-54: where a counter would fall below threshold without records counted only under a CNF-54 default (abroad, before 2014, cell apheresis), an acknowledgement of how many it relies on, passed to GMA-04.
  5. Title and parallel nomination: the donor's answer at the lead's desk or by phone (date, channel, staff) that they neither hold the title nor were nominated outside Bedonor this cycle. "Holds the title" ends the worksheet and opens the GAM-06 desk route (GAM-06 BR-12); "Nominated outside Bedonor" sets "Not this cycle" (`nominated_outside_bedonor`).
  6. Conflict: the submitter is not the donor and declares they are not the donor's relative ([00 §4.7 SG-2]); otherwise another signatory submits.
- **BR-22 Queries.** The lead's administrator may query another centre's listed record with a `nomination_query` code (proposed CFG-07 family: `wrong_date_or_type`, `not_this_person`, `paid_not_free`, `duplicate_record`, `other`) and a note of up to 300 characters without medical content. It goes to the collecting centre's `centre_admin`s (centre-recorded), the verifying centre's DNR-08 reviewers (`centre_registrar`, `centre_admin`), the importing centre's `centre_admin`s (legacy import), or the `platform_moderator` evidence reviewers (GMA-08 records, closed centres). It is due at the later of the cut-off and `faxriy_progress.query_answer_working_days` working days of the receiving centre (Monday to Friday for platform queues); an overdue query alerts `platform_admin` daily. Answers: "Record correct" with a note, or "Corrected" once the owner changed the record in DNR-04 or SHD-05 ([00 §4.6 M20]) and GAM-06 recomputed. The raiser may withdraw a query; the lead corrects its own records in DNR-04.
- **BR-23 Submission.** Only an authorised signatory of the lead submits ([00 §4.4]; ACC-07 BR-24), after a dialog naming the cycle and saying that GMA-04 will ask the donor's consent before anything leaves Bedonor. One action commits `faxriy_progress: application_ready → nominated` and passes the nomination record (section 7 C) to GMA-04, or does neither ("Not saved"). A concurrent change refuses it with the current status, such as "Nominated by CENTRE on DATE" ([02 R-4]). After the recommended date the dialog adds "The donor's answer may arrive after the cut-off"; after the cut-off it names the next cycle, which the nomination joins. RPT-03 sends the donor nothing.
- **BR-24 Not this cycle.** Set with a `nomination_hold` code (proposed CFG-07 family: `donor_request`, `identity_unconfirmed`, `history_check_pending`, `correction_pending`, `nominated_outside_bedonor`, `other`) and a note of up to 300 characters; it closes the Task. `donor_request` records what the donor told staff, is not a consent record, stops later Tasks and is cleared when the donor asks to be nominated (date and channel recorded).
- **BR-25 After submission.** The worksheet is read-only and shows each GMA-04 outcome: consolidated; returned with a reason, which reopens it "In preparation" (after the cut-off it moves to the next cycle); declined or unanswered consent (`nomination_declined`); ended by a correction ("Ended: the counter changed after a correction on DATE", naming no record); awarded, with order number and date; or `not_in_order`. The administrator may ask GMA-04 to withdraw a nomination with a reason; RPT-03 never moves `faxriy_progress` back ([02 §12.4]).
- **BR-26 Pending verifications.** S5 lists `in_progress` donors whose counted records plus their `donation.pending_verification` self-reports naming this centre would reach a threshold, linked to the DNR-08 items and their due dates (`donation.verification_sla_working_days` [02 §16.5]). Only DNR-08 reviewers act; nothing goes to the donor.
- **BR-27 Wording.** Nothing in RPT-03 says or implies that a donor holds or will receive the title before `faxriy_progress.awarded`, shows the reward amount or uses the official badge image ([01 §12.2]; [02 §12.4] invariant 5); until the order, lists say "Nomination".

**Access, records, cascades and messages**

- **BR-28 Access.** Sections 3 and 10 apply; role, scope, undertaking and second factor are re-checked at every action ([00 §4.7 SG-4 to SG-6]); the capability policy and kill switches override every grant ([00 §4.7 SG-7]) and block actions without moving any award or nomination ([02 R-7]).
- **BR-29 Prints.** Lists, ceremony lists and the nomination's centre file copy carry a watermark (name, role, centre, time) and only the section 7 minimum, never a phone, blood group or medical data; the file copy reads "For the centre's file — not for transfer". No bulk export exists ([00 §4.7 SG-8]); every print is audited.
- **BR-30 Account cascades** ([02 §15.2]). Suspension and ban: BR-5 holds apply, RPT-03 sends nothing ([02 §10.1.2] invariant 6) and a restricted invitee can only be marked "Did not attend". Deletion requested: BR-5. Deletion executed: the person's awards, entries, worksheets and queries leave every list (ACC-06); audit stays pseudonymised. Death (V1): every RPT-03 message and Task about the person ends; milestone entries are released (`ceremony_listed → to_collect`, reason group `account_cascade` [02 §15.1 CS-7]) without notice; Faxriy entries and worksheets end; a submitted nomination follows GMA-04 ([02 §12.4] invariant 7); records stay for the family (USR-09; Q-12). Merge (USR-02): lists follow the surviving account, GAM-04 revokes duplicate awards, the surviving worksheet re-runs its checks and the merged account's queries are withdrawn.
- **BR-31 Centre and rule changes** ([02 §15.4]). On `centre: active → suspended`, ceremonies within `centre.suspension_grace_days` keep their entries and are marked from paper after reinstatement (section 8); later ones are cancelled under BR-15 with `centre_unavailable` when the grace ends unless the centre is reinstated. On `centre: → closed`, every future ceremony is cancelled at once and the centre's `to_collect` awards move to the next BR-1 centre with a Task for that centre's `centre_coordinator`s (GAM-04 tells the donor). Either way leads pass on (BR-18) and `earned` awards get a new handling centre. A change of threshold, counting rule or capability policy re-runs open worksheets' checks; submitted nominations stay with GMA-04 and show "The rules changed on DATE".
- **BR-32 Messages.** [00 §5.1 MS-1 to MS-8] apply. RPT-03's donor messages are `personal` and transactional, outside the contact budget; each goes once per trigger, in the addressee's language and script, through the NTF-01 cascade (bot, then SMS in GSM-7 Latin), only to a verified destination and, for a dependant, to the `family_proxy`. Messages `system` triggers wait for the window from `quiet_hours.end_time` to `quiet_hours.start_time` (CFG-05). One invitation per donor per ceremony lists every item attached at that moment. Tasks name the donor only inside the portal; staff bot notices say only "You have a new task".

| Parameter | Default | Who can change |
|---|---|---|
| Read: `recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count`, `recognition.faxriy.mixed_counting`, `recognition.faxriy.award_day`, `recognition.faxriy.counts_paid` [01 §12.2]; `faxriy_progress.nomination_cutoff`, `faxriy_progress.consent_answer_days`, `milestone_award.mail_window_days` [02 §16.10]; `donation.verification_sla_working_days` [02 §16.5]; `centre.suspension_grace_days` [02 §16.7]; `quiet_hours.start_time`, `quiet_hours.end_time` (CFG-05) | As cited | Their owners: CFG-03 after a state act (`counts_paid` locked by Law 402-II Art. 21); GMA-04 once the Ministry confirms ([02 §17 OI-15]); GAM-04; DNR-08 and GMA-08; CTR-02; CFG-05 |
| `milestone_award.posting_due_working_days` (proposed) | 10 working days | `platform_admin`; a `centre_admin` may set a lower value for the centre (ONB-05 BR-35) |
| `milestone_award.ceremony_invitation_lead_days` (proposed) | 21 days | `platform_admin` |
| `milestone_award.ceremony_list_close_days` (proposed) | 3 days | `platform_admin` |
| `milestone_award.ceremony_reminder_days` (proposed) | 1 day | `platform_admin` |
| `milestone_award.ceremony_marking_days` (proposed) | 3 days | `platform_admin` |
| `faxriy_progress.centre_task_reminder_days` (proposed) | 14 days | `platform_admin` |
| `faxriy_progress.query_answer_working_days` (proposed) | 10 working days | `platform_admin` |

Proposed parameters go to the owner of [02 §16.10] under [02 §17 OI-14] ([00 §5.5 RF-2]); until an editor exists, `platform_admin` changes them under configuration audit. Seeded data assumed: GMA-02's V1 milestone items with four-language names and the attributes read here (methods allowed, ceremony-only, posted centrally, personalised), without which the milestone lists stay empty (PP-348 degree certificates only if CNF-55 is confirmed); the proposed CFG-07 families; the CFG-03 calendar and Ramadan window; the ACC-07 BR-24 designation duty; CTR-05 entries for recognition operations and nominations; nominations off in CFG-06 until GMA-04 is live in the region.

## 7. Data

**A. Award handling** (attributes RPT-03 adds to a `milestone_award` record)

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to) |
|---|---|---|---|---|
| Handling centre; site | Centre; site | Centre | BR-1; an active site of that centre (ONB-03) | Personal; that centre, platform |
| Hold | Derived enum | — | `records_under_review`, `account_restricted`, `deceased_or_reported`, `identity_under_review`, `possible_duplicate` | Neutral label only |
| Hand-over | Date-time, site, staff, method, document type, last three characters | Every desk `→ delivered` | `qr_card`, `id_document`, `proxy_document` (V1); not in the future | Personal; handing-over centre, audit |
| On-behalf record | Channel; staff | When staff record a choice or answer | `desk_in_person`, `phone` | [00 §4.7 SG-9]; audit |
| Posting | Date; service; tracking | Date and service | Between the choice and today; `national_post`, `courier`, `other`; tracking up to 30 characters | `centre_coordinator`, platform |
| Return | Date; code | On return | Not before posting; `award_delivery` codes | `centre_coordinator`, platform |
| Paper back-entry | Flag; paper reference up to 50 characters; original time; staff | From paper | [00 §5.3 DP-6, DP-9] | Audit |

**B. Ceremony, entries and answers**

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to) |
|---|---|---|---|---|
| Name | Text up to 80 characters per language | uz-Latn | uz-Cyrl derived (LOC-02); ru and en optional, else the LOC-01 fallback | Invitees; staff |
| Kind; date; start and end time | Enum; date; times | Yes | `award_day` (one per centre and year) or `other`; today or later when set; end after start; Asia/Tashkent | Invitees; staff; S8 |
| Venue | A centre site, or an address up to 200 characters plus a landmark up to 100; optional map pin (SHD-02) | Yes | Script as entered | Invitees; staff; S8 |
| Capacity; organiser; status | Integer; staff; enum | Yes | 1 to 2,000 milestone entries; a `centre_coordinator` or `centre_admin` of the centre; section 5.4 | Staff; S8 |
| Cancellation; internal note | Code and note up to 300 characters; text up to 500 | Code on cancel | `ceremony_cancellation` codes; no medical content | Staff only |
| Entry | Type; award or progress record; status | Yes | `milestone`, `faxriy`; section 5.4 | Personal; centre staff, platform |
| Answer; channel; on behalf | Enums; staff | Yes | `invited`, `accepted`, `declined`, `no_answer`; `bot`, `web`, `mini_app`, `sms_link`, `staff_phone`, `staff_in_person` | Personal; centre staff |
| Invitation delivery | Enum from NTF-01 | Yes | `sent`, `delivered`, `not_delivered`, `not_reachable` | Centre staff |
| Marking | Value; staff; time | At marking | `presented`, `did_not_attend`, `badge_presented`, `hand_over_at_desk`, `handed_over`, `presented_elsewhere` | Audit |

**C. Nomination worksheet, nomination record and queries**

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to) |
|---|---|---|---|---|
| Donor; cycle; status | Account; year; enum | Yes | One worksheet per donor and cycle; section 5.4 | Personal; lead (contributing centres while `application_ready`), platform |
| Lead; lead history | Centre; from, to, cause, staff, reason, time | Yes | BR-18; hand-over reason 20 to 300 characters | Contributing centres, platform |
| Counter snapshot | Counter, count, threshold, rule version, reached date | At submission | From GAM-06 | To GMA-04 |
| Identity basis | Enum; date | At submission | `state_verified`, `desk_checked` | To GMA-04 |
| Own-records confirmation | Source; staff; time | When the lead collected counted records | `donor_account_card`, `own_system` (`OD-13`) | Lead |
| CNF-54 reliance | Integer; staff; time | When BR-21 item 4 applies | 0 or more | To GMA-04 |
| Title answer | Enum; channel; date; staff | Yes | `not_held_not_nominated`, `holds_title`, `nominated_outside`; `desk`, `phone` | Lead |
| Conflict declaration | Boolean; staff; time | Yes | True | Lead; audit |
| Submitted by and at | Name, role, designation; date-time | On submission | Authorised signatory of the lead | To GMA-04 |
| Not this cycle | Code; note up to 300 characters | When set | `nomination_hold` codes | Lead |
| Outcome | Enum; reason; order number and date | From GMA-04 | BR-25 | Read-only |
| Query | Record; code; note up to 300; route; raised by and at; due date; status; answer note up to 300 | On query | `nomination_query` codes; no medical content | Raising and receiving centres; platform |

Reference data: GMA-02 item attributes (section 6 seeded data), RSP-06 preferred centres, DPR-01 home region, CTR-01 regional stations, CTR-05 entries, ONB-02 public phones, ONB-03 sites, ONB-05 opening hours, CFG-03 calendar, CFG-05 quiet hours, CFG-06 enablement, CFG-07 codes and the RUL-01 rule profile.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two desks hand over one award, or a decline and "Presented" commit together | First commit wins; the other sees "Already recorded by NAME at TIME" ([02 R-4]) |
| E-2 | A reversal or anti-gaming finding revokes an award in `to_collect`, `mailed` or `ceremony_listed` | "No longer valid"; hand-over refused; ceremony entry removed; nothing handed over or posted is recalled ([02 §12.5]) |
| E-3 | Verified history earns several milestones at once | Highest item `earned`, others `queued` with their release date ([02 §12.5] invariant 1); never handed over early |
| E-4 | A relative, friend or employer asks to collect, with or without a letter | Refused; only the donor or a dependant's registered proxy (V1) |
| E-5 | The item is out of stock | Staff tell the donor; no state change; "Items needed" counts it (stock records: GMA-05, V2) |
| E-6 | A parcel comes back for an item already collected at the desk | Restocked; no state change |
| E-7 | An accepted invitee is suspended, or dies (V1), before the ceremony | Suspension: no message, only "Did not attend"; death: entry released with `account_cascade`, no message (BR-30) |
| E-8 | The Minister's order is not recorded by the ceremony | Faxriy entry stays "Awaiting order"; once recorded, "Hand over at desk"; nothing says "awarded" before |
| E-9 | Award day on a Sunday, a holiday or in Ramadan | Allowed; S4 shows the CFG-03 window so an evening ceremony avoids iftar time; reminders per BR-12 |
| E-10 | A joint regional ceremony of several centres | Each centre records its own ceremony with the same date and venue; each list holds only its own entries; S8 shows them together without names |
| E-11 | Two contributing centres prepare the nomination | Only the lead's worksheet exists; others read and answer queries; confirmations survive a lead change |
| E-12 | The lead's authorised signatories include the donor or the donor's relatives | A centre whose only signatory is the donor is never chosen as lead (BR-18); a relative cannot submit, another signatory does; if none can, the lead hands over |
| E-13 | A correction drops the counter after submission | `faxriy_progress` returns to `in_progress` through its owners; worksheet "Ended"; Faxriy entry removed; RPT-03 sends nothing |
| E-14 | A threshold rises after submission | "The rules changed on DATE"; state unchanged; GMA-04 decides |
| E-15 | A query is still open at the cut-off | Submission blocked; the Task moves to the next cycle |
| E-16 | Bedonor is unavailable on the cut-off date (OPS-05 incident) | Submissions stay open until 23:59 on the day after service returns (Q-7) |
| E-17 | No contributing centre is eligible to lead | The home viloyat's regional station; failing that, `platform_admin` assigns one in GMA-04 |
| E-18 | Foreign donor without a PINFL; surname changed at marriage | Keyed on the document (ACC-03) and eligible (Resolution 202 item 1); previous surnames matched (LOC-02, [03 §8]) |
| E-19 | No Telegram, or only a dormant or foreign-marked number | SMS in GSM-7 Latin; nothing to a dormant or foreign-marked number ([00 §5.1 MS-5]); not auto-attached; "Not reachable"; the desk tells the donor at the next visit |
| E-20 | The donor comes only to collect | Identification without check-in; no attendance (BR-3) |
| E-21 | The donor wants to collect elsewhere and the item is personalised | It stays; "Held at CENTRE"; the donor is told where it waits |
| E-22 | The donor switches from mail to collection after the label was printed | Posting refused ("This award changed — refresh"); label destroyed; the print stays audited |
| E-23 | A parcel comes back after the award became `delivered` through the mail window | "Returned after delivery", Task, hand-over as a note (BR-8, Q-10) |
| E-24 | The courier or post office asks for a phone number | The centre's public phone (ONB-02), never the donor's |
| E-25 | GMA-02 removes mail or ceremony delivery from an item after donors chose it | Choices already made are honoured; new choices follow the new configuration |
| E-26 | A death is reported but not verified (DNR-09 death report "Reported") | BR-5 hold; no invitation, reminder or Task; a rejected report ("seen alive at a centre") lifts it |
| E-27 | Permanent deferral or exclusion after reaching a threshold | Awards and nomination continue on counted records; no RPT-03 screen, print, message or GMA-04 record mentions it; the donation excluded under [02 §7.5 C-4] is silently absent |
| E-28 | Deletion requested while an award or nomination is open | Hand-over and posting continue, attachment and submission stop (BR-5); cancelling the request resumes everything; execution follows BR-30 |
| E-29 | A merge of the donor's accounts is proposed | Submission blocked until USR-02 decides; then BR-30 |
| E-30 | The lead loses its only usable signatory | "No authorised signatory at this centre" and a Task for its `centre_admin`s; the lead moves only by hand-over or reassignment |
| E-31 | A milestone and a Faxriy entry of one donor on the same ceremony | One invitation when attached together; a later Faxriy invitation is a separate message |
| E-32 | An answer after the list closed, or after the start time | Before the start any answer counts (a decline then frees no seat); after it, refused with the current status |
| E-33 | The organiser moves the ceremony date | Accepted answers return to "Invited" and the invitation is re-sent (BR-15) |
| E-34 | The reminder day is a closed day at the centre | Sent at `quiet_hours.end_time` (BR-12) |
| E-35 | An invitation fails on every channel | "Not delivered"; the organiser may phone and record the answer on behalf |
| E-36 | The donor is a dependant (DPR-09, V1) | The proxy receives, answers and collects (BR-4, BR-32) |
| E-37 | A staff member records hand-overs for donors who never came | Method, staff and time on each; hand-overs per staff member in the digest; patterns go to TRS-03 (V1) |
| E-38 | The donor lives far from the lead and has no OneID | A document check at any connected centre sets `desk_checked`; or the lead hands over to a contributing centre nearer the donor |
| E-39 | A Ministry unit nominated the donor on paper this cycle | Title answer "Nominated outside Bedonor": "Not this cycle"; a Task returns next cycle unless the title is recorded |
| E-40 | The donor becomes application-ready between the cut-off and the award day | Next cycle; Task due on its recommended date |
| E-41 | GMA-04 returns a nomination after the cut-off | Worksheet reopens; a resubmission joins the next cycle |
| E-42 | Nominations switched off for the region mid-cycle (CFG-06) | Submission disabled; worksheets kept; nothing moves ([02 R-7]) |
| E-43 | Both counters reach their thresholds | One lead, Task, worksheet and nomination showing both counters |
| E-44 | A donor not on the list turns up at the ceremony | Not marked on it; a `to_collect` award of this centre is handed over at the desk under BR-4 |
| E-45 | A ceremony-only item waits and no ceremony is held before the next award day | Stays `earned` under "Waiting for a ceremony"; covered by the BR-9 Task (Q-5) |
| E-46 | A worksheet open hits a DNR-09 view cap | Refused like any record open; another `centre_admin` may lift the cap (DNR-09 BR-5) |
| E-47 | Nobody has accepted when the list closes | The organiser may cancel with `too_few_acceptances` or hold the ceremony for "No answer" invitees who come |
| E-48 | A BR-5 hold arises after the invitation went | No reminder; the organiser sees the hold label and may phone the donor that the item cannot be presented this time, giving no reason; at the ceremony only "Did not attend" (BR-14) |

**Degraded connection and paper fallback** ([00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Identify and hand over at the desk | "Handed over" only when confirmed, else "Not saved" (DP-1) | Only items on the "To hand over" list printed that day, after a QR read from its signed payload (DP-3) or a document check | Printed list with method, last three document characters and signature columns (DP-5) | Back-entered with paper reference, original time and staff before the site's close-out (DP-6, DP-9); a revocation or hold that arrived meanwhile is flagged; nothing is recalled |
| Posting and returns | Retry; keep the postal receipt | Post with a label printed earlier | Postal receipt | Recorded with the real posting date; the due date still counts from the choice |
| Answers given by phone | Each saves alone; failed rows "Not saved" | Write on the printed ceremony list | Answer column | Entered before the list closes, afterwards only as declines |
| Ceremony marking, at the centre or an external venue | Rows "Not saved" until confirmed | List printed before leaving | "Presented" and "Did not attend" columns; Faxriy hand-overs with document characters | Entered within `milestone_award.ceremony_marking_days`; donor notices and the souvenir period follow the online record (DP-8) |
| Nomination worksheet | Each confirmation saves alone | Not available | Donor account cards (Regulation 2556 Art. 17); the last printed file copy | Confirmations entered later; submission online only (E-16) |
| Staff bot | No RPT-03 action at V1 (DP-4, ONB-06) | — | — | — |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes and timing |
|---|---|---|---|---|---|---|
| Ceremony invitation | `earned → ceremony_listed` (BR-10); Faxriy entry "Order recorded" at least one day ahead (BR-13) | Donor, or a dependant's proxy | `personal` | T | Bot with buttons (BOT-02); SMS fallback with the centre's phone and the S7 link; inbox (NTF-04) | BR-32 window when `system` triggers it; one per donor per ceremony; name, date, time, venue, landmark, map link, items, "a family member may come"; never donation dates, blood group or deferrals |
| Ceremony change | BR-15 | Invitees who have not declined | `personal` | T | As above | Once per change; a date change re-asks |
| Ceremony cancellation | BR-15, BR-31 | Invitees who have not declined | `personal` | T | As above | Where the item waits; replaces GAM-04's `to_collect` notice |
| Ceremony reminder | BR-12 | "Accepted" invitees | `personal` | T | As above | Once |
| Identity check request | "Ask the donor" (BR-21) | Donor | `personal` | T | As above | Once per cycle: bring an identity document to any centre or confirm identity with OneID; no title wording |
| Item ready, posted, back at the desk | Section 5.4 transitions | Donor | `personal` | T | GAM-04 templates | Owned by GAM-04 |
| Consent request, reminder, transfer notice | `→ faxriy_progress.nominated`; export | Donor | `personal` | T | GMA-04 | Personal Data Law ZRU-547 (2019) Art. 31 |
| Tasks | BR-6, BR-8, BR-9, BR-13, BR-14, BR-15, BR-18, BR-19, BR-22, BR-31 | The role named in the rule; `platform_admin` for a missing lead or an overdue query | `personal` | T | Portal Tasks; staff bot "You have a new task" | No donor name outside the portal |
| Weekly recognition digest | Monday at the start of opening hours, when not empty | `centre_coordinator`, `centre_admin` | `personal` | T | Portal; staff bot "You have a new item" | Counts only: items to post or overdue, unmarked entries, open Tasks, hand-overs per staff member |

[00 §5.1 MS-1 to MS-8] apply, with the official-handle footer on every bot message. **Integrations.** Reads the features in the metadata table plus GAM-04, GAM-06, GMA-02, DNR-09, RUL-01 and OPS-05; commits section 5.4 transitions through their owners, passes nomination records to GMA-04, sends through NTF-01 and NTF-03 and writes PRV-03. Called by GAM-04 (awards to handle), GMA-04 (outcomes, leads, "Presented elsewhere"), DNR-01 (banners), DNR-09 (Recognition tab), CTR-03 and CTR-04 (counts); PUB-09 reads nothing from RPT-03.

## 10. Permissions and privacy

| Data or action | `centre_registrar` | `centre_coordinator` | `centre_admin` | `centre_moderator` | `regional_coordinator` | `platform_admin` | `platform_analyst` |
|---|---|---|---|---|---|---|---|
| Milestone lists | Own sites; hand over; "Take it now" | Whole centre; post; attach | Whole centre | Read | Counts (S8) | Read | Aggregates |
| Mailing address | — | S3 and label | — | — | — | — | — |
| Ceremonies | Read; answers on behalf | Create, run, mark | Create, run, mark | Read | Calendar and counts | Read | Aggregates |
| Nominations and worksheets | Desk banners and title answer only | Read | Act; submit with the designation | Read | Counts | Read in GMA-04; leads and returns | Aggregates |
| Queries | Answer as DNR-08 reviewer | — | Raise; answer on own records | — | — | Overdue alerts | — |

`platform_moderator` answers queries on GMA-08 records; `compliance_officer` searches the audit (M58); every grant is re-checked at the action (BR-28).

**Legal basis** ([00 §5.4 LC-8]; operators per the `OD-14` default):
- Award handling, ceremony and answer records are personal data about the donor's own recognition, processed by the platform operator on the donor's ordinary-data consent covering recognition (PRV-01; ZRU-547 Art. 21); centre staff act under their centre's PRA-03 agreement.
- The worksheet and nomination record hold the same class of data as GAM-06's counters and lists, which state no health status (GAM-06 section 10). They serve the nomination function of Resolution 202 item 2 inside Bedonor; the lead's comparison with its donor account cards rests on its record duty (Regulation 2556 Art. 17), the centre operating those cards. Nothing leaves Bedonor before GMA-04 records the donor's consent to nomination and publication and sends the transfer notice (ZRU-547 Art. 31; [02 §12.4] invariant 3).
- Medical secrecy (Health Law 265-I Art. 45): no deferral, result, reaction, exclusion or screening value appears on any RPT-03 screen, print or message; holds and endings use neutral labels.
- The mailing address is ordinary personal data GAM-04 collects for delivery only and deletes afterwards ([02 §12.5] invariant 4); a hand-over keeps only a document's last three characters. Publication is not an RPT-03 purpose (BR-16).

**Retention.** Until PRV-04 (V1) sets schedules: handling and answer records stay with the award, and worksheets, queries and nomination records with `faxriy_progress`, for the life of the account; ceremony details without entries are kept as centre records; the address goes at `delivered` or on a return; printouts and file copies follow the centre's records rules (Regulation 2556 Art. 17); executed deletion follows ACC-06 and [02 §15.2]; a legal hold stops deletion.

**Audit** (PRV-03; transitions per [02 R-2]): hand-overs with method; on-behalf choices and answers; postings, returns, address views and label prints; ceremony creation, changes, cancellations, attachments, moves and markings; worksheet opens (through DNR-09), confirmations, title answers, conflict declarations, queries and answers, lead changes, "Not this cycle", submissions and withdrawal requests; every print.

## 11. Localization and regional notes

- Staff screens in uz-Latn, uz-Cyrl, ru and en, Karakalpak from LOC-04 (V1); donor messages in the donor's language and script ([03 §8]); final strings through LOC-03.
- Names as Familiya Ism Otasining ismi on lists, labels and file copies, the given name in invitations ([00 §5.6 WR-9]); matching across scripts, apostrophe variants and previous surnames (LOC-02, [03 U10]).
- The title renders as "O'zbekiston Respublikasi faxriy donori" with the official characters and "Почётный донор Республики Узбекистан", through the CFG-04 legal glossary.
- Labels follow viloyat, tuman or shahar, mahalla, street, house, flat in the script the donor used ([03 §7]); venues carry a landmark (mo'ljal); regions use the [03 §3] names.
- Dates DD.MM.YYYY and long forms such as "14-iyun" and "14 июня" ([03 U11]); 24-hour times in Asia/Tashkent (R-DATE-01 [01 §1.4]); working days from ONB-05 and the CFG-03 calendar ([03 §10]); the only phone shown is the centre's public number, as +998 71 123 45 67 ([00 §5.6 WR-6]).
- Invitations say a family member may come, since some donors prefer contact through family or female staff ([03 U15]); in Ramadan, S4 shows the CFG-03 window so evening ceremonies avoid iftar time ([03 §13]).

## 12. Analytics and success metrics

Events, without names or medical values: `award_handover_recorded` (method, collection only, days in `to_collect`), `award_take_now`, `award_posted` (working days since the choice, on time), `award_returned` (code, after delivery), `ceremony_invitations_opened` (lead days), `ceremony_answer_recorded` (channel, answer, on behalf), `ceremony_entry_marked` (value), `ceremony_cancelled` (code), `nomination_task_created`, `nomination_query_raised` and `nomination_query_answered` (route, working days, outcome), `nomination_submitted` (days since `application_ready`, before the recommended date, identity basis, CNF-54 reliance), `nomination_outcome_received`, `nomination_not_this_cycle` (code), `nomination_lead_changed` (cause).

| KPI | Target |
|---|---|
| Items released with a check method or a posting record (G1) | 100% |
| `to_collect` awards delivered before `expired`; mail items posted by the due date (G2) | At least 80%; at least 90% |
| Application-ready donors decided by the cut-off; nominations returned for identity or history defects (G3) | 100%; at most 5% |
| Accepted invitees marked "Presented"; median days from `application_ready` to submission | At least 70%; at most 60 (proposed) |
| Guardrails: awards ending `expired`; hand-overs without a check method | At most 10%; 0 |

## 13. Acceptance criteria

1. **AC-1 (BR-1)** Given preferred centres A (`centre.suspended`) and B (eligible), when GAM-04 creates an `earned` award, then it lists at B; when the donor picks collection at C, then it moves to C and stays after a preferred-list edit; given no eligible candidate, then it is on no list.
2. **AC-2 (BR-2, BR-29)** Given a registrar of site S1, then "To hand over" shows S1 awards and awards without a site and never a phone, address, blood group or donation date; a `queued` row offers no hand-over; prints carry the watermark, and the file copy reads "For the centre's file — not for transfer".
3. **AC-3 (BR-3, BR-4, E-4, E-20, E-21)** Given a donor identified by QR who came only to collect, when the registrar hands over with `qr_card`, then `to_collect → delivered` commits with site, time, staff and method and no attendance exists; "Take it now" on an `earned` award commits both transitions as `donor` on behalf, or neither; a relative's document, the registrar's own award and moving a personalised item are refused.
4. **AC-4 (BR-5, E-26, E-28, E-29, E-48)** Given in turn records held under GMA-03 BR-19 that the threshold depends on, `account.suspended`, a DNR-09 death report "Reported", `identity_level.under_review` and `merge_proposed`, then hand-over, posting, attachment, presentation and submission are blocked with a neutral label until the condition ends; `account.locked` blocks nothing; `account.pending_deletion` blocks only attachment and submission; a hold that arises after an invitation suppresses its reminder (E-48).
5. **AC-5 (BR-6, BR-7, E-22, E-24)** Given a mail choice, then the item is due after `milestone_award.posting_due_working_days` opening days without CFG-03 holidays; a future posting date is refused; a valid one commits `→ mailed`; the label carries the centre's public phone, never the donor's; one Task exists at the due date; centrally posted items never appear; a registrar sees no address; address views are audited; a switch to collection after the label print refuses the posting.
6. **AC-6 (BR-8, E-6, E-23)** A recorded return commits `mailed → to_collect` with `returned_undeliverable`; a parcel back after `delivered` keeps the state, shows "Returned after delivery" and creates a Task; a parcel for an item collected at the desk changes nothing.
7. **AC-7 (BR-9, E-45)** A second 2027 `award_day` ceremony at one centre is refused; a new ceremony defaults to `recognition.faxriy.award_day`; opening inside `milestone_award.ceremony_invitation_lead_days` shows "Short notice"; a ceremony still "Planned" then creates one Task; a ceremony-only award with no ceremony stays `earned`.
8. **AC-8 (BR-10, E-19)** Given capacity 50 and 60 eligible awards, two reachable only on a dormant number, when invitations open, then the 50 earliest-earned reachable awards become `ceremony_listed` and the two show "Not reachable"; a decline before the close attaches the next award; Faxriy entries do not count toward the 50.
9. **AC-9 (BR-11, E-32)** "I cannot attend" commits `ceremony_listed → to_collect` with `declined_invitation` and a later "I will attend" is refused; a phone answer is stored as `staff_phone` on behalf; an answer after the start time is refused; a desk decline and hand-over commit together.
10. **AC-10 (BR-12, E-34)** Given a ceremony on Monday 14.06.2027, close days 3, reminder days 1 and a centre closed on Sundays, then the list closes at 23:59 on 11.06.2027 and later declines attach nobody, a Faxriy entry can be invited until 23:59 on 13.06.2027, and accepted invitees get one reminder on Sunday 13.06.2027 at `quiet_hours.end_time`.
11. **AC-11 (BR-13, BR-27, E-8)** On `consolidated`, an "Awaiting order" entry joins the lead's award-day ceremony with no message, title wording, reward or badge image; `awarded` two days before sends one invitation, and on the day gives "Hand over at desk"; "Presented elsewhere" stops messages; `not_in_order` removes the entry silently; without an award-day ceremony the lead's `centre_admin`s get a Task.
12. **AC-12 (BR-14, E-37, E-44)** A centre coordinator's "Presented" commits `ceremony_listed → delivered`; a registrar cannot mark; "Did not attend" commits `→ to_collect` with `did_not_attend`; no "mark all" exists; a Faxriy desk hand-over needs `id_document`; entries unmarked after `milestone_award.ceremony_marking_days` create a Task and keep the ceremony "Held"; the digest counts hand-overs per staff member; an unlisted donor is served only at the desk.
13. **AC-13 (BR-15, E-33, E-47)** A venue change keeps answers and notifies once; a date change turns "Accepted" into "Invited" with a new invitation and, inside the close period, closes the list; a cancellation with a `ceremony_cancellation` code moves or releases (`ceremony_cancelled`) each milestone entry, sends one cancellation notice and no GAM-04 `to_collect` notice, and returns Faxriy entries with a Task.
14. **AC-14 (BR-16)** No public page, channel or export shows a ceremony or nomination list; no invitation asks for publication consent; PUB-09 lists a donor only through its own consent gate.
15. **AC-15 (BR-17, BR-18, E-11, E-17, E-30)** Given counted whole-blood records at A and B reaching `recognition.faxriy.whole_blood_count`, A holding more, then both list the donor and A leads with the Task; a later record giving B more leaves A as lead; A's hand-over with a reason, or A's suspension, makes B lead with A's confirmations, and the lead returns to A only if `platform_admin` reassigns it; a GMA-04 return keeps B as lead; with no eligible contributing centre the home regional station leads, else `platform_admin` gets a GMA-04 Task; a lead without a usable signatory shows "No authorised signatory at this centre"; once `nominated`, only the lead lists the donor.
16. **AC-16 (BR-19, E-40)** Given the cut-off 01.04.2027, consent days 30 and reminder days 14, a donor ready on 10.01.2027 gets a Task due 02.03.2027 with a reminder on 16.02.2027; ready on 15.03.2027, due 01.04.2027; ready on 02.04.2027, cycle 2028; `nomination_declined` blocks Task and submission in the open cycle unless the donor asks to be nominated; `not_in_order` recorded in June 2027 gives a Task in cycle 2028 at once.
17. **AC-17 (BR-20, E-46)** A `centre_admin` of a contributing centre opening the worksheet creates a DNR-09 audit entry with route `related` that counts toward the view caps; counters show apart, the paid counter without the immune line, the `replacement` chip only on own records and the CNF-54 note where it applies; no deferral, result, reaction or excluded record shows; at a view cap the open is refused.
18. **AC-18 (BR-21, E-12, E-18, E-38, E-39, E-43)** Missing any one of: no open query, the own-records confirmation, a needed CNF-54 acknowledgement, the conflict declaration, or identity (`level_1` without `desk_checked`) keeps "Submit nomination" disabled and names the gap; `desk_checked` set at any connected centre passes identity, also for a foreign donor keyed on a document; "Holds the title" ends the worksheet and opens the GAM-06 desk route; "Nominated outside Bedonor" sets "Not this cycle"; a relative cannot submit while another signatory can; "Ask the donor" goes once per cycle; both counters at threshold give one worksheet.
19. **AC-19 (BR-22, E-15)** Given the cut-off 01.04.2027, query days 10 and a receiving centre open Monday to Saturday, a query raised on 25.03.2027 is due 06.04.2027; a GMA-08 record's query goes to `platform_moderator`; "Corrected" with a counter drop ends the worksheet; a query open at the cut-off keeps submission blocked and moves the Task to the next cycle; overdue queries alert `platform_admin` daily.
20. **AC-20 (BR-23)** A `centre_admin` without the designation cannot submit; a signatory's submission commits `application_ready → nominated`, passes the record to GMA-04 and sends no RPT-03 message; after another centre's commit it shows "Nominated by CENTRE on DATE"; if GMA-04 cannot take the record nothing commits ("Not saved"); after the cut-off the dialog names the next cycle.
21. **AC-21 (BR-24, BR-25, E-14, E-41)** `donor_request` stops next-cycle Tasks while `history_check_pending` does not; a GMA-04 return reopens the worksheet with its reason, and after the cut-off a resubmission names the next cycle; a withdrawal request creates a GMA-04 Task without a state change; a threshold rise after submission shows "The rules changed on DATE".
22. **AC-22 (BR-26)** Given whole-blood records one below the threshold and one pending free whole-blood self-report naming the centre, S5 lists the donor under pending verifications with the DNR-08 due date, and nothing is sent.
23. **AC-23 (BR-28, BR-30, E-7)** A `centre_physician` sees no Recognition menu; a regional coordinator sees counts without names; a verified death (V1) stops RPT-03 Tasks and messages, releases milestone entries with `account_cascade` silently and ends Faxriy entries and the worksheet; a merge moves awards and the surviving worksheet, which re-runs its checks; a suspended accepted invitee gets no reminder and only "Did not attend".
24. **AC-24 (BR-31, E-42)** Given a suspension with a 7-day grace and ceremonies 5 and 20 days later, the first keeps its entries and the second is cancelled with `centre_unavailable` when the grace ends unless the centre is reinstated; a closed centre's future ceremonies are cancelled at once, its `to_collect` awards move with a Task and its leads pass on; nominations switched off in CFG-06 disable submission without moving any state.
25. **AC-25 (BR-32, E-31, E-35, E-36)** An automatic attachment at 23:30 sends its invitation at `quiet_hours.end_time`; a dependant's invitation goes to the `family_proxy`; entries attached together share one invitation; a failure on every channel shows "Not delivered"; no staff bot notice names a donor.
26. **AC-26 (E-1, E-2, E-3, E-5)** Simultaneous hand-overs give one success and "Already recorded by NAME at TIME"; a revoked `to_collect` award reads "No longer valid", refuses hand-over and leaves its ceremony; two milestones earned at once leave the higher `earned` and the other `queued`; empty stock changes nothing and counts in "Items needed".
27. **AC-27 (E-9, E-10, E-13, E-16, E-25, E-27, section 8)** A Ramadan award day shows the CFG-03 window; a joint ceremony keeps each centre's entries apart; a correction after submission ends the worksheet silently; with an OPS-05 incident over the cut-off, a submission by 23:59 on the day after service returns joins the cycle; a mail choice made before GMA-02 removed mail is still posted; a deferred donor's worksheet, prints and GMA-04 record show nothing about the deferral; a back-entered paper hand-over carries the paper reference, original time and staff, and a revocation meanwhile is flagged.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-54 | BR-20, BR-21 item 4 | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | Ministry of Health | `recognition.faxriy.mixed_counting`; the CNF-54 note and acknowledgement |
| CNF-55 | Seeded items | Not issued by Bedonor until confirmed; path badges only | Ministry of Health | GMA-02 item types |
| `OD-02` | BR-20 `replacement` chip | They are free donations and count; flagged for review | Ministry / RBTC | The `replacement` flag on every record |
| `OD-03` | BR-20 paid counter | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Statutory for the title (`recognition.faxriy.counts_paid`) |
| `OD-04` | BR-1, BR-18 | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entries |
| `OD-13` | BR-21 item 3 | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Stance recorded in ONB-01 |
| `OD-14` | Section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 |
| OI-14 [02 §17] | Proposed parameters | Section 16.10; tier names as section 12.2 | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Section 6 parameters |
| OI-15 [02 §17] | BR-19, BR-23 | 1 April; section 16.10 | Ministry of Health through GMA-04 | `faxriy_progress.nomination_cutoff`, `faxriy_progress.consent_answer_days` |
| OI-25 [02 §17] | BR-30 | As section 15.2 | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | Q-12 |

Resolved: the authorised signatory's nomination duty (former Q-2) by ACC-07 BR-24, and the desk rights (former Q-3) by ACC-07 P-17, which aligns the [00 §4.6 M37] note with [02 §12.5]; the owner of 00-glossary-and-roles still has to edit the note.

1. **Q-1 Legal nominator.** Resolution 202 item 2 names heads of the Ministry's central, territorial and structural units; whether a station head qualifies, or a territorial health department must countersign, is (unverified; GAM-06 Q-8). Recommended: the lead's authorised signatory submits and GMA-04's export names the Ministry unit. Owner: Ministry of Health with the RBTC.
2. **Q-4 Holds and timers.** Recommended: pause `to_collect → expired` while a BR-5 hold lasts. Owner: owner of 02-lifecycles with GAM-04.
3. **Q-5 Ceremony-only items without a ceremony.** Recommended: a GMA-02 option "collect at the desk after the award day when no ceremony was held". Owner: GMA-02 with GAM-04.
4. **Q-6 Proposals to other owners.** The seven proposed parameters (owner of [02 §16.10], OI-14); CFG-07 families `award_delivery`, `ceremony_cancellation`, `nomination_hold`, `nomination_query`; GAM-04: no `to_collect` notice when a hand-over or cancellation notice covers it, address deletion on return, mail by `platform_admin` when no centre is eligible; GMA-02: a "personalised" flag; DNR-01: the banners, identification without check-in, `desk_checked` set at identification; CTR-05: entries for recognition operations and nominations.
5. **Q-7 Cut-off after an incident; consent after the cut-off.** Recommended: E-16, and a nomination submitted by the cut-off belongs to its cycle whenever the consent arrives. Owner: GMA-04 with the Ministry of Health.
6. **Q-8 Attribute statuses.** Recommended: ceremonies, answers, Faxriy entries, worksheets and queries keep attribute statuses, not machines. Owner: lead product manager with the owner of 02-lifecycles.
7. **Q-9 Where the badge is presented.** Whether the Ministry sends badges to stations or presents them itself is (unverified). Recommended: the lead's award-day ceremony unless GMA-04 records "Presented elsewhere". Owner: Ministry of Health.
8. **Q-10 Parcel returned after `delivered`.** [02 §12.5] allows no way back from `delivered` except `revoked`. Recommended: BR-8's note-only handling until 02-lifecycles adds a correction. Owner: owner of 02-lifecycles with GAM-04.
9. **Q-11 Worksheet route at a non-contributing lead.** DNR-09 BR-3 allows unrelated opens only at the desk, from outreach or after a purpose prompt. Recommended: `task_link` opens by the assigned lead's `centre_admin`s with a new `record_open_purpose` code `honorary_nomination`. Owner: DNR-09 with CFG-07.
10. **Q-12 Gaps in 02-lifecycles.** Recommended: name the release of ceremony entries (`ceremony_listed → to_collect`, `account_cascade`) in the death column of [02 §15.2], and add `centre_admin` to the actors of `earned` in [02 §12.5] so that administrators may attach awards manually. Owner: owner of 02-lifecycles with USR-09 (OI-25).
