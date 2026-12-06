# GMA-07 — Referral, team and league administration

| Field | Value |
|---|---|
| Feature ID | GMA-07 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops |
| Priority | V1 |
| Status | Draft |
| Depends on | GRW-01, GRW-02 |
| Related | Build on it: GRW-03 (V2). Also: ACC-03, ACC-05, ACC-06, ACC-07, ACC-09, USR-02, USR-04, USR-05, USR-06, USR-07, USR-09, SAF-02, SAF-03, SAF-04, SAF-05, TRS-01, TRS-03, GAM-03, GAM-04, GAM-05, GMA-01, GMA-03, GMA-06, GRW-06, GRW-08, DPR-01, DPR-08, SHD-01, SHD-05, SHD-06, PRV-01, PRV-02, PRV-03, PRV-04, PRA-01, PRA-03, PUB-03, PUB-10, CFG-03, CFG-05, CFG-06, CFG-07, CNT-02, CNT-03, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, LOC-01, LOC-02, LOC-03, LOC-04, ANA-02; V2: GMA-05, DRV-06 |

## 1. Summary

GMA-07 is the Admin Portal console behind Bedonor's community mechanics. Platform administrators [00 P9] use it to run referral contests for the referral programme of GRW-01 (dates, scope, counting rule, non-cash prizes, announcement, completion) and to follow each winner's award until it is handed over; to verify teams of GRW-02 that claim to represent a company, a university, a mahalla or a club, and to merge duplicate teams; and to define leagues and their seasons, which GRW-03 opens to donors at V2. It also routes the integrity checks of all of these (shared phones, paid recruitment, late team stacking, forged letters) into the single anti-gaming queue of GMA-03, where platform moderators [00 P10] decide them. Competitions and institution names attract gaming and impersonation, and prizes can slide into payment; GMA-07 therefore fixes every rule before a period starts, keeps prizes non-cash and capped, reviews winning positions before anyone wins, and lets a team carry an institution's name only when the institution confirms it. Reference platforms: DonorSearch runs referral contests whose 2025 winners brought 56, 53 and 30 donors, rewarded with badges, pins, bracelets, merchandise and partner bonuses, and ranks organisation teams (research: donorsearch §2.10, §2.14); Canadian Blood Services' Partners for Life has team champions sign a code of conduct and "reserves replacement authority" (research: national-services §2.2); DonorUA gives companies sub-teams and annual Corporate Awards, Kızılay's Kan Bağış Ligi ranks football clubs by their fans' donations and the American Red Cross runs MatchUp challenges between groups (research: drives-and-organizations §2.8, §2.9, §2.11). Bedonor differs on purpose: no money or cash equivalent ever changes hands (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 4; [01 §13] R-BEN-01), a team result never earns an individual a material prize ([00 §2.10 Incentive rule]), leagues admit verified teams only, and every public number obeys GMA-03.

## 2. Goals and non-goals

**Goals** (targets proposed; measured through ANA-02 and the events of section 12):

- G-1 Fair results: every referral contest reaches `leaderboard_period.completed` within `leaderboard_period.finalising_days` plus 5 working days, and fewer than 2% of awards are revoked after completion.
- G-2 No money: zero approved prize lines of a forbidden kind or above the value ceiling (BR-9, BR-10).
- G-3 95% of team verification requests decided within `team.verification_sla_working_days`; zero verified teams later found not to represent their institution.
- G-4 At most one verified team per institution and team type (BR-26); fewer than 5% of merges reversed.
- G-5 95% of integrity items decided within their SLA (BR-43); fewer than 20% of appeals against a disqualification upheld.
- G-6 At least 70% of awards that include a physical item reach `prize_award.delivered`.

**Non-goals** (owner in brackets): the donor side of referrals, taking part in a contest, contest standings screens and contest messages (GRW-01); team creation, membership, join links, sub-teams, team pages, team goals and tallies (GRW-02); donor-facing league pages and MatchUp challenges (GRW-03, V2); list privacy rules, thresholds, hide-on-request, the review queue itself and leaderboard exclusions (GMA-03); donation leaderboards (GAM-05); badge definitions and awarding (GMA-01, GAM-03); campaign challenges and bonus rules (GMA-06); milestone items (GAM-04); organisation accounts and their verification (ACC-09, USR-05); sanctions (USR-04, SAF-04); fraud cases and blocklists (TRS-03); report intake and moderation of names and texts (SAF-02, SAF-05, TRS-01); account merges (USR-02); partner offers (GRW-06); central stock, fulfilment and posting of items (GMA-05, V2); partner and host recognition tiers (DRV-06, V2); ambassadors (GRW-07, V2); share cards (GRW-08); the public verification page of documents (PUB-10).

## 3. Users and roles

| Actor | What they do in GMA-07 | Rights |
|---|---|---|
| `platform_admin` [00 role platform_admin], [00 P9] | Sets up referral contests and (V2) league seasons, prize lines, ceremonies and collection points; completes periods; hands over awards; decides team verification and merges; edits GMA-07, GRW-01 and GRW-02 settings | [00 §4.6 M52] full; M53 read |
| A second `platform_admin` | Approves announcements, cancellations of running periods, merges over an objection, their reversal and loosening settings (ACC-07 BR-21) | M52 |
| `platform_moderator` [00 role platform_moderator], [00 P10] | Decides integrity items in GMA-03's queue, sets and lifts period disqualifications, proposes sanctions, opens fraud cases; another platform moderator decides an appeal against a disqualification | M53 full; M46; M52 read |
| `support_agent` [00 role support_agent] | Sees a person's contest participation, awards and team verification status as that person sees them; records a delivery choice given by phone, as acting on behalf ([00 §4.7 SG-9]) | M42 |
| `compliance_officer` | Approves the contest and champion texts (PRA-01) and co-approves additions to the prize-kind list (Q-5) | M56 |
| `super_admin` | Reads settings and history | M52 read |
| `org_lead` [00 role org_lead] | Confirms or declines that a team represents its verified organisation; sees its organisation's verified teams | M11 own |
| `team_champion` (through the `donor` column, [00 §4.6] note M11) | Requests verification and accepts the champion commitments; proposes, accepts or objects to a merge in GRW-02; acts for the team on a team award (V2) | M11 own |
| `donor` as participant or winner [00 P1, P2] | Uses the award card W1: chooses a hand-over, declines the item, confirms receipt; lodges an appeal against a disqualification [02 §13.3] | M09; M11 own |
| `platform_analyst` | Aggregates only ([00 §4.7 SG-11]) | M59 |
| `system` | Validates set-ups, moves periods on their timers, opens items, assigns winners, creates awards, runs windows and reminders | — |

Centre roles, `regional_coordinator` and `hospital_dept_user` have no GMA-07 capability: centres are not collection points at V1 (Q-8) and nothing here is centre work. Personas: [00 P9] runs contests and teams; [00 P10] decides integrity items; [00 P1] wins a regional place after inviting classmates; [00 P2] champions her workplace team.

## 4. User stories

1. As a platform administrator [00 P9], I want to set up a summer referral contest with fixed dates, scope, counting rule and non-cash prizes, and have a colleague approve it before donors see it, so that the rules cannot change once people take part.
2. As a platform administrator, I want the system to refuse a prize that is cash-like or above the value ceiling, so that no contest turns into payment.
3. As a platform moderator [00 P10], I want winning positions checked before winners are named, so that nobody wins with accounts registered on their own phone or with paid recruits.
4. As a student who won a regional place [00 P1], I want to see what I won and choose where to collect it, or decline it, without travelling to Tashkent when a nearer option exists.
5. As the champion of a university team, I want my team verified through the university's organisation account, so that it shows a verified mark and can enter the university league.
6. As an organisation lead, I want to confirm or decline every team that claims my organisation.
7. As champions of two duplicate teams of one company, we want to merge into one team without losing anyone's counted donations.
8. As a member of a team that is merged into another, I want to be told and to be able to leave.
9. As a platform administrator, I want to prepare a university league with academic-year seasons, so that GRW-03 can open it when it ships.
10. Unhappy path: as a platform administrator who announced a contest with a mistake, I want to cancel it with a reason and have participants told.
11. Unhappy path: as a platform moderator, I want to see a team that suddenly gained many members, and disqualify it from a season only when the rules were gamed, with a route for an appeal against the decision for its champion.
12. Unhappy path: as a winner whose account is suspended, I understand that my award waits until the suspension ends.
13. Unhappy path: as a champion whose verification was declined, I want to know why and how to try again.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Recognition › Community, with the tabs "Referral contests" (S1, S2), "Awards" (S3), "Teams" (S4 to S6), "Leagues" (S7, shown while the `leagues` flag is on) and "Settings" (S8). Integrity items appear in GMA-03's review queue (GMA-03 S4) under the item types of BR-43. Tasks arrive in Admin Portal Tasks, with a Telegram notice through NTF-01 when the staff member linked Telegram.
- Inputs from other features: GRW-02's "Request verification" and "Merge with another team"; the ACC-09 organisation workspace, where an `org_lead` answers a confirmation request; GRW-01 referral states, flags and review items; reports about teams (SAF-02, TRS-01); USR-05 changes to an organisation's verification; SHD-01 changes to mahallas; account cascades [02 §15.2].
- Winners: the award notice opens the award card W1, which also sits on GRW-01's contest page (GRW-01 S5), in the inbox (NTF-04) and, for team awards (V2), on the GRW-02 team page of the champion.

### 5.2 Main flow

**A. Run a referral contest.**

1. A `platform_admin` opens "New referral contest" (S2) and enters the definition: texts, dates, scope types, counting rule, eligibility options, prize lines, hand-over options and terms (BR-1 to BR-12).
2. "Save" creates the period in `leaderboard_period.scheduled`, visible to platform roles only. The validation panel lists blocking errors and warnings (BR-2 to BR-13).
3. "Submit for announcement" gives the other platform administrators a Task. A second `platform_admin` approves with step-up and the contest is announced: GRW-01 S5 shows it with "Starts on DATE" and opens "Take part"; S2 offers "Draft an announcement" for CNT-02 and a CNT-03 calendar link (BR-13).
4. At 00:00 on the start date `system` moves `leaderboard_period: scheduled → active` [02 §12.6]; GRW-01 counts referrals and sends the start message.
5. While the contest runs, S2's monitor shows participants per view above threshold, counted and held referrals, and integrity signals; platform moderators decide `referral` items as GRW-01 BR-20 sets.
6. At 23:59 on the end date `system` moves `active → finalising` and opens position reviews (BR-16).
7. Platform moderators decide them; the period completes as GMA-03 BR-13 sets (BR-17).
8. On `finalising → completed` the system assigns winners and creates one `prize_award` per winner and line, each with a certificate; the winner gets the award notice (BR-18, BR-20).
9. The winner chooses a ceremony or a collection point in W1 (BR-21). At the hand-over, the operator's staff check an identity document and the award code and mark the award `delivered` in S3, or the winner taps "I received it" (BR-22).
10. Inside `leaderboard_period.correction_window_days` a reversal, a finding or an upheld appeal against a decision re-opens the period and winners are recomputed (BR-19); `system` archives the period after `leaderboard_period.archive_after_days`.

**B. Verify a team.**

1. The champion of a workplace, university, mahalla or community team taps "Request verification" in GRW-02, picks a basis (an organisation, a mahalla or a letter) and accepts the champion commitments (BR-24, BR-25).
2. Organisation or mahalla basis: the system asks the `org_lead` of the organisation, or of the verified mahalla committee, to confirm within `team.org_confirm_days`. A confirmation verifies the team by `system` once the checks pass (BR-26).
3. Letter basis, or a confirmation that never came and the champion switched: the request enters S5, due within `team.verification_sla_working_days`. A `platform_admin` checks the letter and the conditions and decides (BR-27).
4. The champion is told; GRW-02 shows the verified mark with the institution's name (BR-28).

**C. Merge two teams.**

1. A champion proposes a merge in GRW-02 and the other champion accepts within `team.merge_accept_days`; or a `platform_admin` proposes one in S6 and both champions may object within `team.merge_objection_days` (BR-30, BR-31).
2. A `platform_admin` reviews the S6 preview and approves; a merge over an objection needs a second `platform_admin` (BR-31).
3. The system executes the merge at once: memberships and sub-teams move, links redirect, tallies recompute, and members of the absorbed team are told and may leave (BR-32 to BR-34).

**D. League season (with GRW-03, V2).** A `platform_admin` defines a league through `config_change`, creates and announces a season as in A, champions enter verified teams in GRW-03, and the season runs, is reviewed and awards teams as in A (BR-36 to BR-42).

### 5.3 Alternative flows

- **A1 Threshold prize.** A line rewards everyone whose count reaches N, up to the line's quantity in tie order (BR-7, BR-8).
- **A2 Organisation contest.** Scope type organisation, optionally limited to named organisations; standings are visible to members (GMA-03 BR-7) (BR-1).
- **A3 Change after announcement.** Only the additions and corrections of BR-14; anything else means cancelling and creating a new contest.
- **A4 Cancellation.** One `platform_admin` cancels a `scheduled` contest; a running one needs a second (BR-15).
- **A5 Programme switched off.** GRW-01's programme switch going off gives a Task to continue or cancel each open contest (BR-15).
- **A6 Winner suspended or under identity review.** The award is created `withheld` and released when the condition ends (BR-23).
- **A7 Missed ceremony.** The award moves to `to_collect` at the region's default collection point; the winner may choose a later ceremony (BR-21).
- **A8 Item cannot be supplied.** A substitute item is recorded with a reason and the award keeps its state (BR-22).
- **A9 Confirmation declined or withdrawn.** The organisation basis fails with `not_representative`, or verification ends with `confirmation_withdrawn` (BR-25, BR-28).
- **A10 Duplicate at verification.** The request is declined with `duplicate_of_verified_team` and S6 proposes a merge (BR-26).
- **A11 Merge reversal** within `team.merge_reversal_days` (BR-35).
- **A12 Integrity finding, disqualification and appeal against the decision** (BR-45 to BR-47).

### 5.4 States and transitions

GMA-07 drives `leaderboard_period` [02 §12.6] for two kinds of period: `referral_contest` (V1) and `league_season` (V2); GMA-03's rules for that machine apply unchanged. It reads `referral` (proposed by GRW-01 as [02 §12.7], GRW-01 OQ-1), `account` [02 §10.1], `identity_level` [02 §8.4], `sanction` [02 §13.2] and `role_assignment` [02 §10.3], and, as a decision effect, requests GRW-01's own referral transitions (BR-45). A disqualification is contested through an appeal against a decision (`appeal` [02 §13.3]). Settings and league definitions use `config_change` as CFG-03 proposes it. Team verification marks, merge records, ceremonies, collection points and disqualifications are dated records whose force derives from their decisions and dates, and review items are Tasks [02 §1.5]: GMA-07 adds no team machine ([00 §5.5] RF-3). One new machine is needed and is proposed to the owner of `02-lifecycles` as section 12.8 (Q-1): `prize_award`, the award a winner holds and its hand-over, built on the delivery vocabulary of `milestone_award` [02 §12.5]. Every transition is audited ([02 R-2]) and the first committed action wins ([02 R-4]).

GMA-07's part of `leaderboard_period`:

| State | GMA-07's part | Trigger | Side effects |
|---|---|---|---|
| `scheduled` | Editable until announced; announced after a second approval (BR-13); afterwards only the changes of BR-14 | `platform_admin`; a second `platform_admin` | Announcement makes the period public in GRW-01 S5 (GRW-03 for seasons) |
| `active` | Counting rule, eligibility, scope and prize lines frozen ([02 §12.6.2] invariant 6) | `system` at 00:00 on the start date | GRW-01 start message |
| `finalising` | Position reviews (BR-16); standings provisional | `system` at 23:59 on the end date, or on re-opening (BR-19) | Tasks to platform moderators |
| `completed` | Winners assigned and awards created (BR-18, BR-20) | `system` or `platform_admin` (BR-17) | Award notices; certificates |
| `cancelled` | No winners and no awards (BR-15) | `platform_admin`; a second one once the period runs | GRW-01 cancellation message |
| `archived` | Award records anonymised with the period (section 10) | `system` | Anonymisation (PRV-04) |

Proposed machine `prize_award` (owner GMA-07; timers in section 6):

| State (display / machine) | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| "Won" / `awarded` | Created at `leaderboard_period: finalising → completed` for a winner and a line; the physical item waits for the holder's choice. Flag `withheld` while a suspension is in force or the identity is under review: no certificate yet, no choice, no hand-over, windows paused (BR-23). A line without a physical item moves straight on to `delivered` | → `ceremony_listed` or `to_collect`: the holder chooses. → `delivered`: a line without an item, once not withheld. → `declined`. → `expired`: no choice within `prize_award.choice_window_days`. → `revoked` | `system`; the holder; `support_agent` or `platform_admin` on behalf (BR-21) | Doc: certificate (PUB-10); award notice [personal, T] |
| "Ceremony on DATE" / `ceremony_listed` | On the list of a ceremony | → `delivered`. → `to_collect`: missed, cancelled or switched. → `declined`. → `revoked` | `platform_admin`; the holder; `system` | Invitation [personal, T] |
| "Ready to collect" / `to_collect` | Waiting at a collection point | → `delivered`. → `ceremony_listed`: a later ceremony chosen. → `expired`: `prize_award.collect_window_days` passed. → `declined`. → `revoked` | `platform_admin`; the holder; `system` | Collection notice [personal, T]; one reminder |
| "Received" / `delivered` | The item reached the holder, or the line had no item | → `revoked`: certificate revoked, item never recalled. → `archived` | `platform_admin`; the holder; `system` | None |
| "Declined" / `declined` | The holder declined the item; record and certificate stay | → `archived` | The holder | Item back to stock |
| "Not collected" / `expired` | No choice or no collection in time; record and certificate stay | → `archived` | `system` | Item back to stock |
| "No longer awarded" / `revoked` | The basis no longer holds: recomputation inside the correction window, a disqualification, a ban, executed deletion, death, or a duplicate after an account merge | → the previous state: the cause is itself reversed (for example an upheld appeal against the decision). → `archived` | `system`; `platform_moderator` | Doc: certificate revoked; neutral notice [personal, T], none after a death; an undelivered item back to stock |
| Not shown / `archived` | Retention end with the period | None | `system` | Holder link removed |

### 5.5 Screens and key UI elements

- **S1 Referral contests.** List with title, state and "announced" mark, dates, scope types, participants per view or "fewer than K" (GMA-03 BR-16), open items and award progress (won, delivered, open); filters by state and year; "New referral contest". Empty: "No contests yet".
- **S2 Contest.** Sections: Basics (texts per language with their LOC-03 status), Dates, Scope and counting, Eligibility, Prize lines, Hand-over (ceremonies and collection points from S3), Terms (PRA-01 version and preview) and a donor preview of GRW-01 S5 in each language, watermarked "Not public". A validation panel shows errors and warnings. Actions: "Save", "Submit for announcement", "Approve and announce" (hidden from the maker and editors), "Cancel contest", "Complete" (enabled when nothing is open), "Draft an announcement" (CNT-02). While the contest runs, a Monitor tab shows participants per view, counted and held referrals, signals and provisional standings for platform roles only (as GMA-03 S6: watermarked, no download, each opening audited). A History tab lists every change with its maker and approver.
- **S3 Awards.** Per period: lines, winners (alias, account reference, place, count, line), state and flag, method, ceremony or collection point. Actions: "Add ceremony" (region, place and address in both scripts with a landmark, date, time), "Add collection point" (name, address, landmark, hours, region, valid from and to, default for the region), "Hand over" (scan or type the award code, check the document, mark), "Print hand-over list", "Enter hand-over list", "Substitute item", "Record choice on behalf". Stock warnings per line. Empty: "No awards yet".
- **S4 Teams.** Search by name in either script (LOC-02), type, region, organisation, verified mark, member band and flags. Team view: type, champion (display name and account reference), member count, sub-teams, verification record, merge history, league entries (V2), open items and reports. Members are listed only inside a merge preview, by display name, never with phone, PINFL or other contact data. Actions: "Revoke verification", "Propose merge".
- **S5 Verification queue.** Requests by due time with basis and SLA. Item page: the team, the basis, the institution and its USR-05 or SHD-01 status, the `org_lead` answer, the letter in an in-portal viewer without download, verified teams of the same institution and the name check (BR-26). Actions: "Verify", "Decline" (CFG-07 code and note), "Ask for information". Empty: "No requests".
- **S6 Merges.** Requests and proposals with their acceptance or objection windows. Preview of both teams: members and overlaps, sub-teams and renames, the verification outcome, league entries, the survivor's name. Actions: "Approve merge", "Approve over objection" (second administrator), "Reject", "Reverse merge" (inside `team.merge_reversal_days`).
- **S7 Leagues (V2, `leagues` flag).** League definitions (`config_change`) and seasons with divisions, entries and a monitor as in S2.
- **S8 Settings.** GMA-07's parameters, GRW-01's `referral.*` parameters and GRW-02's team parameters with owner, default, range and loosening direction; the prize-kind list, the protected-name list and the team-type map; every change is a `config_change` (BR-49).
- **W1 Award card (donor-facing).** What was won, for which line and place; "Download certificate"; the hand-over choice, listing ceremonies (date, place, region) and collection points (address, landmark, hours) in the holder's region first; "Decline the item"; "I received it"; the award code as text and as a QR code for the hand-over; deadlines and a state line; "Name on the certificate" (full name or alias) and "Name me in the winners' announcement" (off by default). Withheld: "Your award will be available when the restriction on your account ends" or, during an identity review, "We are checking your identity". Error: "This award has changed; reload" [02 R-4].

| W1 step | Web | Telegram bot | Telegram mini app | SMS | In person |
|---|---|---|---|---|---|
| Award notice | Inbox (NTF-04) | Notice with "Choose" (BOT-02) | Inbox | T notice with a link, GSM-7 Latin | None |
| Choose, decline, change, name settings | Complete | Handoff → mini app | Complete | Link to the web | A choice given by phone is recorded on behalf (BR-21) |
| Hand-over | Award code and QR | — | Award code and QR | Award code in the notice | Identity document and award code |

Common admin errors: "This item has changed; reload" [02 R-4]; "You cannot approve your own change"; "No second approver available"; "Not saved".

## 6. Business rules

**Referral contests**

- **BR-1 Definition.** A referral contest is a `leaderboard_period` [02 §12.6] of kind `referral_contest` that a `platform_admin` creates in S2. It holds: a title (3 to 80 characters) and a description (up to 1,000 characters) per language; start and end dates; scope types, which are country and viloyat and, from ACC-09, organisation (optionally limited to named organisations), never district, city, mahalla or centre (GRW-01 section 11); a counting rule (BR-4); eligibility options (BR-5); a minimum count for a prize (BR-6); prize lines (BR-7 to BR-10); hand-over options (BR-21); and a terms version (BR-12). Taking part, counting, standings and contest messages follow GRW-01 BR-28 to BR-33; ranking, thresholds, privacy and completion follow GMA-03 BR-5, BR-8, BR-13 and BR-15 to BR-17.
- **BR-2 Dates.** Boundaries are 00:00 on the start date and 23:59 on the end date, Asia/Tashkent ([02 §12.6.3]; [02 R-5]). The length lies between `contest.min_days` and `contest.max_days`, and the start date is at least `contest.announce_lead_days` after the announcement, so that people can take part from the first day.
- **BR-3 Overlaps.** Two referral contests whose scope types include country or viloyat may not overlap in dates. An organisation contest may overlap any contest except another contest of the same organisation. A referral may count in two overlapping contests, as one donation counts in several lists.
- **BR-4 Counting rule.** `all_counted` (default): a participant's count is that of GRW-01 BR-28, the participant's `referral.counted` referrals whose qualifying date lies in the period. `new_donors_only`: the same, leaving out referrals whose referred person has a counted record ([02 §7.5]) collected before the referral's start date; a record verified later is applied at recomputation. Ties follow GMA-03 BR-5, where "reached the count earlier" means the earlier qualifying date of the referral that brought the participant to the count. The rule is frozen at `active`.
- **BR-5 Eligibility.** GRW-01 BR-29 applies. In addition, nobody holding a platform role (`super_admin`, `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`, `platform_analyst`) in `role_assignment.active` takes part ("Bedonor staff cannot take part in contests"), and a contest may exclude holders of an active centre-role assignment (option "Exclude centre staff", off by default; GRW-01 OQ-12). Both checks run when the person takes part and again at completion; a participant who fails at completion leaves the period's standings with the code `participation_ineligible` (proposed, Q-3) and is told [personal, T].
- **BR-6 Minimum for a prize.** A position wins a rank line only with a count at or above the contest's minimum, which defaults to `contest.min_count_for_prize_default` and is never below one; lower positions keep their place and win nothing.
- **BR-7 Prize lines.** At most `contest.max_prize_lines_count` lines, in a prize order the administrator sets. A line is either a rank band (places from and to) in one view (the country, each viloyat or each organisation) or a threshold (a count of at least N in the country view) with a quantity. Every line gives a certificate (BR-20) and at most one physical item. A view below its minimum-participant threshold at completion (GMA-03 BR-8) awards nothing, which GRW-01 S5 states from the announcement.
- **BR-8 Ties and quantity.** Everyone tied at the lower edge of a rank band receives its line. A threshold line goes to its holders in tie order until its quantity is used; later holders receive the certificate only. S3 warns when ties need more items than planned, and the `platform_admin` adds stock or substitutes (BR-22).
- **BR-9 Allowed prizes.** Non-cash only. Physical items may be commemorative items (pin, bracelet, cup or plaque, branded clothing or bag, book) or tickets and passes to a cultural or sport event handed over as physical tickets, in line with the tickets and sport passes that Presidential Resolution PP-348 (09.08.2022) names among donor rewards ([03 §1]; item number (unverified)). Never ([01 §13] R-BEN-01; GRW-06 BR-6): cash or cashback; card, e-wallet or mobile-balance top-ups; gift cards or vouchers exchangeable for money; prize draws or any random allocation; loans or insurance; alcohol, tobacco or gambling; medicines, supplements, medical services or health claims; items from businesses that pay for blood or plasma, or from political or religious bodies; ride codes (GRW-10); redeemable credits of any kind. A donated item shows "Provided by PARTNER"; partners receive no personal data.
- **BR-10 Value ceiling and one item.** The declared value of a line's item, in whole so'm, is at most `contest.prize_max_value_brv_multiple` × `constant.brv_uzs` [01 §12.2] on the approval date ([01 §13] R-BEN-02); a later change of the constant does not affect approved lines. A participant receives at most one physical item per contest, from the first line in prize order that they win; their other winning lines give certificates only.
- **BR-11 Wording.** Titles, descriptions, line texts and item descriptions pass GMA-01 BR-20's reserved-term check and are non-emotive ([00 §5.6] WR-10): no legal-status word, no money or value word, no blood group, no health claim and no promise about where blood goes. A contest invites people to bring friends to donate; it never asks anyone to donate for a prize.
- **BR-12 Terms.** Every contest shows terms rendered from the PRA-01 template `terms.contest.referral` (proposed, Q-9) with the contest's values: who may take part, dates, counting, review and disqualification, prizes, hand-over, the data used and the complaint route (USR-07). The version is frozen at announcement, and taking part accepts it (proposed to GRW-01, Q-10).
- **BR-13 Announcement.** Until announced, a contest is visible to platform roles only. "Approve and announce" is open to a `platform_admin` who neither created nor edited the version, with step-up (ACC-07 BR-21; [00 §4.7 SG-3, SG-4]), and needs: texts in uz-Latn, uz-Cyrl and ru (section 11); at least one ceremony or collection point for every line with an item; and a set-up that passes BR-2 to BR-12.
- **BR-14 Changes.** Before the announcement any field may change. After it and before `active`, only changes that cannot disadvantage a participant are allowed (added lines or quantities, added ceremonies or collection points, text corrections), each approved as in BR-13; dates, scope, counting rule, eligibility, the minimum and existing lines never change, and a contest that needs such a change is cancelled and created again. From `active`, only ceremonies, collection points, added quantities and text corrections change.
- **BR-15 Cancellation and the programme switch.** A `platform_admin` cancels a `scheduled` contest alone and an `active` or `finalising` one with a second `platform_admin`'s approval, with a CFG-07 `recognition_change` code (`period_misconfigured`, `period_abuse`, or `programme_paused`, proposed in Q-3); GRW-01 BR-33 tells participants, and a cancelled contest has no winners. When GRW-01's programme switch is turned off (GRW-01 BR-34), each open contest gets a Task asking a `platform_admin` to continue or cancel it; it keeps running until someone decides ([02 R-7]).
- **BR-16 Position reviews.** At `active → finalising` the system opens a GMA-03 queue item of type `contest_position` (proposed, Q-2) for each provisional prize-winning position that lies within the first `leaderboard.review_top_count` places of a view with a rank line, or whose count includes a referral that carried `shared_signal` or `velocity_hold`, used the method `late_entry`, or belongs to a participant with an open TRS-03 case or GMA-03 anti-gaming flag. The item shows the participant's alias, count and provisional place and, for each counted referral, the fields of GRW-01 BR-20 with the contest effect ("would win line 2, Farg'ona viloyati"); never a deferral, result, screening value or paid record. `system` clears every other position.
- **BR-17 Completion.** GMA-03 BR-13 applies: `system` completes the period after `leaderboard_period.finalising_days` when no item was opened, otherwise a `platform_admin` completes it once none is open. An open `referral.pending_review` of a participant whose outcome could change a line counts as an open item.
- **BR-18 Winners.** At completion the system applies the lines in prize order to the frozen standings: rank bands by final place, thresholds by count, ties by BR-8. A participant with a ban in force, an executed deletion or a recorded death wins nothing; one with a suspension in force or an identity under review receives a `withheld` award (BR-23).
- **BR-19 Re-opening.** When a period re-opens inside `leaderboard_period.correction_window_days` (GMA-03 BR-13), winners are recomputed at the next completion: new winners receive awards; a holder who lost a line has the undelivered award revoked (`recomputed_after_correction`, proposed in Q-3), and a delivered item is never recalled while its certificate is revoked; a changed place updates the award and reissues the certificate. After the window, standings and awards stay as they are, except that a disqualification revokes the disqualified holder's own awards without moving anyone else (BR-46).

**Awards**

- **BR-20 Award record and certificate.** One `prize_award` exists per winner and line (per team and line in a league season). Its certificate is a PUB-10 document (proposed kind `contest_certificate`, Q-11) with a verification code, naming the contest, the line or place and the holder by the DPR-01 full name in the holder's script, or by the alias if the holder prefers it in W1. An award code of eight characters from PUB-03 BR-21's alphabet, never reused, identifies the award at the hand-over.
- **BR-21 Hand-over choice.** At V1 a holder chooses between a ceremony (a dated hand-over event the operator holds, for example on `recognition.faxriy.award_day` [01 §12.2] or during a national campaign of CNT-03) and a collection point (the operator's office or a partner venue with opening hours). Posting arrives with GMA-05 (V2, Q-7), and centres are not collection points (Q-8). The holder chooses in W1 within `prize_award.choice_window_days`; W1 lists the options of the holder's region first, from the DPR-01 profile region; a reminder goes `prize_award.reminder_days` before each window ends. A missed or cancelled ceremony moves the award to `to_collect` at the default collection point of the ceremony's region. A `support_agent` or `platform_admin` may record a choice given by phone, marked as acting on behalf with a reason ([00 §4.7 SG-9]); only the holder declines an item. "Name me in the winners' announcement" is off by default; announcements otherwise use the aliases of the public standings.
- **BR-22 Hand-over and stock.** At the hand-over, staff check an identity document against the name on the award and the award code, then mark `delivered` in S3, either at once or by entering a printed hand-over list within `prize_award.handover_entry_working_days`; the holder may also tap "I received it". Nobody else collects for a holder at V1 (Q-6), except the current champion for a team award. The printed list shows only the award code, the given name with the surname's initial and the item, carries a watermark with the printer and time ([00 §4.7 SG-8]) and is destroyed once entered. Each line has a quantity; `declined`, `expired` and undelivered `revoked` awards return their item. When an item cannot be supplied, a `platform_admin` substitutes an item of the same kind and no greater declared value or, with the holder's agreement, another allowed item within the ceiling, and records the reason; the award keeps its state.
- **BR-23 Sanctions, identity and cascades.** The flag `withheld` is set while a suspension is in force ([02 §13.2]) or the identity is `identity_level.under_review`: no certificate, choice, ceremony or hand-over, and the windows pause. When the condition ends, the certificate is issued, the award notice is sent and the windows resume; a line without an item then moves to `delivered`. A ban moves open awards to `revoked` (`account_cascade`); executed deletion moves them to `revoked` (`account_closed`); a death recorded under USR-09 moves them to `revoked` without any message, and the certificate stays obtainable by the family through USR-09. An account merge moves awards to the surviving account and, where both accounts hold the same line, revokes the one that is less far along (`recomputed_after_merge`) ([02 §15.2]).

**Team verification**

- **BR-24 What may be verified.** Workplace, university, mahalla and community teams may be verified. Family and "for a patient" teams never are, because they claim no institution, and they never enter leagues. A verified team represents exactly one institution: an ACC-09 organisation that USR-05 verified with the "run teams" permission, an SHD-01 mahalla, or an institution without a Bedonor account shown by a letter. The team type must fit the institution under the team-type map, seeded as: university team with a university or college; workplace team with a company, military unit, NGO or Red Crescent branch; mahalla team with a mahalla committee or an SHD-01 mahalla; community team with a sports club, NGO or Red Crescent branch (Q-12). Sub-teams carry their team's mark and are never verified on their own.
- **BR-25 Bases and commitments.** Organisation basis: an `org_lead` of the organisation confirms the team in the ACC-09 workspace within `team.org_confirm_days`, or created it in GRW-02 as the organisation's team. Mahalla basis: the `org_lead` of a verified mahalla committee for that mahalla confirms in the same way. Letter basis: a letter on the institution's letterhead, signed, stamped where the institution uses a stamp and dated within `team.evidence_max_age_days`, naming the team and its champion; up to three PDF, JPG or PNG files of at most 10 MB each, decided by a `platform_admin` within `team.verification_sla_working_days`. A confirmation request that expires lets the champion switch to the letter basis; a declined one ends the request with `not_representative`. Every request needs the champion's acceptance of the PRA-01 text `terms.team.champion_commitments` (proposed, Q-9): no money or gifts for joining or donating, no pressure on anyone to donate, members' data stays in Bedonor, and the institution agreed to the team (research: national-services §2.2, the Partners for Life code of conduct).
- **BR-26 Checks.** Before a team is verified: the institution exists and is in force (USR-05 verified with "run teams", or an active SHD-01 mahalla); the type fits (BR-24); no other team of that type is verified for the institution, faculties and branches being sub-teams (GRW-02), otherwise the request is declined with `duplicate_of_verified_team` and S6 proposes a merge; the team name passes GMA-01 BR-20's reserved-term check and names no other institution (BR-29); and the champion has no sanction in force.
- **BR-27 Decision.** "Verify" records the basis, the institution, the display name and the decider. "Decline" needs a CFG-07 `team_change` code (proposed, Q-3) and a note of 10 to 500 characters; the champion sees the code's explanation, or the generic one for internal-only codes. "Ask for information" sends the champion a question; after `team.verification_info_wait_days` the request is decided on what is known. A `platform_admin` who is a member of the team does not decide it ([00 §4.7 SG-2]). A team makes at most `team.verification_requests_per_year_count` requests in a rolling year. A decline is not an appealable decision [02 §13.3]; the champion may request again with new evidence or use the complaint route (USR-07).
- **BR-28 Effects and revocation.** Verification shows the mark and institution name on GRW-02 surfaces and admits the team to league seasons and organisation views; it gives nobody access to members' data and never changes a tally. It ends, by `system` or a `platform_admin` with a `team_change` code and a notice to the champion [personal, T], when: the organisation loses its USR-05 verification or "run teams" (`organisation_unverified`); the `org_lead` withdraws the confirmation (`confirmation_withdrawn`); the team changes its type or institution, or on the letter basis its name (`team_changed`); a merge absorbs it (`merged`); the team closes (`team_closed`); or an integrity finding (`anti_gaming_finding`). When SHD-01 renames or merges a mahalla, the mark follows the successor code; a split gives a `platform_admin` a Task. After a revocation without a finding the team keeps a running season entry; after a finding BR-46 applies.
- **BR-29 Protected names.** The protected-name list holds, in both scripts, the names of verified organisations (kept automatically from ACC-09 and USR-05) and the names of institutions a `platform_admin` adds, such as universities and football clubs without an account. A team name or rename that matches a protected name, compared across scripts (LOC-02) with apostrophe variants folded ([03 §8]), by a team not verified for that institution is held by SAF-05 as a name report, and the champion is offered verification.

**Merges**

- **BR-30 Eligible pairs.** Two teams may merge only when they have the same type and, if either is verified, the same institution; "for a patient" teams only when linked to the same request or replacement case (SHD-06). No merge involves a team entered in a league season in `active` or `finalising`, or a team with an open integrity item.
- **BR-31 Initiation and approval.** A `platform_admin` approves every merge in S6. On a champion's request, the other champion accepts within `team.merge_accept_days`, otherwise the request lapses; if either champion changes in the meantime, the request lapses unless the new champion accepts. On a platform proposal (same institution and type, names alike across scripts, or shared members), both champions are told and may object within `team.merge_objection_days`; after an objection, approval needs a second `platform_admin` and a reason of 20 to 500 characters.
- **BR-32 Survivor.** The verified team survives; otherwise the team the champions agreed on; otherwise the team with more members. The absorbed team's name lives on only as a sub-team name, if its champion asks.
- **BR-33 Execution.** At approval: memberships move with their join dates, and a person in both teams keeps one membership with the earlier date; sub-teams move, with a numeric suffix on a name clash; the absorbed team's champion becomes a member of the survivor; the absorbed team's join links and QR codes lead to the survivor for `team.merge_redirect_days` and then stop; the absorbed team closes with `merged`; tallies recompute from the members' counted records, each donation counting once ([02 §7.5] C-3); the survivor's yearly team goal stays and the absorbed team's goal ends; completed league seasons keep their frozen rows; members' badges and visibility settings are untouched.
- **BR-34 Members' notice.** Every moved member receives "Your team TEAM is now part of SURVIVOR" with "Leave team" (GRW-02) [personal, T]. Nothing else is asked of them: what the survivor's page shows about them still follows their own DPR-08 settings.
- **BR-35 Reversal.** Within `team.merge_reversal_days` a `platform_admin` may reverse a merge with a reason (`merged_in_error`); a merge approved over an objection needs a second `platform_admin` to reverse it too. The absorbed team reopens with its sub-teams and with the moved members who are still members of the survivor; people who joined through a redirected link stay with the survivor; tallies recompute and affected members and champions are told [personal, T]. After the window, champions may create a new team instead.

**Leagues (with GRW-03, V2)**

- **BR-36 Availability.** Leagues and seasons are administered here, but the CFG-06 flag `leagues` stays off until GRW-03 is released (Q-4). While it is off, S7 is hidden and no league season can be created.
- **BR-37 League definition.** A league is a `config_change` item approved by a second `platform_admin`, with: a name per language; a kind (university, corporate, football club, mahalla or open); eligible team types and institution types (BR-24); a geography (the country or one viloyat); the entry rule (verified teams only, one team per institution, at least `leaderboard_period.min_participants_count` members at entry); optional divisions by member band; and default award lines. A change applies only to seasons not yet announced.
- **BR-38 Seasons.** A season is a `leaderboard_period` of kind `league_season` created from a league, lasting between `league.season_min_days` and `league.season_max_days` (academic-year seasons take their dates per season), announced as in BR-13. Champions enter in GRW-03 from the announcement until `league.roster_lock_days` before the end date; entries are checked against BR-37 at entry and at completion. A league or division view shows only with at least `league.min_teams_count` entries. BR-14, BR-15 and BR-17 to BR-19 apply to seasons, with "team" in place of "participant". At `active → finalising` the system opens a `season_position` item for each prize-winning team within the first `leaderboard.review_top_count` places, and for any prize-winning team with an open `team_pattern` item or a score that rests on records GMA-03 held; `system` clears the rest.
- **BR-39 Team score.** A team's season score counts the records that the team-tallies column of [02 §7.5] admits, collected inside the season by its members, from the later of the start date and the member's join date plus `league.member_settle_days`. Members who join after the roster lock add nothing that season, a donor counts for the first entered team they joined that season only, and there is no retroactive counting, unlike GRW-02's calendar-year tally. Paid records never count ([02 §17] OI-21), free replacement donations count (`OD-02` default) and `bulk_claim` records count only after GMA-03 review ([02 §7.5] C-6).
- **BR-40 Small teams.** A team whose members fall below `leaderboard_period.min_participants_count` during a season shows "fewer than K members" instead of its score, so that no score describes too few people, and wins nothing unless it is back above the floor at completion.
- **BR-41 Season awards.** Lines go to teams by rank in the league or in each division: a team certificate (PUB-10, proposed kind `team_award_certificate`, Q-11) and at most one physical item (cup, plaque or banner) within BR-10's ceiling, held by the team with its current champion acting. No member receives a material item or a placing badge for a team result ([00 §2.10 Incentive rule]; GMA-01 BR-14; Q-13). If the team closes, its open awards are revoked (`team_closed`).
- **BR-42 Challenges.** For GRW-03's MatchUp challenges GMA-07 holds the settings only: at most `league.challenge_max_days` long, no prize lines, both champions must accept, no "for a patient" teams. A `platform_moderator` may end an abusive challenge with `period_abuse`.

**Integrity review**

- **BR-43 One queue.** GMA-07 adds no queue. Its items are GMA-03 queue items decided by platform moderators ([00 §4.6 M53]): `referral` (GRW-01 BR-20), `contest_position` (BR-16), `team_pattern` (BR-44) and, from V2, `season_position` (BR-38). `referral` items are due within `referral.review_sla_working_days`, the others within `badge_award.review_sla_working_days` (GMA-03 Q-4); a breach alerts platform administrators and anything held stays held.
- **BR-44 Team pattern triggers.** The system opens a `team_pattern` item, without holding or blocking anything, when a team gains at least `team.join_spike_count` members within `team.join_spike_window_days`; when the champion's account has an open TRS-03 case or GMA-03 anti-gaming flag; or when TRS-01 forwards a report alleging a fake team or an impersonated institution. The item shows join dates, how members joined (link, event code of SHD-07, ACC-09 invitation) and counts per week, never members' contact or health data; members who joined through a drive's event code or the institution's own invitation usually explain a spike.
- **BR-45 Decisions.** "Clear" closes the item. "Ask for information" (team items only) asks the champion and waits `leaderboard.review_info_wait_days` before a decision on what is known. "Manipulation found" needs a CFG-07 code and a note of 10 to 500 characters and applies the effects the platform moderator chooses: cancel or revoke the referrals concerned through GRW-01 (its BR-20, BR-21); disqualify a participant or a team from the period (BR-46); revoke a team's verification (BR-28); propose a GMA-03 exclusion (GMA-03 BR-22); open a TRS-03 case; propose a sanction to USR-04 (SAF-04 conduct track). Suspicion alone removes nothing: without evidence the item is cleared.
- **BR-46 Disqualification.** A disqualification is a dated record for one period and one subject, an account or a team. The subject's rows leave that period's lists at once in every state; inside the correction window the period re-opens (BR-19); undelivered awards of the period are revoked with `anti_gaming_finding`, delivered items are never recalled and their certificates are revoked. The subject is told [personal, T], with the generic explanation for internal-only codes and the route for an appeal against the decision. A disqualification is not a sanction and changes no counter, tier, badge, status or other period.
- **BR-47 Appeal against a disqualification.** The participant, or the champion for a team, may lodge an appeal against the decision [02 §13.3] within `appeal.window_days`; another `platform_moderator` decides within `appeal.decision_working_days` (`OD-12` default). When it is upheld the rows return: inside the correction window the period re-opens and winners are recomputed (BR-19); after it, the frozen standings stay and the revoked award returns to its previous state, its item re-supplied or substituted (BR-22).
- **BR-48 Conflicts of interest.** Nobody decides a request, merge or item about their own account, a team they belong to or a referral they are party to ([00 §4.7 SG-2]); together with BR-5 this keeps platform staff out of results they could influence.

**Settings, switches and audit**

- **BR-49 Settings.** S8 edits GMA-07's parameters, GRW-01's `referral.*` parameters (owner GRW-01) and GRW-02's team parameters (owner GRW-02, with the ranges and directions it sets). Loosening (a change that lets a referral count, a prize be won or a verification pass more easily, or makes a review less likely) is a `config_change` approved by a second `platform_admin`; tightening applies at once with step-up and a reason and is reviewed afterwards within `leaderboard.protective_review_working_days`, as GMA-03 BR-23 and BR-24 set. Adding a prize kind also needs the `compliance_officer` (Q-5). A change never alters a period that is already announced or a referral's fixed window (GRW-01 BR-14).
- **BR-50 Switches.** Proposed national CFG-06 flags (Q-14): `referral_contests` hides contests in GRW-01 S5, W1 and award messages; `team_verification` hides "Request verification" while existing marks stay; `leagues` (BR-36). Switches block, they never move states ([02 R-7]): periods keep running on their timers, awards are created at completion, and their notices wait until the flag is on again.
- **BR-51 Audit.** Every creation, edit, approval, announcement, cancellation and completion; every award transition, choice on behalf, list print, list entry and substitution; every verification request, `org_lead` answer, decision and revocation; every merge proposal, answer, approval, execution and reversal; every league definition and season action; and every item decision, disqualification and outcome of an appeal against a disqualification is audited with actor, role, scope, channel, time and before and after values ([02 R-2]; PRV-03). Each opening of provisional standings, a letter or a merge preview is recorded as a read of personal data ([00 §4.7 SG-13]).

**Parameters** (GMA-07's are proposed for [02 §16.10] with GMA-07 as owner, Q-1; working days follow the CFG-03 holiday calendar):

| Parameter | Default | Who can change |
|---|---|---|
| `contest.min_days`; `contest.max_days` | 14; 120 | `platform_admin` by `config_change` (BR-49) |
| `contest.announce_lead_days` | 7 | Same |
| `contest.min_count_for_prize_default` | 3; each contest may set its own, never below 1 | Same |
| `contest.max_prize_lines_count` | 10 | Same |
| `contest.prize_max_value_brv_multiple` | 1, range 0.1 to 2 | `platform_admin` with the `compliance_officer`, after the Q-5 sign-off |
| `prize_award.choice_window_days` | 30 | `platform_admin` by `config_change` |
| `prize_award.collect_window_days` | 90 | Same |
| `prize_award.reminder_days` | 7 before a window ends | Same |
| `prize_award.handover_entry_working_days` | 5 | Same |
| `team.verification_sla_working_days` | 5 | Same |
| `team.verification_info_wait_days` | 14 | Same |
| `team.org_confirm_days` | 14 | Same |
| `team.evidence_max_age_days` | 90 | Same |
| `team.evidence_retention_days` | 90 after the decision | Same, within PRV-04 |
| `team.verification_requests_per_year_count` | 3 | Same |
| `team.merge_accept_days`; `team.merge_objection_days` | 14; 7 | Same |
| `team.merge_redirect_days` | 90 | Same |
| `team.merge_reversal_days` | 30 | Same |
| `team.join_spike_count`; `team.join_spike_window_days` | 30; 7 | Same |
| `league.season_min_days`; `league.season_max_days` (V2) | 60; 366 | Same |
| `league.member_settle_days` (V2) | 14 | Same |
| `league.roster_lock_days` (V2) | 30 before the end date | Same |
| `league.min_teams_count` (V2) | 3 | Same |
| `league.challenge_max_days` (V2) | 30 | Same |
| Read here: `leaderboard_period.finalising_days`, `leaderboard_period.correction_window_days`, `leaderboard_period.archive_after_days`, `badge_award.review_sla_working_days` [02 §16.10]; `leaderboard_period.min_participants_count`, `disclosure.min_cell_size_count`, `leaderboard.review_top_count`, `leaderboard.review_info_wait_days`, `leaderboard.protective_review_working_days` (GMA-03); `appeal.window_days`, `appeal.decision_working_days` [02 §16.11]; `constant.brv_uzs`, `recognition.faxriy.award_day` [01 §12.2] | As their owners | Their owners |

GRW-01's parameters are edited in S8 within these proposed ranges (GRW-01 sets the defaults):

| GRW-01 parameter | Range in S8 (proposed) | Loosening direction |
|---|---|---|
| `referral.qualification_window_months` | 6 to 24 | Up |
| `referral.late_code_entry_days` | 0 to 30 | Up |
| `referral.code_reset_min_days` | 7 to 365 | Down |
| `referral.shared_device_lookback_days` | 30 to 365 | Down |
| `referral.velocity_review_count`; `referral.velocity_window_days` | 3 to 50; 7 to 90 | Count up; window down |
| `referral.review_sla_working_days` | 1 to 10 | Up |
| `referral.join_spike_alert_count` | 10 to 500 | Up |
| `referral.archive_after_days` | 365 to 1,825 | Either way, with PRV-04 |

| Setting (not a parameter) | V1 seed | Who can change |
|---|---|---|
| Prize-kind list | The allowed kinds of BR-9 | `platform_admin` with the `compliance_officer` (BR-49) |
| Team-type map | As BR-24 | `platform_admin` by `config_change` |
| Protected-name list | Automatic part from ACC-09 and USR-05; manual part empty | `platform_admin`: adding is tightening, removing is loosening |
| CFG-06 flags `referral_contests`, `team_verification`, `leagues` | On, on and off at the V1 release | `platform_admin` (CFG-06) |
| PRA-01 texts `terms.contest.referral`, `terms.team.champion_commitments` | Seeded with legal review | `compliance_officer` (PRA-01) |
| CFG-07 families `team_change`, `prize_end` and the `recognition_change` additions | As Q-3 | CFG-07 owner |

## 7. Data

**A. Contest fields on the `leaderboard_period`**

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Kind | Enum `referral_contest`; `league_season` (V2) | Yes | Calendar-year lists stay with GMA-03 | — |
| Title; description | Text per locale | uz-Latn, uz-Cyrl, ru before announcement | 3 to 80; up to 1,000 characters; BR-11 | Public once announced |
| Start and end dates | Dates | Yes | BR-2, BR-3 | Asia/Tashkent |
| Scope types; organisations | Set of `country`, `viloyat`, `organisation`; ACC-09 references | Yes | BR-1 | Public |
| Counting rule | Enum `all_counted`, `new_donors_only` | Yes | Frozen at `active` (BR-4) | Public in the terms |
| Exclude centre staff | Flag | Yes | Default off (BR-5) | Public in the terms |
| Minimum count for a prize | Integer, 1 or more | Yes | BR-6 | Public in the terms |
| Terms version | PRA-01 reference | At announcement | BR-12 | Public |
| Maker, editors, approver, announced at | Account references; time | Yes | BR-13 | Staff personal data |
| Cancellation code and note | CFG-07 code; text of 10 to 500 characters | On cancellation | BR-15 | The code's text is public |

**B. Prize line**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Line number; prize order | Integers | Yes | Up to `contest.max_prize_lines_count` | Public |
| Basis | `rank_band` (place from, place to) or `threshold` (count N, quantity) | Yes | BR-7, BR-8 | Public |
| View | `country`, `each_viloyat`, `each_organisation` | Yes | Threshold lines: `country` only | Public |
| Physical item | Kind from the prize-kind list; description per locale up to 200 characters; declared value in whole so'm; quantity; partner name and agreement reference | No | BR-9, BR-10 | Description and partner public; value and agreement internal |
| Hand-over methods | Set of `ceremony`, `collection_point` | When an item exists | BR-21 | Public |

**C. Ceremony and collection point**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Kind | Enum `ceremony`, `collection_point` | Yes | — | — |
| Region | SHD-01 code | Yes | One default collection point per region at most | Public to holders |
| Name; address in both scripts; landmark (mo'ljal) | Text | Yes | LOC-02 conversion with review | Public to holders |
| Date and start time (ceremony); opening hours, valid from and to (collection point) | Date; times | Yes | Asia/Tashkent | Public to holders |
| Contact phone | E.164 | No | Landlines allowed [03 §5] | Public to holders |
| Cancelled; reason | Flag; text up to 200 characters | No | Holders told (section 9) | — |

**D. Award (`prize_award`)**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Award ID; award code | System identifier; 8 characters | Yes | Unique, never reused (BR-20) | Holder; platform staff |
| Period; line; place and count at completion | References; integers | Yes | — | Holder |
| Holder | Account reference, or team reference (V2) | Yes | — | Platform; the champion for a team |
| State; flag `withheld` | Proposed `prize_award` states; flag | Yes | Section 5.4 | The holder sees the display names |
| Method; ceremony or collection point | Enum; reference | When chosen | BR-21 | Holder |
| Chosen at, by, channel; on-behalf reason | Time; actor; enum; text of 10 to 200 characters | When chosen | [00 §4.7 SG-9] | Audited |
| Name on the certificate | Enum `full_name` (default), `alias` | Yes | BR-20 | Holder |
| Announcement consent | Flag | Yes | Default off (BR-21) | Holder |
| Delivered at, by, source | Time; actor; enum `staff_scan`, `list_entry`, `holder_confirmation` | When delivered | BR-22 | Audited |
| Substitution | Item, declared value, reason, actor | No | BR-22 | Holder sees the new item |
| End code | CFG-07 `prize_end` code | On `declined`, `expired`, `revoked` | Q-3 | Holder sees the neutral text |
| Certificate | PUB-10 document reference | Yes, once not withheld | BR-20 | Holder |

**E. Team verification record**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Team | GRW-02 reference | Yes | Type per BR-24 | — |
| Basis | Enum `organisation`, `mahalla`, `letter` | Yes | BR-25 | — |
| Institution | ACC-09 organisation, SHD-01 mahalla code, or a name in both scripts with an optional INN (9 digits, [03 §4]) | Yes | BR-26 | Public as the verified name |
| Requested at, by; commitments version | Time; champion; PRA-01 reference | Yes | BR-25, BR-27 | — |
| Letter files | Up to 3 PDF, JPG or PNG files, 10 MB each | Letter basis | BR-25 | Platform staff only, in S5; deleted after `team.evidence_retention_days` |
| `org_lead` answer | Confirm or decline; actor; time | Organisation and mahalla bases | First committed answer wins | — |
| Decision | `verified` or `declined`; decider; time; CFG-07 code; note of 10 to 500 characters | When decided | BR-27 | The champion sees the code's text |
| Revocation | Time; actor or `system`; code | No | BR-28 | The champion is told |

**F. Merge record**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Survivor; absorbed team | GRW-02 references | Yes | BR-30, BR-32 | — |
| Initiation; initiator; reason | `champion_request` or `platform_proposal`; actor; text | Yes | BR-31 | — |
| Champions' answers | Accept or object; times | Yes | Inside the BR-31 windows | — |
| Outcome | `open`, `lapsed`, `rejected`, `executed`, `reversed` | Yes | — | Champions see it |
| Approvers; reason over objection | References; text of 20 to 500 characters | When approved | BR-31 | Audited |
| Moved members; sub-team renames; redirect until | Count; list; date | When executed | BR-33 | No member names stored here |

**G. League definition and entry (V2):** the fields of BR-37 on the `config_change` item; per entry the season, team, division, entry time and champion, withdrawal time and `team_change` code, and any disqualification reference.

**H. Disqualification:** period; subject (account or team); CFG-07 code; note of 10 to 500 characters; deciding platform moderator; time; reference of the appeal against the decision; lift time and reason. Kept as fraud-prevention data (section 10).

Reference data: GRW-01 referrals, flags and participation; GRW-02 teams, members, sub-teams and links; ACC-09 organisations and types; USR-05 status and permissions; SHD-01 regions and mahallas; SHD-06 cases; DPR-01 names and regions; DPR-08 display names; LOC-02 transliteration; GMA-01 BR-20's reserved terms; PUB-03 BR-21's alphabet; PUB-10 kinds; CFG-03 `constant.brv_uzs` and the holiday calendar; CFG-07 codes; PRA-01 texts; CFG-06 flags. Seeded at V1: the parameters and settings of section 6; no contest, ceremony, collection point or league exists before a `platform_admin` creates one.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators approve or edit the same contest, award or request at once | First commit wins; the other sees "This item has changed; reload" [02 R-4] |
| E-2 | The maker tries to approve their own contest | Refused: "You cannot approve your own change" (BR-13) |
| E-3 | A national contest overlaps another national contest | Refused at save, naming the other; an organisation contest on the same dates is accepted (BR-3) |
| E-4 | A forbidden prize kind or an item above the ceiling; the BRV rises after approval | Refused at save with the ceiling in so'm; approved lines keep the value checked on approval (BR-9, BR-10) |
| E-5 | One referral qualifies at 23:59 on the end date, another at 00:01 the next day; a phone is set to another time zone | The Asia/Tashkent qualifying date decides: the first counts, the second does not (BR-2) |
| E-6 | A referral is in `pending_review` at the end date | Counts if cleared while the period is `finalising` (GRW-01 BR-28); while it could change a line, completion waits (BR-17) |
| E-7 | A viloyat view has fewer participants than its threshold | No awards in that view; its participants see only their own place (BR-7) |
| E-8 | Ties at a band edge need more items than planned | All tied participants win; S3 warns; stock is added or substituted (BR-8, BR-22) |
| E-9 | One participant wins a country line and a viloyat line | One item, from the first line in prize order; a certificate for each line (BR-10) |
| E-10 | A winner is suspended at completion and the suspension ends 20 days later | `withheld`, nothing sent meanwhile; then certificate, notice and windows (BR-23) |
| E-11 | A winner is banned after choosing a ceremony | `revoked` with `account_cascade`; the item returns to stock (BR-23) |
| E-12 | A winner is reported deceased (USR-09) | Open awards revoked without any message; the certificate stays obtainable by the family (BR-23) |
| E-13 | Two accounts of one person are merged and both hold the same line | The award further along survives; the other is revoked with `recomputed_after_merge` (BR-23) |
| E-14 | A winner in Qoraqalpog'iston Respublikasi, with ceremonies only in Tashkent | W1 lists the region's collection point first, then the nearest ceremonies; declining stays possible; no posting at V1 (BR-21; Q-7) |
| E-15 | A winner without Telegram or a smartphone | T notices by SMS with a link; a choice given by phone is recorded on behalf; hand-over in person with a document (BR-21, BR-22) |
| E-16 | A ceremony is cancelled for weather or venue reasons | Its awards move to `to_collect` at the region's default point; holders are told and may choose another ceremony (BR-21) |
| E-17 | No connection at a ceremony | Staff use the printed list and enter it within `prize_award.handover_entry_working_days` (BR-22) |
| E-18 | A relative arrives with the holder's award code | No hand-over: only the holder, or the current champion for a team award (BR-22; Q-6) |
| E-19 | A partner withdraws donated tickets | Substitute of the same kind and no greater value, or another allowed item with the holder's agreement; state unchanged (BR-22) |
| E-20 | A reversal inside the correction window drops a winner out of a band | Undelivered award revoked; a delivered item is kept and its certificate revoked; the next participant wins (BR-19) |
| E-21 | The same reversal after the correction window | Nothing moves (BR-19) |
| E-22 | An appeal against a disqualification is upheld after the window | Rows return, the frozen standings stay, the award returns to its previous state (BR-47) |
| E-23 | A platform administrator who also donates taps "Take part" | Refused (BR-5) |
| E-24 | A participant becomes a centre registrar during a contest that excludes centre staff | Removed at completion with `participation_ineligible` and told (BR-5) |
| E-25 | GRW-01's programme switch is turned off during a contest | A Task to continue or cancel; the contest runs until someone decides (BR-15) |
| E-26 | The `referral_contests` flag is off when a contest ends | The contest still completes and awards exist; notices wait for the flag (BR-50) |
| E-27 | A family or "for a patient" team asks for verification | Not offered (BR-24) |
| E-28 | Two leads of one organisation answer a confirmation differently at once | First committed answer wins (BR-25; [02 R-4]) |
| E-29 | A second team claims the same university | Declined with `duplicate_of_verified_team`; a merge or a sub-team is proposed (BR-26) |
| E-30 | "TATU donorlari" and "ТАТУ донорлари" | Treated as one name in duplicate and protected-name checks (BR-29, BR-31) |
| E-31 | A letter looks forged | Declined with `forged_evidence` (internal-only) and a TRS-03 case; the champion sees the generic explanation (BR-27, BR-45) |
| E-32 | The organisation loses its verification during a league season | The mark ends with `organisation_unverified`; the season entry stays (BR-28) |
| E-33 | SHD-01 renames, merges or splits the mahalla of a verified team | The mark follows the successor code; a split gives a Task (BR-28) |
| E-34 | A merge is proposed while one team is in a running league season | Refused (BR-30) |
| E-35 | A person belongs to both teams of a merge | One membership with the earlier join date (BR-33) |
| E-36 | A champion changes, or the champion's account is deleted, during the acceptance window | The request lapses unless the new champion accepts (BR-31) |
| E-37 | A university drive brings 40 members to a team within a week | A `team_pattern` item, cleared when the members joined through the drive's event code (BR-44) |
| E-38 | A merge is reversed after some moved members left | They stay out; the others return; people who joined through the redirected link stay with the survivor (BR-35) |
| E-39 | (V2) A member joins ten days before a season ends | Adds nothing that season (BR-39) |
| E-40 | (V2) A team falls below the member floor mid-season | Score shown as "fewer than K members"; no award unless back above the floor at completion (BR-40) |
| E-41 | Recomputation of standings fails at completion | The period stays `finalising` with a Task; no award is created from unchecked standings (BR-17) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Award won | `→ prize_award.awarded` not withheld, or `withheld` ending | Holder; the champion for a team award | `personal` | T | Bot with "Choose" (BOT-02 → W1 in the mini app), inbox (NTF-04), SMS fallback in GSM-7 Latin with a link | Contest, line, place, item, deadline; for winners it replaces GRW-01's "Final place" (Q-10) |
| Ceremony invitation | `→ prize_award.ceremony_listed` | Holder | `personal` | T | As above | Date, time, place, landmark; bring an identity document and the award code |
| Ready to collect | `→ prize_award.to_collect` | Holder | `personal` | T | As above | Address, hours, window end |
| Reminder | `prize_award.reminder_days` before a window ends, once per window | Holder | `personal` | T | As above | Only while nothing was chosen or collected |
| Ceremony changed or cancelled | A ceremony edited or cancelled | Holders listed for it | `personal` | T | As above | New options |
| Award withdrawn | `→ prize_award.revoked` | Holder | `personal` | T | As above | Neutral CFG-07 text; after a disqualification, the route for an appeal against the decision; nothing after a death |
| Disqualified; removed from a contest | BR-46; BR-5 | Participant, or the champion for a team | `personal` | T | NTF-01 cascade: bot, inbox, SMS fallback | Generic text for internal-only codes; the route for an appeal against the decision [02 §13.3] |
| Verification decided; information needed; verification ended | BR-27; BR-28 | Champion | `personal` | T | As above | Code explanation; how to try again; deadline |
| Confirmation request | Organisation or mahalla basis (BR-25) | `org_lead` | `personal` | T | ACC-09 workspace notice; bot | Team name and the champion's display name |
| Merge request or proposal | BR-31 | Both champions | `personal` | T | NTF-01 cascade | Accept or object, with the deadline |
| Team merged; merge reversed | BR-33, BR-35 | Members of the absorbed team; both champions | `personal` | T | As above | "Leave team"; no other member is named |
| Staff Tasks | Approvals, SLA breaches, requests, merges, items, programme switch, stock warnings | `platform_admin`, `platform_moderator`, `compliance_officer` | — | Task | Admin Portal Tasks; Telegram notice through NTF-01 | No donor names in Telegram |
| Winners' announcement (optional) | "Draft an announcement" (S2) | Public | `public` | Not a message to a person | CNT-02 banner or bot announcement post | Aliases from public standings, real names only with W1 consent; published under CNT-02 |

GMA-07 sends nothing budgeted: the contest start, the final place for non-winners and cancellation come from GRW-01 [personal, B], team messages from GRW-02 and league messages from GRW-03. No message names a deferral, result or blood group. Templates come from NTF-03 in the recipient's language and script, non-emotive, with the official-handle footer on bot messages ([00 §5.1] MS-1 to MS-8); they go only to verified destinations (MS-5); the suspension, deletion and death cascades override them (MS-6), which is why award notices wait while an award is `withheld` (BR-23).

- **Calls:** GRW-01 (referral states, flags, participation, contest page), GRW-02 (teams, members, sub-teams, links, verified mark), GMA-03 (queue, thresholds, completion, exclusions), GMA-01 (reserved terms), ACC-09, USR-05, SHD-01, SHD-06, DPR-01, DPR-08, LOC-02, PUB-10, PRA-01, CFG-03, CFG-06, CFG-07, CNT-02, CNT-03, SAF-03, SAF-05, TRS-01, TRS-03, USR-04, USR-06, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, PRV-03.
- **Called by:** GRW-01 (contest definitions, prizes, W1), GRW-02 (verification and merge requests), ACC-09 (`org_lead` answers), USR-05 (status changes), USR-02, USR-04, USR-09 and ACC-06 (cascades), TRS-01 (forwarded reports), GMA-03 (items), ANA-02 (aggregates); from V2 GRW-03 (seasons, entries, challenges).

## 10. Permissions and privacy

| Action | `platform_admin` | Second `platform_admin` | `platform_moderator` | `support_agent` | `compliance_officer` | `org_lead` | Champion | Participant or holder |
|---|---|---|---|---|---|---|---|---|
| Create and edit contests, lines, ceremonies, collection points, leagues | Full | — | Read | — | Read | — | — | — |
| Announce; cancel a running period; approve a merge over an objection or its reversal; approve loosening | Propose | Approve | — | — | Prize kinds and ceiling (BR-49) | — | — | — |
| Complete periods; hand over; substitute items | Full | — | Read | — | — | — | — | Confirm own receipt |
| Record a choice on behalf | Yes | — | — | Yes (M42) | — | — | — | Own choice, decline |
| Verification decisions, revocation, merges | Full | — | Read | Status only | — | Confirm or decline own organisation | Request; propose, accept, object | — |
| Integrity items, disqualifications | Read | — | Full (M53) | — | — | — | Appeal against the decision for the team | Appeal against the decision for themselves |

`super_admin` reads settings and history; `platform_analyst` sees aggregates with `disclosure.min_cell_size_count` only ([00 §4.7 SG-11]); centre roles, `regional_coordinator` and `hospital_dept_user` have nothing. Safeguards: SG-2 (BR-48), SG-3 and SG-4 (BR-13, BR-31, BR-35, BR-49), SG-8 (printed lists), SG-9 (on-behalf choices), SG-13 (audited reads).

Legal basis ([00 §5.4] LC-8; operators under the `OD-14` default):

| Data flow | Data | Legal basis | Operator |
|---|---|---|---|
| Contest definitions, lines, ceremonies, collection points | No personal data besides staff names in the history | Staff data under the operator's undertakings (PRA-03) | Platform operator |
| Standings and provisional standings | Alias, count, place | The leaderboard opt-in given at "Take part" (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01; GRW-01 BR-29) | Platform operator |
| Awards, choices, hand-over lists, certificates | Name, award code, choice, dates | The contest terms accepted at "Take part" and the ordinary-data consent (ZRU-547 Art. 21; PRV-01) | Platform operator |
| Real name in a winners' announcement | Name | Separate consent in W1 (ZRU-547 Art. 21) | Platform operator |
| Verification requests and letters | Team, institution, the champion's display name; a signatory's name and post in the letter | The champion's consent and the champion commitments; the signatory's data as part of a document the institution issued for this purpose (article to be named by legal, unverified, Q-16) | Platform operator |
| `org_lead` confirmations | The lead's identity and answer | The lead's undertaking (PRA-03) and the organisation terms (ACC-09) | Platform operator |
| Membership moves in a merge | Membership and join dates | Each member's consent to team membership under GRW-02, purpose unchanged; notice and "Leave team" (ZRU-547 Art. 21) | Platform operator |
| Integrity items and disqualifications | Referral and team signals | The programme terms and the operator's duty to protect the programme; article to be named in the PRV-04 register (unverified), as GRW-01 section 10 | Platform operator |

GMA-07 processes no health data: it reads counted records only through [02 §7.5] and never reads or shows blood group, deferrals, screening values, reactions or results (Health Law 265-I Art. 45; PRV-02). "For a patient" teams appear with their type and request reference only. Nothing is transferred to third parties: partners and institutions receive no personal data, and an `org_lead` sees only the team and the champion's display name that the champion chose to link. Retention (PRV-04): awards are anonymised with their period at `leaderboard_period.archive_after_days`, while PUB-10 keeps answering for certificates; letters are deleted `team.evidence_retention_days` after the decision; verification and merge records live as long as the team; disqualifications are kept as fraud-prevention data for the life of the account, as GMA-03 keeps exclusions; printed lists are destroyed once entered. Audit: BR-51.

## 11. Localization and regional notes

- Contest, line and item texts are required in uz-Latn, uz-Cyrl and ru before announcement (BR-13); uz-Cyrl is drafted by LOC-02 conversion and reviewed (LOC-03 status); English and Karakalpak follow LOC-04 with the LOC-01 fallback.
- Certificates render in the holder's language and script, with the name in the order Familiya Ism Otasining ismi [03 §8]; messages use the given name only.
- Team, institution and protected names are held in both scripts; matching is script-tolerant and folds straight, curly and backtick apostrophes (U+02BB, U+02BC) [03 §8]; Russian spellings of Uzbek names (Тошкент, Ташкент) are treated as alike.
- Dates are DD.MM.YYYY; contest and season boundaries are 00:00 and 23:59 Asia/Tashkent; working days follow the CFG-03 holiday calendar [03 §9], [03 §10]. Academic-year seasons take their dates per season; no national academic calendar is assumed (unverified).
- Regions use the SHD-01 names [03 §3]; Toshkent shahri and Toshkent viloyati are separate. Ceremonies and collection points carry the address in both scripts and a landmark (mo'ljal) [03 §7].
- Values are whole so'm with space separators [03 §9], computed from `constant.brv_uzs`, never typed into copy ([01 §13] R-BEN-02).
- No contest, league, line or team name uses "faxriy", "doimiy", "faol" or their Russian forms (BR-11; [01 §12.3]; [00 §2.17]).
- Mahalla committees often have no Bedonor account, so the letter basis accepts a letter signed by the mahalla chairman (rais) (research reading, unverified).
- Football clubs' names are protected (BR-29): fan teams use a club's name only when the club confirms.
- Ceremonies are optional: a collection point is always offered, photos need the holder's consent, and some women prefer not to appear on a public stage ([03 §13]; [03 U15]).
- Working titles, unverified until LOC-03 review: "Referral contest" (taklif tanlovi / конкурс приглашений), "Award" (mukofot / награда), "Verified team" (tasdiqlangan jamoa / подтверждённая команда), "League" (liga / лига).

## 12. Analytics and success metrics

**Events** (no names, aliases, codes or individual counts in payloads): `contest_saved`; `contest_announced`; `contest_cancelled` (code); `contest_completed` (participant band, days in `finalising`, items opened); `prize_line_refused` (reason: kind or ceiling); `award_created` (line kind, withheld); `award_state` (new state, method, days since creation, on behalf); `award_substituted`; `ceremony_held` (awards delivered, absent); `team_verification_requested` (basis); `team_verification_decided` (outcome, code, working days); `team_verification_revoked` (code); `team_merge_requested` (initiation); `team_merge_executed` (over objection or not); `team_merge_reversed`; `integrity_item` (type, trigger, outcome, working days); `disqualification_set` (code); `disqualification_appeal_decided` (outcome); from V2 `league_season_state`.

**KPIs:** G-1 to G-6; participation in contests among referrers with at least one counted referral (with GRW-01); counted referrals per week during contests against the four weeks before them (uplift, ANA-02); the share of prize positions held for review and the share cleared (above 90% cleared means the triggers are too wide); award delivery rate and median days to delivery; verification decline rate per basis (above 40% means the guidance is unclear); median verification time; merges per 100 verified teams. ANA-02 applies `disclosure.min_cell_size_count` to every breakdown.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-13; E-1, E-2)** Given a contest saved by administrator A, then it is `leaderboard_period.scheduled` and absent from GRW-01 S5; A sees "You cannot approve your own change"; when B approves with step-up, GRW-01 S5 shows it with "Starts on DATE" and "Take part"; when B and C act on the same version at once, the first commit wins and the other sees "This item has changed; reload".
2. **AC-2 (BR-2, BR-3; E-3, E-5)** Given a national contest from 01.06.2027 to 31.08.2027, when a national contest from 15.08.2027 to 30.09.2027 is saved, then saving is refused naming the first, while an organisation contest on those dates is accepted; given approval on 28.05.2027 with the default `contest.announce_lead_days`, then a start on 01.06.2027 is refused; a referral qualifying at 23:59 on 31.08.2027 Asia/Tashkent counts and one qualifying at 00:01 on 01.09.2027 does not, whatever the time zone of any device.
3. **AC-3 (BR-4)** Given `new_donors_only` and a referral whose referred person later has a certificate-verified donation collected before the referral's start date, then that referral leaves the participant's count at recomputation; under `all_counted` it stays.
4. **AC-4 (BR-5; E-23, E-24)** Given a donor with an active `platform_moderator` assignment, when they tap "Take part", then "Bedonor staff cannot take part in contests" is shown; given "Exclude centre staff" and a participant whose `centre_registrar` assignment becomes active mid-contest, then at completion they leave the standings with `participation_ineligible` and receive one [personal, T] notice.
5. **AC-5 (BR-6, BR-7; E-7)** Given a minimum of 3, a viloyat view above its threshold whose first place counts 2, then that place wins nothing; given a viloyat view below its threshold, then it awards nothing and its participants see only their own place.
6. **AC-6 (BR-8; E-8)** Given the line "places 1 to 3" with 3 items and four participants tied at place 3, then six awards are created and S3 warns that the line needs three more items; given a threshold line with quantity 1 reached on 10.07.2027 and 12.07.2027, then the first holder gets the item and the second the certificate only.
7. **AC-7 (BR-9, BR-10; E-4, E-9)** Given a line with a mobile-balance top-up, or an item declared above `contest.prize_max_value_brv_multiple` × `constant.brv_uzs`, then saving is refused with the reason; given one participant winning country line 1 and viloyat line 1, then one physical item and two certificates are created.
8. **AC-8 (BR-11)** Given a title containing "Faxriy", "faol donor" or a money word in any script, then saving is refused naming the term and the locale.
9. **AC-9 (BR-12, BR-13)** Given missing uz-Cyrl texts, or a line with an item but no ceremony or collection point, then "Approve and announce" is refused listing what is missing; after announcement the terms version is fixed and GRW-01 S5 links it.
10. **AC-10 (BR-14)** Given an announced contest not yet active, when its end date or counting rule is changed, then the change is refused with "Cancel and create a new contest"; an added line goes live after B's approval; from `active`, only ceremonies, collection points, quantities and text corrections can change.
11. **AC-11 (BR-15; E-25)** Given an active contest, when A cancels it, then a second administrator and a `recognition_change` code are required, the period becomes `cancelled`, GRW-01 tells participants and no award exists; given GRW-01's programme switch turned off, then a Task asks to continue or cancel and the contest keeps running.
12. **AC-12 (BR-16)** Given a contest entering `finalising` with lines for places 1 to 3 of the country view, then `contest_position` items open for those places and for a winning viloyat place whose count includes a referral with `shared_signal`; other positions are cleared by `system`; no item shows a deferral, result, screening value or paid record.
13. **AC-13 (BR-17; E-6, E-41)** Given a participant whose open `referral.pending_review` would lift them into line 2, then the period does not complete until it is decided; given no item opened, then `system` completes after `leaderboard_period.finalising_days`; given a failed recomputation, then no award is created.
14. **AC-14 (BR-18, BR-20)** Given a completed contest, then each winner has one `prize_award` per line with a certificate carrying a verification code and an eight-character award code; a line without an item reaches `delivered` at once; a participant banned before completion wins nothing.
15. **AC-15 (BR-19; E-20, E-21)** Given a reversal inside `leaderboard_period.correction_window_days` that drops line 3's last holder out of the band, then after re-completion that award is `revoked` with `recomputed_after_correction`, its certificate is revoked, a delivered item is not recalled and the next participant receives the line; after the window the same reversal changes nothing.
16. **AC-16 (BR-21; E-14)** Given a holder whose profile region is Qoraqalpog'iston Respublikasi, a collection point in Nukus and a ceremony in Tashkent, then W1 lists the Nukus point first and offers no posting; choosing it moves the award to `to_collect` and starts `prize_award.collect_window_days`.
17. **AC-17 (BR-21; E-16)** Given no choice within `prize_award.choice_window_days`, then a reminder went `prize_award.reminder_days` earlier and the award becomes `expired` with its item back in stock and its certificate kept; given a cancelled ceremony, then its awards move to `to_collect` at the region's default point and holders are told.
18. **AC-18 (BR-21; E-15)** Given a holder without Telegram who phones support, when the support agent records a collection point on behalf with a reason, then the award becomes `to_collect` and the audit shows the on-behalf entry; the agent has no "Decline" action.
19. **AC-19 (BR-22; E-17, E-18)** Given a ceremony without connection, then the printed list shows only award codes, given names with surname initials and items under a watermark, and entering it within `prize_award.handover_entry_working_days` moves those awards to `delivered`; a person whose document name differs from the award's name receives nothing.
20. **AC-20 (BR-22; E-19)** Given withdrawn partner tickets, when the administrator records a substitute of the same kind with a lower declared value and a reason, then the award keeps its state and W1 shows the new item.
21. **AC-21 (BR-23; E-10)** Given a winner with a suspension in force at completion, then the award is `awarded` with `withheld`, no certificate or notice exists and the windows are paused; when the suspension ends, the certificate is issued, the notice goes and the choice window starts.
22. **AC-22 (BR-23; E-11, E-12, E-13)** Given a holder banned after choosing a ceremony, then the award becomes `revoked` with `account_cascade`; given a holder reported deceased, then open awards are revoked without any message; given two merged accounts holding the same line, then the one less far along is revoked with `recomputed_after_merge`.
23. **AC-23 (BR-24; E-27)** Given a family team or a "for a patient" team, then no verification can be requested for it.
24. **AC-24 (BR-25; E-28)** Given a university team linked to a university that USR-05 verified with "run teams", when the university's `org_lead` confirms, then `system` verifies the team on the organisation basis; when two leads answer at once, the first committed answer stands; when nobody answers within `team.org_confirm_days`, the champion is offered the letter basis; no request proceeds without the champion commitments.
25. **AC-25 (BR-26; E-29, E-30)** Given a verified team "TATU donorlari", when a team named "ТАТУ донорлари" of the same type asks verification for the same university, then it is declined with `duplicate_of_verified_team` and S6 shows a merge proposal.
26. **AC-26 (BR-27; E-31)** Given a letter request, then a decision without a code or with a note under 10 characters is refused; an administrator who is a member of the team cannot decide it; a decline with `forged_evidence` shows the champion only the generic explanation; a request beyond `team.verification_requests_per_year_count` in a rolling year is refused.
27. **AC-27 (BR-28; E-32, E-33)** Given a verified team entered in an active league season, when USR-05 ends the organisation's verification, then the mark ends with `organisation_unverified`, the champion is told and the entry stays for the season; given SHD-01 renaming the team's mahalla, then the mark follows the successor code.
28. **AC-28 (BR-29)** Given "Paxtakor" on the protected-name list, when an unverified community team is renamed "Пахтакор мухлислари", then SAF-05 holds the name and the champion is offered verification.
29. **AC-29 (BR-30; E-34)** Given two workplace teams of one company, one of them entered in an `active` league season, then a merge request is refused; given teams of different types, then it is refused.
30. **AC-30 (BR-31; E-36)** Given a platform proposal and an objection within `team.merge_objection_days`, then the proposer cannot approve alone and a second administrator approves with a reason of at least 20 characters; given a champion request whose accepting champion is replaced within `team.merge_accept_days`, then it lapses unless the new champion accepts.
31. **AC-31 (BR-32, BR-33; E-35)** Given an executed merge and a person who joined the teams on 01.02.2027 and 01.03.2027, then they hold one membership dated 01.02.2027; the absorbed sub-team "Moliya" becomes "Moliya 2" when the survivor has one; the absorbed team's join link opens the survivor until `team.merge_redirect_days` pass; each donation counts once in the tally.
32. **AC-32 (BR-34)** Given an executed merge, then each moved member receives one [personal, T] notice naming only the two teams, with "Leave team".
33. **AC-33 (BR-35; E-38)** Given a merge executed 10 days ago that moved 30 members, of whom 5 have left, and 2 people who joined through the redirected link, when it is reversed, then the absorbed team reopens with 25 members, the 2 stay with the survivor and tallies recompute; after `team.merge_reversal_days` "Reverse merge" is not offered.
34. **AC-34 (BR-36)** Given the `leagues` flag off, then S7 is hidden and no `league_season` can be created.
35. **AC-35 (BR-37, BR-38, BR-40; E-40)** (V2) Given a team with fewer members than `leaderboard_period.min_participants_count`, then its entry is refused; a team that falls below it mid-season shows "fewer than K members" and wins nothing unless it is back above at completion.
36. **AC-36 (BR-39; E-39)** (V2) Given a season from 01.09.2027 to 30.06.2028 with `league.member_settle_days` and `league.roster_lock_days` at their defaults, then a member who joined on 20.06.2028 adds nothing, a member who joined on 01.10.2027 adds records collected from 15.10.2027, a paid donation adds nothing and a donor in two entered teams counts for the team joined first.
37. **AC-37 (BR-41)** (V2) Given season awards, then each winning team receives a team certificate and at most one physical item handed to its champion, and no member receives an item or a placing badge.
38. **AC-38 (BR-42)** (V2) Given a MatchUp challenge set longer than `league.challenge_max_days`, or with a "for a patient" team, then it is refused; no prize line can be attached to a challenge; a platform moderator ending an abusive challenge must choose `period_abuse`.
39. **AC-39 (BR-43, BR-44; E-37)** Given a team gaining `team.join_spike_count` members within `team.join_spike_window_days`, then a `team_pattern` item opens, due within `badge_award.review_sla_working_days`, nothing is held or blocked, and "Clear" closes it.
40. **AC-40 (BR-45, BR-46)** Given "Manipulation found" on a contest position with the effects "revoke referrals" and "disqualify", then a code and a note are required, GRW-01 moves the referrals to `cancelled` or `revoked`, the participant's rows leave the period's lists, their awards of that period become `revoked` with `anti_gaming_finding`, and they receive one [personal, T] notice with the route for an appeal against the decision.
41. **AC-41 (BR-47; E-22)** Given an appeal against a disqualification upheld by another platform moderator after the correction window, then the rows return, the frozen standings stay and the revoked award returns to its previous state.
42. **AC-42 (BR-48)** Given an item, request or merge about a team of which a platform administrator or platform moderator M is a member, then M cannot decide it.
43. **AC-43 (BR-49)** Given A raising `referral.velocity_review_count`, then it waits as a `config_change` for B's approval; A lowering it applies at once with a reason and gives B a review Task; an announced contest and existing referrals' windows do not change; a new prize kind without the `compliance_officer` is refused.
44. **AC-44 (BR-50; E-26)** Given the `referral_contests` flag off when a contest ends, then the period still completes, awards are created and their notices wait until the flag is on, while GRW-01 S5 hides contests.
45. **AC-45 (BR-51)** Given any action listed in BR-51, then the audit shows actor, role, scope, channel, time and before and after values; each opening of provisional standings, a letter or a merge preview is recorded as a read of personal data.

## 14. Open questions

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Free replacement donations count in league scores and in the new-donor check (BR-4, BR-39) | They are free donations and count; flagged for review | Ministry / RBTC | The team-tallies column of [02 §7.5]; recomputation |
| `OD-03` | Paid donations never count in referrals or league scores (BR-39) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag ([02 §7.5] C-7) |
| `OD-12` | Terms of an appeal against a disqualification (BR-47) | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` [02 §16.11] |
| `OD-14` | Operator of contest, award, team and integrity data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Register of processing (PRV-04) |
| [02 §17] OI-14 | Period timers | [02 §16.10] values | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Parameters |
| [02 §17] OI-21 | Paid donations excluded from team tallies and league scores | Excluded, following the OD-03 leaderboard default | GRW-02 with the OD-03 owners | [02 §7.5] |
| [02 §17] OI-25 | Team effects of suspension, ban, deletion and merge cascades | As [02 §15.2] | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | Read here, never set |
| [03 U15] | Public ceremonies and photos | A collection point always offered; photos only with consent | Product | BR-21 |

Questions for the product owner:

1. **Q-1 Lifecycle additions.** Add `prize_award` to `02-lifecycles` as section 12.8 (states of section 5.4), the period kinds `referral_contest` and `league_season` to [02 §12.6], and the `contest.*`, `prize_award.*`, `team.*` and `league.*` parameters to [02 §16.10] with GMA-07 as owner? Recommended: yes. Owner: lead product manager (owner of `02-lifecycles`).
2. **Q-2 Queue item types.** Add `contest_position` and `team_pattern` (V1) and `season_position` (V2) to GMA-03's queue with the fields of BR-16 and BR-44? Recommended: yes, one queue. Owner: GMA-03 author.
3. **Q-3 Reason codes.** New CFG-07 family `team_change` (GMA-07), bound to verification declines and revocations, merge outcomes and league-entry withdrawals: ver `evidence_insufficient`, `institution_not_found`, `type_mismatch`, `not_representative`; dup `duplicate_of_verified_team`; cnd `name_misleading`; frd `forged_evidence` (i), `anti_gaming_finding` (i); sys `organisation_unverified`, `confirmation_withdrawn`, `team_changed`, `team_closed`, `merged`; err `verified_in_error`, `merged_in_error`; oth `other`. New family `prize_end` (GMA-07), bound to `prize_award: → declined, expired, revoked`: per `declined_by_holder`; sys `choice_window_passed`, `not_collected`, `recomputed_after_correction`, `account_cascade`, `account_closed`, `recomputed_after_merge`, `team_closed`; frd `anti_gaming_finding` (i). Additions to `recognition_change`: sys `participation_ineligible`; ops `programme_paused`. Recommended: accept as listed. Owner: CFG-07 owner.
4. **Q-4 League timing.** Build the league module with GRW-03 (V2) behind the `leagues` flag, while V1 ships contests, awards, team verification, merges and integrity review? Recommended: yes; this PRD specifies leagues now so that GRW-03 builds on fixed rules. Owner: product owner.
5. **Q-5 Prize policy.** Are non-cash prizes for recruiting donors compatible with voluntary-donation policy, up to `contest.prize_max_value_brv_multiple` = 1 and the kinds of BR-9, and is a prize taxable income in kind for the holder (nearest item CNF-59)? Recommended: yes as BR-9 and BR-10, aligned with GRW-06 Q-4, with new kinds only through the `compliance_officer`. Owner: Ministry of Health / RBTC with legal.
6. **Q-6 Collection by someone else.** Allow a relative to collect an award with a written authorisation? Recommended: no at V1; review with delivery data. Owner: product owner.
7. **Q-7 Posting.** Add a `mailed` step to `prize_award` when GMA-05 brings central fulfilment (V2)? Recommended: yes, mirroring `milestone_award.mailed` [02 §12.5]. Owner: GMA-05 author with the owner of `02-lifecycles`.
8. **Q-8 Centres as collection points.** Let centres hand over contest awards at the desk, as GAM-04 items are? Recommended: not at V1; revisit with GMA-05. Owner: product owner with RBTC.
9. **Q-9 Texts.** Create the PRA-01 texts `terms.contest.referral` and `terms.team.champion_commitments` (and `terms.league.season` for V2), approved by the `compliance_officer`? Recommended: yes. Owner: `compliance_officer`.
10. **Q-10 GRW-01 changes.** Make "Take part" accept the contest terms (GRW-01 BR-29) and let GMA-07's award notice replace GRW-01's "Final place" message for winners? Recommended: yes. Owner: GRW-01 author.
11. **Q-11 Document kinds.** Add the PUB-10 kinds `contest_certificate` and `team_award_certificate`, whose verification page shows the contest, the line or place and the name as printed until the period is archived, and no name afterwards? Recommended: yes. Owner: PUB-10 author.
12. **Q-12 Teams and organisations.** Confirm the team-type map of BR-24, USR-05's "run teams" permission as the organisation basis, an `org_lead`'s right to create or confirm an organisation's team, and the verified mark on GRW-02 surfaces? Recommended: yes. Owner: GRW-02, ACC-09 and USR-05 authors.
13. **Q-13 Placing badges.** Keep GMA-01 BR-14, which forbids criteria that read a rank, so that neither contests nor seasons give placing badges? Recommended: yes; review with GRW-03 data. Owner: GMA-01 author.
14. **Q-14 Flags.** Add the national CFG-06 flags `referral_contests`, `team_verification` and `leagues`? Recommended: yes. Owner: CFG-06 author.
15. **Q-15 Rights.** Add a note to [00 §4.6 M52]: `platform_admin` decides set-up, verification and merges, while integrity items and disqualifications are decided under M53 by `platform_moderator` and the `compliance_officer` co-approves prize kinds; and add to ACC-07 BR-21 the four-eyes items announcing a contest or season, cancelling a running one, approving a merge over an objection, reversing such a merge and loosening GMA-07 settings? Recommended: yes. Owner: ACC-07 author.
16. **Q-16 Letters.** Which article of ZRU-547 covers the name and post of the person who signs a verification letter? Recommended: process them only to verify the team and delete the file after `team.evidence_retention_days`. Owner: legal.
