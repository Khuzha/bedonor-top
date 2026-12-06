# USR-02 — Identity review and duplicate merge

| Field | Value |
|---|---|
| Feature ID | USR-02 |
| Portal | Admin Portal |
| Area | User Administration and Support |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-03, SAF-03 |
| Related | OPS-04 (V1) depends on this feature. Interacts with ACC-01, ACC-02, ACC-05, ACC-06, ACC-07, ACC-08, DPR-01, DPR-03, DPR-08, DNR-01, DNR-07, DNR-08, DNR-09, GMA-03, GMA-08, GAM-02, GAM-03, GAM-05, GAM-06, GAM-07, SHD-04, SHD-05, SHD-06, RSP-01, RSP-03, RSP-06, APT-01, APT-02, APT-07, RUL-02, MOD-01, BOT-01, BOT-02, BOT-04, SAF-02, SAF-04, TRS-01, USR-01, USR-03, USR-04, USR-06, PRV-01, PRV-02, PRV-03, PRA-01, PRA-03, PUB-10, CFG-03, CFG-07, LOC-01, LOC-02, NTF-01, NTF-02, NTF-03; V1: ACC-04, ACC-09, DPR-09, GRW-02, GMA-04, RPT-03, TRS-03, USR-09, PRV-04, PRA-02, OPS-01 |

## 1. Summary

USR-02 is the identity review queue of the Admin Portal, where a platform administrator [00 P9] decides who an account belongs to whenever the platform or its staff find a conflict. Cases arrive from the binding check (a PINFL, or a foreigner's document number, declared on a second account: ACC-03 with SAF-03), from the desk (a document that contradicts the account: DNR-01 with DPR-01), from the adult-account rule (ACC-01), from centre staff, evidence reviewers, moderators and support (suspected duplicates and impersonation) and from legacy imports. The reviewer compares the accounts side by side, asks the holder for a desk document check, a document photo or proof of control of both accounts, and records one coded outcome: the identity stands, is corrected, or a binding is removed or transferred; or the accounts are one person and are merged [00 §2.13 Merge]. In a merge both holders are told, a dispute window runs, records move to the surviving account under fixed precedence, duplicates are reversed, recognition is recomputed and the merge stays reversible for a set period ([02 §10.1], [02 §15.2]). The feature enforces "one verified person, one account" ([02 §8.4.2] invariant 1; [02 §10.1.2] invariant 1), on which the verified ledger, Faxriy counting and every recognition mechanic rest, while reviewers never see medical content. DonorSearch verifies certificates by hand and keeps previous surnames so that maiden-name certificates still match; Vitalant allows "one account per individual only; non-transferable" (research: donorsearch §2.2-2.3; gamification §2.1). Bedonor adds the PINFL person key [03 §4], document checks at the desk under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12, and notified, reversible merges.

## 2. Goals and non-goals

**Goals**
- G1 Timely: at least 90% of cases reach a decision or an information request by their due date (BR-4); no case waits on the platform longer than twice its SLA.
- G2 Safe: no merge executes without the evidence of BR-14; fewer than 1 in 200 executed merges are reversed because the accounts were two people; reviewers never see medical content (BR-3).
- G3 Complete: after every execution each record of the merged account is on the survivor or reversed with a code (BR-22); no key is ever bound to two accounts.
- G4 Fair: at least 95% of proposals delivered to a channel of every account that has a verified destination (BR-18); every dispute handled by a person as a priority case.
- G5 Low friction: median of 3 platform working days or fewer from a `binding_conflict` case to its decision or proposal (proposed).

**Non-goals** (owner in brackets)
- Detecting duplicates, its signals, rate limits and blocklists (SAF-03; TRS-03 from V1); entering, validating and gating PINFL and documents and the "We are checking your identity" banner (ACC-03); OneID and MyID (ACC-04, V1).
- Recovery, phone change, dormant numbers, step-up and sessions (ACC-05); Telegram linking (ACC-02, BOT-01); the sign-in page of a merged number (ACC-01 BR-10); deletion, correction requests and closure (ACC-06).
- Profile fields, their sources and group conflicts (DPR-01); check-in and the desk check screen (DNR-01); the staff donor record and raising suspected duplicates (DNR-09); claims of unclaimed imports (DNR-07) and import tooling (OPS-04, V1); duplicates among centre records with no account (DNR-01, DNR-07).
- Evidence review (DNR-08, GMA-08); anti-gaming review (GMA-03); sanctions and fraud cases (USR-04, SAF-04; TRS-03, V1); the user directory and support console (USR-01, USR-06); death (USR-09, V1).
- Computing recognition, eligibility and matching (GAM-02 to GAM-07, RUL-02, RSP-01); request, pledge and plan rules beyond the merge cascade (SHD-04, RSP-03, APT-02, APT-07).
- Self-service merging, automatic merges and any biometric comparison: none without a new PRD.

## 3. Users and roles

| Role | In USR-02 | Matrix |
|---|---|---|
| `platform_admin` [00 P9] | Takes cases, compares, requests information, decides, proposes merges, gives second approvals on colleagues' items, withdraws proposals, reverses merges | [00 §4.6 M43] full |
| `platform_moderator` [00 P10] | Refers cases from TRS-01, GMA-03 and GMA-08; reads case summaries and outcomes without document photos or full numbers; takes any sanction decision a finding suggests (USR-04) | M43 read; M44, M53 |
| `support_agent` [00 P10] | Refers holder requests and reports; reads the support card (S8); records a dispute or reversal request on a holder's behalf after a code check ([00 §4.7 SG-9]); never sees photos or full numbers | M43 read; M42 full |
| `compliance_officer` | Reads cases and audit; opens photos only with a recorded purpose; receives age referrals for ACC-06 closure; handles data-subject requests that touch a case (PRA-02, V1) | M43 read; M57, M58 |
| Centre staff with M16 rights (`centre_registrar`, `centre_physician`, `centre_moderator`, `centre_coordinator`, `centre_admin`) [00 P6, P8] | Raise suspected duplicates from the staff donor record (DNR-09 BR-27; note M43); registrars perform requested desk checks (DNR-01); physicians resolve group conflicts a merge opens (DPR-01 BR-21); `centre_admin` receives the ACC-07 BR-14 Tasks and re-invites staff whose roles a merge revoked (ACC-08) | M16 |
| Holder (`donor`, `requester`) [00 P1, P2, P3, P4] | Is told, answers information requests, proves control of both accounts, chooses the account to keep where BR-15 allows, confirms or disputes a proposal, asks support for a reversal | Own account, [00 §4.1] rule 9 |
| `super_admin` | Receives the "No second approver available" Task (ACC-07 BR-21); no case rights | — |
| `system` | Opens and joins cases, computes comparisons, keeps clocks, executes merges and cascades, sends notices | — |

A platform administrator never works or approves a case naming an account they hold ([00 §4.7 SG-2]; ACC-07 BR-19). `regional_coordinator`, `platform_analyst`, `centre_nurse`, `centre_lab`, `centre_inventory` and hospital roles have no rights here.

## 4. User stories

1. As a donor who lost my SIM card and registered again [00 P1], I want my earlier donations moved to the account I use now, so that my history, tier and Faxriy path continue.
2. As a regular donor with a bot account and a web account [00 P2], I want to combine them by confirming from both, without a centre visit.
3. As a person whose PINFL someone else declared, I want the binding given to me once I show my document, and the other account stopped from using it.
4. As a relative who typed my father's PINFL into my own account by mistake [00 P3], I want the mistake fixed without being treated as a fraudster.
5. As a platform administrator [00 P9], I want the accounts side by side with computed matches and a preview of every effect, so that I never merge two people or lose a record.
6. As a desk registrar [00 P6], I want to report a suspected duplicate and do the document check the platform asks for during a normal check-in.
7. As a station director [00 P8], I want a staff member whose identity is under review handled first, so that the desk is not short of people.
8. Unhappy: as a holder who receives a merge notice about an account that is not mine, I want to stop it with one tap and be heard by a person.
9. Unhappy: as a holder whose accounts were merged with someone else's, I want the merge reversed and my records returned.

## 5. How it works

### 5.1 Entry points
- Admin Portal › Users › Identity review (S1); Admin Portal Tasks (new priority case, SLA breach, second approval, dispute, execution waiting or failed) with a Telegram notice when the staff chat is linked (NTF-01); "Identity review" on the USR-01 user record.
- Automatic cases from ACC-03 with SAF-03, DNR-01 with DPR-01, ACC-01 and DNR-07, and from V1 ACC-04 and OPS-04; referrals from DNR-09, GMA-08, GMA-03, TRS-01 and the support console (USR-06) (BR-1).
- Holders: the ACC-03 banner and the notices of section 9 open S7 on the web and in the mini app (BOT-04); bot buttons (BOT-02); the support chat and phone (USR-06); the desk of any connected centre for a document check (DNR-01).

### 5.2 Main flow
A donor [00 P1] registered in the bot last year: account A, PINFL declared, `identity_level.level_1` with `desk_checked`, two centre-recorded donations. He lost his SIM card and registered on the web with a new number: account B, `identity_level.level_0`.

1. To pledge, he enters his PINFL in B (ACC-03). The binding check finds it bound to A: `identity_level: level_0 → under_review` on B with `pinfl_or_document_already_bound` (SAF-03; [02 §8.4.1]), and ACC-03 shows B "We are checking your identity". A `binding_conflict` case opens with its due date (BR-1, BR-4).
2. A platform administrator presses "Take next" (BR-5). S2 shows A and B: names `exact` in both scripts, same date of birth and sex; A's number `phone_verification.dormant` and its Telegram link `broken`; B's number verified; A holds centre-recorded records, shown as counts only.
3. BR-14 (a) and (b) hold. BR-15 makes B the survivor because A has no usable sign-in route. Control of A cannot be shown, and a document photo is not enough because A holds centre-recorded records (BR-14 (c)), so the reviewer requests a desk check (BR-7, BR-9). B is told [personal, T] with the nearest connected centres.
4. At his next visit the registrar sees the request at check-in, compares his document with B and records the check (DNR-01). The case returns to the reviewer.
5. In S3 the preview shows A's records moving to B, no plan conflicts, and the recognition lines of GAM-02 and GAM-06. Because A holds centre-recorded records, a second administrator approves (BR-17). The binding then moves to B (`identity_level: under_review → level_1` with `desk_checked`; A `level_1 → under_review`, BR-16), `merge_proposed` is set on both, both are told on every verified destination and `account.merge_dispute_days` starts (BR-18).
6. `account.merge_reminder_days` before the end, B, which has not confirmed, is reminded once. Nobody disputes.
7. At 23:59 Asia/Tashkent on the last day the system executes (BR-21 to BR-28): `account: active → merged` on A, records move to B, recognition is recomputed, A's bindings end and both accounts get the completion notice; A's recording centres see "Merged into" (DNR-09). The case closes `same_person` with the merge executed, and `account.merge_reversal_days` starts.

### 5.3 Alternative flows
- **A. Control of both.** A donor with a bot account and a web account confirms from both (a sign-in, or a one-time code sent to the other account's verified destination, BR-7). No desk visit is needed, and without centre-recorded records or roles one administrator decides (BR-17).
- **B. Different people.** A relative declared the patient's PINFL on her own account: the reviewer removes it (`binding_removed`), she returns to `identity_level.level_0` with a non-accusatory notice and the rightful holder gets the misuse notice (BR-12). A staff-raised pair is closed `not_duplicate` and DNR-09 shows "Not a duplicate".
- **C. Impersonation.** The bound account is not the key's owner: the claimant shows the document at a desk and the reviewer transfers the binding (`binding_transferred`) with a second approver (BR-11, BR-17); the reviewer may refer the other account to TRS-01 for a sanction decision (USR-04).
- **D. Desk mismatch.** A registrar recorded a different PINFL, name or date of birth (DPR-01 BR-12). The reviewer confirms the declared identity, applies the desk values, corrects the binding to the document's key or removes it (BR-10).
- **E. Age check.** A date of birth below `eligibility.age.min_years` [01 §4.1] (ACC-01 BR-15): an adult's document clears the flag; a minor, or no adult document, goes to the `compliance_officer` (BR-13).
- **F. Claim route.** The other side is a centre-only record or an unclaimed import: no merge; the holder is shown the DNR-07 claim prompt (BR-10).
- **G. Dispute.** A holder taps "This is not right" in the window: the proposal stops, every account is told and the case returns as a priority (BR-19).
- **H. Withdrawal or waiting.** New evidence leads the reviewer to withdraw a proposal, or an account condition holds execution (BR-20).
- **I. Staff account.** A staff member's account under review cannot use its roles (ACC-07 BR-14): the case is a priority (BR-4) and the role-holding account survives a merge (BR-15).
- **J. Reversal.** Within `account.merge_reversal_days`, evidence that the accounts were two people reverses the merge with a second approver (BR-29, BR-30).
- **K. Referrals and more than two accounts.** GMA-08 `same_person`, GMA-03 wrongly claimed imports, TRS-01 impersonation reports, DNR-07 import conflicts and support requests open or join cases; all accounts found to be one person join one case and one proposal with a single survivor (BR-2).

### 5.4 States and transitions
USR-02 owns no machine and adds no state or transition ([00 §5.5] RF-3). It commits or causes these, with reason codes from CFG-07:

| Transition or flag | When in USR-02 | Actor | Side effects |
|---|---|---|---|
| `identity_level: under_review → level_0, level_1, level_2` | A decision (BR-10 to BR-13); the binding moving at a proposal (BR-16) | `platform_admin` | Gated actions recomputed ([02 §8.4.2] invariant 8); Notify holder [personal, T] |
| `identity_level: level_1, level_2 → under_review` | A binding removed or transferred from a bound account (BR-11) or moved away at a proposal (BR-16) | `system`, at the decision (`identity_disputed` or `pinfl_or_document_already_bound`) | As above ([02 §8.4.2] invariant 3) |
| Flag `account.identity_review` cleared | Decision on a `details_conflict` or `age_check` case | `platform_admin` | Waiting actions resume ([02 §10.2.3]) |
| Flag `account.merge_proposed` set; cleared | Proposal in effect (BR-18); dispute, withdrawal or execution | `platform_admin`; holder (dispute); `system` | Notify every account on all verified channels [personal, T] |
| `account: active, locked → merged` | End of the dispute window (BR-21) | `system` | [02 §15.2] merge column, as BR-22 to BR-28 detail |
| `account: merged → active` | Approved reversal (BR-29) | `platform_admin` and a second approver | Records split back (BR-30); Notify [personal, T] |
| `donation: verified → reversed` | Same-date duplicate at execution (BR-23); code `duplicate_record` | `system` | [02 §7.2.1] Reversed |
| `pledge: → released`; `appointment: → cancelled_by_centre`; `walk_in_intent: → cancelled`; `request: → closed`; `role_assignment: → revoked`; `badge_award: → revoked`; `phone_verification: → detached`; `telegram_link` → `not_linked` | Execution (BR-25 to BR-28) | `system` | Reasons `duplicate_merged`, `merged_into_live_request`, `recomputed_after_merge` ([02 §15.2], [02 §15.3]) |

Each case also carries a work status, an operational attribute like a Task rather than a lifecycle state (Q-1):

| Work status | Meaning | Next | Trigger |
|---|---|---|---|
| `new` | In the pool, including released and returned cases | `in_review`, `done` | reviewer; `system` |
| `in_review` | Assigned to one reviewer | `new`, `awaiting_information`, `awaiting_second_approval`, `in_window`, `waiting`, `done` | reviewer; `system` |
| `awaiting_information` | An information request is open (BR-7) | `in_review` (answer or end of the wait) | holder; `system` |
| `awaiting_second_approval` | A proposal or decision waits for a second administrator (BR-17) | `in_window`, `done`, `in_review` (returned) | second approver |
| `in_window` | Merge proposed; dispute window running | `done`, `in_review` (dispute, withdrawal), `waiting` | holder; reviewer; `system` |
| `waiting` | Execution blocked by an account condition (BR-20) | `in_review`, `in_window`, `done` | `system` |
| `done` | Closed with one outcome (BR-10) | None; new evidence opens a new case (BR-2) | `system` |

### 5.5 Screens and key UI elements
- **S1 Identity review queue.** Tabs "To review", "Mine", "Awaiting information", "Second approval", "In window", "Waiting", "Closed". Columns: case reference, type, priority, accounts (display name, masked number), identity states, source, waiting time, due date (amber on its last working day, red when breached), flags (staff account, under-age, centre records involved, sanction in force, disputed). Actions "Take next", "Take", "Assign to". Empty: "No identity cases." Error: "The queue could not load. No decision was lost." with "Try again".
- **S2 Case review.** One column per account and per evidence source (desk check, photo, import row): account state, creation date, source tag, identity level and its source, `desk_checked` (centre, date), PINFL and document masked with a computed "Same" or "Different", names in both scripts with the LOC-02 match level, previous surnames, date of birth and declared sex with "Same" or "Different", region, phone binding and Telegram link states, roles (keys and scopes), sanctions in force, consent summary, counts (verified donations by source, pending self-reports, live requests, open pledge visits, future plans, case links), "Other centre-held records: yes or no" (attendances without a donation, deferrals, reactions and results combined, never their kind or number), "Centre medical attributes differ: yes or no" without values, SAF-03 signals, referral notes. Actions "Request information", "Decide", "Propose merge", "Reveal number", "Recuse", "Release". Drafts save on every change; "This is no longer possible" appears when the case changed underneath ([02 §1.6] R-4).
- **S3 Merge proposal.** The survivor with its BR-15 step and, where allowed, an override with a reason; the BR-14 checklist with the evidence relied on; the preview: records that move by kind, with centre-held medical records as the single line "Centre-held records move with the account", plan conflicts and their results, ledger duplicates to reverse, same-date centre-recorded pairs to refer, a medical-attribute conflict to open (no values), request pairs to confirm (BR-25), roles to revoke, sanctions carried, consent result per key, recognition lines (GAM-02, GAM-06, GAM-07), the notices in each holder's language; the second-approval indicator. "Propose" or "Send for approval".
- **S4 Second approval.** S2 and S3 read-only; "Approve" with step-up, "Return" with a note.
- **S5 Merges.** Proposals in window with countdown, delivery per channel, confirmations and disputes; executed merges with the reversal deadline. Actions "Withdraw proposal" with a reason, "Start reversal".
- **S6 Reversal.** Grounds and evidence; a split preview (records by origin tag, records created after the merge with an assignment field, reversed duplicates to restore); approval.
- **S7 Holder page** (web and mini app, behind sign-in). "We are checking your identity": what is paused and what continues, the open asks with their deadline (find a centre for a document check, upload a document photo, confirm your other account, add your PINFL in your other account, choose the account to keep, explain a difference) and the support route. During a proposal: the accounts by masked number and creation date, the account to be kept, the execution date, what moves, "Confirm" and "This is not right" with a reason picker. Input is kept on errors.
- **S8 Support card** (USR-06). Type, status, asks and deadlines, proposal dates, "Record dispute for holder" and "Request reversal for holder" after a one-time code to the account's verified destination; no photos and no full numbers.

Where holders act at MVP:

| Action | Web | Telegram bot | Mini app | SMS | Desk | Support |
|---|---|---|---|---|---|---|
| See status and asks | S7 | Notice with "Open" | S7 | Notice with a link | Check-in flag only (DNR-01) | Read from S8 |
| Document check | — | — | — | — | Any connected centre (DNR-01) | Names nearby centres |
| Upload a document photo | Yes | No; "Open" leads to the mini app | Yes | No | — | No |
| Confirm the other account | Sign in to it, or enter a code sent to it | Code arrives in the linked chat | Yes | Code arrives by SMS | — | Never handles codes |
| Confirm or dispute a proposal | Yes | Buttons (BOT-02) | Yes | Link | — | Dispute on behalf after a code check |
| Ask for a reversal | — | — | — | — | Staff referral (DNR-09) | Yes |

## 6. Business rules

**Intake**
- **BR-1 Case types.** Each case has one type:

| Type | Raised by | Trigger | Identity effect, set by the source | Priority |
|---|---|---|---|---|
| `binding_conflict` | `system` for ACC-03 and SAF-03 | A PINFL, or a foreigner's document number, declared or desk-recorded on an account is bound to another | Claimant `→ under_review` (`pinfl_or_document_already_bound`) | Normal |
| `details_conflict` | `system` for DNR-01 with DPR-01 BR-12, ACC-03 and, from V1, ACC-04 | A different PINFL or an unexplained name at the desk; a different date of birth or sex at the desk; state data differing (V1) | `→ under_review` (`identity_details_mismatch`) for a key or name; flag `identity_review` otherwise | Normal |
| `age_check` | `system` for ACC-01 BR-15 | A date of birth below `eligibility.age.min_years` [01 §4.1] | Flag `identity_review`; donor actions refused (ACC-01) | Priority |
| `suspected_duplicate` | Centre staff (DNR-09 BR-27), `platform_moderator` (GMA-08 BR-20 `same_person`), `support_agent` (a holder's request) | Evidence that two accounts, or an account and a centre record, are one person | None; DNR-09 and GMA-08 show their own holds | Normal |
| `impersonation` | `platform_moderator` (TRS-01, GMA-03 BR-21), `support_agent` (a person's report that their PINFL is used) | Evidence that a bound key belongs to someone else | None until decided | Priority |
| `import_conflict` | `system` for DNR-07 and, from V1, OPS-04 | An import row's key matches an account with a different name or date of birth, or matches two accounts | None | Normal |
| `merge_reversal` | `support_agent`, centre staff (DNR-09), `platform_admin` | Evidence within `account.merge_reversal_days` that a merge joined two people | None | Priority |

A case naming an account that holds a staff-tier or partner-tier assignment is a priority (ACC-07 BR-14). Disputes are not new cases (BR-19).
- **BR-2 One case per person.** A case covers one account or a set of accounts. A trigger naming an account in an open case joins it with its evidence, so three accounts of one person form one case. A referral naming a pair already closed `not_duplicate` opens a new case only with evidence of a stronger kind than the decision relied on (a shared key over a desk check over signals); DNR-09 also refuses staff re-raises for `staff_record.duplicate_reraise_block_days`. Phone, device or name signals from SAF-03 never open a case on their own and are shown as context only, because numbers are reissued and phones shared ([03 §5], [03 U5]; SAF-04 BR-32).
- **BR-3 Case view.** Screens show identity data, states, counts of donations, requests and plans, and evidence only: never the existence, kind, number, reason or class of deferrals, results, reactions or attendances without a donation, nor questionnaire answers, group values or medical notes; the system alone uses them for BR-14 and BR-17 and shows the combined "Other centre-held records" flag ([00 §5.1]; Health Law 265-I Art. 45; PRV-02). Keys show masked with a computed comparison. "Reveal number" asks for a purpose of at least `staff_record.purpose_text_min_count` characters, needs step-up and is audited ([00 §4.7] SG-4, SG-8, SG-13).
- **BR-4 SLA and priority.** The due date is the case start plus `identity_level.review_sla_working_days` platform working days (CFG-03 BR-22), or `identity_level.priority_review_sla_working_days` for a priority case, at 23:59 Asia/Tashkent ([01 §1.4] R-DATE-01). The clock measures the platform's own time: it stops while an information request is open, while a proposal is in its window and while the case is `waiting`, and restarts when the answer arrives or the wait ends (Q-2). A breach turns the case red and sends a Task to every `platform_admin` ([02 §8.4.3]); a due date never decides anything. "Take next" serves priority cases first, then the earliest due date.

**Review**
- **BR-5 Taking work.** The `platform_admin` who takes a case is its reviewer; assignment is exclusive. Never eligible: a case naming an account the reviewer holds, a case they recused from, and the second approval of their own proposal ([00 §4.7 SG-2]; ACC-07 BR-19, BR-20). A case returns to `new` with its drafts on "Release" and at once when the reviewer's assignment stops being usable ([00 §4.7 SG-6]).
- **BR-6 Comparison.** LOC-02 compares surname, given name and patronymic across the Latin and Cyrillic forms and previous surnames (DPR-01 BR-8) and returns `exact`, `script_variant`, `previous_surname`, `partial` or `none`, tolerating script, romanisation, apostrophe and vowel-shift variants ([03 §8]; [03 U9], [03 U10]); patronymic style never decides. Keys, dates of birth and declared sex show "Same" or "Different". A difference between centre-confirmed ABO, RhD or Kell results of two accounts shows only as "Centre medical attributes differ", computed without displaying any value (DPR-01 BR-19).
- **BR-7 Information requests.** The reviewer may ask, singly or together: a desk check (BR-9); a document photo (BR-8); control of the other account, shown by signing in to it or by entering on S7 a one-time code sent to its `phone_verification.verified` number or `telegram_link.linked` chat (ACC-05), never to a `dormant` or `marked_foreign` number; adding the PINFL and document in the other account (ACC-03); the choice of the account to keep (BR-15); a short explanation of a difference. The holder is told [personal, T]. The wait is `identity_level.information_wait_days`, with one reminder when half of it has passed. Support never relays a code. When the wait ends without an answer the case returns to the reviewer, who decides on what is known (BR-10 defaults).
- **BR-8 Document photos.** Uploaded only on S7 on the web or in the mini app, never as a bot attachment. A photo opens only in S2 and S4 for the reviewer and the second approver, watermarked with the viewer and the time, without download, print or export, and for the `compliance_officer` with a recorded purpose. A photo proves the document, not the person: it backs a survivor only under BR-14 (c). No face comparison is made. Photos are deleted `identity_level.evidence_retention_days` after the case closes, except those behind `binding_transferred` or a misuse finding (BR-12), kept as fraud-prevention data until PRV-04 sets a period (Q-5).
- **BR-9 Desk checks.** A requested check appears to the registrar at the holder's next check-in at any connected centre (DNR-01), and is offered to a person who comes for the check alone (proposed to DNR-01, Q-12). The registrar compares the document with the account and records the document type, number, names and date of birth as seen, or "document not shown"; the registrar never sees the other account. The record joins the case and is the desk evidence of [02 §8.4.1] for the account checked. The visit always continues on the document's identity ([02 §8.4.2] invariant 6).
- **BR-10 Outcomes.** Every decision records one outcome (CFG-07 family `identity_review_outcome`, requested in section 7) with step-up when it changes a level or a binding ([00 §4.7 SG-4]):

| Outcome | For | Effect |
|---|---|---|
| `identity_confirmed` | `details_conflict`; `impersonation` when the bound account keeps the key; `import_conflict` | Declared data stand; `under_review →` the level held before (level 2 only while the state data still match); flag cleared; for an import conflict the importing centre gets a correction Task |
| `details_corrected` | `details_conflict` | Desk-recorded values replace self-declared ones as desk-sourced (DPR-01 BR-12); values seen only on a photo are applied through ACC-06; level restored; flag cleared |
| `binding_corrected` | `details_conflict` | The key the desk check or photo shows replaces the declared one when it is free: `→ level_1`, with `desk_checked` after a desk check; a key bound elsewhere turns the case into a `binding_conflict` |
| `binding_removed` | `binding_conflict` claimant; `details_conflict`; `impersonation` | The declared key is removed: `→ level_0` (BR-11); everything else stays |
| `binding_transferred` | `impersonation`; `binding_conflict` | The bound account loses the key (`→ under_review → level_0`) and the claimant gains it (`→ level_1`); second approval (BR-17) |
| `not_duplicate` | `suspected_duplicate`; `import_conflict` | No change; DNR-09 shows "Not a duplicate"; GMA-08 releases its hold |
| `claim_route` | Any case whose other side is a centre record or an unclaimed import | No merge; a level-1 holder sees the DNR-07 or DNR-01 claim prompt; a level-0 holder is first asked to add the PINFL |
| `same_person` | `binding_conflict`; `suspected_duplicate`; `import_conflict`; `impersonation` | Merge proposal (BR-14 to BR-18) |
| `adult_confirmed`; `referred_to_compliance` | `age_check` | BR-13 |
| `information_not_received` | `suspected_duplicate`; `import_conflict`; `impersonation`; `merge_reversal` | Closed without change |
| `resolved_by_deletion`; `account_cascade` | Any | An account was deleted (ACC-06) or died (USR-09, V1) |

Defaults when the wait ends unanswered: `binding_conflict` → `binding_removed` on the claimant; `details_conflict` with a different key → `binding_removed`; `details_conflict` with the same key (name, date of birth or sex) → `details_corrected` from the desk record, since the document decides; `age_check` → `referred_to_compliance`; other types → `information_not_received`. Every referring feature (DNR-09, GMA-08, GMA-03, TRS-01, DNR-07, USR-06) receives the outcome.
- **BR-11 Bindings.** A key is bound to at most one account at any moment ([02 §8.4.2] invariant 1). A binding leaves a level-1 or level-2 account only through `under_review`, which the system applies at the moment of the decision ([02 §8.4.2] invariant 3). Removal and transfer leave records, plans and commitments in place ([02 §10.2.4] invariant 7) while level-gated features recompute (RSP-01, DNR-06; Faxriy counting under [02 §7.5] C-5). A key removed from an account by a decision can be bound to that account again only with a desk check, or state verification from V1 (proposed to ACC-03, Q-8).
- **BR-12 Misuse notices.** When the reviewer finds on evidence that a `binding_conflict` claimant is another person and removes the key, the bound account's holder is told that an attempt to use their personal number on another account was stopped [personal, T], without any detail of that account; a removal by default (BR-10) sends no such notice. When a key is transferred, the new holder gets the decision notice and the account that lost it is told the personal number was removed because it could not be confirmed as theirs. Every notice to a person who lost a key uses the non-accusatory CFG-07 explanation and the support route; honest family mistakes are the usual cause ([03 §13]).
- **BR-13 Age.** `adult_confirmed`: the flag clears, the desk-recorded date applies (DPR-01 BR-12) or a photo's date goes through ACC-06, and donor actions resume (ACC-01 BR-15). `referred_to_compliance` (a minor's document, or no adult document by the end of the wait): the `compliance_officer` gets a Task and either closes the account through ACC-06 (`account: active → pending_deletion`) or records an adult document, under Personal Data Law ZRU-547 (2019) Art. 21 and Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9; donor actions stay refused meanwhile (Q-9).

**Merge**
- **BR-14 Merge evidence.** A merge may be proposed only when all of these hold:
  - (a) Person key: the same PINFL, or for a foreigner without one the same document type and number, is on every account of the case, declared by the holder or desk-recorded; every account but the one holding the binding is in `identity_level.under_review` with `pinfl_or_document_already_bound`. A foreigner's replaced document counts as the same key when a desk check saw both documents.
  - (b) Consistency: surname and given name match at `exact`, `script_variant` or `previous_surname`; date of birth and declared sex are the same; any other difference is explained by a desk check or a photo and noted.
  - (c) Ownership of the survivor, by at least one of: control of every account shown during the case (BR-7); a desk check recorded on the survivor; state verification (`identity_level.level_2`, V1); or a photo, only when no other account of the case holds a centre-recorded donation, attendance or deferral.
  - (d) No "Centre medical attributes differ" (BR-6), unless a desk check during the case confirmed the person; the conflict then opens at execution (BR-24).
- **BR-15 Survivor.** The survivor is chosen in this order: (1) an account in `account.suspended` or `account.banned`, since only `active` and `locked` accounts can become `merged` ([02 §10.1]); (2) an account holding a role assignment; (3) an account with a usable sign-in route, a `phone_verification.verified` binding or a `telegram_link.linked` chat; (4) the higher identity level; (5) more verified records; (6) the older account. Where steps 1 to 3 leave a choice and BR-14 (c) covers every account, the holder's choice from the information request applies; otherwise the reviewer may override steps 4 to 6 with a reason. If two accounts meet step 1 the case waits (BR-20); if two meet step 2 the reviewer chooses and the other's assignments are revoked at execution (BR-27).
- **BR-16 The binding follows the survivor.** When a proposal takes effect and the survivor does not hold the binding, the binding moves at once: survivor `under_review → level_1` (or `level_2` when the state result belongs to the key, V1), with `desk_checked` when the case holds a desk check recorded on it; the account holding it `level_1` or `level_2` `→ under_review` (`pinfl_or_document_already_bound`). The accounts to be merged thus act as level 0 for gated actions during the window ([00 §4.2]), so a staff survivor works at once (ACC-07 BR-14), and the proposal notice says so. A dispute or withdrawal leaves the binding where it is until the next decision.
- **BR-17 Second approval** (under [00 §4.7 SG-3]; ACC-07 BR-21). Another `platform_admin`, who is not the proposer and holds no account of the case, approves with step-up before the item takes effect: every proposal where any account holds a centre-recorded donation, attendance or deferral, or a role assignment; every proposal after a dispute (BR-19); every `binding_transferred`; every reversal (BR-29). The approval covers that exact proposal; "Return" sends it back with a note. Without an eligible approver the item waits and `super_admin` gets a Task (ACC-07 BR-21). Other decisions need one administrator.
- **BR-18 Proposal and window.** When a proposal takes effect, `merge_proposed` is set on every account of the case and each account is told on every verified destination: linked chat, verified number, verified email (NTF-01) and the S7 banner; never a `dormant` or `marked_foreign` number ([00 §5.1] MS-5). A notice names the other accounts only by masked number (`+998 90 *** ** 67`, ACC-01 BR-2) and creation date, and states the account kept, the execution date and the actions. `account.merge_dispute_days` starts once every account that has a verified destination has had the notice delivered to at least one of them (NTF-01 delivery status), at once for an account with none, and ends at 23:59 on its last day. `account.merge_reminder_days` before the end, accounts that neither confirmed nor disputed are reminded once. Every account stays usable ([02 §10.2.3]); "Confirm" records the holder's acknowledgement and stops the reminder but never shortens the window (Q-4).
- **BR-19 Disputes.** Until the window ends, the holder of any account in the case may dispute on S7, with the bot button, or through support after a code check ([00 §4.7 SG-9]), choosing a reason (`not_my_account`, `different_person`, `keep_other_account`, `other`; CFG-07 family `merge_dispute_reason`, requested). The first committed dispute stops the proposal ([02 §1.6] R-4): `merge_proposed` clears everywhere, every account is told without the other holder's reason, and the case returns to `in_review` as a priority. After `keep_other_account` the reviewer may re-propose with that survivor when BR-14 (c) covers it. After any other reason a new proposal needs evidence gathered after the dispute (a desk check of every holder, or state verification from V1) and a second approver.
- **BR-20 Withdrawal and waiting.** The reviewer may withdraw a proposal with a reason until execution, and every account is told. Execution waits while any account is `account.pending_deletion` (the holder is told that cancelling the deletion keeps that account's history, ACC-06), while two accounts meet step 1 of BR-15, or while an account to be merged has become `suspended` or `banned` during the window (the reviewer re-proposes with it as survivor when BR-14 (c) covers it, which starts a new window). A deleted account closes the case `resolved_by_deletion`; a `deceased` one (V1) closes it `account_cascade`, and USR-09 decides how the family obtains certificates.

**Execution**
- **BR-21 Execution.** At the end of the window the system re-checks states, evidence and disputes at commit ([02 §1.6] R-4) and runs the merge as one operation: everything in BR-22 to BR-28 happens or nothing does. On failure the case shows "Execution failed", the reviewer gets a Task, the system retries, and no notice goes before success. Order: budgeted messages to the accounts merged away stop ([02 §15.1] CS-2); records move; derived states recompute ([02 §1.6] R-10); `account: active → merged` (or `locked → merged`); sessions and bindings end; the completion notices queued in the same commit go out (BR-28).
- **BR-22 Moving records.** Every object linked to an account merged away moves to the survivor with an origin tag naming that account, kept for the life of the record: ledger records in every state, attendances, deferrals, reactions and results (V1), pending self-reports with their DNR-08 or GMA-08 items (which re-run their checks, GMA-08 BR-27), requests, pledges, appointments, intents, replacement-case links (SHD-06), consents and preferences, reports and blocks, sanctions with their events and open appeals against decisions (SAF-04 BR-31), undertaking entries (PRA-03 BR-26) and, from V1, team, organisation, event, nomination and award links (RPT-03 BR-30). Medical records move by link only: their content, issuing centre and dates never change ([02 §15.1] CS-3). A reconciliation then counts every record as present on the survivor or reversed with a code; any gap fails the execution.
- **BR-23 Ledger duplicates.** Two verified records of the combined ledger with the same collection date are treated as one donation: the record kept is centre-recorded over claimed legacy import over certificate-verified, and the other becomes `donation: verified → reversed` with `duplicate_record` ([02 §7.2.2] invariant 2). Two centre-recorded records on one date are both kept and each recording centre gets a correction Task (SHD-05, DNR-04). Records closer than the interval of their types (`interval.*` [01 §3.3]) are listed in S3 for the reviewer, who may refer them to GMA-03; nothing else is reversed.
- **BR-24 Field precedence.** Section 7 E gives the rule per field: state over desk and centre record over self (DPR-01 BR-32); the survivor's values where set, otherwise the merged account's; previous surnames combined; centre medical attributes combined, with equal values merged and differing ones opening the DPR-01 BR-19 conflict without any message (DPR-01 BR-20); consents per key by the most recent decision on either account; legal-text acceptances as PRA-01 E-11.
- **BR-25 Plans and requests.** Open pledge visits, appointments, intents and requests move unless they conflict on the survivor. A conflict is two open appointments in one slot or two open intents on one date ([02 §6.3] invariant 1), two open visits of pledges on the same request, or plans on the same day at different sites. The plan kept is the appointment over the intent, then the one serving a pledge, then the earlier created; the others become `appointment.cancelled_by_centre`, `walk_in_intent.cancelled` or `pledge.released` with `duplicate_merged` ([02 §15.2]). A live request (`active`, `partially_covered`, `covered`) of a merged account that the reviewer confirmed in S3 as the same need as a live request of the survivor (proposed by the system when both link the same replacement case, or name the same hospital and component with overlapping search periods) becomes `request: → closed` with `merged_into_live_request`; its pledges move to the surviving request and each pledged donor is told where the pledge now counts ([02 §15.3]). A duplicate still awaiting moderation moves and its centre moderator gets a Task (MOD-01). A delegation between the accounts ends. Plans that the combined ledger makes ineligible are not merge conflicts: RUL-02 recomputes and [02 §6.3] invariant 7 applies with its own neutral notice (`not_eligible_on_date`). Nothing ended returns ([02 §15.1] CS-4).
- **BR-26 Recognition, cards and documents.** Recognition recomputes on the survivor ([02 §7.5] C-7): GAM-02 keeps the higher of the two highest announced tiers and sends no tier-up message (GAM-02 BR-15); GAM-07 recomputes silently (GAM-07 BR-18); GAM-06 adds its path line (GAM-06 BR-9); duplicate awards become `badge_award.revoked` with `recomputed_after_merge`; the merged accounts' rows leave every leaderboard (GAM-05). DPR-03 re-signs the survivor's card and a merged account's card reads "Merged" at the desk (DNR-01). PUB-10 documents stay valid unless built on a record reversed under BR-23.
- **BR-27 Roles and sanctions.** Role assignments of an account merged away become `role_assignment.revoked` ([02 §15.2]) and each granting administrator gets a Task to re-invite the survivor if still needed (ACC-08). Sanctions in force on any account apply to the survivor, confirming the proposed row of [02 §15.2] ([02 §17 OI-25]; SAF-04 BR-31). Device lists do not move (ACC-05 treats the devices as new).
- **BR-28 Completion notice and sign-in.** Every account gets the completion notice [personal, T], an account merged away at the destinations it had at execution ([02 §15.2]); nothing reaches it afterwards. The survivor's lists what moved by kind (donations, requests, plans and recognition, never medical records), plans ended under BR-25 (never those ended under [02 §6.3] invariant 7), the GAM-02 tier line and the GAM-06 path line, how to re-link Telegram through the bot (ACC-02, BOT-01), how to move a merged account's number onto the survivor with a phone change (ACC-05), and the reversal route with its deadline. Signing in with a merged account's number leads to the ACC-01 BR-10 page until `account.merge_reversal_days` ends; support may release the number earlier to a new holder who proves it is theirs (USR-06).

**Reversal**
- **BR-29 Grounds.** Within `account.merge_reversal_days` after execution, a `merge_reversal` case may reverse a merge only on evidence that the accounts belonged to different people (a desk check of either holder; state data from V1), or that it executed in error (a dispute, a BR-14 failure or a BR-20 condition that the execution missed); a wish to keep two accounts is not a ground ([02 §10.1.2] invariant 1). A second approver is needed (BR-17). The window is not extended while a case is open, so reversal cases are priorities (Q-6).
- **BR-30 Effects.** `account: merged → active` on the restored account. Records move back by origin tag; records created on the survivor after the merge stay unless the reviewer assigns them in S6. Records reversed under BR-23 return through their own entry route: certificate-verified ones as new `donation.pending_verification` records carrying their evidence, decided first in DNR-08 or GMA-08; claimed imports by a Task to the importing centre (DNR-07) (Q-7). The key stays with the account whose holder the evidence shows owns it; the other returns to its own key or to `identity_level.level_0`. Recognition recomputes on both. Revoked roles, ended plans and detached bindings are not restored ([02 §10.1.2] invariant 10): the restored holder verifies a number through support (USR-06, ACC-05) and is told then; the survivor is told at once [personal, T]; recording centres see the split (DNR-09).
- **BR-31 After the window.** The merge is final. Records found to belong to another person are corrected one by one by their recording centres (SHD-05, DNR-04; `wrong_person`) and identity data through ACC-06; the reviewer opens those Tasks.

**Confidentiality**
- **BR-32 Minimum disclosure.** BR-3 applies to every screen; cases cannot be exported. Notices never state a medical fact, a deferral, a group, why a plan ended or anything about the other holder beyond the masked number and creation date ([00 §5.1] MS-3, MS-4). Every action of section 10 is audited with role and scope ([02 §1.6] R-2; PRV-03).

| Parameter | Default | Who can change |
|---|---|---|
| `identity_level.review_sla_working_days` | 5 platform working days [02 §16.6] | `platform_admin` through CFG-03, audited ([02 §17 OI-08]) |
| `identity_level.priority_review_sla_working_days` (proposed) | 1 platform working day | As above |
| `identity_level.information_wait_days` (proposed) | 14 days | As above |
| `identity_level.evidence_retention_days` (proposed) | 30 days after the case closes | As above, with the `compliance_officer`'s agreement |
| `account.merge_dispute_days` | 14 days after every account is told [02 §16.8]; confirmed here ([02 §17 OI-09]) | `platform_admin` through CFG-03, audited |
| `account.merge_reversal_days` | 90 days after execution [02 §16.8]; confirmed here ([02 §17 OI-09]) | As above |
| `account.merge_reminder_days` (proposed) | 3 days before the window ends | As above |
| `staff_record.duplicate_reraise_block_days`; `staff_record.purpose_text_min_count` | DNR-09 | DNR-09; read here |
| `donor_profile.previous_surnames_max_count` | DPR-01 | DPR-01; read here |
| `eligibility.age.min_years` [01 §4.1]; `interval.*` [01 §3.3] | Rule profile | RUL-01; read here |

The four new parameters are proposed for [02 §16.6] and [02 §16.8] under [02 §17 OI-08] and [02 §17 OI-09] (Q-3). Seeded at MVP: the CFG-07 families of section 7, the CFG-03 holiday calendar, and the section 9 templates.

## 7. Data

**A. Identity review case**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Case reference | Text | Yes | `IR-` and 8 digits, unique, never reused | Staff and support |
| Type; source; priority | Enums | Yes | BR-1 | |
| Accounts | References, one or more | Yes | Any state but `archived` | Personal |
| Other parties | References | No | Centre record, import row, GMA-08 item, TRS-01 report | |
| Referral note; evidence code | Text up to 500 characters; DNR-09 `duplicate_evidence` or GMA-08 hit type | From referrals | No medical content | Staff only |
| Work status; due date; clock pauses | Enum; timestamps | Yes | Section 5.4; BR-4; Asia/Tashkent | |
| Reviewer; recused reviewers | References | When assigned | `platform_admin`, never a holder of the case | Audited |
| Outcome; code and catalogue version; note | Enum (BR-10); CFG-07 code; text up to 500 characters | When `done` | No medical content | Holder sees the code's explanation unless internal-only |
| Second approver; result; note | Reference; `approved` or `returned`; text up to 500 characters | Under BR-17 | Not the proposer or a holder | |

**B. Evidence item**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Kind; account | Enum; reference | Yes | `desk_check`, `document_photo`, `control_shown`, `holder_statement`, `import_row`, `staff_referral`, `state_result` (V1) | |
| Desk check | Centre, site, registrar, time, document type, number, names, date of birth; or "document not shown" | For `desk_check` | ACC-03 document types (Regulation 2556 Art. 12) | Personal; the registrar sees one account only |
| Photo | Up to 2 files, JPEG, PNG or PDF, up to 10 MB each | For `document_photo` | Data page or both sides of an ID card | Personal; BR-8 retention |
| Control shown | Account, method (`sign_in`, `telegram_code`, `sms_code`), time | For `control_shown` | Fresh single-use code (ACC-05) | |
| Statement | Text up to 500 characters; survivor choice | No | Any script | |

**C. Merge proposal:** accounts; survivor with its BR-15 step or override text (up to 300 characters); BR-14 checklist with the evidence items relied on; preview snapshot (counts by record kind as S3 shows them, conflicts and their results, duplicates to reverse, confirmed request pairs, roles to revoke, consent results, recognition lines), frozen at approval and compared with a fresh computation at execution; proposer, approver, times; delivery per account and channel; window start and end; reminder sent; confirmations; result (`executed`, `disputed`, `withdrawn`) with the execution time and reversal deadline.

**D. Dispute:** account, channel (S7, bot, support on behalf with the code check time), reason (BR-19), statement up to 500 characters, time, recorder.

**E. Field precedence in a merge**

| Data | Rule |
|---|---|
| Key (PINFL or a foreigner's document) | One key (BR-14 (a)); the most recently checked document is current, the others become earlier document numbers (ACC-03) |
| Identity level; `desk_checked` | The higher level; `desk_checked` when the case or either account holds a desk check of the current document |
| Names in both scripts, date of birth, sex | State (V1) over desk or centre record over self (DPR-01 BR-32); between equal sources, the value the case evidence confirmed |
| Previous surnames | Combined, newest first, within `donor_profile.previous_surnames_max_count`; older ones stay in the profile history |
| Region, district, mahalla, work or study place, locations (RSP-06) | Survivor's where set, otherwise the merged account's |
| Availability (RSP-06) | Survivor's; a future "unavailable until" date on a merged account also applies |
| Blood group, RhD, Kell, phenotype, measurements, category | Centre values over self; equal centre values merged at the higher confirmation level; differing centre values open the DPR-01 BR-19 conflict; a merged account's self value is archived |
| Photo, display name, alias, public visibility (DPR-08) | Survivor's (DPR-01 BR-32); the merged account's when the survivor has no donor profile |
| Consents and opt-ins (PRV-01) | Per key, the most recent decision on either account; at equal times the more restrictive |
| Legal-text acceptances | Latest acceptance per key; no new notice (PRA-01 E-11) |
| Notification preferences, language, script, `sms_alphabet` (NTF-02, LOC-01) | Survivor's; an opt-out for a purpose on either account stays |
| Block list (SAF-02) | Combined, minus blocks between accounts of the case |
| Acquisition source tags (ACC-01) | Both kept; the earlier is primary |
| Staff donor record flags | As DNR-09 defines for merges |

**Reference data.** CFG-07 families `account_access` (`pinfl_or_document_already_bound`, `identity_details_mismatch`, `identity_disputed`), `shared_system` (`duplicate_merged`), `request_end` (`merged_into_live_request`), `record_change` (`duplicate_record`, `wrong_person`) and `recognition_change` (`recomputed_after_merge`). Requested from CFG-07 (Q-10): `identity_review_outcome`, the outcomes of BR-10 with four-language explanations, where the misuse and transfer variants are internal-only and shown with a generic text; and `merge_dispute_reason` [owner], the reasons of BR-19. Also ACC-03 document types, LOC-02 matching, CTR-01 and APT-01 centres for desk checks, ACC-07 role assignments and the CFG-03 holiday calendar.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two reviewers act on one case, or a dispute and execution commit together | First commit wins ([02 §1.6] R-4); a dispute committed after execution becomes a priority `merge_reversal` case |
| E-2 | The holder answers after a default decision | A new case (BR-2); after `binding_removed` the key can return only with a desk check (BR-11) |
| E-3 | Three accounts of one person | One case, one proposal, one survivor (BR-2) |
| E-4 | The other side is a desk record or an unclaimed import | `claim_route`; a level-0 holder adds the PINFL first (BR-10) |
| E-5 | A household shares a phone or device | Signals never open a case; BR-14 (a) and (b) prevent a merge ([03 §13], [03 U15]) |
| E-6 | Namesakes with the same date of birth | Different PINFLs: `not_duplicate` |
| E-7 | Married between registrations | `previous_surname` match; allowed (BR-14 (b)) |
| E-8 | Passport on one account, ID card on the other, same PINFL | Not a conflict; the latest checked document is current ([03 §4]; section 7 E) |
| E-9 | Foreigner with a new passport on a second account | Two keys; one key only after a desk check of both documents (BR-14 (a)) |
| E-10 | The number of an account to be merged is dormant or reissued | Nothing goes to it (MS-5) and it does not delay the window (BR-18); the reversal window protects the absent holder ([03 U5]) |
| E-11 | A new person holding a merged number tries to register within `account.merge_reversal_days` | ACC-01 BR-10 page; support may release the number (BR-28) |
| E-12 | SMS gateway or Telegram outage when a proposal goes | The window waits for delivery (BR-18); S5 shows pending deliveries |
| E-13 | Holder disputes by phone | Support checks control with a one-time code to that account and records on behalf; codes never pass through support |
| E-14 | Holder without a smartphone or with low literacy | SMS link or bot buttons; support records disputes; any desk does the check; notices in plain words (NTF-03) |
| E-15 | An account to be merged is suspended or banned during the window | Execution waits; re-proposal with it as survivor when BR-14 (c) covers it, with a new window (BR-20) |
| E-16 | Holder asks to delete one account during the window | Waits; told that cancelling keeps the history; executed deletion closes `resolved_by_deletion` (BR-20) |
| E-17 | A staff member's account is under review | Priority (BR-1); the role-holding account survives and works once the proposal takes effect (BR-15, BR-16) |
| E-18 | Both accounts hold roles | Reviewer chooses; the other's assignments revoked with Tasks (BR-15, BR-27) |
| E-19 | Reviewer holds an account in the case, or knows a holder | Never offered; recusal (BR-5) |
| E-20 | Different centre-confirmed blood groups | No proposal until a desk check confirms the person; the DPR-01 conflict opens at execution with no message (BR-14 (d)) |
| E-21 | Same-date records on the two accounts | Self-report or import reversed `duplicate_record`; two centre records both kept with Tasks (BR-23) |
| E-22 | Two pledge visits on one request; appointments at two sites on one day | One kept, others ended with `duplicate_merged` (BR-25) |
| E-23 | Two live requests for the same patient | Confirmed pair: one closed, pledges moved, donors told; unconfirmed pairs stay (BR-25) |
| E-24 | A moved centre-recorded donation makes a booked visit too early | Not a merge conflict; [02 §6.3] invariant 7 with its own neutral notice; the merge notice omits it (BR-25, BR-28) |
| E-25 | Execution fails part-way | Nothing changes; Task; retry; no notice (BR-21) |
| E-26 | A visit is recorded on an account to be merged during the window | Moves at execution (BR-22) |
| E-27 | GMA-08 items held `merge_pending` | GMA-08 receives every outcome; after a merge the items continue on the survivor (BR-10, BR-22) |
| E-28 | Age case where the holder shows nothing | `referred_to_compliance` (BR-13) |
| E-29 | Reversal asked after the window | Refused; record-by-record corrections (BR-31) |
| E-30 | The survivor is deleted within the reversal window | The deletion cascade covers the moved records; no reversal remains |
| E-31 | Launch backlog of bot duplicates and imports | No automatic decision; S1 shows the oldest case; `platform_admin` adds reviewers (USR-03) |
| E-32 | Admin Portal outage or lost connection | Drafts kept; nothing commits partly; clocks keep running |
| E-33 | Public holiday or moved working day | Platform working days (CFG-03 BR-22); windows count calendar days and end at 23:59 Asia/Tashkent |
| E-34 | A requester under review has an urgent request and wants to name the patient | The request can go anonymised at level 0 (PRV-05); review priority does not change |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Information request | BR-7 | Holder of each account asked | `personal` | T | Bot (linked chat), SMS in GSM-7 Latin, verified email, S7 banner | Asks, deadline, nearby centres for a desk check |
| Information reminder | Half of `identity_level.information_wait_days` passed | Same | `personal` | T | Same | Once |
| Decision notice | BR-10 outcome, except `not_duplicate` when the holder was never contacted | Holder | `personal` | T | Same | CFG-07 explanation, generic for internal-only codes; support route |
| Misuse notice | BR-12, removal on evidence | Holder of the bound account | `personal` | T | Same | No detail of the other account; never after a default |
| Merge proposal | BR-18 | Every account of the case | `personal` | T | Every verified destination | Masked numbers and creation dates; account kept; date; "Confirm", "This is not right" |
| Merge reminder | `account.merge_reminder_days` before the end | Accounts without a response | `personal` | T | Same | Once |
| Proposal stopped | Dispute or withdrawal (BR-19, BR-20) | Every account | `personal` | T | Same | No reason of the other holder |
| Execution waiting | BR-20 | Holder of the account concerned | `personal` | T | Same | What to do, for example cancel a deletion |
| Merge completed | BR-28 | Every account | `personal` | T | Same; an account merged away at the destinations it had at execution | Survivor's carries the GAM-02 and GAM-06 lines |
| Pledge moved | BR-25 confirmed request pair | Pledged donors | `personal` | T | SHD-04 template | Where the pledge now counts |
| Reversal done | BR-30 | Survivor; restored holder after re-verification | `personal` | T | Same | Reversal result; support route |
| Case Tasks | New priority case, breach, second approval, dispute, execution waiting or failed | `platform_admin` | — | Task | Admin Portal; Telegram notice if linked | |
| Desk check prompt | BR-9 | Registrar at check-in | — | Prompt | DNR-01 | One account only |
| Referral outcome | BR-10 | DNR-09 raiser, GMA-08, GMA-03, TRS-01, support | — | Notice | Their screens | |
| Merge executed or reversed | BR-21, BR-30 | Recording centres | — | Notice | DNR-09 "Merged into" | |
| Follow-up Tasks | Roles revoked; same-date centre records; pending duplicate request; group conflict; import correction | Granting `centre_admin`; recording centres; centre moderator; centre physicians; importing centre | — | Task | Blood Center Portal | |
| Age referral | BR-13 | `compliance_officer` | — | Task | Admin Portal | |

Holder notices wait for the end of SHD-08 quiet hours although transactional, use the account's language and script with the official-handle footer on bot messages, and are never `health` class; [00 §5.1] MS-1 to MS-8 apply and cascades override them (MS-6).

**Calls:** ACC-03, SAF-03, ACC-01, ACC-02, ACC-05, ACC-06, ACC-07, ACC-08, DPR-01, DPR-03, DNR-01, DNR-07, DNR-09, GMA-08, GMA-03, SHD-04, SHD-05, SHD-06, RSP-03, APT-02, APT-07, RUL-02, GAM-02, GAM-03, GAM-05, GAM-06, GAM-07, PUB-10, SAF-04, USR-04, PRV-01, PRA-01, PRA-03, CFG-07, LOC-02, NTF-01, NTF-03, PRV-03. **Called by:** ACC-03, SAF-03, ACC-01, DNR-01, DNR-07, DNR-09, GMA-08, GMA-03, TRS-01, USR-01, USR-06; from V1 ACC-04, OPS-04, TRS-03, USR-09, PRA-02, OPS-01.

## 10. Permissions and privacy

- **Rights:** section 3 and [00 §4.7] SG-2, SG-3, SG-4, SG-6, SG-8, SG-9, SG-13. `platform_admin` sees S1 to S6 with photos; `platform_moderator` sees S1 and S2 without photos or full numbers; `support_agent` sees S8 only; `compliance_officer` reads S1 to S6 and opens photos with a recorded purpose; centre staff see only their referral's status and outcome (DNR-09) and, at the desk, the account being checked; holders see their own case and the other accounts by masked number and creation date only.
- **Legal basis** ([00 §5.4] LC-8):

| Data | Class | Legal basis (Personal Data Law ZRU-547 (2019)) | Operator (`OD-14` default) |
|---|---|---|---|
| Identity data compared: names, dates of birth, sex, keys, phones, link states, SAF-03 signals | Personal | Ordinary-data consent and the platform terms covering identity checks, the one-account rule and fraud prevention (PRV-01, PRA-01); the duty to keep data accurate and correct it (Art. 31) | Platform operator |
| Document photos | Personal; the face image is stored as if it were biometric data under Art. 27-1 (Q-5) | The holder's upload with a purpose-bound declaration; deletion once the purpose is met (Art. 31; BR-8) | Platform operator |
| Desk check records | Personal | Check-in under Regulation 2556 Art. 12 (DNR-01), passed to the case under the platform agreement (PRA-03) | The centre for its record; the platform operator for the case |
| Medical records relinked by a merge (attendances, deferrals, reactions, results, centre medical attributes) | Health (Art. 25; Health Law 265-I Art. 45) | The centres' basis and the person's health-data consent (`OD-09`); the merge changes the account link only and reviewers see only the combined flag of BR-3 | Centres |
| Ledger, plans, requests, recognition, consents moved | Personal; a donation fact states no health status | Ordinary-data consent (PRV-01) | Platform operator |
| Cases, outcomes, disputes, audit | Personal | Platform terms; audit duty (PRV-03) | Platform operator |

No data leaves the platform and the centres and no third party is contacted at MVP, so no transfer notice under Art. 31 arises; cross-centre deferral visibility after a merge stays as `OD-05` sets.
- **Retention:** cases, evidence items without photos, outcomes, proposals and disputes are kept while any account of the case exists, then as PRV-04 sets (V1); origin tags live as long as their records; photos follow BR-8; a legal hold suspends deletion (PRV-04, PRA-02); after an ACC-06 deletion the case keeps pseudonymised entries.
- **Audit** (PRV-03; [02 §1.6] R-2): case opened or joined; takes, releases and recusals; number reveals with purpose; photo openings; information requests and answers; desk checks; decisions with code versions; proposals, approvals and returns; notices and deliveries; confirmations and disputes; withdrawals; executions with reconciliation counts; reversals; photo deletions.

## 11. Localization and regional notes

- Names are compared across uz-Latn (old and 2026 spellings), uz-Cyrl and Russian forms, with Russian romanisation (Kh for X), apostrophe variants and vowel shifts (Шахрух and Shohruh), and with apostrophes dropped in document Latin ([03 §8]; [03 U9], [03 U10]). The PINFL decides identity; names only support it.
- Order is Familiya Ism Otasining ismi; the patronymic is optional, in Russian or Uzbek style, and never decides. Surname endings follow sex (Karimov, Karimova), so relatives differ and a different ending is a difference to explain; previous surnames cover marriage.
- The PINFL has 14 digits; a failed check digit or birth-date pattern only prompts a re-check and never decides a case, and sex and date of birth are never read from it below level 2 ([03 §4], [03 U1]). Passports and ID cards are 2 letters plus 7 digits; ID cards replace passports by 2030, so one PINFL often has several document numbers; foreigners are keyed on their document number.
- Phones are masked `+998 90 *** ** 67` (ACC-01 BR-2) and stored in E.164; numbers are reissued and shared ([03 §5], [03 U5]), so phone history is context, never proof.
- Dates are DD.MM.YYYY; due dates and windows run in Asia/Tashkent, with platform working days from CFG-03 BR-22 ([03 §9]).
- Holder notices use each account's language and script, SMS in GSM-7 Latin unless Cyrillic was chosen (`sms_alphabet`); after a merge the survivor's settings apply. Staff screens are in uz-Latn, uz-Cyrl, ru and en (LOC-01); Karakalpak and donor English arrive with LOC-04 (V1).
- Desk-check suggestions list connected centres by region with the [03 §3] names; a station city is never derived from a regional capital.
- A relative's PINFL entered on one's own account is usually an honest family mistake ([03 §13]); wording stays neutral and never accuses ([00 §5.6] WR-10).

## 12. Analytics and success metrics

Events (no names, numbers or photo content): `identity_case_opened` (type, source, priority), `identity_case_joined`, `identity_case_taken`, `identity_info_requested` (kinds), `identity_info_answered` (kind, days), `identity_case_decided` (outcome, platform working days, priority, default used), `merge_proposed` (evidence kinds, survivor step, second approval), `merge_notice_delivered` (channels per account), `merge_disputed` (reason, day of window), `merge_withdrawn`, `merge_executed` (record counts by kind, conflicts, duplicates reversed), `merge_reversed` (grounds, days after execution), `identity_sla_breached`, `identity_photo_deleted`.

| KPI | Target |
|---|---|
| Cases decided or with an information request by their due date | At least 90% |
| Priority cases by their due date | At least 95% (proposed) |
| Median platform working days from `binding_conflict` to decision or proposal | 3 or fewer (proposed) |
| Executed merges reversed because the accounts were two people | Under 0.5% |
| Disputes per 100 proposals | Tracked; alert above 10 (proposed) |
| Proposals delivered to every account with a verified destination | At least 95% |
| Cases waiting on the platform longer than twice their SLA | None |
| Bot-made accounts later merged (BOT-01) | Under 1% |

## 13. Acceptance criteria

Accounts are `account.active` unless stated; times are Asia/Tashkent.

1. **AC-1 (BR-1, BR-4)** Given account B declares a PINFL bound to account A, then B is `identity_level.under_review` with `pinfl_or_document_already_bound`, A is unchanged and one `binding_conflict` case is due at 23:59 Asia/Tashkent after `identity_level.review_sla_working_days` platform working days.
2. **AC-2 (BR-1, BR-4; E-17)** Given the claimant holds a `centre_registrar` assignment, then the case is a priority due within `identity_level.priority_review_sla_working_days` and "Take next" offers it before any normal case.
3. **AC-3 (BR-2; E-3, E-5)** Given an open case on A, when DNR-09 raises A and C, then the referral joins the case; given a pair closed `not_duplicate` on a desk check, a SAF-03 device signal opens nothing, while a shared declared PINFL does.
4. **AC-4 (BR-3, BR-32)** No screen shows the existence, number, reason or class of deferrals, results or reactions, questionnaire answers or group values, only the combined "Other centre-held records" flag; keys show masked with "Same" or "Different"; "Reveal number" needs a purpose of `staff_record.purpose_text_min_count` characters and step-up and writes an audit entry; cases cannot be exported.
5. **AC-5 (BR-5; E-19)** A `platform_admin` holding A is never offered, assigned or asked to approve a case naming A; a reviewer whose assignment is revoked loses the case to `new` at once with drafts kept.
6. **AC-6 (BR-6; E-7)** "Каримов Жасур" against "Karimov Jasur" gives `script_variant`; "Karimova" against an account whose surname is "Rahimova" and whose previous surnames include "Karimova" gives `previous_surname`; a patronymic in the other style changes nothing; differing centre groups show only "Centre medical attributes differ".
7. **AC-7 (BR-7, BR-4)** Given a desk check and a control request, the holder gets one notice [personal, T], the clock stops, one reminder goes when half of `identity_level.information_wait_days` has passed, and at the end the case returns to the reviewer with the BR-10 default offered.
8. **AC-8 (BR-7)** Given a control request, when the holder enters on B's S7 the code sent to A's verified number, then a `control_shown` item exists for both; no code is ever sent to a `dormant` or `marked_foreign` number.
9. **AC-9 (BR-8)** A photo can be uploaded on the web or in the mini app only; it opens only in S2 and S4, watermarked and without download; `support_agent` and `platform_moderator` cannot open it; it is deleted `identity_level.evidence_retention_days` after closure unless the outcome is `binding_transferred` or a misuse finding.
10. **AC-10 (BR-9)** Given a desk check request, at the holder's next check-in the registrar sees it, records the document data or "document not shown" and the item reaches the case; the registrar never sees another account and the visit continues on the document's identity.
11. **AC-11 (BR-10, BR-12)** Given a `binding_conflict` unanswered at the end of the wait, then the default `binding_removed` returns the claimant to `identity_level.level_0` with a non-accusatory notice, the bound account is unchanged and no misuse notice goes; given instead a desk check showing the claimant is another person, the bound account's holder also gets the misuse notice without details of the claimant.
12. **AC-12 (BR-10, BR-11)** Given a desk mismatch with a free document key, `binding_corrected` makes the account `identity_level.level_1` with `desk_checked`; a key bound elsewhere turns the case into a `binding_conflict`; a removed key re-declared without a desk check is refused.
13. **AC-13 (BR-10)** Given a date-of-birth difference at the desk with the same PINFL and no answer, `details_corrected` applies the desk date as desk-sourced and clears `account.identity_review`.
14. **AC-14 (BR-13; E-28)** Given an `age_check`, an adult date from a desk check clears the flag and donor actions resume; a minor's document or no answer gives the `compliance_officer` a Task and donor actions stay refused.
15. **AC-15 (BR-10; E-4)** Given a DNR-09 duplicate whose other side is an unclaimed import, no merge is offered, the level-1 holder sees the DNR-07 claim prompt and DNR-09 shows "Claim route".
16. **AC-16 (BR-10, BR-17)** `binding_transferred` takes effect only after a second `platform_admin` approves; then the bound account passes through `under_review` to `level_0` and the claimant becomes `level_1`.
17. **AC-17 (BR-14; E-20)** "Propose merge" stays disabled unless (a) to (d) hold; a photo as the only ownership evidence fails (c) when the other account holds a centre-recorded donation; differing centre groups fail (d) until a desk check in the case confirms the person.
18. **AC-18 (BR-15)** Given A with a role and B with a newer verified number, A survives; given no roles and A without a usable sign-in route, B survives; given usable routes and control of both shown, the holder's S7 choice applies; given two accounts both `account.banned`, the case is `waiting`.
19. **AC-19 (BR-16, BR-17)** Given survivor B without the binding and A holding a centre-recorded donation, the proposal waits for a second `platform_admin`; on approval B becomes `level_1`, A `under_review`, and both carry `merge_proposed`.
20. **AC-20 (BR-18; E-10, E-12)** Given A reachable only through its linked chat and B only by SMS, the proposal reaches both and never a `dormant` number; the window starts when both deliveries are confirmed and ends at 23:59 on its last day; B, unconfirmed, is reminded `account.merge_reminder_days` before the end; "Confirm" does not shorten the window.
21. **AC-21 (BR-19; E-1)** Given a `different_person` dispute committed at 23:58 on the last day, no execution runs, `merge_proposed` clears on both, both are told and the case is a priority in `in_review`; a new proposal needs a desk check of each holder made after the dispute and a second approver; a dispute committed after execution opens a `merge_reversal` case.
22. **AC-22 (BR-20; E-15, E-16)** Given A enters `account.pending_deletion` in the window, execution waits and the holder is told that cancelling keeps the history; deletion closes the case `resolved_by_deletion`; given A becomes `account.suspended`, execution waits and a re-proposal with A as survivor starts a new window.
23. **AC-23 (BR-21, BR-22; E-25, E-26)** On execution A is `account.merged`, its sessions end, its phone binding is `detached` and its Telegram link `not_linked`; every record of A, including one recorded during the window, is on B with an origin tag or reversed with a code; a simulated failure leaves both accounts unchanged, sends no notice and creates a Task.
24. **AC-24 (BR-23; E-21)** Given a certificate-verified record on B and a centre-recorded record on A on the same date, the certificate-verified one becomes `donation.reversed` with `duplicate_record`; two centre-recorded records on one date both stay and each recording centre gets a Task.
25. **AC-25 (BR-25; E-22, E-23, E-24)** Two appointments in one slot keep the earlier created and the other becomes `appointment.cancelled_by_centre` with `duplicate_merged`; a confirmed pair of live requests closes A's with `merged_into_live_request`, moves its pledges and tells each pledged donor; an intent inside a moved centre-recorded deferral ends with `not_eligible_on_date` and the merge notice does not mention it.
26. **AC-26 (BR-24)** Given A's leaderboard opt-in dated after B's refusal, the survivor's opt-in is on; given previous surnames on both, both are kept; given differing centre groups, the DPR-01 conflict opens without any automated message.
27. **AC-27 (BR-26, BR-28)** The survivor's completion notice carries the GAM-02 tier and GAM-06 path lines, no tier-up message is sent, duplicate badges are revoked with `recomputed_after_merge` and A's leaderboard rows are gone; signing in with A's number before `account.merge_reversal_days` ends shows the ACC-01 BR-10 page.
28. **AC-28 (BR-27; E-18)** Given role assignments on both, the non-survivor's become `role_assignment.revoked` and each granting administrator gets a Task; a suspension in force on A applies to B.
29. **AC-29 (BR-29, BR-30, BR-31; E-29)** Given a desk check within `account.merge_reversal_days` showing that A's holder is another person, after a second approval A is `account.active`, records tagged with A return, a reversed duplicate returns as `donation.pending_verification`, ended plans stay ended, A has no phone binding and B is told; after the window "Start reversal" is unavailable.
30. **AC-30 (BR-32; section 10)** Every take, reveal, photo opening, request, decision, approval, notice, dispute, execution and reversal writes an audit entry with role and scope.
31. **AC-31 (BR-14; E-6, E-8, E-9)** Given namesakes with the same date of birth and different PINFLs, only `not_duplicate` can close the pair; given one PINFL with a passport on one account and an ID card on the other, the document numbers raise no `binding_conflict` and after a merge the latest checked document is current; given a foreigner with two passport numbers, "Propose merge" stays disabled until a desk check records both documents.
32. **AC-32 (BR-19, BR-28; E-11, E-13, E-14, E-27)** Given a new holder of a merged number who proves to support within `account.merge_reversal_days` that it is theirs, support releases it and registration can proceed; given a holder disputing by phone, support records the dispute only after the holder enters a one-time code sent to that account, and support never sees the code; given an SMS-only holder, the SMS link opens S7 after sign-in; given GMA-08 items held `merge_pending`, GMA-08 receives the outcome and after a merge the items sit on the survivor.
33. **AC-33 (BR-2, BR-4, BR-21; E-2, E-30 to E-34)** An answer arriving after a default decision opens a new case; after the survivor is deleted within the reversal window "Start reversal" is unavailable; in a surge or an outage no case changes without a reviewer's commit and drafts survive a lost connection; a public holiday is skipped by due dates while windows count calendar days; a requester under review can still submit an anonymised request at `identity_level.level_0`.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| [02 §17 OI-09] | BR-18 to BR-30 | `account.merge_dispute_days` and `account.merge_reversal_days` (section 16.8), confirmed here; `account.merge_reminder_days` proposed | USR-02 | Parameters through CFG-03 |
| [02 §17 OI-08] | BR-4, BR-7, BR-8 | Section 16.6 timers; three `identity_level.*` parameters proposed | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | Parameters through CFG-03 |
| [02 §17 OI-18]; [00 §6.2] PR-1 | BR-11 (what a binding change unlocks) | Level 1 (rule C-5; section 8.4) | ACC-03 and ACC-07 | Read from ACC-03 |
| [02 §17 OI-25] | BR-27 | Sanctions in force on either account apply to the surviving account | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | Confirmed here and in SAF-04 BR-31 |
| `OD-14` | Section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| `OD-09` | Section 10; consent precedence (section 7 E) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Consent records keep their form and date |
| `OD-05` | Section 10 (deferrals relinked by a merge) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | Visibility applied by DNR-09 and PRV-02 |
| [03 U1], [03 U5] | BR-2, section 11 | Check digit never decides; phone history is context only | State Personalization Center; product | LOC-02 and SAF-03 rules |

1. **Q-1 Work status.** Cases carry a work status attribute (section 5.4) rather than a machine of [02]. Recommended: keep it an attribute, like a Task. Owner: owner of [02].
2. **Q-2 SLA clock.** [02 §8.4.3] counts days in `under_review`; BR-4 stops the clock while the holder is asked, a proposal is in its window or the case waits. Recommended: adopt this reading. Owner: owner of [02] with ACC-03.
3. **Q-3 New parameters.** `identity_level.priority_review_sla_working_days`, `identity_level.information_wait_days`, `identity_level.evidence_retention_days` and `account.merge_reminder_days`. Recommended: add them to [02 §16.6] and [02 §16.8] with the defaults of section 6. Owner: owner of [02].
4. **Q-4 Early execution.** Should a merge execute before the window ends when every holder confirms and control of all accounts was shown? Recommended: no at MVP; review with six months of dispute data. Owner: product.
5. **Q-5 Document photos.** Is a document image with a face photo biometric data under ZRU-547 Art. 27-1, and how long may misuse evidence be kept before PRV-04? Recommended: store it in-country as if it were, never send it to a processor, and list misuse evidence in the draft retention register now. Owner: legal with the `compliance_officer`.
6. **Q-6 Reversal window.** Should a reversal case opened inside `account.merge_reversal_days` keep the window open until it is decided? Recommended: yes, as an amendment to [02 §10.1.3]; until then reversal cases are priorities (BR-29). Owner: owner of [02].
7. **Q-7 Restoring reversed duplicates.** `donation.reversed` is terminal, so BR-30 re-enters such records through their entry routes. Recommended: confirm, with priority in DNR-08 and GMA-08. Owner: owner of [02] with SHD-05.
8. **Q-8 Re-binding a removed key.** BR-11 requires a desk check (or state verification from V1) to bind again a key removed by a decision. Recommended: adopt in ACC-03. Owner: ACC-03.
9. **Q-9 Unconfirmed age.** An `age_check` without an adult document goes to the `compliance_officer` (BR-13). Recommended: closure after a further notice, under ZRU-547 Art. 21. Owner: legal.
10. **Q-10 Reason codes.** CFG-07 families `identity_review_outcome` and `merge_dispute_reason` (section 7). Recommended: accept with the codes listed, misuse and transfer variants internal-only. Owner: CFG-07.
11. **Q-11 Binding at proposal.** BR-16 moves the binding to the survivor when a proposal takes effect, reading "the review clears or corrects the binding" of [02 §8.4.1]. Recommended: confirm, since it keeps staff survivors working and stops the account merged away from pledging. Owner: owner of [02] with ACC-03.
12. **Q-12 Desk check without a visit.** BR-9 asks DNR-01 to serve a person who comes only for an identity check. Recommended: accept, at the desk's convenience and without an attendance. Owner: DNR-01.
