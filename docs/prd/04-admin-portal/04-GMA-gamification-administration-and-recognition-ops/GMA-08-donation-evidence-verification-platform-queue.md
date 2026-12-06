# GMA-08 — Donation evidence verification (platform queue)

| Field | Value |
|---|---|
| Feature ID | GMA-08 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops |
| Priority | MVP |
| Status | Draft |
| Depends on | GAM-01, DNR-08 |
| Related | No feature depends on this one. Interacts with SHD-05, SHD-03, GAM-06, GAM-02, GAM-03, GAM-05, GAM-07, GMA-03, DNR-07, DPR-01, DPR-04, LOC-02, CTR-01, CTR-02, ACC-03, ACC-07, SAF-03, USR-01, USR-02, USR-03, USR-04, USR-06, SAF-04, CFG-03, CFG-06, CFG-07, NTF-01, NTF-03, PUB-10, PRV-01, PRV-02, PRV-03, RUL-02; V1: GMA-04, RPT-03, TRS-03, CTR-03, USR-09, PRV-04, OPS-01 |

## 1. Summary

GMA-08 is the platform evidence queue [00 §2.14 Platform evidence queue]: the Admin Portal workspace where a platform moderator, as an item's evidence reviewer [00 §4.4], decides self-reported donations [00 §2.3 Self-reported donation] that no connected centre [00 §2.7 Connected centre] can verify (claims naming a facility that is not live, closed, unknown or abroad, and claims a centre left undecided past its escalation timer) and the online Faxriy title-certificate claims of GAM-06. Each decision moves a `donation` record [02 §7.2] to `verified` [00 §2.3 Verified donation] or `rejected` with a CFG-07 code, so that pre-platform history can count ([02 §7.5]). Bedonor launches region by region (CFG-06), so much of the paper history of donors like [00 P2] can only be checked here; when the issuing centre goes live, its open items pass to its DNR-08 queue. The reviewer [00 P10] sees document and profile side by side with script-tolerant name matching (LOC-02), plausibility warnings, cross-account duplicate detection, an SLA per item and full audit. DonorSearch moderates certificates by hand within 7 days with codified reasons and calls it its largest cost; DonorUA approves on upload (research: donorsearch §2.3, §4; matching-platforms §2.8; gamification §2.1). Bedonor keeps human review, never auto-approves, and makes centres the first verifiers.

## 2. Goals and non-goals

**Goals**
- G1 Timely: at least 90% of items decided by their due date (BR-4); no open item older than twice `donation.verification_sla_working_days`.
- G2 Correct: under 1% of platform-verified records reversed within 12 months; no decision ever recorded on the reviewer's own account or on a phone-only account.
- G3 Fraud-resistant: every cross-account file or document hit held before any decision (BR-19); every accepted title claim and large bulk claim seen by two platform moderators (BR-17).
- G4 Centre-first: every open item naming a centre handed to its DNR-08 queue at the moment that centre goes live (BR-3).
- G5 Clear: every rejection coded; `other` under 10% of rejections from the third month after launch.

**Non-goals**
- Donor upload, bulk entry, evidence reminders, the donor's status view and the decision-notice copy (GAM-01); the centre queue, its escalation timer and its backlog report (DNR-08).
- Counting and recomputation ([02 §7.5]; GAM-02, GAM-03, GAM-05, GAM-06, GAM-07) and next-eligible dates (RUL-02).
- Anti-gaming review of counts, bulk claims and rankings (GMA-03); identity review and merges (USR-02); sanctions (USR-04, SAF-04); fraud case files (TRS-03, V1).
- Title-claim criteria (GAM-06 BR-13); legacy imports and their claims (DNR-07); reason-code texts (CFG-07); the facility registry (CTR-01).
- Automated document reading, auto-approval and checks against the Unified Donor Centre base (placement unverified, [03 U3]): none without a new PRD.

## 3. Users and roles

| Role | In GMA-08 | Matrix |
|---|---|---|
| `platform_moderator` [00 P10] | Takes items and, as their evidence reviewer [00 §4.4], decides, corrects, holds, releases, moves and recuses; contacts issuing facilities; runs pair reviews; gives second approvals; proposes reversals for false evidence | [00 §4.6 M53] full |
| `support_agent` [00 P10] | Reads the support card (S7) to answer donors; reopens a rejection beyond `donation.max_resubmissions` ([02 §7.2.1]); never sees files or pair details | M53 read; M42 |
| `platform_admin` [00 P9] | Reads S1 and S6 without files; receives breach Tasks; staffs the queue (USR-03); changes the section 6 parameters through CFG-03 | M53 read; M49; M50 |
| `donor` [00 P2, P1] | Subject of items; acts only in GAM-01 and GAM-06 (submit, edit, withdraw, resubmit) and through appeals against decisions (SAF-04) | M08 own |
| `centre_registrar`, `centre_admin` [00 P6, P8] | Work DNR-08; see when an item of theirs is offered to, taken by or moved from this queue | M27 |
| `compliance_officer` | Audits through PRV-03 (OPS-01 from V1) | M58 |
| `system` | Routes, runs checks, keeps clocks, commits, sends notices | — |

A platform moderator's own claims are decided by colleagues ([00 §4.7 SG-2]). `regional_coordinator`, `super_admin` and `platform_analyst` have no rights here; analysts see suppressed aggregates from V1 ([00 §4.7 SG-11]).

## 4. User stories

1. As a donor with paper history from stations not on Bedonor [00 P2], I want my Donor guvohnomasi checked once, by a date I can see, so that my history counts, even under my maiden name.
2. As an evidence reviewer [00 P10], I want document and profile side by side with a computed name match and warnings for impossible dates or a document used on another account, so that I decide fast and never verify fraud.
3. As an evidence reviewer, I want to accept the clean lines of a long certificate in one action.
4. As a station director [00 P8] whose station just went live, I want my open claims handed to us rather than decided without our records.
5. As a platform administrator [00 P9], I want breaches and the oldest item on one screen so that I can add reviewers in time.
6. Unhappy: as a donor refused for suspected forgery by mistake, I want an appeal against the decision heard by someone else; as a donor whose certificate nobody can read, I want to be told how to fix it.

## 5. How it works

### 5.1 Entry points
- Admin Portal › Recognition › Evidence queue (S1); Admin Portal Tasks (breach, second approval, pair review, returned item; RPT-03 nomination queries from V1), with a Telegram notice when the staff chat is linked (NTF-01); "Open in evidence queue" from the USR-01 user record; the support card (S7) in USR-06.
- Items are created or moved automatically by GAM-01 submissions, GAM-06 title claims, the escalation timer of [02 §7.2.3] and the closure cascade of [02 §15.4].

### 5.2 Main flow
The common case, a bulk claim from a facility that is not live:

1. A donor at identity level 1 submits a Donor guvohnomasi listing several donations at a regional station that is still `centre.listed` (GAM-01). DNR-08 routing gives the item the route reason `facility_not_connected` (BR-2); the ledger and import checks (BR-18) and the cross-account check (BR-19) run; the item appears in "To review" with its due date (BR-4).
2. A platform moderator presses "Take next" and becomes the item's evidence reviewer (BR-7). S2 opens.
3. The reviewer confirms or types the name as printed and, where a PINFL or document number is printed, runs the number check (BR-10, BR-11). The match level appears beside the profile names.
4. The lines table shows each claimed donation with its warnings (BR-15). The reviewer corrects a date the document shows differently (BR-13), sets RC1 or RC2 on a line claimed as "erythrocytes", ticks the warnings checked and presses "Accept all clean lines"; flagged lines get individual decisions (BR-12).
5. "Submit decisions" shows a summary. With fewer accepted lines than `donation.platform_second_review_min_lines` and no W-8, the decisions commit at once; otherwise the item waits for a second approver (BR-17).
6. On commit, accepted lines become `donation.verified` with the `bulk_claim` flag and rejected lines `donation.rejected`; SHD-05 recomputes recognition and dates; the donor receives one notice (BR-24, BR-25); the item closes `decided`.

### 5.3 Alternative flows
- **A. Escalation.** A DNR-08 item undecided after `donation.verification_escalation_working_days` is offered in "Offered by centres"; the centre may decide it until a reviewer takes it, and it never returns to that centre (BR-2, BR-3, BR-7).
- **B. Issuer goes live, or an unknown issuer is identified as a connected centre.** Open items move to its DNR-08 queue (BR-3).
- **C. Facility contact.** The reviewer checks with an issuing facility in Uzbekistan and holds the item for the answer (BR-16).
- **D. Cross-account hit.** Involved items are held and a pair review opens (BR-19, BR-20).
- **E. Title claim.** Reviewed against GAM-06 BR-13; acceptance needs a second approver (BR-17).
- **F. Identity holds; resubmissions.** Phone-only accounts and accounts under identity review wait (BR-6); a resubmission or support reopen creates a new item (BR-26).
- **G. False evidence found later.** Reversal with a second approver (BR-22), then an appeal against the decision if the donor wishes (BR-23).
- **H. Nomination queries (V1).** An RPT-03 BR-22 query on a record verified here arrives as a Task; the reviewer answers or proposes a reversal.

### 5.4 States and transitions
GMA-08 owns no machine and adds no state or transition ([00 §5.5] RF-3). It commits these `donation` transitions [02 §7.2.1] and reacts to others:

| Transition | When in GMA-08 | Actor | Side effects |
|---|---|---|---|
| `donation: pending_verification → verified` | Commit of an accepted line (BR-24) | `platform_moderator`; second approver under BR-17 | Ledger; recognition and next-eligible dates recomputed (SHD-05); Doc: confirmation available (DPR-04); Notify donor [personal, T] (BR-25) |
| `donation: pending_verification → rejected` | Commit of a rejected line | `platform_moderator` | Notify donor with the reason [personal, T]; stays a soft input except for `duplicate_of_ledger_record` ([02 §8.2]); `suspected_forgery` raises the GMA-03 flag (BR-21) |
| `donation: verified → reversed` | Approved reversal for false evidence (BR-22) | `platform_moderator` and a second `platform_moderator` | As [02 §7.2.1] Reversed; Notify donor [personal, T] |
| `donation: pending_verification → withdrawn` (read) | Donor withdrawal (GAM-01) or the deletion cascade ([02 §15.2]) | `donor`, `system` | Line leaves its item (BR-26) |
| `donation: rejected → pending_verification` (read) | Resubmission (GAM-01) or support reopen (USR-06) | `donor`, `support_agent` | New item (BR-26) |
| `faxriy_progress: → awarded` (read) | Title claim accepted here | GAM-06 commits ([02 §12.4]) | GAM-06 notices |

Moves between queues keep the record's state ([02 §7.2.1]). Each item also carries a work status: an operational attribute like a Task, not a lifecycle state (Q-1).

| Work status | Meaning | Next | Trigger |
|---|---|---|---|
| `new` | In the pool, including offers from centres and released or lapsed items | `in_review`, `held`, `done` | reviewer; `system` |
| `in_review` | Assigned to one evidence reviewer | `new`, `held`, `awaiting_second_approval`, `done` | reviewer; `system` |
| `held` | Cannot be decided now; one hold reason (section 7 A) | `new`, `done` | `system`; reviewer (facility contact) |
| `awaiting_second_approval` | Decisions submitted, not committed | `done` (committed), `in_review` (returned) | second approver |
| `done` | Ended, with one closure cause: `decided`, `decided_elsewhere`, `moved_to_centre`, `withdrawn_by_donor`, `account_cascade` | None; a resubmission creates a new item | `system` |

### 5.5 Screens and key UI elements
- **S1 Evidence queue.** Tabs "To review", "Mine", "Offered by centres", "Held", "Second approval", "Pair reviews", "Recently closed", plus a count of records waiting for evidence. Columns: reference, kind, lines, route reason, facility or country, facility region, waiting time, due date (amber on its last working day, red when breached), flags (cross-account, forgery history, resubmission, upheld appeal against a decision, tag); all filterable. Actions: "Take next", "Take", "Assign to". Empty: "Nothing to review." Error: "The queue could not load. No decision was lost." with "Try again".
- **S2 Item review.** Left: evidence viewer (pages, zoom, rotate; watermarked; no download or print). Right: profile panel (names in both scripts, previous surnames, patronymic, date of birth, identity level and source, document type; never the PINFL or document number); "Name on document" with the match level; "Check a number"; lines table (claimed date, type, basis, facility, warnings, decision, corrections); duplicate panel; history (earlier decisions, facility contacts). Actions: "Accept all clean lines", "Submit decisions", "Hold for facility reply", "Release", "Move to centre", "Recuse". Drafts save on every change; "This is no longer possible" appears when the item changed underneath.
- **S3 Pair review.** Involved items side by side with each account's names, level and number-check result, the hit type, verified records involved and the BR-20 outcomes.
- **S4 Second approval.** S2 read-only with decisions and corrections highlighted; "Approve and commit", "Return" with a note.
- **S5 Reversal.** From a verified record: grounds, statement, a preview of counts, awards and documents affected, "Propose"; the approver sees "Approve" and "Decline".
- **S6 Backlog dashboard** (`platform_admin`, `platform_moderator`). Open items by work status and route reason, oldest item, arrivals against decisions, share decided by the due date over 30 days, breaches, offers per centre, rejection codes, pair reviews, reversals.
- **S7 Support card** (USR-06). Status, route reason, due date, line decisions with codes, resubmissions left and "Reopen" where [02 §7.2.1] allows; no files.

## 6. Business rules

**Routing**
- **BR-1 Items.** GMA-08 reviews only `donation.pending_verification` records that carry evidence, grouped as GAM-01 submitted them (one donation, or the lines of a bulk claim sharing one evidence set), and GAM-06 title claims (GAM-06 BR-11). An item belongs to one account and names one facility; DNR-08 routing splits multi-facility submissions. Records flagged `awaiting_evidence` are only counted on S1.
- **BR-2 Inbound routes.** Each item has exactly one route reason:

| Route reason | Condition | Set by |
|---|---|---|
| `facility_not_connected` | The named CTR-01 facility's centre is `centre.listed`, `centre.pending_verification`, `centre.needs_changes` or `centre.onboarding` [02 §9.1.1] | DNR-08 routing |
| `facility_closed` | The named centre is `centre.closed` or `centre.archived`, at submission or by the closure cascade [02 §15.4] | DNR-08 routing; cascade |
| `facility_unknown` | No registry entry named | DNR-08 routing |
| `facility_abroad` | A facility outside Uzbekistan, with its country | DNR-08 routing |
| `escalated_from_centre` | No centre decision within `donation.verification_escalation_working_days` [02 §7.2.3]; offered in `new` until taken (BR-7) or decided by the centre | Timer |
| `title_claim` | An online title claim | GAM-06 |

A claim naming a `centre.suspended` centre stays with that centre ([02 §15.4]) and arrives only by escalation.
- **BR-3 Outbound routes.** When a centre enters `centre.active` (go-live, or re-opening within `centre.reopen_window_days`), every item naming it with reason `facility_not_connected` or `facility_closed`, in `new`, `in_review` or held for a facility reply, moves at once to its DNR-08 queue, still `donation.pending_verification` ([02 §7.2.2] invariant 4); drafts are discarded and the reviewer is told. Items awaiting second approval, pair reviews and title claims finish here. A reviewer who finds that a connected centre issued a `facility_unknown` item links the registry entry and moves it. An item never returns to the centre it was escalated from, and a moved item that escalates again stays here. Moves change no claimed field except the facility link and are audited ([02 §1.6] R-2).

**Clock and identity**
- **BR-4 SLA.** The due date is the SLA start plus `donation.verification_sla_working_days` platform working days (CFG-03 BR-22), at 23:59 Asia/Tashkent ([01 §1.4] R-DATE-01). The SLA starts at the first evidence upload, the offer (`escalated_from_centre`), the arrival (closure cascade) or the new upload (resubmission). It pauses only while the item is held for `identity_level_needed`, `identity_under_review`, `merge_pending` or `account_deceased`. A passing due date never decides anything.
- **BR-5 Breach.** The item turns red and counts as breached on S6; the reviewer and `platform_admin` get a Task; the donor gets one "taking longer" notice per item (BR-25).
- **BR-6 Identity gate.** Decisions need `identity_level.level_1` or `identity_level.level_2` ([00 §4.2]; Q-2). Items of an `identity_level.level_0` account are held `identity_level_needed` with no clock, the donor is told once per account with the ACC-03 link, and the hold lifts when the level rises. In `identity_level.under_review` all the account's items are held `identity_under_review` until the review ends ([02 §8.4.1]); drafts are kept.

**Assignment**
- **BR-7 Taking work.** "Take next" assigns the eligible `new` item with the earliest due date, then the earliest SLA start; "Take" assigns a chosen one. Never eligible: the reviewer's own account ([00 §4.7 SG-2]), items the reviewer recused from, and items following an upheld appeal against that reviewer's decision (BR-23). Taking an offer removes it from DNR-08 and tells the centre. Assignment is exclusive and makes the holder evidence reviewer of that item only ([00 §4.4]; ACC-07 BR-24). A platform moderator may assign a `new` item to a named colleague, who is told.
- **BR-8 Release, lapse and recusal.** The reviewer may release an item, optionally tagged "needs a reader of LANGUAGE", or recuse with a reason and never be offered it again. Without reviewer activity for `donation.platform_assignment_idle_hours` the item returns to `new` and the reviewer is told; it returns at once when the reviewer's role assignment stops being usable ([00 §4.7 SG-6]). Drafts stay, marked with their author.

**Review**
- **BR-9 Evidence.** A line is accepted only on a document showing the person's name, that a donation took place, its date (day or month) and the issuer: a Donor guvohnomasi [00 §2.3 Donor guvohnomasi] (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 40), a facility certificate or register extract, an employer release certificate (Labor Code ZRU-798 Art. 283) or an official foreign record, state-portal printouts included. Not evidence (`donation_not_shown`): the deferred-attendance document (Regulation 2556 Art. 42), blood-group cards, photos, social-media posts and screenshots of other apps. A Bedonor document is checked on the PUB-10 page: a record of the same account makes a duplicate (BR-18), of another account a cross-account hit (BR-19), and an unknown or altered code a suspected forgery. Title claims follow GAM-06 BR-13 (Cabinet Resolution 202 (23.07.2014)).
- **BR-10 Name check.** The reviewer confirms the donor's GAM-01 transcription or types the name as printed. LOC-02 compares it with the profile's Latin and Cyrillic names and previous surnames (DPR-01 BR-8), tolerating script, romanisation, apostrophe and vowel-shift variants ([03 §8]; [03 U9], [03 U10]), and returns `exact`, `script_variant`, `previous_surname`, `partial` or `none`. Acceptance needs surname and given name at one of the first three levels, or `partial` with a number check of `matches`; `none` allows only `name_mismatch`. Patronymic style and name order never decide. A previous surname that an acceptance relied on is marked used (DPR-01 BR-8).
- **BR-11 Number check.** For a printed PINFL or document number the reviewer may type it and see only `matches`, `does_not_match` or `not_comparable` against the account's PINFL and current and earlier document numbers (ACC-03), at most `donation.number_check_max_attempts` times per item; the typed number is not stored. A PINFL `does_not_match` forbids acceptance; a document `does_not_match` allows it only with a name at one of the first three levels and a note, since passports are replaced [03 §4].
- **BR-12 Decisions.** Each line is accepted as claimed (`verified_as_claimed`), accepted with corrections (`verified_with_corrections`) or rejected with one CFG-07 `evidence_review` code: `no_centre_record` (only after a facility said so, BR-16), `unreadable`, `name_mismatch`, `donation_not_shown`, `duplicate_of_ledger_record`, `suspected_forgery` (internal-only) or `other` with the staff note of CFG-07 BR-8; `not_title_certificate` is for title claims. "Accept all clean lines" accepts every line without an unresolved warning; submitting needs a decision on every line.
- **BR-13 Corrections.** Only what the document shows may be corrected: the collection date (never after the upload), the type (any SHD-03 type except AUT; a red-cell line must become RC1 or RC2, SHD-03 BR-8 and E-12), the basis (BR-14) and the facility link. Claimed values stay beside corrections, and every correction is listed in the donor notice. A month-only date stays so unless the document shows the day.
- **BR-14 Basis.** The basis printed on the document wins; a meal or meal compensation is not payment ([01 §2.3] R-CAT-02). Immune or isoimmune plasma and donations at a private plasma centre are paid unless the document says free ([01 §2.3]; `OD-04`). Otherwise the declared basis stands and the line records "basis as declared" for later re-checks (GMA-04, V1). The `paid` flag follows the basis ([01 §2.3] R-CAT-01; `OD-03`).
- **BR-15 Warnings.** Computed per line:

| Code | Warning | Needed before acceptance |
|---|---|---|
| W-1 | Collection date before the donor reached `eligibility.age.min_years` [01 §4.1] by the profile date of birth (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9) | "Checked" tick |
| W-2 | Closer to another verified or pending record than the interval of the type pair (`interval.*` [01 §3.3]) | "Checked" tick |
| W-3 | More donations of the type than `cap.*` allows in the window of [01 §1.4] R-DATE-06 ([01 §3.4]) | "Checked" tick |
| W-4 | Possible duplicate of a verified record or an unclaimed import (BR-18) | Rejected as duplicate, or "not the same donation" with a note |
| W-5 | Basis conflicts with BR-14 | Basis set |
| W-6 | Red-cell type ambiguous | Type set |
| W-7 | A file identical to one rejected earlier on this account | "Checked" tick |
| W-8 | The account has a standing `suspected_forgery` decision in either queue | Second approval (BR-17) |
| W-9 | Date known by month only | Nothing |

Rejections need no resolution; resolutions are audited.
- **BR-16 Facility contact.** Optional: only a facility in Uzbekistan, through its CTR-01 contacts, and only when the GAM-01 evidence declaration covers a check with the issuer (Q-6). The reviewer discloses only the printed name, the claimed dates and types and the document identifier, logs the contact, and the donor is told at once [personal, T], within the transfer-notice term of Personal Data Law ZRU-547 (2019) Art. 31. A hold for the reply lasts at most `donation.facility_reply_wait_working_days`. A confirmation supports acceptance; "no such record" allows `no_centre_record`; silence leaves the decision to the evidence. Facilities abroad are never contacted.
- **BR-17 Second approval** (proposed under [00 §4.7 SG-3]). Another `platform_moderator`, neither reviewer nor party, approves before commit: every accepted title claim, since `faxriy_progress.awarded` has no exit ([02 §12.4]); every item with at least `donation.platform_second_review_min_lines` accepted lines; every item with W-8; every reversal (BR-22). "Return" sends the item back with drafts and a note. The clock keeps running.

**Duplicates and fraud**
- **BR-18 Ledger duplicates.** DNR-08's ledger and legacy-import checks run on every line ([02 §7.2.2] invariant 2). A confirmed duplicate is rejected `duplicate_of_ledger_record` and stops being a soft input to next-eligible dates ([02 §8.2]). For an unclaimed import the reviewer sees only the importing centre, type and date; the donor gets the DNR-07 claim prompt where [02 §8.4] allows.
- **BR-19 Cross-account detection.** GMA-08 owns, for both queues, the comparison of every evidence file and recorded document identifier with other accounts': identical file, near-identical image, same identifier from the same issuer, same title certificate or order. A hit holds every involved open item (`cross_account_check` here; held by a platform check in DNR-08), opens a pair review here and lists verified records involved; donors see only "Being checked". Reusing a document within one account is not a hit.
- **BR-20 Pair review.** A platform moderator who is no party records one outcome: `owner_identified` (the item of the person the document names returns to its queue; the others are rejected `name_mismatch`, or `suspected_forgery` if the document was altered); `same_person` (items held `merge_pending`, a USR-02 referral [00 §2.13 Duplicate account], continuation on the surviving account); `shared_document` (a document legitimately naming several donors: all return to their queues); `none_accepted` (all rejected with codes). Verified records found false follow BR-22.
- **BR-21 Forgery findings.** A `suspected_forgery` decision shows the donor only the generic explanation and the route of appeal against the decision (BR-23), raises an anti-gaming flag in GMA-03 [00 §2.9 Anti-gaming review], sets W-8 on the account's open items and lets the reviewer propose a sanction in USR-04; nothing is sanctioned automatically. From V1 it opens a TRS-03 case.
- **BR-22 Reversal for false evidence.** When a pair review, a forgery finding or a facility answer shows that a certificate-verified record's evidence (from either queue) is false, a platform moderator proposes `donation: verified → reversed` with the CFG-07 `record_change` code `false_evidence` (internal-only) and a statement, and another approves (BR-17). Effects are those of [02 §7.2.1] Reversed: recognition recomputed, awards revoked ([02 §12.1]), PUB-10 documents revoked, Notify donor [personal, T]; a verifying centre is told in DNR-08. Centre-recorded and imported records are never reversed here.
- **BR-23 Appeals against decisions.** A `suspected_forgery` rejection or a false-evidence reversal is a recognition exclusion after anti-gaming review, appealable under [02 §13.3] within `appeal.window_days` and decided within `appeal.decision_working_days` by a platform moderator who neither decided nor approved it. If upheld, a rejected line is reopened by `support_agent`, the only non-donor trigger [02 §7.2.1] allows (an automatic Task; Q-3), and goes to a different reviewer; a reversed record stays reversed ([02 §1.6] R-6) and the donor is invited to re-add the claim in GAM-01, flagged `after_appeal`. Other rejections are answered by resubmission.

**Commit, notices and accounts**
- **BR-24 Commit.** Submitting, or the second approval, commits all lines at once, each against its state at that moment ([02 §1.6] R-4); a line no longer `donation.pending_verification` is skipped and listed. Accepted lines become `donation.verified`, source certificate-verified, verified by the platform queue; accepted lines of a bulk item carry `bulk_claim`, so leaderboards wait for GMA-03 ([02 §7.5] C-6). SHD-05 recomputes recognition ([02 §7.5]) and RUL-02 next-eligible dates ([02 §8.2]); for a title claim GAM-06 records `faxriy_progress.awarded` with source `certificate_online`. GMA-08 never sets `replacement`, a case link, an event code or a credit, and never changes blood group, Rh or their confirmation level (DPR-01, DPR-05).
- **BR-25 Donor notices.** One decision notice per item [personal, T] in the GAM-01 template: lines verified, corrections, rejections with their CFG-07 texts (generic for internal-only codes) and the resubmission deadline, never a reviewer's name. A move or offer take that changes the expected date sends one notice; a breach one "taking longer" notice. Notices wait for the end of SHD-08 quiet hours although transactional ([00 §2.11 Quiet hours]), are never `health` class ([02 §7.2.2] invariant 9) and follow BR-27.
- **BR-26 Withdrawal, edits and resubmission.** A GAM-01 withdrawal (`donation: pending_verification → withdrawn`) removes the line; an item left empty closes `withdrawn_by_donor`; an open screen shows "This is no longer possible". A donor edit re-runs routing and checks, discards that line's draft and returns an item awaiting second approval to `in_review`. A resubmission within `donation.resubmit_window_days`, at most `donation.max_resubmissions` times, or a support reopen creates a new item showing the earlier decisions.
- **BR-27 Account conditions** ([02 §15.2]). `account.suspended` and `account.banned`: review continues; notices are held until `account.active`, then sent once as a summary ([02 §10.1.2] invariant 6). `account.pending_deletion`: no change. Executed deletion: the cascade withdraws pending lines, items close `account_cascade` and files are deleted with the account (ACC-06). `account.deceased` (V1): items held `account_deceased`, decided only on a USR-09 request for the family, without messages. Merge: items move to the surviving account and every check re-runs.
- **BR-28 Confidentiality.** Reviewers use donation facts only: they never transcribe, note or message medical content, see no deferral, result or screening data and change no medical attribute (PRV-02; Health Law 265-I Art. 45; [00 §5.1]). Files open only in S2 to S4, watermarked, without download, print or export ([00 §4.7 SG-8]); openings, number checks and decisions are audited ([00 §4.7 SG-13]).

| Parameter | Default | Who can change |
|---|---|---|
| `donation.verification_sla_working_days` | 5 platform working days [02 §16.5] | `platform_admin` through CFG-03, audited; co-owned with DNR-08 (OI-06) |
| `donation.verification_escalation_working_days` | 15 working days without a centre decision [02 §16.5] | As above |
| `donation.resubmit_window_days`; `donation.max_resubmissions` | 30 days; 2 [02 §16.5] | As above; applied by GAM-01 |
| `donation.platform_assignment_idle_hours` (proposed) | 8 hours | `platform_admin` through CFG-03, audited |
| `donation.platform_second_review_min_lines` (proposed) | 10 accepted lines | As above |
| `donation.facility_reply_wait_working_days` (proposed) | 5 platform working days | As above |
| `donation.number_check_max_attempts` (proposed) | 3 per item | As above |
| `appeal.window_days`; `appeal.decision_working_days` | [02 §16.11] | SAF-04; read here |
| `eligibility.age.min_years` [01 §4.1]; `interval.*` [01 §3.3]; `cap.*` [01 §3.4] | Rule profile | RUL-01; read for warnings |

The four new parameters are proposed for [02 §16.5] under OI-06. Seeded at MVP: the CFG-07 `evidence_review` and `record_change` families, the CTR-01 registry with facility contacts, and the section 9 templates.

## 7. Data

**A. Evidence item** (one per submission, title claim or pair review)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Item reference | Text | Yes | `EV-` and 8 digits, unique, never reused | Staff and support only |
| Kind | Enum | Yes | `single`, `bulk`, `title_claim`, `pair_review` | |
| Account; lines | References | Yes, except pair reviews (which reference items) | One account; `donation` records, `pending_verification` at entry | Personal |
| Route reason | Enum | Yes | BR-2 | Changed only by BR-3 |
| Named facility | CTR-01 reference, or free text up to 200 characters with an ISO 3166-1 country | Yes | Reviewer may link a registry entry (BR-3, BR-13) | |
| SLA start; due date; pauses | Timestamps | Yes | BR-4; Asia/Tashkent | |
| Work status; hold reason; closure cause | Enums | Yes; when held; when `done` | Section 5.4; holds `identity_level_needed`, `identity_under_review`, `cross_account_check`, `awaiting_facility_reply`, `merge_pending`, `account_deceased` | |
| Reviewer; taken at; last activity; recused reviewers | References; timestamps | When `in_review` | `platform_moderator`, never the account holder | Audited |
| Second approver; outcome; note | Reference; `approved`, `returned`; text up to 500 | Under BR-17 | Neither reviewer nor party | |
| Tags; flags | Text up to 60 each; set | No | Flags `resubmission`, `after_appeal`, `forgery_history` | Staff only |

**B. Line review** (one per line or title claim)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Evidence type | Enum | At decision | `donor_guvohnomasi`, `facility_certificate`, `release_certificate`, `foreign_record`, `title_certificate`, `not_evidence` | |
| Name on document | Surname, given name, patronymic, text up to 60 each | Surname and given name | Any script | Personal; reviewers only |
| Match level; number check | Enums; attempt count | Computed; optional | BR-10; `matches`, `does_not_match`, `not_comparable` with kind PINFL or document | The typed number is never stored |
| Document identifier | Text up to 40 and issuer | No | As printed | For BR-19; staff only |
| Corrections | Field, claimed value, new value | With `verified_with_corrections` | BR-13 | Shown to the donor |
| Basis evidence | Enum | At acceptance | `printed`, `as_declared`, `facility_type` | BR-14 |
| Warnings | Code, resolution, actor, time | Computed | BR-15 | Audited |
| Decision; code with catalogue version; staff note | Enum; CFG-07 code; text up to 500 | Decision and code yes | CFG-07 BR-8 for notes; no medical content | Donor sees the code's text unless internal-only |

**C. Facility contact:** facility (CTR-01), channel (`phone`, `email`, `telegram`), data disclosed (name, dates, types, identifier), asked at, answer (`record_confirmed`, `no_record`, `no_answer`, `refused`), answered at, note up to 300 characters; staff only.

**D. Pair review:** involved items and verified records, hit type (`identical_file`, `near_identical_image`, `same_document_identifier`, `same_title_certificate`), outcome (BR-20), code per item, note.

**E. Reversal proposal:** record, `false_evidence`, statement of 20 to 1,000 characters, proposer, approver, outcome (`approved`, `declined`), times.

Reference data: CTR-01 facilities (type, state, region, contacts), CFG-07 families, SHD-03 donation types, the CFG-03 holiday calendar, LOC-02 name matching, ISO 3166-1 countries, platform moderator assignments (ACC-07).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two reviewers take one item, or a centre decides an offer as a reviewer takes it | First commit wins; the other sees the current status ([02 §1.6] R-4); a centre decision closes the offer `decided_elsewhere` |
| E-2 | A line is withdrawn or edited during review or second approval | Withdrawn lines are skipped at commit; an edited line returns the item to `in_review` (BR-26) |
| E-3 | The issuer goes live during review | Item moves, drafts discarded; a decision committed first stands. During second approval, a pair review or a title claim it finishes here (BR-3) |
| E-4 | The named centre closes with items in its DNR-08 queue; or it re-opens within `centre.reopen_window_days` | Items arrive `facility_closed` with a new SLA start; re-opening counts as go-live (BR-3, BR-4) |
| E-5 | A submission names several facilities | Split into one item per facility (BR-1) |
| E-6 | A centre lets a moved item escalate again | It stays here for good (BR-3) |
| E-7 | One Donor guvohnomasi uploaded by two relatives with the same surname | Pair review; name and number checks identify the owner; the other is rejected `name_mismatch` (BR-20) |
| E-8 | The same file on two accounts of one person | `same_person`; USR-02 referral; items resume on the surviving account |
| E-9 | Certificate under a maiden name not yet on the profile | `partial`: accepted only with a number `matches`, otherwise `name_mismatch`, whose text invites adding the previous surname (DPR-01) and resubmitting |
| E-10 | Soviet-era Russian form, Karakalpak or a foreign language nobody on duty reads | Released with a "needs a reader" tag; still unread at the due date: `unreadable`, whose text asks for a clearer copy or a translation (Q-7) |
| E-11 | The document shows a blood group, test result or deferral stamp | Ignored and never transcribed; group and confirmation level unchanged (BR-24, BR-28) |
| E-12 | Date before `eligibility.age.min_years`, an impossible interval or more than the cap | W-1 to W-3; usually a misread year, corrected only when the document shows it (BR-13) |
| E-13 | A recent outside donation is verified | It becomes a hard input to next-eligible dates ([02 §8.2]) through RUL-02; nothing else here |
| E-14 | Free plasma claimed at a private plasma centre; immune plasma | Paid unless the document says free (BR-14) |
| E-15 | A Bedonor confirmation uploaded as evidence | PUB-10 check: duplicate, cross-account hit or forgery (BR-9) |
| E-16 | Phone-only account; identity review starts mid-review | Held, drafts kept, clock not started or paused (BR-6) |
| E-17 | The reviewer's role is revoked or blocked mid-review | Items return to `new` at once (BR-8) |
| E-18 | The reviewer's own claim, or a relative's | Own claims are never offered or decidable; for a relative the reviewer recuses (BR-7, BR-8) |
| E-19 | A title claim is decided at a desk (GAM-06 BR-12) while open here | Closes `decided_elsewhere`; no second decision |
| E-20 | Launch surge | No automatic decision; S6 shows the oldest item; `platform_admin` adds reviewers through USR-03 |
| E-21 | Admin Portal down or the reviewer's connection lost | Drafts saved on each change; nothing commits partly; the clock does not pause and S6 marks the outage |
| E-22 | Public holiday or moved working day | Platform working days of CFG-03 BR-22; due dates at 23:59 Asia/Tashkent |
| E-23 | A record verified after its leaderboard period closed | Counts by collection date ([02 §7.5] C-2); the period follows [02 §12.6] |
| E-24 | A CFG-06 switch stops new GAM-01 submissions; the donor's region is not launched | Items already here continue ([02 §1.6] R-7); the queue is national |
| E-25 | A facility later says it never issued a verified certificate | Reversal under BR-22; appeal against the decision under BR-23 |
| E-26 | Suspended, deleted, deceased (V1) or merged account | BR-27 |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Decision notice | Item commit (BR-24) | Donor | `personal` | T | Bot (linked chat), SMS fallback in GSM-7 Latin, inbox from V1 (NTF-04) | GAM-01 template; one per item; after quiet hours (BR-25) |
| Moved or taken by the platform | BR-3 move, BR-7 take of an offer, with a changed expected date | Donor | `personal` | T | As above | New expected date; names a centre only when it is connected |
| Taking longer | Breach (BR-5) | Donor | `personal` | T | As above | Once per item |
| Identity needed | BR-6 hold | Donor | `personal` | T | As above | Once per account; link to ACC-03 |
| Facility check | BR-16 contact logged | Donor | `personal` | T | As above | Facility named; data shared listed (ZRU-547 Art. 31) |
| Record reversed | BR-22 commit | Donor | `personal` | T | As above | SHD-05 template; generic reason; route of appeal against the decision |
| Title claim outcome; `appeal` messages | BR-24; `appeal` transitions | Donor | `personal` | T | GAM-06; SAF-04 | Owned there |
| Breach; second approval; pair review; returned item | BR-5, BR-17, BR-19, BR-17 | Reviewer and `platform_admin`; other platform moderators | — | Task | Admin Portal; Telegram notice if linked | |
| Offer taken; item moved in; record reversed | BR-7, BR-3, BR-22 | The centre's DNR-08 reviewers | — | Notice | DNR-08 | |
| Anti-gaming flag | BR-21 | GMA-03 queue | — | Task | Admin Portal | |

[00 §5.1] MS-1 to MS-8 apply: nothing reaches a dormant or foreign-marked number (MS-5), cascades override (MS-6) and bot messages carry the official-handle footer. Facility contacts (BR-16) are made by the reviewer outside Bedonor's messaging.

**Calls:** SHD-05, DNR-08 (duplicate checks, queue moves), GAM-01 (items, templates), GAM-06, LOC-02, CTR-01, ACC-03, DPR-01, PUB-10, GMA-03, USR-02, USR-04, CFG-03, CFG-07, NTF-01, NTF-03, PRV-03. **Called by:** GAM-01, DNR-08, GAM-06, CTR-02 (go-live, closure), USR-02, ACC-06, USR-06, SAF-04; from V1 RPT-03, GMA-04, TRS-03, CTR-03, USR-09, OPS-01.

## 10. Permissions and privacy

- **Rights:** section 3; [00 §4.7] SG-2, SG-3, SG-6, SG-8, SG-9 (a support reopen is recorded as acting on the donor's behalf) and SG-13. Files and pair details are seen only by platform moderators working the item, its second approver or the appeal against its decision; `platform_admin` and `support_agent` never open files; centres see only the status of their own items.
- **Legal basis** ([00 §5.4] LC-8):

| Data | Class | Legal basis (Personal Data Law ZRU-547 (2019)) | Operator (`OD-14` default) |
|---|---|---|---|
| Lines, decisions, corrections, codes | Personal; a donation fact states no health status | Ordinary-data consent covering recognition (PRV-01) and the GAM-01 evidence declaration | Platform operator |
| Evidence files | Personal; incidental medical content is health data (ZRU-547 Art. 25), never extracted | GAM-01 evidence declaration; consent form for incidental health content per `OD-09` (Q-5) | Platform operator |
| Name on document, number-check result, document identifier | Personal | As lines; the typed number is not stored | Platform operator |
| Cross-account and pair-review data | Personal, several accounts | Platform terms and consent covering fraud prevention (PRA-01, PRV-01) | Platform operator |
| Facility contact log | Personal, disclosed to the issuing facility | GAM-01 declaration covering the check (Q-6); minimum data; transfer notice (ZRU-547 Art. 31) | Platform operator; the facility for its own records |

- **Retention:** accepted files and line reviews while the account exists, because RPT-03 and GMA-04 re-check pre-platform history from V1; files of rejected and withdrawn lines deleted when the resubmission window closes unused (proposed with GAM-01; PRV-04 from V1); files and pair data behind `suspected_forgery` or `false_evidence` kept as fraud-prevention data until no appeal against the decision can still be lodged or decided and then as PRV-04 sets, never deleted automatically before (Q-8); deletion and death follow [02 §15.2] and ACC-06.
- **Audit** (PRV-03; [02 §1.6] R-2): takes, releases, lapses and recusals; file openings; number checks; warning resolutions; decisions with code versions; corrections; second approvals and returns; holds and moves; facility contacts; pair outcomes; reversal proposals and approvals; support reopens; reads of S6 and S7.

## 11. Localization and regional notes

- Documents arrive in Uzbek Latin (old and 2026 spellings), Uzbek Cyrillic, Russian (including Soviet-era forms), Karakalpak and foreign languages; reviewers transcribe names as printed and LOC-02 matches across scripts, Russian romanisation (Kh for X), vowel shifts and dropped apostrophes ([03 §8]; [03 U9], [03 U10]).
- Names follow Familiya Ism Otasining ismi; surname endings follow sex (-ov, -ova), maiden names are common, and patronymics may be absent or in either style and are never parsed [03 §8].
- Dates are entered and shown as DD.MM.YYYY whatever the document's format; all times Asia/Tashkent [03 §9].
- Facilities are linked to their CTR-01 entry, never inferred from a regional capital (the station of Toshkent viloyati is in Chirchiq, [03 §3]); regions use the names and ISO codes of [03 §3].
- The number check reads a 14-digit PINFL or a passport or ID card number of 2 letters and 7 digits; foreigners are keyed on their document number [03 §4].
- Staff screens in uz-Latn, uz-Cyrl, ru and en (LOC-01); donor notices in the donor's language and script, SMS in GSM-7 Latin ([00 §5.1] MS-4); Karakalpak and donor English from V1 (LOC-04).

## 12. Analytics and success metrics

Events (no names, numbers or file content): `evidence_item_entered` (kind, route reason, lines, facility region), `evidence_item_taken` (next or chosen, waiting time), `evidence_item_released` (release, lapse, recusal, tag), `evidence_item_held` (reason), `evidence_item_moved` (direction, reason), `evidence_line_decided` (decision, code, warnings, match level, number check used, evidence type, working days), `evidence_second_approval` (approved or returned), `evidence_cross_account_hit` (hit type, outcome), `evidence_facility_contact` (answer), `evidence_reversal` (proposed, approved), `evidence_sla_breached`.

| KPI | Target |
|---|---|
| Items decided by their due date | At least 90% |
| Median platform working days to decision | 3 or fewer (proposed) |
| Oldest open item | Never older than twice `donation.verification_sla_working_days` |
| `other` among rejections | Under 10% from month 3 |
| Platform-verified records reversed within 12 months | Under 1% |
| Appeals against decisions upheld; second-approval returns | Tracked; alert above 20% and 10% (proposed) |
| Items handed to centres as regions launch | Tracked per region |

## 13. Acceptance criteria

Accounts are at `identity_level.level_1` and `account.active` unless stated; "SLA" means `donation.verification_sla_working_days` platform working days.

1. **AC-1 (BR-1, BR-2, BR-4, BR-24)** Given a bulk claim naming a `centre.listed` station, when submitted, then one `facility_not_connected` item is due at 23:59 on the SLA-th platform working day after the upload; when six lines are accepted and one rejected `unreadable`, then six records are `donation.verified` with `bulk_claim` and one is `donation.rejected`.
2. **AC-2 (BR-2, BR-7, E-1)** Given a claim naming a `centre.suspended` centre, then no item exists here until its DNR-08 item passes `donation.verification_escalation_working_days` and is offered; a reviewer's take removes it from DNR-08 and tells the centre; if the centre decided first, "Take" shows the current status.
3. **AC-3 (BR-3, E-3, E-6)** Given items naming station X in `new`, `in_review` and `awaiting_second_approval`, when X enters `centre.active`, then the first two move to X's DNR-08 queue still `donation.pending_verification`, the reviewer is told and the third stays; an item escalated from X never moves back to X.
4. **AC-4 (BR-4, BR-5, E-22)** Given an upload on the working day before a public holiday, then the holiday is not counted; when the due date passes, then the item is red, the reviewer and `platform_admin` get a Task, the donor gets one "taking longer" notice and every line stays `donation.pending_verification`.
5. **AC-5 (BR-6, E-16)** Given an `identity_level.level_0` account, then its item is held `identity_level_needed` without a due date and the donor is told once; at level 1 the clock starts; under `identity_level.under_review` items are held, drafts kept and the clock paused.
6. **AC-6 (BR-7, BR-8, E-17, E-18)** "Take next" returns the earliest due eligible item, never the reviewer's own; after `donation.platform_assignment_idle_hours` idle the item returns to `new` with drafts marked by author; a revoked reviewer's items return at once; a recused reviewer is never offered the item again.
7. **AC-7 (BR-10, E-9)** Given the profile "Karimova Gulnora" with previous surname "Rahimova" and a document reading "Рахимова Гулнора", then the level is `previous_surname`, acceptance is allowed and the surname is marked used; "Rahimova Nodira" gives `partial`, acceptable only with a number `matches`; an unrelated name allows only `name_mismatch`.
8. **AC-8 (BR-11)** When a printed PINFL is typed, then only the result shows, never a stored number, and the typed value is not kept; an attempt beyond `donation.number_check_max_attempts` is refused; a PINFL `does_not_match` disables acceptance.
9. **AC-9 (BR-12, BR-13)** Given a line claimed as "erythrocytes", then submitting is disabled until RC1 or RC2 is set; AUT is never offered; a corrected date after the upload is refused; the notice shows claimed and corrected values; `no_centre_record` is unavailable without a "no such record" contact answer.
10. **AC-10 (BR-14, E-14)** A free plasma claim at a private plasma centre without a printed basis can be accepted only as paid; "meal compensation" printed on a whole-blood certificate keeps it free; elsewhere, no printed basis records "basis as declared".
11. **AC-11 (BR-15, E-12)** W-1, W-2, W-3 and W-7 need a "Checked" tick before acceptance; W-4 needs a duplicate rejection or "not the same donation" with a note; "Accept all clean lines" skips lines with open warnings.
12. **AC-12 (BR-16)** A logged contact with a station in Uzbekistan records channel, data disclosed and answer and sends the donor the facility-check notice; without an answer the item returns to `new` after `donation.facility_reply_wait_working_days`; `facility_abroad` items have no contact action.
13. **AC-13 (BR-17)** An accepted title claim, an item with at least `donation.platform_second_review_min_lines` accepted lines or an item with W-8 commits only after another platform moderator approves; the reviewer cannot approve their own item; "Return" restores drafts and the clock keeps running.
14. **AC-14 (BR-18, E-15)** A line rejected `duplicate_of_ledger_record` stops being a soft input to next-eligible dates; for an unclaimed-import match the reviewer sees only centre, type and date; a Bedonor confirmation of another account opens a pair review.
15. **AC-15 (BR-19, BR-20, E-7, E-8)** Given one file on two accounts, one item in DNR-08, then both are held, a pair review opens and both donors see "Being checked"; `owner_identified` returns the owner's item to its queue and rejects the other; `same_person` holds both `merge_pending` and refers them to USR-02.
16. **AC-16 (BR-21)** After a `suspected_forgery` rejection the donor sees only the generic text and the route of appeal against the decision, GMA-03 has a flag, the account's other open items show W-8, and no sanction exists unless applied in USR-04.
17. **AC-17 (BR-22, E-25)** When a reversal of a certificate-verified record is proposed and another platform moderator approves, then the record is `donation.reversed` with `false_evidence`, dependent awards are revoked, its PUB-10 documents show as invalid and the donor is told neutrally; centre-recorded records offer no reversal.
18. **AC-18 (BR-23)** An upheld appeal against a forgery rejection, decided by a platform moderator who neither decided nor approved it, creates a `support_agent` reopen Task and the original reviewer cannot take the new item; an `unreadable` rejection offers resubmission only.
19. **AC-19 (BR-24, BR-26, E-2)** Given one of five lines withdrawn as the reviewer submits, then four commit and the fifth is listed as skipped; no line commits twice; an edit during second approval returns the item to `in_review`.
20. **AC-20 (BR-24, E-11)** A verified line carries source certificate-verified and no `replacement` flag, case link, event code or credit, and the donor's blood group and confirmation level are unchanged although the document shows a group.
21. **AC-21 (BR-25, BR-27)** Given SHD-08 quiet hours that cover 02:00, a decision committed at 02:00 is notified when they end; in `account.suspended` notices are held and sent once as a summary on return to `account.active`; nothing reaches an `account.deceased` account (V1).
22. **AC-22 (BR-26, BR-27, E-26)** After an executed deletion, pending lines are `donation.withdrawn`, items are `done` with cause `account_cascade` and files are deleted; after a merge, items sit on the surviving account and every check has re-run.
23. **AC-23 (BR-9, BR-28)** No field accepts medical content; S2 offers no download or print, is watermarked and audits each opening; `support_agent` (S7) and `platform_admin` (S1, S6) never see files; a deferred-attendance document allows only `donation_not_shown`.
24. **AC-24 (BR-1, BR-3, BR-4, E-4, E-5, E-19)** Given station X closes with two items in its DNR-08 queue, then both arrive `facility_closed` with a new SLA start, and they move back if X re-opens within `centre.reopen_window_days`; a submission naming two facilities becomes two items; a title claim decided at a desk while open here is `done` with cause `decided_elsewhere` and cannot be decided again.
25. **AC-25 (BR-4, BR-8, E-10, E-13, E-20, E-21, E-23, E-24)** Given a surge, an outage or an item tagged "needs a reader" past its due date, then no line changes state without a reviewer's commit and S6 shows the oldest item and the outage period; a lost connection keeps drafts and commits nothing partly; a CFG-06 switch stopping GAM-01 submissions leaves open items decidable; a verified recent outside donation is recomputed by RUL-02 as a hard input; a record verified after its leaderboard period closed counts by collection date under [02 §12.6].

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| OI-06 | BR-4, BR-8, BR-11, BR-16, BR-17 | Section 16.5 timers; four new parameters proposed | SHD-05, DNR-08, GMA-08, DNR-07 with PRV-04 | Parameters through CFG-03 |
| OI-18 | BR-6 | Level 1 (rule C-5; section 8.4) | ACC-03 and ACC-07 | Read from ACC-03 |
| `OD-03` | BR-14 | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | `paid` flag set from evidence |
| `OD-04` | BR-14 | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Facility type from CTR-01 |
| `OD-09` | Section 10 (incidental health content) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | GAM-01 declaration text (Q-5) |
| `OD-12` | BR-23 | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` parameters |
| `OD-14` | Section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-54 | Which verified history counts (not the decision itself) | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | Ministry of Health | Counting in [02 §7.5]; GMA-08 verifies whatever the evidence shows |

1. **Q-1 Work status.** Items carry a work status attribute (section 5.4) rather than a machine of [02]. Recommended: keep it an attribute, like a Task. Owner: owner of [02].
2. **Q-2 Phone-only accounts.** BR-6 holds their items. Recommended: GAM-01 asks for identity level 1 before an upload that routes here. Owner: GAM-01 with ACC-03.
3. **Q-3 Upheld appeal against a forgery rejection.** [02 §7.2.1] lets only `donor` and `support_agent` reopen a rejection. Recommended: keep the automatic support Task, or add the reviewer of the appeal against the decision as a trigger. Owner: owner of [02].
4. **Q-4 Second approval.** Threshold and triggers of BR-17 are proposals, not acts. Recommended: keep them and review after three months of S6 data. Owner: product with the platform operator.
5. **Q-5 Incidental health content in uploads.** Under the `OD-09` default, health-data consent is taken at the desk or via OneID, while files may show results or groups. Recommended: the GAM-01 declaration asks donors to cover medical entries and states that only donation facts are used. Owner: legal.
6. **Q-6 Facility checks.** BR-16 needs the GAM-01 declaration to cover a check with the issuer; contacts abroad are excluded as cross-border transfers. Recommended: confirm the wording and the exclusion. Owner: legal with the State Personalization Center.
7. **Q-7 Texts.** The CFG-07 explanation of `unreadable` should ask for a clearer copy or a translation, and that of `name_mismatch` should mention previous surnames. Owner: CFG-07.
8. **Q-8 Forgery evidence before PRV-04.** Files behind `suspected_forgery` and `false_evidence` are kept with no automatic deletion until PRV-04 (V1) sets a period. Recommended: list them in the draft retention register now. Owner: `compliance_officer` with PRV-04.
