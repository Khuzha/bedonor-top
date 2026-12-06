# MOD-01 — Request moderation: approve, reject, transfer

| Field | Value |
|---|---|
| Feature ID | MOD-01 |
| Portal | Blood Center Portal |
| Area | Request Moderation and Replacement Cases (MOD) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-04, REQ-01, ONB-04, NTF-01, STK-02, HOS-01, CFG-07 |
| Related | Depend on it: REQ-03, ONB-06, MOD-03, MOD-06, MOD-07, OUT-02, RPT-01, TRS-01; V1 HOS-03; V2 TRS-05. Uses or is used by: ACC-05, ACC-07, ONB-03, ONB-05, SHD-03, SHD-06, MOD-02, REQ-04, REQ-05, RSP-03, RSP-05, PRV-01, PRV-03, PRV-05, SAF-01, SAF-02, SAF-04, SAF-05, STK-01, STK-04, SCH-01, OUT-01, TRS-02, CTR-05, CFG-03, CFG-06, NTF-03, LOC-01, LOC-02, LOC-03, USR-06, PUB-04, ONB-02, DNR-09, USR-04, PRA-03, PRV-04; V1 CTR-03, CTR-04, OUT-03, TRS-03, ANA-01 |

## 1. Summary

MOD-01 is the Blood Center Portal inbox in which a centre decides on every blood request [00 §2.2 Blood request] addressed to it before anything reaches donors or the public. For each request in `request.pending_moderation` [02 §3.1] the centre moderator sees an SLA clock and the expected time to decision that the requester is shown, likely duplicates, the trust markers of SAF-01, SAF-02 and SAF-05, and the stock and need-level context of the requested groups (STK-01, STK-02). The centre moderator verifies the need through the callback numbers the hospital directory lists (HOS-01) or the requisition [00 §2.2 Requisition], completes the PII checklist [00 §2.14 PII checklist] against the exact public preview, sets the accepted groups and components [00 §2.2 Accepted groups and components], target, donation site and instructions, and then approves (which starts fan-out), asks for information, rejects with a coded reason (CFG-07), transfers to another centre or removes the request as invalid. The same request view handles re-moderation after a material change, closure of a live request for a centre reason and the centre's part in appeals against its decisions. It serves the registrar who is also a centre moderator who fears approving a scam [00 P6], the family waiting for a decision tonight [00 P3] and the transfusiologist who wants fewer fake requests in the hospital's name [00 P5]. Reference practice: DonorUA's coordination centre reviews every request form before notifying donors; Blood Link checks the hospital requisition before any alert; eRaktKosh lets the receiving blood centre accept or reject and texts the patient; Simply Blood runs an automated review in minutes; DonorSearch publishes patient cards with "on moderation" and "rejected" statuses but no centre approval. None publishes a rejection-reason taxonomy, a resubmission rule or a route of appeal against a decision, which MOD-01 adds (research matching-platforms §2.4, donorsearch §2.9, center-operations §2.11).

## 2. Goals and non-goals

- **Goals:**
  - At least 90% of requests decided within the moderation SLA target in force when their clock started (shared with ONB-05 G5); median time to first decision at most 30 minutes for urgent requests inside moderation hours and 4 working hours for standard ones.
  - Zero approvals while `request.on_hold` or without a verification record, a passed PII checklist and a donation site, in the monthly audit sample.
  - Fewer than 1 upheld `personal_data_exposed` report per 1,000 approved requests (shared with REQ-01).
  - At most 0.5% of approved requests later removed with group `invalid_or_fraud`.
  - At least 90% of confirmed duplicates stopped before both copies are live.
  - No requester ever sees an expected decision time in the past.
- **Non-goals** (owner in brackets): the request machine, closing reasons and timers (SHD-04); the request form, its checks and markers (REQ-01); requester edits, answers, extensions and delegation (REQ-03); the public card and its staff preview (REQ-04); invitation links and invitee wording (REQ-05); the after-hours chain, on-call rota and auto-approval of desk and department requests (MOD-07, `OD-07`); opening and running replacement cases (MOD-02); pledge lists and crediting (MOD-03); desk-originated requests (MOD-06); matching and fan-out (RSP-01, RSP-05); call lists for requests without pledges (OUT-02); platform transfers, national routing and hospitals without a serving centre (TRS-02); held content and reports (SAF-05, TRS-01); review of appeals against decisions (SAF-04 with TRS-02); reason codes and their texts (CFG-07); the directory and its corrections (HOS-01); the staff-bot shell (ONB-06); department-authored requests (HOS-03, V1).

## 3. Users and roles

| Actor | What they do in MOD-01 |
|---|---|
| `centre_moderator` [00 role centre_moderator] | Full [00 §4.6 M29] on requests whose responsible centre is theirs: verify, ask, edit, set groups, approve, reject, transfer, remove as invalid, close for centre reasons. The on-call designation (MOD-07) adds nothing here |
| `centre_admin` | M29 read: inbox, clocks, decisions and requester-facing reasons, without centre-only fields; receives breach, "No eligible colleague" and directory Tasks |
| `centre_coordinator` | Receives "Suggest an outreach" Tasks and acts in OUT-01; no M29 right |
| `regional_coordinator` (V1) | Decides with the same screens when MOD-07 escalates to them; decides appeals against decisions in the viloyat ([00 §4.6 M40]); otherwise reads without centre-only fields |
| `platform_moderator` | Reads; decides on the centre's behalf only after MOD-07 or TRS-02 escalated the request to the platform (ACC-07 BR-23, `OD-06`); transfers through TRS-02 |
| `platform_admin`, `support_agent` | M29 read of state, centre, expected time and the requester-facing reason, to answer callers (USR-06) |
| `requester`, `guest`, invitees | Receive decisions and questions; answer in REQ-03; appeal through SAF-04 |
| `system` | Clocks, duplicate checks, warnings and Tasks |

Personas: [00 P6], [00 P3], [00 P5], [00 P8] (oversight), [00 P10] (escalations and appeals).

## 4. User stories

1. As a centre moderator [00 P6], I want urgent requests on top with a live countdown, so that families waiting tonight are decided first.
2. As a centre moderator, I want the hospital's and department's listed callback numbers beside the patient name, so that I verify in one call.
3. As a centre moderator, I want the card exactly as it will publish next to the PII checklist, so that no name or diagnosis slips out.
4. As a centre moderator, I want likely duplicates and related requests for the same patient side by side, so that donors are not split between copies.
5. As a centre moderator on my phone, I want to approve, reject or ask from the staff bot, so that a weak desk connection does not hold a family up.
6. As a requester [00 P3], I want a real expected decision time and a plain reason if refused, so that I know what to do next.
7. As a transfusiologist [00 P5], I want the centre to call only the numbers listed for my department, so that a number given by a scammer never verifies a fake request.
8. Unhappy: as a centre moderator whose cousin posted the request, I want it out of my queue, so that someone neutral decides.
9. Unhappy: as a centre moderator receiving a request for a hospital we do not serve, I want to transfer it with the family informed, so that nobody waits for the wrong centre.
10. Unhappy: as a family whose request was rejected, I want to resubmit or lodge an appeal against the decision, so that a mistake can be corrected.

## 5. How it works

### 5.1 Entry points

- "Requests" (So'rovlar / Запросы) in the Blood Center Portal menu, opening the inbox S1 with the count of items to decide.
- Portal notices and staff-bot messages for new, answered, transferred and overdue items (section 9), each opening S2; MOD-07 escalation messages after hours.
- Staff-bot cards with quick actions (ONB-06, BR-28).
- Tasks in S1: verification follow-ups, transfer offers, information asked for appeals against decisions, platform questions on request facts (TRS-01), donation-site takeovers (ONB-03 BR-10).
- Links to S2 from MOD-02, MOD-03, OUT-02 and DNR-09.

### 5.2 Main flow

A standard replacement request submitted during moderation hours:

1. REQ-01 commits `request: draft → pending_moderation`. MOD-01 starts the SLA clock, computes the expected decision time (BR-5, BR-6), runs its duplicate check (BR-8) and notifies the centre's eligible centre moderators.
2. A centre moderator opens S2; the read is audited (BR-30) and colleagues see who has it open (BR-3).
3. The centre moderator reviews the need, duplicates, trust markers and stock context (BR-8, BR-16, BR-17).
4. The centre moderator calls a number HOS-01 lists for the hospital or department and records the verification (BR-9), opening the requisition if attached (BR-11).
5. S3 proposes the accepted groups (the need profile or "any"), serving types, target from the hospital-stated quota, donation site, instructions and search-until (BR-13 to BR-15); the centre moderator keeps or changes them, giving reasons where required.
6. The centre moderator opens the preview S4 and ticks the PII checklist, editing out anything that breaks it (BR-12).
7. "Approve" checks every condition at commit and performs `request: pending_moderation → active` with its snapshots (BR-18). The requester is told; fan-out (RSP-05) and the card (REQ-04, PUB-04) follow from the state; MOD-02's case step opens for the replacement case.

### 5.3 Alternative flows

- **A. Ask for information.** Templates and optional text (BR-19); the answer returns the item with a new clock, labelled for the asker.
- **B. Reject.** Code, note where required and a preview of what the requester reads (BR-20).
- **C. Transfer before approval.** Receiving centre and code; the request moves with a new clock (BR-21).
- **D. Transfer after approval.** An offer the receiving centre accepts or declines (BR-22).
- **E. Duplicate, removal, closure, re-moderation.** BR-8, BR-23 to BR-26.
- **F. Urgent and after hours.** The urgent clock, then MOD-07's chain: the on-call centre moderator, the regional coordinator (V1) and a platform moderator acting for the centre decide on the same screens (BR-1, BR-5).
- **G. Staff bot, resubmission, appeal.** BR-28, BR-17, BR-27.
- **H. V1 department requests.** HOS-03 requests carry the attesting-physician mark, which verifies as `department_attested`; auto-approved ones never enter the inbox (`OD-07`).

### 5.4 States and transitions

MOD-01 adds no states or transitions ([00 §5.5] RF-3). It performs the centre's decisions on the `request` machine [02 §3.1]; every other transition belongs to its owner.

| State | Meaning in MOD-01 | Allowed transitions (MOD-01 decisions) | Who/what triggers | Side effects |
|---|---|---|---|---|
| `request.pending_moderation` | In "To decide" | → `request.active` (approve, BR-18); → `request.needs_changes` (ask, BR-19); → `request.rejected` (BR-20); → `request.pending_moderation` (transfer, BR-21); → `request.cancelled` (remove as invalid, BR-23) | `centre_moderator`; escalated deciders (BR-1); `system` expiry (SHD-04) | A new clock on every entry (BR-5); approval snapshots; section 9 messages |
| `request.needs_changes` | In "Waiting for the family" | → `request.rejected` (BR-20); the answer (REQ-03) returns it to `request.pending_moderation` | `centre_moderator`, `requester`, `system` timeout | SHD-04 reminder and timeout |
| `request.active`, `request.partially_covered`, `request.covered` | In "Live" | Transfer accepted by the receiving centre, coverage kept (BR-22); → `request.cancelled` (BR-23); → `request.closed` (BR-24); → `request.pending_moderation` (centre material change, BR-26) | Responsible or receiving `centre_moderator` | `pledge: confirmed → pledged` on transfer [02 §4.1]; [02 §15.3] on endings; [02 §3.4] invariant 6 |
| `request.rejected`, `request.cancelled`, `request.closed` | In "Decided" | Resubmission (REQ-01 BR-33), an upheld appeal against the decision (TRS-02), a restore or a re-open in error (BR-23, BR-24) | `requester`, `platform_moderator`, `centre_moderator` | Tasks for appeals against decisions (BR-27) |

Read without change: the flags `request.on_hold`, `request.urgent`, `request.replacement`, `request.hidden_from_public`, `request.stale`, `request.desk_authored` [02 §3.1]; `appeal.pending_review`, `appeal.in_review`, `appeal.needs_info`, `appeal.upheld` [02 §13.3]; `need_level.critical`, `need_level.needed` [02 §14.1]; `report.escalated` [02 §13.1]; `centre.active`, `centre.suspended` [02 §9.1]; `role_assignment.active` [02 §10.3]; `identity_level.under_review` [02 §8.4]; `pledge.confirmed`, `pledge.pledged` [02 §4.1].

### 5.5 Screens and key UI elements

- **S1 Inbox.** Tabs "To decide" (held items included), "Waiting for the family", "Tasks", "Live" and "Decided" (filtered by date). Rows: short code, urgency chip, SLA countdown coloured on time, due soon or overdue (BR-7), need type, component, hospital and department, amount, needed-by, markers (likely duplicate, need type unclear, other centre suggested, held, reported, pattern hint, resubmission count, re-moderation, transferred in, escalation step, guest, verification pending) and presence ("Open by NAME"). Filters: urgency, component, hospital, marker, donation site. Empty: "No requests to decide." Error: "Could not load. Nothing has changed." While loading, the last list stays greyed with its load time.
- **S2 Request.** Header: state, code, due time and class, submission time and channel, the requester's language chip (LOC-01 BR-29). Blocks: Patient and hospital (patient name for the centre, age band, hospital, department, unlisted-hospital text, HOS-01 callback numbers with "Call" and "Record verification"); Need (need type, component, patient group and any original text, proposed groups, amount, unit and conversion, repeated schedule, needed-by, search-until, visiting window); Requester (given name and verified number, guest or account, claim status, relationship, basis, which consents exist, contact person); Public content (display mode, name, photo, message, board choice); Requisition; Duplicates and related; Context (STK-01 panel with STK-04's line, STK-02 levels, SCH-01 free places at the proposed site); Trust (held banner, reported marker, pattern hint, earlier rejections); Timeline (transitions, questions and answers, messages with their NTF-01 outcome). Actions: "Approve", "Ask for information", "Reject", "Transfer", "Remove as invalid", "Declare a conflict", "Refer to platform"; on live requests "Edit", "Offer a transfer", "Close" and MOD-03's pledge tab.
- **S3 Decision panel.** SHD-03's compatible-groups panel (groups, serving types, "K-negative required", target and formula), donation site with its step and "Change" (ONB-03 BR-10), instructions per locale, search-until, urgency, the verification record and the checklist. "Approve" stays disabled with the unmet conditions listed.
- **S4 Preview.** REQ-04 S7 in every live locale beside the checklist.
- **S5 Dialogs.** Ask (templates, text, preview in the requester's language); Reject and Remove (code picker, note, the person's text, pledges that will be released); Transfer (centres marked "serves this hospital", "collects COMPONENT" and enablement; code; note); Close (codes allowed to the centre; a confirmation step for protected codes).
- **S6 Transfer offer.** The anonymised summary, the sender's code and note, "Accept" and "Decline" (note required).

## 6. Business rules

**Access and safeguards**

- **BR-1 Deciders.** Only a `centre_moderator` with a usable assignment at the responsible centre decides ([00 §4.6 M29]; ACC-07), while the centre is `centre.active` and CTR-05 lets it moderate requests (`OD-04`). A `regional_coordinator` (V1) or `platform_moderator` decides only a request that MOD-07 or TRS-02 escalated to them, on S2 and S3, recorded on behalf of the centre with the step (ACC-07 BR-23; `OD-06`); before that a platform attempt is refused with "Not escalated to the platform", and after it the centre moderators of the centre are told. Every other M29 holder reads. A request is in exactly one centre's inbox ([02 §3.4] invariant 2).
- **BR-2 Conflicts.** A centre moderator whom ACC-07 BR-19 (b) bars from a request (requester, delegate, contact person by phone number, pledge holder, recorded relative donor) never sees it in the queue and is refused on a direct link; "Declare a conflict" removes an item for good (ACC-07 BR-20). With no eligible centre moderator left the item shows "No eligible colleague", each `centre_admin` gets one Task and an urgent request follows MOD-07 to the platform (ACC-07 BR-33).
- **BR-3 Concurrency.** Every decision names the request version reviewed; a commit against a changed request is refused with "This request changed" and a diff, and of two decisions the first committed wins, the other seeing "Decided by NAME at HH:MM" ([02 §1.6] R-4). Presence is shown, never locked.

**Clock and expected time**

- **BR-4 Inbox order.** S1 lists the centre's requests in `request.pending_moderation` and `request.needs_changes` and its open Tasks; urgent before standard, then by due time. Held items stay listed with "Held for platform review".
- **BR-5 SLA clock.** A clock starts at every entry to `request.pending_moderation`: submission, resubmission, an answer, a transfer received or a material change. Urgent requests count calendar minutes against `request.moderation_sla_urgent_minutes`; standard ones count moderation working time (ONB-05 BR-26, BR-34 (c)) against `request.moderation_sla_standard_working_hours`, so nights and CFG-03 days off pause them. The target is the stricter of the platform value and the centre's ONB-05 BR-28 value in force at the start. A decision stops the clock; a change of moderation hours recomputes the due time, never earlier. An urgent request that arrives outside moderation hours, or is still undecided when they end, follows MOD-07's chain, whose steps show on the item ([02 §3.5]).
- **BR-6 Expected time to decision.** MOD-01 computes it: on REQ-01 S8 as an estimate for a submission made now, then as the due time for REQ-01 S9, the received message and REQ-03, shown as "Expected decision by HH:MM, DD.MM.YYYY"; for an urgent request outside moderation hours it is the time MOD-07 computes for its chain (`OD-06` default). It is recomputed at every new clock and transfer. Once passed undecided, the requester sees "Taking longer than expected" with the centre's official phone (ONB-02), never a past time; the duty phone of ONB-05 BR-27 is never shown to requesters.
- **BR-7 Warnings.** An item is "Due soon" once `request.moderation_due_soon_percent` (proposed) of its target has elapsed and "Overdue" after it. At breach each eligible centre moderator is told once and each `centre_admin` gets a Task; CTR-03 reads breaches from V1. An item whose search-until is today carries "Search ends today" and sorts first in its class; undecided at 23:59 it expires under SHD-04 with `no_moderation_decision` (CFG-07).

**Review**

- **BR-8 Duplicates and related requests.** On entry and on opening, MOD-01 re-runs REQ-01 BR-26's match against the centre's live requests (same hospital; same component, `unspecified` matching any; same patient name after LOC-02 normalisation) and shows "Likely duplicate"; the same patient and hospital with another component as "Related"; and the same patient and component at another centre's hospital as "Possible transfer", showing only that centre, the hospital's city, the state and the date. No requester learns of another request. Actions:
  - a duplicate in `request.pending_moderation` or `request.needs_changes`: "Reject as duplicate" with `duplicate_request`, after phoning the contact person; the explanation says the centre already handles this need;
  - a duplicate already live: "Merge" closes it with `merged_into_live_request` (group `duplicate_merged`), its pledges moving to the surviving request [02 §15.3];
  - a copy made in bad faith: remove with `duplicate_of_live_request` (BR-23);
  - "Possible transfer": "Ask TRS-02" opens a TRS-02 Task naming both codes.
- **BR-9 Verification.** Approval needs a verification record with outcome `confirmed` by one method: `hospital_callback` (a number HOS-01 lists for the hospital or department); `requisition_checked` (the upload names the hospital, department and patient and looks issued by the hospital); `seen_at_desk` (the family showed the hospital's document at the desk); `known_case` (an open replacement case of this centre for the same admission, SHD-06); from V1 `department_attested` (HOS-03). A number supplied by the requester, the contact person or the message never verifies. For an unlisted hospital the centre moderator may call its switchboard from an official source named in the note, and each `centre_admin` gets a Task to propose the entry (HOS-01). With a reported marker or pattern hint (BR-17) only `hospital_callback` and `seen_at_desk` verify. Each attempt records method, number reference, the hospital person's role, outcome (`confirmed`, `not_confirmed`, `no_answer`, `details_differ`), time and note; `details_differ` leads to corrections under BR-12 to BR-14. A resubmission or re-moderation keeps an earlier `confirmed` record only if the hospital, department, component and patient name are unchanged.
- **BR-10 Urgent exception.** For an urgent request with at least one recorded `no_answer` callback, the centre moderator may approve with method `urgent_unverified` and a reason of 10 to 300 characters. The request shows "Verification pending" and a Task to verify is due `request.moderation_sla_urgent_minutes` after approval, or after the next moderation period starts when approved outside it. A failed later check leads to correction (BR-26), removal (BR-23) or closure (BR-24). Never offered on held, reported or pattern-hinted items.
- **BR-11 Requisition.** Only eligible centre moderators of the responsible centre and escalated deciders open it (REQ-01 BR-22), in a watermarked viewer without download or print; each opening is audited; never on the staff bot; deleted `request.requisition_delete_after_days` after the end state.
- **BR-12 PII checklist and edits before approval.** Approval needs every item of the checklist version in force ticked after S4 was opened in at least the requester's locale: (1) an anonymised card shows no patient name or photo, and a named card only the consented name and photo (PRV-05); (2) a photo shows only the adult patient, with no document, screen, ward or other person; (3) the message names no diagnosis, ward or bed and no other person, and holds no phone, card or bank number, link, or money or transport wording; (4) the instructions hold only centre information. To meet it the centre moderator may delete text from the message (never add statements), switch a named request to anonymised, remove the photo or set `request.hidden_from_public`, never the reverse. The centre moderator may also correct the department, the patient name for the centre after the hospital call, the needed-by time, and the hospital when routing still returns this centre (otherwise BR-21). Relationship, basis, contact person, consents and attestation change only through a question (BR-19). Edits are audited with before and after values, and the approval message lists changed public fields.
- **BR-13 Groups, serving types and target.** S3 is SHD-03's compatible-groups panel. Replacement requests default to the centre's need profile (ONB-05 BR-29) or "any" ([01 §10.6] M-01); group-specific ones to SHD-03 BR-23's proposal, which the centre moderator narrows or widens with a reason and SHD-03's warnings ([01 §10.6] M-02, M-04; CNF-51). Only the centre moderator sets "K-negative required" (SHD-03 BR-24; [01 §10.6] M-05). The target is derived from the hospital-stated quota through `matching.<component>.units_per_donation_count` for replacement requests (`OD-08`; SHD-03 BR-16) or entered as donors needed; an override needs a reason of 10 to 300 characters. Groups never follow the patient's group automatically ([02 §3.4] invariant 3).
- **BR-14 Component, urgency and dates.** A component `unspecified` must be set before approval. The urgency class may change with a reason; "urgent" needs needed-by within `request.urgent_window_hours` (REQ-01 BR-12), and a change affects only later clocks. Search-until is proposed as the needed-by date, else approval plus `request.search_until_default_days`; it is never earlier than today nor later than approval plus `request.search_until_max_days`. A needed-by already passed shows "Needed-by passed"; the centre moderator may still approve with a new search-until when the hospital still asks for replacement.
- **BR-15 Donation site and instructions.** ONB-03 BR-10 decides the donation site: its proposal and step, "Change" among eligible sites, and no approval without one. Instructions start from the site's default (ONB-05 BR-30), stay editable per locale and pass SAF-05's patterns; contacts come only from the centre's official variables.
- **BR-16 Stock context and outreach.** For viewers with [00 §4.6 M34] rights, S2 places STK-01's panel with STK-04's line and STK-02's levels for the accepted groups at the donation site (STK-01 BR-30, STK-02 BR-21). The context never blocks or proposes a decision. When an accepted group is `need_level.needed` or `need_level.critical` there, "Suggest an outreach" (the inventory's "convert to appeal", meaning a shortage appeal, not an appeal against a decision) opens one Task for the centre's `centre_coordinator`s, else its `centre_admin`s, naming the code, component and groups, with a link to OUT-01's request or group call-up; from V1 it also offers OUT-03. One open suggestion per request.
- **BR-17 Trust markers.** S2 shows the held banner, disabling approval until TRS-01 clears `request.on_hold` while asking, rejecting and transferring stay possible (SAF-05; [02 §3.4] invariant 3); SAF-02's reported marker (SAF-02 BR-16), which follows the request on a transfer; SAF-01's pattern hint (SAF-01 S9); the resubmission count with the previous code and note. A resubmission beyond `request.resubmission_cap` arrives held with a `capped_resubmission` item (REQ-01 BR-33). "Refer to platform" opens a SAF-02 staff referral (SAF-02 BR-20). TRS-01 questions on request facts (`report.escalated`) arrive as Tasks answered by a note; request facts stay the centre's decision ([02 §13.1.2] invariant 6).

**Decisions**

- **BR-18 Approve.** At commit: not `request.on_hold`; a verification record (BR-9, BR-10); the checklist (BR-12); component, groups, serving types and target (BR-13, BR-14); search-until within limits; a donation site (BR-15); the reviewed version current (BR-3); a named display only while the requester is at `identity_level.level_1` or above, otherwise approval switches it to anonymised and says so. The transition `request: pending_moderation → active` stores SHD-03 §7.8's snapshots, the donation site and step, instructions, verification method and checklist version. For a replacement request MOD-02's case step opens at once (link an open case of the same admission or open one with the confirmed quota); if left, MOD-02 keeps a Task. A CFG-06 switch blocking fan-out or the public board does not block approval: S3 warns and the request works through the family link and the centre ([02 §1.6] R-7). A requester under suspension gets the effects of [02 §15.2]: card hidden, no budgeted fan-out.
- **BR-19 Ask for information.** One or more seeded templates (section 7) and optional text of up to 500 characters, checked by SAF-05's patterns and sent as typed; `request: pending_moderation → needs_changes`, with SHD-04's reminder and `request.needs_changes_timeout_hours`. The answer (REQ-03) returns the item with a new clock, labelled "Answer to your question" and notified to the asker; any eligible centre moderator may decide. A guest gets the guest variant and must claim to answer (REQ-01 BR-31); S5 says so and suggests a call. Held requests may be asked about.
- **BR-20 Reject.** One code of CFG-07's `request_rejection` family; (n) codes and `other` need a staff note (CFG-07 BR-8). The requester reads the code's explanation in their language, or the generic one for internal-only codes, with the resubmission route (`request.resubmit_window_days`, `request.resubmission_cap`) and the route of appeal against the decision (`appeal.request_window_days`, SAF-04 BR-24). Invitation pledges are released [02 §15.3]; S5 states their number first. `suspected_fraud` (i, w) adds SAF-01's scam reminder for invitees with pledges and opens a SAF-02 staff referral carrying the note.
- **BR-21 Transfer before approval.** From `request.pending_moderation` only. The receiving centre is `centre.active`, allowed to moderate (CTR-05), enabled for requests in its region (CFG-06) and not the sender; the picker lists the hospital's serving and fallback centres first (HOS-01) and marks whether a site collects the component (SHD-03 BR-13). A `request_transfer` code is required: `hospital_served_by_other_centre`, `component_not_collected_here`, `centre_capacity`, `requester_asked_for_other_centre`, `routing_correction`, or `other` with a note; `responsible_centre_unavailable` is the platform's. `routing_correction` also gives each `centre_admin` a directory-correction Task (HOS-01). The request keeps its codes, invitation link and markers; the receiving centre starts a new clock; the requester and invitees with pledges are told the new centre. Centres may transfer a request at most `request.centre_transfer_cap` times (proposed); beyond that "Transfer" opens a TRS-02 Task instead.
- **BR-22 Transfer after approval.** The sending centre never moves a live request alone ([02 §3.4] invariant 2). "Offer a transfer", under BR-21's checks and codes, places an offer Task at the receiving centre with its own clock of the request's class while the request keeps recruiting. Acceptance by a receiving `centre_moderator` performs the transfer: coverage kept, each confirmed visit returns to `pledge.pledged` for re-confirmation (RSP-03), the donation site is re-resolved at the receiving centre (ONB-03 BR-10 (e)) and the requester is told. A decline needs a note and goes back to the sender; an offer open at its due time becomes a TRS-02 Task. One open offer per request.
- **BR-23 Remove as invalid.** From `request.pending_moderation` and the live states, not from `request.needs_changes` [02 §3.1], with a `request_end` code of group `invalid_or_fraud`: `fraud_or_scam`, `impersonation`, `consent_not_obtained` (after PRV-05 verifies the patient or representative) or `duplicate_of_live_request`. Pledges are released and invitees and pledged donors get SHD-04's neutral notice, with SAF-01's safety reminder for (w) codes; `frd` codes open a SAF-02 staff referral so that the account is reviewed (USR-04; TRS-03 from V1). The removal is appealable (SAF-04 BR-24); a `platform_moderator` may restore an error within `request.reopen_window_hours`.
- **BR-24 Close a live request.** With the reasons [02 §3.3] gives `centre_moderator`: `covered_from_stock`, `no_longer_needed`, `patient_discharged_or_transferred`, `patient_died` (protected: a confirmation step and SHD-04's compassionate stop) and `patient_withdrew_consent` (after PRV-05 verification); merging follows BR-8. A closure in error may be re-opened within `request.reopen_window_hours`, never for compassionate, takedown or fraud reasons ([02 §1.6] R-6).
- **BR-25 Re-moderation.** A request back in `request.pending_moderation` after a material change shows the diff, its open pledges and the earlier snapshots pre-filled; BR-8 to BR-18 apply again. Rejecting it releases every open pledge, which S5 states with the count; a hospital served by another centre calls for BR-21 instead.
- **BR-26 Centre edits after approval.** At once, without re-moderation: BR-12's disclosure-reducing edits, `request.hidden_from_public`, the donation site (ONB-03 BR-10 (b)), instructions, a raised target with a reason (SHD-03 BR-16) and the urgency class. Changing the component, accepted groups or hospital, or lowering the target, is a material change: the request returns to `request.pending_moderation` with [02 §3.4] invariant 6's effects and BR-25 applies.
- **BR-27 Appeals against decisions.** Rejection and removal notices carry SAF-04's "Appeal" action (SAF-04 BR-24). The deciding centre sees the appeal against the decision on S2 from `appeal.pending_review`, may add one note and gets a Task when the reviewer moves it to `appeal.needs_info`, due within `appeal.needs_info_timeout_hours`. No staff of the deciding centre reviews it (SAF-04 BR-25). An `appeal.upheld` request becomes `request.active` through TRS-02 on the centre's behalf and the centre moderators of the centre are told; a resubmission cancels an open appeal against the decision ([02 §13.3.2] invariant 3).
- **BR-28 Staff bot.** ONB-06 shows a MOD-01 item as a card with anonymised content only: code, urgency, due time, need type, component, proposed groups, target, needed-by, search-until, hospital and department, the message to donors, markers and verification state; never the patient name, any number, relationship, basis or requisition. "Open in portal" leads to S2 behind sign-in. "Approve" appears only when a verification is recorded, the item is not held, the display is anonymised without a photo and the centre moderator confirms the four checklist items on the card; it accepts every proposal unchanged (SHD-03; ONB-03 BR-10 (b)). "Ask" offers templates without text; "Reject" offers codes needing no note. Transfers, removals, closures and edits need the portal. Bot actions are the same audited operations with channel `staff_bot` [00 §2.11 Staff bot].
- **BR-29 Messages.** Requester messages go through NTF-01 in the requester's language with CFG-07 texts (CFG-07 BR-6), in guest variants for unclaimed guest requests (REQ-01 BR-31), with no reason text or patient detail in SMS (CFG-07 BR-11; [00 §5.1] MS-4) and non-emotive wording ([00 §5.6] WR-10). Messages about other people stay neutral ([00 §5.1] MS-3). Staff messages carry BR-28's anonymised content.
- **BR-30 Audit.** With actor, role, scope, channel, on-behalf flag and time (PRV-03; [02 §1.6] R-2; [00 §4.7 SG-13]): each opening of S2 with centre-only fields, each requisition view, callback attempt, checklist completion, edit with before and after, question, decision with code, note and reviewed version, transfer offer and answer, conflict declaration, outreach suggestion and referral.

**Parameters and settings.** Existing parameters keep their values in their home sections ([00 §5.5] RF-2). The two proposed ones and the settings are seeded configuration [00 §2.15 Seeded configuration] changed by `platform_admin` through a configuration release until an editor exists.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `request.moderation_sla_urgent_minutes`, `request.moderation_sla_standard_working_hours` [02 §16.1] | As [02 §16.1] | `platform_admin`; a `centre_admin` tightens (ONB-05 BR-28) | BR-5, BR-10 |
| `request.resubmit_window_days`, `request.resubmission_cap` [02 §16.1] | As [02 §16.1] | `platform_admin` (MOD-01 owns them) | BR-17, BR-20 |
| `request.needs_changes_timeout_hours`, `request.search_until_default_days`, `request.search_until_max_days`, `request.reopen_window_hours` [02 §16.1] | As [02 §16.1] | SHD-04 owner | BR-14, BR-19, BR-23, BR-24 |
| `request.requisition_delete_after_days` [02 §16.1] | As [02 §16.1] | PRV-04 owner | BR-11 |
| `request.escalation_on_call_minutes`, `request.escalation_regional_minutes`, `request.escalation_platform_minutes` [02 §16.1] | As [02 §16.1] | MOD-07 | BR-5, BR-6 |
| `request.urgent_window_hours` (REQ-01, proposed) | As REQ-01 | `platform_admin` | BR-14 |
| `matching.<component>.units_per_donation_count` (SHD-03) | As SHD-03 | `platform_admin` with RBTC sign-off | BR-13 |
| `appeal.request_window_days`, `appeal.needs_info_timeout_hours` [02 §16.11] | As there | SAF-04 owner | BR-20, BR-27 |
| `request.moderation_due_soon_percent` (proposed for [02 §16.1]) | 75 | `platform_admin` | BR-7 |
| `request.centre_transfer_cap` (proposed for [02 §16.1]) | 2 | `platform_admin` | BR-21 |

| Setting | MVP seed | Who can change |
|---|---|---|
| Question templates | Section 7 list, texts through LOC-03 | `platform_admin`, reviewed by `compliance_officer` |
| PII checklist items | BR-12 items, version 1 | As above |
| Moderation hours, SLA targets, need profile, instructions | ONB-05 seeds | `centre_admin` (ONB-05) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to whom) |
|---|---|---|---|---|
| Clock | Start; class `urgent` or `standard`; target and its source (platform or centre); due time; stop time; breach flag; escalation step (MOD-07) | System | BR-5 | Centre M29 roles; requester sees the expected time only |
| Verification attempt | Method (`hospital_callback`, `requisition_checked`, `seen_at_desk`, `known_case`, `department_attested` V1, `urgent_unverified`); HOS-01 number reference or official source text 3-120; person role (`duty_doctor`, `transfusiologist`, `department_head`, `nurse`, `switchboard`, `other`); optional person name 0-60; outcome; time; note 0-300 | One `confirmed`, or `urgent_unverified`, before approval | BR-9, BR-10 | Hospital staff names are personal data; deciders of this request only |
| Checklist | Version; items ticked; locales previewed; time; actor | Before approval | BR-12 | Centre, platform |
| Edit | Field; before; after; reason 10-300 where required; time; actor | Per edit | BR-12 to BR-15, BR-26 | Before values of centre-only fields stay centre-only |
| Approval snapshot | SHD-03 §7.8 group and conversion snapshots; donation site and step; instructions per locale; search-until; urgency; verification method; checklist version | On approval | BR-18 | Card shows groups, target, site, instructions |
| Question | Template keys; text 0-500; time; asker; answer time | Per question | BR-19 | Requester sees the rendered text |
| Decision | Kind (`approved`, `asked`, `rejected`, `transfer_made`, `transfer_offered`, `transfer_accepted`, `transfer_declined`, `removed_invalid`, `closed`, `merged`); CFG-07 family, code and version; note 10-500; reviewed version; channel `portal` or `staff_bot`; on-behalf flag and step; time; actor | Per decision | BR-18 to BR-26 | Texts per CFG-07 BR-8; notes staff only |
| Transfer | From and to centre; before or after approval; code; note; offer due time; answer, note, actor | Per transfer | BR-21, BR-22 | Both centres; platform |
| Duplicate link | Other request; `likely_duplicate`, `related` or `possible_transfer`; action | System | BR-8 | Other-centre links show minimal fields |
| Counters | Resubmissions; centre transfers | System | BR-17, BR-21 | Centre, platform |

Question templates (keys): `confirm_hospital_department`, `confirm_amount`, `confirm_component`, `confirm_patient_group`, `confirm_needed_by`, `add_requisition`, `confirm_representation`, `remove_personal_data`, `replace_photo`, `contact_unreachable`. Each has a staff label and a requester text in uz-Latn, uz-Cyrl and ru, with en for staff (LOC-03), written to CFG-07 BR-7's wording rules.

Reference data: CFG-07 families `request_rejection`, `request_transfer`, `request_end`; HOS-01 entries, departments, callback numbers and routing; ONB-05 moderation hours, SLA targets, need profile and instructions; ONB-02 official phone; ONB-03 sites; SHD-03 catalogue and proposals; CTR-05 capabilities; CFG-03 holiday calendar; CFG-06 switches; STK-01, STK-02 and STK-04 figures; SCH-01 free places.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two centre moderators decide at once, portal and staff bot | First commit wins; the other sees "Decided by" (BR-3) |
| E-2 | Requester edits or withdraws during review | Approval refused with the diff, or the item shows `request.cancelled` (BR-3) |
| E-3 | Two relatives submit in the same second | REQ-01 may miss both; MOD-01's re-run links them (BR-8) |
| E-4 | Same patient and component at another centre's hospital | "Possible transfer" with minimal fields; "Ask TRS-02" (BR-8) |
| E-5 | Red cells and platelets for one patient | "Related", not duplicates; one case may link both (MOD-02) |
| E-6 | Hospital confirms the patient but another quota | `details_differ`; target corrected with a reason; approval message lists it (BR-9, BR-13) |
| E-7 | Hospital does not know the patient | Reject `hospital_not_confirmed`; with fraud signs remove with `fraud_or_scam` (BR-20, BR-23) |
| E-8 | Requester offers a "doctor's mobile" | Never verifies (BR-9) |
| E-9 | No listed number answers for an urgent request at night | `urgent_unverified` after a recorded `no_answer`, with the follow-up Task (BR-10) |
| E-10 | Hospital not in the directory | Official switchboard, note, directory Task (BR-9) |
| E-11 | Diagnosis or phone number in the message | Deleted by the centre moderator; checklist item 3 (BR-12) |
| E-12 | Named request, requester now `identity_level.under_review` | Approved anonymised; requester told (BR-18) |
| E-13 | Photo of a child or of a document | Photo removed (BR-12) |
| E-14 | Component "Not sure" | Set after the call; no approval without (BR-14) |
| E-15 | No site of the centre collects the component | No donation site; transfer or reject `outside_centre_scope` (BR-15, BR-21) |
| E-16 | Needed-by passed before the decision | "Needed-by passed"; approve with a new search-until or reject `no_donors_needed` (BR-14) |
| E-17 | Search-until reached while pending | "Search ends today"; expiry at 23:59 with `no_moderation_decision` (BR-7) |
| E-18 | Standard request on a Friday evening before a holiday | Clock paused outside working time; expected time on the next working day (BR-5) |
| E-19 | Moderation hours changed while clocks run | Recomputed, never earlier (BR-5) |
| E-20 | Urgent request at 16:50, hours end at 17:00 | MOD-07's chain applies from 17:00 (BR-5) |
| E-21 | "Urgent" chosen to jump the queue | Downgraded with a reason; misuse may become a SAF-04 finding (BR-14) |
| E-22 | Item auto-held (SAF-05) or a capped resubmission | Approval disabled; ask, reject, transfer possible (BR-17) |
| E-23 | Moderator is the patient's relative or the contact person | Not in their queue; "No eligible colleague" if nobody else (BR-2) |
| E-24 | Moderator's assignment ends while S2 is open | Next action refused with "Your access changed" (ACC-07) |
| E-25 | Guest never claims, so cannot answer | Guest variant; SHD-04 timeout ends it in `request.expired` (BR-19) |
| E-26 | Transfer needed while waiting for the family | Waits for the answer; transfer then (BR-21) |
| E-27 | Centres transfer a request back and forth | Cap, then TRS-02 only (BR-21) |
| E-28 | Receiving centre declines or ignores an offer | Back to the sender, or a TRS-02 Task at the due time (BR-22) |
| E-29 | Receiving centre's region not enabled for requests | Transfer refused; TRS-02 (BR-21) |
| E-30 | Centre suspended, closed or losing the moderation capability with items open | Inbox read-only; TRS-02 transfers ([02 §15.4]) |
| E-31 | Fan-out or public-board switch off in the region | Approval with a warning; no alert or card (BR-18) |
| E-32 | Requester suspended during review | Approval allowed; card hidden, no budgeted fan-out (BR-18) |
| E-33 | Requester's deletion executed or account merged before the decision | [02 §15.2]: `requester_account_closed` cancellation unless the centre takes it over with the family (MOD-06), or the move to the surviving account |
| E-34 | Family phones that the patient died before approval | Reject `no_donors_needed` with an internal note until OQ-4 is decided |
| E-35 | Patient says they never consented | PRV-05 verification; remove with `consent_not_obtained` (BR-23) |
| E-36 | Platform moderator decides at the escalation step as the on-call centre moderator opens it | First commit wins; centre told (BR-1, BR-3) |
| E-37 | Rejection would release invitation pledges | Count shown first; invitees told neutrally (BR-20) |
| E-38 | A stranger copies a family's request | Remove with `duplicate_of_live_request`; referral (BR-8, BR-23) |
| E-39 | Decision message undeliverable | NTF-01 outcome on the timeline; support may resend (USR-06) |
| E-40 | Reason code retired while a dialog is open | Refused; picker reloads (CFG-07 BR-16) |
| E-41 | Caller asks the centre whether a patient has a request | Nothing confirmed by phone; the caller is referred to the requester's own status page |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| See new items and clocks | Last loaded S1 with its load time, never shown as live | Staff bot on mobile data (DP-4); with Bedonor unavailable nothing is decided | None: no request is approved on paper | Clocks run on server time; nothing back-dated |
| Verify with the hospital | The call works; the record shows "Not saved" until confirmed (DP-1) | Call anyway; record when back | A handwritten note of time, number, person and outcome | Recorded with the typed call time and "entered late" (DP-6, DP-9) |
| Decide | Shown decided only when confirmed; "Not saved, try again" | Staff bot within BR-28; urgent requests keep escalating on MOD-07 timers, the platform moderator being the last step (DP-10) | None | Decisions are never back-dated |
| Stock context | Last loaded figures with times | Not available | A phone call to the store | None |
| Messages to the family | Sent only after commit | Sent after recovery if still relevant (NTF-01 BR-27) | Families calling the centre's official phone are told the status | None |

No donation is recorded and no donor-safety step is gated here, so DP-2 and DP-8 do not apply.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Request approved | BR-18 | Requester; guest variant | `personal` | T | Bot, SMS fallback (NTF-01) | Code, donation site, changed public fields, link; no patient detail |
| Information needed | BR-19 | Requester; guest variant | `personal` | T | Bot, SMS fallback | Questions behind the link; SMS says only that the centre asked |
| Request not approved | BR-20 | Requester; guest variant | `personal` | T | Bot, SMS fallback | Explanation (generic if internal-only), resubmission route and route of appeal against the decision; no reason by SMS |
| Passed to another centre | BR-21; accepted BR-22 | Requester; invitees with pledges (REQ-05 wording) | `personal` | T | Bot, SMS fallback | New centre and expected time |
| Removed or closed | BR-23, BR-24 | Requester; pledged donors and invitees (SHD-04 wording) | `personal` | T | Bot, SMS fallback | Neutral; scam reminder for (w); compassionate rule for `patient_died` |
| Please re-confirm your visit | BR-22 accepted | Donors with confirmed visits (RSP-03 wording) | `personal` | T | Bot, SMS fallback | New donation site |
| New request to decide | Entry to the inbox | Eligible centre moderators | `personal` | T | Portal notice; staff bot | BR-28 card; standard items outside moderation hours wait for the next period; urgent ones after hours are MOD-07's |
| Answer received | REQ-03 answer | Asking centre moderator | `personal` | T | Portal notice; staff bot | Item open to all |
| Overdue | BR-7 | Eligible centre moderators; Task for each `centre_admin` | `personal` | T | Portal notice; staff bot; Task | Once per clock |
| Transfer received, offered, declined, lapsed | BR-21, BR-22 | Receiving or sending centre moderators; TRS-02 Task | `personal` | T | Portal notice; staff bot; Task | Code and note |
| Decided on behalf | BR-1 | The centre's `centre_moderator`s and `centre_admin`s | `personal` | T | Portal notice; staff bot | Step and decision |

Tasks (BR-2, BR-9, BR-10, BR-16, BR-17, BR-27) appear in S1 and as staff-bot notices; they are not messages. No MOD-01 message is budgeted or sent to matched donors (fan-out is RSP-05's), none uses SMS for staff, and the cascades of [02 §15] override all ([00 §5.1] MS-6).

**Calls:** SHD-04, REQ-01, HOS-01, SHD-03, ONB-02, ONB-03, ONB-05, MOD-02, MOD-07, STK-01, STK-02, STK-04, SCH-01, SAF-01, SAF-02, SAF-05, PRV-05, CFG-07, NTF-01, NTF-03, LOC-01, LOC-02, ACC-07, PRV-03, OUT-01, TRS-02. **Called by:** REQ-01, REQ-03, REQ-04, ONB-06, MOD-03, MOD-06, MOD-07, OUT-02, RPT-01, TRS-01, TRS-02, SAF-04, USR-06; V1 HOS-03, CTR-03, CTR-04; V2 TRS-05.

## 10. Permissions and privacy

- **Who may do what.** [00 §4.6 M29] as section 3; stock context M34; directory M41 read. Safeguards: SG-2 conflicts (BR-2), SG-6 scope checked at commit, SG-8 minimum disclosure (no export of centre-only fields, S2 not printable; REQ-04's sheet is the only printout), SG-9 on-behalf recording (BR-1), SG-13 audit ([00 §4.7]).
- **Visibility.** Centre-only fields (patient name, unlisted hospital and department text, relationship, basis, patient phone, contact person, requisition, verification notes) go to the responsible centre's eligible centre moderators and, while the request is with them, escalated deciders (REQ-01 section 10). `centre_admin`, `support_agent`, `platform_admin` and a `regional_coordinator` outside escalation see state, clock, decisions and requester-facing reasons. Other centres see only BR-8's minimal fields; the staff bot only BR-28's.
- **Personal and medical data.** The patient reference, need and requisition imply a health condition and are special data (Personal Data Law ZRU-547 (2019) Art. 25) under medical secrecy (Health Law 265-I Art. 45). The callback tells the hospital only that a request names its patient and asks it to confirm the need.

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Reading the patient reference, need and requisition to decide | The basis attested in REQ-01 under PRV-05 (the patient's or representative's consent; `family_on_behalf` pending legal, REQ-01 OQ-1); ZRU-547 Arts. 21, 25 | Platform operator (`OD-14` default); centre staff act under the PRA-03 agreement | Hosting per `OD-14` |
| Verification call to the hospital | The same attested purpose (REQ-01 BR-15); whether it is a transfer needing notice under ZRU-547 Art. 31 is unverified (OQ-7) | As above | None |
| Decision messages | Ordinary-data consent of the account or guest (PRV-01) | Platform operator | Telegram, SMS gateways |
| Hospital staff role and name | The role is work data of the hospital; the name is recorded only with the person's agreement on the call, otherwise left empty; the article is for legal to name in the PRV-04 register at V1 (unverified) | Platform operator | Hosting |
| Staff-bot cards | Anonymised request content, so no patient personal data flows; the staff member's own account consent (ACC-01) for the linked chat | Platform operator | Telegram |

- **Retention.** Moderation records follow the request: anonymised at `request.archived` after `request.archive_after_days`, verification notes and hospital staff names included; requisitions deleted under BR-11; audit entries kept under PRV-03 and PRV-04; a legal hold delays anonymisation.
- **Audit.** BR-30.

## 11. Localization and regional notes

- Staff work in their `staff_language` (LOC-01); requester texts render in the requester's language and script (CFG-07 BR-6) and S5 previews them. Requester free text shows as typed with a Latin/Cyrillic toggle (LOC-02); centre moderator text is sent as typed, so S5 shows the requester's language chip and suggests writing in it.
- Duplicate matching ignores script, Russian spellings and apostrophe variants ([03 §8]); names never decide identity.
- Callback numbers display as +998 71 123 45 67 for landlines and +998 90 123 45 67 for mobiles ([00 §5.6] WR-6; [03 §5]).
- Clocks, due times and dates are Asia/Tashkent, DD.MM.YYYY and 24-hour ([00 §5.6] WR-7); working time follows ONB-05 and the CFG-03 calendar, including Ramadan hours versions (ONB-05 E-39).
- Regions use [03 §3] names; routing never derives a station from a regional capital.
- Working labels: "Approve" (Tasdiqlash / Одобрить), "Ask for information" (Ma'lumot so'rash / Запросить информацию), "Reject" (Rad etish / Отклонить), "Transfer" (Boshqa markazga o'tkazish / Передать в другой центр); final strings through LOC-03 (unverified until reviewed).
- Families often phone or come to the centre insistently; staff never confirm another family's request or a patient's admission to a caller (E-41).

## 12. Analytics and success metrics

Events: `moderation_item_entered` (source: submission, resubmission, answer, transfer, material change), `moderation_item_opened`, `moderation_verification_recorded` (method, outcome, attempt), `moderation_pii_edit` (field), `moderation_decision` (kind, code, class, channel, on behalf, step, time to decision, SLA met), `moderation_question_sent` (templates), `moderation_transfer` (before or after approval, code, outcome), `moderation_duplicate_action`, `moderation_sla_breached`, `moderation_conflict_declared`, `moderation_outreach_suggested`, `moderation_urgent_unverified` (later confirmed or not).

KPIs: the goals of section 2; SLA compliance per centre and class; after-hours time to decision by step (with MOD-07); verification method mix; share of `urgent_unverified` later confirmed; rejection codes and the `other` share (CFG-07 BR-18); reversal rate of appeals against decisions per centre; share of approvals later re-moderated; share decided in the staff bot. RPT-01 shows them per centre; ANA-01 nationally from V1.

## 13. Acceptance criteria

1. **AC-1 (BR-1)** Given a `centre_admin` without `centre_moderator`, when S2 opens, then no decision action and no centre-only field is shown.
2. **AC-2 (BR-1, E-36)** Given an urgent request not escalated to the platform, when a `platform_moderator` taps "Approve", then it is refused with "Not escalated to the platform"; after MOD-07's platform step the approval succeeds, is recorded on behalf with the step and the centre moderators of the centre are told.
3. **AC-3 (BR-2, E-23)** Given a centre moderator whose phone number is the contact person's, then the item is absent from their S1 and a direct link refuses decisions; with no other eligible centre moderator it shows "No eligible colleague" and one Task reaches each `centre_admin`.
4. **AC-4 (BR-3, E-1, E-2)** Given a centre moderator reviewing version 3 after the requester saved version 4, when they approve, then it is refused with the diff; given two simultaneous decisions, then the first committed stands and the other user sees "Decided by".
5. **AC-5 (BR-5, E-18)** Given moderation hours Monday to Friday 09:00-17:00 with "No moderation on public holidays", a target set to 8 working hours and a public holiday on Monday, when a standard request arrives on Friday at 16:00, then its due time is Tuesday 16:00.
6. **AC-6 (BR-5, E-20)** Given hours ending at 17:00, when an urgent request arriving at 16:50 is undecided at 17:00, then MOD-07's chain starts and S1 shows its steps.
7. **AC-7 (BR-6)** Given a request past its expected time, then the requester sees "Taking longer than expected" with the centre's official phone and never the duty phone; after a transfer the requester sees the receiving centre's time.
8. **AC-8 (BR-7)** Given an item at `request.moderation_due_soon_percent` of its target, then S1 marks it "Due soon"; at breach each eligible centre moderator gets one notice and each `centre_admin` one Task.
9. **AC-9 (BR-7, E-17)** Given a pending request whose search-until is today, then it shows "Search ends today" and sorts first in its class; undecided at 23:59 it is `request.expired` with `no_moderation_decision`.
10. **AC-10 (BR-8, E-3)** Given two requests submitted in one second for the same hospital and component, with the patient written "Ўткир" and "Utkir", then both show "Likely duplicate" linked to each other and neither requester is told.
11. **AC-11 (BR-8)** Given a pending duplicate of a live request, when rejected as duplicate, then it ends `request.rejected` with `duplicate_request`; given a live duplicate, "Merge" closes it with `merged_into_live_request` and its pledges move with notices.
12. **AC-12 (BR-8, E-4)** Given the same patient and component at another centre's hospital, then S2 shows only that centre, city, state and date, and "Ask TRS-02" opens a TRS-02 Task.
13. **AC-13 (BR-9, E-8)** Given a number typed from the request message, then it cannot be recorded as `hospital_callback`; a number HOS-01 lists can.
14. **AC-14 (BR-9)** Given a pattern hint and only `requisition_checked`, then "Approve" stays disabled until a `hospital_callback` or `seen_at_desk` confirmation exists.
15. **AC-15 (BR-10, E-9)** Given an urgent request with one `no_answer` attempt, when approved with `urgent_unverified` and a reason, then it goes live marked "Verification pending" with a Task due as BR-10 sets; on a standard, held or reported request the option is absent.
16. **AC-16 (BR-11)** Given a requisition, when opened, then it is watermarked without download or print, the view is audited and the staff bot never offers it.
17. **AC-17 (BR-12, E-11, E-13)** Given a message with a phone number and a photo showing a passport, then "Approve" stays disabled until the number is deleted, the photo removed and all items ticked; the approval message lists both changes.
18. **AC-18 (BR-12)** Given an anonymised request, then no control switches it to named, adds a photo or clears the requester's `request.hidden_from_public`.
19. **AC-19 (BR-18, E-12)** Given a named request whose requester is `identity_level.under_review`, when approved, then the card is anonymised and the requester told.
20. **AC-20 (BR-13)** Given a red-cell replacement request at a centre whose need profile is "Any group", then S3 proposes "any" and a target equal to the quota divided by `matching.red_cells.units_per_donation_count`, rounded up; an override without a reason is refused.
21. **AC-21 (BR-13)** Given a group-specific red-cell request for an RhD-negative patient, when RhD-positive groups are ticked, then SHD-03's stronger warning shows and a reason is required.
22. **AC-22 (BR-14, E-14, E-16)** Given component `unspecified`, then approval is refused until one is set; given needed-by passed, then S2 shows "Needed-by passed" and approval needs a search-until from today.
23. **AC-23 (BR-14)** Given a search-until beyond approval plus `request.search_until_max_days`, then S3 proposes the maximum and a later date is refused.
24. **AC-24 (BR-15, E-15)** Given no eligible donation site, then S3 shows "No site of CENTRE collects COMPONENT" and approval is refused.
25. **AC-25 (BR-16)** Given an accepted group at `need_level.critical` at the donation site, then S2 shows the level with source and time and "Suggest an outreach" opens one Task for the `centre_coordinator`s; a second tap shows the open Task; a platform decider sees no stock panel.
26. **AC-26 (BR-17, E-22)** Given `request.on_hold`, then "Approve" is disabled with "Held for platform review" while asking, rejecting and transferring work; once TRS-01 clears the hold, approval is possible.
27. **AC-27 (BR-18)** Given every condition met, when "Approve" commits, then `request: pending_moderation → active` runs with the SHD-03, ONB-03, verification and checklist snapshots, the requester is told and, for a replacement request, MOD-02's case step opens.
28. **AC-28 (BR-18, E-31, E-32)** Given the region's fan-out switch off, then approval succeeds after a warning and no alert is sent; given a suspended requester, then the approved request's card stays hidden.
29. **AC-29 (BR-19, E-25)** Given two templates and text containing a link, then the text is refused; without it the request enters `request.needs_changes`; a guest gets the guest variant; the answer returns the item with a new clock labelled for the asker.
30. **AC-30 (BR-20, E-37)** Given three invitation pledges and a rejection with `suspected_fraud` and a note, then S5 first states that three pledges will be released; the requester reads the generic explanation with the routes of resubmission and of appeal against the decision; invitees get the neutral notice with the scam reminder; a SAF-02 referral opens; `other` without a note is refused.
31. **AC-31 (BR-21, E-29)** Given a pending request, when transferred to a centre whose region is not enabled, then it is refused; when transferred to an eligible centre with `hospital_served_by_other_centre`, then it appears there with a new clock, keeps its codes and markers and the requester is told.
32. **AC-32 (BR-21, E-27)** Given a request transferred `request.centre_transfer_cap` times by centres, then "Transfer" opens only a TRS-02 Task; given `routing_correction`, then each `centre_admin` gets a directory Task.
33. **AC-33 (BR-22, E-28)** Given a live request with two confirmed visits, when the receiving centre accepts an offer, then coverage is kept, both visits become `pledge.pledged` with re-confirmation messages and the donation site is re-resolved; an offer open at its due time becomes a TRS-02 Task; a decline without a note is refused.
34. **AC-34 (BR-23, E-35, E-38)** Given `request.needs_changes`, then "Remove as invalid" is absent; given a live request removed with `fraud_or_scam`, then pledges are released with the safety reminder and a SAF-02 referral opens.
35. **AC-35 (BR-24)** Given a live request, when closed with `patient_died`, then a confirmation step appears and SHD-04's compassionate stop runs; a re-open of that closure is refused.
36. **AC-36 (BR-25, BR-26)** Given an approved request, when the centre moderator changes the accepted groups, then it returns to `request.pending_moderation` with the diff and pledge count; changing instructions or raising the target applies at once.
37. **AC-37 (BR-27)** Given an appeal against a rejection, then the centre sees it, may add one note, gets a Task when the appeal enters `appeal.needs_info`, and none of its staff can decide it; a resubmission cancels it.
38. **AC-38 (BR-28)** Given a verified anonymised request without photo, when approved in the staff bot after confirming the four items, then the same transition is audited with channel `staff_bot`; for a named request or one with a photo the bot offers only "Open in portal"; no card shows the patient name.
39. **AC-39 (BR-29, E-39)** Given a Russian-speaking centre moderator rejecting a request whose requester uses uz-Cyrl, then the explanation arrives in uz-Cyrl and the SMS carries no reason; an undeliverable message shows its NTF-01 outcome on the timeline.
40. **AC-40 (BR-30)** Given an opening of S2, a requisition view, an edit, a decision or a transfer, then an audit entry with actor, role, scope, channel and time exists.
41. **AC-41 (E-30)** Given a centre entering `centre.suspended` with two items to decide, then its inbox becomes read-only and TRS-02 transfers them.
42. **AC-42 (Degraded)** Given a decision whose save times out, then S2 shows "Not saved, try again" and the request keeps its state; the same decision succeeds from the staff bot on mobile data.

## 14. Open questions

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Escalated deciders and after-hours times (BR-1, BR-5, BR-6) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 parameters and rota; roles `centre_moderator` (on-call), `regional_coordinator`, `platform_moderator` |
| `OD-07` | Desk and department requests skip the inbox (5.3 H) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-07 setting |
| `OD-08` | Target from the quota (BR-13) | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | `matching.<component>.units_per_donation_count` |
| `OD-04` | No moderation at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy |
| `OD-01` | Credits at other centres after a transfer (BR-22) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / RBTC | RSP-04, MOD-03 |
| `OD-12` | Appeal terms (BR-27) | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` parameters |
| `OD-14` | Operators of section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; PRA-03 |
| [02 §17 OI-01] | Moderation timers and limits | [02 §16.1] values | REQ-03, MOD-01, MOD-07, RSP-05, SHD-04 | Parameters of section 6 |
| CNF-51 | Group proposals for platelets, cryoprecipitate and granulocytes (BR-13) | [01 §10] tables | RBTC | SHD-03 tables |
| [03 U13] | Replacement requests accept any group (BR-13) | As [03 §11] | RBTC | Need profile (ONB-05) |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Register `request.moderation_due_soon_percent` (75) and `request.centre_transfer_cap` (2) in [02 §16.1]? | Adopt as proposed | Lead product manager (owner of 02-lifecycles) |
| OQ-2 | Allow `urgent_unverified` approvals (BR-10)? | Yes: urgent only, after a recorded no-answer, never on held, reported or pattern-hinted items, with a follow-up Task | RBTC with product |
| OQ-3 | Let a pending duplicate merge so that its invitation pledges move, instead of being released by a rejection? | Yes: propose a `duplicate_merged` ending from `request.pending_moderation` to SHD-04; until then reject with `duplicate_request` | Lead product manager with SHD-04 |
| OQ-4 | May a centre moderator end a pending request with `withdrawn_patient_died` on the family's word by phone, recorded on behalf? | Yes, with the caller's relation recorded; until decided, reject with `no_donors_needed` and an internal note | SHD-04 and CFG-07 owners with PRV-05 |
| OQ-5 | Should invitation pledges re-confirm after a transfer before approval, as `pledge: confirmed → pledged` requires after approval? | Yes: extend that transition to transfers before approval | Owner of 02-lifecycles with RSP-03 |
| OQ-6 | REQ-01 BR-23 says MOD-07 computes the expected time; align? | MOD-01 owns it (BR-6) and MOD-07 supplies the after-hours part; REQ-01 to cite both | REQ-01 author |
| OQ-7 | Is a verification call a transfer to a third party needing notice under ZRU-547 Art. 31? | Treat it as part of the attested purpose; legal confirms before launch | Legal |
| OQ-8 | Who edits question templates and checklist items before an editor exists? | `platform_admin` by configuration release, reviewed by `compliance_officer`; an editor next to CFG-07 at V1 | Product |
| OQ-9 | Confirm BR-28's staff-bot card content and approval limits in ONB-06 | Adopt as written | ONB-06 author |
