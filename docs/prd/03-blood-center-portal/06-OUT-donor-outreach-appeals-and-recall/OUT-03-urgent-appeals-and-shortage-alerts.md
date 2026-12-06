# OUT-03 — Urgent appeals and shortage alerts

| Field | Value |
|---|---|
| Feature ID | OUT-03 |
| Portal | Blood Center Portal |
| Area | Donor Outreach, Appeals and Recall (OUT) |
| Priority | V1 |
| Status | Draft |
| Depends on | STK-02, OUT-01, SCH-01 |
| Related | CNT-03 and CNT-05 depend on this feature; also STK-01, STK-04, NTF-01, NTF-02, NTF-03, NTF-04, NTF-05, NTF-06, SHD-01, SHD-03, SHD-08, CNT-02, CFG-03, CFG-05, CFG-06, CFG-07, CTR-01, CTR-03, CTR-04, CTR-05, ONB-02, ONB-03, ONB-04, ONB-05, ONB-06, ACC-05, ACC-07, APT-01, APT-02, APT-07, PUB-03, DPR-02, RSP-02, RSP-06, RUL-02, PRV-01, PRV-02, PRV-03, PRV-04, DNR-01, DNR-04, DNR-09, OUT-02, OUT-04, MOD-01, SCH-02, SCH-04, GMA-01, GMA-03, GMA-06, GAM-09, SAF-01, SAF-02, SAF-05, RPT-05, ANA-01, ANA-02, OPS-02, SCH-03, SCH-05, GRW-05, BOT-03, TRS-01, TRS-03, LOC-01, LOC-02, LOC-03, LOC-04 |

## 1. Summary

OUT-03 lets a blood centre say, in public and to the right donors, that one or more blood groups or donation types are acutely short, and organise the response. A centre coordinator or centre administrator declares a shortage [00 §2.8 Shortage declaration] for named groups and donation types at named sites, with a level from the shared scale and an expiry. The declaration proposes extra capacity (more places, longer hours, evening sessions or walk-in bands) that a centre administrator confirms in SCH-01; publishes a banner on the covered sites' pages, a public shortage page, donor dashboard cards and a regional channel post; lifts the published need level of the named groups to at least "needed" (STK-02); sends a capped shortage appeal [00 §2.8 Shortage appeal] through the outreach composer (OUT-01) to donors of those groups who can donate before it ends; tracks expected donors against a target; escalates to the regional coordinator or towards a national alert (CNT-03) when the response falls short; and ends with a thank-you and an outcome report. OUT-03 owns the `shortage` machine [02 §14.2] for every scope: it defines centre-scope declarations and, from V1 together with CTR-04, regional ones, while CNT-03 adds national alerts and CNT-05 mass-casualty emergencies. The inventory's "urgent appeal" is a shortage declaration plus a broadcast of purpose `shortage_appeal` [02 §2.3], never an appeal against a decision. OUT-03 serves the station director [00 P8], who needs stock refilled without alarming the region or spending the SMS budget blindly; the centre coordinator (`centre_coordinator`), who today phones donors and posts on social networks when stock runs low (research uzbekistan-context §2.7); and donors [00 P1, P2], who should hear about a shortage of their group once, with one clear action, and otherwise keep their plans. Reference practice: NHS Blood and Transplant's Pre-Amber, Amber and Red stock statuses and its July 2024 Amber alert, which opened 1,000 extra weekly appointments and asked donors to book and fill appointments at donor centres (nhs-give-blood §2.7, §2.13); Canadian Blood Services' "Blood Signal" emergency call for donors and "especially needed" flag (national-services §2.2); Vitalant's homepage banner naming the groups it lacks, Lifeblood's banner stating how many donors it needs this week, and Vitalant's in-app alerts when donations are needed (center-operations §2.8); blood.by's traffic-light bands, each tied to an operational lever such as extra booking slots or same-day walk-ins (medical-rules §2.15); and the Japanese Red Cross's type-specific donation requests, sent to donors whose request-contact setting is on (national-services §2.8).

## 2. Goals and non-goals

**Goals**

- G1 Speed: median time from "New declaration" to `shortage.active` of 20 minutes or less when no approval is needed and 2 hours or less with approval inside working hours; the first shortage appeal stage starts within 30 minutes of activation outside quiet hours (proposed targets).
- G2 Capacity before donors: at least 80% of capacity proposals are published or discarded by a person within `shortage.centre_task_due_hours` of activation (proposed).
- G3 No fatigue: zero donors receive two shortage appeals for one declaration or for overlapping declarations; zero receive one beyond the SHD-08 caps other than own-group opt-ins; opt-outs attributed to shortage appeals stay below 1% of delivered messages.
- G4 Effect: in the median declaration, donations of the named groups and types at covered sites reach at least 1,3 times the baseline daily rate, and at least 60% of declarations end with `stock_recovered` rather than expiry (proposed; reviewed after six months of use).
- G5 Honest signal: no banner, card or channel post stays visible longer than `announcement.display_lag_max_minutes` after its declaration ends; every declaration gets a final outcome report.
- G6 Containment: no count, target, days of supply, patient or donor data on any public surface or in any message.

**Non-goals** (owner in brackets)

- National shortage alerts, the shortage level scale and its hospital actions (CNT-03); mass-casualty emergencies, the emergency override and time-window call-ups (CNT-05).
- Audience criteria, staging, the seed list and broadcast mechanics (NTF-05); composer screens, the centre approval rule and broadcast-level rules (OUT-01); cap values, quiet hours and exemptions (SHD-08, values in CFG-05); templates (NTF-03, CFG-05); delivery (NTF-01); preferences and STOP (NTF-02).
- Phone outreach and call lists (OUT-02); recall campaigns and type-specific call-ups (OUT-04); the rare-donor registry (DEF-08).
- Capacity exceptions, their impact checks and publication (SCH-01); caps by group and sex (SCH-02); mobile sessions (SCH-05).
- Stock figures (STK-01), expiry clocks (STK-04), need levels and their floor (STK-02).
- The banner slot (CNT-02); centre, venue and region pages (PUB-03, APT-01); dashboard and needs-feed cards (DPR-02, RSP-02); regional channel posts (NTF-06); the regional workspace (CTR-04); badge windows and live challenges (GMA-06, GAM-09).
- Hospital ordering and rationing, which Bedonor never enforces (HOS-05, V2).

## 3. Users and roles

Rights follow [00 §4.6 M35] and its note: the home scope of a declaration is the centre, or the region for a regional one (ACC-07 BR-8). Every staff role needs identity level 1, its current undertaking and a second factor [00 §4.7 SG-4, SG-5], and scope is checked at every commit (SG-6).

| Actor | Persona | In OUT-03 | Rights |
|---|---|---|---|
| `centre_coordinator` | None ([00 §4.3]) | Drafts, declares, submits, changes, closes, prepares further waves and requests escalation, for the sites of its assignment | M35 full |
| `centre_admin` | [00 P8] | As `centre_coordinator`; with the outreach approver designation on a whole-centre assignment [00 §4.4], approves, returns and refuses other people's submissions; publishes capacity proposals in SCH-01 | M35 full; M32 full |
| `centre_inventory` | None | Prepares drafts from stock data and hands them to declarers; reads declarations | M35 read, plus the shortage-draft grant of the M35 note (ACC-07 BR-3) |
| `centre_moderator` | [00 P6] | Reads declarations and progress; sees the staff banner beside requests | M35 read |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab` | [00 P6, P7] | See the staff banner and the public shortage page, so that they can answer donors at the desk | No M35 rights |
| `regional_coordinator` (V1) | None | Reads the region's declarations, receives escalation requests and prompts, declares regional shortages (BR-38) | M35 read; regional declarations under the M35 note |
| `platform_admin` | [00 P9] | With the broadcast co-approver designation, approves regional declarations; declares national alerts in CNT-03; closes a declaration on a centre's behalf under CTR-03; switches the CFG-06 flag | [00 §4.6 M55]; [00 §4.4] |
| `platform_moderator`, `support_agent` | [00 P10] | Handle reports of fake or misleading shortage posts (SAF-02, TRS-01, TRS-03) and donors' questions (USR-06) | No M35 rights |
| `compliance_officer` | None | Reads the audit (PRV-03, OPS-01) | No M35 rights |
| `donor`, `guest` | [00 P1, P2, P3] | Read banners, the shortage page and cards; donors in the audience receive shortage appeals and respond | [00 §4.6 M01] |
| `system` | — | Activation effects, timers, prompts and notices | [02 §1.3] |

## 4. User stories

1. As a centre coordinator, when O− turns critical, I want to declare a shortage from the critical Task with the stock context in front of me, so that O− donors are asked within the hour.
2. As a station director [00 P8], I want declarations that reach many donors or spend much SMS to need my approval, with the reach and SMS cost shown, so that the centre's name and budget are protected.
3. As a station director, I want the declaration to propose an evening session and longer Saturday hours that I confirm, so that the donors who respond find room.
4. As an inventory manager, I want to prepare a shortage draft from this morning's count and hand it to the centre coordinator, so that the decision is quick although I cannot declare.
5. As a regular donor [00 P2] of a named group, I want one clear message saying where to go and until when, not three from the centre, the region and the nation, so that I keep notifications on.
6. As a first-time donor [00 P1] whose group is not named, I want the page to tell me to keep my usual plans, so that I do not travel for nothing.
7. As a donor who reads only SMS, I want the centre, the groups and the date in one short text, so that I can act without a smartphone.
8. As a centre coordinator, I want expected donors shown against our target and a prompt when it falls short, so that I escalate in time.
9. As a regional coordinator, I want every centre declaration in my viloyat and its escalation requests in one place, so that I can declare a regional shortage when one centre cannot cope.
10. As a relative [00 P3] who receives a forwarded post "the station needs O− urgently, send money for transport", I want to check its number on the official page, so that I can tell it is fake.
11. Unhappy: as a declarer who named the wrong group, I want to close the declaration and send a correction, so that donors are not misled.
12. Unhappy: as a centre coordinator whose stock has recovered, I want to be told and to close in one step, so that the banner does not linger.
13. Unhappy: as a platform administrator, I want to close a declaration made from a compromised staff account, so that a false alarm stops at once.

## 5. How it works

### 5.1 Entry points

- Blood Center Portal menu "Outreach" › "Shortages" (tanqisliklar / дефициты): S1, then "New declaration", for M35 roles where BR-2 holds.
- The STK-02 critical Task's "Declare a shortage" (STK-02 BR-18) and the STK-04 shortfall-ahead Task (STK-04 BR-29): a draft prefilled with the site, the group and the donation types the product serves (SHD-03 §7.3).
- MOD-01's "convert to appeal" link beside a request: a draft prefilled with the request's donation site, accepted groups and the serving types of its component; nothing else is copied from the request (Q-14).
- Portal Tasks and staff-bot notices (ONB-06) deep-link approvers to S3 and declarers to S2 or S4.
- From V1: the CTR-04 regional views (regional declarations, escalation requests) and the CNT-03 escalation inbox (S5 there).
- Public: banners on centre and venue pages, the shortage page P1, dashboard and needs-feed cards, regional channel posts and shortage appeal deep links.

### 5.2 Main flow

The happy path at centre scope; regional scope is A12.

1. A `centre_coordinator` or `centre_admin` opens "New declaration", or a prefilled draft from a Task. ACC-07 checks role, scope and centre state; OUT-03 checks the capability policy and the CFG-06 flag (BR-2, BR-3). A `shortage` of scope `centre` is created in `shortage.draft`.
2. **What and where.** The declarer picks covered sites, groups and donation types (BR-4, BR-5). The context panel loads stock, need levels, usable days of supply, free capacity, hours and overlapping declarations (BR-10).
3. **Level and duration.** A level of the CNT-03 scale and a duration (BR-6); a target of donors wanted, with a suggestion from stock, and an internal "Why now" note (BR-7).
4. **Public text.** Previews of the banner, P1 and the channel post from the level's approved wording, with an optional public addition (BR-8).
5. **Extra capacity.** Proposals per covered site: longer hours, an evening session or more places, some or all as walk-in bands (BR-11).
6. **Shortage appeal.** Included, optional or absent by the level's policy (BR-20). The declarer sets confirmation levels, narrows the area if needed, adds optional free text, chooses SMS fallback and send time, and sees the OUT-01 forecast buckets plus "Already asked" (BR-21 to BR-24). A test send is made (BR-16).
7. **Review.** Warnings are acknowledged (BR-10); the screen states whether a second person is needed and why (BR-14).
8. **Declare or submit.** With step-up, "Declare" performs `shortage: draft → active`; otherwise "Submit for approval" performs `draft → pending_approval` and tasks the outreach approvers (BR-15).
9. **Approve.** An outreach approver reviews S3 and approves with step-up: `pending_approval → active` (BR-15).
10. **Activation.** One commit assigns the number and "valid until", creates the shortage appeal already approved, creates Proposed SCH-01 exceptions and records the notices (BR-16, BR-17). Banners, P1, cards, the channel post and the staff banner appear; STK-02 applies its floor (BR-18, BR-19). The shortage appeal sends in stages, holding for quiet hours.
11. **Capacity confirmed.** A `centre_admin` publishes, edits or discards each proposal in SCH-01; P1 and the shortage appeal chooser show published capacity only (BR-12).
12. **While active.** S4 shows Donations, Planned and Expected against the target and the shortage appeal's buckets and responses (BR-27). Declarers prepare further waves, raise, widen, renew, lower, narrow or request escalation (BR-25, BR-28, BR-29, BR-32); `system` sends "Stock now sufficient", "No covered site open" and escalation prompts (BR-30, BR-31, BR-33).
13. **End.** The declarer closes with a coded reason, or the expiry passes after a reminder (BR-29, BR-34). Surfaces clear, shortage appeals stop, unused capacity is reviewed and responders are thanked (BR-35); the outcome report becomes final `shortage.outcome_window_days` later (BR-37).

### 5.3 Alternative flows

- **A1 Draft from inventory.** A `centre_inventory` prepares a draft and taps "Send to declarers"; the centre's `centre_coordinator`s and `centre_admin`s get a Task and one of them continues (BR-3).
- **A2 Returned, refused or lapsed.** A returned submission goes back to `draft` with comments; a refused one, an undecided one after `shortage.approval_sla_hours` or one the declarer withdraws becomes `cancelled`; "Copy to new draft" starts again (BR-15).
- **A3 No second approver.** The submission waits as "No second approver available" and every `centre_admin` gets a Task (BR-15).
- **A4 Banners and capacity only.** Under a level whose shortage appeal policy is `none`, or `optional` and left off, nothing is sent to donors (BR-20).
- **A5 Walk-in sites.** At `walk_in_only` and `intent_and_walk_in` sites, proposals are walk-in bands or longer hours and the shortage appeal links to the venue page or a walk-in intent (BR-11, BR-21).
- **A6 Changes while active.** Raising, widening, renewing and re-opening follow the approval rule; lowering, narrowing and closing apply at once (BR-28, BR-29).
- **A7 Further wave.** For donors not yet asked, for example after a widening or when more donors become eligible (BR-25).
- **A8 Escalation.** A declarer asks the regional coordinator or the platform for a broader declaration; `system` prompts when Expected stays below the target at the highest level (BR-32, BR-33).
- **A9 Overlap.** A regional or national declaration covering the same need runs beside the centre's; each donor is asked once (BR-9, BR-23).
- **A10 Stock recovered.** "Stock now sufficient" invites "Close: stock recovered" (BR-30).
- **A11 Declared in error.** Closure with `declared_in_error` and an optional correction to the donors already messaged (BR-36).
- **A12 Regional scope (V1).** A `regional_coordinator` declares for centres of the region, with platform co-approval and capacity Tasks to each covered centre (BR-38).
- **A13 Gates and cascades.** A withdrawn capability or flag holds the effects; a suspended or closed centre closes its declarations; a `platform_admin` may close one on the centre's behalf (BR-2, BR-39).

### 5.4 States and transitions

OUT-03 owns `shortage` [02 §14.2] and uses its states without adding states or transitions [00 §5.5 RF-3]. The proposed declarer withdrawal is a new trigger of an existing transition (Q-2). Ending and refusing transitions carry codes of the CFG-07 family `shortage_closure` (section 7) [02 R-3]; every transition is audited [02 R-2] and checked at commit [02 R-4].

| State | Meaning in OUT-03 (centre and regional scope) | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| Draft / `shortage.draft` | Being prepared; visible to the centre's M35 roles (the region's for a regional draft) | → `pending_approval` when BR-14 needs a second person; → `active` when it does not; → `cancelled` (`discarded_by_declarer`) | `centre_inventory` (edit and hand over only), `centre_coordinator`, `centre_admin`; `regional_coordinator` (regional) | Context, warnings, forecast, test sends; handover Task |
| Pending approval / `shortage.pending_approval` | Waiting for an outreach approver (centre) or a platform co-approver (regional) | → `active` (approved); → `draft` (returned); → `cancelled` (refused, SLA passed, or withdrawn by the declarer, proposed) | Approver; `system`; declarer (proposed) | Task and reminder to approvers [personal, T]; decision to the declarer [personal, T] |
| Active / `shortage.active` | In force until "valid until" | → `active` (raise, widening or renewal once approved under BR-14; lowering or narrowing at once); → `closed`; → `expired` | Declarers, approvers, `system`, `platform_admin` (BR-39 (b)) | BR-17 to BR-33 |
| Closed / `shortage.closed` | Ended by a person or by a centre cascade | → `active` within `shortage.reopen_window_hours` when the closure was a mistake (BR-28); otherwise terminal | Declarers; `platform_admin`; `system` (cascade) | BR-35, BR-36; outcome tracking |
| Expired / `shortage.expired` | "Valid until" passed without renewal | → `active` when renewed within `shortage.reopen_window_hours` (BR-28) | `system` | BR-35; declarer told [personal, T] |
| Cancelled / `shortage.cancelled` | Never went live | None | Declarer, approver, `system` | Nothing public |

The flag `escalated` is set on a declaration when a regional or national draft is started from its escalation request, and cleared if that draft is cancelled (BR-32; CNT-03 BR-19). "Change pending" (a raise, widening, renewal or re-opening waiting for approval) is a record on the declaration, not a state. SCH-01 exception labels (Proposed, Scheduled, In force, Discarded) belong to SCH-01.

### 5.5 Screens and key UI elements

- **S1 Shortages list.** Tabs Active, Pending, Drafts, Ended. Row: number, scope, level ("Level 2 of 3 · Shortage"), groups, types, covered sites, valid until ("Tashkent time"), state, declarer and approver roles, marks "Change pending", "Escalated", "Long-running" and "Gate closed", and progress "Expected N of target". Above the list, regional and national declarations covering the centre's sites, read-only. Empty: "No shortage declared. Declare one from the stock board or a critical-level Task." Error: "Could not load. Nothing has changed."
- **S2 Declaration editor.** Seven steps (What and where, Level and duration, Target and reason, Public text, Extra capacity, Shortage appeal, Review) beside a context panel: per covered site and named group, the effective and derived need levels with times, available units and days of supply with count times (M34 viewers, STK-01 BR-30), usable days and units at risk (STK-04), free places per named type in the window (SCH-01), hours, closures and holidays, overlapping declarations, and the SMS line's remaining segments and cost. The shortage appeal step embeds the OUT-01 composer panel with forecast buckets and computation time. Saves show "Saved" only when committed, otherwise "Not saved" [00 §5.3 DP-1]; a stale save shows "Changed by NAME at HH:MM" and keeps the edits.
- **S3 Approval review.** S2 read-only with every language preview (banner, P1, channel post, shortage appeal per channel and script), the acknowledged warnings, the reasons approval is needed and, for a change, a comparison with the version in force. Actions "Approve" (step-up), "Return with comments", "Refuse" with a code; absent for the declarer and editors.
- **S4 Declaration monitor.** State, level history, valid until with a countdown, change pending; progress (Donations, Planned, Expected, target); shortage appeal stages, buckets, responses, arrivals and donations among responders; capacity proposals with their SCH-01 labels; need levels at covered sites; overlapping declarations; escalation requests and their outcomes; timeline. Actions by role and state: "Raise or widen", "Renew", "Lower or narrow", "Close", "Prepare another wave", "Open call list" (OUT-02), "Request escalation", "Review and publish capacity" (SCH-01, `centre_admin`), "Print notice", "Outcome report". Counts show "as of HH:MM"; a failed refresh keeps the last counts with their time.
- **S5 Outcome report.** The content of BR-37, marked "Provisional" or "Final", with CSV export of aggregates for M35 roles.
- **Print notice.** One A4 page for the desk and door: centre, level, groups, types, covered sites with hours and published extra sessions, valid until, number and a QR code to P1, which shows the current state when the paper is out of date. It carries no personal data.
- **P1 Public shortage page.** Number, level icon, name and meaning, centre, groups (LOC-01 notation), donation types, "valid until" and "last updated"; "If your group is named" and "If your group is not named"; "Where to donate": covered sites with address, hours, published extra sessions and walk-in bands, and the action each site allows (APT-01, APT-02, APT-07); upcoming public mobile sessions of the covered sites (SCH-05, GRW-05); a GAM-09 live challenge where one is attached; "How to check this is genuine" (official handles, "Bedonor never asks for money", SAF-01). After the end: "Ended on DD.MM.YYYY" with the level history. Never counts, the target, days of supply, hospitals or patients. Not indexed by search engines.
- **Banner and card.** Icon, "Level N of M · NAME", centre, groups, types, "until DD.MM.YYYY", "What to do" (P1). The staff banner adds a link to S4 for M35 roles.
- **Staff bot.** Notices with deep links (section 9). Approving, changing and closing happen in the portal, which works in a phone browser (Q-12).

Donor-facing steps by channel at V1, in the format of [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: learn of a shortage | Complete (banner, P1, dashboard card) | Notify (shortage appeal when in the audience; regional channel post, NTF-06) | Complete (card, P1) | Notify (shortage appeal fallback) | Assisted (staff banner, print notice) |
| Identify the person | Complete (sign-in for the chooser, ACC-01, ACC-02) | Complete (linked chat, BOT-01) | Complete (launch data, BOT-04) | None (outbound only) | Assisted (identity document or QR card, DNR-01) |
| Read what to do for my group | Complete (P1) | Handoff → mini app | Complete | Partial: centre, groups and date only | Assisted |
| Book, plan a visit or find walk-in hours | Complete (APT-01, APT-02, APT-07) | Complete (BOT-03) | Complete | None | Assisted (staff-created booking or intent, SCH-03) |
| Check that a shortage is genuine | Complete (P1 by number, "Active shortages" on centre and region pages) | Complete (official-handle footer, link to P1) | Complete | None | Assisted |
| Recovery: shortage ended or site closed | Complete (P1 ended state, nearest sites) | Complete (link opens P1) | Complete | None | Assisted |

## 6. Business rules

**Ownership, gates and roles**

- **BR-1 One machine, one owner.** OUT-03 owns `shortage` [02 §2.1, §14.2] and the rules of this section for every scope. CNT-03 adds the national scope and owns the level scale (CNT-03 BR-1 to BR-3); CNT-05 adds the type `mass_casualty`. Other features read declarations through BR-19 and never keep their own copy [02 R-1]. A shortage appeal is a `broadcast` of purpose `shortage_appeal` [02 §14.3], never the `appeal` machine [02 §1.2].
- **BR-2 Gates.** New work (a new or copied draft, submission, declaring, approving, any change except those of BR-29, further waves and escalation requests) is refused when:
  - the centre is not in `centre.active` ("Not available until your centre goes live", ACC-07 BR-17);
  - the CTR-05 capability policy does not grant the facility type "send appeals and broadcasts" [00 §2.7 Capability policy] ("Your facility type cannot declare shortages"); under the `OD-04` default a private plasma centre declares only when licensed for recruitment [02 §14.2.2 inv. 8];
  - the CFG-06 feature flag for shortage declarations is off for the centre's region (its seat region, CTR-01 BR-11) or for the centre.

  A gate that closes while declarations are pending or active blocks every transition except closing and expiry, hides their banners, cards and channel posts and holds the next stage of their shortage appeals; timers keep running, and when the gate opens again everything continues from where it was ([02 R-7]; [00 §4.7 SG-7]).
- **BR-3 Roles and confirmations.**
  - (a) Declarers are `centre_coordinator` and `centre_admin` holders with a usable assignment at the centre [00 §4.6 M35]; a site-limited assignment offers and changes only its own sites.
  - (b) `centre_inventory` creates and edits drafts and taps "Send to declarers", which tasks the centre's `centre_coordinator`s and `centre_admin`s; it never submits, declares, changes or closes (M35 note; ACC-07 BR-3).
  - (c) Approvers are whole-centre `centre_admin`s with the outreach approver designation (ONB-04), never the declarer or an editor of the version (ACC-07 BR-19 (e), BR-21).
  - (d) Capacity proposals are published by a `centre_admin` covering the site [00 §4.6 M32] (BR-12).
  - (e) Step-up confirmation (ACC-05) is asked for "Declare", "Submit for approval", "Approve", raising, widening, renewing and re-opening; returning, refusing, lowering, narrowing, closing, handing over and requesting escalation ask none, because they only stop, limit or ask [00 §4.7 SG-4].
  - (f) An action whose role or scope changed since the screen loaded is refused with "Your access changed" [00 §4.7 SG-6].

**What a declaration states**

- **BR-4 Covered sites.** One or more sites of the declarer's centre inside the declarer's scope, each in `site.active` [02 §9.2], publicly listed under ONB-03 BR-5 (b) and offering at least one named donation type on the activation date (SHD-03 BR-6; ONB-05). A site that is not a public venue cannot be covered, because donors could not be sent there. Coverage is checked at every save and again at the activation commit, which is refused with "No covered site is open" when no site passes.
- **BR-5 Groups and donation types.**
  - (a) Groups: one or more of the eight ABO and RhD groups (SHD-03 §7.5, `o_neg` to `ab_pos`) or `any` ("All groups"), shown in SHD-03 BR-22 order.
  - (b) Donation types: one or more SHD-03 §7.2 types carrying the donor-bookable or walk-in-intent flag (WB, PL, PLT, RC1, RC2), each offered at one or more covered sites. GRN, MCA and AUT are never offered: they are prepared for one patient or recorded by staff only.
  - (c) A declaration names the groups whose own stock is short and never suggests that another group can stand in [01 §10.6 M-08]; it carries no "rare" label (CNF-50).
- **BR-6 Level, duration and donor action.**
  - (a) Level: one non-retired level of the CNT-03 scale whose scopes include the declaration's scope (CNT-03 BR-1, BR-3); until CNT-03 ships, OUT-03 reads the seed of CNT-03 section 7 from configuration.
  - (b) Duration: whole days from 1 to `shortage.max_duration_days` for the scope, defaulting to the level's default duration capped at that value. "Valid until" is the activation time plus the duration, so a late approval never shortens a declaration.
  - (c) Donor action: always `book` at centre and regional scope ("book, plan a visit or walk in at a covered site before DD.MM.YYYY", as each site allows). The `wait_to_be_contacted` action (CNT-03 BR-10) and time-window arrivals (CNT-05) are national and emergency instruments (Q-3).
- **BR-7 Target and reason.**
  - (a) "Donors wanted": a whole number from 1 to 9 999, required. For viewers with M34 rights, S2 suggests a value: for each covered site and named group with fresh STK-01 figures for P-RBC (or P-WB where P-RBC is not tracked), the units needed to bring available stock up to the "sufficient from" band (STK-02 BR-6) at the current average daily issue, summed; groups without fresh figures add nothing and are listed. The suggestion and the target are never published.
  - (b) "Why now": an internal note of 10 to 300 characters, required, staff-only, with the hint "Do not name patients or donors".
- **BR-8 Public wording.** The banner, P1, cards, channel post and print notice are `public` content [00 §5.1] composed from the level's approved wording with the variables centre, covered sites, level ("Level N of M · NAME"), groups, donation types, valid until and number. "If your group is named" ("book, plan a visit or walk in before DD.MM.YYYY") and "If your group is not named" ("please keep to your usual plans") always appear [02 §14.2.2 inv. 7]. An optional public addition of up to 300 characters per language (uz-Latn and ru typed; uz-Cyrl derived by LOC-02 and confirmed) passes the SAF-05 checks: no phone numbers, handles, links other than Bedonor's, or money and reimbursement wording [00 §2.17]. No public text carries counts, the target, days of supply, patients, hospitals, diagnoses or emotive wording ([00 §5.6 WR-10]; STK-02 BR-4).
- **BR-9 One declaration per need.** For any combination of covered site, donation type and group, at most one centre declaration is in `pending_approval` or `active`; `any` overlaps every group. An overlapping submission or widening is refused, naming the other declaration, which is changed instead (BR-28). Drafts may overlap. Centre, regional and national declarations may overlap and stay separate objects ([02 §14.2.2 inv. 4]; CNT-03 BR-6).
- **BR-10 Context and warnings.**
  - (a) S2 and S3 show the context of section 5.5. Context never blocks, never proposes a declaration by itself and never declares [02 §14.2.2 inv. 1].
  - (b) These warnings need an acknowledgement, which the approver sees: a named group whose effective level at a covered site is `sufficient` or `unknown`; a covered site closed on more than half the days of the window (ONB-02, ONB-03, CFG-03); a `slots` site with no free place for a named type in the window; a shortage appeal forecast of zero "Will receive"; an SMS forecast beyond the line's remaining segments; a regional or national declaration already covering a named group at a covered site.

**Extra capacity**

- **BR-11 Capacity proposals.** For each covered site the declarer may add proposals of the SCH-01 exception kinds changed hours, evening session and capacity change (SCH-01 BR-20 (b) to (d), BR-21, BR-22), for named types, dated from the expected activation date to the valid-until date and within `capacity.exception_max_range_days`. Places may be marked "Walk-in only" (a walk-in band); at sites whose walk-in policy is `walk_in_only` or `intent_and_walk_in` every added place is a walk-in band, because slots there are for planning only (ONB-05 BR-9; SCH-01 BR-23). Proposals are checked against SCH-01's rules at every save and again at activation; a proposal that has become invalid (an overlapping exception, a closure, a past date) is dropped and listed to the declarer.
- **BR-12 Staff confirm capacity.** At activation every valid proposal becomes an SCH-01 exception labelled Proposed and linked to the declaration, and SCH-01 tasks the `centre_admin`s covering the site (SCH-01 BR-29 (a)), who publish it after SCH-01's impact check (SCH-01 BR-25), edit it or discard it. Nothing proposed is bookable or shown to donors until published: P1, the shortage appeal chooser and the print notice show published capacity only. A declarer who is such a `centre_admin` gets "Review and publish capacity", which opens SCH-01 S4.
- **BR-13 Capacity at the end.** When the declaration ends, `system` discards its Proposed exceptions and SCH-01 tasks a review of published ones with unused places, which a `centre_admin` keeps or withdraws (SCH-01 BR-29 (a)). A narrowing that removes a site or a type does the same for that part. Lowering the level never touches capacity.

**Approval**

- **BR-14 When a second person is needed.** A centre declaration, and each raise, widening, renewal and re-opening of one, needs an outreach approver when, at submission and again at the declare commit, any of these holds:
  - (a) the centre's `outreach.approval_mode` is "Every broadcast" (OUT-01 BR-20);
  - (b) "Shortage appeal" is listed in `outreach.approval_kinds` (proposed reading, Q-15);
  - (c) its shortage appeal, as configured, would need approval under OUT-01 BR-19 and BR-20 on the live forecast, including `broadcast.two_person_recipient_threshold_count` in every mode;
  - (d) it is a renewal after `shortage.renewal_review_after_count` consecutive renewals.

  A declaration without a shortage appeal is judged on (a), (b) and (d). When the need appears only at the declare commit, "Declare" is refused with the reason and "Submit for approval" is offered. A rule change after submission never affects a submitted version (OUT-01 BR-20 (c)).
- **BR-15 Approver, decisions and time.**
  - (a) The approver confirms, with step-up, the exact version shown, including public texts, capacity proposals and shortage appeal settings, after a checklist: the stock context supports the named groups and types; sites, level and duration fit the reason; previews read correctly in every language and script; the acknowledged warnings are acceptable.
  - (b) "Approve" performs `pending_approval → active`; "Return with comments" (10 to 500 characters) performs `→ draft`; "Refuse" with a `shortage_closure` refusal code performs `→ cancelled`. The declarer is told of each outcome.
  - (c) A submission undecided after `shortage.approval_sla_hours` (centre value, counted in the centre's working hours [02 R-5]) becomes `cancelled` with `approval_sla_passed`; approvers are reminded at half that time.
  - (d) With no eligible approver the submission waits as "No second approver available" and every `centre_admin` gets a Task, as in OUT-01 BR-21; the time keeps running.
  - (e) The declarer may withdraw a submission (`pending_approval → cancelled`, `withdrawn_by_declarer`; proposed, Q-2); edits need a return to `draft`.
  - (f) Every eligible approver gets the Task; the first committed decision wins and the others see "Already decided by NAME at HH:MM" [02 R-4].
- **BR-16 One review covers the first shortage appeal.** The shortage appeal settings are part of the version declared or submitted. Before "Declare" or "Submit for approval" the declarer makes a test send of the current shortage appeal content under OUT-01 BR-18. The approval of the version by an approver who is not its author counts as the approval of the shortage appeal created at activation, which passes `broadcast: draft → pending_approval → scheduled` in the activation commit ([02 §14.3.2 inv. 2]; OUT-01 BR-19); a declaration declared without approval creates it `draft → scheduled`. The audience bound of OUT-01 BR-9 is frozen in that commit.

**Activation and public effects**

- **BR-17 Activation commit.** At `→ active`, one commit assigns the number `SD-YYYY-NNNNN` (sequential per calendar year across centre and regional declarations, never reused), sets "valid until" (BR-6), creates the shortage appeal (BR-16) and the Proposed exceptions (BR-12), closes open STK-02 critical Tasks for covered sites and named groups with the outcome `shortage_declared` (proposed to STK-02, Q-5) and records the notices of section 9. If any part fails, nothing changes and the declarer sees "Not saved, try again" [00 §5.3 DP-1].
- **BR-18 Public surfaces.** Within `announcement.display_lag_max_minutes` of activation and of every applied change:
  - (a) a banner at level (4) of the CNT-02 slot on the PUB-03 page of the centre and the APT-01 venue pages of covered sites, linking to P1 (CNT-02 BR-10, BR-19; PUB-03 BR-16; APT-01 BR-15);
  - (b) the public shortage page P1;
  - (c) a card on DPR-02 and RSP-02 for signed-in donors whose outreach area (the location conditions of OUT-01 BR-6) includes a covered site; whether the card says that the donor's own group is named is DPR-02's decision under its health-data rules;
  - (d) a post in the regional channel of the centre's region (NTF-06), edited at every change and at the end [02 §14.2.1];
  - (e) a line in an "Active shortages" list on the centre's page and its region's page (PUB-03, Q-8), so that a forwarded post can be checked;
  - (f) the staff banner on Blood Center Portal pages for every staff member of the centre.

  No bot card is used, because the shortage appeal itself reaches donors in the bot.
- **BR-19 Floor and other readers.** While a declaration is active, STK-02 applies its floor of `needed` to the named groups at covered sites (STK-02 BR-17; [02 §17 OI-23]); OUT-03 never sets a need level. GMA-06 badge windows and bonus rules attached to declarations open and close with `shortage.active`, and GAM-09 shows them on P1; OUT-03 never evaluates them. Readers receive, per declaration, scope, type, number, level, groups, donation types, covered sites, region, valid until, state, flags and outcome: STK-02, SCH-01, SCH-02, CNT-02, CNT-03, CNT-05, PUB-03, APT-01, DPR-02, RSP-02, NTF-06, GMA-06, GAM-09, CTR-03, CTR-04 and ANA-01.

**Shortage appeals**

In this PRD a recipient is always the donor a message is addressed to, never a patient.

- **BR-20 Shortage appeal policy.** The level's shortage appeal policy (CNT-03 section 7) decides: `automatic`, a shortage appeal is part of the declaration and cannot be removed, although its audience may be narrowed and SMS turned off; `optional`, off by default and included when the declarer ticks it; `none`, no shortage appeal.
- **BR-21 Composition.** The shortage appeal is an OUT-01 broadcast of the kind "Shortage appeal" (OUT-01 BR-4): purpose `shortage_appeal`, budget class shortage appeals, linked to the declaration. Its ask is "Come and donate" with the named types, the covered sites (narrowable) and a come-by date that is the valid-until date or an earlier date the declarer sets. Its template is the level's NTF-03 shortage-appeal key of class `personal`, with optional free text under OUT-01 BR-13; channels, SMS, timing and staging follow OUT-01 BR-14 to BR-17. The deep link opens, behind sign-in, a chooser of the covered sites with each site's action (booking, APT-02, at `slots`; a walk-in intent, APT-07, at `intent_and_walk_in`; the venue page with hours and walk-in bands, APT-01, at `walk_in_only`) and a link to P1 (OUT-01 BR-15).
- **BR-22 Audience.** NTF-05 builds it from fixed criteria that the declarer may narrow but never widen:
  - (a) the named groups, at the confirmation levels the declarer includes: express-typed and lab-confirmed by default; self-declared only when ticked, which adds the line "If you are not sure of your group, the centre will check it" to their messages [01 §8.4; 01 §10.6 M-03] (Q-7);
  - (b) a soft next-eligible date (RUL-02) for at least one named type on or before the come-by date [02 §14.2.2 inv. 5];
  - (c) a location inside the centre's outreach scope (OUT-01 BR-6), narrowable to SHD-01 districts;
  - (d) the NTF-02 purpose "shortage appeals" switched on; the call-ups opt-in is not required (OUT-01 BR-4), so no per-person follow-up list exists (OUT-01 BR-30 (c));
  - (e) OUT-01 BR-7 (c) for criteria that read health data, and OUT-01 BR-8's automatic conditions at build time and before every stage.
- **BR-23 Once per declaration and per overlap.** A donor receives at most one shortage appeal per declaration across all its waves, and none while they have already been sent one under another declaration of any scope in `shortage.active` that names one of the same groups. Such donors count as "Already asked". The own-group exemption of BR-24 never overrides this rule ([02 §14.2.2 inv. 4]; CNT-03 BR-22).
- **BR-24 Caps, exemptions and SMS.** Each recipient passes the SHD-08 shortage-appeals cap and the all-classes ceiling (`contact_budget.shortage_appeals.*`, `contact_budget.all_classes.*`, CFG-05 BR-22) and quiet hours (CFG-05 BR-23). Donors whose NTF-02 preference "Ask me anyway for my group" is on, and whose group as used for selection is named, are exempt from the caps, never from quiet hours, preferences, STOP, BR-23 or OUT-01 BR-8 [00 §2.11 Contact budget]. No emergency override exists for centre or regional shortage appeals [02 §14.2.2 inv. 3]: capped donors count as "Capped", and S4 offers "Open call list" (OUT-02) for phone outreach inside the call-ups opt-in scope. SMS fallback uses the centre's line under `sms.budgeted_fallback.<budget class>` and stops at the line's cap while Telegram and the inbox continue (OUT-01 BR-14).
- **BR-25 Further waves.** While a declaration is active, a declarer may "Prepare another wave": the OUT-01 composer opens with kind, link and ask fixed, and its audience is limited to donors not yet asked under BR-23 (newly eligible donors, or groups and sites added by a widening). A wave needs approval under OUT-01 BR-19 and BR-20 alone, within `broadcast.approval_timeout_hours` (shortage-appeal value), and its come-by date may not pass "valid until".
- **BR-26 Stopping and narrowing.** When a declaration leaves `shortage.active`, its shortage appeals not yet sending become `broadcast.cancelled` with `shortage_ended`, and sending ones stop after the current stage [02 §14.2.1]. A narrowing re-evaluates the remaining stages, which then skip donors no longer covered (OUT-01 BR-9). A covered site leaving `site.active` follows OUT-01 BR-26.
- **BR-27 Responses and progress.**
  - (a) Responses are bookings and walk-in intents made through a shortage appeal's link, attributed under OUT-01 BR-30 within `broadcast.response_window_days`; arrivals and donations among responders follow them; the contact log follows OUT-01 BR-31; GMA-01 counts responders who reached check-in for `answered_call`.
  - (b) Progress: "Donations" are donation records [02 §7.2] created since activation at covered sites for named types from donors whose group on record, at any confirmation level, is named (any group for `any`); "Planned" are bookings in `appointment.booked`, `appointment.reminded` or `appointment.confirmed` and intents in `walk_in_intent.declared` or `walk_in_intent.expected_today` at covered sites for named types, made since activation and dated no later than "valid until", by such donors; "Expected" is Donations plus Planned, compared with the target. These are the centre's own operational counts: exact for its M35 roles, suppressed elsewhere (BR-37).

**Changes while active**

- **BR-28 Raise, widen, renew, re-open.** Raising the level, adding groups, types or sites, renewing (a new duration counted from the commit, within `shortage.max_duration_days`) and re-opening a declaration that was closed by mistake or expired, within `shortage.reopen_window_hours`, follow BR-14 to BR-16 on the changed version. Until the change applies, the declaration keeps its settings and state with "Change pending". An applied change is `shortage: active → active` (a re-opening `closed → active` or `expired → active`) and repeats BR-18. A widening offers a further wave for newly covered donors (BR-25); a re-opening sends nothing by itself. From the renewal that BR-14 (d) catches onwards, the declaration is marked "Long-running" in S1, CTR-03 and CTR-04.
- **BR-29 Lower, narrow, close.** A declarer covering the sites concerned lowers the level, removes groups, types or sites, or closes (`active → closed` with a `shortage_closure` closure code) at once, without approval or step-up; the other declarers and the approvers are told. A declaration keeps at least one site, group and type; removing the last one is a closure.
- **BR-30 Stock recovered.** When the derived level (STK-02) of every named group at every covered site is `sufficient` from fresh stock, the declarers get "Stock now sufficient" with "Close: stock recovered", at most once per declaration and calendar day. Nothing closes automatically [02 §14.2.2 inv. 1].
- **BR-31 No covered site open.** When no covered site is in `site.active`, the declaration's banners and cards disappear, sending shortage appeals pause under OUT-01 BR-26 and the declarers get the Task "Close the declaration or wait for a site to reopen"; otherwise it expires on time.

**Escalation**

- **BR-32 Escalation requests.** While a declaration is active, a declarer may "Request escalation" to the `regional_coordinator`s of the centre's region (V1, CTR-04) or, when none holds a usable assignment or as a further step, to the platform's escalation inbox (CNT-03 A1). A request carries the number, scope, level, groups, types, covered sites and region, valid until, target, progress (BR-27, aggregates) and a reason of 10 to 300 characters; at most one request per destination is open per declaration, and open requests lapse when the declaration ends. The recipient starts a regional draft (BR-38) or a national draft (CNT-03 A1) from it, or declines with a reason; the declarer is told either way. Starting a draft links the declarations and sets `escalated` on the source, cleared if that draft is cancelled (CNT-03 BR-19); the source keeps its own lifecycle.
- **BR-33 Escalation prompt.** When a declaration has stayed at the highest level of the scale allowed for its scope for `shortage.escalation_prompt_hours` and Expected is below the target, `system` sends a Task to the `regional_coordinator`s of the region (V1) or, when there is none or the declaration is regional, places an "Escalation suggested" item in the CNT-03 escalation inbox; once per declaration and level episode. Nothing escalates by itself.

**End**

- **BR-34 Expiry.** `shortage.expiry_reminder_hours` before "valid until", the declarer, or every declarer of the centre when the declarer no longer holds a usable assignment, gets a reminder with "Renew" and "Close". At "valid until" without renewal the declaration becomes `shortage.expired` and the declarer is told.
- **BR-35 End effects.** On `→ closed` or `→ expired`, within `announcement.display_lag_max_minutes`: banners, cards and the staff banner disappear; P1 shows "Ended on DD.MM.YYYY" with its history until the outcome report is final, then only the number and "This shortage has ended"; the channel post is edited to the ended state; the floor ends (STK-02 BR-17); BR-13 and BR-26 apply; GMA-06 windows close; open escalation requests lapse; staff are told to remove printed notices; and outcome tracking starts. Donors with an attributed response get one thank-you [personal, B] saying that a booking or intent still ahead stays; the thank-you is skipped, not delayed, when the cap would block it. Cascade closures (BR-39 (a)) send no thank-you.
- **BR-36 Correction after an error.** On a closure with `declared_in_error`, the declarer may tick "Send a correction": one message [personal, T] to every donor who was delivered a shortage appeal under the declaration, saying "Please disregard our message of DD.MM.YYYY", and, to responders with a plan still ahead, that the plan stays and may be changed or cancelled. It is held during quiet hours and sent once per donor and declaration.
- **BR-37 Outcome report.** It builds from the end and becomes final `shortage.outcome_window_days` later: number, scope, level history, sites, groups, types, duration, declarer and approver roles; target and Expected at each level change and at the end; shortage appeal buckets (planned, delivered, failed, capped, exempt, already asked, not reachable), SMS segments and cost; responses, arrivals and donations among responders; donations of named types and groups at covered sites per day against the daily rate of the `shortage.outcome_baseline_days` before activation, and first-time donors (`donor_status.first_time`) among them; capacity proposals published or discarded and extra places used (SCH-01); need levels of the named groups at activation and at the end (STK-02); escalation history. It is "Provisional" while close-outs of covered sites for the period are missing (RPT-05). The centre's M35 roles see exact counts of the centre's own records; shortage appeal buckets follow OUT-01 BR-10; regional and platform views and exports show counts between 1 and K − 1 as "fewer than K", K being `disclosure.min_cell_size_count` (GMA-03; CNT-03 BR-32).

**Regional scope**

- **BR-38 Regional declarations (V1, with CTR-04).** A `regional_coordinator` declares a shortage of scope `regional` for their region in the CTR-04 regional views, under BR-1 to BR-37 with these differences:
  - (a) covered sites are sites that pass BR-4 at centres seated in the region (CTR-01 BR-11) whose facility type holds the capability "send appeals and broadcasts", at all centres or at chosen ones;
  - (b) the level must allow `regional`; the duration follows the regional value of `shortage.max_duration_days`; BR-9 applies per region;
  - (c) a `platform_admin` with the broadcast co-approver designation [00 §4.4], not the declarer, always approves; the time is the regional value of `shortage.approval_sla_hours`, counted on CFG-03 working days from 09:00 to 17:00 (proposed, Q-4);
  - (d) there are no site proposals: each covered centre's `centre_admin`s get a capacity Task due `shortage.centre_task_due_hours` later, answered by linking SCH-01 exceptions tied to the declaration or with "No extra capacity possible" and a reason of up to 300 characters (as CNT-03 BR-16);
  - (e) the shortage appeal is an NTF-05 regional broadcast on the platform SMS line, whose location criterion is a home, second or valid temporary location or a preferred centre in the region (RSP-06), as in CNT-03 BR-21;
  - (f) the staff of covered centres get notices at activation, at every change and at the end; escalation goes to the CNT-03 escalation inbox;
  - (g) the declarer or any `regional_coordinator` of the region lowers, narrows or closes it.

**Safeguards and records**

- **BR-39 Cascades and protective closure.**
  - (a) `centre: active → suspended` and `centre: → closed` close the centre's active declarations with the reason group `centre_unavailable` ([02 §15.4]; [02 §15.1 CS-7]) and the effects of BR-35 except the thank-you; SCH-04 handles the plans. Pending submissions lapse at their time limit and drafts stay inert.
  - (b) A `platform_admin` may close a centre or regional declaration on the centre's or region's behalf under CTR-03 (V1), with a closure code and a reason of 20 to 500 characters [00 §4.7 SG-9], for example a misleading banner or a compromised account, and may switch the centre's CFG-06 flag off; the centre's `centre_admin`s and the declarer are told.
- **BR-40 Concurrency and time.** Every write carries the version it was based on; a stale save shows "Changed by NAME at HH:MM" and keeps the edits; a repeated tap gets "Already done at HH:MM"; of two decisions the first committed wins [02 R-4]. All times are Asia/Tashkent, labelled "Tashkent time" ([01 §1.4 R-DATE-01]; [02 R-5]).
- **BR-41 Audit and retention.** PRV-03 records every save, handover, submission, decision, activation, change, closure, expiry, re-opening, escalation request and outcome, Task answer, correction, gate block and protective action, with actor, role, scope, channel (portal, staff bot, system), reason and time ([02 R-2]; [00 §4.7 SG-13]); a shortage appeal's audit entry holds its audience definition and counts, never people (OUT-01 BR-33). Declarations, their history and outcome reports are organisation records kept for `stock.history_retention_months` (STK-01), aligned with Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17, then reduced to the outcome summary; after a staff account is deleted (ACC-06), entries show the role only. Recipient-level shortage appeal records follow OUT-01 BR-34.

**Configurable parameters.** `shortage.*` timers live in [02 §16.12] and change only on the decision of that document's owner with the OI-17 owners [02 §17 OI-17]; the new name is proposed there (Q-1). Values owned elsewhere are read, not owned.

| Parameter | Default | Who can change | Status |
|---|---|---|---|
| `shortage.approval_sla_hours` | Centre and regional scope: 2 working hours | Owner of 02-lifecycles with the OI-17 owners | [02 §16.12] |
| `shortage.max_duration_days` | Centre 7; regional 14 | Same | [02 §16.12] |
| `shortage.expiry_reminder_hours` | 24 before "valid until" | Same | [02 §16.12] |
| `shortage.escalation_prompt_hours` | 48 at the highest level | Same | [02 §16.12] |
| `shortage.reopen_window_hours` | 72 | Same | [02 §16.12] |
| `shortage.outcome_window_days` | 14 after the end | Same | [02 §16.12] |
| `shortage.centre_task_due_hours` | 24 | Same | Proposed by CNT-03 |
| `shortage.outcome_baseline_days` | 28 | Same | Proposed by CNT-03 |
| `shortage.renewal_review_after_count` | 2 consecutive renewals (range 1 to 10) | Same | New, proposed (Q-1) |
| `broadcast.approval_timeout_hours`; `.first_stage_percent`; `.stage_interval_minutes`; `.latest_send_hours`; `.response_window_days`; `.archive_after_days` | 2 for shortage appeals; 10; 30; 24; 14; 180 | NTF-05 | [02 §16.12] |
| `outreach.approval_mode`, `.approval_recipient_threshold_count`, `.approval_sms_share_percent`, `.approval_kinds`; `broadcast.two_person_recipient_threshold_count` | As OUT-01 section 6 | `centre_admin` (S5 of OUT-01); `platform_admin` | OUT-01 |
| `contact_budget.shortage_appeals.*`, `contact_budget.all_classes.*`, `quiet_hours.*`, `sms.budgeted_fallback.<budget class>`, `sms_budget.*` | As CFG-05 section 6 | `platform_admin` in CFG-05 | CFG-05 |
| `capacity.exception_max_range_days` | As SCH-01 section 6 | `platform_admin` | SCH-01 |
| `announcement.display_lag_max_minutes` | As CNT-02 | `platform_admin` in CNT-02 | CNT-02 |
| `disclosure.min_cell_size_count` | As GMA-03 | `platform_admin` in GMA-03 | GMA-03 |
| `stock.history_retention_months` | As STK-01 | As STK-01 | STK-01 |
| CFG-06 feature flag for shortage declarations | Off until the region is launched for V1 | `platform_admin` per region and per centre | CFG-06 |
| Shortage level scale | CNT-03 section 7 seed | `platform_admin` with a second approver (CNT-03 BR-3) | CNT-03 |

## 7. Data

No field of a declaration holds donor, patient or health data about a person. Personal data are staff references and the recipient-level shortage appeal records that OUT-01 keeps (section 10).

**Shortage declaration** (centre and regional scope; national fields are CNT-03's)

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Number | Text | System | `SD-YYYY-NNNNN` at activation, sequential per calendar year, never reused (BR-17) | Public |
| Scope; type | Enumeration; optional enumeration | Scope yes; type never set here | Scope `centre` or `regional`; the type `mass_casualty` is set only by CNT-05 | Public |
| Centre or region | CTR-01 reference; ISO 3166-2 code [03 §3] | Yes | The declarer's centre; the regional coordinator's region (BR-38) | Public |
| Covered sites | List of ONB-03 references | Yes, one or more | BR-4; regional: BR-38 (a) | Public |
| Groups | Set of SHD-03 §7.5 codes, or `any` | Yes | BR-5 (a) | Public |
| Donation types | Set of SHD-03 §7.2 codes | Yes | WB, PL, PLT, RC1, RC2 offered at a covered site (BR-5 (b)) | Public |
| Level; scale version | CNT-03 level reference | Yes | Non-retired, allowed for the scope (BR-6) | Public |
| Duration; activation time; valid until | Whole days; date-time; date-time (Asia/Tashkent) | Yes; system; system | 1 to `shortage.max_duration_days`; valid until = activation + duration | Public |
| Donor action | Enumeration | System | `book` (BR-6 (c)) | Public |
| Donors wanted | Integer | Yes | 1 to 9 999 (BR-7 (a)) | Staff and escalation recipients; never public |
| Why now | Text | Yes | 10 to 300 characters; no patient or donor names | Staff only |
| Public addition | Text per locale | No | Up to 300 characters; uz-Latn and ru typed, uz-Cyrl derived and confirmed; SAF-05 checks (BR-8) | Public |
| Acknowledged warnings | List of warning keys with acknowledging user | When warnings exist | BR-10 (b) | Declarers and approvers |
| Shortage appeal settings | Included (yes or no); confirmation levels; districts; covered sites used; come-by date; SMS fallback on or off; send time; template key and version; free text; latest test send | When a shortage appeal is included | BR-20 to BR-22; OUT-01 BR-13 to BR-18 | Staff; the broadcast keeps its own record (OUT-01 section 7) |
| Linked broadcasts | `broadcast` references with wave number | System | BR-16, BR-25 | Staff |
| Approval need | List of reasons | System | BR-14 | Staff |
| Decisions | Approver; time; outcome; comment of 10 to 500 characters; `shortage_closure` code | When decided | BR-15 | Staff; approver's name inside the centre, role elsewhere |
| State; flag `escalated`; change pending | `shortage.*` [02 §14.2]; yes or no; changed version reference | System | BR-28, BR-32 | Staff; public pages show the state only |
| Closure | `shortage_closure` code; note of 10 to 500 characters for `other` (CFG-07 BR-8); reason of 20 to 500 characters when acting on behalf (BR-39 (b)); correction sent (yes or no) | On closure | BR-29, BR-36, BR-39 | Staff |
| Renewal count | Integer | System | Consecutive renewals (BR-14 (d)) | Staff |
| Progress | Donations, Planned, Expected, with computation time | System | BR-27 (b) | Aggregates; exact for the centre's M35 roles |
| Higher declarations | References | System | BR-32 | Staff |
| Handover | Prepared by (`centre_inventory`), time, Task reference | When handed over | BR-3 (b) | Staff |

**Capacity proposal** (one row per proposal)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Site | ONB-03 reference | Yes | A covered site | — |
| Kind | Enumeration | Yes | `changed_hours`, `evening_session`, `capacity_change` (SCH-01 BR-20) | — |
| Dates; weekdays | Date range; optional weekday set | Yes | Inside the declaration window; within `capacity.exception_max_range_days` | — |
| Intervals; types; places; walk-in only | As SCH-01 BR-20 and BR-21 | Per kind | Named types only; walk-in only forced at `walk_in_only` and `intent_and_walk_in` sites (BR-11) | — |
| SCH-01 exception | Reference and its label | System | Created at activation (BR-12) | Staff |

**Escalation request**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Source declaration; destination | Reference; `regional` or `national` | Yes | One open request per destination and declaration (BR-32) | — |
| Snapshot | Level, groups, types, sites, region, valid until, target, progress | System | Aggregates only | Recipients |
| Reason | Text | Yes | 10 to 300 characters; no patient or donor names | Recipients |
| State | Enumeration | System | `open`, `draft_started`, `declined` (with a reason of up to 300 characters), `lapsed` | — |
| Requested by; decided by; times | Staff references; date-times | System | — | Staff personal data |

**Reason codes.** OUT-03 adds the CFG-07 family `shortage_closure` [staff] on the key CFG-07 reserved for it, for `shortage: active → closed`, `draft → cancelled` and `pending_approval → cancelled` and for refusals, with groups and categories under CFG-07 BR-3 (answers CNT-03 OQ-7; Q-6):

| Use | Codes (category) |
|---|---|
| Closure | `stock_recovered` (ops), `superseded_by_broader_declaration` (dup), `declared_in_error` (err), `capacity_exhausted` (ops), `instruction_withdrawn` (inf, national), `stood_down_after_emergency` (ops, CNT-05), `other` (oth, note required) |
| Cancellation | `discarded_by_declarer` (per), `withdrawn_by_declarer` (per, proposed), `approval_sla_passed` (sys) |
| Refusal | `stock_does_not_support` (scp), `capacity_not_available` (scp), `wording_needs_changes` (inf), `instruction_unclear` (inf, national), `scope_not_matching_instruction` (scp, national), `other` (oth, note required) |

Cascade closures carry the reason group `centre_unavailable` [02 §15.1 CS-7]; shortage appeals ended by a declaration carry `shortage_ended` in `broadcast_stop` (CFG-07).

**Reference data.** The CNT-03 level scale (seed: `level_1` Low supply, `level_2` Shortage, `level_3` Severe shortage, CNT-03 section 7); SHD-03 groups and donation types; NTF-03 shortage-appeal, thank-you and correction keys per level with seeded uz-Latn, uz-Cyrl and ru texts and GSM-7 Latin SMS variants (CFG-05); CFG-07 codes; CTR-01 regions and seats; CTR-05 capabilities; ONB-02, ONB-03 and ONB-05 site data; SCH-01 capacity; the CFG-03 calendar; SHD-01 districts.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two declarers submit overlapping needs at the same moment | The first commit wins; the second is refused, naming the other declaration (BR-9, BR-40) |
| E-2 | The declarer, who holds the outreach approver designation, opens their own submission | "Approve" is absent; "Someone else must do this" (BR-15; ACC-07 BR-19 (e)) |
| E-3 | An approver acts after the time limit | "This is no longer possible" with the state `cancelled` [02 R-4] (BR-15) |
| E-4 | The only `centre_admin` is the declarer and approval is needed | "No second approver available"; the Task says a second administrator must be invited; the submission lapses at the time limit; the centre may declare without a shortage appeal only where its rule allows, or request a regional declaration (BR-15 (d), BR-32) |
| E-5 | Declared at 23:10 | Banners and P1 at once; the shortage appeal waits for the end of quiet hours (BR-24) |
| E-6 | Submitted on Friday at 16:30 at a centre closed at weekends | The time limit counts working hours and resumes on Monday (BR-15 (c)) |
| E-7 | A named group shows `sufficient` or `unknown` at a covered site | Warning acknowledged and shown to the approver; the floor still lifts the public level to `needed` (BR-10, BR-19) |
| E-8 | Covered sites closed most of the window (Navro'z, New Year) [03 §10] | Warning; the shortage appeal's come-by window is refused when every covered site is closed (OUT-01 BR-5) (BR-10) |
| E-9 | A `walk_in_only` site | Proposals become walk-in bands or longer hours; the shortage appeal links to the venue page (BR-11, BR-21) |
| E-10 | A `slots` site with no free place | Warning; capacity proposals are suggested; donors may still walk in [02 §6] (BR-10, BR-11) |
| E-11 | A proposal becomes invalid before activation (a closure is added) | Dropped at activation and listed to the declarer (BR-11) |
| E-12 | No `centre_admin` publishes the proposals | The declaration runs on usual hours; the SCH-01 Task stays open; G2 measures it (BR-12) |
| E-13 | The declaration ends with proposals unpublished, or published with unused places | Unpublished ones are discarded; published ones get the SCH-01 review Task (BR-13) |
| E-14 | A donor already asked under an overlapping regional or national declaration | Skipped as "Already asked", own-group opt-in or not (BR-23) |
| E-15 | A capped donor with "Ask me anyway for my group" | Exempt from the cap; quiet hours and once-per-declaration still apply (BR-24) |
| E-16 | A capped donor without the opt-in | Counted "Capped"; no override; "Open call list" offered (BR-24) |
| E-17 | Donors eligible only after the come-by date, deferred, self-deferred, unavailable or already holding a plan | Removed silently, never named or explained (BR-22; OUT-01 BR-8) |
| E-18 | A donor with a lab-confirmed group but no health-data consent | Not selected by the confirmed group; reachable only through a self-declared group when the declarer ticks that level (BR-22 (a), (e); OUT-01 BR-7 (c)) |
| E-19 | A self-declared group turns out wrong at the desk | The donor is typed and screened as anyone else; the message carried the "not sure of your group" line (BR-22 (a)) |
| E-20 | Suspended, banned, deleted, merged or deceased account; dormant or foreign-marked number | Excluded at every stage (OUT-01 BR-8 (c), (d); [00 §5.1 MS-5, MS-6]) |
| E-21 | The centre's SMS line runs out during a wave | SMS stops; Telegram and the inbox continue; SMS-only donors count "Not reachable" (BR-24) |
| E-22 | Telegram or SMS gateway outage | The shortage appeal pauses and resumes under OPS-02 BR-4; banners are unaffected (BR-26) |
| E-23 | Opt-outs and reports pass the negative-reaction threshold | The shortage appeal pauses under OUT-01 BR-24 and only an approver resumes it |
| E-24 | The declaration ends while a shortage appeal is sending | The current stage completes and no further stage starts (BR-26) |
| E-25 | A donor books after the declaration ended | An ordinary booking, attributed if inside `broadcast.response_window_days` (BR-27) |
| E-26 | The wrong group was declared | Close with `declared_in_error`, optionally send the correction, declare again (BR-36) |
| E-27 | Stock recovers while active | "Stock now sufficient" once a day; a person closes (BR-30) |
| E-28 | The only covered site becomes temporarily closed | Banners and cards disappear, shortage appeals pause, Task to declarers; expiry continues (BR-31) |
| E-29 | The centre is suspended or closed | Active declarations close with `centre_unavailable`; no thank-you; SCH-04 handles plans (BR-39 (a)) |
| E-30 | Capability withdrawn or CFG-06 flag off while active | Surfaces hidden and stages held; expiry continues; resumes when restored (BR-2) |
| E-31 | A compromised staff account declares a false shortage | The approval rule and step-up limit the damage; audit shows the actor; a `platform_admin` closes it on the centre's behalf and may switch the flag off (BR-14, BR-39 (b)) |
| E-32 | A fake "the station needs O−, send money" post circulates in Telegram groups | P1 numbers and the "Active shortages" list let people check; pages carry the SAF-01 warning; reports go to SAF-02 and look-alike channels to TRS-03 (BR-18) |
| E-33 | An old shortage appeal or channel post is forwarded after the end | P1 shows the ended state; the channel post was edited (BR-35) |
| E-34 | A declaration renewed week after week | From the renewal BR-14 (d) catches, an approver is needed and it is marked "Long-running" (BR-14, BR-28) |
| E-35 | Re-opening after `shortage.reopen_window_hours`, or after a cascade closure while the centre is suspended | Refused; a new declaration is needed once the gates allow (BR-2, BR-28) |
| E-36 | A national alert activates over an active centre declaration | Both stay; the national banner ranks first (CNT-02 BR-10); each donor is asked once (BR-9, BR-23) |
| E-37 | A CNT-05 emergency in the centre's region | Both stay; the emergency banner ranks first; the centre's stages skip donors covered by the emergency's call-ups (proposed to CNT-05, Q-11) |
| E-38 | The escalation prompt fires where no regional coordinator is assigned | An "Escalation suggested" item in the CNT-03 inbox (BR-33) |
| E-39 | An escalation request is declined | The declarer is told the reason and may ask the other destination (BR-32) |
| E-40 | A draft handed over by inventory while every declarer is away | The Task waits with the `centre_coordinator`s and `centre_admin`s; nothing is published from a draft (BR-3 (b)) |
| E-41 | The declarer's assignment ends while the declaration is active | Other declarers manage it; reminders go to all declarers (BR-34) |
| E-42 | A required language text is missing | Submission blocked; Karakalpak and donor English use the LOC-03 whole-item fallback (BR-8) |
| E-43 | Ramadan | CFG-05's dated quiet-hours exception applies; evening-session proposals follow SCH-01 BR-22; copy never rules on fasting [03 §13] (BR-11, BR-24) |
| E-44 | Donors in Toshkent shahri and Toshkent viloyati | Separate regions; the centre's region comes from its seat, never a capital (CTR-01 BR-11; [03 §3]) (BR-22) |
| E-45 | A declaration for `any` WB, then a request to declare O− WB at the same site | Refused as an overlap; widen or raise the existing one (BR-9) |
| E-46 | Double tap on "Declare" | One activation; "Already done at HH:MM" (BR-40) |
| E-47 | A covered collection point whose stock is kept at the main building | The floor applies to it through STK-02 BR-11 and BR-17 (BR-19) |
| E-48 | A private plasma centre without a recruitment licence | No declaration screens (BR-2; `OD-04`) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Prepare, declare or submit (S2) | Shown as saved, declared or submitted only when committed, otherwise "Not saved, try again" with the edits kept [00 §5.3 DP-1]; the context panel shows its load time | Not possible from the desk computer; the declarer uses the portal in a phone browser on mobile data, or phones the regional coordinator, who may declare a regional shortage (BR-38) | None in Bedonor: the centre phones donors from its own records, as today, and nothing needs back-entry | None: a declaration starts at its commit and is never back-dated |
| Approve (S3) | Confirmed only after commit; the staff-bot notice links to S3 | The approver acts from a phone browser; past the time limit the submission lapses and is submitted again | None | None |
| Publish capacity proposals (SCH-01) | As SCH-01 | Extra hours worked without a published exception are not bookable; walk-ins are accepted anyway [02 §6] | A handwritten door notice of the extra hours, replaced by the print notice once published | Exceptions are forward-looking; nothing is back-entered (SCH-01 BR-20) |
| Banners, P1, cards, channel post | Appear within the display lag after the commit | With Bedonor unavailable, cached pages show their "last updated" time; the expiry still ends the declaration on time | The print notice, whose QR code opens the live P1 | None |
| Shortage appeal stages | Held while a gateway is down (OPS-02 BR-4) | Nothing sends while Bedonor is unavailable; a wave whose latest send time passes ends `expired`, and a further wave reaches the donors not asked (BR-25) | None: phone calls from OUT-02 lists when online | None |
| Donors arriving at the desk | Check-in as DNR-01, the QR card read from its signed payload | As DNR-01 and RPT-05 | Daily donor log (RPT-05) | Back-entered attendances count in progress and in the outcome report once entered; credits and responses follow the online record [00 §5.3 DP-8] |
| Monitor, change, close (S4) | Last loaded counts with their time, never shown as live | Close from a phone browser; with Bedonor unavailable the declaration expires on time, which is safe | None | None |
| Outcome report | Builds when data arrive | Builds after recovery | None | "Provisional" until the close-outs of covered sites are signed (BR-37) |

**Donors offline or with low literacy.** The shortage appeal carries one action in plain words; its GSM-7 Latin SMS variant names the centre, the groups and the date, with the centre's phone number from its ONB-02 contacts as a variable; people without a smartphone hear of the shortage at the desk, from the print notice or by phone (OUT-02); P1 and banners use icons and words, never colour alone, and P1 is text without images.

## 9. Notifications and integrations

Donor messages are `personal` at most, never `health`, and never state the recipient's own group, eligibility or deferral: they name the groups and types needed [00 §5.1]. SMS variants are GSM-7 Latin unless the person chose Cyrillic [00 §5.1 MS-4]. Staff messages carry no donor or patient data and are rendered in the staff member's language (LOC-01). Cascades override every message [00 §5.1 MS-6]; preferences, quiet hours and caps only tighten delivery (MS-8). NTF-03 assigns the template keys.

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Shortage appeal | Each stage of a linked `broadcast.sending` | Donors in the BR-22 audience | `personal` | B (shortage appeals) | Bot; SMS fallback; inbox (NTF-04) | Staged; quiet hours; caps with the own-group exemption; once per declaration (BR-23); centre, sites, groups and types needed, come-by date, number and deep link |
| Thank-you | `shortage: active → closed` or `→ expired` | Donors with an attributed response | `personal` | B (shortage appeals) | Bot; SMS fallback; inbox | Once; skipped when the cap would block it; says a plan still ahead stays; none after a cascade closure (BR-35) |
| Correction | Closure with `declared_in_error` and "Send a correction" | Donors delivered a shortage appeal under the declaration | `personal` | T | Bot; SMS fallback; inbox | Once; held in quiet hours; a plan-stays variant for responders (BR-36) |
| Draft handed over | "Send to declarers" | The centre's `centre_coordinator`s and `centre_admin`s | `personal` | T | Task; staff bot | Summary and link (BR-3 (b)) |
| Approval needed; reminder | `draft → pending_approval`; half of `shortage.approval_sla_hours` | Eligible approvers | `personal` | T | Task; staff bot; SMS fallback | Summary only; also for pending changes (BR-15, BR-28) |
| Decision | Approved, returned, refused, lapsed | Declarer | `personal` | T | Portal inbox; staff bot | Comment or code |
| No second approver | BR-15 (d) | Every `centre_admin` | `personal` | T | Task; staff bot | Once per submission |
| Shortage in force, changed, ended | Activation, applied change, end | All staff of the centre (regional: of covered centres) | `public` | T | Staff banner; staff bot | Level, groups, types, sites, valid until; at the end "Remove printed notices" |
| Proposed capacity; unused capacity | BR-12, BR-13 | `centre_admin`s covering the site | `personal` | T | Task; staff bot | Sent by SCH-01 (SCH-01 section 9) |
| Capacity Task (regional) | Regional activation or widening | `centre_admin`s of covered centres | `public` | T | Task; staff bot | Due `shortage.centre_task_due_hours` (BR-38 (d)) |
| Expiry reminder; expired | `shortage.expiry_reminder_hours` before; `→ expired` | Declarer, or every declarer (BR-34) | `personal` | T | Task; staff bot | "Renew" or "Close" |
| Stock now sufficient | BR-30 | Declarers | `personal` | T | Staff bot; S4 | Once per declaration and calendar day |
| No covered site open | BR-31 | Declarers | `personal` | T | Task; staff bot | Close or wait |
| Escalation request; prompt | BR-32; BR-33 | `regional_coordinator`s of the region, or the CNT-03 escalation inbox | `public` | T | Admin Portal Task; Telegram | Aggregates only; the prompt once per level episode |
| Escalation outcome | Higher draft started, cancelled or activated; request declined or lapsed | Declarer | `personal` | T | Portal inbox; staff bot | Reason when declined |
| Regional awareness (V1) | Centre activation, applied change, end | `regional_coordinator`s of the centre's region | `public` | T | Admin Portal; Telegram | Read link to S4 (BR-19) |
| Closed on the centre's behalf | BR-39 (b) | The centre's `centre_admin`s and the declarer | `personal` | T | Portal inbox; staff bot; SMS fallback | Code and reason |
| Outcome report final | `shortage.outcome_window_days` after the end | Declarer and `centre_admin`s | `personal` | T | Portal inbox | Link to S5 |

Banners, P1, cards, channel posts and the print notice are `public` feed items [02 §1.5], not messages.

**Calls:** STK-01 (stock panel), STK-02 (levels, floor, critical Tasks), STK-04 (usable days), SCH-01 (free capacity, Proposed exceptions, review Tasks), OUT-01 (shortage-appeal broadcasts, approval rule, forecast, attribution, contact log), NTF-05 (audiences, staging, bound), SHD-08 and CFG-05 (caps, exemptions, quiet hours, SMS lines), NTF-01 to NTF-04, NTF-06 (channel posts), CNT-02 (banner slot), CNT-03 (level scale, escalation inbox), CFG-06 (flags), CFG-07 (codes), CTR-01 and CTR-05 (regions, capabilities), ONB-02, ONB-03, ONB-04 and ONB-05 (sites, hours, designations, walk-in policy), SHD-01, SHD-03, RUL-02, RSP-06, PRV-01, ACC-05, ACC-07, OUT-02 (call lists), GMA-03 (cell size), RPT-05 (close-outs), PRV-03, LOC-01 to LOC-03. **Called by:** CNT-03 and CNT-05 (the `shortage` machine, escalation requests, codes), STK-02, SCH-01, SCH-02, PUB-03, APT-01, DPR-02, RSP-02, NTF-06, GMA-01, GMA-06, GAM-09, CTR-03, CTR-04, ANA-01, ANA-02, MOD-01 and STK-04 (entry links). **Outside systems:** none beyond NTF-01's Telegram and SMS gateways.

## 10. Permissions and privacy

| Capability | Roles | Basis |
|---|---|---|
| Draft, declare, submit, change, close, prepare further waves, request escalation (centre scope) | `centre_coordinator`, `centre_admin` within their sites | [00 §4.6 M35] |
| Prepare and hand over drafts | `centre_inventory` | M35 note; ACC-07 BR-3 |
| Approve, return, refuse | Whole-centre `centre_admin` with the outreach approver designation, not the declarer or an editor | M35; [00 §4.4]; [00 §4.7 SG-3]; ACC-07 BR-21 |
| Publish capacity proposals | `centre_admin` covering the site | [00 §4.6 M32]; SCH-01 BR-29 (a) |
| Read declarations and progress | `centre_moderator`, `centre_inventory`; `regional_coordinator` for the region (V1) | M35 |
| See the stock context | Viewers with M34 rights over the site | [00 §4.6 M34]; STK-01 BR-30 |
| Declare regional shortages; lower, narrow and close them (V1) | `regional_coordinator` of the region | M35 note; BR-38 |
| Approve regional declarations | `platform_admin` with the broadcast co-approver designation | [00 §4.4]; [00 §4.7 SG-3] |
| Close on a centre's behalf; switch the flag | `platform_admin` under CTR-03 and CFG-06 | [00 §4.7 SG-7, SG-9]; M55, M51 |
| Read public surfaces | Everyone | [00 §4.6 M01] |

| Data | Nature | Legal basis and operator [00 §5.4 LC-8] |
|---|---|---|
| Declaration content, public texts, capacity proposals, progress counts, outcome reports | Organisation operational data; aggregates; public texts are public organisation data | The platform agreement accepted by the centre's authorised signatory (PRA-03); centre for the content, platform for publication (`OD-14` default) |
| Staff identities on declarations, decisions, requests and audit | Personal (staff) | Staff undertaking and platform agreement, a contract ground of Personal Data Law ZRU-547 (2019) Art. 18 as the research reports it (unverified; owner: legal); platform operator |
| Contact routes, language, preferences, own-group preference, self-declared group and location used to select recipients | Personal; a self-declared group is unconfirmed and processed on the ordinary-data consent [00 §2.12 Ordinary-data consent] | Ordinary-data consent (ZRU-547 Art. 21; PRV-01); NTF-02 preferences; platform operator; Telegram and SMS gateways as processors (`OD-14` default) |
| Confirmed group and eligibility dates used to select recipients | Health data (ZRU-547 Art. 25) | Health-data consent, purpose `health_matching` (PRV-01; form per the `OD-09` default); centres operate the records and the platform evaluates them without disclosing them to staff (`OD-14` default) |
| Deferral, self-deferral and existing plans used to remove recipients | Health data and personal data | Used only as a yes or no that stops an ask, never shown or stored with the declaration; rests on the centres' duty to apply Regulation 2556 Apps. 1-2 and on OUT-01 BR-8; the article for doing so without an active consent is (unverified), legal confirms (OUT-01 Q-6) |
| Delivery, response and attribution records | Personal | As OUT-01 section 10; reduced to aggregates under OUT-01 BR-34 |

- **Medical secrecy.** Under Health Law 265-I Art. 45 no public surface or staff view of OUT-03 names a person, and no message states the recipient's group, eligibility or deferral; recipients are selected without staff seeing who they are (BR-22 (d)); progress is counted, never listed (BR-27).
- **Minimum disclosure.** Nothing in OUT-03 exports or prints personal data [00 §4.7 SG-8]; the print notice and CSV exports hold public content and aggregates only.
- **Consent changes.** A withdrawal of the health-data consent (PRV-01 BR-20) or a switch-off of the "shortage appeals" purpose (NTF-02) removes the donor from the next stage; account deletion removes them before any other effect ([02 §15.1 CS-2]).
- **Retention:** BR-41. **Audit events:** `shortage_saved`, `shortage_handed_over`, `shortage_submitted`, `shortage_decided`, `shortage_activated`, `shortage_changed`, `shortage_closed`, `shortage_expired`, `shortage_reopened`, `shortage_cancelled`, `shortage_correction_sent`, `shortage_escalation_requested`, `shortage_escalation_decided`, `shortage_gate_blocked`, `shortage_closed_on_behalf`, `shortage_capacity_task_answered`.

## 11. Localization and regional notes

- Working labels (final through LOC-03 and CFG-04): Shortages (tanqisliklar / дефициты); Shortage declaration (tanqislik e'loni / объявление дефицита); Shortage appeal (shoshilinch murojaat / срочный призыв); "Declare a shortage" ("Tanqislik e'lon qilish" / "Объявить дефицит"); "Donors wanted" ("Kerakli donorlar soni" / "Сколько нужно доноров"); "Valid until" ("Amal qilish muddati" / "Действует до"); "If your group is named" ("Guruhingiz ko'rsatilgan bo'lsa" / "Если ваша группа указана"); "If your group is not named" ("Guruhingiz ko'rsatilmagan bo'lsa" / "Если вашей группы нет в списке"). Level names come from CNT-03 (seed: Low supply, zaxira kamaygan / запас снижен; Shortage, tanqislik / дефицит; Severe shortage, jiddiy tanqislik / острый дефицит). Russian uses the established terms дефицит and донация [00 §1.4].
- Groups use the LOC-01 notation of SHD-03 §7.5 (O(I) Rh−, written 0(I) Rh− in ru and uz-Cyrl); donation types use SHD-03 short names.
- Public texts compose from approved level wording in uz-Latn, uz-Cyrl and ru, so a declaration never waits for translation; only the optional public addition and free text are typed (uz-Latn and ru, uz-Cyrl derived and confirmed). Karakalpak and donor English follow LOC-04 with the LOC-03 whole-item fallback.
- SMS variants are GSM-7 Latin with plain apostrophes (o', g'), no health terms, Cyrillic only by the person's choice [03 §5].
- Dates DD.MM.YYYY, 24-hour times, "Tashkent time", Monday-first weeks [03 §9]. Working hours follow the centre's settings (ONB-05) and the CFG-03 calendar; public holidays (Labor Code ZRU-798 Art. 208), Navro'z and New Year shape the window (BR-10) [03 §10].
- Donor Week in the second week of each month (Presidential Resolution PP-348 (09.08.2022), item unverified) and the low-supply windows of summer, New Year, Navro'z and Ramadan [03 §10] are when declarations are most likely; GAM-09 may attach challenges.
- Ramadan: CFG-05's dated quiet-hours exception, evening-session proposals (SCH-01 BR-22), copy with practical hours only and never a ruling on fasting [03 §13], [03 U15].
- Regions follow [03 §3]: Toshkent shahri and Toshkent viloyati are separate, the Toshkent viloyati station is in Chirchiq, and Karakalpakstan's is in Nukus; a centre's region is its seat (CTR-01 BR-11).
- Tone is official and non-emotive [03 §13], [00 §5.6 WR-10]: no "someone will die without you", no promise that blood goes to a named patient, given names only in messages [03 §8].

## 12. Analytics and success metrics

**Events** (no personal data; actors recorded as roles): `shortage_draft_saved` (prefilled from), `shortage_handed_over`, `shortage_submitted` (approval reasons), `shortage_decided` (outcome, minutes to decision), `shortage_activated` (scope, level, number of groups, types and sites, shortage appeal included, proposals), `shortage_changed` (raise, lower, widen, narrow, renew), `shortage_reopened`, `shortage_closed` (code), `shortage_expired`, `shortage_wave_prepared`, `shortage_escalation_requested` (destination), `shortage_escalation_prompted`, `shortage_recovered_notice_sent`, `shortage_correction_sent`, `shortage_page_viewed`, `shortage_banner_shown`, `shortage_chooser_opened`.

**KPIs:** G1 to G6; declarations per centre and month by level; median duration and the share ending `stock_recovered`, expired or `declared_in_error`; shortage appeal response, arrival and donation rates per level and their cost in SMS segments and so'm; donations of named groups and types against baseline; first-time donors during declarations; share of proposals published and extra places used; share of declarations escalated and of prompts followed by a higher declaration; share of STK-02 critical Tasks closed with `shortage_declared`; long-running declarations; reports of fake shortage posts per month. Link-based attribution undercounts donors who come without the link, and reports say so.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 | An active centre declaration and an active national alert (CNT-03) | Their records and linked broadcasts are inspected | Both are `shortage` objects in the states of [02 §14.2] with scopes `centre` and `national`; their linked broadcasts have purpose `shortage_appeal`; no other state or transition exists |
| AC-2 | BR-2, E-48 | A regional station and a private plasma centre without a recruitment licence (`OD-04` default) | Their centre coordinators open "Shortages" | The station can create a draft; the plasma centre sees "Your facility type cannot declare shortages" |
| AC-3 | BR-2, E-30 | An active declaration whose shortage appeal is sending | A `platform_admin` switches the centre's flag off for three hours, then on | While off, banners, cards and the channel post are hidden, no stage starts and only "Close" is offered; "valid until" is unchanged; afterwards everything resumes |
| AC-4 | BR-3 (b), E-40 | A `centre_inventory` user | They save a draft and tap "Send to declarers" | The draft is stored, the `centre_coordinator`s and `centre_admin`s get a Task, and the user sees no "Declare" or "Submit for approval" |
| AC-5 | BR-3 (a) | A `centre_coordinator` whose assignment covers site A only | They open the site picker and S4 of a declaration covering A and B | Only A is offered; on the declaration they may change or close only what concerns A |
| AC-6 | BR-4 | A department site that is not a public venue and a temporarily closed site | The declarer tries to cover them | Both are refused with their reasons; a draft whose only site closes before activation is refused at the commit with "No covered site is open" |
| AC-7 | BR-5 | Covered sites offering WB and PL | The type and group pickers open | WB and PL are offered and GRN, MCA and AUT never are; groups appear O−, O+, A−, A+, B−, B+, AB−, AB+ and "All groups" |
| AC-8 | BR-6 | Level `level_2` with a 14-day default and a centre maximum of 7 days | A draft is created and 8 days entered | The duration defaults to 7 and 8 is refused |
| AC-9 | BR-6 | A 7-day declaration submitted at 10:00 and approved at 11:30 on 15.03.2027 | It activates | "Valid until" is 22.03.2027 11:30 Tashkent time |
| AC-10 | BR-7 | P-RBC O− at the covered site with an average daily issue of 2,0, 3 available units, fresh, and "sufficient from" 5,0 | A `centre_coordinator` opens the target step | 7 donors are suggested; neither the suggestion nor the target appears on P1 |
| AC-11 | BR-7 | A draft without "Why now" | "Declare" is tapped | Refused at the field |
| AC-12 | BR-8 | A public addition containing a phone number, another with "transport money" wording | They are saved | Both are refused by the SAF-05 checks |
| AC-13 | BR-8, BR-18 | An active `level_2` declaration for O− and O+ WB at two sites | A guest opens P1 | It shows "Level 2 of 3 · Shortage", centre, groups, WB, the two sites with hours, valid until, number, both "If your group…" texts and no counts, target or days of supply |
| AC-14 | BR-8, E-42 | A public addition typed in uz-Latn only | The declarer submits | Refused until the ru text is typed and the uz-Cyrl derivation confirmed; a donor using Karakalpak (LOC-04) reads the level wording through the LOC-03 whole-item fallback |
| AC-15 | BR-9, E-1, E-45 | An active declaration for `any` WB at site A | Another declarer submits O− WB at A, and separately O− PLT at A | The first is refused, naming the existing declaration; the second is allowed |
| AC-16 | BR-9, BR-10, E-36 | An active national alert for O− in the region | The centre declares O− at its site | Allowed after the overlap warning is acknowledged; the two stay separate objects |
| AC-17 | BR-10, E-7 | O− shows `sufficient` at a covered site | The declarer reaches Review | A warning needs a tick, and S3 shows the tick to the approver |
| AC-18 | BR-10, E-8 | Every covered site closed for the whole come-by window (holiday) | The shortage appeal step is completed | The window is refused (OUT-01 BR-5) and the closure warning shows |
| AC-19 | BR-10, BR-11, E-10 | A `slots` site with no free WB place in the window | The declarer reaches Review without capacity proposals | The "No free places" warning needs a tick and the Extra capacity step suggests a capacity change; nothing stops donors walking in |
| AC-20 | BR-11, E-9 | A `walk_in_only` site | An evening-session proposal with 10 places is added | The places are saved as a walk-in band |
| AC-21 | BR-11, E-11 | A proposal for 20.03.2027 and an SCH-01 closure for that date committed before activation | The declaration activates | The proposal is dropped and listed to the declarer; the other proposals become Proposed |
| AC-22 | BR-12, E-12 | An active declaration with a Proposed evening session | Donors open P1 and the chooser, then a `centre_admin` publishes it in SCH-01 | No evening session shows before publication; it shows within the display lag after |
| AC-23 | BR-13, E-13 | One Proposed and one published exception with unused places | The declaration closes | The Proposed one becomes Discarded and SCH-01 sends the review Task for the published one |
| AC-24 | BR-14 | Mode "Above thresholds", threshold 200, "Shortage appeal" not listed | The shortage appeal forecast is 150 at submission; in a second case it rises to 250 before the declare commit | The first declares without approval; the second is refused at the commit with the reason, and "Submit for approval" is offered |
| AC-25 | BR-14 (b) | "Shortage appeal" listed in `outreach.approval_kinds`; a `level_1` declaration without a shortage appeal | The declarer finishes the draft | Approval is required |
| AC-26 | BR-14 (d), BR-28, E-34 | A declaration renewed twice with `shortage.renewal_review_after_count` at 2 at a centre whose rule needs no approval | A third renewal is requested | It waits for an outreach approver, and S1, CTR-03 and CTR-04 mark it "Long-running" |
| AC-27 | BR-15, E-2 | A declarer who is also an outreach approver | They open their own submission | "Approve" is absent and "Someone else must do this" shows |
| AC-28 | BR-15 (c), E-3, E-6 | A centre working 09:00 to 17:00 on weekdays only, `shortage.approval_sla_hours` at 2 | A submission is made on Friday at 16:30 and nobody decides | Approvers are reminded on Monday at 09:30; at 10:30 it becomes `cancelled` with `approval_sla_passed`; a later "Approve" gets "This is no longer possible" |
| AC-29 | BR-15 (d), E-4 | The only `centre_admin` is the declarer and approval is needed | They submit | It shows "No second approver available", the Task says a second administrator must be invited, and it lapses at the time limit |
| AC-30 | BR-15 (b) | A pending submission | One approver returns it with a comment; after resubmission another refuses it with `stock_does_not_support` | First `draft` with the comment, then `cancelled` with the code; the declarer is told both times |
| AC-31 | BR-16 | A submission whose shortage appeal plans 600 recipients | It is approved | At activation the shortage appeal is created and passes `draft → pending_approval → scheduled` in the same commit with the approver recorded; no second approval Task appears |
| AC-32 | BR-16 | Free text edited after the last test send | The declarer submits | Refused until a new test send |
| AC-33 | BR-17 | An open STK-02 critical Task for O− at the covered site | The declaration activates; in a second case creating the Proposed exceptions fails | The number `SD-2027-NNNNN` is assigned and the Task closes with `shortage_declared`; in the second case nothing is active and "Not saved, try again" shows |
| AC-34 | BR-18 | Covered site A of a centre with sites A and B | The declaration activates | Within the display lag the banner is on the centre page and A's venue page but not B's, P1 is live, "Active shortages" lists it, signed-in donors whose outreach area includes A see a card, and the regional channel posts it; no bot card is sent |
| AC-35 | BR-18, E-32 | A forwarded Telegram post quoting "SD-2027-09999", which does not exist, and asking for money | A person opens the centre's page and its region's page | No "Active shortages" line carries that number, and both pages show the SAF-01 warning and the SAF-02 report link |
| AC-36 | BR-19, E-47 | A− derived `sufficient` at covered site A and at collection point L linked to A | A declaration for A− covering A and L activates and later closes | Both show `needed` while active and `sufficient` afterwards |
| AC-37 | BR-20 | `level_1` (shortage appeal optional) and `level_2` (automatic) | Drafts are created | The `level_1` draft has no shortage appeal until ticked; the `level_2` draft has one that cannot be removed |
| AC-38 | BR-21 | Covered sites on `slots`, `intent_and_walk_in` and `walk_in_only` | A donor opens the shortage appeal link and signs in | The chooser offers booking, a walk-in intent and the venue page respectively, plus a link to P1 |
| AC-39 | BR-22 (b), E-17 | O− donors: eligible after the come-by date; self-deferred; holding a booking before it; eligible and free | The audience is built | Only the last is planned; the others are removed without a stated reason |
| AC-40 | BR-22 (a), E-18, E-19 | Default confirmation levels; donor X self-declared O−; donor Y lab-confirmed O− without health-data consent and self-declared O− | The audience is built, then rebuilt with "Include not confirmed" | First neither is planned; then both are, and their messages carry the "not sure of your group" line |
| AC-41 | BR-22 (e), E-20 | O− donors whose accounts are in `account.suspended` or `account.deceased`, and one whose phone binding is `dormant` although a chat is linked | A stage runs | None of them is sent anything; they count as "Not reachable" without a stated reason |
| AC-42 | BR-22 (c), E-44 | A centre seated in Toshkent viloyati and a donor whose only location is in Toshkent shahri, with no radius or preferred-centre link to the centre | The audience is built | The donor is outside the centre's outreach scope and is not planned |
| AC-43 | BR-23, E-14 | Donor Z sent an O− shortage appeal yesterday under an active national alert; Z has "Ask me anyway for my group" on | The centre's O− shortage appeal reaches Z's stage | Z is skipped as "Already asked" |
| AC-44 | E-37 (proposed, Q-11) | An active centre declaration for O− and a CNT-05 emergency in the same region whose call-ups cover O− donors of two districts | The centre's next stage runs | Donors covered by the emergency's call-ups are skipped; both banners show, the emergency's first |
| AC-45 | BR-24, E-15, E-5 | Donor W at the shortage-appeals cap with "Ask me anyway for my group" on and O− named | A stage runs at 23:00 | W is exempt from the cap and the message waits for the end of quiet hours |
| AC-46 | BR-11, BR-24, E-43 | A declaration during the CFG-03 Ramadan period | The declarer proposes an evening session, and a stage falls due at 08:30 | The session is labelled "Ramadan evening session" (SCH-01 BR-22), and the messages wait for the end of quiet hours under CFG-05's Ramadan exception |
| AC-47 | BR-24, E-16 | A capped O− donor without the preference | The stage runs | They count as "Capped", no override is offered and S4 offers "Open call list" |
| AC-48 | BR-24, E-21 | The centre's SMS line reaches its cap during stage 3 | Stages continue | SMS stops, Telegram and the inbox continue, SMS-only donors count "Not reachable" |
| AC-49 | BR-25 | A completed first wave | A declarer prepares another wave | Everyone already asked is excluded; the wave follows OUT-01's approval rule within `broadcast.approval_timeout_hours`; a come-by date after "valid until" is refused |
| AC-50 | BR-26, E-24 | A shortage appeal at stage 2 of 5 and a scheduled further wave | The declaration closes | Stage 2 completes and no further stage starts; the scheduled wave becomes `cancelled` with `shortage_ended` |
| AC-51 | BR-26, E-22 | A sending shortage appeal | The Telegram bot is `down` (OPS-02) for an hour | The shortage appeal pauses before its next stage and resumes after recovery; banners and P1 are unchanged |
| AC-52 | BR-26, E-23 | A shortage appeal whose stage 1 drew opt-outs and reports above `outreach.negative_reaction_pause_percent` | Stage 2 falls due | The shortage appeal pauses; its author cannot resume it and an approver other than the author can |
| AC-53 | BR-27 | Three donations and four bookings after activation, and a regional view | S4 and the regional view open | S4 shows Donations 3, Planned 4, Expected 7 against the target; the regional view shows counts below K as "fewer than K" |
| AC-54 | BR-27, E-25 | A donor delivered a shortage appeal on day 1 of a declaration that closed on day 5 | They book through its link on day 9 | The booking is ordinary and is attributed as a response, being inside `broadcast.response_window_days` |
| AC-55 | BR-28 | An active `level_2` declaration at a centre whose rule requires approval | A declarer raises it to `level_3` and adds AB− | It stays `level_2` with "Change pending" until approved; then every surface shows `level_3` within the lag and a further wave for AB− donors is offered |
| AC-56 | BR-28, E-35 | A declaration closed by mistake 80 hours ago, window 72 hours | Re-opening is attempted | Refused with "Start a new declaration" |
| AC-57 | BR-29 | An active declaration for O− and O+ at sites A and B | A declarer removes B and O+, then tries to remove O− | The first change applies at once without approval, B's banner disappears and later stages skip donors selected only for O+; the second is refused with "Close the declaration instead" |
| AC-58 | BR-30, E-27 | O− derived `sufficient` from fresh stock at every covered site at 10:00 and again at 15:00 | Time passes | One "Stock now sufficient" notice is sent that day and the declaration stays active |
| AC-59 | BR-31, E-28 | The only covered site becomes temporarily closed | The closure commits | Banners and cards disappear, the sending shortage appeal pauses and the declarers get the Task; without action the declaration expires at "valid until" |
| AC-60 | BR-32, E-39 | An active declaration in Samarqand viloyati with an assigned regional coordinator (V1) | The declarer requests escalation with a reason; the regional coordinator starts a regional draft, which is later cancelled; a second request is declined | The request shows aggregates; the source gets `escalated` and loses it on the cancellation; the declarer is told the decline reason |
| AC-61 | BR-33, E-38 | A `level_3` declaration for 48 hours with Expected 12 against a target of 40 and no regional coordinator | The timer fires | One "Escalation suggested" item appears in the CNT-03 inbox and nothing is declared automatically |
| AC-62 | BR-34 | "Valid until" 22.03.2027 11:30 | Time passes without renewal | The reminder goes at 21.03.2027 11:30 and the state is `expired` at 22.03.2027 11:30, with the declarer told |
| AC-63 | BR-34, E-41 | A declaration whose declarer's assignment ended last week | The expiry reminder falls due | Every `centre_coordinator` and `centre_admin` of the centre gets it |
| AC-64 | BR-35, E-33 | A closure with `stock_recovered`; one responder with a booking ahead and one capped responder | The closure commits | Within the lag banners and cards leave, P1 shows "Ended on DD.MM.YYYY", the channel post is edited and the floor ends; the first responder gets one thank-you saying the booking stays and the capped one gets none; staff are told to remove printed notices |
| AC-65 | BR-36, E-26 | A closure with `declared_in_error` and "Send a correction" at 22:30 | It commits | Each donor delivered a shortage appeal gets one correction after quiet hours; responders with a plan ahead get the plan-stays variant |
| AC-66 | BR-37 | A declaration ended 14 days ago; one covered site's close-out unsigned | The report is opened | It shows the baseline comparison and is "Provisional" naming that site; when the close-out is signed it becomes "Final" |
| AC-67 | BR-38 (V1) | A `regional_coordinator` | They declare a regional shortage for three of five centres | A platform co-approver must approve; at activation the three centres' `centre_admin`s get capacity Tasks due in `shortage.centre_task_due_hours`; the shortage appeal uses the platform SMS line |
| AC-68 | BR-39 (a), E-29 | An active declaration with responders | The centre is suspended | It closes with `centre_unavailable`, surfaces clear, no thank-you is sent, and re-opening is refused while suspended |
| AC-69 | BR-39 (b), E-31 | A declaration a `platform_admin` finds misleading (V1) | They close it on the centre's behalf with a code and reason | It closes, the `centre_admin`s and the declarer are told, and the audit marks the action as on behalf |
| AC-70 | BR-40, E-46 | Two declarers editing one draft; a double tap on "Declare" | The second saves; the tap repeats | The second sees "Changed by NAME at HH:MM" with edits kept; one activation results and the repeat gets "Already done at HH:MM" |
| AC-71 | BR-41 | A declaration's full life | PRV-03 is queried | Every save, decision, activation, change, closure and escalation step is recorded with actor, role, scope, channel, reason and time, and the shortage appeal's entry holds definitions and counts, no people |
| AC-72 | Degraded table, DP-1 | "Declare" times out on a weak connection | The declarer looks at S2 and retries | The first attempt shows "Not saved, try again" with the edits kept, and nothing appears in public until a confirmed commit |

## 14. Open questions

Rows of the foundation registers this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Private plasma centres do not declare (BR-2) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability with a per-facility override |
| `OD-09` | Confirmed groups and eligibility in shortage appeal audiences (BR-22) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | NTF-05 reads the PRV-01 consent state |
| `OD-05` | Other centres' deferrals remove recipients (BR-22 (e)) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | OUT-01 BR-8 reads existence and end date only |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; PRA-03 terms |
| [02 §17 OI-17] | Shortage timers and the level scale (BR-6, BR-14, BR-15, BR-28, BR-33, BR-34, BR-37) | [02 §16.12] values; three NHSBT-modelled levels | STK-02, OUT-03, CNT-03, CNT-05, NTF-05 | Parameters of section 6; scale as CNT-03 configuration |
| [02 §17 OI-23] | Need-level floor while active (BR-19) | Floor applies | STK-02 with OUT-03 | STK-02 BR-17; confirmed here |
| CNF-50 | No "rare" labels in declarations (BR-5 (c)) | Unknown; no "rare" labels by frequency until supplied | RBTC | Labels could only come from SHD-03 or DEF-08 |
| CNT-03 OQ-3 | Level names, meanings and shortage appeal policies (BR-6, BR-8, BR-20) | Three NHSBT-modelled levels | Ministry of Health and RBTC | CNT-03 scale versions |
| [03 U6] | SMS texts and senders pre-approved (BR-21, BR-24) | Pre-approval everywhere; platform sender by default | Legal | CFG-05 sender register |
| [03 U12], [03 U15] | Ramadan dates, supply and contact preferences (BR-11, BR-24) | CFG-03 estimated dates; CFG-05 Ramadan exception; neutral bodies | Product with the RBTC | Calendar entries; CFG-05 exceptions |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Register `shortage.renewal_review_after_count` and adopt CNT-03's `shortage.centre_task_due_hours` and `shortage.outcome_baseline_days` in [02 §16.12]? | Yes, with the defaults of section 6 | Lead product manager (owner of 02-lifecycles) |
| Q-2 | Let the declarer withdraw a pending submission as a new trigger of the existing `pending_approval → cancelled` (code `withdrawn_by_declarer`)? | Yes; no new state or transition | Lead product manager |
| Q-3 | Keep the donor action `book` only at centre and regional scope? | Yes; "wait to be contacted" stays national (CNT-03) and time windows stay with CNT-05 | Product with the RBTC |
| Q-4 | Working hours for the regional approval time limit | CFG-03 working days, 09:00 to 17:00, the regional stations' weekday hours [03 §2] | Lead product manager with the CTR-04 author |
| Q-5 | Should activation close open STK-02 critical Tasks with `shortage_declared`? | Yes, as a `system` close on the declarer's behalf | STK-02 author |
| Q-6 | Adopt the `shortage_closure` codes of section 7 in CFG-07 (answers CNT-03 OQ-7)? | Yes, including `capacity_exhausted` | CFG-07 owner with CNT-03 |
| Q-7 | Self-declared groups in centre shortage appeals | Excluded unless the declarer ticks them, as CNT-03 OQ-8 | RBTC |
| Q-8 | "Active shortages" lists on centre and region pages and the `SD-YYYY-NNNNN` number | Yes, so that forwarded posts can be checked | PUB-03 author with SAF-01 |
| Q-9 | NTF-03 keys and classes for the thank-you (B) and the correction (T) | As section 9; the thank-you is skipped, not delayed, when capped | NTF-03 with SHD-08 |
| Q-10 | Should the thank-you sit outside the shortage-appeals budget, since [02 §14.2.1] marks it B? | Keep B and skip when capped, so that a thank-you never uses up a later shortage appeal | SHD-08 with the lead product manager |
| Q-11 | During a CNT-05 emergency, should centre shortage appeal stages skip donors covered by the emergency's call-ups, as CNT-03 BR-48 proposes for national alerts? | Yes | CNT-05 author |
| Q-12 | Approving, closing and renewing in the staff bot (ONB-06) | Not at V1: notices with deep links; the portal works in a phone browser | ONB-06 author |
| Q-13 | Should regional declarations always need a platform co-approver, or only above `broadcast.two_person_recipient_threshold_count`? | Always, because one regional declaration speaks for every centre of a viloyat | RBTC with product |
| Q-14 | MOD-01's "convert to appeal": open an OUT-03 draft without any request data? | Yes; a shortage concerns stock, never a patient | MOD-01 author |
| Q-15 | Does "Shortage appeal" in `outreach.approval_kinds` also cover declarations without a shortage appeal? | Yes, because the banner speaks in the centre's name | OUT-01 author |
