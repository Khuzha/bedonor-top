# SHD-04 — Blood request lifecycle

| Field | Value |
|---|---|
| Feature ID | SHD-04 |
| Portal | Platform (cross-cutting) |
| Area | Shared Domain Objects and Reference Data |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-03 |
| Related | SHD-06, NTF-06, PUB-04, REQ-01, REQ-03, REQ-04, REQ-08, RSP-01, MOD-01, TRS-02, ANA-01; also REQ-05, MOD-02, MOD-03, MOD-06, MOD-07, RSP-03, RSP-04, RSP-05, APT-04, SAF-01, SAF-04, SAF-05, PRV-05, NTF-01, NTF-03, CFG-07, USR-02, USR-04, ACC-06, USR-09, LCY-04, HOS-03 |

## 1. Summary

SHD-04 runs the `request` machine of [02 §3], the one lifecycle that every portal, both bots, the public card and the reports read for a blood request [00 §2.2 Blood request]. A request moves from submission through moderation, recruitment and coverage to fulfilment, expiry or a coded closure, and finally to anonymised archiving. SHD-04 owns what no single screen owns: the derived coverage states that follow pledges and credits [02 §3.2]; the search-until clock with "still needed?" nudges, the `stale` flag and automatic expiry; automatic fulfilment when credited donations reach the target; the closing reasons and their messaging, including the compassionate closure [00 §2.2 Compassionate closure] and "covered from stock" [00 §2.2 Covered from stock]; the re-open, restore and late-credit rules; and the effects of an ending on pledges, cases, broadcasts and public cards [02 §15.3]. It numbers every transition with the roles that may trigger it and sends the lifecycle notices to requesters, pledged donors and invitees; screens stay with their host features. It serves the relative who needs donors tonight [00 P3], the mother of a chronically transfused child [00 P4], pledged donors [00 P1, P2], the desk registrar and centre moderator [00 P6] and the platform moderator [00 P10]. Reference platforms (research): DonorSearch's recipient card moves from "on moderation" through "search in progress" and "donors found" to "search completed" or "rejected", with no closing reasons, no expiry and no notice to responders when a card closes; DonorUA, Blood Link and eRaktKosh moderate before fan-out but publish no request lifetime, so stale appeals recirculate for months, which Friends2Support counters by hiding listings after 90 days. Bedonor makes centre approval a formal step and adds coded endings, a search-until clock with nudges, and closing notices to everyone who pledged.

## 2. Goals and non-goals

**Goals**

- G1 One truth: every surface (card, board, requester dashboard, staff screens, bots, channel posts, reports) shows the state, flags and counters SHD-04 holds; a daily reconciliation finds zero live-state mismatches.
- G2 Timely clocks: 99.9% of expiries, nudges, timeouts and archive steps commit within 5 minutes of their due time, outside platform unavailability.
- G3 Silence after the end: zero budgeted messages about a request delivered after it leaves the live states ([02 §3.4] invariant 8); after a compassionate closure, zero messages other than those BR-20 allows.
- G4 Fresh needs: at most 10% of approved live requests carry `request.stale` at any time, and at least 70% of "still needed?" nudges are answered before the next one falls due.
- G5 Coded endings: 100% of endings carry a CFG-07 code and an outcome ([02 §3.3]); fewer than 2% of fulfilments are undone by a reversal.
- G6 No dead ends: every refused lifecycle action shows the current status and the next possible step ([02 R-4]).

**Non-goals** (owner in brackets)

- The form, submission checks, duplicate detection at submission and the "Request received" message (REQ-01); edit, extension and closing screens, delegation and the live-request limits (REQ-03); the public card, share outputs and final pages (REQ-04); the board (PUB-04); invitation links and invitee pledges (REQ-05).
- Moderation decisions, the PII checklist, accepted groups and the target at approval, rejection and needs-changes messages (MOD-01); after-hours escalation and the expected time to decision (MOD-07); national routing and transfers after approval (TRS-02); held content (SAF-05, TRS-01); appeals against decisions (SAF-04 with MOD-01 and TRS-02).
- Matching and alert fan-out (RSP-01, RSP-05); pledges, the waitlist and pledge notices (RSP-03); arrival and crediting (RSP-04, MOD-03); the replacement case (SHD-06, MOD-02, MOD-06); the ledger (SHD-05).
- Delivery (NTF-01), templates (NTF-03, CFG-05), reason codes (CFG-07); reliability events and the stale-request grace message (SAF-04, V1); the requester conversion journey (REQ-08, V1); impact messages (LCY-04, V1); regional channel posts (NTF-06, V1); national figures (ANA-01).
- Standing requests for chronic patients (REQ-07, V2); until then a family like [00 P4] posts one request per need.

## 3. Users and roles

| Role | What the role does with the lifecycle | Rights |
|---|---|---|
| `guest` | Submits (REQ-01); receives guest variants of lifecycle notices until the claim | [00 §4.6 M03] |
| `requester` (acting requester: the author or the accepted delegate, one at a time) | Withdraws before approval; confirms the need; extends; closes with patient-outcome reasons; re-opens after expiry; receives lifecycle notices | M03, M04 own |
| `donor` as pledged donor or invitee | Receives ending, transfer and change notices; sees neutral labels | M05 own |
| `centre_registrar` | Creates desk requests (MOD-06); credits and reverses credits that move coverage (MOD-03) | M03, M30 |
| `centre_moderator`, including the on-call designation [00 §4.4] | Approves, asks, rejects and transfers before approval (MOD-01); closes for the reasons of BR-19; cancels invalid requests; re-opens closures made in error; confirms a need for a family that cannot answer; changes targets | M04, M29, M30 |
| `centre_admin` | Reads the centre's requests and lifecycle KPIs (RPT-01) | M04 read |
| `regional_coordinator` (V1) | Approves as the second after-hours step; reviews appeals against rejections; reads the viloyat's requests | M29, M40, M44 |
| `platform_moderator` | Approves for a centre as the last after-hours step (`OD-06`); transfers after approval (TRS-02); applies takedowns and merges; cancels invalid requests; restores removals made in error | M04, M29, M44 |
| `platform_admin` | Cancels invalid live requests; changes SHD-04's parameters by configuration release (section 6) | M04 |
| `support_agent` | Reads status and history to help by phone; never acts on a request ([00 §4.7 SG-9]) | M04 read |
| `hospital_dept_user`, `org_lead` (V1) | Act as requester on their department's or organisation's requests | M04 own |
| `system` | Runs coverage, timers, cascades and notices | — |

## 4. User stories

1. As a relative who posted at night [00 P3], I want to see "Pending moderation" with the expected time, then be told when the centre approves and when enough donors are on the way, so that I stop calling around.
2. As that relative, if my father dies, I want one action to stop every message about the request at once, with nothing celebratory sent to anyone.
3. As a mother of a chronically transfused child [00 P4], I want a reminder before the search ends and one tap to extend, so that the card does not vanish while we still need donors.
4. As a pledged donor [00 P1], I want to be told when the request I pledged for no longer needs me and that my planned visit still helps, so that I am not left guessing.
5. As a centre moderator [00 P6], I want a request whose family stopped answering to be marked and paused, with a task to call them, so that donors are not sent to a need that has passed.
6. As a centre moderator, I want to close a request "covered from stock" when the family tells me at the desk, and to re-open it within the window if I closed the wrong one.
7. As a platform moderator [00 P10], I want to cancel a scam request so that every pledged donor gets a neutral notice with the safety reminder, and to restore a request I removed by mistake.
8. As a registrar [00 P6], I want a donation I back-enter from paper the next day to still complete an expired request, so that the family's final count is right.
9. Unhappy path: as a requester who taps "Still needed" on an old message after the request expired, I want to see that it ended and what I can do now.
10. Unhappy path: as a requester whose request used its whole search period, I want to be offered a new request instead of a re-open that cannot work.

## 5. How it works

### 5.1 Entry points

SHD-04 has no menu of its own. It is reached through:

- Actions in host features: submission (REQ-01; BOT-05 from V1), moderation (MOD-01, MOD-07, the staff bot ONB-06), management (REQ-03), crediting and reversal (MOD-03, RSP-04), desk creation (MOD-06), routing (TRS-02), takedown (PRV-05), held-content decisions (TRS-01) and appeals (SAF-04).
- Buttons on lifecycle notices in the bot (BOT-02), deep links to REQ-03 on the web and in the mini app (BOT-04), and links in SMS.
- System triggers: the timers of section 6, coverage inputs, and the cascades raised by USR-04, ACC-06, USR-09 (V1), USR-02, SHD-06 and CTR-02.

### 5.2 Main flow

A replacement request from [00 P3]:

1. Sardor submits in REQ-01 and TR-1 commits: the request gets its ID and code, REQ-01 sends "Request received", and SHD-04 schedules the expiry instant of BR-10.
2. His brothers pledge through the family link (REQ-05). Their visits are recorded, but the request stays in `request.pending_moderation`.
3. A centre moderator approves in MOD-01 (TR-3). SHD-04 checks the guards of BR-5, enters `request.active` and, in the same commit, applies the coverage rule: two open visits against a target of four give `request.partially_covered`. It sends "Request approved", tells REQ-04, PUB-04 and RSP-05 to publish and fan out (BR-6), and schedules the first nudge (BR-12).
4. Donors pledge (RSP-03). At four open visits the request enters `request.covered`: "Donors found" goes to Sardor, budgeted fan-out pauses and later pledges join the waitlist.
5. Donors are credited at the desk (MOD-03). When credited visits reach four, the request enters `request.fulfilled`: waiting messages are withdrawn, remaining open visits and the waitlist are released, the card shows its final page, and Sardor and the credited donors are thanked (BR-18).
6. The case settles on its own rule (SHD-06). After `request.reopen_window_hours` the fulfilment can no longer be undone by a reversal; credits still attach for `request.crediting_window_days`; the requisition upload is deleted and later the request is archived (BR-34).

### 5.3 Alternative flows

- **A1 Desk or department origin.** MOD-06 creates the request in `request.active` (TR-2, `OD-07` default); until the family claims it, nudges become centre Tasks (BR-15). Department auto-approval (HOS-03) arrives at V1.
- **A2 Needs changes.** MOD-01 asks (TR-4); SHD-04 runs the timeout with one reminder at half time; the requester answers (TR-9) or the request expires (TR-8).
- **A3 Rejection.** MOD-01 rejects (TR-5); invitation pledges are released and invitees told; resubmission (TR-10) and appeal (TR-11) are alternatives ([02 §13.3.2] invariant 3).
- **A4 Material change.** A live request returns to `request.pending_moderation` (TR-13); re-approval re-enters the coverage state (BR-5).
- **A5 Transfer.** Before approval the moderation clock restarts at the receiving centre (TR-6); after approval the coverage state is kept and pledged donors re-confirm (TR-17).
- **A6 Stale need.** Unanswered nudges set `request.stale` (BR-14); a confirmation clears it (BR-13).
- **A7 Expiry and re-open.** At the expiry instant the request expires (TR-8, TR-14); the requester may re-open within the window (TR-19); late credits may still fulfil it (TR-20).
- **A8 Other endings.** Closure with a reason (TR-15), including covered from stock (BR-22), the compassionate closure (BR-20) and the takedown (BR-21); merge into a live duplicate (BR-23); cancellation before approval or as invalid (TR-7, TR-16), restorable when made in error (TR-22).
- **A9 Reversal.** A reversed credit within the window re-opens recruitment (TR-18, BR-31).
- **A10 Cascades.** Case (BR-24), account (BR-25) and centre (BR-26) triggers.

### 5.4 States and transitions

SHD-04 implements the states, flags, coverage rule, closing reasons, invariants and timers of [02 §3.1] to [02 §3.5] without change ([00 §5.5] RF-3); this section does not repeat the state table. The live states are `request.active`, `request.partially_covered` and `request.covered`; the end states are `request.fulfilled`, `request.expired`, `request.closed` and `request.cancelled`; `request.rejected` ends moderation and `request.archived` ends retention. Each transition of [02 §3.1] is numbered so that other PRDs can cite it ("SHD-04 TR-15"). Drafts are discarded by their author or deleted after `request.draft_retention_days`, keeping no state.

| # | Transition | Who or what triggers (feature) | Guards and effects added by SHD-04 |
|---|---|---|---|
| TR-1 | `request: draft → pending_moderation` | `requester`, `guest` (REQ-01; BOT-05 from V1) | Idempotent per draft; ID and code (REQ-04 BR-1) issued; expiry scheduled (BR-10) |
| TR-2 | `request: draft → active` | `centre_registrar`, `centre_moderator` (MOD-06); `hospital_dept_user` with the centre's auto-approval (HOS-03, V1) | Guards of BR-5 at creation; flag `desk_authored` for MOD-06 |
| TR-3 | `request: pending_moderation → active` | `centre_moderator` including on-call; `regional_coordinator` (V1); `platform_moderator` acting for the centre (`OD-06`) (MOD-01, MOD-07, ONB-06) | BR-5; coverage rule applied in the same commit |
| TR-4 | `request: pending_moderation → needs_changes` | As TR-3 (MOD-01) | Timeout and half-time reminder start (BR-16) |
| TR-5 | `request: pending_moderation → rejected`; `request: needs_changes → rejected` | From `pending_moderation` as TR-3; from `needs_changes` `centre_moderator` (MOD-01) | `request_rejection` code; invitation pledges released; invitees told |
| TR-6 | `request: pending_moderation → pending_moderation` | Transfer: `centre_moderator` (MOD-01), `platform_moderator` (TRS-02); escalation step: `system` (MOD-07) | Transfer: `request_transfer` code, receiving centre in `centre.active` and allowed to moderate by CTR-05; requester told |
| TR-7 | `request: pending_moderation → cancelled`; `request: needs_changes → cancelled` | `requester` with a `withdrawn_before_approval` code (REQ-03); `system` for an account cascade; from `pending_moderation` only, `centre_moderator` or `platform_moderator` with an `invalid_or_fraud` code | BR-18, BR-19 |
| TR-8 | `request: pending_moderation → expired`; `request: needs_changes → expired` | `system` | `no_moderation_decision`, or `needs_changes_unanswered` (BR-16) |
| TR-9 | `request: needs_changes → pending_moderation` | `requester` (REQ-03) | Timeout cancelled; moderation clock restarts (MOD-01) |
| TR-10 | `request: rejected → pending_moderation` | `requester` (REQ-01 BR-33) | Inside `request.resubmit_window_days`; beyond `request.resubmission_cap` it enters with `on_hold`; an open appeal is cancelled |
| TR-11 | `request: rejected → active` | Appeal reviewer: `regional_coordinator` (V1) or `platform_moderator` (SAF-04, TRS-02) | BR-5, completed by the reviewer; coverage rule |
| TR-12 | `request: active → partially_covered, covered, fulfilled`; `partially_covered → active, covered, fulfilled`; `covered → partially_covered, fulfilled` | `system` on a coverage input | BR-6 to BR-9 |
| TR-13 | `request: active, partially_covered, covered → pending_moderation` | `requester` (REQ-03), `centre_moderator` (MOD-01) | Material change [00 §2.2 Material change]: pledges kept, fan-out paused, card withdrawn (REQ-04), pledged donors told |
| TR-14 | `request: active, partially_covered, covered → expired` | `system` | `search_until_passed` (BR-16) |
| TR-15 | `request: active, partially_covered, covered → closed` | Per reason (BR-19) | BR-18 to BR-24 |
| TR-16 | `request: active, partially_covered, covered → cancelled` | `centre_moderator`, `platform_moderator`, `platform_admin` with an `invalid_or_fraud` code | BR-18; (w) codes add the SAF-01 safety reminder |
| TR-17 | Transfer after approval (state kept) | `platform_moderator` (TRS-02); the receiving centre's `centre_moderator` accepting | Coverage kept; every `pledge: confirmed → pledged`; re-confirm notice |
| TR-18 | `request: fulfilled → covered, partially_covered` | `system` on a reversal by `centre_registrar` or `centre_moderator` (MOD-03, SHD-05) | Only within `request.reopen_window_hours` of fulfilment (BR-31) |
| TR-19 | `request: expired → active, partially_covered, covered`, or `→ pending_moderation` when never approved | `requester` (REQ-03) | BR-27 |
| TR-20 | `request: expired → fulfilled` | `system` on a credit by `centre_registrar` (MOD-03) | Within `request.crediting_window_days` (BR-17) |
| TR-21 | `request: closed → active, partially_covered, covered` | `centre_moderator` of the responsible centre | BR-28 |
| TR-22 | `request: cancelled → previous state` | `platform_moderator`; `system` on an upheld appeal against the removal (SAF-04) | BR-29 |
| TR-23 | `request: rejected, fulfilled, expired, closed, cancelled → archived` | `system` | BR-34 |

Flags ([02 §3.1]) record who set them and why:

| Flag | Set by | Cleared by |
|---|---|---|
| `on_hold` | SAF-05 auto-hold at submission or edit; TR-10 beyond the cap | `platform_moderator` in TRS-01 |
| `stale` | `system` (BR-14) | A need confirmation (BR-13) |
| `urgent` | REQ-01 at submission | Changed only by `centre_moderator` in MOD-01; the nudge interval follows the current value |
| `hidden_from_public` | The requester's choice (REQ-01 BR-17, REQ-03); a takedown hide (PRV-05); the compassionate closure (BR-20); a centre or platform moderator; an account cascade ([02 §15.2]) | Only by the source that set it (BR-33) |
| `replacement` | REQ-01 at submission; MOD-02 when it links a case | Changed only in MOD-01 before approval |
| `desk_authored` | MOD-06 at creation | Never |

### 5.5 Screens and key UI elements

SHD-04 defines these elements; host features place them and own the layout.

- **Status chip** (every surface): the label of the audience table below; for live states "N of M donors" and "Search until DD.MM.YYYY (Tashkent time)"; markers for `stale`, `on_hold` and `hidden_from_public` where the audience may see them.
- **Lifecycle prompts** (REQ-03 screens, BOT-02 messages): "Still needed?" with "Still needed", "Extend" and "No longer needed"; after expiry "Re-open" (only when BR-27 allows, with the latest allowed date), "Post a new request" and "No longer needed"; for an unclaimed guest request "Claim your request" first.
- **Closing confirmation** (REQ-03, MOD-01): the codes the actor may choose (BR-19), how many pledged donors will be thanked and released, and for (k) codes the warning of BR-19 with "Close request" and "Go back".
- **Staff lifecycle panel** (MOD-01, MOD-03, TRS-02): state and flags with their sources; responsible centre and transfers; target and counters; search-until, extensions used and the latest allowed date; re-opens used; next nudge and unanswered count; the expiry instant; the history (BR-3); the actions the viewer's role may take now, with refused ones shown disabled and their reason.
- **Refusal**: "This is no longer possible" with the current status and the next possible step (BR-2).
- **Loading and errors**: when the state cannot be read, hosts show "Status not available. Try again." and offer no lifecycle action.

What each audience sees ([02 R-12]; BR-32):

| State or flag | Requester and staff | Invitees and pledged donors | Public (rendered by REQ-04) |
|---|---|---|---|
| `pending_moderation`, `needs_changes`, never approved | Display name with the expected time (MOD-07) or the question (MOD-01) | "Awaiting centre approval" | Nothing published |
| `pending_moderation` after an approval | "Pending moderation", marked as a re-check | "Being re-checked; pledges stay" | Re-check page (REQ-04 S2) |
| `rejected` | "Rejected" with the CFG-07 explanation | "Not approved" | Nothing published |
| `active`, `partially_covered` | Display name, "N of M donors" | "Looking for donors", "N of M donors" | Card (S1) |
| `covered` | "Covered" | "Donors found" | Card with "Donors found" |
| `fulfilled` | "Fulfilled" | "Fulfilled, thank you" | Final page S3a |
| `expired`, `closed`, `cancelled` | Display name with the explanation BR-32 allows | "No longer active" | Final page S3b |
| `archived` | "This request has ended" | "This request has ended" | Generic ended page |
| Flag `stale` | "Please confirm the need" | Unchanged | "Need not recently confirmed" |
| Flag `on_hold` | "Checks may take longer" | Unchanged | Unchanged |
| Flag `hidden_from_public` | "Hidden from the public; works through your family link and the centre" | Unchanged for invitees; reduced card for pledged donors (REQ-04 BR-11) | Final page S3b |

## 6. Business rules

**Machine and actors**

- **BR-1 Single owner.** SHD-04 holds the state, flags, counters, dates, reasons and history of every request; host features request transitions and read the result, and none keeps its own copy ([02 R-1]). Display names are those of [02 §3.1] through LOC-03; audiences other than the requester and staff see the neutral labels of section 5.5.
- **BR-2 Commit-time checks.** Each transition is checked when it commits against the current state and flags, the actor's role and scope ([00 §4.7 SG-6]), the capability policy and switches (SG-7) and the guards of section 5.4. When two actions race, the first to commit wins and the other is refused with "This is no longer possible" and the current status ([02 R-4]). A repeated identical action (double tap, retried bot callback, resent form) has no second effect. Switches block the actions they cover and never move a request ([02 R-7]); timers keep running under every switch.
- **BR-3 History.** Every transition and flag change appends an entry: from and to, actor account, role and scope, channel (web, donor bot, mini app, staff bot, desk, system), CFG-07 family, code and version, staff note, time in Asia/Tashkent and, for a cascade or timer, its cause ([02 R-2], [02 §15.1] CS-1). Entries are never edited; a correction adds a reversing entry. Two entries in one commit (approval, then coverage) keep their order.
- **BR-4 Actors.** Only the actors of section 5.4 trigger each transition, inside [00 §4.6 M03, M04, M29, M30, M44]. Staff never approve, reject, close, cancel, re-open, restore or credit a request they authored or for a patient who is their relative; on their own request they act only as requester ([00 §4.7 SG-2]). Cascades and timers act as `system` with their cause recorded.

**Approval, coverage and target**

- **BR-5 Approval guards.** Approval (TR-3, TR-11) and desk creation (TR-2) need: no `on_hold`; the PII checklist passed (MOD-01); a component other than `unspecified` (SHD-03 BR-13); accepted groups and components set; a target of at least one donor visit (SHD-03 BR-16); a search-until date between today and the latest date of BR-10; a responsible centre in `centre.active` that CTR-05 lets moderate requests (none at a private plasma centre under the `OD-04` default); and BR-4. The request enters `request.active`, and in the same commit the coverage rule of [02 §3.2] is applied, adding a second history entry when coverage is above zero. When approval lands directly in `request.covered`, one approval notice in its "donors found" variant replaces both notices.
- **BR-6 Recompute and fan-out control.** Coverage is recomputed in the same commit as every input: a pledge-visit transition (RSP-03, RSP-04, MOD-03), a credit or reversal (MOD-03, SHD-05), a target change, a merge, a transfer or a re-open; nobody sets a coverage state by hand ([02 R-10]). Each visit of a multi-visit pledge counts once. SHD-04 tells RSP-05 to start or resume fan-out on each entry into the live states from outside them, to pause it on entry into `request.covered` or when `stale` is set, to resume it when that condition ends, and to stop it at any ending; RSP-05 decides whom to alert.
- **BR-7 Target changes.** A raised live target applies at once and recomputes coverage, so a covered request may return to `request.partially_covered`. A lowered target is a material change (TR-13; [02 §3.4] invariant 6). A quota change on the linked case never changes the target by itself; MOD-02 proposes it and the centre moderator applies it under this rule.
- **BR-8 Beyond the target.** Credits above the target exist only by an explicit MOD-03 decision; they show as "N of M" with N above M and never restart recruitment ([02 §3.2]).
- **BR-9 Visits in progress at an ending.** No ending releases a visit in `pledge.arrived`: the attendance finishes and MOD-03 either credits the donation to the request (above the target if needed, BR-8) or ends the visit under the pledge rules. The ending itself never causes a "one donor could not donate today" notice (OQ-3).

**Search-until, nudges, stale and expiry**

- **BR-10 Expiry instant and latest date.** A request expires at 23:59 Asia/Tashkent on its search-until date ([02 R-5]; [01 §1.4] R-DATE-01). The latest allowed search-until is the anchor plus `request.search_until_max_days`, where the anchor is the submission date until the first approval or desk creation and the first approval date afterwards; re-approval, transfer and re-open never move it (OQ-4).
- **BR-11 Extension.** The acting requester (REQ-03) or a centre moderator may move the search-until later while the request awaits a decision or is live, at most `request.max_extensions` times, never past the latest date of BR-10. An extension is a need confirmation (BR-13). Moving the date earlier is an ordinary edit (REQ-03), is not counted and never goes before today.
- **BR-12 Nudge schedule.** While a request is live and not `stale`, a "still needed?" nudge falls due every `request.still_needed_interval_hours` (urgent or standard value by the current `urgent` flag) after the later of its last entry into the live states from outside them and its last need confirmation. A pre-end nudge falls due `request.still_needed_before_end_hours` before the expiry instant, also when `stale` is set; it offers an extension when one remains and the latest date allows it, otherwise a new request. When the needed-by time of an urgent request passes while it is `request.active` or `request.partially_covered`, the next nudge is brought forward to that time. SHD-04 raises a nudge due inside quiet hours (`quiet_hours.start_time` to `quiet_hours.end_time`, CFG-05) when they end, because NTF-01 does not hold transactional messages (OQ-8). One nudge is outstanding at a time.
- **BR-13 Need confirmation.** A need confirmation is "Still needed" on a nudge or on the requester's screen (REQ-03, BOT-02), an extension, or a centre moderator's entry "Need confirmed by the family" or "by the hospital" in MOD-01 for a family that cannot answer, recorded as acting on behalf ([00 §4.7 SG-9]). It resets the nudge clock and the unanswered count and clears `stale`. Opening a screen is not a confirmation. "No longer needed" opens the closing confirmation of REQ-03. An answer to a nudge of a request that is no longer live shows the current status and its options.
- **BR-14 Stale.** When `request.stale_after_unanswered_nudges` consecutive nudges go unanswered (a nudge is unanswered when the next one falls due without a confirmation), `stale` is set whatever the delivery outcome of the nudges. Effects: fan-out pauses (BR-6); REQ-04 shows "Need not recently confirmed"; the responsible centre's moderators get a Task with the code, nudge times and delivery outcomes (NTF-01) to call the family or the hospital; regular nudges stop and only the pre-end nudge remains; from V1 SAF-04 sends its grace message and may record a `stale_request` event. `stale` never changes the state or the expiry instant; a confirmation clears it and fan-out resumes.
- **BR-15 Who is nudged.** Nudges and every other requester notice go to the acting requester. An unclaimed guest request gets the guest variant at the verified number and the originating chat, with the claim link (REQ-01 BR-31); confirming needs the claim. An unclaimed desk-authored request gets no message: each due nudge becomes a Task for the responsible centre ("Confirm the need with the family or the hospital"). While the requester's account is suspended or banned, nudges go to an accepted delegate or become centre Tasks ([02 §15.2]).
- **BR-16 Expiry and timeouts.** At the expiry instant SHD-04 commits TR-14 with `search_until_passed` for a live request, and TR-8 with `no_moderation_decision` from `request.pending_moderation` or `needs_changes_unanswered` from `request.needs_changes`. `request.needs_changes_timeout_hours` (urgent or standard value) runs from entry into `request.needs_changes`, sends one reminder at half of it and ends in TR-8 with `needs_changes_unanswered`. Credits that reach the target before the expiry commit make the request fulfilled instead. The outcome is computed at expiry; open visits keep their own timers, so a visit planned for the last day can still arrive and be credited ([02 §15.3]).
- **BR-17 Late credits.** For `request.crediting_window_days` after entry into `request.expired` or `request.closed`, MOD-03 may still credit a donation to the request. On `request.expired`, a credit that brings credited visits to the target commits TR-20; on `request.closed`, counters and outcome update and the state stays ([02 §3.1]). `request.cancelled` and `request.rejected` take no credit: the donation stays an ordinary donation and may still be credited to its case under SHD-06. After the window MOD-03 refuses with "This request no longer accepts credits".

**Endings**

- **BR-18 Order of effects at an ending.** On entry into `request.fulfilled`, `request.expired`, `request.closed` or `request.cancelled`, and for invitation pledges on `request.rejected`, one commit performs, in this order: (1) waiting alerts, nudges and waitlist offers about the request are withdrawn (NTF-01 BR-27, `no_longer_relevant`), `request_alert` broadcasts are cancelled, and, except at expiry, reminders that mention the request are withdrawn too ([02 §15.1] CS-2); (2) the pledge and waitlist effects of [02 §15.3] are applied through RSP-03, subject to BR-9: at expiry open visits keep their own timers and reminders, while at every other ending the appointments and intents of released visits stay valid as ordinary visits and APT-04's later reminders no longer mention the request; (3) REQ-04, PUB-04 and from V1 NTF-06 switch to the final rendering; (4) the case effects of BR-24; (5) the outcome is computed. The notices of section 9 are raised after the commit, and only transactional notices follow an ending ([02 §3.4] invariant 8).
- **BR-19 Reasons and actors.** Every ending carries one CFG-07 code ([02 R-3]). Pickers show only the codes the actor's role may select (CFG-07 BR-4), and a (k) code needs a confirmation that warns: "This stops every message about this request at once and cannot be undone."

| Code (CFG-07 family `request_end`, group) | Ends in | Who may use it | Messaging (section 9) |
|---|---|---|---|
| `fulfilled` | `fulfilled` | `system` | Thanks, non-emotive |
| `case_settled` | `closed` | `system` (BR-24) | "The hospital's request is covered"; neutral thanks |
| `search_until_passed`, `no_moderation_decision`, `needs_changes_unanswered` | `expired` | `system` | Options to the requester; nothing to donors |
| `covered_from_stock` | `closed` | `requester`, `centre_moderator` | BR-22 |
| `no_longer_needed`, `patient_discharged_or_transferred` | `closed` | `requester`, `centre_moderator`; `system` from a case closure (BR-24) | Neutral thanks |
| `patient_died` (k) | `closed` | `requester`, `centre_moderator`; `system` from a case closure | BR-20 |
| `patient_withdrew_consent` (k) | `closed` | Patient or representative verified by PRV-05; `centre_moderator`; `platform_moderator` | BR-21 |
| `merged_into_live_request` (group `duplicate_merged`) | `closed` | `centre_moderator`, `platform_moderator`; `system` for USR-02 | BR-23 |
| `requester_account_closed` (family `shared_system`) | `closed`, or `cancelled` before approval | `system` (BR-25) | Neutral notices to pledged donors and invitees |
| `withdrawn_no_longer_needed`, `withdrawn_posted_in_error`; `withdrawn_patient_died` (k) | `cancelled` | `requester` | Invitees told neutrally; the (k) code follows BR-20 |
| `fraud_or_scam` (w), `impersonation` (w), `consent_not_obtained`, `duplicate_of_live_request` (group `invalid_or_fraud`) | `cancelled` | `centre_moderator`, `platform_moderator`; `platform_admin` for live requests | Neutral notice; (w) codes add the SAF-01 safety reminder (CFG-07 BR-17) |

- **BR-20 Compassionate closure.** `patient_died` (TR-15), `withdrawn_patient_died` (TR-7) and a case closed with `patient_died` (BR-24) take this path in one commit: the BR-18 effects, with every nudge, alert, waitlist offer and reminder that mentions the request withdrawn at once; `hidden_from_public` set and never lifted (OQ-2); channel posts deleted (V1). Pledged donors' appointments and intents stay valid as ordinary visits and their later reminders no longer mention the request (APT-04); each pledged donor gets one neutral thank-you that states no reason and celebrates nothing. When someone other than the requester closed the request, the requester gets one acknowledgement in the bot or inbox, never by SMS, saying that all messages about the request have stopped (OQ-6); a requester who closed it sees that on the confirmation screen instead. The case centre gets a Task to close the case with `patient_died` (SHD-06) unless the case was the trigger. No re-open, restore, conversion journey (REQ-08), impact line (LCY-04) or share prompt ever follows ([02 R-6]).
- **BR-21 Takedown.** After PRV-05 verifies the patient or representative, they choose to hide the card (`hidden_from_public` with source "takedown"; the request keeps working through invitation links and the centre) or to close with `patient_withdrew_consent`. Either takes effect at once on every public surface (REQ-04, PUB-04, NTF-06 from V1). A closure follows BR-18 with neutral wording; a requester who did not choose it reads "This request was closed. Contact the centre for details." (CFG-07 BR-10). A takedown closure is never re-opened or restored, and a takedown hide is lifted only through PRV-05.
- **BR-22 Neutral closures and audiences.** On `covered_from_stock` the requester is told that no further donors are needed now; pledged donors are thanked and released and told that their planned visit stays valid and still helps the general supply. On `no_longer_needed`, `patient_discharged_or_transferred` and `case_settled`, pledged donors get the neutral thanks; on `requester_account_closed`, pledged donors and known invitees get the neutral notice ([02 §15.3]). In every ending notice, "pledged donors" means donors with a visit that was open at the ending or credited; donors whose visits had already ended are not told again.
- **BR-23 Merge.** Only a live request is merged, and only into another live request for the same patient, component and hospital (REQ-01 BR-26), confirmed by a centre moderator when both are with that centre, otherwise by a platform moderator (TRS-02) or the USR-02 reviewer (USR-02 BR-25). In one commit the duplicate enters `request.closed` with `merged_into_live_request`; its open and credited visits move to the survivor and count there; a donor with visits on both keeps the survivor's, and the duplicate's are released with `duplicate_merged`; its linked case moves when the survivor has none, otherwise MOD-02 gets a Task; its code and links lead to the survivor's card (REQ-04); moved donors are told where their pledge now counts, and the duplicate's requester that the need continues on the survivor. A duplicate awaiting a decision is never merged: MOD-01 rejects it with `duplicate_request` or cancels it with `duplicate_of_live_request`.
- **BR-24 Linked case.** A replacement request links at most one case (SHD-06). When the case settles, each linked live request that the same credit does not fulfil enters `request.closed` with `case_settled`; when one credit both fulfils the request and settles the case, the request ends `request.fulfilled`. When the case closes for another reason, linked live requests close by `system` with the case transition as cause: `waived_by_hospital` and `partially_settled` give `no_longer_needed`; `patient_discharged` and `transferred` give `patient_discharged_or_transferred`; `patient_died` gives `patient_died` (BR-20); `opened_in_error` closes nothing, ends the link and gives MOD-02 a Task.
- **BR-25 Account cascades.** SHD-04 applies the request column of [02 §15.2] for its owners (USR-04 and SAF-04, ACC-06, USR-09 from V1, USR-02). On suspension or ban the state is kept, `hidden_from_public` is set with source "cascade", fan-out pauses, and an accepted delegate becomes the acting requester, otherwise the centre gets a Task to manage the request with the family. During a deletion's cooling-off (ACC-06) the centre gets a Task to take over each open request; at execution drafts are discarded and requests not taken over end with `requester_account_closed`. On death (V1) open requests always end with `requester_account_closed`. When a sanction ends, its hide is lifted; requests a cascade ended stay ended ([02 §15.1] CS-4).
- **BR-26 Centre cascades.** When the responsible centre is suspended or closed ([02 §15.4]), each request awaiting a decision or live gets a TRS-02 Task for transfer with `responsible_centre_unavailable`; urgent requests awaiting a decision keep escalating on the MOD-07 chain until transferred ([00 §5.3] DP-10); a transfer after approval keeps coverage (TR-17). When no site of the centre will be open before the expiry instant, its moderators get a Task to transfer or extend.

**Re-open and restore**

- **BR-27 Re-open after expiry (TR-19).** The acting requester may re-open within `request.reopen_window_hours` of the expiry commit, while re-opens remain (BR-30), with a new search-until after today and not past the latest date of BR-10. The live-request limits are checked again ([02 §3.4] invariant 7): at most `request.max_live_per_account` live requests and no other live request for the same patient, component and hospital, else the re-open is refused with a link to the existing request. A suspended or banned requester cannot re-open; an accepted delegate can. A request never approved returns to `request.pending_moderation` and the moderation clock restarts (MOD-01); an approved one enters the state the coverage rule gives. When no date is possible, "Re-open" is not offered and the requester is offered a new request (REQ-01).
- **BR-28 Re-open of a closure made in error (TR-21).** A centre moderator of the responsible centre may re-open a closed request within `request.reopen_window_hours` of the closure, while re-opens remain, with a note of 10 to 300 characters, when the closure was a mistake or the hospital raised the linked case's quota within the window. Never for `patient_died`, `patient_withdrew_consent`, `merged_into_live_request` or `requester_account_closed` ([02 R-6], CS-4), and never when credits already reach the target ("This request already has enough credited donations"). The limits of BR-27 apply. Visits released at the closure stay released; their donors are told the request is active again and may pledge again.
- **BR-29 Restore of a cancellation made in error (TR-22).** A platform moderator may restore a request cancelled with `consent_not_obtained` or `duplicate_of_live_request` within `request.reopen_window_hours`, with a note; an appeal upheld against such a removal inside the window restores it as `system`, with the appeal decision as cause (SAF-04; [02 §13.3.1]). Cancellations by the requester, by a cascade, or with `fraud_or_scam` or `impersonation` are never restored ([02 R-6], CS-4); after an upheld appeal against a fraud removal, or after the window, the requester is helped to post again ([02 §13.3.1]; OQ-10). A restored request returns to `request.pending_moderation` with its moderation clock restarted if it was awaiting a decision, otherwise to the state the coverage rule gives; released visits stay released and their donors may pledge again.
- **BR-30 Counting re-opens.** `request.max_reopens` counts TR-19 and TR-21 together over the request's life; TR-18 and TR-22 do not count, since they correct a record or a moderator's error (OQ-5).
- **BR-31 Reversal of a fulfilment.** Within `request.reopen_window_hours` of fulfilment, a reversal that takes credited visits below the target commits TR-18 into the state the coverage rule gives (OQ-1 when that is `request.active`): the card returns to the board (REQ-04), fan-out resumes and the requester is told that a credited donation was corrected and the search continues; visits released at fulfilment stay released; LCY-04's fulfilment line disappears silently. After the window the request stays `request.fulfilled`, its counters update, its outcome is recomputed (`partially_fulfilled` or `unfulfilled`), and nobody is messaged. After archiving nothing changes.

**Visibility, retention, timers and messages**

- **BR-32 Who sees what.** Within the visibility of [02 §3.1]: the requester sees their request's state, flags, counters and dated history with "the centre" or "Bedonor" as actor, never staff names; staff of the responsible centre and platform roles see the full history and notes; another centre that credited a donation sees its own credits only; `regional_coordinator` (V1) reads the viloyat's requests without centre-only fields. Outside staff screens an internal-only code shows the generic explanation (CFG-07 BR-8), and a (k) code is named only to staff and the person who chose it (CFG-07 BR-10). Third parties get only the neutral labels of section 5.5 ([00 §5.1] MS-3).
- **BR-33 Hidden from public.** The flag keeps one entry per source, and each source clears only its own: the requester their own choice; the patient or representative a takedown hide, through PRV-05; a moderator their own hide; the end of the sanction a cascade hide; the compassionate hide is never cleared. While any entry remains, REQ-04 shows the final page S3b, the board and channels omit the request, and it keeps working through invitation links, the centre and the alerts RSP-05 decides to send (REQ-01 BR-17).
- **BR-34 Retention.** `request.requisition_delete_after_days` after entry into an end state or `request.rejected`, any requisition upload is deleted (PRV-04 owns the value from V1). `request.archive_after_days` after the last such entry, TR-23 removes the patient reference, story, instructions, contact person, requisition, requester link and guest number, and keeps the code, hospital, centre, component, groups, flags, counters, dates, codes, outcome and the history without personal data for aggregates and audit (ANA-01, PRV-03). Archiving waits while an appeal or a moderation report about the request is open and, from V1, while a legal hold applies (PRV-04, PRA-02).
- **BR-35 Timers.** All SHD-04 timers run on calendar time in Asia/Tashkent (MOD-01 and MOD-07 own the working-hour timers) and re-check state and dates when they commit (BR-2), so an extension, confirmation or ending committed first wins. A timer that could not fire on time fires in due order when the platform is available again; windows that start at an ending count from its commit.
- **BR-36 Lifecycle notices.** SHD-04 raises the notices of section 9 through NTF-01 after the commit (NTF-01 BR-1), in the recipient's language and script (LOC-01), with deep links (NTF-01 BR-20) and the official-handle footer ([00 §5.1] MS-7). All are transactional; SHD-04 sends no budgeted message. Notices to third parties use only neutral wording and never name the patient, a diagnosis or any medical reason ([00 §5.1] MS-3; Health Law 265-I Art. 45); no SMS carries a reason (CFG-07 BR-11). The cascades of [02 §15] override them (MS-6). "Donors found" and "Search continues" join the requester's daily pledge digest once `request.pledge_notice_daily_cap` is reached (REQ-03); share prompts follow REQ-04 BR-15.

**Configurable parameters.** Values live in [02 §16.1] ([00 §5.5] RF-2). At MVP they are seeded configuration [00 §2.15 Seeded configuration] with those values, changed by `platform_admin` through a configuration release with a second `platform_admin` as checker ([00 §4.7 SG-3]). A change applies to timers scheduled after it and never moves a date already set. The ranges are proposed for [02 §16.1] so that CFG-03 can later edit them at runtime (OQ-7).

| Parameter | Default | Proposed range | Who can change |
|---|---|---|---|
| `request.draft_retention_days` | [02 §16.1] | 1-30 | `platform_admin` |
| `request.needs_changes_timeout_hours` (urgent; standard) | [02 §16.1] | 2-24; 24-168 | `platform_admin` |
| `request.search_until_default_days` | [02 §16.1] | 1-14 | `platform_admin` |
| `request.search_until_max_days` | [02 §16.1] | 7-60, never below the default | `platform_admin` |
| `request.max_extensions` | [02 §16.1] | 0-5 | `platform_admin` |
| `request.still_needed_interval_hours` (urgent; standard) | [02 §16.1] | 12-48; 24-168 | `platform_admin` |
| `request.still_needed_before_end_hours` | [02 §16.1] | 12-48 | `platform_admin` |
| `request.stale_after_unanswered_nudges` | [02 §16.1] | 1-5 | `platform_admin` |
| `request.reopen_window_hours` | [02 §16.1] | 24-168 | `platform_admin` |
| `request.max_reopens` | [02 §16.1] | 0-3 | `platform_admin` |
| `request.crediting_window_days` | [02 §16.1] | 7-30, never below `pledge.retro_claim_window_days` | `platform_admin` |
| `request.archive_after_days` | [02 §16.1] | 30-365 | `platform_admin` with `compliance_officer` approval |
| `request.requisition_delete_after_days` | [02 §16.1] | 1-30 | PRV-04 owner (`compliance_officer`) |

Read by SHD-04 and owned elsewhere: `request.resubmit_window_days` and `request.resubmission_cap` (MOD-01; TR-10); `request.max_live_per_account` and `request.pledge_notice_daily_cap` (REQ-03; BR-27, BR-36); `pledge.retro_claim_window_days` [02 §16.2] (RSP-03; range above); `quiet_hours.start_time` and `quiet_hours.end_time` (CFG-05; BR-12). The moderation, escalation and alert-widening timers of [02 §16.1] act on requests only through MOD-01, MOD-07 and RSP-05.

## 7. Data

The request's content (patient reference, hospital, component, groups, story, contact person, requisition) belongs to REQ-01 and MOD-01; SHD-04 holds the lifecycle record below.

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Request ID; request code | Identifier; text | Yes, from TR-1 or TR-2 | Unique, never reused; code format of REQ-04 BR-1; unchanged by transfer, merge or re-open | Code public after approval |
| State; entered at | One of the 12 states of [02 §3.1]; date-time | Yes | One state at a time | Labels per audience (section 5.5) |
| Flags | The six flags of [02 §3.1], each with source, set at and set by | No | Sources of section 5.4; one entry per source for `hidden_from_public` (BR-33) | Sources staff only |
| Responsible centre; transfers | Centre reference; list of from, to, `request_transfer` code, actor, time | Yes after submission | `centre.active` at assignment (BR-5) | Staff, platform |
| Target | Whole number of donor visits, at least 1; source: SHD-03 conversion snapshot or entered | Yes for approval | BR-5, BR-7 | Requester and public see "M donors" |
| Counters | Open visits, waitlisted visits, credited visits with and without a pledge, coverage, credited above target | System | [02 §3.2]; recomputed per BR-6 | Public sees counts only |
| Search-until; anchor; extensions | Date; date; count and list of old date, new date, actor, time | Yes | BR-10, BR-11 | Requester, staff; the card shows the date |
| Needed-by; urgency | Read from REQ-01 | Yes | — | Drives the urgent values of BR-12 and BR-16 |
| Key times | Submitted, first live, last live entry, covered, ended, archived | System | Asia/Tashkent | ANA-01 reads first live and ended |
| Ending | End state; CFG-07 family, code, version, group and category; staff note | At every ending | BR-19; note 10-500 characters (CFG-07 BR-8) | Code text per BR-32; notes staff only |
| Outcome | `fulfilled`, `partially_fulfilled`, `unfulfilled` | At every ending | Recomputed until archived (BR-31) | Reports |
| Re-opens | Count; list of transition, actor, note, time | System | BR-30 | Staff, platform |
| Need confirmation | Last confirmed at and by (requester, centre on the family's word, centre on the hospital's word); unanswered count; next nudge due; nudge delivery outcomes | System | BR-12 to BR-15 | Requester sees "last confirmed"; staff see all |
| Links | Replacement case (SHD-06); merged into; merged from | No | BR-23, BR-24 | Staff; the requester sees the case counter through REQ-03 |
| People | Original author; acting requester; delegate (REQ-03); guest verified number | One of account or number | — | Personal data; responsible centre and platform |
| History | Entries of BR-3 | System | Append-only | BR-32 |

Reference data and seeds: CFG-07 families `request_end`, `request_rejection`, `request_transfer` and `shared_system` (CFG-07 section 7.2 seed); the [02 §16.1] values; the NTF-03 templates of section 9 in uz-Latn, uz-Cyrl and ru with GSM-7 Latin SMS variants (CFG-05); display names and neutral labels (LOC-03); quiet hours (CFG-05); centre states and capabilities (CTR-01, ONB-01, CTR-05); hospital routing (HOS-01); conversion snapshots (SHD-03 section 7.8).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two moderators approve and reject the same request seconds apart | First commit wins; the other sees "This is no longer possible" and the current status (BR-2) |
| E-2 | A credit that reaches the target races the requester's "No longer needed" | First commit wins: `request.fulfilled` with the closure refused, or `request.closed` with the credit counted as a late credit (BR-17) |
| E-3 | Extension at 23:58 on the search-until day; the expiry timer at 23:59 | The earlier commit wins; a refused extension shows "The search has ended" with the re-open option (BR-27, BR-35) |
| E-4 | Bedonor unavailable over 23:59 (OPS-05, V1) | Timers fire on recovery in due order; actions committed meanwhile count; windows run from the expiry commit (BR-35) |
| E-5 | Target 1 and its only open visit is withdrawn while `request.covered` | Coverage 0; the coverage rule gives `request.active`, recorded as a derived recomputation (OQ-1) |
| E-6 | A donor is in the chair (`pledge.arrived`) when another credit fulfils the request | Visit not released; MOD-03 credits it above the target or ends it under the pledge rules; no "could not donate" notice (BR-9) |
| E-7 | One credit both fulfils the request and settles its case | `request.fulfilled`, not `case_settled` (BR-24) |
| E-8 | The case settles through a double red-cell credit before the request's donor target | `request.closed` with `case_settled`; open visits released with neutral thanks (BR-24; SHD-03 BR-18) |
| E-9 | Compassionate closure while alerts wait for the morning and pledged donors have appointments tomorrow | Alerts and nudges withdrawn at once; appointments stay and their reminders drop the request; one neutral thank-you per donor (BR-20) |
| E-10 | `patient_died` chosen by mistake | Final; no re-open or restore; the centre may open a desk request (MOD-06; CFG-07 E-11) |
| E-11 | The verified patient demands a takedown and the requester objects | The patient's choice applies at once; the requester is not told the reason (BR-21) |
| E-12 | Nudges undeliverable (no destination, bot blocked) | They still count; `stale` follows; the centre Task lists delivery outcomes (BR-14) |
| E-13 | Unclaimed desk request; unclaimed guest request | Desk: centre Tasks instead of nudges; guest: guest variant with the claim link; no reliability event either way (BR-15; SAF-04 BR-6) |
| E-14 | "Still needed" tapped on an old message after the request ended | "This request has ended" with the current options (BR-13) |
| E-15 | Requester suspended or banned with a live request | State kept, card hidden, fan-out paused, delegate or centre acts; hide lifted when the sanction ends (BR-25) |
| E-16 | Requester asks for deletion, or dies (USR-09, V1) | Deletion: takeover Task during the cooling-off, else `requester_account_closed` at execution; death: always that ending (BR-25) |
| E-17 | Account merge with live requests for the same need on both accounts | Duplicate closed `merged_into_live_request`; visits move; a donor on both keeps one (BR-23) |
| E-18 | Two relatives post the same patient and one request still awaits a decision | Never merged: MOD-01 rejects or cancels it as a duplicate; its invitation pledgers are told and can pledge on the live request through its public card when it has one (BR-23) |
| E-19 | Re-open while the requester holds the maximum of live requests, or another live request exists for the same patient, component and hospital | Refused with a link to the existing request (BR-27) |
| E-20 | Re-open of a request whose whole search period is used | "Re-open" not offered; a new request is (BR-27) |
| E-21 | The centre re-opens a closure whose credits already reach the target | Refused: "This request already has enough credited donations" (BR-28) |
| E-22 | Responsible centre suspended or closed | TRS-02 Task per request; urgent requests keep escalating; transfer keeps coverage (BR-26) |
| E-23 | The centre's only site is closed until after the expiry instant | Task to transfer or extend (BR-26) |
| E-24 | Kill switch on fan-out, the board or pledging (CFG-06) | No state moves; timers and nudges continue; fan-out resumes from the current state when the switch is off (BR-2) |
| E-25 | Material change while `request.covered` with a waitlist | Back to `request.pending_moderation`; pledges and waitlist kept; fan-out paused; re-approval recomputes (TR-13, BR-5) |
| E-26 | Transfer after approval with confirmed visits | Visits return to `pledge.pledged`; re-confirm notice; appointments unchanged unless the donor changes them (TR-17) |
| E-27 | Credit offered to a rejected or cancelled request, or after the crediting window | Refused for the request; the donation stays ordinary and may be credited to its case (BR-17) |
| E-28 | Fulfilment reversed after the re-open window | Stays `request.fulfilled`; counters and outcome update; nobody messaged (BR-31) |
| E-29 | Archive due while an appeal or a moderation report about the request is open | Archiving waits for both to end (BR-34) |
| E-30 | Requester abroad, or a phone set to another time zone | Every date and time reads "Tashkent time"; timers ignore device clocks (BR-35) |
| E-31 | Double tap, retried bot callback or resent form | One effect only (BR-2) |
| E-32 | Fraud cancellation of a request with credited donations | Credits and ledger records stay ([02 §15.1] CS-3); the centre reviews the case (SHD-06); pledged donors get the safety reminder (BR-19) |

**Degraded connection and paper fallback** (centre actions on the lifecycle, [00 §5.3]):

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-33 | Desk computer offline when a decision or closure is needed | The staff bot (ONB-06) commits the same audited transitions (DP-4); nothing shows as done until committed (DP-1) |
| E-34 | Donation recorded on paper and back-entered the next day | Credited with the paper reference and original time within `request.crediting_window_days`; an expired request may still become fulfilled (BR-17; DP-6, DP-8) |
| E-35 | Centre without connection at the expiry instant or during an urgent request | Expiry runs centrally; urgent moderation escalates without waiting for the centre (DP-10) |

## 9. Notifications and integrations

Every message is a transactional notice raised by SHD-04 through NTF-01 (BR-36); unclaimed guest requests get the guest variant of REQ-01 BR-31. Rejection and needs-changes messages to the requester belong to MOD-01, "Request received" to REQ-01, pledge notices to RSP-03, and the stale-request grace message to SAF-04 (V1).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Request approved | TR-3, TR-11; re-approval after TR-13 | Acting requester | `personal` | T | Bot, SMS fallback, inbox (V1) | Code, short link and "Share" unless covered, stale or hidden (REQ-04 BR-15); "donors found" variant (BR-5); "updated" variant on re-approval |
| Moved to another centre | TR-6 transfer, TR-17 | Acting requester | `personal` | T | Bot, SMS fallback | New centre, site and hours; before approval the new expected time (MOD-07) |
| Place of donation changed | TR-17 | Donors with open visits | `personal` | T | Bot with "Confirm" and "Change" (BOT-02); SMS with link | Existing appointment kept unless the donor changes it (RSP-03) |
| Being re-checked | TR-13 | Donors with open visits | `personal` | T | Bot, SMS fallback | "Your pledge stays"; on re-approval they get the updated details if the site or component changed |
| Donors found | Entry into `request.covered` | Acting requester | `personal` | T | Bot, inbox (V1) | Further offers go to a reserve list; digest rule of BR-36 |
| Search continues | Leaving `request.covered` downwards; TR-18 | Acting requester | `personal` | T | Bot, inbox (V1) | Digest rule; the TR-18 variant says a credited donation was corrected |
| Still needed? | BR-12 | Acting requester; a centre Task for unclaimed desk requests | `personal` | T | Bot with "Still needed", "Extend", "No longer needed" (BOT-02); SMS with link; inbox (V1) | Raised outside quiet hours; never after an ending; pre-end variant offers extension or a new request |
| Waiting for your answer | Half of `request.needs_changes_timeout_hours` | Acting requester | `personal` | T | Bot, SMS fallback | Link to MOD-01's question; no question text in SMS |
| Search extended | BR-11 by a centre moderator | Acting requester | `personal` | T | Bot, SMS fallback | New date and short link |
| Request fulfilled | Entry into `request.fulfilled` | Acting requester; credited donors | `personal` | T | Bot, SMS fallback, inbox (V1) | Non-emotive thanks; the donors' version carries LCY-04's "Where my donations went" from V1 |
| No more donors needed | Fulfilment; TR-15 with `covered_from_stock`, `no_longer_needed`, `patient_discharged_or_transferred` or `case_settled` | Donors whose open visits or waitlist places were released; for closures also credited donors | `personal` | T | Bot, SMS fallback | Thanks; their own appointment stays valid; the covered-from-stock version adds that it still helps the general supply |
| Request expired | TR-8, TR-14 | Acting requester | `personal` | T | Bot, SMS fallback, inbox (V1) | "Re-open" when BR-27 allows, "Post a new request", "No longer needed" (acknowledgement only, OQ-9); TR-8 says no decision or answer came in time |
| Request closed or cancelled | TR-15 or TR-16 by someone other than the requester; TR-7 by a moderator | Acting requester | `personal` | T | Bot, SMS fallback, inbox (V1) | Explanation per BR-32; SMS gives the status, code and link only |
| All messages stopped | BR-20, when someone else closed | Acting requester | `personal` | T | Bot or inbox only; never SMS | Fixed condolence-neutral wording and the support contact; nothing else follows |
| Request ended | TR-15 with `patient_died`, `patient_withdrew_consent` or `requester_account_closed`; TR-7 and TR-16 with pledges | Pledged donors (BR-22); invitees with pledges or linked accounts (REQ-05) | `personal` | T | Bot, SMS fallback | No reason, no names; the compassionate version is a neutral thank-you that celebrates nothing; the takedown version thanks nobody by name; (w) codes add the SAF-01 safety reminder |
| Not approved | TR-5 | Invitees with pledges | `personal` | T | Bot, SMS fallback | Neutral; no reason |
| Pledge moved | BR-23 | Donors whose visits moved | `personal` | T | Bot, SMS fallback | New code and card link (USR-02 uses this template) |
| Request active again | TR-19, TR-21, TR-22 | Acting requester; for TR-21 and TR-22 also donors released at the ending | `personal` | T | Bot, SMS fallback | Donors may pledge again through the link; alerts are RSP-05's |
| Staff Tasks | BR-14, BR-15, BR-20, BR-24 to BR-26 | Responsible centre's moderators; case centre; TRS-02 | `personal` | T | Blood Center Portal queue; staff bot (ONB-06) | Code and counts; never the patient's name in the bot |

- **Calls:** SHD-03 (conversion, component checks), CFG-07 (codes and texts), NTF-01 and NTF-03 (delivery, withdrawal, templates), RSP-03 (pledge and waitlist effects), RSP-05 (start, pause, resume, stop fan-out), REQ-04 and PUB-04 (rendering), NTF-06 (V1, posts), SHD-06 (case Tasks), TRS-02 (transfer Tasks), CTR-05 and CFG-06 (capabilities, switches), LOC-01 and LOC-03 (labels), PRV-03 (audit).
- **Called by:** REQ-01, REQ-03, REQ-05, MOD-01, MOD-02, MOD-03, MOD-06, MOD-07, ONB-06, RSP-03, RSP-04, TRS-01, TRS-02, PRV-05, SAF-04, USR-02, USR-04, ACC-06, USR-09 (V1), SHD-06, CTR-02; read by RSP-01, RSP-02, PUB-04, REQ-04, REQ-08 (V1), LCY-04 (V1), NTF-06 (V1), RPT-01, ANA-01, USR-01.

## 10. Permissions and privacy

- **Who may act.** The transitions of section 5.4 and the reasons of BR-19, inside [00 §4.6 M03, M04, M29, M30, M44]; no self-dealing ([00 §4.7 SG-2]); staff need their second factor (SG-4); a centre moderator confirming a need for a family acts on behalf with a recorded reason (SG-9).
- **Visibility.** BR-32 and the "Visible to whom" column of [02 §3.1]; the capability policy and switches override every role (SG-7).
- **Personal and medical data.** The request's existence, hospital, component and coverage imply the patient's health status and are treated as health data (Personal Data Law ZRU-547 (2019) Art. 25). Endings that reveal a patient outcome (`patient_died`, `withdrawn_patient_died`, `patient_withdrew_consent`) are covered by medical secrecy (Health Law 265-I Art. 45) and are named only to staff and the person who chose them. No lifecycle record holds a diagnosis.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Lifecycle record and history | The requester's ordinary-data consent (ZRU-547 Art. 21; PRV-01) for their own data; the PRV-05 basis recorded at submission for the patient-related part (REQ-01 section 10) | Platform operator (`OD-14` default) | Hosting per `OD-14` |
| Endings that reveal a patient outcome | As the patient-related part, under medical secrecy | Platform operator | Hosting per `OD-14` |
| Staff identities and notes in the history | The staff undertaking and role assignment (PRA-03, ACC-08); the ZRU-547 article is to be named by legal in the PRV-04 register (unverified) | Platform operator | Hosting per `OD-14` |
| Lifecycle notices | The recipient's ordinary-data consent and their own request or pledge (PRV-01, RSP-03) | Platform operator | Telegram, SMS gateways |
| Archived records and aggregates | Anonymised statistics | Platform operator | Hosting per `OD-14` |

- **Consent.** SHD-04 collects no consent. A patient's withdrawal of consent arrives as a takedown (PRV-05, BR-21).
- **Retention.** BR-34; the history loses its personal data at archiving; audit entries follow PRV-03.
- **Audit** (PRV-03): every transition and flag change (BR-3); re-open and restore notes; centre confirmations made on a family's behalf; refused staff actions with the failing guard; parameter changes; message withdrawals (recorded by NTF-01). Reads of centre-only fields are audited by the features that show them.

## 11. Localization and regional notes

- State display names, working terms [00 §1.4] to be reviewed under UV-1: Draft (Qoralama / Черновик); Pending moderation (Moderatsiyada / На модерации); Needs changes (Tuzatish kerak / Требуются изменения); Rejected (Rad etildi / Отклонён); Active (Faol / Активен); Partially covered (Qisman ta'minlangan / Частично обеспечен); Covered (Ta'minlangan / Обеспечен); Fulfilled (Bajarildi / Выполнен); Expired (Muddati tugadi / Срок истёк); Closed (Yopildi / Закрыт); Cancelled (Bekor qilindi / Отменён); Archived (Arxivlangan / В архиве).
- Neutral labels: "Awaiting centre approval" (Markaz tasdig'ini kutmoqda / Ожидает одобрения центра); "Being re-checked" (Qayta tekshirilmoqda / Проходит повторную проверку); "Not approved" (Tasdiqlanmadi / Не одобрен); "Looking for donors" (Donorlar qidirilmoqda / Идёт поиск доноров); "Donors found" (Donorlar topildi / Доноры найдены); "No longer active" (Bu so'rov endi faol emas / Этот запрос больше не активен, as REQ-04); "Still needed?" (Hali ham kerakmi? / Ещё актуально?).
- Uzbek Cyrillic is derived by LOC-02; Karakalpak and donor English arrive with LOC-04 (V1); final strings pass LOC-03 and, from V1, CFG-04.
- Times are Asia/Tashkent with the label "Tashkent time" (Toshkent vaqti / по ташкентскому времени); dates DD.MM.YYYY; "N of M" uses the locale's number format [03 §9].
- SMS bodies use the GSM-7 Latin variant unless the person chose Cyrillic, and never carry a reason [03 §5].
- Compassionate wording is plain and secular, the same for every family whatever their faith, with no exclamation and no religious formula; native speakers review it in every locale.
- Messages use the requester's given name only and never the patient's [03 §8]; because phones are often shared [03 U5], ending notices name no patient, department or reason.
- Quiet hours and their Ramadan exception come from CFG-05, so during Ramadan nudges wait for the later morning end that CFG-05 sets (BR-12; [03 §13]).

## 12. Analytics and success metrics

- **Events** (no patient data, names, numbers or free text): `request_transition` (TR number, from, to, actor role, channel, code and group, flags, urgency, replacement, origin, hospital region, centre); `request_flag_changed` (flag, set or cleared, source); `request_nudge_raised` (regular or pre-end, minutes delayed by quiet hours, delivery outcome); `request_need_confirmed` (by requester or centre, channel, minutes since the nudge); `request_extended` (count, days added); `request_reopened` (TR number, hours since the ending); `request_late_credit` (end state, days since the ending, state changed or not); `request_action_refused` (action, cause: state moved, window passed, limit, guard); `request_timer_fired` (timer, seconds late).
- **KPIs:** fulfilment rate and outcome mix, with "covered from stock" shown apart, defined as ANA-01 BR-9 defines them; median and 90th-percentile time from first live to covered and to fulfilled, by urgency; share of approved requests that expire with no pledge (an input for RSP-05 and OUT-02); stale share and nudge answer rate (G4); expired requests later fulfilled by late credits; re-open and restore rates; refused lifecycle actions below 2% of attempts (G6); timer lateness (G2); messages after endings, target zero (G3); reversals after fulfilment (G5).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-32 | A partially covered request | Its card, the requester's dashboard, a staff screen and a bot preview are opened | All show the state and counters SHD-04 holds; invitees and the public see only the neutral labels of section 5.5 |
| AC-2 | BR-2, E-1, E-31 | A request awaiting a decision; a nudge on a live request | Two moderators approve and reject at once; "Still needed" is tapped twice | One decision commits and the other gets "This is no longer possible" with the current status; one confirmation is recorded |
| AC-3 | BR-3 | Any transition, including a cascade | It commits | The history holds from, to, actor, role, scope, channel, code and version, note, time and cause; a correction adds an entry and edits none |
| AC-4 | BR-4 | A centre moderator who posted a request for their father | They try to approve, close or credit it as staff | Refused; they can act on it only as its requester |
| AC-5 | BR-5, E-29 | Requests with `on_hold`, with component `unspecified`, without a target, or at a private plasma centre under `OD-04` | Approval is attempted | Each is refused with its failing guard and stays in `request.pending_moderation` |
| AC-6 | BR-5, BR-6 | A request awaiting a decision with two invitation visits and a target of four | It is approved | History shows `active` then `partially_covered` in one commit; card published; fan-out started; first nudge scheduled; one approval notice |
| AC-7 | BR-6, BR-36 | A partially covered request, target four, three open visits | A fourth pledge arrives, then one donor withdraws | `request.covered`, "Donors found" and fan-out paused; then `request.partially_covered`, fan-out resumed and "Search continues", digested once the daily cap is reached |
| AC-8 | BR-7 | A covered request with target three | A centre moderator raises it to five, later lowers it to two | First `request.partially_covered`; then `request.pending_moderation`, card withdrawn, pledges kept and pledged donors told "Being re-checked" |
| AC-9 | BR-8, BR-9, E-6 | One donor checked in (`pledge.arrived`) when another credit fulfils the request | Fulfilment commits | The arrived visit is not released; MOD-03 can credit it as "5 of 4"; recruitment stays closed; no "could not donate" notice |
| AC-10 | BR-10, BR-11, E-3 | An approved request | The requester extends past the latest date; extends inside it; extends again after `request.max_extensions`; extends at 23:58 on the last day while expiry runs at 23:59 | Refused with the latest allowed date; accepted and `stale` cleared; refused; the earlier commit wins |
| AC-11 | BR-12 | An urgent request approved at 02:00; quiet hours in force | The first nudge falls due inside quiet hours; the needed-by passes while partially covered; the request ends | Raised at quiet-hours end; next nudge brought forward to the needed-by; no nudge after the ending |
| AC-12 | BR-13, BR-14, E-12 | `request.stale_after_unanswered_nudges` nudges unanswered, one undelivered | The last one goes unanswered; later the requester taps "Still needed" | `stale` set, fan-out paused, card marker, centre Task with delivery outcomes, regular nudges stopped; then `stale` cleared, fan-out resumed, clock reset |
| AC-13 | BR-15, E-13 | An unclaimed desk request and an unclaimed guest request | Nudges fall due | Desk: centre Tasks, no message; guest: guest variant with the claim link, and confirming needs the claim; no reliability event |
| AC-14 | BR-16 | A live request, a request awaiting a decision and one in `request.needs_changes` | 23:59 of their search-until passes; separately, the needs-changes timeout passes | `search_until_passed`, `no_moderation_decision`, `needs_changes_unanswered`; one reminder was sent at half the timeout; outcome computed; notices with options |
| AC-15 | BR-17, E-27, E-34 | An expired request at 3 of 4 credited; a closed and a cancelled request | A paper donation is back-entered within the crediting window for each; another after the window | Expired becomes `request.fulfilled`; closed keeps its state with updated counters; cancelled refuses; after the window "This request no longer accepts credits" |
| AC-16 | BR-18, G3 | A live request with waiting alerts, nudges and waitlist offers | It ends for any reason | All are withdrawn as `no_longer_relevant`, `request_alert` broadcasts cancelled, the final rendering applied, the outcome computed; no budgeted message about it is delivered afterwards |
| AC-17 | BR-19 | The closing picker for a requester, a centre moderator and a platform administrator | Each opens it | Each sees only its codes; `platform_admin` sees only the `invalid_or_fraud` codes for a live request; (k) codes need the confirmation |
| AC-18 | BR-20, E-9, E-10 | A live request with two pledged donors holding appointments tomorrow | A centre moderator closes it with `patient_died` | Everything waiting is withdrawn, the card hidden, appointments kept with reminders that no longer mention it, one neutral thank-you per donor, one bot or inbox acknowledgement to the requester and no SMS, a case Task; no re-open is ever offered |
| AC-19 | BR-20 | A request awaiting a decision with an invitee pledge | The requester withdraws it with `withdrawn_patient_died` | The same path: invitee told neutrally, no acknowledgement to the requester who acted |
| AC-20 | BR-21, E-11 | A live request | PRV-05 verifies the patient, who chooses close; on another request, hide | Closed with `patient_withdrew_consent` or hidden at once; the requester reads the generic text; neither re-opens; only PRV-05 lifts the hide |
| AC-21 | BR-22 | A live request with one credited and two open visits | Closed with `covered_from_stock` | The requester learns no further donors are needed; the two are thanked, released and told their visit still helps; the credited donor is thanked; earlier withdrawn donors get nothing |
| AC-22 | BR-23, E-17, E-18 | Two live requests for one need; a third awaiting a decision | The duplicate is merged; a merge of the third is attempted | Visits move, a donor on both keeps one, moved donors and the requester are told, old links lead to the survivor; no merge is offered for the third |
| AC-23 | BR-24, E-7, E-8 | Replacement requests linked to cases | A case settles below the request target; one credit fulfils both; a case closes `patient_discharged`; a case closes `opened_in_error` | `case_settled`; `request.fulfilled`; `patient_discharged_or_transferred`; no closure and a MOD-02 Task |
| AC-24 | BR-25, E-15, E-16 | A live request whose requester has a delegate | The requester is suspended, then the sanction ends; another requester's deletion executes without a takeover | Card hidden with source "cascade", fan-out paused, delegate acting, hide lifted at the end; the other request ends with `requester_account_closed` |
| AC-25 | BR-26, TR-17, E-22, E-26 | A centre with live and pending requests | It is suspended; TRS-02 transfers a covered request with confirmed visits | Transfer Tasks; urgent pending requests keep escalating; the transferred request stays `request.covered`, its visits return to `pledge.pledged` and donors get "Place of donation changed" |
| AC-26 | BR-27, E-19, E-20 | Expired requests | Re-open inside the window; re-open after the window; re-open with the latest date passed; re-open with the live-request limit reached | Coverage state entered (or `request.pending_moderation` if never approved); not offered; not offered and a new request suggested; refused with a link |
| AC-27 | BR-28, BR-30, E-21 | Closed requests | A centre moderator re-opens one closed in error with a note; tries `patient_died`; tries one fully credited; tries a second re-open past `request.max_reopens` | First re-opens and released donors are told they may pledge again; the others are refused with their reason |
| AC-28 | BR-29 | Cancelled requests | A platform moderator restores one cancelled with `consent_not_obtained` inside the window; tries one cancelled with `fraud_or_scam` | The first returns to `request.pending_moderation` with its clock restarted; the second is refused and the requester is helped to post again |
| AC-29 | BR-31, E-28 | A request fulfilled at 4 of 4 | A credit is reversed inside the window; on another request, after it | First returns to `request.partially_covered`, back on the board, fan-out resumed, requester told; second stays fulfilled with outcome `partially_fulfilled` and no message |
| AC-30 | BR-33 | A request hidden by the requester and by a moderator | The requester lifts their hide | It stays hidden until the moderator lifts theirs; a compassionate hide can never be lifted |
| AC-31 | BR-34 | A fulfilled request with a requisition; a rejected request with an open appeal | `request.requisition_delete_after_days` and `request.archive_after_days` pass | The upload is deleted; archiving waits for the appeal, then removes the personal fields and keeps counts and codes; nothing changes afterwards |
| AC-32 | BR-35, E-4, E-30 | Bedonor unavailable from 23:50 to 00:20 | It returns | Due expiries commit in order, an extension committed at 23:49 is honoured, windows count from the commit, and screens show "Tashkent time" |
| AC-33 | BR-36 | Any lifecycle notice | It is sent | Transactional; neutral to third parties; no reason in SMS; official-handle footer; no "Share" prompt when covered, stale or hidden |
| AC-34 | TR-13, E-25 | A covered request with a waitlist | The requester changes the hospital | `request.pending_moderation`, pledges and waitlist kept, fan-out paused, donors told; after re-approval the coverage state is recomputed |
| AC-35 | E-24 | A live request | The fan-out kill switch is turned on, then off | No state moves while on and timers keep running; fan-out resumes from the current state when off |
| AC-36 | BR-19, E-32 | A live request with one credited donation and two pledged donors | It is cancelled with `fraud_or_scam` | Credits and ledger records stay; both donors get the neutral notice with the SAF-01 reminder; the requester sees the generic explanation |
| AC-37 | BR-2, BR-17, E-2 | A request at 3 of 4 credited | A credit to 4 and the requester's closure with `no_longer_needed` commit seconds apart | If the credit commits first, `request.fulfilled` and the closure is refused showing "Fulfilled"; if the closure commits first, `request.closed` and the credit counts as a late credit |
| AC-38 | BR-6, E-5 | A covered request with a target of one and one open visit | The donor withdraws | The request shows `request.active`, fan-out resumes and the history records a derived recomputation (OQ-1) |
| AC-39 | BR-13, E-14 | An expired request | The requester taps "Still needed" on an earlier nudge | "This request has ended" with the re-open and new-request options; nothing changes |
| AC-40 | BR-26, E-23 | A live request whose centre has one site | The site is closed until after the expiry instant | The centre moderators get a Task to transfer or extend |
| AC-41 | E-33, E-35 | An urgent request awaiting a decision while the desk computer is offline | The on-call moderator approves from the staff bot; in a second case nobody at the centre acts | The same audited transition commits from the bot; in the second case the request escalates on the MOD-07 chain, and expiry runs centrally in both |

## 14. Open questions

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| OQ-1 | [02 §3.1] lists no `request: covered → active` or `request: fulfilled → active`, though the rule of [02 §3.2] gives `request.active` when coverage falls to zero | Apply the [02 §3.2] rule and add both transitions to [02 §3.1]; until then record the move as a derived recomputation (E-5, BR-31) | Lead product manager (owner of 02) |
| OQ-2 | Does a compassionate closure always hide the card ([02 §3.1]) or only on request ([02 §3.3], [00 §2.2]); REQ-04 OQ-6 | Always: SHD-04 sets `hidden_from_public` itself (BR-20); align [02 §3.3] and [00 §2.2] | Lead product manager (owner of 00 and 02) with the PRV-05 author |
| OQ-3 | [02 §15.3] releases every open visit at an ending, but `pledge.arrived` only leads to `credited` or to `released` with `could_not_donate` ([02 §4.1]) | Endings never release arrived visits; MOD-03 offers the credit by default, above the target if needed (BR-9) | RSP-03 and MOD-03 authors with the owner of 02 |
| OQ-4 | Which date anchors `request.search_until_max_days` after re-approval, transfer or re-open | The first approval; a longer need becomes a new request, and from V2 a standing request (REQ-07) | Lead product manager |
| OQ-5 | Which re-opens count against `request.max_reopens` | Requester re-opens after expiry and centre re-opens of closures; reversals and restorations do not (BR-30) | Lead product manager (owner of 02) |
| OQ-6 | Should a bereaved requester receive anything after someone else makes a compassionate closure | One acknowledgement in the bot or inbox, never SMS; nothing when they closed it themselves (BR-20) | PRV-05 author with legal and native-speaker review |
| OQ-7 | Ranges for runtime editing of SHD-04's timers (CFG-03 open question 11) | The ranges of section 6, held beside [02 §16.1] | Lead product manager with the CFG-03 author |
| OQ-8 | May SHD-04 time its transactional nudges around quiet hours, which NTF-01 does not hold | Yes: a nudge due inside quiet hours is raised at their end (BR-12) | Product with the CFG-05 and SHD-08 authors |
| OQ-9 | [02 §3.1] offers "close" after expiry, but `request.expired` has no transition to `request.closed` | Offer "Re-open", "Post a new request" and "No longer needed", the last an acknowledgement without a transition; align [02 §3.1] | Lead product manager (owner of 02) |
| OQ-10 | May an appeal restore a fraud-coded cancellation ([02 R-6] forbids it; [02 §13.3.1] restores removals) | No: the requester is helped to post again (BR-29) | Lead product manager with the SAF-04 author |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Who approves urgent requests outside moderation hours (TR-3); escalation steps (TR-6) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 parameters and rota; roles `centre_moderator` (on-call), `regional_coordinator`, `platform_moderator` |
| `OD-07` | Desk and department requests start live (TR-2) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-06 behaviour; HOS-03 centre setting (V1) |
| `OD-08` | The target counts donor visits derived from units (BR-5, BR-7) | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | `matching.<component>.units_per_donation_count` (SHD-03) |
| `OD-01` | Credits from another connected centre count toward coverage (BR-6, BR-17) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / RBTC | MOD-03 and RSP-04 rules |
| `OD-04` | No approval at a private plasma centre (BR-5) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability policy |
| `OD-14` | Operator of the lifecycle record (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| [02 §17] OI-01 | Request timers and limits | [02 §16.1] values | REQ-03, MOD-01, MOD-07, RSP-05, SHD-04 | Parameters of section 6 |
