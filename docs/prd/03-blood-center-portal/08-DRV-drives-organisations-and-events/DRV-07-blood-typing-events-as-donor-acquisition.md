# DRV-07 — Blood-typing events as donor acquisition

| Field | Value |
|---|---|
| Feature ID | DRV-07 |
| Portal | Blood Center Portal |
| Area | Drives, Organisations and Events (DRV) |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-07, DPR-01, NTF-01 |
| Related | DRV-01, DRV-02, DRV-04, DRV-05, DRV-08, GRW-05, BOT-01, ACC-01, ACC-04, ACC-05, ACC-08, DPR-03, DPR-05, DPR-09, DNR-03, DNR-09, DEF-02, ELG-01, APT-02, APT-07, RSP-06, STK-02, SHD-02, SHD-08, NTF-02, NTF-03, CFG-05, CFG-06, CFG-07, CTR-03, CTR-05, PRV-01, PRV-04, PRA-01, SAF-01, SAF-02, SAF-03, USR-09, REQ-08, ANA-02 |

## 1. Summary

A typing event [00 §2.10 Typing event] is an `event` of type `typing` [02 §11.2] at which a centre, alone or with a host or partner organisation (university, company, market administration, mahalla committee, NGO, Red Crescent branch), offers a free finger-prick express ABO and RhD test on campuses, at markets and in workplaces. Every person typed leaves with a result card (proposed term) carrying a QR and a claim code. A consenting attendee who shows a donor card at the station, or later claims the card from the account holding the phone number given there, gets the group on the donor profile (DPR-01) at the express-typed level [01 §8.4]; new donors then get a short journey towards a first donation. The centre sees the funnel from typed to linked to first donation per venue, so a director [00 P8] puts kits where donors come from. Primary persona: [00 P1]. Similar: DonorUA's "Моя група крові" events (card typing in two minutes, result saved to the donor cabinet; 200,000 typed, 29,481 registered, 10,007 donors in five months) and NHSBT's "What's Your Blood Type" events (research report drives-and-organizations §2.7, §2.14).

## 2. Goals and non-goals

**Goals** (initial targets, reviewed by the lead product manager after the first ten events):

- At least 30% of people typed linked to an account, at the station or by claim, within `typing_event.claim_window_days` (DonorUA registered about 15%).
- At least 5% of people typed making a first donation within `typing_event.conversion_window_days` (DonorUA: about 5%).
- At least 98% of linked valid results agreeing with the later laboratory group (DEF-02) per kit product, so that rule M-03 [01 §10.6] can rely on them.
- Zero group values in SMS, bot or email texts; zero individual results seen by hosts or non-medical staff; zero personal data held in Bedonor for attendees who consented only to the test.

**Non-goals**

- Event object, codes and editor (SHD-07); event pages and pre-registration (GRW-05); host counter and report (DRV-05); host roster (DRV-04); volunteers (DRV-08); drive requests (DRV-01); checklists and recruitment kits (DRV-02, DRV-06).
- Collection: typing creates no attendance [02 §7.1]; collecting at the venue is a `mobile_session` (SCH-05).
- Clinical typing: the result never replaces express typing before the first donation (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 25(a); DNR-03) or laboratory confirmation (DEF-02); no Kell or other antigens; no group reveal or certificate (DPR-05); no group badge (GAM-03).
- Recording without a connection (paper only at V1; SCH-07 is for mobile sessions); under-18 accounts (LCY-05, V2).

## 3. Users and roles

| Who | Role key | Rights in DRV-07 |
|---|---|---|
| Centre coordinator, centre administrator | `centre_coordinator`, `centre_admin` | Create, run, end and reconcile events; card runs and kit lots ([00 §4.6 M33]); aggregates, and per person only "pre-registered" and "typed" (BR-22). `centre_admin` grants partner assignments (BR-3) and co-signs the under-18 switch (BR-6) |
| Event medical lead | `centre_physician` of the owning centre | Result quality; mismatch Tasks (BR-10, BR-16); under-18 switch; may record |
| Recorder | `centre_nurse` (proposed role), `centre_physician`; partner workers under BR-3 | Intake; record, retest, finalise, correct and void ([00 §4.6 M18]); back-entry by owning-centre staff only |
| Laboratory | `centre_lab` | Kit-lot recall (BR-17); per-record results for quality review (proposed reading) |
| Registrar | `centre_registrar` | Intake only (proposed reading of [00 §4.6 M14]); never sees readings |
| Volunteer | `event_volunteer` | Guides the queue and helps people register on their own phones; never handles stubs, phones or records (DRV-08; [00 §4.7 SG-9]) |
| Host | `org_lead` | Aggregates; "typed" per pre-registered person (DRV-04); conversion update |
| Attendee | `guest`, or an account holder (`donor` once the profile is complete) | Is typed, consents, claims or confirms, views the result, follows or stops the journey |
| Platform and region | `platform_admin`, `compliance_officer`, `platform_moderator`, `support_agent`, `regional_coordinator` | Configuration and templates; consent texts (PRA-01); reports about fake events (TRS-01); claim support without results (PRV-02); regional aggregates (CTR-04) |

Personas: [00 P1] attendee, [00 P6] registrar, [00 P7] event medical lead, [00 P8] director choosing venues.

## 4. User stories

1. As a student [00 P1], I want to learn my group in minutes at my university and find it in Bedonor later, so that I am asked when it is needed.
2. As a trader without a smartphone, I want a card with my result; as someone who wants to be on no list, I want the test with nothing kept.
3. As a recorder, I want a one-handed station that keeps several cards open while reactions develop, and a paper log when the network drops.
4. As an event medical lead [00 P7], I want mismatches routed to me and never messaged, so that I speak to the person first.
5. As a director [00 P8] or a host's organisation lead, I want reconciled kits and an anonymous funnel per venue, so that we run events where donors come from.
6. Unhappy paths: an inconclusive test says "check at a centre"; a mistyped number gives a stranger nothing to claim; a defective kit lot withdraws its results without naming a group; a lost card means self-declaring.

## 5. How it works

### 5.1 Entry points

- Centre: Events → "New event" → "Typing event" (SHD-07), or an approved DRV-01 drive request of type typing, which creates the event in `event.draft`.
- Station: the event's "Typing station" in the Blood Center Portal on a phone or tablet (not the staff bot, ONB-06, at V1).
- Attendee: poster QR or event code (SHD-07, BOT-01), event page (GRW-05), card QR, claim SMS, confirmation request (BR-15), journey messages.

### 5.2 Main flow

1. The `centre_coordinator` enters the typing settings and kit lots (section 7.1) and prints cards (BR-24) and typing logs at least one working day ahead.
2. The BR-5 checks pass and `event: draft → published`; pre-registrations become attendance-list entries ([02 §11.2.2] invariant 3).
3. At the first session start `event: published → in_progress` and the station unlocks.
4. Intake: the registrar or a recorder hands over a card and scans it. The attendee shows a donor card (BR-11), gives a phone (BR-12) or neither, declares their age if unlinked (BR-6), and signs Part A and optionally Part B (BR-7).
5. The recorder pricks the finger and starts the test; the card waits in the open list while the reaction develops.
6. The recorder scans the card, enters the reading and kit lot and saves (BR-8). A linked attendee's record shows "New for this person", "Same as record" or "Differs from record" (BR-11); an unclear result or "Differs" invites "Retest".
7. The recorder ticks the card inside its fold, shows it privately and taps "Done" (BR-9). This applies BR-10, BR-13, BR-19 and BR-20, marks the GRW-05 entry attended and updates the DRV-05 counter.
8. After the last session `event: in_progress → finished`; staff back-enter paper lines and reconcile (BR-18).
9. Claims, confirmations and journeys run. `event: finished → reported` once the attribution window has passed and reconciliation is confirmed, and DRV-05 reports the BR-21 figures. Host leads get the conversion update when the conversion window ends, and `event: reported → archived` after `event.archive_after_days` [02 §16.9].

### 5.3 Alternative flows

- **A1 On-the-spot registration:** a newcomer registers on their own phone from the poster QR (ACC-01, BOT-01; acquisition source `event_code`) and shows the new donor card, or else uses A2.
- **A2 Phone path:** Part B and a +998 mobile, followed by a claim (BR-13, BR-14a).
- **A3 Card only:** a later claim offers the group only as self-declared (BR-14b).
- **A4 Test only:** no Part B; anonymous record, unclaimable card.
- **A5 Laboratory-confirmed attendee:** "typing not needed"; "Type anyway" applies BR-10(d).
- **A6 NGO-led event:** the NGO is host or partner, and its workers record under BR-3.
- **A7 OneID:** at `identity_level.level_2`, Part B by OneID electronic signature in the mini app (ACC-04, `OD-09`).
- **A8 Proxy:** a `family_proxy` claims onto a dependant's profile (DPR-09); the phone match uses the proxy's verified phone and the dependant signed Part B (proposed to DPR-09).
- **A9 and A10:** under-18 attendees (BR-6); degraded connection (section 8, BR-15).

### 5.4 States and transitions

The `event` machine of [02 §11.2] applies unchanged; readings marked (proposed) are for SHD-07 to confirm. The typing record (proposed term, section 7.2) has no machine: it carries an outcome, a finalised flag and a link status, and corrections add history ([02 R-2]).

| State | Meaning for a typing event | Allowed transitions | Who or what triggers | Side effects in DRV-07 |
|---|---|---|---|---|
| `event.draft` | Set-up | → `published` when BR-5 passes; → `cancelled` | `centre_coordinator`, `centre_admin` | Code and poster QR (SHD-07); cards may be printed |
| `event.published` | Recruiting; station read-only | → `in_progress` at the first session start; → `draft` while nothing carries the code; → `cancelled` | `system`, `centre_coordinator`, `centre_admin` | Pre-registrations; date and venue changes notify them (SCH-04) |
| `event.in_progress` | Live saves accepted | → `finished` at the last session end, or early (`ended_early`); → `cancelled` only before the first record (proposed reading of "before any check-in") | `system`, `centre_coordinator`, `centre_admin` | Records, notices, SMS, counter; a later session is cancelled through SCH-04 |
| `event.finished` | Back-entry, reconciliation, claims | → `reported` once `event.attribution_window_days` has passed after the last session and reconciliation is confirmed (proposed reading of the close-out condition) | `system` | Live saves refused; claims and journeys continue |
| `event.reported` | Report issued (DRV-05) | → `archived` after `event.archive_after_days` | `system` | Funnel keeps updating; corrections and recalls add a correction line [02 §11.2.1] |
| `event.cancelled` | Stopped before any record | → previous state within `event.reopen_window_hours`, if cancelled in error and the dates are still ahead | `centre_coordinator`, `centre_admin`, `platform_moderator`, `platform_admin` | Pre-registrants told (GRW-05); card runs voided |
| `event.archived` | Retention end | None | `system` | Anonymous records deleted; aggregates kept (BR-26) |

### 5.5 Screens and key UI elements

- **Event set-up:**
  - typing settings in the SHD-07 editor, where "Publish" lists unmet BR-5 checks;
  - card runs, sized at the goal plus `typing_event.card_run_margin_percent`, with printing and voiding of ranges;
  - kit lots, with "Mark defective" (BR-17).
- **Typing station** (one-handed):
  - "Scan card" and the list of open cards;
  - intake: donor card with the BR-11 check, phone with read-back, age, Parts A and B, card language;
  - reading buttons "O", "A", "B", "AB", "Not readable", "Rh+", "Rh−", "Doubtful" and "Invalid test", with the preselected kit lot;
  - "Save", "Retest", "Done" and a guide to the boxes to tick;
  - the banners "Not saved — use the paper log" (DP-1) and "Claim SMS not sent: SMS budget reached";
  - the recorder's last ten records with "Correct" and "Void".

  Before `event.in_progress` it reads "Typing opens at HH:MM"; with nothing open, "No cards open".
- **Back-entry, reconciliation and results:** results show a suppressed funnel and group mix to centre roles, and the per-record list and agreement to medical roles only.
- **Attendee screens:** the claim ("I was typed at this event"), the confirmation ("Was this you?"), and the result in DPR-01's medical details behind ACC-05 health protection, sourced "Typing event, CENTRE, DATE". Web and the mini app complete claims, the bot hands off to the mini app and SMS only notifies. People without a smartphone keep the paper card, which any centre desk reads.
- **Errors:** "This is no longer possible" with the current status ([02 R-4]).

## 6. Business rules

**Set-up and roles**

- **BR-1 Ownership and availability.** Only the owning centre's `centre_coordinator` or `centre_admin` creates a typing event, directly or from an approved DRV-01 drive request, and only where CTR-05 lets the facility type recruit donors (not private plasma centres, `OD-04` default) and CFG-06 enables DRV-07 in the region ([00 §4.7 SG-7]). Typing outside such an event reaches a profile only as a self-declared group (DPR-01).
- **BR-2 Recording rights.** Only `centre_nurse` and `centre_physician` holders of the owning centre on the typing team, or partner workers under BR-3, record, retest, finalise, correct or void results ([00 §4.6 M18]), with scope checked at every save ([00 §4.7 SG-6]). `centre_registrar` and team members do intake (proposed reading of [00 §4.6 M14]). Nobody types, links, confirms or claims their own result or approves a correction of their own record ([00 §4.7 SG-2]).
- **BR-3 Partner recorders.** NGOs and Red Crescent branches may recruit donors (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 16). Their health workers record only while the CFG-06 flag "Partner recorders at typing events" is on, which stays off until the Ministry of Health with RBTC confirm that staff outside the blood service may type (unverified). They record under an event-scoped `centre_nurse` assignment from the owning centre's `centre_admin`, running from the first session start to the last session end (proposed scope for ACC-08), and need identity level 1, the undertaking and a second factor ([00 §4.7 SG-4, SG-5]). They never back-enter, approve corrections, reconcile or recall.
- **BR-4 Medical lead.** Each typing event names a `centre_physician` of the owning centre as event medical lead. The lead is accountable for result quality, receives the Tasks of BR-10 and BR-16 and need not be on site. The typing team has at least one recorder.
- **BR-5 Publication.** Besides SHD-07's required fields, `event: draft → published` needs:
  - the setting type, the medical lead and a recorder;
  - a kit lot unexpired on the last session date;
  - a venue landmark and map pin (SHD-02, [03 §7]);
  - a card run at least as large as the goal;
  - the current PRA-01 typing consent text in every material language;
  - approval of any incentive (BR-25).

  Kits below the goal only warn. Session hours form the walk-in band, with no slots (proposed reading of [02 §11.2.1]).
- **BR-6 Age.** Accounts belong to adults (ACC-01; Law 402-II Art. 9); unlinked attendees declare "18 or over" or "under 18". Under-18 typing is off unless the medical lead and the `centre_admin` together switch it on for the event. While it is off, "under 18" blocks the test. While it is on, a parent or legal representative signs Part A (Personal Data Law ZRU-547 (2019) Art. 21), the record is anonymous and Part B is not offered. Any further rule on medical tests of minors is (unverified); the owner is Legal with the Ministry of Health.

**Consent, readings and the profile**

- **BR-7 Two-part consent.** The card's tear-off stub carries the serial, the PRA-01 text version and signature lines without names.
  - **Part A**, consent to the finger-prick test, is required for every test.
  - **Part B** is optional. It lets the owning centre keep the result with the account or phone, write it to the profile as health data [00 §2.12 Health data] (ZRU-547 Arts. 21, 25), use it for matching and invitations, and send the claim SMS.

  Part B is the written health-data consent that DPR-01 BR-17 requires, limited to this result (proposed reading of the `OD-09` default). It never replaces the first-visit consents (DNR-02), and PRV-01 records it with purpose "typing result" (proposed). Without Part B the record is anonymous and the card unclaimable.
- **BR-8 Readings and outcome.** A test records its kit lot and either an ABO reading ("O", "A", "B", "AB", "Not readable") with an RhD reading ("Rh+", "Rh−", "Doubtful"), or "Invalid test" (control failed, too little blood, not completed). A test is valid when ABO and RhD are both read. A card takes at most `typing_event.max_tests_per_card` tests, each on a new kit from a lot unexpired on the test date. The record outcome is:
  - **valid** when a test is valid and no clear reading on the card contradicts it ("Doubtful" contradicts "Rh−");
  - **inconclusive** when readings contradict, or when something was read but no test is valid;
  - **invalid test** when every test is invalid.

  A doubtful D thus never yields RhD-negative, and a valid "Rh+" resolves it as positive, consistent with result R-13 [01 §8.2] (proposed field reading for RBTC under CNF-45). No Kell or other antigen is recorded.
- **BR-9 Finalisation.** A record becomes final on "Done" or at the end of its session. Tests are added only before then, and any number of cards may be open. The profile effect, notices, claim SMS, journey start, GRW-05 attended mark and counter run only at finalisation ([00 §5.3] DP-1, DP-8).
- **BR-10 Profile effect.** At finalisation of a valid record linked under Part B (by station scan, confirmed back-entry or phone-matched claim), DPR-01's writer rules apply:
  - (a) no group, or a self-declared group → express-typed with source "Typing event, CENTRE, DATE"; a differing self-declared value is archived (DPR-01 BR-18);
  - (b) express-typed with the same value → only the source date changes;
  - (c) express-typed with a different value, or a conflict already open → the DPR-01 conflict (DPR-01 BR-19): nothing is overwritten, readers use the self-declared level, DNR-09 shows "Retyping needed" and the medical lead gets the Task;
  - (d) lab-confirmed or phenotype → unchanged; a different value only tasks the medical lead, as R-12 and R-GRP-01 [01 §8.2, §8.4] are laboratory findings (proposed reading of DPR-01 BR-19, CNF-45).

  In (c) and a differing (d), no automated message reaches the attendee ([00 §5.1] human contact only; DPR-01 BR-20). No group badge (rule M-07 [01 §10.6]), reveal or certificate (DPR-05) follows, and matching ranks lab-confirmed groups above this one (rule M-03). Without a complete donor profile, the result waits on the record (DPR-01 BR-5).
- **BR-11 Identification and blind reading.** A live record links only by scanning the attendee's donor card QR (DPR-03), never by searching name, phone or document ([00 §4.7 SG-8]).
  - **Identity check.** The station shows the account's given name and birth year and links only if the attendee states both. Cards of `account.deleted`, `account.deceased` or unknown accounts get "This card cannot be used here"; an `account.merged` card links the survivor.
  - **One valid link per event.** An account holds at most one valid linked record per event. A repeat scan shows "Already typed at this event at HH:MM" with the outcome, never the value.
  - **Blind reading.** Before saving, the station shows only the level of any group on file. For a laboratory level it shows "Group confirmed by laboratory: typing not needed" and types only after "Type anyway". After saving it shows "New for this person", "Same as record" or "Differs from record".
  - **Final "Differs".** The recorder says "Your result today is different from your record. Express tests can differ; your centre will check your group before you donate." and records whether it was said, for the medical lead's Task.
- **BR-12 Phone.** With phone capture on, intake may record one mobile number for an unlinked attendee who declared "18 or over" and signed Part B.
  - **Validation.** As in ACC-01: the +998 mobile list, landlines refused, one confirmation for an unknown operator code. Foreign numbers are also refused here. The number is read back aloud. A number already on another card of the event warns but is allowed.
  - **Use.** Stored in E.164 and masked ("+998 90 *** ** 67") after entry. Used only for the claim SMS and the claim comparison: never searched, matched, listed, exported or used for outreach.
  - **Erasure.** Erased at the claim or at the end of the claim window.

  Unlinked records hold no name, document, PINFL or birth date.
- **BR-13 Claim SMS.**
  - **Timing.** An unlinked record with a phone gets one SMS at finalisation or back-entry; a record back-entered inside CFG-05 quiet hours gets it at `typing_event.reminder_send_time` the next day. One reminder goes at `typing_event.reminder_send_time`, `typing_event.claim_reminder_days` before the window ends, unless the card was claimed, voided or back-entered later.
  - **Content.** The text names the venue and date (never the event title), links to the card's claim page and asks for the code printed on the card. It carries no claim code, result or health term ([00 §5.1] MS-4; N-08 [01 §8.3]). It goes in the card language's GSM-7 Latin variant, from the centre's registered sender or the platform default (CFG-05; [03 U6]).
  - **Unverified number.** It is the only message to an unverified number: a proposed addition to the MS-5 exception for guest claim links.
  - **SMS cap.** Its template stops at the centre's monthly SMS cap (CFG-05). Nothing is then sent and the station shows a banner, but the card stays claimable.
- **BR-14 Claim.** A signed-in account holder opens the card QR or SMS link, enters or confirms the printed code and confirms "I was typed at EVENT on DATE". Each card can be claimed once, until 23:59 Asia/Tashkent of the typing date plus `typing_event.claim_window_days`. A missing donor profile is completed inline; in a region not yet open, the claim waits (DPR-01 BR-3, BR-5).
  - **(a)** If the recorded phone equals the account's verified phone, the record is linked and BR-10 applies.
  - **(b)** Otherwise it is linked for the funnel only; if the profile has no centre group, the claimant may adopt the card's group as self-declared (DPR-01 BR-16).

  Inconclusive and invalid records link for the funnel only. A claim is refused, with a plain reason and no change, when:
  - the window has ended;
  - the card is already claimed, unclaimable (no Part B, under-18), voided or from a cancelled event;
  - the account is already linked to a card of the event, or the claimant is the card's recorder;
  - the account is `account.suspended`, `account.banned` or `account.pending_deletion`;
  - the serial is unknown or the code is wrong.

  An issued serial without a record shows "Your result is not active yet" until reconciliation, then "No result for this card" with a report link (SAF-02). Failures are limited to `typing_event.claim_failed_attempts_per_day_max` per account and per card per day (SAF-03).
- **BR-15 Back-entered donor numbers.** A paper line with a donor number copied from the donor card enters as "awaiting confirmation". The account is asked "Please confirm your visit to VENUE on DATE", and BR-10 runs only after "Yes, that was me" within the claim window. "No", no answer or an unknown number leaves the record unlinked and without a phone. Staff never search for the person.

**Corrections, recalls and reconciliation**

- **BR-16 Corrections and voids.**
  - **Who.** Before reconciliation any recorder of the event may correct readings, kit lot or phone, or unlink or void a record, with a reason from the proposed CFG-07 family `typing_record_change` (section 7.3). Afterwards a second recorder of the owning centre who is not the author must approve ([00 §4.7 SG-3], by analogy with [02 §7.1.2] invariant 4).
  - **Wrong link or phone.** A wrong link is only removed (`wrong_person`), and the right person claims with the card. A corrected phone gets the SMS once.
  - **Effects.** Corrections re-run BR-8 to BR-10. A void restores the previous profile value and level for every reader (DPR-01 BR-22).
  - **Withdrawal notice.** When a void changes what the attendee sees, it sends the withdrawal notice and updates their screens at once (proposed reading of DPR-01 BR-22 for field results).
  - **Value correction.** A corrected value the attendee was told reaches readers at once. The attendee's screens keep the old value until a `centre_physician` records that the attendee was told (DPR-01 BR-20), and the medical lead gets a Task.
- **BR-17 Kit-lot recall.** A `centre_physician` or `centre_lab` of the owning centre marks a lot defective with a note, and a second holder of those roles confirms. On confirmation:
  - every test on the lot is voided (`kit_lot_defective`);
  - records are recomputed from their other tests and re-finalised;
  - records left without a valid test unlink under BR-16, and their cards are refused at claim;
  - the lot can no longer be selected.

  A recall works in any event state while linked records of the lot exist, and adds a correction line after `event.reported`.
- **BR-18 Reconciliation.** From the first working day after the last session ([02 R-5]), a daily Task asks the `centre_coordinator` to:
  - enter the kits used per lot;
  - confirm that every typing-log line is back-entered (DP-6);
  - void the unused serials;
  - explain differences between kits used and tests recorded.

  After `typing_event.reconciliation_escalation_working_days` working days the `centre_admin` gets the Task too, and CTR-03 lists the event. A `centre_coordinator` or `centre_admin` confirms; until then the event stays `event.finished`.

**Messages and journey**

- **BR-19 Attendee notices.** The attendee may receive:
  - the result notice [health, T], after finalisation, a confirmed back-entry or a phone-matched claim of a valid record under BR-10 (a), (b) or an agreeing (d);
  - the withdrawal notice [health, T], under BR-16;
  - the confirmation request [personal, T] of BR-15.

  Nothing is sent under BR-10 (c) or a differing (d), for inconclusive or invalid records, or for value corrections. No group value appears outside the authenticated health view (N-08 [01 §8.3]). [02 §10.1.2] invariant 6 and [02 §15.2] suppress messages to restricted or ended accounts.
- **BR-20 Follow-up journey.** Unless the event switches it off, a linked attendee who is `donor_status.prospective` [02 §8.1] at linking gets three steps on the days of `typing_event.followup_days`:
  1. the self-check (ELG-01);
  2. a plan based on their location (RSP-06): the nearest walk-in intent (APT-07), booking (APT-02) or public collection event (GRW-05), naming the groups the centre needs (STK-02). The step is never chosen or worded by the attendee's own group;
  3. a reminder of step 2.

  Steps are [personal, B] in the promotional class (NTF-02, SHD-08); they wait out quiet hours and offer one-tap opt-out. A step is skipped while an intent, booking or pledge is open, while the headline is not `prospective`, or while a REQ-08 journey runs, and is dropped if SHD-08 holds it past the next step's day. The journey ends at the first `attendance.checked_in` [02 §7.1], at opt-out, at an account cascade [02 §15.2] or when `typing_event.conversion_window_days` ends. A person has at most one DRV-07 journey at a time.

**Reporting, disclosure and materials**

- **BR-21 Funnel.** Per event, by setting type and venue, the funnel counts:
  - tests; valid, inconclusive and invalid records; people typed (one per card);
  - station links, confirmed back-entries, and claims with and without a phone match;
  - new accounts whose ACC-01 acquisition source is the event code (aggregate only);
  - within `typing_event.conversion_window_days`: intents, bookings and first donations (the first `donation.verified` [02 §7.2] of a linked account that had none).

  A conversion counts for the latest typing event that linked the person before it. Laboratory agreement is the share of linked valid records whose later lab-confirmed group (DEF-02) matches, per kit product. Group mix counts valid records.
- **BR-22 Disclosure.** Per-record readings, outcomes, kit lots and laboratory agreement are visible only to the linked attendee and to `centre_nurse`, `centre_physician` and `centre_lab` of the owning centre ([00 §4.6 M18]). Partner workers see only their own station records, and only while their assignment runs. `centre_coordinator`, `centre_admin`, `centre_registrar`, the host's `org_lead`s (under DRV-04) and `regional_coordinator` see per person only "pre-registered" and "typed", and otherwise aggregates under GMA-03 cell-size suppression ([02 §11.2.2] invariant 4). Other centres see only the profile group, level and source (DNR-09). The reading is shown only to the attendee, out of others' sight (Health Law 265-I Art. 45). Analytics events carry no group, phone or code.
- **BR-23 No collection, attribution or reliability.** Typing events create no appointment or reliability event ([02 §11.2.2] invariant 3) and no capacity (BR-5). Appointments, intents and pledges never carry a typing event's code, and staff cannot attribute donations to one (proposed for SHD-07 under invariant 1).
- **BR-24 Cards and logs.** Cards are printed in the material languages: by default uz-Latn and ru, plus kaa at venues in Qoraqalpog'iston Respublikasi (LOC-04). Each card carries:
  - the serial: event short code, a hyphen and five digits, the last a modulo-10 check digit;
  - the claim code: six characters of the BOT-01 code alphabet without 0, O, 1, I or L, unique in the event and never on staff screens;
  - a QR holding only those two, as a BOT-01 start link;
  - the official bot handle;
  - inside the fold, tick boxes in LOC-01 notation: O(I) or 0(I), A(II), B(III), AB(IV); Rh+, Rh−; "Not determined: check at a centre";
  - the line "Express test. Not a medical document.";
  - the SAF-01 line "The test is free. Nobody may ask you for money, PINFL or documents.";
  - the stub (BR-7).

  No personal data is printed. The typing log is a watermarked Bedonor printout (DP-5).
- **BR-25 Free test and incentives.** The test is free, and staff never ask for money, PINFL or documents (SAF-01). Gifts need centre approval before publication and go to every attendee ([02 §11.2.2] invariant 5). They never depend on registering, a phone, Part B, claiming or the result.
- **BR-26 Retention and account events.**
  - **Phones** are erased as BR-12 sets out.
  - **Anonymous records** stay until `event.archived`; then only aggregates remain.
  - **Linked records**, stubs and log pages stay with the owning centre while a profile cites them, and at most `typing_event.record_retention_years` after the typing date (proposed to PRV-04; owner Legal with RBTC).
  - **Withdrawal or deletion.** Withdrawing Part B or the general health-data consent (PRV-01), or an executed deletion (ACC-06), unlinks and anonymises the person's records and removes what they set from the profile. Values that another centre result supports are kept (DPR-01 BR-33).
  - **Death** (USR-09) freezes the records until `account.archived` [02 §10.1].
  - **A merge** moves the links to the survivor (USR-02).

| Parameter or setting | Default | Who can change | Status |
|---|---|---|---|
| `typing_event.claim_window_days` | 30 days after the typing date | `platform_admin` by configuration release (no editor in the inventory) | Proposed DRV-07 configuration |
| `typing_event.claim_reminder_days` | 7 days before the window ends | As above | Proposed |
| `typing_event.reminder_send_time` | 10:00 Asia/Tashkent | As above | Proposed |
| `typing_event.followup_days` | 2, 14 and 45 days after linking | As above | Proposed |
| `typing_event.conversion_window_days` | 180 days after the typing date | As above | Proposed |
| `typing_event.max_tests_per_card` | 2 | As above, after RBTC sign-off | Proposed |
| `typing_event.card_run_margin_percent` | 20 | As above | Proposed |
| `typing_event.reconciliation_escalation_working_days` | 2 | As above | Proposed |
| `typing_event.claim_failed_attempts_per_day_max` | 5 | As above | Proposed to SAF-03 |
| `typing_event.record_retention_years` | 5 | `compliance_officer` through PRV-04 | Proposed to PRV-04 |
| Event switches: journey, phone capture, under-18 typing | On, on, off | `centre_coordinator`, `centre_admin`; under-18 only the medical lead with the `centre_admin` | Per event |
| Material languages | uz-Latn and ru; kaa added in Qoraqalpog'iston Respublikasi | `centre_coordinator` | Per event |
| CFG-06 flag "Partner recorders at typing events" | Off | `platform_admin` after the Ministry of Health with RBTC confirm | Proposed to CFG-06 |

`typing_event.*` values are feature configuration, not rule-profile or lifecycle values ([00 §5.5] RF-2); their names are proposed for the [00 §7] index. `event.attribution_window_days`, `event.reopen_window_hours` and `event.archive_after_days` stay in [02 §16.9].

## 7. Data

### 7.1 Typing settings, kit lots and card runs

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Setting type | Enum | Yes | `campus`, `market`, `workplace`, `mahalla`, `other` | Not personal; funnel dimension |
| Event medical lead; typing team | Staff references | Yes; one or more recorders | BR-2 to BR-4 | Staff data; centre roles |
| Material languages; switches | Locales; booleans with actor and time | Yes | uz-Latn, uz-Cyrl, ru, en, kaa; BR-6 | Audited |
| Kit lot: product, lot number, expiry | Text up to 80; text up to 40; date DD.MM.YYYY | Yes | Lot unique per product in the event; expiry checked per test | Not personal; agreement per product |
| Kit lot: issued, used; defective | Integers; flag with actor, confirmer, time, note | Issued yes; used at reconciliation | BR-17, BR-18 | Coordinator, medical roles |
| Card run: serial range, size, languages, consent version, voided ranges | Generated; integer; locales; PRA-01 reference; ranges with actor and reason | Yes, except voids | BR-24; size at least the goal | Not personal |

Goal, sessions, venue, host, partner organisation, visibility and incentive are SHD-07's fields.

### 7.2 Typing record (guruh aniqlash yozuvi / запись типирования, proposed term)

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Serial; claim code | Text; text of 6 | Yes; generated | From an active run, one record per serial; BR-24 | Claim code never on staff screens or exports |
| Tested at | Date-time, Asia/Tashkent | Yes | Live: server time in a session; back-entry: paper time on a session date, not in the future | DP-9 |
| Tests (up to `typing_event.max_tests_per_card`) | Per test: ABO `o`, `a`, `b`, `ab`, `not_readable`; RhD `positive`, `negative`, `doubtful`; or `invalid_test`; kit lot; recorder; time | First test | BR-8 | Health data when linked or with a phone; medical roles (BR-22) |
| Outcome; finalised | `valid` (with ABO and RhD), `inconclusive`, `invalid_test`; flag and time | System | BR-8, BR-9 | Medical roles; the linked attendee |
| Intake by; recorded by; entry mode | Staff; staff; `live` or `from_paper` with paper reference and original time | Yes | DP-6, DP-9 | Staff data |
| Part A; Part B | `attendee` or `parent_or_representative`; `none`, `paper` or `oneid_esignature`, with text version | Yes | BR-6, BR-7; Part B required for a phone or link | Consent evidence; Part B mirrored in PRV-01 |
| Age declaration | `18_or_over`, `under_18` | If unlinked | BR-6 | — |
| Phone | E.164 | No | BR-12 | Personal; recorder at entry, masked after; erased per BR-12 |
| Link | Account; method `station_scan`, `back_entry_confirmed`, `claim_phone_match`, `claim_no_phone_match`; status `awaiting_confirmation`, `linked`, `unlinked`; time | No | BR-11, BR-14, BR-15 | Personal; medical roles; never hosts |
| Profile effect | `set`, `refreshed`, `conflict_opened`, `laboratory_group_kept`, `self_declared_adopted`, `waiting_for_profile`, `none` | If linked | BR-10, BR-14 | Medical roles |
| Station line said | Boolean | On a final "Differs" | BR-11 | Medical lead's Task |
| History | Before and after values, reason code, actor, approver, time | System | BR-16, BR-17 | Audit |

### 7.3 Reference data

- SHD-07 event types, short codes and editor; SHD-02 venues; LOC-01 group notation; ACC-01 mobile and landline code lists; the CFG-03 holiday calendar; the GMA-03 minimum cell size.
- The PRA-01 typing consent text (Parts A and B) in every locale, seeded for V1.
- A proposed CFG-07 family `typing_record_change` (owner DRV-07), bound to voids and to corrections after reconciliation. It is selectable by `centre_nurse` and `centre_physician`, plus `centre_lab` for recalls, and "Sees" is owner. It arrives as a V1 change set with these codes: err `entered_in_error` (the reserved key), `wrong_person`, `misread_result`, `wrong_details`; ops `kit_lot_defective` (s); oth `other` (i, n).
- NTF-03 templates edited in CFG-05: result notice, withdrawal notice, confirmation request, claim SMS and reminder (marked "stops at the SMS cap"), journey steps, conversion update.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two stations save one serial | First commit wins [02 R-4]; the second sees "Card already used at HH:MM" |
| E-2 | Serial mistyped | The check digit refuses it (BR-24) |
| E-3 | Same donor card twice at one event | Repeat-scan message (BR-11); no new test after a valid one |
| E-4 | Someone else's donor card shown | The BR-11 identity check fails; no link |
| E-5 | One family phone for two attendees | Warning, both saved; the second person claims without a phone match (BR-14b) |
| E-6 | Wrong number despite read-back | The stranger cannot claim without the card's code; a corrected number gets the SMS once |
| E-7 | Two accounts for one person | SAF-03 flags them; a USR-02 merge moves links and DPR-01 recomputes |
| E-8 | Team ready before the published start | Station read-only; the coordinator moves the start (SCH-04) or the team uses the paper log |
| E-9 | Tests after the last session end | Paper log and back-entry |
| E-10 | Kit lot expires mid-event | Refused after expiry; another lot is needed (BR-8) |
| E-11 | Cards run out | No card means no stub and no test; print a supplementary run or stop |
| E-12 | Claim at the window's end | Server time, Asia/Tashkent; refused after 23:59 |
| E-13 | Back-entry after the reminder day | First SMS only; window unchanged |
| E-14 | Station clock wrong | Server time for live saves; paper time only for back-entry (DP-9) |
| E-15 | No complete profile, or region not open | The result waits (BR-10, BR-14) |
| E-16 | Lab-confirmed attendee | "Typing not needed" (BR-11); BR-10(d) |
| E-17 | Typed at an earlier typing event | BR-10(b) or (c); the latest event gets conversions (BR-21) |
| E-18 | Conflict already open | BR-10(c) |
| E-19 | Card lost | No claim; the person self-declares (DPR-01) |
| E-20 | Typing log lost | Noted at reconciliation; its serials show "No result for this card" |
| E-21 | Fake stalls, cards or bots asking for money, PINFL or documents | Unknown serials refused with a report link (SAF-02, TRS-03); SAF-01 line on cards and posters; the BOT-01 code preview shows only published events |
| E-22 | Claim-code guessing | BR-14 limit; patterns go to SAF-03 |
| E-23 | Someone collects cards to claim | One card per account per event; no phone match, so no express level |
| E-24 | Staff member typed at their own event | Another recorder types and links them (BR-2) |
| E-25 | Employer asks for groups or refusals | Refused (BR-22) |
| E-26 | Gift only for registering | Approval refused (BR-25) |
| E-27 | Save times out | "Not saved — use the paper log"; nothing sent (DP-1) |
| E-28 | Platform down for the whole event | Paper throughout; back-entry; SMS at back-entry |
| E-29 | SMS cap reached | No SMS, banner shown; the card stays claimable; the reminder goes if budget returns |
| E-30 | SMS gateway failure | NTF-01 retries; delivery log (OPS-02) |
| E-31 | No smartphone or Telegram | The card is the record; claim on the web; desk at the first visit |
| E-32 | Station phone lost | Nothing kept on the device; the `centre_admin` ends its sessions (ACC-05); PRA-05 incident |
| E-33 | Venue in Qoraqalpog'iston Respublikasi | kaa cards (BR-24) |
| E-34 | Reader of Cyrillic only or Russian only | Card language chosen at intake; SMS in that language's GSM-7 Latin variant |
| E-35 | Venue without a street address | Landmark and pin required (BR-5) |
| E-36 | Female recorder requested; Ramadan | Mixed teams and evening sessions (DRV-02); no ruling on fasting [03 §13] |
| E-37 | Foreign phone number | No phone path; Telegram registration (ACC-01) and the donor card |
| E-38 | Attendee under 18 | BR-6 |
| E-39 | Adult later shown to be under 18 (ACC-01) | Links and value removed; records anonymised |
| E-40 | Active deferral | Typing allowed; the station never shows deferrals; journey skipped silently |
| E-41 | Attendee faints at the prick | First aid; "Invalid test" if unfinished; no attendance or DNR-05 record |
| E-42 | Partner assignment ends mid-session | Saves refused ([00 §4.7 SG-6]); paper log |
| E-43 | Centre suspended mid-event | Assignments suspended [02 §15.4], so no new records. The event ends at its last session end (`system`), or earlier through the centre's close-out access (`ended_early`); before any record, `platform_admin` may cancel it (`centre_unavailable`). Claims and journeys continue |
| E-44 | Rain or crowd stops typing | `ended_early`; records kept |
| E-45 | Event cancelled after printing | Runs voided; cards show "This event was cancelled" |
| E-46 | Recall after claims | BR-17; journeys continue |
| E-47 | Later laboratory typing differs | DEF-02 result R-12; counted as a disagreement (BR-21) |
| E-48 | Suspended or banned account at the station | Result written; messages suppressed ([02 §10.1.2] invariant 6); claims refused |
| E-49 | Deletion, withdrawal, death or merge | BR-26 |

**Degraded connection and paper fallback** ([00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Set-up and printing | Slow | Impossible on the day, so cards and logs are printed a working day ahead (DRV-02) | Pre-printed cards, stubs and logs | None |
| Identify the attendee | Donor card read from its signed payload (DPR-03); identity check and link wait for the connection | No link, phone validation or claim | Log line: serial plus the donor number shown on the donor card, or the phone with Part B | Donor numbers need the holder's confirmation (BR-15); phones validated at back-entry, invalid ones dropped |
| Consent | Unaffected | Unaffected | Signed stub kept with the log | Parts A and B entered from the stub |
| Record the reading | Shown saved only when confirmed, else "Not saved — use the paper log" (DP-1) | Not recorded (DP-3) | Log line: serial, time, ABO and RhD per test, kit lot, Part B, age, recorder's initials (DP-5); card ticked as usual | Back-entered with paper reference, original time and recorder before reconciliation (DP-6, DP-9); a serial already recorded online is refused (DP-7) |
| Notices, SMS, journey, counter | Only after a confirmed save (DP-8) | None; counter shows "delayed" | The card is the attendee's record | Sent at back-entry (BR-13, BR-15) |
| Corrections, voids, recall, reconciliation | Saved only when confirmed | Not possible | Note on the log line; kit counts on the log's last page | Entered online; Tasks repeat (BR-16, BR-18) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing, throttling and notes |
|---|---|---|---|---|---|---|
| Result saved | BR-19 | Linked attendee | `health` | T | Bot or SMS: neutral "You have a new message" with a deep link; inbox | At once. Content behind ACC-05: group in LOC-01 notation, "Typed at a centre (express test)", venue, centre, date, "checked again before your first donation" |
| Result withdrawn | BR-16 void that changes what the attendee sees | Linked attendee | `health` | T | As above | At once. Content: "The express result from VENUE on DATE was withdrawn; your group will be checked at your first visit." Never a group |
| Please confirm your visit | BR-15 | Holder of the donor number | `personal` | T | Bot, SMS fallback, inbox | At back-entry, once |
| Claim SMS; claim reminder | BR-13 | The number given | `personal` | T; stops at the SMS cap (CFG-05) | SMS only | One each per card; proposed MS-5 exception |
| Journey steps 1 to 3 | BR-20 | Linked attendee in `donor_status.prospective` | `personal` | B (promotional) | Bot; SMS only where `sms.budgeted_fallback.promotional` is on (CFG-05); inbox | Days of `typing_event.followup_days`; quiet hours; SHD-08 caps; one-tap opt-out; official-handle footer (MS-7) |
| Conversion update | End of `typing_event.conversion_window_days` | The host's `org_lead`s | `personal` | T | Bot, SMS fallback, inbox | Once; suppressed aggregates; none when the centre itself hosts |
| Mismatch, reconciliation and recall Tasks | BR-10, BR-16; BR-18; BR-17 | Medical lead; `centre_coordinator`, then `centre_admin`; other `centre_physician` and `centre_lab` holders | — | Task | Blood Center Portal | Open until resolved; reconciliation repeats each working day |

[02 §15.2] cascades and [02 §10.1.2] invariant 6 override every row. Nothing about a person goes to hosts or other third parties ([00 §5.1] MS-3).

**Integrations.**

- **Calls:** SHD-07, DPR-01, DPR-03, NTF-01, NTF-03, CFG-05, SHD-08, NTF-02, PRV-01, PRA-01, ACC-01 (phone validation, acquisition source), ACC-04, ACC-05, ACC-08, BOT-01, GRW-05, DRV-04, DRV-05, ELG-01, APT-02, APT-07, RSP-06, STK-02, CFG-06, CFG-07, CTR-05, SAF-01, SAF-02, SAF-03, PRV-03, and DEF-02 (laboratory groups for agreement).
- **Read by:** DRV-05, DNR-09 (group source), RSP-01 (through DPR-01), CTR-03 (unreconciled events), CTR-04 and ANA-02 (aggregates).

## 10. Permissions and privacy

- **Who sees and does what:** section 3 with BR-2, BR-3 and BR-22; event actions under [00 §4.6 M33], result actions under [00 §4.6 M18]. Nobody consents, claims or confirms on another person's behalf ([00 §4.7 SG-9]).
- **Personal and medical data and legal basis** ([00 §5.4] LC-8):

| Data | Class | Legal basis | Operator (`OD-14` default) |
|---|---|---|---|
| Readings, outcome, kit lot of a record with Part B | Health data [00 §2.12 Health data] | Part B written consent (ZRU-547 Arts. 21, 25; `OD-09`) | Owning centre |
| Phone of an unlinked attendee | Personal | Part B | Owning centre; SMS gateway as processor |
| Express-typed group on the profile | Health data; medical secrecy (Health Law 265-I Art. 45) | Part B, as the consent DPR-01 BR-17 requires for this attribute | Owning centre for the result; the platform uses the copy for display and matching as the consent names |
| Part-A-only, under-18 and window-expired records | No personal data kept | Part A covers the test; the stored record is anonymous statistics | Owning centre |
| Paper stubs and logs | Personal (signatures, phones, donor numbers) and health data | Parts A and B; the centre's records | Owning centre |
| Funnel and group mix | Anonymised aggregates | — | Owning centre; the platform for national aggregates |
| Journey messages | Personal | Ordinary-data consent and the NTF-02 promotional preference (PRV-01) | Platform operator |

- **Consent and retention:** BR-7, BR-12 and BR-26; Part B is withdrawn through PRV-01.
- **Audit** (PRV-03, [02 R-2], [00 §4.7 SG-13]): record saves, finalisations, corrections, voids and approvals; links, confirmations and claims, including refusals and reasons; phone entry and erasure; per-record views; recalls; reconciliation; card-run generation, printing and voids; event-scoped assignments; switch changes; exports.

## 11. Localization and regional notes

- Texts go through LOC-03, with uz-Cyrl derived by LOC-02; screens and cards in uz-Latn, uz-Cyrl, ru and en, plus kaa (LOC-04). Working terms: typing event (qon guruhini aniqlash tadbiri / акция по определению группы крови); result card (natija kartasi / карточка результата) and typing record (guruh aniqlash yozuvi / запись типирования), both proposed.
- Group notation per LOC-01: "O(I) Rh−" in uz-Latn and en, "0(I) Rh−" in ru and uz-Cyrl; no SMS carries a group.
- Phones display as +998 90 123 45 67, are stored in E.164 and masked as "+998 90 *** ** 67"; landlines never get the SMS [03 §5].
- Dates DD.MM.YYYY, 24-hour times in Asia/Tashkent; windows end at 23:59 ([02 R-5]; R-DATE-01 [01 §1.4]); working days come from the centre's settings and CFG-03.
- Markets and mahallas often lack street addresses, so the landmark (mo'ljal) is required [03 §7]; region names follow [03 §3].

## 12. Analytics and success metrics

Events (never carrying a group, phone or code): record saved (outcome, entry mode, setting type, test count), finalised, linked (method), claim refused (reason), confirmation answered, corrected or voided (reason), lot recalled, claim SMS sent or capped, journey step sent, opened or opted out, first donation after typing, reconciliation confirmed (working days after the last session).

KPIs: the section 2 goals; 90% of events reconciled within `typing_event.reconciliation_escalation_working_days` working days; voids under 2% of records excluding recalls; inconclusive and invalid under 5% per kit product; journey opt-out under 10% per step; claim rate after the SMS; kits per linked person and per first donation, by setting type.

## 13. Acceptance criteria

1. **AC-1 (BR-1).** Given a private plasma centre, a region without CFG-06 enablement, or an `org_lead`, when a typing event is created, then it is refused.
2. **AC-2 (BR-2, E-24).** Given a coordinator, registrar or volunteer, when saving a reading, then it is refused; a recorder cannot link their own donor card.
3. **AC-3 (BR-3, E-42).** Given the partner flag off, then no event-scoped assignment can be granted. Given an assignment ending at 17:00, then a save at 17:01 is refused with the paper route. Partners never reach back-entry or reconciliation.
4. **AC-4 (BR-4, BR-5, E-35).** Given a `centre_nurse` as medical lead, no lot valid on the last session date, no landmark or a card run below the goal, when publishing, then it is refused listing each gap; kits below the goal only warn.
5. **AC-5 (BR-6, E-38).** Given under-18 typing off, then "under 18" blocks the test. Once the medical lead and the `centre_admin` switch it on (never the coordinator alone), a Part A signed by a parent gives an anonymous record and an unclaimable card.
6. **AC-6 (BR-7).** Given no Part A, then nothing saves. With Part A only, phone and link are disabled. With Part B by OneID at `identity_level.level_2`, PRV-01 holds a "typing result" consent with version and serial.
7. **AC-7 (BR-8, E-10).** Given these readings, then these outcomes:
   - "A, Doubtful" alone → inconclusive;
   - "A, Doubtful" then "A, Rh+" → valid A Rh+;
   - "A, Doubtful" then "A, Rh−" → inconclusive;
   - "A, Rh+" then "B, Rh+" → inconclusive;
   - two "Invalid test" → invalid test.

   A test beyond the maximum, or on a lot expired that day, is refused.
8. **AC-8 (BR-9).** Given a saved record without "Done", then nothing is written or sent until the session end finalises it; after finalisation "Retest" is unavailable.
9. **AC-9 (BR-10a, BR-19).** Given self-declared A Rh+, when a station-linked valid O Rh+ is finalised, then:
   - the profile shows express-typed "O(I) Rh+" with the event source, and A Rh+ is archived;
   - no badge, reveal or certificate follows;
   - one bot message reads only "You have a new message", with a deep link.
10. **AC-10 (BR-10b, BR-10c, BR-11, E-17, E-18).** Given express-typed B Rh+, then a valid B Rh+ changes only the source date and sends the notice. A valid A Rh+ instead:
    - shows "Differs from record" and the fixed line;
    - overwrites nothing and gives readers the self-declared level;
    - shows "Retyping needed" in DNR-09;
    - tasks the medical lead with the line flag;
    - sends nothing.
11. **AC-11 (BR-10d, BR-11, E-16).** Given a lab-confirmed group, then the scan shows "typing not needed" without the value. After "Type anyway", a different result only tasks the medical lead silently, while an agreeing one sends the notice.
12. **AC-12 (BR-10, BR-14, E-15).** Given a claimant without a complete profile, then the missing fields are asked inline; in a region not yet open, the group is written once the profile exists.
13. **AC-13 (BR-11, E-3, E-4).** Given a scan:
    - a wrong given name or birth year blocks the link;
    - a second scan after a valid record shows "Already typed at this event at HH:MM" with the outcome only;
    - `account.deceased` and `account.deleted` cards show "This card cannot be used here";
    - an `account.merged` card links the surviving account.
14. **AC-14 (BR-12, E-5, E-37).** Given a landline, a foreign number or letters, then each is refused. An unknown operator code needs one confirmation, and a number already used at the event warns but saves. The number shows masked after entry and is erased at the claim or at the window end.
15. **AC-15 (BR-13, E-13, E-29).** Given an unlinked record with a phone, then finalisation sends one SMS with venue, date and link, and no code, title, result or health term. Then:
    - one reminder follows unless the card was claimed, voided or back-entered later;
    - a back-entry inside quiet hours sends at `typing_event.reminder_send_time` the next day;
    - at the SMS cap nothing is sent, the banner shows and the card stays claimable.
16. **AC-16 (BR-14a, E-6, E-19).** Given phone X on a card, then an account verified on X that claims in time with the printed code triggers BR-10; the SMS link alone, without the printed code, claims nothing.
17. **AC-17 (BR-14b, E-23).** Given no phone, or another phone, on the card, then a claim links for the funnel only and, where there is no centre group, offers the card's group as self-declared.
18. **AC-18 (BR-14, E-12, E-20, E-22, E-48).** Each of these claims is refused with its reason:
    - a late claim;
    - a claimed, voided, unclaimable or cancelled-event card;
    - an account already linked to the event, the card's recorder, or a suspended account;
    - an unknown serial.

    Attempts beyond `typing_event.claim_failed_attempts_per_day_max` are refused for that day. An issued serial without a record shows "Your result is not active yet" before reconciliation and "No result for this card" after.
19. **AC-19 (BR-15).** Given a back-entered donor number, then "Yes, that was me" in time triggers BR-10, while "No", no answer or an unknown number leaves the record unlinked.
20. **AC-20 (BR-16).**
    - Given a record before reconciliation, then a void with `entered_in_error` restores the previous group and level, and sends the withdrawal notice if what the attendee sees changed.
    - After reconciliation, the author alone cannot correct.
    - Correcting a told value updates readers, while the attendee's screens keep it until a physician records that the attendee was told; a Task follows and no message is sent.
21. **AC-21 (BR-17, E-46).** Given lot L marked defective and confirmed by a different physician or lab member, then:
    - its tests are voided;
    - records with another valid test keep their outcome, while the rest unlink and their cards are refused;
    - L can no longer be selected;
    - a reported event gets a correction line.

    The person who marked the lot cannot confirm it.
22. **AC-22 (BR-18).** Given pending paper lines, then reconciliation cannot be confirmed and the event stays `event.finished`. After `typing_event.reconciliation_escalation_working_days` working days the `centre_admin` gets the Task. After confirmation and the attribution window, the event becomes `event.reported`.
23. **AC-23 (BR-19).** Given an inconclusive linked record, then nothing is sent; no SMS, bot or email body ever holds a group value.
24. **AC-24 (BR-20, E-40).** Given a linked prospective attendee, then journey steps:
    - wait out quiet hours;
    - are skipped while an intent, booking, pledge or REQ-08 journey is open;
    - stop after `attendance.checked_in` or opt-out;
    - read the same for every group.

    A headline other than `prospective`, or a switched-off journey, sends nothing.
25. **AC-25 (BR-21, E-17, E-47).** Given typing at E1 and then at E2 before a first donation, then only E2 counts the donation. Registrations through E1's code count only in E1's aggregate. A later laboratory group that differs (R-12) counts as a disagreement.
26. **AC-26 (BR-22, E-25).** Given a host's `org_lead` or a `centre_coordinator`, then the results screen shows no per-record reading, lot or agreement, suppresses small counts and shows pre-registered people only as "typed". A `centre_nurse` of the owning centre sees per-record readings.
27. **AC-27 (BR-23).** Given an intent or booking made from a journey link, then it carries no typing event code, and no donation can be attributed to a typing event.
28. **AC-28 (BR-24, E-2).** Given a printed card, then:
    - its QR holds only the serial and claim code;
    - it shows the LOC-01 tick boxes, the handle, "Express test. Not a medical document." and the SAF-01 line, and no personal data.

    A wrong check digit is refused, and staff screens never show claim codes.
29. **AC-29 (BR-25, E-26).** Given an incentive "for those who register", then approval is refused.
30. **AC-30 (BR-26, E-7, E-39, E-49).**
    - Given Part B withdrawn or a deletion executed, then link and phone go, and the event's value leaves the profile unless a later laboratory typing supports it.
    - A death freezes the records.
    - A merge moves the links.
    - An account shown to be under 18 loses its links and the value.
    - At `event.archived`, anonymous records are deleted and aggregates remain.
31. **AC-31 (E-1, E-27, E-28).** Given two saves of one serial, then the second is refused. A timed-out save shows "Not saved — use the paper log" and sends nothing. Back-entered lines carry the paper reference, original time and "entered from paper", and a serial already recorded online is refused.
32. **AC-32 (E-8, E-9, E-14).** Given `event.published`, then the station is read-only with "Typing opens at HH:MM"; given `event.finished`, then only back-entry is offered; live saves use server time.
33. **AC-33 (E-11, E-21, E-45).** Given all cards used, then intake shows "No cards left"; an unissued serial is refused with a report link; a cancelled event's cards show "This event was cancelled".
34. **AC-34 (E-30 to E-34).**
    - Given a failed SMS, then NTF-01 retries and the card stays claimable.
    - A phone signed out by the `centre_admin` opens nothing.
    - A venue in Qoraqalpog'iston Respublikasi adds kaa cards.
    - A Russian card's SMS uses the Russian GSM-7 Latin variant.
35. **AC-35 (E-36, E-41, E-43, E-44).**
    - Given a fainting attendee, then the test is "Invalid test" and no attendance or reaction exists.
    - An early end records `ended_early` and keeps the records.
    - A suspended centre saves nothing new, while cards stay claimable.
    - No text rules on fasting.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Part B as the written health-data consent for this result (BR-7) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | Consent modes are enumerations; texts are PRA-01 versions |
| `OD-14` | Operators (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Register of processing (PRV-04) |
| `OD-04` | No typing events at private plasma centres (BR-1) | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | CTR-05 capability entry |
| `OD-13` | Laboratory agreement only where DEF-02 results reach Bedonor (BR-21) | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | Agreement shown as "not available" elsewhere |
| CNF-45 | Doubtful D and contradictory tests (BR-8); field results never lowering laboratory groups (BR-10d) | As stated | RBTC | `typing_event.max_tests_per_card` and the outcome rule |
| [03 U6] | Sender and template approval for the claim SMS (BR-13) | Centre sender if registered, else the platform default; pre-approved template | Legal with the gateway | CFG-05 senders and templates |

Decisions needed, each with the recommended default:

1. **Express typing by staff outside the blood service** (BR-3). Owner: Ministry of Health with RBTC; add a register row. Default: the partner flag stays off.
2. **Consent for a finger-prick test, including minors** (BR-6, BR-7). Owner: Legal with the Ministry of Health. Default: written Part A for every test, a parent's signature for minors, and under-18 typing off.
3. **Immediate update with a neutral withdrawal notice for voided field results** (BR-16), and field results never lowering laboratory groups (BR-10d). Owner: DPR-01 with RBTC. Default: as written.
4. **The claim SMS as an MS-5 exception that stops at the SMS cap** (BR-13). Owners: the lead product manager for [00 §5.1], NTF-01 and PRV-02. Default: as written.
5. **`typing_event.*` names and values, and the five-year retention** (section 6, BR-26). Owners: the lead product manager; PRV-04 with Legal and RBTC. Default: as tabled.
6. **The terms "typing record" and "result card" for [00 §2.10], and the CFG-07 family `typing_record_change`.** Owners: the lead product manager; CFG-07. Default: as written.
7. **The event readings: no slots, cancellation only before the first record, reconciliation as the close-out, and no attribution** (section 5.4, BR-5, BR-18, BR-23). Owners: SHD-07 with RPT-05. Default: as written.
8. **The M14 reading for intake and the event-scoped `centre_nurse`** (BR-2, BR-3). Owners: ACC-07 with ACC-08. Default: as written.
9. **The PRV-01 purpose "typing result"** (BR-7). Owner: PRV-01. Default: as written.
10. **No DPR-05 reveal or certificate from typing events.** Owner: DPR-05. Default: none; the reveal stays the reward of the first visit.
11. **Offline recording on the station.** Owners: product with SCH-07. Default: paper only at V1, revisited after ten events.
