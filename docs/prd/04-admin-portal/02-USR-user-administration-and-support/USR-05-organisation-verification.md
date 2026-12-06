# USR-05 — Organisation verification

| Field | Value |
|---|---|
| Feature ID | USR-05 |
| Portal | Admin Portal |
| Area | User Administration and Support (USR) |
| Priority | V1 |
| Status | Draft |
| Depends on | ACC-09 |
| Related | No feature depends on USR-05. Interacts with ACC-03, ACC-04, ACC-05, ACC-07, ACC-08, PRA-01, PRA-03, DRV-01, DRV-04, DRV-05, DRV-08, SHD-07, GRW-02, GRW-05, GRW-08, REQ-01, REQ-04, MOD-01, PUB-04, NTF-06, GMA-03, GMA-07, CNT-03, SAF-01, SAF-02, SAF-03, SAF-05, TRS-01, TRS-03, USR-04, USR-06, USR-07, CTR-01, HOS-01, HOS-02, SHD-01, LOC-02, LOC-03, CFG-03, CFG-05, CFG-06, CFG-07, NTF-01, NTF-03, PRV-03, PRV-04, OPS-01, OPS-05 |

## 1. Summary

USR-05 is how the platform operator decides which organisations Bedonor vouches for. An organisation registered under ACC-09 [00 §2.1 Organisation] (company, university, college, mahalla committee, NGO, Red Crescent branch, military unit or sports club) applies from its workspace with proof of registration and a letter authorising its organisation lead [00 role org_lead] to act for it. A platform administrator [00 P9] checks the documents, calls the organisation on a number found independently and then verifies it with a set of permissions (host drives, run teams, manage volunteers and, for the types that may, author blood requests), asks for changes, or rejects it with a coded reason. A verified organisation carries the verified mark [00 §2.14 Verified mark] wherever it appears, and anyone can confirm the mark on a public verification card. Verification lasts a fixed period and is renewed; it is suspended at once when something is wrong and revoked, with a second administrator, when its basis no longer holds, with defined effects on drive requests, events, rosters, volunteer pools, teams and organisation-authored requests. The problem: organisations may recruit donors (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 16) and mature services collect much of their blood at hosted drives (Vitalant: over half), but a name and a logo are easy to fake, and the research documents fundraising posts that borrow real associations' logos and "transport money" demands. Comparable practice: Roktoshare gives organisations and hospitals verified badges; DonorUA's coordination centre verifies the form a hospital director or authorised person submits before creating the account; Vitalant opens its Coordinator Portal only after a confidentiality agreement; Canadian Blood Services has team champions sign a code of conduct. Bedonor keeps organisational features free, unlike DonorUA's paid team tiers, and gates them by verification instead.

## 2. Goals and non-goals

- **Goals:**
  - 90% of applications and change requests decided within `organisation_verification.review_sla_working_days`, with a median of 3 working days or less, from the first month of each region's V1 rollout.
  - No drive request submitted, roster opened, pool used, organisation team created or organisation request authored without `organisation_verification.verified` and the matching permission (100% of the monthly PRV-03 audit sample).
  - The verified mark never renders outside `organisation_verification.verified`; after a suspension, expiry or revocation it is gone at the next render of every surface (render sample checks).
  - Fewer than 1% of verified organisations a year revoked for forged documents, impersonation or fraud, each followed by a TRS-03 review.
  - At least 80% of verified organisations that are still active renewed before they reach `expired`.
  - No document file kept beyond BR-31 (quarterly check).
- **Non-goals** (owner): registration, the organisation profile, types and their allowance table, members, invitations and further leads (ACC-09); hospitals and departments (HOS-02); blood centres and other facilities (CTR-01, CTR-02, ONB-01); partners and offers (GRW-06; GMA-05, V2); teams and their verification and merges (GRW-02, GMA-07); drive requests, events, rosters, host reports, shifts and pools (DRV-01, SHD-07, DRV-04, DRV-05, DRV-08); organisation-authored requests and their moderation (REQ-01, MOD-01); the organisation terms and the roster undertaking (PRA-03); identity levels (ACC-03, ACC-04); the access decision (ACC-07); sanctions on the people involved (USR-04, SAF-04); reports, fraud cases and blocklists (SAF-02, TRS-01, TRS-03); where the mark sits on request, pledge and profile screens (SAF-01, DPR-08); automated checks against state registries (OPS-03 once an integration exists; none at V1).

## 3. Users and roles

| Actor | Does in USR-05 |
|---|---|
| `org_lead` (no persona, [00 §3.1]) | [00 §4.6 M47] own: prepares the application, uploads evidence, submits as authorised representative, answers requests for changes, asks for permissions, renews, reports material and representative changes, ends verification, asks for a review; sees state, reason labels and history of its own organisation |
| Authorised representative | The one lead named in the authority letter (BR-6, BR-23); a capacity under the `org_lead` role, not a role [02 §1.3] |
| `platform_admin` [00 P9] | M47 full: claims, reviews and decides applications and change requests; grants and removes permissions; suspends, lifts and revokes; acts as second approver (BR-14, BR-25, BR-26) |
| `platform_moderator` [00 P10] | M47 read, without documents or call notes: state, flags, permissions, codes and history while working reports (TRS-01) and impersonation cases (TRS-03); refers an organisation (BR-30) |
| `support_agent` [00 P10] | M47 read in the USR-06 console: state, reference, dates, reason labels and missing items; never documents; never submits for a lead ([00 §4.7 SG-9]) |
| `centre_coordinator`, `centre_admin` | No M47 rights. See "Verified host" or "Host not verified" on drive requests and events (DRV-01, SHD-07); receive Tasks when a host loses verification; report concerns (SAF-02) |
| Members, donors, guests | See the mark and the public card (S6); report an organisation (SAF-02) |
| `compliance_officer`, `regional_coordinator`, other roles | None (M47); audit through OPS-01 |
| `system` | Pre-checks, due dates, timeouts, reminders, expiry, representative checks, cascades |

## 4. User stories

1. As the organisation lead of a university in Samarqand viloyati, I want to submit our registration proof and the rector's letter once, so that we can request a donor day (DRV-01).
2. As a mahalla committee secretary who rarely uses a computer, I want to photograph the chair's letter with my phone and see in plain words what is missing, so that I can finish without help.
3. As a platform administrator [00 P9], I want a queue sorted by due date with duplicates, look-alike names and blocklist hits flagged, so that real organisations are verified fast and fakes are caught.
4. As a platform administrator, I want to confirm an application by calling a number I found myself, so that a fraudster cannot confirm their own application.
5. As a donor invited on Telegram to a "donor day" by a society I do not know, I want to check whether Bedonor verified it, so that I do not fall for a fake.
6. As the lead of a thalassaemia patients' association, I want permission to author requests, so that our patients' needs reach the centre through Bedonor instead of chat groups.
7. As a centre coordinator, I want to know at once when the host of my mobile session loses verification, so that the session goes ahead as a centre event and booked donors are not let down.
8. As a platform administrator, I want to pause an organisation the moment its lead is reported for asking donors for money, so that its mark and rosters disappear while we investigate.
9. As a lead whose application was rejected, I want the reason, the date I may apply again and how to challenge the decision.
10. As a new HR manager replacing our previous lead, I want to become the authorised representative without our organisation losing its verified status.
11. As a platform moderator [00 P10] working a report about "Bedonor Volunteers Tashkent", I want to see whether such an organisation is verified and refer it.
12. As a lead, I do not want verification to lapse without warning when it is time to renew.

## 5. How it works

### 5.1 Entry points

- **Leads:** the "Verification" tab (Tasdiqlash / Верификация) of the organisation workspace (ACC-09) on the web and in the mini app (BOT-04), with a status banner on the workspace home; the prompt shown when a gated action is refused ("Hosting donor days needs verification. Apply now."); deep links in bot and SMS notices (BOT-02).
- **Platform staff:** the Admin Portal menu "Organisations" (Tashkilotlar / Организации) with S1 Verification queue and S3 Organisation directory; Tasks (new item, due today, overdue, second approval, referral, suspension review, representative missing); links from TRS-01 and TRS-03 items about an organisation; the USR-06 console (read only).
- **Public:** the verified mark (S5) on every surface of BR-15; the page "Check an organisation" (Tashkilotni tekshirish / Проверить организацию), linked from the SAF-01 rules page and the public footer (PUB-01).

### 5.2 Main flow: first verification

1. Registering the organisation in ACC-09 creates its verification record in `organisation_verification.draft`. A lead at identity level 1 opens "Verification".
2. S4 shows the evidence rule of the organisation's type (section 7.3) with examples, and the permissions the type allows (section 7.2). The lead confirms the legal name in Latin and Cyrillic (LOC-02 proposes the other script), the INN [03 §4], the legal address (region and district from SHD-01; the mahalla for a mahalla committee), the official phone and an optional website or Telegram channel; proposes a display name; and picks the permissions requested, adding a statement of the patients served when `author_requests` is requested.
3. The lead uploads the registration proof, the authority letter naming them and any type-specific item, photographing pages in the mini app or attaching files on the web (BR-7).
4. The lead ticks the declarations (BR-6 (c)) and taps "Submit for verification", confirming with step-up (ACC-05).
5. The pre-checks of BR-8 run. A hard failure refuses the submission with its reason; soft findings become flags for the reviewer.
6. `organisation_verification: draft → pending_review`. The record gets its reference and due date (BR-9 (a)); every lead is told, with the expected decision date; platform administrators get a Task.
7. A platform administrator claims the item in S1 (BR-10), reads the documents in the watermarked viewer, compares them with the form, checks the INN in a public state source where one exists, calls the organisation on a number from an independent source and records the call (BR-9).
8. The reviewer completes the checklist, approves the display name, chooses the permissions granted and taps "Verify" with step-up. When `author_requests` is among them, a second platform administrator approves first (BR-14 (b)).
9. `organisation_verification: pending_review → verified`. The valid-until date is set (BR-19); the mark appears (BR-15); S6 lists the organisation (BR-17); gated actions open under BR-13; every lead is told what is now possible, including that roster access needs the `undertaking_organisation_roster` undertaking (PRA-03).

### 5.3 Alternative flows

- **A1 Changes needed.** The reviewer names the items to fix with codes and a note (`pending_review → needs_changes`). The lead fixes them and resubmits (`→ pending_review`, new due date). Without an answer within `organisation_verification.needs_changes_timeout_days` the application ends (`→ expired`).
- **A2 Rejection.** The reviewer rejects with a code and a note (`→ rejected`); the lead sees the reason, the date from which "Apply again" works (BR-27) and the review route (BR-28).
- **A3 Withdrawal.** While `pending_review`, a lead withdraws the submission to edit it (`→ draft`); the item leaves the queue.
- **A4 Duplicate.** An INN of a verified organisation is refused at submission: "This organisation is already verified on Bedonor. Ask its organisation lead to invite you." (ACC-09). An INN in another open application is flagged, and the reviewer verifies at most one (BR-3).
- **A5 Branches.** A Red Crescent branch or a company's regional branch applies as its own organisation under BR-4.
- **A6 Military unit.** The command's letter replaces the registration proof, the independent contact goes through the RBTC or the serving centre, and the organisation is never listed publicly (BR-18).
- **A7 Change requests.** In `verified`, leads file a renewal (BR-20), a material change (BR-22), a representative change (BR-23) or a permission request (BR-14) as a change request, decided like an application while the verified data stays live.
- **A8 Suspension and lifting.** A platform administrator suspends at once with a code (BR-24) and lifts the suspension when resolved (BR-25).
- **A9 Revocation.** A platform administrator proposes revocation, a second approves, and the effects of section 5.4 run in the same commit (BR-26).
- **A10 Referral.** A TRS-01 or TRS-03 item, a SAF-02 report or a centre's report about an organisation reaches platform administrators as a "Review organisation" Task (BR-30).
- **A11 Ending.** A lead ends verification, or ACC-09 closes or merges the organisation (BR-29).
- **A12 Review of a decision.** A lead asks for a review of a rejection, suspension, revocation or permission decision (BR-28).

### 5.4 States and transitions

`02-lifecycles` has no organisation machine, so this PRD proposes `organisation_verification`, owned by USR-05, as a new [02 §10.4], with its timers in [02 §16.8] and the effects below as a new [02 §15] subsection (Q-1). It uses the shared words of [02 §1.2] and the review states of `drive_request` [02 §11.1] (`pending_review`, `needs_changes`, `rejected`); `verified` keeps the meaning it has in `donation.verified` and `phone_verification.verified`. Each organisation has exactly one record, created with it. ACC-07, ACC-09, DRV-01, DRV-04, DRV-08, GRW-02, REQ-01, MOD-01, GMA-03, SAF-01 and CNT-03 read it and keep no copy ([02 R-1]). Every transition is audited ([02 R-2]) and checked at commit ([02 R-4]); refusing and ending transitions carry a code of the proposed CFG-07 family `organisation_verification` (section 7.4; [02 R-3]).

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | An application is being prepared; the organisation is not verified | The organisation's leads; Platform (state only) | → `pending_review`: submitted with BR-6 to BR-8 met. → `cancelled`: organisation closed or merged away (BR-29) | `org_lead`, `system` | Files deleted after `organisation_verification.draft_retention_days` without an edit; the state stays |
| Pending review / `pending_review` | Submitted; waiting for a platform administrator within the due date | Leads (status, expected date); Platform | → `verified`. → `needs_changes`. → `rejected`. → `draft`: withdrawn by a lead. → `cancelled` (BR-29) | `platform_admin` (a second one under BR-14 (b)), `org_lead`, `system` | Reference and due date; Notify leads "received" [personal, T]; Task to platform administrators |
| Needs changes / `needs_changes` | The reviewer asked for named changes; the response clock runs | Leads (the items); Platform | → `pending_review`: resubmitted, new due date. → `rejected`: found ineligible or forged meanwhile. → `expired`: no answer within `organisation_verification.needs_changes_timeout_days`. → `cancelled` (BR-29) | `org_lead`, `platform_admin`, `system` | Notify leads with the items [personal, T]; one reminder at half the timeout [personal, T] |
| Verified / `verified` | The organisation exists, its representative is authorised, its contacts reach it and its names do not mislead. The mark shows and the permissions held work under BR-13 until valid-until | Public (mark; S6 unless `unlisted`); members; leads; centres (host state); Platform | → `suspended`. → `revoked`. → `expired`: valid-until passed with no renewal in review, or a renewal refused, withdrawn or expired after it (BR-20 (d), BR-21) | `platform_admin` (second for revocation), `org_lead` (ending), `system` | Notify leads [personal, T]; mark and card shown; change requests update data without a transition, audited |
| Suspended / `suspended` | Verification paused with a coded reason while something is checked or fixed; mark and card hidden; permissions unusable; profile and members stay (ACC-09) | Leads (reason label); centres (host state "not verified"); Platform | → `verified`: lifted (BR-25), or by `system` when an approved representative change resolves `no_authorised_representative`. → `expired`: lifted after valid-until, or by `system` at valid-until when the code is `no_authorised_representative`. → `revoked` | `platform_admin` (second under BR-25, BR-26), `system` | Effects below; Notify leads [personal, T]; Tasks to centres; suspension review Task (BR-24) |
| Rejected / `rejected` | The application was refused with a coded reason | Leads (reason text); Platform | → `draft`: "Apply again" under BR-27. → `pending_review`: review upheld (BR-28). → `archived` | `org_lead`, `platform_admin`, `system` | Notify leads with the reason, the apply-again date and the review route [personal, T] |
| Revoked / `revoked` | Verification taken back because its basis no longer holds, or ended by the organisation | Leads (reason label); centres (host state); Platform | → `draft`: "Apply again" under BR-27. → `pending_review`: review upheld. → `archived` | `platform_admin` (maker and checker), `org_lead`, `system` | Effects below; Notify leads [personal, T]; Tasks to centres; TRS-03 Task for codes of category frd |
| Expired / `expired` | An application went unanswered, or a verification was not renewed | Leads; centres (host state); Platform | → `draft`: "Start again", at any time. → `archived` | `system`, `platform_admin` (lift after valid-until), `org_lead` | After a verification: effects below and Notify leads [personal, T] |
| Cancelled / `cancelled` | Stopped before a decision because the organisation was closed or merged away | Platform | → `archived` | `system` | None |
| Archived / `archived` | Retention end state: personal data removed; states, dates and codes kept (PRV-04) | Platform | None (terminal) | `system`, when ACC-09 archives the organisation profile | Anonymisation |

| Flag | On states | Meaning and effect |
|---|---|---|
| `renewal_due` | `verified` | From the first renewal reminder (BR-20) until a renewal is filed |
| `renewal_in_review` | `verified` | A renewal is waiting; the record stays `verified` past valid-until until it is decided |
| `change_pending` | `verified` | A material or representative change is waiting; the verified data stays live (BR-22, BR-23) |
| `representative_missing` | `verified`, `suspended` | No usable authorised representative; the grace of BR-23 runs |
| `unlisted` | Any | Never on S6; generic display name (BR-18) |
| `branch` | Any | A branch of a network, with its parent (BR-4) |

Change requests (A7) are sub-items, not a machine (Q-2), with the statuses `pending_review`, `needs_changes`, `approved`, `rejected`, `withdrawn` and `expired` as `drive_request` [02 §11.1] and [02 §1.2] use those words. They are filed in `verified`, except a representative change, which is also allowed in `suspended` with `no_authorised_representative`, and a review of a decision (BR-28), which is allowed in whatever state the decision left. Permissions are attributes of the record with a grant and removal history.

**Effects of losing verification.** Proposed as a [02 §15] subsection; each owner applies them and owns its screens. [02 §15.1] CS-1 to CS-5 apply: what a suspension or revocation ends stays ended after a lift or an upheld review, and nothing counts as a reliability event.

| Affected object | Suspension; expiry of a verification | Revocation | Lift, renewal or new verification |
|---|---|---|---|
| Mark, S6 card, partner entries of national campaigns (CNT-03) | Gone at the next render | Gone | Shown again |
| Gated actions (BR-12) | Refused by ACC-07 with the reason `organisation_verification` (proposed, Q-4) | Refused | Allowed again |
| Drive requests in `drive_request.draft`, `.pending_review` or `.needs_changes` [02 §11.1] | Kept; submission and approval refused while the host is not verified (proposed for DRV-01); the reviewing centre gets a Task; DRV-01 timers keep running | → `drive_request.cancelled` in the revocation commit, actor the revoking `platform_admin`, code `host_not_verified` (proposed for the CFG-07 family `drive_review`) | Pending ones may be approved again |
| Events hosted in `event.draft`, `event.published` or `event.in_progress` [02 §11.2] | Continue as the centre's events: host roster (DRV-04) and host counter (DRV-05) end at once; host-staffed shifts become centre-staffed and pool-only shifts stop taking sign-ups (DRV-08 BR-29); public pages name the centre as organiser (proposed for SHD-07); the event's `centre_coordinator` gets a Task | As suspension, and the host link is removed for good. For codes of category frd the revoking administrator may choose "Cancel event" per event ([00 §4.6] note M33), with SCH-04 notices to registrants | Host link and access return for events not yet `event.finished` |
| Events in `event.finished` or `event.reported` | Unchanged; certificates already issued stay valid | Unchanged, except that for codes of category frd DRV-05 revokes the organisation's certificates (PUB-10) (proposed) | — |
| Organisation teams (GRW-02) | Organisation link and mark hidden; tallies continue; no new organisation teams | Link removed; the teams continue as donor-led community teams under their champions (proposed for GRW-02) | Link shown again |
| Volunteer pool (DRV-08) | Leads lose pool access; members stay (DRV-08 BR-25, BR-29) | The pool closes (proposed for DRV-08) | Leads regain access |
| Live organisation-authored requests (REQ-01, MOD-01) | Keep running with their centre, because a patient's need never waits on the author's standing; mark removed from cards and channel posts (REQ-04, PUB-04, NTF-06); new organisation requests refused; the responsible centre's `centre_moderator`s get a Task to re-check with the hospital | As suspension; for codes of category frd each live request is also referred to TRS-01, where `request.cancelled` with group `invalid_or_fraud` may follow [02 §3] | Mark shown again |
| Organisation scope of leaderboards (GMA-03) | Hidden | Removed | Shown again |
| Members, profile and the leads' role assignments | Unchanged; members see "Not verified"; ACC-07 checks verification at each action, so no `role_assignment` transition happens | Unchanged; ACC-09 may close the organisation | — |

### 5.5 Screens and key UI elements

- **S1 Verification queue** (Admin Portal). One row per open item: reference, display and legal name in the reader's script, type, region, kind (new, resubmission, renewal, material change, representative change, permission request, review of a decision), submitted, due date, claimed by and flags (possible duplicate, look-alike name, blocklist, report or sanction hit, name mismatch, military unit, `author_requests` asked, branch, second approval waiting). Filters for each column, "Due today" and "Overdue"; default sort by due date; "Claim" and "Release". Empty: "No organisations are waiting." Error: "The queue could not be loaded; nothing has changed."
- **S2 Verification record.** Header with state, flags, valid-until and verified-since; details, with a diff against the verified data for change requests; documents in a watermarked in-browser viewer without download or print; pre-check results; the BR-9 checklist; call log; requested and held permissions against the type allowance; linked items (reports, TRS-03 cases, drive requests, hosted events, organisation teams, pool, organisation requests) as counts with links into their owners' screens, opened only as each owner allows; history with codes, actors and versions; the decision panel of the current state ("Verify", "Ask for changes", "Reject", "Suspend", "Lift suspension", "Propose revocation", "Approve revocation", "Grant permission", "Remove permission", "Decide change", "Declare a conflict of interest"). Read roles see S2 without documents, call notes or controls.
- **S3 Organisation directory.** Every organisation with a record: state, type, region, permissions, valid-until and flags; search by name in either script (LOC-02) or exact INN; filters by state, type, region, permission and flag; counts per state.
- **S4 Verification tab** (leads; web and mini app). A banner per state in plain words with the one next step; the evidence checklist of the type with examples and why each item is needed; the form; uploads with camera capture and a status per file ("Saved", "Not uploaded — retry"); declarations; "Submit for verification"; after submission the reference, expected decision date and "Withdraw to edit"; in `needs_changes` the reviewer's items highlighted on the fields; in `verified` the permissions held, valid-until, "Request a permission", "Renew" (from `renewal_due`), "Report a change", "Change representative" and "End verification"; after a refusal the reason, "Apply again" with its date and "Ask for a review"; history with dates and reason labels.
- **S5 Verified mark.** An icon with "Verified organisation" (Tasdiqlangan tashkilot / Проверенная организация). Tapping it shows: "Bedonor checked on DATE that this organisation is registered and that the person acting for it is authorised. It does not mean that Bedonor or a blood centre endorses its other activities. Bedonor and verified organisations never ask donors or families for money." with "See verification" (S6) and "Report" (SAF-02).
- **S6 Public card and "Check an organisation".** The card shows display name, type, region (district or mahalla for a mahalla committee), "Verified since DATE" and activities by permission ("Organises donor days with blood centres", "Runs donor teams", "Has a volunteer group", "Posts blood requests through blood centres"), the scam warning (SAF-01) and "Report". The lookup takes an exact INN or at least three characters of a name in either script and lists verified, listed organisations only; with no match it says: "No verified organisation matches. Bedonor never asks for money; report anyone who does."

Channel matrix for the leads' steps (V1):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry and status | Complete | Notify (deep link) | Complete | Notify | None |
| Prepare, upload, submit; answer changes; renew; change requests; reviews | Complete | Handoff → mini app | Complete (camera capture) | None | None: centre staff and support never submit for a lead (BR-6 (e)) |
| Decision notices | Complete (S4; inbox, NTF-04) | Notify | Complete | Notify (GSM-7 Latin) | None |
| Check an organisation (anyone) | Complete | Handoff → web | Complete | None | Assisted: staff open S6 for a visitor |
| Recovery: the step is no longer possible | Complete (current state shown, [02 R-4]) | Notify | Complete | None | None |

## 6. Business rules

**Scope**

- **BR-1 Who is verified here.** Organisations of the types of [00 §2.1 Organisation] registered under ACC-09, and any type ACC-09 adds once section 7.3 has its evidence rule. Hospitals and their departments (HOS-02), blood centres, private plasma centres and other facilities (CTR-01, CTR-02; `OD-04`), partners (GRW-06), teams (GRW-02) and individuals are not; an application whose evidence shows one of them is rejected with `wrong_route`, and the text names the right route. The organisation must be registered in Uzbekistan with an INN, except as section 7.3 allows for mahalla committees and military units.
- **BR-2 What verification means.** It confirms that (a) the organisation exists as registered, (b) the representative is authorised to act for it, (c) its official contacts reach it and (d) its names and logo do not mislead. It vouches for nothing else, never makes the organisation part of the blood service and leaves collection with the centres. Donation stays voluntary and no money passes between people or through Bedonor (Law 402-II Art. 4; R-BEN-01 [01 §13]); paid release from work on the donation day is a statutory right, not an incentive (Labor Code ZRU-798 Art. 283).
- **BR-3 One record, one identifier.** One record per organisation. An INN, an INN with a branch name (BR-4) or, for a mahalla committee, an SHD-01 mahalla code belongs to at most one organisation in `verified` or `suspended`. Two open applications with the same identifier are both flagged; "Verify" is refused for the second while the first is `verified` or `suspended`, and the reviewer rejects it with `duplicate_organisation`.
- **BR-4 Branches.** A branch of a network is its own organisation with `branch` set. A branch with its own INN applies normally. A branch without one applies with the parent's INN, a branch name and a letter from the parent's head naming the branch and its representative; if the parent is verified on Bedonor, one of its leads must also confirm in S4 ("Confirm our branch"). Faculties, departments, dormitories and student unions are not branches: their people join the institution (ACC-09).

**Applying**

- **BR-5 Evidence.** Each type needs the items of section 7.3: a registration proof, an authority letter naming the representative and an independent contact route. S4 shows the rule before any upload. Exact Uzbek document names and the legal status of mahalla committees, Red Crescent branches and military units are (unverified) until legal confirms them (Q-6).
- **BR-6 Applicant and declarations.**
  - (a) The submitting lead is in `account.active` at `identity_level.level_1` or higher, not in `identity_level.under_review` [00 §4.2], with a phone binding neither dormant nor marked foreign (ACC-05). Pre-member accounts (LCY-05) never qualify.
  - (b) The submitting lead becomes the authorised representative and must be the person named in the authority letter. S2 compares the name on the letter with the account's declared name, or from ACC-04 its state-verified name, ignoring script, case, apostrophes and patronymic style (LOC-02; [03 §8]). A mismatch is a flag, never an automatic refusal.
  - (c) Declarations, each ticked: "I am authorised to act for ORGANISATION."; "The information and documents are true. A false statement ends verification and may be reported."; "We will not offer donors money or cash-like rewards, ask donors or families for money, or give gifts except to every attendee with the centre's approval." ([00 §2.10 Incentive rule]); "I have read what verification means." (BR-2).
  - (d) Submission asks for step-up confirmation (ACC-05).
  - (e) Support agents, centre staff and platform staff never prepare, submit, answer or declare for a lead ([00 §4.7 SG-9]).
- **BR-7 Files and text.** PDF, JPG or PNG, up to `organisation_verification.max_file_mb` each and `organisation_verification.max_files_count` per submission; password-protected or unreadable files are refused. S4 says "Do not upload passports or ID cards; your identity comes from your account." Identifiers that appear on a document, such as a PINFL or passport number on a power of attorney, are never typed into fields, and free-text fields refuse 14-digit numbers and passport-number patterns [03 §4]. Display names and the `author_requests` statement run through the SAF-05 patterns as reviewer flags; nothing is public before the decision.
- **BR-8 Pre-checks at submission.**
  - (a) Refused, with the reason: a required item or declaration missing; an INN that is not 9 digits [03 §4]; an identifier of BR-3 held by another organisation in `verified` or `suspended`; a display name containing "Bedonor" or an official handle (CFG-05); an identifier of BR-3 whose last refusal or revocation, on this or another organisation profile, is still inside its BR-27 wait or was a terminal frd ending; an applicant failing BR-6 (a).
  - (b) Flagged for the reviewer: the identifier in another open application; a legal or display name close to a CTR-01 centre, a HOS-01 hospital, a verified organisation in the same region or a reserved term (Q-10), compared across scripts (LOC-02); the INN, official phone or representative on a TRS-03 blocklist, named in an open SAF-02 report or under a sanction (shown only as "account restricted"); a name mismatch (BR-6 (b)); a representative who already represents another organisation (allowed).

**Reviewing**

- **BR-9 Review.**
  - (a) An item is due at 23:59 Asia/Tashkent on the `organisation_verification.review_sla_working_days`-th working day after its submission day, counted by the CFG-03 calendar; the lead sees that date. The claiming reviewer gets a Task on the due day; overdue items give every platform administrator a Task each working day.
  - (b) The reviewer records pass, fail or not applicable, with an optional note, for each checklist item: the registration proof matches the legal name, INN, type and address; a public state source shows the INN as an active organisation where such a source exists (unverified availability, Q-7); the authority letter names the representative, is signed by the head or a deputy with written authority, is dated no more than `organisation_verification.authority_letter_max_age_days` before submission and is on letterhead with a stamp where the organisation uses one; the independent contact under (c) is made; names and logo do not mislead (BR-16); the permissions asked are allowed and, for `author_requests`, the patients served fit the organisation.
  - (c) The independent contact is a call to a number taken from a source other than the application (the organisation's website, an official or business directory [03 §12], a public state source, the RBTC or the serving centre) in which someone in a stated position confirms the organisation and the representative. When no such number exists, an email from the organisation's own domain, or confirmation by a `centre_coordinator` who has worked with the organisation, counts. A call only to the number typed in the application never counts.
  - (d) "Verify" needs every checklist item passed or not applicable, one confirmed contact under (c) and step-up.
- **BR-10 Claiming and conflicts.** A reviewer claims an item before deciding it; an overdue item may be taken over by any platform administrator. A platform administrator who is a member or lead of the organisation (ACC-09) cannot claim, decide, approve or otherwise act on its record; anyone else with a connection uses "Declare a conflict of interest", which releases the item (extends [00 §4.7 SG-2], proposed).
- **BR-11 Decisions.** "Ask for changes" names at least one coded item and may add a note to the lead of up to 500 characters. "Reject" takes one code of section 7.4, a note to the lead of 10 to 500 characters, shown unless the code is internal-only, and an optional internal note. "Verify" sets the permissions granted, the approved display names in both scripts and `unlisted` where BR-18 applies. Each lead edit creates a new version; a decision on a version the organisation has since changed or withdrawn is refused with "Changed by the organisation — reload", and of two decisions the first committed wins ([02 R-4]).

**Permissions**

- **BR-12 Permission keys.** Each unlocks only the capabilities named, within the owner's own rules:
  - `host_drives`: submitting drive requests (DRV-01; [02 §11.1.2] invariant 1), being an event's host (SHD-07), the host roster (DRV-04) and the host counter and report (DRV-05);
  - `run_teams`: organisation teams and sub-teams (GRW-02) and the organisation scope of leaderboards (GMA-03);
  - `manage_volunteers`: the volunteer pool and host-staffed or pool-only shifts (DRV-08 BR-3, BR-6, BR-25);
  - `author_requests`: blood requests authored as the organisation (REQ-01; [00 §4.6] note M03). They always go to centre moderation (MOD-01) and are never auto-approved, because `OD-07` covers only desk-authored and verified-department requests; PRV-05 applies as for any requester.

  Being named as an event's partner organisation or a national campaign's partner (CNT-03) needs verification only, no permission.
- **BR-13 Allowance and use.** A permission is granted only if ACC-09's table allows it for the type; until ACC-09 publishes that table, section 7.2 is the seeded default (Q-5). A permission is usable only while, at the moment of each action ([00 §4.7 SG-6]): the record is `verified`; the permission is held; the type allows it; the CFG-06 flags of the feature and the organisation's region are on and no kill switch covers the action (SG-7); and the acting lead meets ACC-07's partner-tier preconditions (identity level 1, the current `undertaking_organisation_roster` before any roster, step-up per roster session; ACC-07 BR-6). A refusal for missing verification or permission uses the reason `organisation_verification` (Q-4) and links leads to S4.
- **BR-14 Granting and removing permissions.**
  - (a) The reviewer grants permissions at verification, or later on a lead's permission request carrying a justification of 20 to 500 characters.
  - (b) Granting `author_requests` needs a second platform administrator who did not review the item, with step-up. Until then the item shows "Second approval needed" and every other platform administrator gets a Task each working day.
  - (c) A platform administrator removes a permission at once with a code and an internal note; leads are told; the objects of that permission follow the effects of section 5.4 for revocation.
  - (d) A removed or refused permission may be requested again after `organisation_verification.reapply_wait_days`, never after a code of category frd.
  - (e) An approved type change removes the permissions the new type does not allow, with `type_changed` (BR-22).

**Display**

- **BR-15 Verified mark.** The mark renders only from the live state of a record in `verified`, never from a cached or copied value, on the surfaces that show the organisation: its profile (ACC-09); event pages and calendar entries where it is host or partner (SHD-07, GRW-05); team pages (GRW-02); organisation-authored request cards and channel posts where SAF-01 places it (REQ-04, PUB-04, NTF-06); partner entries of national campaigns (CNT-03); share cards rendered while it is verified (GRW-08). It never appears on a person, because identity levels stay private [00 §2.14 Verified mark]. It always carries the verification date and opens S5. Share images already sent cannot be recalled, so S6 is the reference (E-31).
- **BR-16 Names and logo.** The display name, in Latin and Cyrillic (LOC-02) and 2 to 80 characters long, is the legal name or a recognisable short form of it. It never contains "Bedonor", an official handle (CFG-05) or "official" in any language (rasmiy, официальный), and contains the name of the Ministry of Health, the RBTC, a centre or a hospital only where the registered legal name does. The logo (ACC-09) must not imitate the emblem of Bedonor, a centre or a state body. "Verify" and the approval of a name or logo change are refused while the approved display name or logo breaks this rule. After verification, name and logo changes are material changes (BR-22).
- **BR-17 Public card and lookup.** S6 shows only records in `verified` without `unlisted`, with the fields of section 5.5, and never the INN, address, representative, leads, phone, documents, history or reasons. The lookup accepts an exact INN or at least three characters of a name, returns at most 20 results, is rate-limited per device and network (SAF-03), and answers in the same way for organisations that are unverified, suspended, expired, revoked or unknown. The card is not indexed by search engines (Q-9).
- **BR-18 Military units.** Always `unlisted`. Their display name is "Military unit" with the city (Harbiy qism / Воинская часть) unless the command's letter asks for another name that the reviewer accepts; the unit number is visible to platform administrators only. Evidence is the command's letter, confirmed through the RBTC or the serving centre (section 7.3). Events they host default to private visibility (proposed for SHD-07). Whether more is needed is for legal with the RBTC (unverified, Q-6).

**Validity and changes**

- **BR-19 Validity.** Verification is valid until 23:59 Asia/Tashkent on the date `organisation_verification.validity_months` after the decision; an approved renewal resets it from the renewal decision date. "Verified since" shows the start of the current unbroken verified period.
- **BR-20 Renewal.**
  - (a) Leads are reminded `organisation_verification.renewal_reminder_days` before valid-until, and `renewal_due` is set at the first reminder.
  - (b) A renewal is a change request with confirmation that the registered details are unchanged (or a material change with its proof, BR-22), a fresh authority letter meeting BR-9 (b) and the declarations again.
  - (c) A renewal filed before valid-until keeps the record `verified` with `renewal_in_review` until it is decided, even past valid-until.
  - (d) An approved renewal clears the flags. A rejected, withdrawn or expired renewal lets the record expire at valid-until, or at once if that date has passed (`verified → expired`, `system`).
- **BR-21 Expiry.** At valid-until, a `verified` record with no renewal in review becomes `expired` with `validity_ended`, and the effects of section 5.4 apply. "Start again" is available at any time.
- **BR-22 Material changes.** A change of legal name, type, INN, region of the legal address, display name or logo is a change request with the evidence the change needs (a new registration proof for a legal name, type or INN). Until it is decided, the verified data stays live and `change_pending` is set; approval replaces it, runs BR-3, BR-8 (a) and BR-13 again and removes disallowed permissions. A change to a type outside BR-1 is rejected with `wrong_route`. Other profile edits (description, website, contact person) are ACC-09 edits without review.
- **BR-23 Authorised representative.**
  - (a) A verified organisation has exactly one authorised representative, who is one of its leads with a usable lead role.
  - (b) Another lead becomes representative through a representative change request with an authority letter naming them (BR-9 (b)).
  - (c) When the representative stops being a lead, or their account leaves `account.active` ([02 §15.2]; death through USR-09), `representative_missing` is set and every other lead is told. If no representative change is approved within `organisation_verification.representative_replace_days`, `system` suspends the record with `no_authorised_representative`; approving one later lifts that suspension (`suspended → verified`, `system`).
  - (d) Further leads invited by an existing lead (ACC-09; [00 §6.2] PR-6) need no review; every lead is told of each new lead.

**Suspension, revocation and review**

- **BR-24 Suspension.** A platform administrator suspends a `verified` record at once with a code of section 7.4, an internal note of 10 to 1,000 characters and an optional message to the leads. Neither step-up nor a second person is asked, so that protection is never slowed down. The effects of section 5.4 run in the same commit. The suspending administrator gets a "Suspension review" Task after `organisation_verification.suspension_review_days` and again after each further period until the suspension is lifted or replaced by a revocation.
- **BR-25 Lifting.** A platform administrator lifts a suspension with a note and step-up; a suspension coded in category frd or cnd also needs a second platform administrator. A lift after valid-until leads to `expired`, and the leads are invited to start again. An approved representative change lifts `no_authorised_representative` automatically (BR-23 (c)).
- **BR-26 Revocation.**
  - (a) A platform administrator proposes the revocation of a `verified` or `suspended` record with a code, an internal note and a message to the leads; a second platform administrator approves with step-up. A proposal suspends nothing by itself: the maker suspends first when protection is needed.
  - (b) The proposal lists, by kind and count, the objects the effects of section 5.4 will change and, for codes of category frd, offers per hosted event "Keep as the centre's event" (default) or "Cancel event" ([00 §4.6] note M33).
  - (c) Approval commits the transition and the effects together. A step that fails becomes a Task for the owning centre or the platform administrators and never undoes the revocation.
  - (d) For codes of category frd, a TRS-03 Task opens with the INN, official phone and representative; TRS-03 decides on blocklisting.
  - (e) The maker may withdraw an unapproved proposal; a proposal waits until decided, with Tasks to the other platform administrators each working day. System revocations (BR-29) need no checker.
- **BR-27 Applying again.** From `rejected` or `revoked`, "Apply again" (`→ draft`) works `organisation_verification.reapply_wait_days` after the decision, and at once after `ended_by_organisation`; from `expired`, "Start again" works at any time. After a code of category frd the ending is terminal ([02 R-6]) and its identifier (BR-3) is refused for any organisation (BR-8 (a)).
- **BR-28 Review of a decision.** Within `appeal.window_days` [02 §13.3.3] a lead may ask for a review of a rejection, a suspension, a revocation, a refused permission request or a permission removal, with a statement of up to 2,000 characters and optional files under BR-7. A platform administrator who took no part in the decision, its approval or the related suspension decides within `appeal.decision_working_days`; the decision stays in force meanwhile. Upheld: a rejection or revocation moves to `pending_review` claimed by that reviewer, a suspension is lifted, or a permission is granted (BR-14 (b) for `author_requests`). Dismissed: the reasoned answer is final on the platform and names the complaint route (USR-07). Using "Apply again" withdraws an open review. This is proposed as an extension of `appeal` [02 §13.3] with `platform_admin` as reviewer (Q-8); until then it runs as a USR-05 change request with the same rules.

**Organisations, people and records**

- **BR-29 Closure, merge and ending.** When ACC-09 closes an organisation, its record moves from `draft`, `pending_review` or `needs_changes` to `cancelled`, and from `verified` or `suspended` to `revoked` with `organisation_closed`. When ACC-09 merges a duplicate profile into another, the merged profile's record moves the same way with `duplicate_merged` ([02 §15.1] CS-7); verification never moves between profiles, so an unverified survivor applies. A lead ends verification with "End verification" and step-up (`verified → revoked`, `ended_by_organisation`). These revocations run the effects of section 5.4 without the frd choices.
- **BR-30 Referrals and the people behind.** A TRS-01 or TRS-03 item, a SAF-02 report about an organisation or a centre's report reaches platform administrators as a "Review organisation" Task with the item linked; a `platform_moderator` refers from its own item. Nothing changes until a platform administrator acts, except that when a lead of a `verified` organisation is banned with `fraud_or_scam` or `impersonation` (USR-04), `system` suspends the record with `under_investigation` in the same commit. Other sanctions on a lead change nothing here beyond BR-23.
- **BR-31 Documents and retention.** Only platform administrators open documents and call notes, in the S2 viewer, each opening audited; read roles see the file list only. Files in a `draft` are deleted after `organisation_verification.draft_retention_days` without an edit. The files of the version that led to the current verification are kept while the record is `verified` or `suspended` and for `organisation_verification.evidence_retention_months` after it leaves those states; files of other versions, rejected applications and decided change requests are kept for `organisation_verification.evidence_retention_months` after their decision. Then they are deleted, keeping the checklist, call log, codes and decisions. A legal hold (PRV-04), an open review (BR-28) or a TRS-03 case postpones deletion. Archiving follows the organisation profile (ACC-09, PRV-04).
- **BR-32 Audit.** Every transition, change request and decision, permission change, claim, conflict declaration, document opening, call-log entry, second approval and S6 lookup count (never the query text) is recorded with actor, role and scope used, codes, before and after values and time (PRV-03; [02 R-2]; [00 §4.7 SG-13]).
- **BR-33 Channels.** Decisions are taken only in the Admin Portal. Leads act on the web and in the mini app. Bot and SMS messages carry notices and links only, never documents, decisions or internal-only reasons.
- **BR-34 Flags and switches.** The CFG-06 regional flags for organisations (ACC-09) and for each gated feature decide where USR-05 is offered and where permissions work. Turning one off blocks the actions it covers and never moves a record ([02 R-7]); timers keep running.
- **BR-35 Time.** Dates and times are Asia/Tashkent and working days follow the CFG-03 calendar ([02 R-5]). A `needs_changes` timeout that would end during a platform incident declared in OPS-05 is extended by the incident's length.

Parameters, proposed for [02 §16.8] as seeded configuration without an in-product editor at V1:

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `organisation_verification.review_sla_working_days` | 5 working days | `platform_admin` (configuration release) | BR-9 |
| `organisation_verification.needs_changes_timeout_days` | 30 days | `platform_admin` (configuration release) | A1, 5.4 |
| `organisation_verification.draft_retention_days` | 60 days after the last edit | `platform_admin` with legal (PRV-04) | BR-31 |
| `organisation_verification.validity_months` | 24 months | `platform_admin` (configuration release) | BR-19 |
| `organisation_verification.renewal_reminder_days` | 60 and 14 days before valid-until | `platform_admin` (configuration release) | BR-20 |
| `organisation_verification.authority_letter_max_age_days` | 90 days before submission | `platform_admin` (configuration release) | BR-9 |
| `organisation_verification.representative_replace_days` | 30 days | `platform_admin` (configuration release) | BR-23 |
| `organisation_verification.suspension_review_days` | 14 days | `platform_admin` (configuration release) | BR-24 |
| `organisation_verification.reapply_wait_days` | 30 days | `platform_admin` (configuration release) | BR-14, BR-27 |
| `organisation_verification.evidence_retention_months` | 12 months | `platform_admin` with legal (PRV-04) | BR-31 |
| `organisation_verification.max_file_mb`; `organisation_verification.max_files_count` | 10 MB; 10 files | `platform_admin` (configuration release) | BR-7 |
| `appeal.window_days`; `appeal.decision_working_days` | As in [02 §13.3.3] (read, not owned) | SAF-04 | BR-28 |

## 7. Data

### 7.1 Verification record

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Reference | Text "OV-" plus 8 digits (proposed) | System | Unique | Leads, platform roles |
| Organisation | ACC-09 reference | System | One record per organisation | — |
| State; flags; version | Enum (section 5.4); set; integer | System | Section 5.4, BR-11 | Leads see state and flags in plain words |
| Valid until; verified since | Dates | When verified | BR-19 | "Verified since" public on S6 |
| Legal name | Text in Latin and Cyrillic | Yes | 2-200 characters each (LOC-02) | Not personal; leads, platform roles |
| Display name | Text in Latin and Cyrillic | Yes | 2-80 characters; BR-16 | Public once verified |
| Type | ACC-09 type | Yes | BR-1 | Public once verified |
| INN | 9 digits | Yes, except as section 7.3 allows | [03 §4]; BR-3, BR-8 | Never on S6; leads, platform roles |
| Branch | Parent organisation or parent name; branch name | When BR-4 applies | 2-100 characters | — |
| Legal address | Region and district (SHD-01 codes); mahalla (SHD-01); text; landmark (mo'ljal) | Region, district and text yes; mahalla for a mahalla committee | Text up to 200, landmark up to 100 characters [03 §7] | Region (and mahalla for a committee) public; rest leads, platform roles |
| Official phone | Phone, E.164 | Yes | +998 number [03 §5]; landlines allowed | Leads, platform roles |
| Official email; website or Telegram channel | Email; URL (https or t.me) | No | Format checks | Leads, platform roles |
| Military unit number | Text | For military units | Up to 20 characters | `platform_admin` only (BR-18) |
| Authorised representative | Lead's account; position; name as written on the letter | Yes | Position 2-100 characters | Personal; leads, platform roles |
| Documents | Kind (registration proof, authority letter, type-specific, other); file; pages; uploaded by; time; version | Per section 7.3 | BR-7 | Personal where they name people; open only to `platform_admin` (BR-31) |
| Declarations | Each of BR-6 (c) with text version, account and time | Yes | All four ticked | Personal |
| Permissions requested; statement | Set of BR-12 keys; text | Statement for `author_requests` | Statement 20-500 characters | Leads, platform roles |
| Permissions held | Per key: granted at, by, checker; removed at, by, code | System | BR-12 to BR-14 | Activities public on S6 |
| Pre-check results | Flag kind, source, time | System | BR-8 | Platform roles |
| Checklist | Item; pass, fail or not applicable; note up to 500 characters | Before "Verify" | BR-9 (b), (d) | Platform roles |
| Call log | Number (E.164); source (website, directory, state source, RBTC or centre, organisation email domain, centre coordinator, other with text); time; outcome (confirmed, not confirmed, no answer); position of the person; note up to 500 characters | One confirmed entry before "Verify" | BR-9 (c) | Personal (position); `platform_admin` only |
| Claim | Reviewer; time | System | BR-10 | Platform roles |
| Decision | Action; code; note to leads 10-500 characters; internal note up to 1,000; reviewer; checker; version decided | Per BR-11, BR-24 to BR-26 | Section 7.4 | Leads see the note unless the code is internal-only |
| Change request | Kind (renewal, material change, representative change, permission request, review of a decision); status; items; statement up to 2,000 characters; files; decision | Yes | BR-14, BR-20, BR-22, BR-23, BR-28 | As for the record |
| Suspension | Code; internal note; message to leads up to 500 characters; next review date | Code and note | BR-24 | Leads see the label and the message |
| Revocation proposal | Code; notes; maker; checker; per-event choices; affected-object counts | Yes | BR-26 | Platform roles |
| History | Transition or change, actor, role, code, channel, time | System | [02 R-2] | Leads see dates, states and labels |

All times are Asia/Tashkent. S6 lookups return at most 20 results per query.

### 7.2 Type allowance assumed until ACC-09 confirms it (Q-5)

| Type | `host_drives` | `run_teams` | `manage_volunteers` | `author_requests` |
|---|---|---|---|---|
| Company | Yes | Yes | Yes | No |
| University | Yes | Yes | Yes | No |
| College | Yes | Yes | Yes | No |
| Mahalla committee | Yes | Yes | Yes | No |
| NGO | Yes | Yes | Yes | Yes |
| Red Crescent branch | Yes | Yes | Yes | Yes |
| Military unit | Yes | Yes | No | No |
| Sports club | Yes | Yes | Yes | No |

### 7.3 Evidence by type (document names unverified, Q-6)

| Type | Registration proof | Authority letter signed by | Independent contact (BR-9 (c)) | Notes |
|---|---|---|---|---|
| Company, including a sole trader's business | A state document showing name and INN, such as a registration certificate or a register extract | The director, or a power of attorney | Website, business directory [03 §12], public state source | A sole trader's PINFL is never entered (BR-7) |
| University, college | A register extract or, for a state institution, its founding act or tax registration notice, showing name and INN | The rector or director, or a deputy with written authority | Official website; the supervising ministry's published list | Faculties and student unions join the institution (BR-4) |
| Mahalla committee | None when the mahalla is in SHD-01; the committee's INN where it has one | The chair (rais), with the committee's stamp | The district khokimiyat's published number, or a `centre_coordinator` who has worked with the committee | One verified committee per SHD-01 mahalla (BR-3) |
| NGO | Certificate of state registration of a non-governmental non-commercial organisation, with INN | The head named in the charter | Website or official channel, public state source | `author_requests` needs the statement of patients served |
| Red Crescent branch | The branch's own registration with INN, or the national society's INN with a headquarters letter naming the branch | The branch head, with the headquarters letter | The headquarters' published contacts | `branch` set (BR-4) |
| Military unit | None: the command's letter on letterhead (BR-18) | The unit commander or a deputy | The RBTC or the serving centre that runs donor days with the unit | `unlisted`; unit number restricted |
| Sports club | Registration proof with INN | The club's head | Website, federation or league listing | Unregistered fan groups are teams (GRW-02) |

### 7.4 Reason codes (proposed CFG-07 family `organisation_verification`, Q-3)

Categories follow CFG-07; (i) marks internal-only codes, shown to leads as "The organisation did not meet the verification requirements."

| Bound to | Codes |
|---|---|
| `→ needs_changes` | inf: `document_unreadable`, `document_missing`, `translation_needed`, `authority_letter_outdated`, `details_inconsistent`, `name_mismatch`, `contact_unreachable`, `name_or_logo_misleading` |
| `→ rejected` | ver: `registration_not_confirmed`, `authority_not_confirmed`; scp: `wrong_route`, `type_not_eligible`, `not_registered_in_uzbekistan`; dup: `duplicate_organisation`; cnd: `misleading_name_or_logo`, `money_or_incentives_offered`; frd: `forged_document` (i), `impersonation` (i), `suspected_fraud` (i); oth: `other` |
| `→ suspended` | frd: `under_investigation` (i); cnd: `reported_conduct`, `incentive_rule_breach`, `money_requested`; ver: `documents_in_doubt`; sys: `no_authorised_representative`; oth: `other` |
| `→ revoked` | ver: `organisation_dissolved`, `authority_withdrawn`, `registration_invalid`; cnd: `serious_misuse`, `repeated_conduct_breach`; frd: `forged_document` (i), `impersonation` (i), `fraud_confirmed` (i); per: `ended_by_organisation`; sys: `organisation_closed`; `shared_system`: `duplicate_merged` |
| `→ expired`, `→ cancelled` | sys: `validity_ended`, `needs_changes_unanswered`, `organisation_closed`; `shared_system`: `duplicate_merged` |
| Permission removal or refusal; change-request rejection | cnd: `permission_misused`; scp: `type_changed`, `no_longer_needed`; ver: `change_not_confirmed`; frd: `forged_document` (i); oth: `other` |

Reference data read: types and their allowance (ACC-09); regions, districts and mahallas (SHD-01); centre and hospital names (CTR-01, HOS-01); official handles (CFG-05); the reserved-terms list and the working-day calendar (CFG-03; the list is seeded configuration, Q-10); blocklists (TRS-03); declaration and terms versions (PRA-01, PRA-03).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two applications with one INN arrive together | Both flagged; once one is `verified`, "Verify" is refused for the other, which is rejected with `duplicate_organisation`, and its leads are told to ask for an invitation (BR-3) |
| E-2 | Someone applies with the INN of a verified organisation | Refused at submission and audited; repeated attempts feed SAF-03 and TRS-03 patterns; the verified organisation is not told automatically (BR-8) |
| E-3 | The reviewer is a member or lead of the organisation | Cannot claim, decide or approve; a crafted request is refused (BR-10) |
| E-4 | Two reviewers decide at once, or a reviewer decides while a lead edits or withdraws | First commit wins; a decision on an outdated version is refused with "Changed by the organisation — reload" (BR-11) |
| E-5 | The representative's account is suspended, banned, deleted or merged, or the person dies, during review | "Verify" is refused while the representative is not usable; the reviewer asks for changes, or the leads withdraw and resubmit through another lead (BR-6, BR-23) |
| E-6 | The representative leaves after verification | `representative_missing`, other leads told, suspension after `organisation_verification.representative_replace_days` without an approved change (BR-23) |
| E-7 | The only lead dies or is banned | As E-6; ACC-09 decides how a new lead joins; nobody can use the permissions meanwhile; a ban for fraud or impersonation suspends at once (BR-30) |
| E-8 | A hospital, blood centre or private plasma centre applies as an organisation | Rejected with `wrong_route`, naming HOS-02, CTR-02 or CTR-01 (`OD-04`) (BR-1) |
| E-9 | A foreign organisation with no Uzbek registration | Rejected with `not_registered_in_uzbekistan`; a registered local branch may apply; accredited representative offices wait for legal (Q-6) |
| E-10 | A company plans cash bonuses for employees who donate | Changes asked or rejection with `money_or_incentives_offered`; paid release and the rest day are rights, not incentives; event gifts follow the incentive rule (BR-2, DRV-02) |
| E-11 | An NGO raises money for patients outside Bedonor | Not refused for that alone; money wording on Bedonor is auto-held (SAF-05); asking donors or families for money is a suspension reason (BR-24) |
| E-12 | A forged or edited document | Rejected with `forged_document`; leads see the generic text; TRS-03 Task; terminal (BR-26 (d), BR-27) |
| E-13 | A real organisation, but a fake authority letter | The independent call reveals it; rejected with `authority_not_confirmed` or `forged_document`; the reviewer may warn the organisation by phone; nobody else is messaged |
| E-14 | A look-alike name ("Bedonor Ko'ngillilari", "Qon Markazi Fondi") | "Bedonor" refused at submission; other look-alikes flagged and changed or rejected with `misleading_name_or_logo`; a scam pattern becomes `impersonation` with a TRS-03 Task (BR-8, BR-16) |
| E-15 | Two genuine organisations share a name in different regions | Both may be verified; the mark and S6 show the region |
| E-16 | Cyrillic documents, a Latin form, names without apostrophes | Compared across scripts and apostrophe glyphs (LOC-02, [03 §8]); script alone never raises a flag |
| E-17 | Documents in a language other than Uzbek, Russian, Karakalpak or English | Changes asked with `translation_needed` |
| E-18 | Nobody answers the official number | Changes asked with `contact_unreachable`, inviting a call-back time or another official contact (BR-9 (c)) |
| E-19 | A mahalla committee with no INN and no published number | SHD-01 mahalla plus the chair's letter; contact through the khokimiyat or a `centre_coordinator` (section 7.3) |
| E-20 | A second committee applies for the same mahalla | Treated as a duplicate on the mahalla code (BR-3) |
| E-21 | A military unit applies without the command's letter | Cannot submit; S4 explains the route through the serving centre or the RBTC (BR-18) |
| E-22 | A mahalla committee asks for `author_requests` | Not offered; a crafted grant is refused (BR-13) |
| E-23 | Re-registration changes the type (NGO to company) or the INN | Material change with new proof; disallowed permissions removed with `type_changed` and their objects follow section 5.4; an old INN is released (BR-22, BR-14 (e)) |
| E-24 | A renewal filed on the last day is decided after valid-until | Stays `verified` with `renewal_in_review` until the decision (BR-20 (c)) |
| E-25 | No renewal | `expired` at 23:59 on valid-until; effects apply; "Start again" (BR-21) |
| E-26 | Verification lapses or is suspended on the day of a mobile session | The session runs as the centre's: host roster and counter stop at once, desk check-in continues (DNR-01, SCH-03), the `centre_coordinator` gets a Task (section 5.4) |
| E-27 | A step of a revocation fails (an event cannot be cancelled) | The revocation stands; the failed step becomes a Task and is retried (BR-26 (c)) |
| E-28 | No second platform administrator is available | The item waits with daily Tasks; a single-person suspension protects meanwhile (BR-14 (b), BR-24, BR-26) |
| E-29 | An upload fails on a slow connection | The file shows "Not uploaded — retry"; submission is refused until every required file is saved; nothing unsaved is shown as done |
| E-30 | Mass lookups on S6 | Rate-limited (SAF-03); at most 20 results; identical answers for every state that is not listed (BR-17) |
| E-31 | A screenshot of the mark appears on a fake Telegram post | S6 is the reference; reports go to TRS-03; CNT-02 may publish an impersonation warning |
| E-32 | The organisation's region, or a gated feature, is not enabled (CFG-06) | Records keep their state and timers; the actions are blocked ([02 R-7], BR-34) |
| E-33 | ACC-09 closes the organisation while an application waits, or merges a verified duplicate into an unverified profile | `cancelled`; or `revoked` with `duplicate_merged` and nothing transfers to the survivor (BR-29) |
| E-34 | A lead asks for a review and then applies again | The review is withdrawn (BR-28) |
| E-35 | A suspension under investigation is still open at valid-until | Stays `suspended`; a later lift gives `expired`; revocation remains possible (BR-25) |
| E-36 | A platform incident during a `needs_changes` period | The timeout is extended by the incident's length (BR-35) |
| E-37 | Public holidays and moved working days | Due dates skip them by the CFG-03 calendar (BR-9 (a)) |
| E-38 | A lead with no linked Telegram, or with a dormant or foreign-marked number | SMS only to a verified active number ([00 §5.1] MS-5); otherwise S4 and the inbox, which always show the current state |
| E-39 | A lead with low digital skills (mahalla committee, small club) | Camera capture in the mini app, one item per step with examples and plain-language reasons; support (USR-06) explains by Telegram or phone but never submits; a centre coordinator may help in person while the lead acts from their own account (BR-6 (e)) |

## 9. Notifications and integrations

Every message is `personal` and transactional (T), outside the contact budget [00 §5.1]. Messages name the organisation and never a donor or patient (MS-3), go only to verified, active destinations (MS-5), use the GSM-7 Latin variant by SMS with the reason label at most, carry the official-handle footer in the bot (MS-7), and show internal-only codes only as the generic text of section 7.4. The [02 §15.2] account cascades override them (MS-6).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Application received | `draft → pending_review`; resubmission | Every lead | `personal` | T | Bot, SMS fallback, inbox (NTF-04) | Reference and expected decision date |
| Item to review | Same; change request or review filed | `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram | Type and region only |
| Due today; overdue | BR-9 (a) | Claiming reviewer; when overdue every `platform_admin`, each working day | `personal` | T | Task, Telegram | — |
| Changes needed; reminder | `→ needs_changes`; half the timeout | Every lead | `personal` | T | Bot, SMS fallback, inbox | The items to fix |
| Verified | `→ verified` | Every lead | `personal` | T | Bot, SMS fallback, inbox | Permissions, valid-until, the roster undertaking (PRA-03) |
| Not verified | `→ rejected` | Every lead | `personal` | T | Bot, SMS fallback, inbox | Label, apply-again date, review route |
| Application ended | `needs_changes → expired` | Every lead | `personal` | T | Bot, SMS fallback, inbox | "Start again" |
| Renewal due | BR-20 (a), at each reminder | Every lead | `personal` | T | Bot, SMS fallback, inbox | Valid-until |
| Verification ended | `verified → expired`; `suspended → expired` | Every lead; `centre_coordinator`s of affected drive requests and events | `personal` | T | Leads: bot, SMS fallback, inbox; staff: Task | — |
| Verification paused | `→ suspended` | Every lead; centres as in section 5.4 | `personal` | T | Leads: bot, SMS fallback, inbox; staff: Task | Label, what stops, how to resolve |
| Verification restored | `suspended → verified` | Every lead; the same centres | `personal` | T | As above | — |
| Verification withdrawn | `→ revoked` | Every lead; centres; `centre_moderator`s of live organisation requests | `personal` | T | As above | Label; apply-again date where allowed |
| Second approval needed | BR-14 (b), BR-25, BR-26; each working day | Other `platform_admin` holders | `personal` | T | Task, Telegram | — |
| Representative missing; reminder | BR-23 (c); half the grace | The other leads | `personal` | T | Bot, SMS fallback, inbox | Deadline |
| New lead | BR-23 (d) | Every lead | `personal` | T | Bot, inbox | New lead's given name |
| Permission or change decided | BR-14, BR-20, BR-22, BR-23 | Every lead | `personal` | T | Bot, SMS fallback, inbox | — |
| Review decided | BR-28 | Every lead | `personal` | T | Bot, SMS fallback, inbox | Reasons; the USR-07 route when dismissed |
| Review organisation; suspension review | BR-30; BR-24 | `platform_admin` holders; the suspending administrator | `personal` | T | Task | — |

- **Calls:** ACC-09 (organisation, leads, types, allowance, closure, merges), ACC-07 (permission decision and refusal reason), ACC-03 and ACC-04 (levels, names), ACC-05 (step-up), LOC-02 (cross-script comparison), SHD-01, CTR-01, HOS-01, CFG-03, CFG-05, CFG-06, CFG-07, TRS-03 (blocklists, Tasks), SAF-02 (reports), SAF-03 (rate limits), SAF-05 (patterns), USR-04 (sanction states), PRA-01 and PRA-03 (declaration and terms versions), NTF-01 and NTF-03 (messages), PRV-03 (audit), PRV-04 (holds, retention), OPS-05 (incidents).
- **Called by:** ACC-07 at each gated action of DRV-01, DRV-04, DRV-05, DRV-08, GRW-02, REQ-01 and GMA-03; the renderers of the mark and card (ACC-09, SHD-07, GRW-05, GRW-08, REQ-04, PUB-04, NTF-06, CNT-03, SAF-01); USR-06 (read); TRS-01 and TRS-03 (referrals); OPS-01 (audit search); ANA-02 (trust-and-safety analytics).

## 10. Permissions and privacy

- **Matrix.** [00 §4.6 M47]: `org_lead` own, `platform_admin` full, `platform_moderator` and `support_agent` read, every other role none. USR-05 narrows it: read roles never see documents or call notes (BR-31); a second `platform_admin` approves `author_requests` grants, revocations and lifts of frd or cnd suspensions (BR-14, BR-25, BR-26); nobody acts on an organisation they belong to (BR-10). The proposed wording of note M47 is in Q-4.
- **Personal data.** Organisation data (names, INN, address, official phone) is not personal data. The representative's and leads' names and positions, the letters that name them, the declarations, the positions recorded in the call log and review statements are personal data. USR-05 holds no health data and no special data under the Personal Data Law ZRU-547 (2019) Art. 25, and never extracts identifiers from documents (BR-7).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Application, documents and declarations naming the representative | The representative's consent given at submission and the organisation terms accepted at registration (ACC-09, PRA-03); the ZRU-547 article to be named by legal in the PRV-04 register (unverified, as in ACC-07) | Platform operator (`OD-14` default: accounts) | File hosting as legal sets under `OD-14`; Telegram and SMS gateways for notices |
| Call log (position of the confirming person) | The verification purpose under the organisation terms; minimal fields | Platform operator | None |
| Public card and lookup | Organisation data only | Platform operator | None |
| Referrals from TRS-01, TRS-03 and SAF-02 | Their owners' bases | Platform operator | None |

- **Consent.** No consent beyond the submission; members are never asked for anything.
- **Retention and deletion.** BR-31. When a lead's account is deleted (ACC-06), the record keeps its decisions with the actor pseudonymised (PRV-03); legal holds follow PRV-04.
- **Disclosure.** Nothing is passed to third parties; requests from authorities go through PRA-04 (V1).
- **Audit.** BR-32.

## 11. Localization and regional notes

- The Admin Portal works in uz-Latn, uz-Cyrl, ru and en. S4, S5 and S6 work in uz-Latn, uz-Cyrl and ru, with en and Karakalpak from LOC-04 [03 §8]. Texts, reason labels and permission labels come from LOC-03; keys are never translated.
- Organisation names are stored in both scripts (LOC-02); comparisons ignore script, case and apostrophe glyphs (o', g', oʻ, gʻ) and tolerate Russian spellings of Uzbek words (Тошкент, Ташкент) [03 §8]. Authority letters name people as Familiya Ism Otasining ismi; messages use the given name [03 §8].
- INN has 9 digits [03 §4]. Phones display as +998 90 123 45 67 and are stored in E.164; landlines are valid official numbers but never receive codes [03 §5].
- Regions use the [03 §3] names in the reader's script; mahallas come from SHD-01; addresses carry a landmark (mo'ljal) [03 §7].
- Dates are DD.MM.YYYY with 24-hour times in Asia/Tashkent; working days follow the CFG-03 calendar [03 §9, §10]. Ramadan changes no timer.
- Documents are accepted in Uzbek (either script), Russian, Karakalpak and English.
- Mahalla committees are the main mobilisation channel [03 §13]. Because not every committee may hold an INN (unverified, Q-6), the SHD-01 mahalla entry stands in for the registration proof.
- Working terms for LOC-03 and CFG-04 review (proposed): Verified organisation (Tasdiqlangan tashkilot / Проверенная организация); Verification (Tasdiqlash / Верификация); Authorised representative (Vakolatli vakil / Уполномоченный представитель); Authority letter (Vakolat xati / Письмо о полномочиях); Check an organisation (Tashkilotni tekshirish / Проверить организацию); host donor days (Donorlik aksiyalarini o'tkazish / Проводить донорские акции); run teams (Jamoalarni yuritish / Вести команды); manage volunteers (Ko'ngillilarni boshqarish / Управлять волонтёрами); author requests (So'rov joylash / Размещать запросы).

## 12. Analytics and success metrics

- **Events** (no personal data in properties): `org_verification_submitted` (type, region, kind), `org_verification_decided` (outcome, code category, working days, rounds of changes), `org_verification_expired` (application or verification), `org_verification_suspended` (code), `org_verification_lifted`, `org_verification_revoked` (code category, affected-object counts), `org_permission_changed` (key, granted or removed), `org_change_decided` (kind, outcome), `org_representative_missing` (resolved or suspended), `org_review_decided` (outcome), `org_documents_opened`, `org_lookup` (found or not).
- **KPIs:** the goals of section 2; the funnel registered → applied → verified → first drive request within 90 days; rounds of changes per application; rejection codes by type; the precision of duplicate and look-alike flags (share of flags that led to a change, rejection or suspension); S6 lookups with no match per week, where a rise signals impersonation; renewals on time; verified organisations that hosted an event or kept an active pool or team in the last 12 months.

## 13. Acceptance criteria

```
AC-1 (5.2, BR-6 (d), BR-9 (a)) Given a lead at identity_level.level_1 with every item section 7.3 requires for a university, when they submit with step-up, then the record moves draft → pending_review, gets a reference and a due date organisation_verification.review_sla_working_days working days later, every lead is told and platform_admin holders get a Task.
AC-2 (BR-6 (a)) Given a lead at level 0, in identity_level.under_review, with a dormant phone or on a pre-member account, when they submit, then submission is refused with the reason.
AC-3 (BR-6 (b), E-16) Given a letter naming "Karimova Dilnoza" and an account declared as "Каримова Дилноза", then no name flag appears; given a different surname, a flag appears and submission still succeeds.
AC-4 (BR-6 (c)) Given any of the four declarations unticked, then "Submit for verification" is refused.
AC-5 (BR-6 (e), E-39) Given a support_agent, centre_coordinator or platform_admin, then no control prepares, submits, answers or declares for an organisation, and a crafted request is refused.
AC-6 (BR-7, E-29) Given a file over organisation_verification.max_file_mb, a password-protected PDF or a free-text field holding a 14-digit number, then it is refused; given a failed upload, then the file shows "Not uploaded — retry" and submission waits until every required file is saved.
AC-7 (BR-8 (a), BR-16, E-2) Given the INN of a verified organisation, or a display name containing "Bedonor", then submission is refused with the reason and the attempt is audited.
AC-8 (BR-8 (b), E-14, E-15) Given a display name close to a CTR-01 centre name written in the other script, then S1 and S2 show "Look-alike name"; given two NGOs of the same name in different regions, then both can be verified and S6 shows each region.
AC-9 (BR-3, E-1, E-20) Given two open applications with one INN, or two mahalla committees for one SHD-01 mahalla, when one becomes verified, then "Verify" is refused for the other and it can be rejected with duplicate_organisation.
AC-10 (BR-4) Given a Red Crescent branch without its own INN applying with the national society's INN, a branch name and the headquarters letter, then uniqueness is checked on INN plus branch name and the flag branch is set; if the parent is verified, "Verify" waits for a parent lead's "Confirm our branch".
AC-11 (BR-9 (a), E-37) Given a submission on the working day before a public holiday, then the due date skips the holiday by the CFG-03 calendar; given an overdue item, then every platform_admin gets a Task each working day.
AC-12 (BR-9 (b)) Given an authority letter dated earlier than organisation_verification.authority_letter_max_age_days before submission, then its checklist item cannot pass and authority_letter_outdated is offered.
AC-13 (BR-9 (c), (d)) Given a call log whose only confirmed call went to the number typed in the application, then "Verify" is refused until a contact from another source is confirmed; given a failed checklist item, then "Verify" is unavailable.
AC-14 (BR-10, E-3) Given a platform_admin who is a member of the organisation, then they cannot claim, decide or approve its items, and "Declare a conflict of interest" releases an item for anyone else.
AC-15 (BR-11, E-4) Given a reviewer deciding version 2 after a lead saved version 3, then the decision is refused with "Changed by the organisation — reload"; given two decisions at once, then the first committed stands.
AC-16 (A1, E-18) Given needs_changes with contact_unreachable, when a lead resubmits, then pending_review with a new due date; with no answer, then a reminder at half of organisation_verification.needs_changes_timeout_days and expired with needs_changes_unanswered at its end.
AC-17 (A3) Given pending_review, when a lead withdraws, then the record returns to draft and leaves S1.
AC-18 (BR-11, BR-26 (d), BR-27, E-12) Given a rejection with forged_document, then leads see only the generic text, "Apply again" never becomes available, the INN is refused for any organisation and a TRS-03 Task exists.
AC-19 (BR-12, BR-13) Given a verified company holding host_drives in an enabled region, then its lead can submit a drive request but opens the host roster only after accepting undertaking_organisation_roster; without host_drives, ACC-07 refuses with organisation_verification and links to S4.
AC-20 (BR-13, E-22) Given a mahalla committee, then author_requests is neither offered in S4 nor grantable in S2, and a crafted grant is refused.
AC-21 (BR-12) Given a request authored by a verified NGO holding author_requests, then it enters request.pending_moderation and is never auto-approved.
AC-22 (BR-14 (b), E-28) Given "Verify" with author_requests, then the record stays pending_review until a second platform_admin who did not review it approves with step-up, and other platform_admin holders get a Task each working day meanwhile.
AC-23 (BR-14 (c), (d)) Given manage_volunteers removed with permission_misused, then leads lose pool access at once, the record stays verified, leads are told and a new request for it is refused until organisation_verification.reapply_wait_days have passed.
AC-24 (BR-15, BR-24) Given a verified organisation suspended at 10:00, then every page, card or post rendered after the commit shows no mark.
AC-25 (BR-15) Given any person's profile, pledge or leaderboard row, then no verified mark is ever shown on it.
AC-26 (BR-17, E-30, E-31) Given a lookup for a suspended, revoked, expired, unverified or unknown organisation, then the answer is the same "No verified organisation matches" with "Report"; given lookups beyond the SAF-03 limit, then further ones are refused for the window; a matching query returns at most 20 results.
AC-27 (BR-17) Given a verified, listed NGO, then S6 shows display name, type, region, "Verified since" and activities, and never the INN, address, representative, phone, documents or reasons.
AC-28 (BR-18, E-21) Given a military unit, then it cannot submit without the command's letter, is unlisted once verified, shows "Military unit" with its city, and its unit number is visible only to platform_admin.
AC-29 (BR-19, BR-20 (a)) Given a verification decided on 02.11.2026 with organisation_verification.validity_months at 24, then valid-until is 02.11.2028 at 23:59 and leads are reminded organisation_verification.renewal_reminder_days before it, with renewal_due set at the first reminder.
AC-30 (BR-20 (c), E-24) Given a renewal filed the day before valid-until and decided after it, then the record stays verified with renewal_in_review until the decision.
AC-31 (BR-20 (d), BR-21, E-25) Given no renewal, or a rejected renewal, then at 23:59 on valid-until the record becomes expired with validity_ended, the effects of section 5.4 run and "Start again" is offered.
AC-32 (BR-22, BR-14 (e), E-23) Given a verified NGO holding author_requests whose type change to company is approved, then author_requests is removed with type_changed, its live requests keep running with their centre without the mark, and the centre's centre_moderator holders get a Task.
AC-33 (BR-22) Given a pending display-name change, then the previous display name stays on every surface and change_pending is set until the decision.
AC-34 (BR-23 (c), E-6, E-7) Given the representative's lead role ends, then representative_missing is set and the other leads are told; with no approved representative change within organisation_verification.representative_replace_days, then the record becomes suspended with no_authorised_representative; when one is approved later, then system returns it to verified.
AC-35 (BR-23 (d)) Given a lead invites a new lead, then no review item is created and every lead is told.
AC-36 (BR-24, 5.4, E-26) Given a verified host with an in-progress mobile session and a pending drive request, when a platform_admin suspends it with reported_conduct, then in one commit the mark goes, the host roster and counter stop, desk check-in continues, the event's centre_coordinator and the reviewing centre get Tasks, the drive request stays pending but cannot be approved, and leads get the label.
AC-37 (BR-24) Given a suspension, then the suspending administrator gets a "Suspension review" Task after organisation_verification.suspension_review_days and after each further period until it ends.
AC-38 (BR-25) Given a suspension coded under_investigation, when one platform_admin lifts it, then the lift waits for a second platform_admin; given documents_in_doubt, then one platform_admin with step-up suffices.
AC-39 (BR-25, E-35) Given a suspension still open at valid-until with code under_investigation, then the record stays suspended; when it is lifted later, then it becomes expired and leads are invited to start again.
AC-40 (BR-26 (a), (b), (e)) Given a revocation proposed with impersonation, then the proposal lists affected objects by kind and count with a per-event choice defaulting to "Keep as the centre's event", nothing changes until a second platform_admin approves with step-up, and the maker may withdraw it before then.
AC-41 (BR-26, 5.4) Given an approved revocation, then in the same commit open drive requests become drive_request.cancelled with host_not_verified by the revoking platform_admin, hosted events not finished lose the host link, organisation teams lose the organisation link, the pool closes and live organisation requests stay with their centres without the mark.
AC-42 (BR-26 (c), E-27) Given a revocation step that fails, then the record is still revoked and a Task for the failed step exists.
AC-43 (BR-27) Given a rejection with registration_not_confirmed on 02.11.2026 and organisation_verification.reapply_wait_days at 30, then "Apply again" is disabled until 02.12.2026 and a new organisation profile submitting the same INN before then is refused; given expired, then "Start again" works at once.
AC-44 (BR-28, E-34) Given a revocation, when a lead asks for a review within appeal.window_days, then a platform_admin who took no part decides within appeal.decision_working_days while the revocation stays in force; upheld moves the record to pending_review claimed by that reviewer; using "Apply again" withdraws an open review.
AC-45 (BR-29, E-33) Given ACC-09 closes an organisation in pending_review, then cancelled; a verified one, then revoked with organisation_closed and no frd choices; a verified duplicate merged into an unverified profile, then revoked with duplicate_merged and the survivor stays unverified.
AC-46 (BR-29) Given a lead taps "End verification" with step-up, then the record becomes revoked with ended_by_organisation and "Apply again" works at once.
AC-47 (BR-30, E-7) Given a lead of a verified organisation banned with fraud_or_scam, then the record becomes suspended with under_investigation in the same commit and platform_admin holders get "Review organisation"; given a cooling-off on a lead, then nothing changes here.
AC-48 (BR-30) Given a platform_moderator on a TRS-01 item about an organisation, then S2 shows state, flags, permissions, codes and history without documents or call notes, and the only action offered is to refer it.
AC-49 (BR-31) Given a draft untouched for organisation_verification.draft_retention_days, then its files are deleted and the state stays draft; given a record revoked organisation_verification.evidence_retention_months ago without a hold, then its files are deleted and checklist, call log and decisions remain; with a legal hold or an open review, then nothing is deleted.
AC-50 (BR-31) Given a support_agent or platform_moderator, then document contents and call notes cannot be opened; given a platform_admin opening a document, then it shows a watermark with their name and time, cannot be downloaded or printed, and the opening is audited.
AC-51 (BR-32) Given any action listed in BR-32, then an audit entry records actor, role and scope used, codes, before and after values and time, and S6 lookups are counted without their query text.
AC-52 (BR-33) Given a lead in the Telegram bot, then verification messages carry links only and never documents, decision controls or internal-only reasons.
AC-53 (BR-34, E-32) Given the DRV-01 flag off in a region, then a verified host there cannot submit drive requests, its record keeps its state and its valid-until keeps running.
AC-54 (BR-35, E-36) Given a 6-hour platform incident declared in OPS-05 during a needs_changes period, then the timeout ends 6 hours later than it would have.
AC-55 (BR-1, E-8) Given an application whose registration proof shows a hospital, then it is rejected with wrong_route and the text names HOS-02.
AC-56 (BR-1, E-9) Given an organisation without an Uzbek registration, then it is rejected with not_registered_in_uzbekistan.
AC-57 (BR-2, E-10) Given an application stating cash bonuses for employees who donate, then "Verify" is withheld until the plan changes, and a rejection uses money_or_incentives_offered.
AC-58 (BR-24, E-11) Given a verified NGO reported for asking a donor's family for money, when a platform_admin reviews the report, then money_requested is available to suspend it.
AC-59 (E-5) Given the representative's account becomes account.suspended during review, then "Verify" is refused until a representative change names a usable lead.
AC-60 (E-13) Given the independent call reveals that the letter's signatory never authorised the applicant, then the reviewer can reject with authority_not_confirmed and no message goes to anyone but the leads.
AC-61 (E-17) Given documents only in a language other than Uzbek, Russian, Karakalpak or English, then the reviewer can ask for changes with translation_needed.
AC-62 (E-19) Given a mahalla committee with no INN for a mahalla listed in SHD-01, then it can submit with the chair's letter, and confirmation by a centre_coordinator counts as the independent contact.
AC-63 (E-38) Given a lead with no linked Telegram and a dormant number, then no SMS is sent and the notice appears in S4 and the inbox.
AC-64 (BR-2, S5) Given a visitor tapping the mark, then the explanation says what Bedonor checked and on which date, that it is no endorsement and that nobody may ask for money, with links to S6 and "Report".
AC-65 (BR-5) Given a lead of a sports club opening S4, then the sports-club evidence rule of section 7.3 with examples is shown before the first upload control.
AC-66 (BR-16, BR-8 (b)) Given a display name containing "rasmiy" or a logo copying a centre's emblem, then submission succeeds with a look-alike flag, and "Verify" is refused until the reviewer approves a compliant name and logo.
AC-67 (5.4) Given a record suspended with no_authorised_representative when its valid-until passes, then system moves it to expired with validity_ended and the leads are told.
```

## 14. Open questions

Positions on items addressed to USR-05:

| # | Item | USR-05 position |
|---|---|---|
| P-1 | [00 §6.2] PR-6: further organisation leads invited by an existing lead | Compatible: invited leads need no review and the one authorised representative stays (BR-23 (d)); ACC-09 confirms the invitation itself |
| P-2 | PRA-03 Q-7: organisation terms accepted by the registering lead with a declaration of authority checked in USR-05 | Adopted: terms at ACC-09 registration; USR-05 checks the authority letter and the declarations (BR-6, BR-9) |
| P-3 | DRV-08 Q-8: which organisation types keep volunteer pools | Any verified organisation holding `manage_volunteers` within section 7.2 (every type but military units); state bodies wait for an ACC-09 type |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Adopt `organisation_verification` as [02 §10.4], its parameters in [02 §16.8] and the effects of section 5.4 as a [02 §15] subsection, with the parameters and states added to [00 §7] | Adopt as written | Lead product manager (`02-lifecycles`, `00-glossary-and-roles`) |
| Q-2 | Are change requests a machine? | No: sub-items with the shared-vocabulary statuses of section 5.4, unless another feature must read them | Lead product manager |
| Q-3 | CFG-07: the family `organisation_verification` of section 7.4, and `host_not_verified` in the reserved family `drive_review` | Add both with the V1 release | CFG-07 owner with the DRV-01 author |
| Q-4 | ACC-07: refusal reason `organisation_verification`; note M47 to read "`org_lead` prepares, submits, renews, reports changes and asks for reviews for its own organisation and sees its state, labels and history; `platform_admin` decides, with a second `platform_admin` for `author_requests` grants, revocations and lifts of fraud or conduct suspensions; `platform_moderator` and `support_agent` read state, flags, permissions and history without documents" | Adopt | ACC-07 owner |
| Q-5 | ACC-09's type allowance table, and whether request authoring is a verification permission rather than a type right | Section 7.2; yes, `author_requests` is granted per organisation | ACC-09 author with the REQ-01 and MOD-01 owners |
| Q-6 | Evidence by type: Uzbek document names; the legal status of mahalla committees, Red Crescent branches and accredited representative offices; the military-unit route | Section 7.3, with document names confirmed before V1 (unverified until then) | Legal with the RBTC (military route) |
| Q-7 | Which public state source shows an INN's status | Manual check where a public lookup exists; no integration at V1; OPS-03 later | Product with legal |
| Q-8 | Add organisation verification decisions to the appealable decisions of [02 §13.3], with a `platform_admin` who took no part as reviewer | Adopt BR-28 | Lead product manager with the SAF-04 owner |
| Q-9 | S6: indexing and the INN | Not indexed; INN never shown; lookup by exact INN allowed | Product with legal |
| Q-10 | Home of the reserved-terms list | CFG-03 reference data, seeded with "Bedonor", the official handles (CFG-05), "official" in four languages and the names of the Ministry of Health and the RBTC | CFG-03 owner with TRS-03 |
| Q-11 | Automatic suspension when a lead is banned for fraud or impersonation | Yes (BR-30) | Product with the platform moderation lead |
| Q-12 | Validity and renewal burden | `organisation_verification.validity_months` with a fresh authority letter at each renewal | Product |
| Q-13 | Rules proposed for other owners in section 5.4: approval refused while a host is unverified (DRV-01); the centre named as organiser during a suspension and private visibility by default for military units (SHD-07); teams continue donor-led after revocation (GRW-02); the pool closes after revocation (DRV-08); certificates revoked after frd revocations (DRV-05, PUB-10); organisation leaderboards only for verified organisations (GMA-03) | Adopt as written | Owners of DRV-01, SHD-07, GRW-02, DRV-08, DRV-05, GMA-03 |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Private plasma centres are facilities, never organisations (BR-1, E-8) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Routing rule in BR-1; CTR-05 policy |
| `OD-07` | Organisation-authored requests are never auto-approved (BR-12) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | A MOD-01 setting if the owner extends auto-approval |
| `OD-12` | Review timers (BR-28) | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` parameters [02 §13.3.3] |
| `OD-14` | Operator and processors of verification data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
