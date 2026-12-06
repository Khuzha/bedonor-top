# OUT-01 — Centre outreach composer

| Field | Value |
|---|---|
| Feature ID | OUT-01 |
| Portal | Blood Center Portal |
| Area | Donor Outreach, Appeals and Recall (OUT) |
| Priority | MVP |
| Status | Draft |
| Depends on | NTF-05, SHD-08, ONB-04 |
| Related | OUT-02 depends on this feature, and from V1 OUT-03, OUT-04 and DEF-08; NTF-01, NTF-02, NTF-03, CFG-03, CFG-05, CFG-06, CFG-07, OPS-02, USR-06, GMA-03, ONB-02, ONB-03, ONB-05, ONB-06, SCH-01, ACC-03, ACC-05, ACC-06, ACC-07, CTR-01, CTR-05, DNR-01, DNR-04, DNR-09, LCY-02, ELG-01, RUL-02, RSP-01, RSP-02, RSP-03, RSP-05, RSP-06, APT-02, APT-07, SHD-01, SHD-03, SHD-04, REQ-01, TRS-02, PUB-03, BOT-01, RPT-05, PRV-01, PRV-02, PRV-03, PRV-04, PRV-05, PRA-01, SAF-02, TRS-01, LOC-01, LOC-02; V1: NTF-04, GMA-01, DEF-02, CTR-03, CTR-04, CNT-03, CNT-05, SCH-05, GRW-05, LOC-04, OPS-01, PRA-05 |

## 1. Summary

OUT-01 is the single Blood Center Portal screen where a centre's staff send one message to a group of donors. They say what they ask for, pick a saved or ad-hoc audience segment from the only audience builder (NTF-05) [00 §2.11 Audience segment], fill an approved template, test it, obtain the approval the centre's rule requires and schedule it. Each send is one broadcast [00 §2.11 Broadcast] in the `broadcast` machine [02 §14.3]. The shared contact budget (SHD-08) applies to every recipient automatically; deferred, unreachable and opted-out donors drop out silently; responses (bookings, walk-in intents, pledges) are attributed back to the broadcast; and deliveries and responses land in the donor's contact log (DNR-09). The same composer sends a templated message to one donor from an outreach card and sends to OUT-02's call lists; from V1 it carries shortage appeals (OUT-03), recall campaigns (OUT-04) and rare-donor calls (DEF-08). It serves the director who wants stock refilled without an SMS bill shock or a scandal [00 P8], the centre coordinator (`centre_coordinator`) who today phones donors from paper lists, and donors [00 P1, P2] who should receive only relevant, capped and non-emotive asks. In this PRD "recipient" always means the donor a message is addressed to, never a patient. Reference practice (research: nhs-give-blood, center-operations, national-services, matching-platforms): NHSBT segments its donor base (O negative, Ro, platelet, plasma) and calls "missing" donors back through marketing automation; DonorUA gives centres its registry for addressed notifications "when your blood group is needed in your city"; the Japanese Red Cross sends type-specific requests only to donors who switched them on; BloodConnect calls a donor at most twice a month.

## 2. Goals and non-goals

**Goals**

- Every budgeted message a centre's staff send to donors leaves through one audited composer, with an approved template, the contact budget and the centre's approval rule ([02 §14.3.2] invariant 1).
- Median time from "New message" to the first delivery of a call-up composed outside quiet hours: at most 30 minutes without approval and 2 hours with approval.
- At least 10 % of delivered call-ups lead to an attributed booking, walk-in intent or pledge (baseline reviewed after three months).
- Opt-outs attributed to a centre broadcast stay under 1 % of its delivered messages; zero messages carry health content or reach a deferred donor.
- Every broadcast that may use SMS shows its SMS forecast and cost against the remaining monthly segments before release, and fewer than 10 % of connected centres reach their monthly SMS cap before the 25th of the month ([00 P8] "a predictable SMS bill").

**Non-goals** (owner in brackets)

- Segment criteria, saved segments, staging, the seed list, national and regional broadcasts (NTF-05; national campaigns CNT-03, V1).
- Cap values, quiet hours, digests and exemptions (SHD-08, CFG-05); template keys, variables and texts (NTF-03, CFG-05).
- Automatic request fan-out (RSP-05); call lists, registry search, dialler and bot relay (OUT-02).
- Shortage declarations (OUT-03), recurring recall campaigns with yes or no answers (OUT-04), the rare-donor registry (DEF-08) and event invitations (GRW-05, SCH-05), all V1.
- Delivery, retries and suppression mechanics (NTF-01), channel health (OPS-02), preferences and STOP (NTF-02), consents and opt-ins (PRV-01).
- Who may open a donor record and what it shows (DNR-09, PRV-02).
- Messages about a donor's own plans, deferrals and results (APT-04, LCY-01, LCY-02, DEF-01).

## 3. Users and roles

| Role | Persona | In OUT-01 [00 §4.6 M35] |
|---|---|---|
| `centre_coordinator` | None; works from [00 §4.3] | Full: composes, tests, submits, releases, pauses, resumes and cancels own broadcasts; single-donor messages; duplicates any broadcast of the centre; reads all broadcasts of the centre. An assignment limited to some sites offers only those sites in the ask (BR-2) |
| `centre_admin` | [00 P8] | As `centre_coordinator`, plus discarding other authors' drafts and editing the approval rule (S5). With the outreach approver designation on a whole-centre assignment [00 §4.4]: approves, returns or rejects other people's broadcasts and may pause, resume or cancel any broadcast of the centre |
| `centre_moderator` | [00 P6] | Read from `broadcast.scheduled` on, for example to see whether donors were asked for a request |
| `centre_inventory` | None | Read, as `centre_moderator` |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab` | [00 P6, P7] | None |
| `regional_coordinator` | None | V1: read for the region's centres (CTR-04); composes regional broadcasts in NTF-05, not here |
| `platform_admin` | [00 P9] | No access to OUT-01 screens. Edits its platform values in CFG-05 [00 §4.6 M51], may pause any broadcast through NTF-05 [00 §4.6 M55] and reviews centre emergency overrides afterwards (BR-27) |
| `super_admin` | None | No access; told of every emergency override [00 §4.7 SG-12] |
| `platform_moderator`, `support_agent` | [00 P10] | No access; handle donors' reports about a message (SAF-02, TRS-01) and delivery questions in the support console (USR-06) |
| `compliance_officer` | None | No access to OUT-01 screens; reads its audit entries (PRV-03; OPS-01 from V1) |
| `donor` | [00 P1, P2] | Receives messages, responds through the deep link, opts out in NTF-02 |

Every centre role needs identity level 1, its current undertaking and a second factor [00 §4.7 SG-4, SG-5]; scope is checked at every action (SG-6) and ACC-07 takes the access decision.

## 4. User stories

1. As a centre coordinator, I want to ask donors of the groups we lack who can donate this week, so that I stop phoning from paper lists.
2. As a centre coordinator, I want to invite lapsed donors back and see who booked, so that I know whether it worked.
3. As a centre coordinator handling a request without pledges, I want to message OUT-02's call list in a few taps, so that the family is not left waiting.
4. As a director, I want large, promotional or SMS-heavy messages to need my approval, so that nothing embarrassing or costly leaves in the centre's name [00 P8].
5. As a director, I want the SMS forecast and its cost before a message goes, so that the month's budget holds.
6. As a donor, I want only relevant messages at sensible hours and not too often, so that I keep notifications on [00 P2].
7. As a donor sharing a phone with family, I want messages that never mention my health [03 §5].
8. Unhappy: as a centre coordinator, I want a call-up to stop by itself when its request closes, is covered or moves to another centre, so that donors are not asked for nothing or sent to the wrong place.
9. Unhappy: as an outreach approver, I want to return a message with comments, so that wording is fixed quickly.
10. Unhappy: as a director, I want to be told when the approval rule is loosened, so that a hijacked account cannot quietly message everyone.

## 5. How it works

### 5.1 Entry points

- Blood Center Portal menu "Outreach" (xabar tarqatish / рассылки донорам) → S1 → "New message".
- OUT-02 call list → "Message this list": S2 opens with the request linked and the list as audience (BR-29).
- DNR-09 outreach card, opened from an OUT-02 list or from the S4 Follow-up tab → "Message" → S6 (BR-28).
- S4 → "Duplicate" or "Duplicate and edit" (BR-23); NTF-05 saved segments → "Use".
- Portal Tasks and staff-bot notices (ONB-06) deep-link approvers to S3 and authors to S4; approval itself happens in the portal (Q-7).
- From V1: OUT-03 declarations, OUT-04 recall campaigns, DEF-08 rare-donor calls and event pages (SCH-05, GRW-05) open S2 pre-filled.

### 5.2 Main flow

1. A `centre_coordinator` or `centre_admin` opens "New message"; ACC-07 checks role, scope, centre state, capability policy and regional enablement (BR-2, BR-3).
2. **Kind and link.** The author picks a kind and, for a request call-up, one of the centre's recruiting requests. The kind fixes purpose, budget class, the required opt-in and NTF-02 purpose, and the approval deadline (BR-4).
3. **Ask.** "Come and donate" with donation types, sites and a come-by date, or "Information only" (BR-5). The system checks that the types are enabled and the sites open in the window and shows free bookable capacity; for a request call-up the ask comes from the request.
4. **Audience.** A saved segment or ad-hoc criteria in the embedded NTF-05 builder (BR-7). OUT-01 adds its automatic conditions (BR-6, BR-8), shows the forecast with small counts suppressed (BR-10) and the overlap with the centre's other broadcasts (BR-11). "Save segment" stores it in NTF-05 for the centre.
5. **Message.** An approved template of the kind (BR-12), optional free text and previews per language, script and channel; live checks flag blocked terms, typed numbers and links, and SMS length (BR-13, BR-14).
6. **Channels and timing.** Telegram always; SMS fallback per class switch, which the author may turn off; "Send now", "As soon as approved" or a time, and optionally an earlier latest send time (BR-14 to BR-16). The panel shows the quiet-hours window in force on the send date, the stage plan and the SMS forecast with its cost against the centre's remaining segments.
7. **Check.** A test send to the author and chosen seed-list members (BR-18); the summary states whether approval is needed and why (BR-19, BR-20).
8. **Submit or release.** "Submit for approval" performs `broadcast: draft → pending_approval` and tasks the outreach approvers. Otherwise "Schedule" or "Send now", with step-up (ACC-05), re-checks the need for approval and performs `draft → scheduled`, freezing the audience bound and pinning the template version (BR-2, BR-9, BR-12, BR-19).
9. **Approve.** An outreach approver other than the author approves in S3 with step-up (`pending_approval → scheduled`), returns it with comments (`→ draft`) or rejects it with a code (`→ rejected`) (BR-21, BR-22).
10. **Send.** At the send time `scheduled → sending`. NTF-05 delivers in stages; before every stage BR-6 to BR-8, NTF-02 and SHD-08 are checked again and NTF-01 delivers (BR-17). S4 shows live counts; pause, resume and cancel follow BR-24 to BR-26.
11. **Complete.** When every recipient is delivered, failed or dropped, `sending → completed` and the author gets the summary. Responses are attributed for `broadcast.response_window_days` [02 §16.12]; the contact log is written (BR-30, BR-31).
12. After `broadcast.archive_after_days` the broadcast becomes `archived` (BR-34).

### 5.3 Alternative flows

- **A1 OUT-02 call list.** The list becomes the ad-hoc audience with its request linked; members already pledged or already asked about the request, members without an account and members outside scope are removed and counted, never named (BR-8, BR-29).
- **A2 Single-donor message.** From an outreach card: a request call-up or group call-up with the card's context, template, optional free text and budget state; sent at once without test, approval, staging or step-up (BR-28).
- **A3 Returned for changes.** The author edits and resubmits; S3 shows the approver what changed and a new approval deadline starts (BR-22).
- **A4 Change after submission.** "Duplicate and edit" copies a pending or scheduled broadcast into a new draft and, after a confirmation, cancels the original; a sending one is only copied (BR-23).
- **A5 Emergency override.** On a request call-up for an urgent request the author asks to lift caps for named groups; a different `centre_admin` holding the designation must approve (BR-27).
- **A6 Telegram only.** The author turns SMS off to protect the budget; recipients without a usable chat move to "Excluded by your choices" (BR-10).
- **A7 Request stops recruiting.** While the linked request is covered, stale or back in moderation the call-up holds or pauses and resumes by itself; a transfer to another centre cancels it (BR-25).
- **A8 From V1.** OUT-03 creates `shortage_appeal` drafts tied to an active declaration; OUT-04 schedules recall campaigns and yes or no call-ups through S2; DEF-08 sends rare-donor calls under the emergency rare-donor call opt-in [00 §2.12 Opt-in]; GRW-05 and SCH-05 send event invitations; NTF-04 adds the inbox; CTR-04 gives regional read access; CTR-03 lets `platform_admin` act on a centre's behalf under audit [00 §4.7 SG-9].

### 5.4 States and transitions

OUT-01 adds screens and rules around the canonical `broadcast` machine [02 §14.3.1]; it adds no state or transition. The new `system` triggers of BR-24 to BR-26 are proposed to the owner of `02-lifecycles` (Q-3, Q-4). "Approver" means an outreach approver of the author's centre other than the author (BR-21). Reasons come from the CFG-07 group `broadcast_stop`, and from the cascade reason group `centre_unavailable` [02 §15.1] CS-7.

| State | Meaning in OUT-01 | Allowed transitions | Who or what triggers | Side effects in OUT-01 |
|---|---|---|---|---|
| `broadcast.draft` | Being composed; only the author edits | → `pending_approval`; → `scheduled`; → `cancelled` (discarded) | Author; any `centre_admin` may discard another author's draft (`other` with a text); `system` when the linked request ends or is transferred | Forecast and checks; test sends |
| `broadcast.pending_approval` | Waiting for an approver | → `scheduled`; → `draft` (returned); → `rejected`; → `expired`; → `cancelled` | Approver; author (withdraw, "Duplicate and edit"); `system` (approval deadline, latest send time, linked request ended or transferred) | Task to approvers [personal, T]; approval refused while BR-25 (b) holds |
| `broadcast.scheduled` | Released; audience bound frozen, template pinned | → `sending`; → `cancelled`; → `expired` (latest send time) | `system`; author; approver | The start is held past the send time while a switch, an outage (OPS-02 BR-4), BR-25 (b) or BR-26 holds |
| `broadcast.sending` | Staged delivery | → `completed`; → `paused`; → `cancelled` | `system` (OPS-02; BR-24 to BR-26); author; approver; `platform_admin` (pause, NTF-05) | Messages [class, B]; contact-log entries; live counts |
| `broadcast.paused` | Halted between stages | → `sending`; → `cancelled`; → `expired` | Author or approver (resume with step-up); `system` (outage, linked request, sites) | Author and approvers told [personal, T] |
| `broadcast.completed` | Every recipient delivered, failed or dropped | → `archived` | `system` | Summary [personal, T]; attribution window runs; bound deleted |
| `broadcast.cancelled` | Stopped; delivered messages stay delivered | Terminal | Author; approver; `system` | Partial counts kept; bound deleted; recipient records reduced on BR-34's schedule |
| `broadcast.rejected` | Refused with a code | Terminal | Approver | Author told [personal, T] |
| `broadcast.expired` | Not approved, started or resumed in time | Terminal | `system` | Author told [personal, T]; bound deleted |
| `broadcast.archived` | Recipient-level records reduced to aggregates | Terminal | `system` | PRV-04 |

### 5.5 Screens and key UI elements

- **S1 Outreach list.** Tabs: Drafts, Awaiting approval, Scheduled, Sending and paused, Completed, Ended (cancelled, rejected, expired, archived). Row: kind, linked object (request short code), author, approver, planned recipients, send time, state with its pause or stop reason, delivered, responded; a single-donor message shows "One donor", never a name. Filters: kind, site, author, dates. Loading: greyed rows until the list arrives. Empty: "No messages yet. Start from a saved segment." Error: "Could not load. Nothing has changed."
- **S2 Composer.** Six steps (Kind and link, Ask, Audience, Message, Channels and timing, Check and send) beside a panel that always shows the forecast buckets with their computation time, free capacity at slot-based sites, the SMS forecast in segments and so'm against the remaining monthly segments, the approval status with its reasons and the test status. While the forecast runs the panel shows "Counting…"; when it fails, "Count unavailable, try again", which blocks release. A save shows "Saved" only when committed, otherwise "Not saved" [00 §5.3 DP-1]. Blocking issues are listed per step with links.
- **S3 Approval review.** Previews for every language, script and channel; audience definition and live forecast; kind, ask, link, schedule, SMS forecast; acknowledged discouraged terms; changes since the previous submission. Actions: "Approve" (step-up), "Return with comments", "Reject" with a code. "Already decided by NAME at HH:MM" when another approver was first; "Your access changed" when the approver's designation or assignment ended; "This request is not recruiting" while BR-25 (b) holds.
- **S4 Broadcast report.** Overview (state, stages, buckets, SMS segments and cost, pause reasons); Responses (by type, arrivals, donations, link opens, opt-outs, reports); Follow-up (call-up kinds only, BR-30); History (transitions with actor, role, time and reason). Actions by state and role: Pause, Resume, Cancel, Duplicate, Duplicate and edit. Counts show "as of HH:MM"; a failed refresh keeps the last counts with their time.
- **S5 Approval rule** (`centre_admin`). Mode, thresholds, kinds that always need approval, the current outreach approvers from ONB-04 (read-only, with a link), a pending loosening with its effective time, and the change history. Errors: "Not saved" [00 §5.3 DP-1].
- **S6 Single-donor message.** Kind, ask copied from the context, template, optional free text, preview, budget state, repeat-contact warning, "Send". Refusals: "Capped: call instead", "Outside your centre's call-up scope", "No reachable route", "Asked not to be contacted by your centre", "Not available for this ask", "Daily limit reached".

## 6. Business rules

**Scope and access**

- **BR-1 One route.** A centre's staff send budgeted messages to several or single donors only as broadcasts composed in OUT-01, from V1 also through the OUT-03, OUT-04 and DEF-08 flows that open it. Human contact through OUT-02's dialler and bot relay, and transactional messages owned by other features, stay outside [00 §5.1 MS-2].
- **BR-2 Roles and confirmations.**
  - (a) Composing, testing, submitting, releasing, pausing, resuming and cancelling own broadcasts, duplicating the centre's broadcasts and single-donor messages need a usable `centre_coordinator` or `centre_admin` assignment at the author's centre [00 §4.6 M35]. Outreach is a centre-level capability (ACC-07 BR-8: a broadcast's home scope is the centre), so an assignment limited to some sites gives it, but the Ask step (BR-5) offers such an author only the sites of that assignment.
  - (b) Approving, returning and rejecting need a usable whole-centre `centre_admin` assignment carrying the outreach approver designation set in ONB-04 (ONB-04 BR-15) [00 §4.4].
  - (c) Step-up (ACC-05) [00 §4.7 SG-4] is asked for "Schedule", "Send now", "Approve", "Resume", an emergency override request (BR-27) and a change to the approval rule (BR-20). "Submit for approval", "Return", "Reject", "Pause" and "Cancel" ask none, since a second person confirms the first and the others only stop or limit sending; single-donor messages ask none, being capped per author per day and audited (BR-28).
  - (d) Nobody authors, approves or sends a single-donor message for a request call-up whose request ACC-07 BR-19 (b) bars them from (requester, delegate, contact person by the same phone number, holder of a pledge on it): "Someone else must do this" [00 §4.7 SG-2].
- **BR-3 Gates.** New work ("New message", "Duplicate", submitting, releasing, approving, single-donor messages) is refused when the centre is not in `centre.active` ("Not available until your centre goes live", ACC-07 BR-17), when the capability policy excludes donor outreach for the facility type ("Your facility type cannot send donor messages", CTR-05; `OD-04` default) [00 §4.7 SG-7], or when the CFG-06 flag for OUT-01 is off in the centre's region (CTR-01 BR-11). A capability or flag withdrawn while broadcasts are pending, scheduled, sending or paused blocks their next transition and stage without moving them ([02 R-7]); the approval deadline and the latest send time keep running, so they end `expired` or, when sending, complete with the rest dropped as "Too late" (BR-16).

**What is sent**

- **BR-4 Kinds.** Each broadcast has one kind, which fixes purpose and budget class [02 §14.3], the opt-in and the NTF-02 purpose checked at send, and the approval deadline. Every kind also obeys STOP and the donor's channel choices (NTF-02; NTF-01 BR-14). The NTF-02 purposes are proposed to NTF-02 (Q-5).

| Kind (uz-Latn / ru, working) | Purpose | Budget class | Linked object | Ask | Opt-in and NTF-02 purpose at send | Approval deadline |
|---|---|---|---|---|---|---|
| Request call-up (so'rov bo'yicha chaqiruv / вызов доноров по запросу) | `request_alert` | Urgent request alerts | Required: a request whose responsible centre is the author's centre, in `request.active` or `request.partially_covered`, without the flag `stale` | Pledge to the request | Call-ups opt-in [00 §2.12 Opt-in]; "request alerts" | Call-up value of `broadcast.approval_timeout_hours` |
| Group call-up (guruh bo'yicha chaqiruv / вызов доноров по группе) | `recall` | Recall | None; from V1 a DEF-08 rare-donor call | Donate within `outreach.call_up_window_max_days` | Call-ups opt-in; "shortage appeals" | Call-up value |
| Recall (qayta taklif / повторное приглашение) | `recall` | Recall | None; from V1 an OUT-04 recall campaign | Donate within `outreach.ask_window_max_days` | "reminders" | Standard value |
| Information or invitation (ma'lumot yoki taklif / информация или приглашение) | `campaign` | Promotional | None; from V1 an event | Donate within `outreach.ask_window_max_days`, or information only | "news" | Standard value |
| Shortage appeal (V1) | `shortage_appeal` | Shortage appeals | Required: the centre's `shortage.active` declaration (OUT-03) | Donate while it lasts | "shortage appeals"; own-group opt-in donors exempt from caps (SHD-08) | Call-up value |

- **BR-5 Ask.**
  - (a) "Come and donate" names at least one donation type (SHD-03) enabled at every chosen site (ONB-05), at least one site in `site.active` (ONB-03) within the author's scope (BR-2 (a)), and a come-by date inside the kind's window, counted in calendar days from today in Asia/Tashkent. A window in which every chosen site is closed is blocked; partly closed windows warn (ONB-02 hours, ONB-03 closures, CFG-03 calendar).
  - (b) For chosen sites whose walk-in policy includes slots (ONB-05), S2 shows the free bookable capacity for the asked types in the window (SCH-01) and warns, without blocking, "No free slots in this window" when it is zero.
  - (c) A request call-up is a "Come and donate" ask that comes from the request and cannot be changed: the donation types follow its component (SHD-03), the come-by date and, for perishable requests, the time are its search-until (REQ-01 BR-13), and its visiting window (REQ-01 BR-14) is shown; the author chooses only the sites. The deep link opens the request in the donor portal or mini app (RSP-02, RSP-03), which shows the current responsible centre.
  - (d) "Information only" exists only for Information or invitation.

**Audience**

- **BR-6 Outreach scope.** A centre reaches only donors whose home location or valid temporary location (RSP-06) lies in the centre's region (its seat region, CTR-01 BR-11), whose own radius preference (RSP-06) includes one of the centre's sites in `site.active`, or who have the centre on their preferred-centre list (RSP-06). This is the location part of the call-up scope of DNR-09 BR-3 (c), whose opt-in and availability parts are BR-4 and BR-8 (f) here, and which DNR-09 checks again when an outreach card opens and at Call and Message; extending both to the second study or work location and to sites seated outside the centre's region is open (Q-11). Tashkent city and Toshkent viloyati are separate regions [03 §3].
- **BR-7 Criteria.** NTF-05's criteria and the centre's saved segments. At MVP: blood group and Rh with a filter on the confirmation levels of [01 §8.4]; region and district (SHD-01); the soft next-eligible date per donation type [02 §8.2] (RUL-02); last donation date; donation types given; the donor-status flags `lapsed` (`eligibility.lapsed_after_months` [01 §4.1]) and `first_time` [02 §8.1.1]; never donated (no verified donation); donated at this centre; availability (RSP-06); opt-ins. From V1: Kell and extended phenotype (DEF-02; Q-12), programme qualification (DEF-06), plasma retest due (DEF-04), rare registry (DEF-08) and event participation (SHD-07). Kell waits for V1 because DNR-09 BR-9 shows it only to `centre_physician`, `centre_nurse` and `centre_lab`, and a Kell-targeted call-up would disclose it to `centre_coordinator` through the Follow-up tab. Never offered: deferral codes, reasons or classes, laboratory results, adverse reactions, sanctions and reliability scores, identity documents (PRV-02).
  - (a) A call-up needs at least one blood-group or donation-type criterion.
  - (b) For a request call-up the group criterion starts as the request's accepted groups (any group for a replacement request, [02 §3.4] invariant 3) and may be narrowed, never widened.
  - (c) To select people, a criterion that reads health data (a group at a level above self-declared [01 §8.4], eligibility dates, last donation, donation types given, donated at this centre, `first_time`, `lapsed`) matches only donors with an active health-data consent (PRV-01; `OD-09` default). Donors without it are selected only by ordinary data: region and district, a self-declared group when the confirmation-level filter admits it, never donated, availability and opt-ins. BR-8 still removes anyone, whatever their consent.
- **BR-8 Automatic conditions.** At build time and again before every stage, OUT-01 removes donors who meet any condition below. When an input of these checks (consents, flags, account and binding states, eligibility, contact-log outcomes, the budget) cannot be read, the stage waits and nobody is sent unchecked (DNR-09 BR-20; NTF-01 BR-9). Donors are removed who:
  - (a) fall outside BR-6;
  - (b) lack the opt-in of BR-4, switched the kind's NTF-02 purpose off or every channel the broadcast may use, or sent STOP (NTF-02; NTF-01 BR-14);
  - (c) have an account in `account.suspended`, `account.banned`, `account.pending_deletion`, `account.deleted`, `account.deceased`, `account.merged`, `account.archived` or `account.pre_member` [02 §10.1] (NTF-01 BR-8), a reported or verified death flag (DNR-09 BR-21) [00 §5.1 MS-6], or no account at all (a centre-only or imported record, which never receives `personal` messages, NTF-01 BR-12);
  - (d) cannot be reached safely: for a `personal` broadcast, a phone binding other than `phone_verification.verified`, whatever the chat (NTF-01 BR-10; [02 §10.2.4] invariant 1); for a `public` broadcast, neither a `telegram_link.linked` chat nor a `phone_verification.verified` number, because OUT-01 sends no SMS to a `dormant` or `marked_foreign` number (stricter than NTF-01 BR-10, [00 §5.1 MS-8]);
  - (e) are in `donor_status.temporarily_deferred`, `donor_status.deferred_pending_review`, `donor_status.permanently_deferred` or `donor_status.age_limit_reached`, told or not, silently and without recording a reason (LCY-02 BR-9, BR-10; [02 §8.1.1]; [02 §8.1.2] invariant 5);
  - (f) for "Come and donate": have no asked type whose soft next-eligible date falls on or before the come-by date; are in `donor_status.self_deferred` (ELG-01 BR-15); have availability off or an "unavailable until" date after the come-by date (RSP-06); or already hold a plan dated on or before the come-by date: an appointment in `appointment.requested`, `appointment.booked`, `appointment.reminded` or `appointment.confirmed`, a walk-in intent in `walk_in_intent.declared` or `walk_in_intent.expected_today`, or a pledge visit in `pledge.pledged` or `pledge.confirmed` [02 §4], [02 §6];
  - (g) for request call-ups: are at `identity_level.level_0` or `identity_level.under_review` [00 §4.2], or carry the flag `account.restricted` blocking pledges [02 §10.1.1];
  - (h) carry this centre's do-not-contact flag (DNR-09 BR-24), for request call-ups too, although NTF-01 BR-9 lets `request_alert` messages through for RSP-05;
  - (i) received outreach contact from this centre within `staff_record.repeat_contact_warning_hours` (DNR-09 BR-32), while "Skip donors we contacted recently" is on (default);
  - (j) for request call-ups: already pledged to the request or already received a request alert or an OUT-01 message about it;
  - (k) have a contact entry at this centre with the outcome "Call back on DATE" or "Unavailable until DATE" whose date is later than today (DNR-09 BR-28).
- **BR-9 Audience bound.** On entry to `broadcast.scheduled` the donors then qualifying are frozen as an upper bound; later evaluations only remove, so a broadcast never reaches more people than its approver saw (proposed to NTF-05, Q-2). The bound is never shown to staff and is deleted when the broadcast reaches `completed`, `cancelled` or `expired` (BR-34).
- **BR-10 Forecast.** S2, S3 and S4 show "Will receive" (now or after quiet hours), "Exempt from caps", "In digest", "Capped", "Excluded by your choices" (BR-8 (i), SMS turned off) and "Not reachable" (every other cause, never broken down), each with its computation time. Counts follow GMA-03 BR-16: a count c with 0 < c < `disclosure.min_cell_size_count` (K) shows "fewer than K"; where a total is shown with exactly one suppressed bucket, the next smallest bucket shows "Hidden". Planned recipients are the first three buckets; approval thresholds (BR-19, BR-20) use the exact number, which staff never see below K.
- **BR-11 Overlap.** The composer shows how many planned recipients are also planned in the centre's broadcasts that are scheduled, sending or paused within `outreach.overlap_window_days`, under BR-10's suppression; SHD-08 and BR-8 (i) still decide who receives, and NTF-01 delivers one broadcast to one account once (NTF-01 BR-4).

**Message**

- **BR-12 Templates.** Only active CFG-05 versions of the NTF-03 outreach keys registered for the kind are offered, in class `public` or `personal`; `health` templates are never offered. A broadcast whose audience uses any blood-group, phenotype, eligibility or programme criterion is recorded and routed as `personal` at least [00 §5.1 MS-1]. The version active on entry to `scheduled` renders every stage (CFG-05 BR-2).
- **BR-13 Content.** No template or free text states or implies the recipient's own blood group, eligibility, deferral, results or health; a message may name the groups and donation types needed and invite ([00 §5.1]; [01 §8.3] N-01, N-08; Health Law 265-I Art. 45). Request call-ups never carry a patient's name, photo, diagnosis or ward, and the author ticks "This message names no patient and no diagnosis" (PRV-05). Optional free text has at most `outreach.free_text_max_chars` per language and, when used, is written in uz-Latn and ru; uz-Cyrl is derived by LOC-02 and the author confirms its preview. Free text passes CFG-05 BR-5 and BR-8 to BR-11: blocked terms (health and test terms, card numbers, money wording such as "transport money") stop submission; discouraged terms (emotive phrases [00 §5.6 WR-10]) need an acknowledgement shown to the approver; typed links, phone numbers and handles are refused unless on `loc.contact_allowlist` (the official handles, LOC-01), since the centre's phone and links come only from variables (ONB-02, deep links). Messages address the recipient by given name only [00 §5.6 WR-9].
- **BR-14 SMS.**
  - (a) SMS is the fallback for recipients without a usable linked chat (NTF-01 BR-19), only while `sms.budgeted_fallback.<budget class>` is on (CFG-05 BR-21) and the author has not turned SMS off. At worst-case variable length each Latin text fits `sms.max_segments.budgeted_gsm7_count` in GSM-7 and each Cyrillic text `sms.max_segments.budgeted_ucs2_count` in UCS-2 (CFG-05 BR-8, BR-9).
  - (b) Optional SMS free text, at most `outreach.sms_free_text_max_chars`, is entered in uz-Latn and ru like BR-13's free text. Its Latin variants must pass GSM-7: "Make SMS-safe" replaces ʻ, ʼ and curly quotes with ' and romanises Russian, and the author confirms the result. Its Cyrillic variants, derived at render time (LOC-02), are counted against the UCS-2 limit. Cyrillic SMS go only to recipients whose `sms_letters` is `cyrillic` [00 §5.1 MS-4].
  - (c) No SMS goes to a landline or to a number outside +998 that is not on `channel.sms_international_allowlist` (NTF-01 BR-24); such donors are reached by Telegram only.
  - (d) Segments count on the author's centre line (CFG-05 BR-25). At the cap budgeted SMS stop and Telegram continues (CFG-05 BR-26); SMS-only recipients then count as "Not reachable". S2 shows the SMS forecast in segments by encoding, with its cost in so'm at OPS-02's prices (OPS-02 BR-8, BR-9), against the line's remaining monthly segments.
- **BR-15 Channels and links.** NTF-01's cascade delivers: the donor bot for a `telegram_link.linked` chat with the official-handle footer (BOT-01, CFG-05 BR-19), SMS under BR-14, email only while `channel.email_enabled` is on, and the inbox from V1 (NTF-04). The SMS sender is the one ONB-05 BR-32 selects. Every bot and SMS text carries a deep link with NTF-01's opaque message reference (NTF-01 BR-22; CFG-05 BR-5): for "Come and donate", to booking (APT-02) or a walk-in intent (APT-07) as each chosen site's walk-in policy decides (ONB-05), through a chooser of the chosen sites when there are several; for request call-ups, to the request (RSP-02, RSP-03); for information only, to the centre page (PUB-03). The link opens its target only behind sign-in, mini-app launch data or the linked chat and shows nothing by itself.

**Timing and delivery**

- **BR-16 Schedule.** "Send now", "As soon as approved" (when approval is needed) or a time up to `outreach.schedule_ahead_max_days` ahead, in Asia/Tashkent [02 R-5]; an approved broadcast whose time has already passed is sent at approval. The latest send time defaults to `broadcast.latest_send_hours` after the send time; the author may set it earlier, and for "Come and donate" it may not fall after the latest closing time of the chosen sites on the come-by date (ONB-02 hours) or after a perishable request's search-until time; a send time after that limit is refused. Quiet hours hold budgeted messages (CFG-05 BR-23, including its dated Ramadan exception), and the timing panel shows the window in force on the send date. A recipient whose message has not left by the latest send time is dropped as "Too late"; a sending broadcast whose remaining recipients are all delivered, failed or dropped completes.
- **BR-17 Stages.** NTF-05 stages delivery by `broadcast.first_stage_percent` and `broadcast.stage_interval_minutes` with at least one recipient in the first stage; authors cannot change them. A single-donor message has one stage.
- **BR-18 Test send.** A segment broadcast cannot be submitted or released without a test send made after the last change to its content: kind, linked object, ask, template, free text, SMS free text or channels; audience and timing changes need no new test. Tests go to the author's own verified number or linked chat and to chosen members of the centre's NTF-05 seed list (Q-14) whose number is `phone_verification.verified` or whose chat is `telegram_link.linked`; dormant or foreign-marked members are skipped. Tests start with "TEST", use a synthetic given name (CFG-05 BR-12), sit outside the contact budget, count on the platform line and stop at `messaging.test_send_daily_limit_count` per author per day (CFG-05 BR-13, BR-25). Their links open the target but never attribute a response.

**Approval**

- **BR-19 When approval is needed.** A segment broadcast needs an approver when the centre's rule says so (BR-20) and in any case when planned recipients reach `broadcast.two_person_recipient_threshold_count` (proposed to NTF-05, Q-1), when an emergency override is requested (BR-27), or, from V1, when the shortage declaration (OUT-03) or recall campaign (OUT-04) that created it requires it. S2 lists every reason that applies. The need is evaluated at submission and again at "Schedule" or "Send now" from the live forecast; if it has become necessary, the release is refused with the reason and "Submit for approval" is offered. Single-donor messages never need approval.
- **BR-20 Centre approval rule.**
  - (a) `outreach.approval_mode` is "Every broadcast", "Above thresholds" (default) or "Only when the platform requires it". Under "Above thresholds" approval is needed when planned recipients reach `outreach.approval_recipient_threshold_count` (1 to `broadcast.two_person_recipient_threshold_count`), when the SMS forecast reaches `outreach.approval_sms_share_percent` of the centre line's remaining monthly segments, or when the kind is listed in `outreach.approval_kinds`.
  - (b) A `centre_admin` edits the rule in S5 with step-up. Loosening means any change after which some broadcast would need approval less often: a mode further down the list above, a higher threshold or share, or a kind removed from `outreach.approval_kinds`; a change that mixes loosening and tightening counts as loosening. Tightening applies at once; loosening applies after `outreach.rule_loosening_delay_hours`, may be withdrawn meanwhile, and every other `centre_admin` is told at once and again when it takes effect.
  - (c) A broadcast is judged under the rule in force when it is submitted or released; a later change never affects broadcasts already released.
- **BR-21 Approvers.** The approver holds, at the moment the decision commits, a usable whole-centre `centre_admin` assignment with the outreach approver designation, is not the author and confirms with step-up; the approval covers exactly the version shown (ACC-07 BR-21; [00 §4.7 SG-3]). A change of assignment or designation since S3 loaded refuses with "Your access changed" [00 §4.7 SG-6]. All eligible approvers get the Task; the first committed decision wins and the others see "Already decided" [02 R-4]. Without an eligible approver the item waits with "No second approver available" and every `centre_admin` gets a Task to set one (ONB-04 BR-15, BR-17); when the author is the only usable `centre_admin`, the Task says a second administrator must be invited, and a sole `centre_admin` without the designation is told to request it from `platform_admin` (ONB-04 BR-15 (c)).
- **BR-22 Decisions.** "Approve" → `scheduled`. "Return with comments" (10-500 characters, optional code) → `draft`. "Reject" with a CFG-07 `broadcast_stop` code (`audience_too_broad`, `wrong_purpose_or_template`, `timing_or_budget`, `wording_needs_changes`, or `other` with 10-500 characters) → `rejected`. Undecided at `broadcast.approval_timeout_hours` after the submission → `expired` (`approval_deadline_passed`); undecided at the latest send time → `expired` (`latest_send_time_passed`). Each submission starts its own deadline. The author may withdraw (`withdrawn_by_author`). The author is told of each outcome.
- **BR-23 No edits after release.** From `scheduled` on, content, audience, channels and timing are fixed. Any outreach staff member may "Duplicate" a broadcast of the centre and becomes the author of the copy; the copy re-checks every rule, a linked object that is no longer valid is cleared, and the test and approval rules apply again. The author and approvers also see "Duplicate and edit" on a pending or scheduled broadcast, which after a confirmation cancels the original (`withdrawn_by_author`); a sending broadcast is only copied, and BR-8 (i) and, for request call-ups, BR-8 (j) keep the copy from reaching people already messaged.

**Control and linked objects**

- **BR-24 Pause, resume, cancel.** The author and every approver may pause (`paused_by_staff`), resume (with step-up) or cancel between stages; delivered messages stay delivered. A cancel by the author records `withdrawn_by_author`; a cancel by an approver records `audience_too_broad`, `wrong_purpose_or_template`, `timing_or_budget`, `wording_needs_changes` or `other` with 10-500 characters. The system pauses on a channel outage and at the failure threshold and resumes only outage pauses (OPS-02 BR-4, BR-5). It also pauses (proposed, Q-4) when opt-outs (STOP, or the kind's NTF-02 purpose switched off) and SAF-02 reports made by a stage's recipients before the next stage is due reach `outreach.negative_reaction_pause_percent` of at least `delivery.broadcast_pause_min_attempts_count` attempts; such a pause is resumed only by an approver other than the author.
- **BR-25 Linked request.**
  - (a) A request call-up → `cancelled` (`linked_object_ended`) as soon as its request leaves the live states for `request.fulfilled`, `request.expired`, `request.closed` or `request.cancelled` ([02 §3.4] invariant 8), whatever its own state before `completed`.
  - (b) While the request is `request.covered`, carries the flag `stale`, or is back in `request.pending_moderation` after a material change ([02 §3.4] invariant 6), the call-up stops recruiting as RSP-05's fan-out does [02 §3.1]: a sending one pauses (proposed, Q-3, `linked_request_not_recruiting`), a scheduled one stays `scheduled` past its send time, and a pending one cannot be approved. It resumes or starts by itself when the request is again `request.active` or `request.partially_covered` without `stale`, before the latest send time. After a material change it does so only if the accepted groups and the component are unchanged; otherwise it stays held with "The request changed: cancel and compose a new message", and resume is not offered.
  - (c) A transfer to another centre (TRS-02) → `cancelled` (`linked_request_transferred`, proposed, Q-3), because its sites and SMS line belong to the old centre; the author and approvers are told, and only the new responsible centre may compose request call-ups for the request.
  - (d) While the CFG-06 request fan-out or pledging switch is off, request call-ups neither start nor send further stages and continue where they were when it is back on ([02 R-7]; [02 §14.3.2] invariant 5; NTF-01 BR-17).
  - (e) The flags `hidden_from_public` and `on_hold` do not stop a call-up, since the request keeps working through the centre [02 §3.1]; the message never carries the story or the patient, and the deep link opens the request only after sign-in, never a public card (proposed to RSP-02).
- **BR-26 Centre and site events.** When the centre enters `centre.suspended` or `centre.closed`, its broadcasts not yet completed → `cancelled` (reason group `centre_unavailable`, [02 §15.4]). When a chosen site leaves `site.active`, the author and approvers are told, with Pause and Cancel at hand. When no chosen site of a "Come and donate" broadcast is in `site.active` any more, a sending broadcast pauses before its next stage and a scheduled one stays `scheduled` (proposed, Q-3, `sites_unavailable`) until a chosen site is active again or the latest send time passes.
- **BR-27 Emergency override.** Offered only on a request call-up whose request carries the flag `request.urgent` [02 §3.1] (REQ-01) and, from V1, under OUT-03 and CNT-05 rules. The author names the groups, which must be among the request's accepted groups, and a reason of 20-500 characters, with step-up; approval by an approver other than the author is always required, and that `centre_admin` is the invoker [00 §4.7 SG-12] (ACC-07 BR-22). The override lifts the SHD-08 class cap and all-classes ceiling for this broadcast's recipients of the named groups only; it never lifts opt-ins, preferences, quiet hours, BR-8 (a) to (k) or the centre's SMS cap. Every `platform_admin` and `super_admin` is told, and SHD-08 records it in its override log for `platform_admin`'s review afterwards (proposed to SHD-08, Q-8). A centre may use `outreach.emergency_override_monthly_max_count` overrides per calendar month; beyond that the composer answers "Ask the platform administrator", who may act through NTF-05.
- **BR-28 Single-donor message.**
  - (a) From a DNR-09 outreach card opened from an OUT-02 list or from the Follow-up tab (BR-30), a `centre_coordinator` or `centre_admin` sends one templated message to one donor: a request call-up when the card has a request context, otherwise a group call-up, since outreach cards open only for call-ups (DNR-09 BR-3 (b)). The ask is copied from the context, the request or the originating broadcast's types, sites and come-by date, which the author may change within BR-5.
  - (b) OUT-01 re-checks the call-up scope (DNR-09 BR-3), the contact route (DNR-09 BR-12) and BR-8 except (i), shows the SHD-08 budget state and the repeat-contact warning ("Message anyway" needs a tick, DNR-09 BR-32), and refuses with: "Capped: call instead" (OUT-02 dialler); "Outside your centre's call-up scope"; "No reachable route"; "Asked not to be contacted by your centre" (BR-8 (h)); "Not available for this ask" for every other cause of BR-8, never naming it; "Daily limit reached" beyond `outreach.single_messages_daily_max_count` per author per calendar day.
  - (c) No test, approval, staging or step-up applies. The message is a broadcast of one recipient: `draft → scheduled → sending` in one commit, then `completed` once delivered, failed or dropped; quiet hours hold it.

**Results and records**

- **BR-29 OUT-02 lists.** A list sent from OUT-02 becomes an ad-hoc audience with its request linked; BR-6 to BR-8 apply to each member, and removed members are counted, never named. Members without an account (centre-only or imported records) count as "Not reachable" (BR-8 (c)) and are called through OUT-02. Cap-exhausted matches show as "Capped" with "Call them from the list" (OUT-02) and, for an urgent request, the override of BR-27.
- **BR-30 Responses and follow-up.**
  - (a) A booking (APT-02), walk-in intent (APT-07) or pledge (RSP-03) completed in the flow a message's deep link opened, at a site of the author's centre or on the linked request, within `broadcast.response_window_days` after that message was delivered to the donor, is attributed once, to the latest broadcast whose link the donor used ([02 §14.3.2] invariant 8; Q-13); later changes or cancellations do not re-attribute it. An arrival is an attributed responder's check-in at the author's centre (DNR-01) within the same window; a donation is one recorded at that visit (DNR-04).
  - (b) S4 shows responses by type, arrivals, donations, link opens as one aggregate, opt-outs and SAF-02 reports, all under BR-10's suppression.
  - (c) For call-up kinds only, the Follow-up tab lists delivered and failed recipients with a response status of "No response", "Booked", "Planned visit", "Pledged" or "Arrived", never a visit outcome. Each row opens the DNR-09 outreach card with Call (OUT-02) and Message (BR-28), counted under DNR-09 BR-5's view caps. Rows of a public figure or a staff member show initials, as DNR-09 BR-26 sets for OUT-02 lists (proposed to DNR-09, Q-9). Suppressed people are never listed. Nothing in OUT-01 can be exported or printed [00 §4.7 SG-8].
- **BR-31 Contact log.** For each recipient whose message was delivered or finally failed, OUT-01 writes one automatic DNR-09 entry (template key, class, budget class, channel, delivery status) and a linked entry when a response is attributed (DNR-09 BR-30, BR-31); suppressed people get none. Delivered messages count as outreach contact under DNR-09 BR-32.
- **BR-32 Visibility.** Drafts and pending items are visible to the centre's `centre_coordinator` and `centre_admin` holders; from `scheduled` on also to `centre_moderator` and `centre_inventory`, and from V1 to the region's `regional_coordinator`. Staff see who is in an audience only through BR-30's Follow-up tab.
- **BR-33 Audit.** Every transition, edit, test send, decision, override, rule change, system pause, hold or cancellation with its cause, refused release, follow-up open and single-donor message is audited with actor, role, scope, channel, reason and time ([02 R-2]; [00 §4.7 SG-13]; PRV-03). A broadcast's audit entry holds its audience definition and counts, never the people.
- **BR-34 Retention.** `broadcast.archive_after_days` after `completed`, recipient-level delivery and attribution records are reduced to aggregates and the broadcast becomes `archived` (PRV-04). The same reduction applies to `cancelled` and `expired` broadcasts that delivered messages, counted from their end state, which stays terminal ([02 §14.3.1]; proposed to PRV-04). The audience bound is deleted when the broadcast reaches `completed`, `cancelled` or `expired`. Drafts, pending and rejected items hold only a reference to their audience source. Audit and DNR-09 entries keep their own retention.

**Configurable parameters.** Names marked (proposed) are proposed for [00 §7]; platform values are registered in CFG-05 (CFG-05 BR-28) and changed under its maker and checker; centre values are edited in S5.

| Parameter | Default | Who can change |
|---|---|---|
| `outreach.approval_mode` (proposed) | Above thresholds | `centre_admin` (S5) |
| `outreach.approval_recipient_threshold_count` (proposed) | 200 | `centre_admin`, from 1 to `broadcast.two_person_recipient_threshold_count` |
| `outreach.approval_sms_share_percent` (proposed) | 20 | `centre_admin`, 1 to 100 |
| `outreach.approval_kinds` (proposed) | Information or invitation | `centre_admin` |
| `broadcast.two_person_recipient_threshold_count` (proposed to NTF-05) | 500 | `platform_admin` |
| `outreach.rule_loosening_delay_hours` (proposed) | 24 | `platform_admin` |
| `outreach.call_up_window_max_days`; `outreach.ask_window_max_days` (proposed) | 7; 30 | `platform_admin` |
| `outreach.schedule_ahead_max_days` (proposed) | 30 | `platform_admin` |
| `outreach.overlap_window_days` (proposed) | 7 | `platform_admin` |
| `outreach.free_text_max_chars`; `outreach.sms_free_text_max_chars` (proposed) | 400; 60 | `platform_admin` |
| `outreach.single_messages_daily_max_count` (proposed) | 30 per author | `platform_admin` |
| `outreach.negative_reaction_pause_percent` (proposed) | 2 | `platform_admin` |
| `outreach.emergency_override_monthly_max_count` (proposed) | 2 per centre | `platform_admin` |
| `disclosure.min_cell_size_count` (K) | GMA-03 section 6 | As GMA-03; OUT-01 never uses a lower value |
| `broadcast.approval_timeout_hours`, `.first_stage_percent`, `.stage_interval_minutes`, `.latest_send_hours`, `.response_window_days`, `.archive_after_days` | [02 §16.12] | NTF-05 |
| `contact_budget.*`, `quiet_hours.*`, `sms.budgeted_fallback.<budget class>`, `sms.max_segments.*`, `sms_budget.*`, `messaging.test_send_daily_limit_count`, `channel.email_enabled`, `channel.sms_international_allowlist` | CFG-05 section 6 | `platform_admin` (CFG-05) |
| `staff_record.repeat_contact_warning_hours` | DNR-09 section 6 | As DNR-09 |
| `delivery.broadcast_pause_failure_percent`, `.broadcast_pause_min_attempts_count` | OPS-02 section 6 | `platform_admin` (OPS-02) |
| `eligibility.lapsed_after_months` | [01 §4.1] (CNF-19) | Rule profile (RUL-01) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Broadcast ID; centre | System ID; CTR-01 reference | Yes | Author's working centre | Not personal; outreach staff, read roles from `scheduled` (BR-32) |
| Author; approver | Staff account references | Author yes; approver when approved | Usable assignment at action time (BR-2, BR-21) | Staff personal data; names shown inside the centre |
| Kind; purpose; budget class; NTF-02 purpose | Enumerations | Yes | BR-4; all but the kind derived | — |
| Linked object | Request at MVP; from V1 shortage, recall campaign, rare-donor call, event | By kind | BR-4, BR-25 | Request short code only, never patient data |
| Ask | "Come and donate" or "Information only" | Yes | BR-5 | — |
| Donation types; sites | SHD-03 list; ONB-03 list | For "Come and donate" | Enabled at every chosen site; at least one site in `site.active` inside the author's scope; request call-ups: types from the component | — |
| Come-by date | Date DD.MM.YYYY, with a time for perishable requests | For "Come and donate" | Today to the kind's window; request call-ups: the request's search-until | — |
| Audience source | Saved segment ID and version, ad-hoc criteria, OUT-02 list reference, or one donor | Yes | NTF-05; BR-6, BR-7 | Criteria are definitions, not personal data; people never shown except under BR-30 |
| Skip recent contacts | Yes/no | Yes | Default yes | — |
| Forecast | Counts per bucket, overlap count, free capacity, with computation time | System | BR-10, BR-11 suppression | Aggregates |
| Audience bound | Set of donor references | System | Frozen at `scheduled` (BR-9); deleted at the end state | Personal data; never displayed |
| Template | NTF-03 key and CFG-05 version | Yes | Active, registered for the kind, `public` or `personal` | — |
| Free text | Text per locale: uz-Latn and ru typed, uz-Cyrl derived | No | ≤ `outreach.free_text_max_chars` per locale; CFG-05 checks; Cyrillic preview confirmed | Must contain no personal data; audited |
| SMS free text | Text per locale: GSM-7 Latin variants confirmed, Cyrillic derived | No | ≤ `outreach.sms_free_text_max_chars`; BR-14 | As free text |
| Declarations | "No patient and no diagnosis"; discouraged-term acknowledgements | Request call-ups; when flagged | BR-13 | Shown to the approver |
| Channels | Bot (always), SMS fallback on or off, email where switched on, inbox from V1 | Yes | BR-14, BR-15 | — |
| Send mode and time; latest send time | "Send now", "As soon as approved" or a date-time; date-time, Asia/Tashkent | Yes | BR-16 | — |
| Test sends | Time, channel, number of seed members, content version | Before release | BR-18 | Seed destinations masked |
| Approval need | List of reasons | System | BR-19, BR-20 | — |
| Decision | Approve, return, reject; comment 10-500 characters; CFG-07 code | On decision | BR-22 | Author and approvers |
| Stop reason | CFG-07 `broadcast_stop` code or cascade reason group; text of 10-500 characters for `other` | On cancel, pause or expiry | BR-22, BR-24 to BR-26 | Staff only; codes marked [staff] in CFG-07 |
| Emergency override | Groups, reason 20-500 characters, requester, invoker | No | BR-27 | Audited; platform roles told |
| State; stage progress | `broadcast.*`; stage number and counts | System | [02 §14.3] | — |
| Message references | NTF-01 opaque reference per recipient | System | NTF-01 BR-22 | Personal data until BR-34 |
| Response records | Message reference, type (booking, intent, pledge), time, site; arrival and donation markers | System | BR-30 | Personal data until BR-34; per person only in Follow-up, without visit outcome |
| Results | Delivered, failed, too late, capped, SMS segments by encoding and cost, responses by type, arrivals, donations, link opens, opt-outs, reports | System | BR-10, BR-30 | Aggregates |
| Follow-up rows | Donor reference, delivery status, response status | Call-up kinds | BR-30 | Personal data, through the DNR-09 outreach card |
| Approval rule (S5) | Mode, thresholds, kinds, effective time, changed by | Yes | BR-20 | Centre staff |

**Reference data and seeds.** NTF-03 outreach keys per kind with seeded version-1 texts in uz-Latn, uz-Cyrl and ru (CFG-05 seed); NTF-05 standard segments, proposed seeds: "Rh-negative, can donate within 7 days", "Group O, can donate within 7 days", "Lapsed donors", "Can give a second donation" and "Registered, never donated"; the CFG-07 `broadcast_stop` codes and the proposed codes of Q-3 and Q-4; CFG-05 values and the OUT-01 values it registers; GMA-03's `disclosure.min_cell_size_count`; SHD-01 geography; SHD-03 donation types; ONB-02, ONB-03 and ONB-05 site data; SCH-01 capacity; the CFG-03 calendar. Kind labels are seeded through LOC-01's file process until CFG-04 (V1) takes over.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Double click on "Schedule" or "Approve" | One transition per version; the second click sees the new state |
| E-2 | The author withdraws while an approver approves | First committed wins; the other gets "This is no longer possible" with the current state [02 R-4] |
| E-3 | Two approvers decide at once | First wins; the second sees "Already decided by NAME at HH:MM" (BR-21) |
| E-4 | The author's assignment ends | Their drafts stay visible to outreach staff and any `centre_admin` may discard or duplicate them; pending items stay decidable; released broadcasts are controlled by approvers (BR-24) |
| E-5 | No eligible approver, or the author is the only one | Waits with "No second approver available"; Tasks (BR-21); `expired` at the deadline |
| E-6 | Approval needed for a call-up late in the evening | The call-up deadline runs; quiet hours would hold delivery anyway; after expiry the author duplicates it in the morning, and urgent requests go to OUT-02 calls |
| E-7 | Audience empty at send time | Completes with zero deliveries; author told |
| E-8 | More donors match after release | Not added (BR-9); a new broadcast is needed |
| E-9 | A donor is in two of the centre's broadcasts | Overlap warning (BR-11); SHD-08 caps, the all-classes ceiling and BR-8 (i) decide |
| E-10 | Another centre messaged the donor yesterday | SHD-08 counts per donor across centres; the donor may be "Capped"; staff never learn which centre |
| E-11 | Linked request ends, is covered, stale or back in moderation, or is transferred | BR-25 |
| E-12 | Centre suspended or closed; a chosen site closes | BR-26 |
| E-13 | Capability withdrawn or regional flag off during sending | Next stages blocked; "Too late" drops at the latest send time; completes (BR-3, BR-16) |
| E-14 | Request fan-out or pledging switched off | Request call-ups hold and continue when switched on before the latest send time (BR-25 (d)) |
| E-15 | Telegram bot down, or every SMS gateway down | Group call-ups, recalls and information broadcasts pause before the next stage, and those reaching their send time stay `scheduled`; request call-ups continue on the remaining channel and pause only when both are down; outage pauses resume by themselves (OPS-02 BR-4, BR-5) |
| E-16 | Failure threshold, or a spike of opt-outs and reports | Pause; resume rules of BR-24 |
| E-17 | Centre SMS cap reached mid-send | Telegram continues; SMS-only recipients "Not reachable"; `centre_coordinator` and `centre_admin` holders told (CFG-05 BR-26); ONB-05 offers a cap request (ONB-05 BR-32) |
| E-18 | Template rolled back or suspended after release | The pinned version renders (BR-12); CFG-05 BR-17 tells the author, who may pause or cancel |
| E-19 | Template retired while still a draft | "Template no longer available"; choose another and test again |
| E-20 | "Send now" just before quiet hours | Messages not yet left wait until `quiet_hours.end_time`; past the latest send time they drop as "Too late" (BR-16) |
| E-21 | Donor deferred after release, told or not | Dropped silently at the next stage; no entry, no reason, counted only in "Not reachable" (BR-8 (e)) |
| E-22 | Donor reported deceased, deleted or merged during sending | Dropped at once [00 §5.1 MS-6]; waiting messages suppressed (NTF-01 BR-8, BR-9) |
| E-23 | Binding becomes `dormant` or `marked_foreign`, or the chat link breaks, which makes the binding `dormant` [02 §10.2.2] | Nothing more from a `personal` broadcast on any channel until re-verification; a `public` broadcast reaches a linked chat only; no SMS to such numbers (BR-8 (d)) |
| E-24 | Shared or reissued phone [03 U5] | Bodies carry no health content; unverified bindings excluded (BR-8 (d)) |
| E-25 | Donor reads uz-Cyrl with `sms_letters` set to `latin` | Bot in Cyrillic from the confirmed derivation; SMS in GSM-7 Latin |
| E-26 | Karakalpak or donor English locale before V1 | LOC-01 fallback language (LOC-04) |
| E-27 | Temporary location expires before the stage | Dropped (BR-6) |
| E-28 | A centre coordinator tries to bypass approval with many single-donor messages | Daily cap; each one audited and listed in S1 as "One donor" |
| E-29 | Free text contains a number, link, card number, money or health wording | Refused or blocked (BR-13); patient names cannot be detected automatically, so the declaration, the approver and donors' reports (SAF-02, TRS-01) apply |
| E-30 | A hijacked `centre_admin` loosens the rule | Delay and notices (BR-20); any approver can cancel; everything audited |
| E-31 | Override on a non-urgent request, or above the monthly limit | Not offered, or refused with "Ask the platform administrator" (BR-27) |
| E-32 | Single-donor message to a capped donor, a donor outside scope, without a route or asked not to be contacted | "Capped: call instead", "Outside your centre's call-up scope", "No reachable route", "Asked not to be contacted by your centre" (BR-28) |
| E-33 | Response through a link after the window, or through links of two broadcasts | Not attributed; otherwise the latest used link wins (BR-30) |
| E-34 | Check-in recorded on paper and back-entered later | Counted as an arrival by its original time when inside the window [00 §5.3 DP-6, DP-9] |
| E-35 | A responder later deletes their account | Counts stay as aggregates; the follow-up row disappears (ACC-06) |
| E-36 | Platform unavailable at the send time | Waits; past the latest send time → `expired` and the author is told (OPS-02) |
| E-37 | Clock or time zone differences on staff devices | Server time in Asia/Tashkent decides [02 R-5] |
| E-38 | Cyrillic letters or ʻ in the Latin SMS free text | Blocked with "Make SMS-safe" (CFG-05 BR-8) |
| E-39 | A recipient forwards the message to a Telegram group | The link opens its target for anyone only after sign-in and reveals nothing by itself (NTF-01 BR-22); a response counts only when the responding account owns the message reference; the content carries no personal data (BR-13, BR-30) |
| E-40 | Consents, flags, account states, eligibility, contact-log outcomes or the budget cannot be read at a stage | The stage waits; nobody is sent unchecked; past the latest send time the rest drop as "Too late" (BR-8, BR-16) |
| E-41 | The linked request returns to `request.pending_moderation` after a material change, or gets the flag `stale` | Held or paused; resumes by itself when it recruits again; changed accepted groups or component keep it held with "The request changed" (BR-25 (b)) |
| E-42 | The linked request is transferred (TRS-02) | `cancelled` (`linked_request_transferred`); the new responsible centre composes its own (BR-25 (c)) |
| E-43 | The linked request becomes `hidden_from_public` | Continues; the link opens the request only after sign-in, never a public card (BR-25 (e)) |
| E-44 | A donor opens a link after the request ended or the broadcast was cancelled | The target shows its current state ("no longer active"); no pledge; nothing attributed [02 R-4] |
| E-45 | Pledging switched off during a request call-up | Holds like the fan-out switch (BR-25 (d)) |
| E-46 | Every chosen site leaves `site.active` while a broadcast is scheduled or sending | Held or paused (`sites_unavailable`); continues if a site reopens before the latest send time (BR-26) |
| E-47 | An author whose assignment covers only some sites composes | Only those sites in the ask; the broadcast stays centre-wide in S1 (BR-2 (a)) |
| E-48 | The author or approver is the request's requester, delegate or contact person, or holds a pledge on it | "Someone else must do this" (BR-2 (d); ACC-07 BR-19 (b)) |
| E-49 | The approver's designation or assignment ends while S3 is open | "Your access changed" at commit; the item stays pending for others (BR-21) |
| E-50 | Two windows edit the same draft | The later save is refused with "This draft changed in another window; reload" [02 R-4]; nothing is merged silently |
| E-51 | The approval rule tightens after a broadcast was released without approval | The released broadcast continues; only later submissions and releases follow the new rule (BR-20 (c)) |
| E-52 | The forecast crosses an approval threshold between composing and "Schedule" | Release refused with the reason; "Submit for approval" offered (BR-19) |
| E-53 | OUT-02 list members without an account (centre-only or imported records) | "Not reachable"; staff call them through OUT-02 (BR-8 (c), BR-29) |
| E-54 | An OUT-02 list made of cap-exhausted matches | Mostly "Capped"; the composer points to the dialler and, for an urgent request, to BR-27 (BR-29) |
| E-55 | Binding `dormant` but chat linked | `personal` broadcasts skip the donor; `public` ones reach the chat only (BR-8 (d)) |
| E-56 | Number outside +998 not on the SMS allowlist, or a landline | Telegram only; without a linked chat "Not reachable" (BR-14 (c)) |
| E-57 | A donor withdraws the health-data consent after release | Health-data criteria stop matching; dropped silently at the next stage (BR-7 (c)) |
| E-58 | A donor near the centre only through a study or work location | Not reached until Q-11 extends the scope (BR-6) |
| E-59 | A donor already has a booking, intent or pledge visit before the come-by date | Removed from "Come and donate" asks (BR-8 (f)) |
| E-60 | A contact entry "Call back on DATE" or "Unavailable until DATE" | Excluded from this centre's broadcasts until that date; other centres unaffected (BR-8 (k)) |
| E-61 | A public figure or a staff member in the Follow-up list | Initials; opening the card records its purpose automatically (BR-30 (c); DNR-09 BR-26) |
| E-62 | DNR-09 view cap reached while working the Follow-up tab | "View limit reached — ask your centre admin" (DNR-09 BR-5); the list stays readable |
| E-63 | RSP-05's fan-out and a request call-up for the same request run at once | BR-8 (j) before every stage; SHD-08's urgent-request cap limits a double ask; the symmetric rule for RSP-05 is proposed (Q-15) |
| E-64 | A recipient writes text to the bot, or replies STOP by SMS | No conversation in OUT-01: the bot's standard reply applies (BOT-01); STOP is handled by NTF-02 and counted as an opt-out (BR-24) |
| E-65 | A Kell-negative call-up wanted at MVP | Not offered (BR-7); group criteria only |
| E-66 | A booking through the link at another centre's site | Not attributed (BR-30 (a)) |
| E-67 | A latest send time after the come-by date's closing time | Refused (BR-16) |
| E-68 | Two coordinators compose request call-ups for the same request | Overlap warning; BR-8 (j) means nobody receives both |
| E-69 | A seed member books through a test link | Allowed; never attributed (BR-18) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Compose, test, submit | Saves shown only when confirmed (DP-1); the forecast shows its computation time | Not possible from that device; drafts are kept by the platform and can be continued from a phone on mobile data | Urgent asks by phone through the centre's own routine from its donor account cards (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17), outside Bedonor; Bedonor prints no call list ([00 §4.7 SG-8]; DP-5) | Calls made that way are entered in the DNR-09 contact log as "entered from paper" with the original time (DP-6, DP-9) |
| Approve, return, reject | Step-up code by Telegram with SMS fallback (ACC-05); shown as done only when committed | Waits; the deadline keeps running; the staff-bot notice still arrives on mobile data (DP-4) | Not accepted on paper | Decided online; an expired item is duplicated |
| Single-donor message | Shown as sent only when committed | Not possible | A phone call as above | Contact entry entered from paper |
| Sending, pause, cancel | Delivery runs on the platform whatever the centre's connection | Centre offline: sending continues as released. Platform unavailable: scheduled items wait, then expire (E-36) | None needed for delivery | The author reviews expired items after recovery |
| Follow-up and calls | List and cards load slowly; counts show their time | Not available; the OUT-02 dialler needs a connection too | Phone calls from donor account cards as above | Outcomes entered in DNR-09 from paper (DP-6) |
| Responses and contact log | Counts refresh late, with their time | Donors' responses still attribute; desk check-ins go to the daily donor log (RPT-05) | Daily donor log | Back-entered check-ins count by original time (E-34); arrivals and donations update then (DP-8) |
| Approval rule (S5) | Saved only when confirmed | Not possible; the rule in force applies | Not recorded on paper | Re-entered online, effective from the commit |

## 9. Notifications and integrations

Donor messages use the template's class, never `health`, and are budgeted in the kind's class [00 §5.1]. Staff messages are `personal`, transactional, free of donor, patient and health data, and rendered in the staff member's language (LOC-01). Cascades override every message [00 §5.1 MS-6].

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Request call-up | Each stage of a `broadcast.sending` | Donors in the audience | `personal` | B (urgent request alerts) | Bot; SMS fallback per switch; inbox from V1 | Stages, quiet hours, caps; groups needed, never the patient |
| Group call-up; recall | Each stage | Donors | `personal` | B (recall) | Bot; SMS fallback; inbox from V1 | As above |
| Information or invitation | Each stage | Donors | `public` or `personal` (BR-12) | B (promotional) | Bot; SMS only while `sms.budgeted_fallback.<budget class>` is on for promotional; inbox from V1 | As above |
| Shortage appeal (V1) | Each stage | Donors | `personal` | B (shortage appeals) | Bot; SMS fallback; inbox | OUT-03 rules |
| Single-donor message | BR-28 | One donor | Template class | B (kind's class) | Bot; SMS fallback | At once; quiet hours apply |
| Test send | BR-18 | Author; chosen seed members | Template class | T, outside the budget | Chosen channel | "TEST"; daily limit; link never attributes |
| Approval needed | `draft → pending_approval` | Eligible approvers (Task) | `personal` | T | Portal Task, staff bot, SMS fallback | At once; one reminder at half the deadline |
| Decision | `→ scheduled` by approval, `→ draft`, `→ rejected`, `→ expired` | Author | `personal` | T | Staff portal inbox, staff bot | At once |
| Delivery progress | `→ sending`, `→ paused` with its reason, `paused → sending`, `→ cancelled` with its reason, `→ completed` | Author and approvers | `personal` | T | Staff portal inbox, staff bot | At once; completion carries counts |
| Linked request or site changed | BR-25, BR-26 | Author and approvers | `personal` | T | Staff portal inbox, staff bot | At once |
| No approver available | BR-21 | Every `centre_admin` (Task) | `personal` | T | Portal Task, staff bot | Once per item |
| Emergency override approved | BR-27 | Every `platform_admin` and `super_admin` | `personal` | T | Admin Portal inbox, SMS fallback | At once |
| Approval rule changed | BR-20 | Every other `centre_admin` | `personal` | T | Staff portal inbox, staff bot, SMS fallback | At once, and again when a loosening takes effect |

**Calls:** NTF-05 (segments, staging, seed list, bound), SHD-08 (caps, exemptions, digests, override log), NTF-01 (cascade, message references, suppression), NTF-02 (preferences, STOP), NTF-03 and CFG-05 (keys, versions, checks, SMS lines and senders), CFG-06 (flags, switches), CFG-07 (codes), GMA-03 (cell size), OPS-02 (pauses, prices, forecast), ONB-04 (designations), ONB-02, ONB-03 and ONB-05 (sites, hours, types, walk-in policy, sender), SCH-01 (capacity), CTR-01 and CTR-05 (region, capabilities), ACC-07 and ACC-05 (access, step-up), RUL-02 (eligible dates), LCY-02 and ELG-01 (deferral and self-deferral suppression), RSP-06 (locations, availability, preferred centres), APT-02, APT-07 and RSP-03 (plans), PRV-01 (consents and opt-ins), DNR-09 (flags, contact entries, outreach card, contact log), SHD-04 (request states and flags), LOC-01 and LOC-02 (rendering), PRV-03 (audit). **Called by:** OUT-02 and DNR-09 at MVP; from V1 OUT-03, OUT-04, DEF-08, SCH-05, GRW-05, CTR-03, CTR-04. **Responses read from:** APT-02, APT-07, RSP-03, DNR-01, DNR-04; GMA-01 reads "answered call-up" from responses to `recall` and `shortage_appeal` broadcasts that reached check-in (V1, GMA-01 BR-12).

## 10. Permissions and privacy

| Capability | Roles | Basis |
|---|---|---|
| Compose, test, release, pause, resume and cancel own broadcasts; duplicate the centre's broadcasts; single-donor messages | `centre_coordinator`, `centre_admin` | [00 §4.6 M35] |
| Discard another author's draft; edit the approval rule | `centre_admin` | M35 |
| Approve, return, reject; pause, resume or cancel any of the centre's broadcasts | `centre_admin` with the outreach approver designation on a whole-centre assignment, not the author | M35; [00 §4.4]; [00 §4.7 SG-3]; ONB-04 BR-15 |
| Read released broadcasts and reports | `centre_moderator`, `centre_inventory`; `regional_coordinator` for the region (V1) | M35 |
| Open outreach cards from Follow-up | `centre_coordinator`, `centre_admin` | [00 §4.6 M15] through DNR-09 BR-3 (b) |
| Platform values; pause any broadcast; review overrides | `platform_admin` in CFG-05, NTF-05 and SHD-08 | M51, M55; ACC-07 BR-22 |
| Read the audit of broadcasts | `compliance_officer` | PRV-03; OPS-01 from V1 |

| Data | Nature | Legal basis and operator |
|---|---|---|
| Contact routes, language, preferences, opt-ins of donors | Personal | Ordinary-data consent and terms (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01); NTF-02 preferences; the call-ups opt-in [00 §2.12 Opt-in]; platform operator; Telegram and SMS gateways as processors (`OD-14` default) |
| Self-declared group, region, "never donated", availability used to select | Personal; a self-declared group is unconfirmed and processed on the ordinary-data consent [00 §2.12 Ordinary-data consent] | As above |
| Centre-confirmed group, eligibility dates, donation history used to select | Health data (ZRU-547 Art. 25) | Health-data consent only (PRV-01; form per `OD-09` default; BR-7 (c)); centres operate these records and the platform evaluates them without disclosing them to staff (`OD-14` default); purpose wording in Q-6 |
| Deferral, self-deferral and age-limit states used to remove people (BR-8 (e), (f)) | Health data | Used only as a yes or no that stops an ask, never shown or stored with the broadcast; rests on the centres' duty to apply the contraindications of Regulation 2556 Apps. 1-2 and on LCY-02 BR-9 and ELG-01 BR-15; the article for doing so without an active consent is (unverified), legal confirms (Q-6) |
| Audience bound, message references, delivery and response records | Personal | As contact routes; kept until BR-34 |
| Follow-up rows and outreach cards | Personal, with group and eligibility for the asked type | Call-ups opt-in inside DNR-09 BR-3's call-up scope |
| Contact-log entries | Personal | DNR-09's basis; centre operator |
| Staff identities on broadcasts | Personal (staff) | Undertaking and employment (PRA-03) |

Medical secrecy (Health Law 265-I Art. 45) is protected by content rules (BR-12, BR-13), silent suppression (BR-8 (e)), aggregate-only counts with GMA-03's suppression (BR-10), Kell kept out of targeting until V1 (BR-7) and the call-up-only follow-up list without visit outcomes (BR-30). Nothing is exported or printed [00 §4.7 SG-8]. Account deletion (ACC-06) removes the person from audiences before any other effect ([02 §15.1] CS-2) and their recipient-level records are anonymised (PRV-04). **Retention:** BR-34; audit entries follow PRV-03 and contact-log entries DNR-09. **Audit events:** BR-33.

## 11. Localization and regional notes

- Staff screens in uz-Latn, uz-Cyrl, ru and en (LOC-01). Donor messages in the recipient's language and script: free text typed in uz-Latn and ru, uz-Cyrl derived by LOC-02 and confirmed; Karakalpak and donor English from V1 (LOC-04), with the LOC-01 fallback until then.
- SMS in GSM-7 Latin with plain apostrophes (o', g') and the 1995 spelling, Russian romanised by the seeded table (CFG-05 BR-8); Cyrillic SMS only by the recipient's choice, at UCS-2 length [03 §5]. Interface Latin accepts the revised 2026 alphabet [03 U9] (LOC-01).
- Dates DD.MM.YYYY, 24-hour times, Asia/Tashkent; counts with a space between thousands and SMS cost in whole so'm [03 §9]; quiet hours and their dated Ramadan exception from CFG-05 [03 §10], [03 U15]. Donor Week in the second week of each month (Presidential Resolution PP-348 (09.08.2022)) and 14 June are natural outreach dates; public holidays (Labor Code ZRU-798 Art. 208) come from the CFG-03 calendar and shape the come-by window (BR-5).
- Region names follow [03 §3]; Tashkent city and Toshkent viloyati are separate regions, and the Toshkent viloyati station is in Chirchiq, so a centre's region comes from its seat (CTR-01 BR-11), never from a capital.
- Given name only in messages [03 §8]; official, non-emotive voice [03 §13], [00 §5.6 WR-10]; shared phones and contact preferences [03 U5], [03 U15] are why bodies stay neutral.
- Phone numbers in previews as +998 90 123 45 67 from the centre's ONB-02 contacts, never typed [00 §5.6 WR-6]; numbers outside +998 get SMS only when allowlisted (BR-14 (c)).

## 12. Analytics and success metrics

**Events** (no personal data): `outreach_draft_created`, `outreach_test_sent`, `outreach_submitted`, `outreach_decided` (approved, returned, rejected), `outreach_expired`, `outreach_released`, `outreach_release_refused` (reason), `outreach_stage_started`, `outreach_paused` (reason code, staff or system), `outreach_resumed`, `outreach_cancelled` (reason code), `outreach_completed`, `outreach_response_attributed` (type), `outreach_single_sent`, `outreach_single_refused` (refusal), `outreach_override_invoked`, `outreach_rule_changed` (loosening or tightening), `outreach_followup_opened`.

**KPIs:** time from "New message" to first delivery of call-ups (goal in section 2); approval turnaround, median under 1 hour for call-ups, and expiry share under 5 %; response, arrival and donation rates per kind; cost per response in SMS segments and so'm; share of recipients reached by Telegram (goal at least 70 %); opt-out and report rates per broadcast; capped share per centre (budget pressure, read with OPS-02); share of call-ups held or cancelled because the request stopped recruiting; centres sending at least one broadcast a month (at least 60 % of connected centres by month three); health-content incidents and messages to deferred donors (zero; PRA-05 from V1). Link-based attribution undercounts donors who come without the link; reports label it so.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-29 | An OUT-02 call list of a live request | "Message this list" | S2 opens with the request linked and the list as audience; no other screen sends to several donors |
| AC-2 | BR-2, BR-32 | A `centre_moderator` | Opens Outreach | Released broadcasts read-only; no "New message"; drafts and pending items hidden |
| AC-3 | BR-3 | A centre in `centre.onboarding`; a private plasma centre under the `OD-04` default | "New message" | "Not available until your centre goes live"; "Your facility type cannot send donor messages" |
| AC-4 | BR-3, BR-16, E-13 | A sending recall; the regional flag is turned off | The next stage is due | No stage leaves; at the latest send time the rest drop as "Too late" and it completes |
| AC-5 | BR-4 | Kind request call-up | Picking the request | Only the centre's requests in `request.active` or `request.partially_covered` without `stale` can be chosen |
| AC-6 | BR-4, BR-5 | Group call-up, `outreach.call_up_window_max_days` at 7 | Come-by date 8 days ahead | Blocked with the latest allowed date |
| AC-7 | BR-5 | The only chosen site is closed on every day of the window | Ask step | "Every chosen site is closed in this window"; a partly closed window only warns |
| AC-8 | BR-6, E-27 | Home in Andijon viloyati, temporary location in Namangan viloyati valid to 05.11.2026 | Namangan station composes on 01.11.2026 and sends on 06.11.2026 | Counted on 01.11; dropped on 06.11 |
| AC-9 | BR-7 | The criteria list | The centre coordinator looks for a deferral reason | Not offered; a call-up without a group or type criterion cannot continue |
| AC-10 | BR-8 (e), E-21 | A donor gets a class B deferral after release | The next stage runs | Not sent, no contact-log entry, only "Not reachable" grows; nothing names a deferral |
| AC-11 | BR-8 (b) | A donor sends STOP after release | Next stage | Not sent |
| AC-12 | BR-8 (c), (d) | One donor whose only route is a `dormant` number; one suspended | Information broadcast with a `public` template | Neither receives |
| AC-13 | BR-8 (f) | Recall asking whole blood by 10.11.2026; donor J's soft date 15.11; donor K self-deferred; donor L unavailable until 20.11 | Audience built | J, K and L excluded |
| AC-14 | BR-8 (g), (j) | Request call-up; donor A pledged, B got an RSP-05 alert, C at `identity_level.level_0` | Sent from OUT-02 | None of them receives; each counted, never named |
| AC-15 | BR-8 (h), (i) | Donor D with this centre's do-not-contact flag; E called by the centre within `staff_record.repeat_contact_warning_hours` | Audience built | Both excluded, E under "Excluded by your choices"; unticking the option includes E only |
| AC-16 | BR-9, E-8 | Approved with 180 planned; 40 more donors match by send time | Stages run | At most the 180 frozen people, still qualifying, receive |
| AC-17 | BR-10 | A bucket of 3 with `disclosure.min_cell_size_count` at 10 | Forecast shown | "fewer than 10" |
| AC-18 | BR-11, E-9 | 60 planned recipients are in a recall scheduled in 3 days | Audience step | "60 also planned in another message" |
| AC-19 | BR-12 | Audience uses an Rh criterion; template `public` | Delivered | Recorded as `personal` in the delivery log; no `health` template is offered |
| AC-20 | BR-12, E-18 | CFG-05 rolls the template back after release | Stages run | The pinned version renders; the author is told and may cancel |
| AC-21 | BR-13, E-29 | Free text with "+998 90 123 45 67", with a test-result term, with "save a life", with the official handle | Message step | Number refused; health term blocks; emotive phrase needs an acknowledgement shown in S3; the official handle is accepted |
| AC-22 | BR-13 | Request call-up without the no-patient tick; free text only in uz-Latn | Submit | Blocked until ticked and the Russian text added or the free text removed; the Cyrillic preview must be confirmed |
| AC-23 | BR-14 | SMS over `sms.max_segments.budgeted_gsm7_count` at worst case | Message step | "SMS too long"; the Cyrillic variant is checked against the UCS-2 limit |
| AC-24 | BR-14, E-17 | 300 segments left; forecast 500 | Channels step, then sending | Warning with the cost and an approval reason; at the cap Telegram continues and SMS-only people become "Not reachable" |
| AC-25 | BR-14, BR-15 | `sms.budgeted_fallback.<budget class>` off for promotional; two chosen sites, one walk-in only and one with slots | Information broadcast asking to come; a recipient opens the link | People without a linked chat are not sent; bot messages end with the official-handle footer; the link opens a chooser of the two sites, then an intent for the first or booking for the second |
| AC-26 | BR-16, E-20 | Quiet hours 22:00-08:00 | "Send now" at 21:50 | First-stage messages that leave before 22:00 go; the rest wait until 08:00 |
| AC-27 | BR-16 | Latest send time 20:00, messages held | 20:00 passes | Remaining people dropped as "Too late"; the broadcast completes |
| AC-28 | BR-17 | 1 000 planned; stage values 10 % and 30 minutes | Sending | 100 in the first stage, then a stage every 30 minutes; a single-donor message has one stage |
| AC-29 | BR-18 | Content changed after the last test | Schedule | "Send a test first"; a dormant seed member is skipped; the test beyond the daily limit is refused |
| AC-30 | BR-19, BR-20 | Mode "Only when the platform requires it"; 600 planned; NTF-05 threshold 500 | Submit | Approval required |
| AC-31 | BR-20 | "Above thresholds", 200; 150 planned recall; SMS share 5 % | Schedule | Scheduled without approval |
| AC-32 | BR-20, E-30 | Administrator A loosens the mode | Saved | Effective after `outreach.rule_loosening_delay_hours`; other administrators told at once and at effect; tightening applies at once |
| AC-33 | BR-21 | The author is a designated `centre_admin` | Opens own pending item | No "Approve"; "You cannot approve your own message" |
| AC-34 | BR-21, E-5 | No other eligible approver | Submit | "No second approver available"; Tasks to every `centre_admin`; `expired` at the deadline |
| AC-35 | BR-21, E-3 | Two approvers | Both approve within a second | One approval; the other sees "Already decided by NAME at HH:MM" |
| AC-36 | BR-22 | A pending group call-up | The approver returns it with a comment; separately tries to reject it without a code; separately leaves it undecided | Back to `draft` and the author told; refused until a code is chosen; `expired` at the call-up value of `broadcast.approval_timeout_hours` |
| AC-37 | BR-23 | A scheduled broadcast not yet started | The author uses "Duplicate and edit"; another coordinator opens it | After a confirmation the original is `cancelled` (`withdrawn_by_author`) and the copy needs a test and approval again; the other coordinator sees "Duplicate" only |
| AC-38 | BR-24 | A failure-threshold pause | The channel recovers | Stays paused until the author or an approver resumes with step-up; an outage pause resumes itself |
| AC-39 | BR-24, E-16 | Opt-outs and reports reach `outreach.negative_reaction_pause_percent` in a stage | Stage ends | Paused; the author cannot resume, another approver can |
| AC-40 | BR-25 (a), E-11 | A sending request call-up | The request becomes `request.fulfilled` | `cancelled` (`linked_object_ended`); nothing more leaves |
| AC-41 | BR-25 (b) | A sending request call-up | The request becomes `request.covered`, then `request.partially_covered` | Paused, then resumed before the latest send time |
| AC-42 | BR-25 (d), E-14 | Request fan-out switched off | A stage is due | Nothing leaves; continues when switched on |
| AC-43 | BR-26, E-12 | A centre with one scheduled and one sending broadcast | The centre enters `centre.suspended` | Both `cancelled` (`centre_unavailable`); "New message" refused |
| AC-44 | BR-27 | An urgent request; override for O Rh-negative approved by another `centre_admin` | Sending | Caps lifted for that group only; deferred, opted-out people and quiet hours unaffected; `platform_admin` and `super_admin` told; an override above the monthly limit is refused |
| AC-45 | BR-27, E-31 | A request without `request.urgent` | Channels step | No override option |
| AC-46 | BR-28, E-32 | An outreach card | "Message" to a capped donor; to a donor outside scope; to a donor with this centre's do-not-contact flag; the message above the daily limit; a donor contacted within the repeat-contact window | "Capped: call instead"; "Outside your centre's call-up scope"; "Asked not to be contacted by your centre"; "Daily limit reached"; "Message anyway" needs a tick |
| AC-47 | BR-29 | A list of 12, three removed by BR-8 | Audience step | Removed people shown as "fewer than 10", never named |
| AC-48 | BR-30, E-33 | A donor received broadcasts X and Y; `broadcast.response_window_days` at 14 | The donor opens X's link, then Y's link, and books; another donor books through X's link 15 days after delivery | The first booking is attributed to Y only; the second is not attributed |
| AC-49 | BR-30 | A recall and a group call-up | S4 opened | Recall: no Follow-up tab. Call-up: Follow-up lists delivered and failed people only; no export or print |
| AC-50 | BR-31 | Delivered, failed and suppressed people | Completion and a later response | Entries for delivered and failed; a linked entry on response; none for suppressed |
| AC-51 | BR-33 | An approval | Audit read | Actor, role, version, audience definition and counts; no list of people |
| AC-52 | BR-34 | Completed `broadcast.archive_after_days` ago | Archive runs | `archived`; aggregates only; audit kept |
| AC-53 | Section 8 degraded, E-34 | The desk computer is offline | An approver approves on a phone; a responder's check-in is back-entered from paper | Approval works; delivery runs; the back-entered check-in counts as an arrival by its original time |
| AC-54 | E-1, E-2 | A pending item | The author taps "Withdraw" twice while an approver taps "Approve" | One transition is committed; the other person sees "This is no longer possible" with the current state |
| AC-55 | E-4 | The author's role is revoked | The centre's staff open S1 | The author's draft stays visible and a `centre_admin` can discard it; a pending item can still be approved; an approver can pause a sending one |
| AC-56 | E-7, E-36 | Every member opts out before the send time; separately the platform is down past a latest send time | Send time | The first completes with zero deliveries; the second becomes `expired`; both authors told |
| AC-57 | E-15 | Telegram bot down; a recall and a request call-up are sending; another recall reaches its send time | Next stage due | The sending recall pauses and the other stays `scheduled`; the request call-up continues by SMS |
| AC-58 | E-19 | A draft's template is retired | The author opens the draft | "Template no longer available"; release blocked until another template is chosen and tested |
| AC-59 | E-10, E-22, E-23 | Donor F's recall cap was used by another centre; donor G is reported deceased mid-send; donor H's chat link breaks mid-send | Forecast and next stage of a `personal` broadcast | F in "Capped" with no centre named; G dropped; H receives nothing further until the number is re-verified |
| AC-60 | E-25, E-26, E-38 | A uz-Cyrl reader with `sms_letters` `latin`; a Karakalpak-locale donor before V1; Latin SMS free text containing ʻ | Delivery; Message step | Bot in Cyrillic and SMS in GSM-7 Latin; the LOC-01 fallback language; ʻ blocked with "Make SMS-safe" |
| AC-61 | E-39 | A message forwarded to a group; a non-recipient books through its link | Attribution | The booking is allowed after sign-in and is not attributed |
| AC-62 | E-40, BR-8 | DNR-09 flags cannot be read when a stage is due | Stage due | The stage waits; nobody is sent; after the latest send time the rest drop as "Too late" |
| AC-63 | E-35 | A responder deletes their account | Follow-up opened | Their row is gone; aggregate counts unchanged |
| AC-64 | BR-2 (c) | A draft needing approval, a draft that does not, a paused broadcast | The author submits the first, schedules the second, pauses and resumes the third | "Submit for approval" and "Pause" ask no step-up; "Schedule" and "Resume" ask for it |
| AC-65 | BR-2 (a), E-47 | A `centre_coordinator` whose assignment covers site 02 of a centre with sites 01 and 02 | Ask step; S1 | Only site 02 is offered; S1 lists every broadcast of the centre |
| AC-66 | BR-2 (d), E-48 | Coordinator C is the contact person of request R; approver A holds a pledge on R | C picks R; A opens a call-up for R in S3 | Both refused with "Someone else must do this"; another approver can decide |
| AC-67 | BR-4, BR-25 (b) | Request R carries the flag `stale` | The author looks for R in the Kind step | R is shown as not recruiting and cannot be chosen |
| AC-68 | BR-5 (c), BR-7 (b) | A platelet request accepting groups A and O, search-until 12.11.2026 16:00, visiting window weekdays 09:00-13:00 | Request call-up composed | Donation type fixed to the request's component, come-by 12.11.2026 16:00, the visiting window shown; the group criterion cannot add B but can be narrowed to O |
| AC-69 | BR-5 (b) | The only chosen site is slot-based with no free slot for the asked type in the window | Ask step | "No free slots in this window" warns; submission stays possible |
| AC-70 | BR-6, E-58 | Donor with home in Andijon viloyati, a study location in Namangan city, no radius or preferred centre covering Namangan | Namangan station builds a group call-up | Not counted until Q-11 is decided |
| AC-71 | BR-7, E-65 | MVP | The coordinator looks for Kell among the criteria | Not offered |
| AC-72 | BR-7 (c), E-57 | Donor P without health-data consent, self-declared O+, never donated; donor Q with consent, confirmed O+ | Segment "Group O, can donate within 7 days"; then Q withdraws the consent mid-send | Q is selected and P is not; P is selected by "Registered, never donated" admitting self-declared groups; Q is dropped at the next stage |
| AC-73 | BR-8 (e) | Donor R in `donor_status.age_limit_reached` | Information-only broadcast | R excluded silently |
| AC-74 | BR-8 (d), E-24, E-55 | Donor S with binding `phone_verification.dormant` and chat `telegram_link.linked` | A `personal` group call-up; a `public` information broadcast | Nothing from the call-up; the information reaches the chat only, no SMS |
| AC-75 | BR-8 (f), E-59 | Donor T holds `appointment.booked` for 09.11.2026 | Recall with come-by 10.11.2026 | T excluded |
| AC-76 | BR-8 (k), E-60 | Contact entry "Call back on 20.11.2026" for donor U at this centre | This centre's group call-up on 12.11.2026; another centre's call-up | Excluded here; the other centre's audience is unaffected |
| AC-77 | BR-29, E-53, E-54 | An urgent request's OUT-02 list with two centre-only records and four cap-exhausted matches | Audience step | The centre-only records count in "Not reachable"; the capped ones in "Capped" with "Call them from the list" and the override offer |
| AC-78 | BR-10 | K = 10; buckets 37, 12 and 4 with a total shown | Forecast shown | 4 shows "fewer than 10" and 12 shows "Hidden" |
| AC-79 | BR-9, BR-34 | A broadcast cancelled during stage 3 | `broadcast.archive_after_days` after the cancellation | The bound was deleted at cancellation; recipient-level records are now aggregates; the state stays `cancelled` |
| AC-80 | BR-14 (b), (c), E-56 | SMS free text in uz-Latn and ru; a recipient with `sms_letters` `cyrillic`; a recipient with a +7 number not on the allowlist and no chat | Message step; delivery | The Russian Latin variant is romanised and must be confirmed; the Cyrillic variant counts against the UCS-2 limit; the +7 recipient is "Not reachable" |
| AC-81 | BR-16, E-67 | Approval needed, "As soon as approved"; come-by 13.11.2026 with chosen sites closing at 17:00 and 15:00 that day | Approved at 10:20 on 12.11; the author had tried a latest send time of 13.11 18:00 | Sending starts at 10:20; 18:00 was refused and 17:00 is the latest allowed |
| AC-82 | BR-18, E-69 | A tested draft | The author changes the audience; then the free text; a seed member books through the test link | No new test after the audience change; a new test after the free text; the booking is not attributed |
| AC-83 | BR-19, E-52 | "Above thresholds" at 200; 195 planned when composed | 210 qualify at "Schedule" | Release refused with "Approval now needed: 200 or more recipients"; "Submit for approval" offered |
| AC-84 | BR-20 (b) | Mode "Every broadcast" | A `centre_admin` changes it to "Above thresholds" at 100 | Treated as loosening: effective after `outreach.rule_loosening_delay_hours`; others told at once and at effect |
| AC-85 | BR-21, E-49 | Approver A has S3 open; A's designation is removed | A taps "Approve" | "Your access changed"; the item stays pending for others |
| AC-86 | BR-22 | A call-up returned at 10:00 and resubmitted at 11:00 | No decision follows | It expires at 11:00 plus the call-up value of `broadcast.approval_timeout_hours` |
| AC-87 | BR-24 | Two sending broadcasts | The author cancels the first; an approver cancels the second | `withdrawn_by_author`; the approver must choose a code or write the `other` text |
| AC-88 | BR-25 (b), E-41 | A sending request call-up; the request returns to `request.pending_moderation` | Re-approved with unchanged groups; separately re-approved with group B added | Paused, then resumed by itself; in the second case held with "The request changed" and no "Resume" |
| AC-89 | BR-25 (b) | A sending call-up whose request gets `stale`; a scheduled call-up whose request is `request.covered` at its send time | The flag is cleared; coverage drops | The first pauses and resumes; the second stays `scheduled` and starts when the request recruits, or expires at its latest send time |
| AC-90 | BR-25 (c), E-42 | A sending request call-up of centre X | TRS-02 transfers the request to centre Y | `cancelled` (`linked_request_transferred`); author and approvers told; Y can compose a call-up for it, X cannot |
| AC-91 | BR-25 (d), E-45 | The CFG-06 pledging switch is off | A request call-up stage is due | Nothing leaves; it continues when switched on before the latest send time |
| AC-92 | BR-26, E-46 | Both chosen sites become `site.temporarily_closed` during sending | Next stage due; one site reopens | Paused (`sites_unavailable`); resumed by itself |
| AC-93 | BR-27 | An approved override | After sending | SHD-08's override log shows it for `platform_admin` review; a deferred donor of the named group was not sent |
| AC-94 | BR-28, E-28 | An outreach card from a group call-up's Follow-up; donor V is deferred | "Message" to V; "Message" to donor W at 23:30 | V: "Not available for this ask", no deferral named; W: sent without step-up, held until `quiet_hours.end_time`, S1 shows "One donor" |
| AC-95 | BR-30, E-66 | Donor X books through a call-up link at a site of the author's centre 3 days after delivery; donor Y books through a link at another centre's site | Attribution and check-in | X attributed with status "Booked", then "Arrived" after check-in, never a visit outcome; Y not attributed |
| AC-96 | BR-30 (c), E-61, E-62 | A Follow-up list with a staff member of the centre; the coordinator at the DNR-09 view cap | Follow-up opened; a new card opened | The staff member shows initials; the new card is refused with "View limit reached — ask your centre admin" |
| AC-97 | E-50 | One draft open in two windows | Both save | The second save shows "This draft changed in another window; reload" |
| AC-98 | E-44 | A donor opens a call-up link after the request was fulfilled | Tries to pledge | "No longer active"; no pledge, no attribution |
| AC-99 | E-15 | Every SMS gateway down; a recall sending; another recall reaching its send time | Next stage due; a gateway recovers | The first pauses and the second stays `scheduled`; both continue before their latest send time |
| AC-100 | E-63, E-68 | Two request call-ups and RSP-05's fan-out for request R in the same hour | Stages run | No donor receives two OUT-01 messages about R; donors alerted by RSP-05 are skipped |
| AC-101 | E-64 | One recipient replies STOP by SMS; another writes text to the bot | Replies arrive | STOP switches the purpose off through NTF-02 and counts as an opt-out in S4; the text gets the bot's standard reply; nothing reaches staff |
| AC-102 | BR-25 (e), E-43 | The linked request becomes `hidden_from_public` | Next stage; a recipient opens the link | Sends continue; the link opens the request after sign-in; no public card or share option |
| AC-103 | E-37 | A staff device whose clock runs 20 minutes fast | The author picks a send time and "Send now" near the start of quiet hours | The server's Asia/Tashkent time decides the send time, the quiet-hours hold and every deadline |
| AC-104 | BR-20 (c), E-51 | A recall released without approval under "Above thresholds" | The mode is tightened to "Every broadcast" while it sends | It keeps sending; the next new broadcast needs approval |
| AC-105 | BR-22, E-6 | A group call-up submitted at 21:30; no approver acts | The call-up value of `broadcast.approval_timeout_hours` passes | `expired` (`approval_deadline_passed`) and the author told; "Duplicate" next morning gives a new draft that needs a new test and, where the rule requires, approval |

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Name and value of NTF-05's two-person recipient threshold for centre broadcasts, and who satisfies it | `broadcast.two_person_recipient_threshold_count` at 500, satisfied by the centre's outreach approver, not the platform's broadcast co-approver [00 §4.4] | Product, through NTF-05 |
| Q-2 | Freeze the audience at `scheduled` as an upper bound | Yes (BR-9) | NTF-05 |
| Q-3 | New `system` triggers of existing transitions: hold or pause while the linked request is covered, stale or back in moderation, or while no chosen site is active; cancellation on transfer; CFG-07 `broadcast_stop` codes `linked_request_not_recruiting`, `sites_unavailable`, `linked_request_transferred` | Yes, as BR-25 and BR-26; no new state or transition | Lead product manager (`02-lifecycles`) with NTF-05, CFG-07 |
| Q-4 | Negative-reaction pause and the CFG-07 code `negative_reaction_threshold` | Yes, at 2 % of a stage's attempts, counting opt-outs and reports | NTF-05, CFG-07 |
| Q-5 | NTF-02 purpose for each kind; call-ups opt-in for both call-up kinds | Request call-up "request alerts"; group call-up "shortage appeals"; recall "reminders"; information "news" (BR-4) | NTF-02 with PRV-01 |
| Q-6 | Do consent texts name invitations based on blood group and eligibility, and which article covers suppression for donors without an active health-data consent? | Assume the PRV-01 texts (PRA-01) name "invitations to donate based on your blood group and when you can donate"; if legal decides otherwise, health-data criteria apply only to donors whose consent version names that purpose; suppression continues on the centres' duties | `compliance_officer` with legal |
| Q-7 | Approvals in the staff bot | Not at MVP; notice and deep link only | ONB-06 |
| Q-8 | Monthly limit and after-review of centre emergency overrides; centre invocation itself is confirmed by ACC-07 BR-22 under [00 §6.2] PR-9 | `outreach.emergency_override_monthly_max_count` at 2; reviewed by `platform_admin` in SHD-08's override log | SHD-08 with the RBTC |
| Q-9 | Follow-up list only for call-ups, and initials for public figures and staff in it | Call-up kinds only; initials as DNR-09 BR-26 sets for OUT-02 lists; counts under GMA-03's K | PRV-02 with DNR-09 |
| Q-10 | Promotional messages by centres before CNT-03 exists | Allowed, with approval by default | Product with the RBTC |
| Q-11 | Extend the outreach scope to the second study or work location (RSP-06) and to sites seated outside the centre's region | Not until DNR-09 BR-3 (c) and PRV-02 adopt it; then both change together | PRV-02 with DNR-09, NTF-05 |
| Q-12 | Kell and phenotype targeting from V1, when `centre_coordinator` cannot see Kell | Offer it with a Follow-up limited to roles that see Kell, or with aggregates only | PRV-02 with DEF-02, DEF-08 |
| Q-13 | Start and place of response attribution | From delivery to each donor; bookings and intents at the author's centre's sites, pledges on the linked request (BR-30) | NTF-05 |
| Q-14 | A seed list per centre | Yes: NTF-05 keeps one per centre, maintained by its `centre_admin` from the centre's own staff | NTF-05 |
| Q-15 | RSP-05 skipping donors already messaged about the request by OUT-01, and the "already planned" exclusion of BR-8 (f) for request alerts | Yes for both, so that RSP-01, RSP-05 and OUT-01 ask the same people once | RSP-01, RSP-05 |

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Whether a private plasma centre may send outreach (BR-3) | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | CTR-05 capability entry; CFG-05 sets its budgeted SMS cap to 0 |
| `OD-14` | Operators and processors in section 10 | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 tables |
| `OD-09` | Consent behind targeting by confirmed group and history (BR-7 (c)) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | Criteria read the PRV-01 consent state |
| `OD-05` | Other centres' deferrals in BR-8 (e) | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | Suppression reads existence and end date only |
| [02 §17 OI-17] | Broadcast timers (BR-16 to BR-22, BR-30, BR-34) | [02 §16.12] proposed values | NTF-05 | Parameters |
| CNF-19 | Lapsed segment (BR-7) | `eligibility.lapsed_after_months` [01 §4.1] | RBTC | Rule profile |
| [03 U6] | Sender and SMS text pre-approval (BR-14, BR-15) | Pre-approval everywhere; platform sender by default | Legal | CFG-05 sender register |
| [03 U5], [03 U15] | Shared phones, contact preferences, Ramadan (BR-8 (d), BR-13, BR-16) | Unverified bindings excluded; neutral bodies; CFG-05 Ramadan exception | Product with the RBTC | NTF-01 states; CFG-05 dated exceptions |
