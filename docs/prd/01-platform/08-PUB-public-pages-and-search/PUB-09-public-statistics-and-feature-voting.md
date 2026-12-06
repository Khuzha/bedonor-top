# PUB-09 — Public statistics and feature voting

| Field | Value |
|---|---|
| Feature ID | PUB-09 |
| Portal | Platform (cross-cutting) |
| Area | Public Pages and Search (PUB) |
| Priority | V2; the honour-list part is recommended for V1 together with CTR-04 (OQ-1) |
| Status | Draft |
| Depends on | ANA-01, GMA-03 |
| Related | CTR-04 (V1) compiles regional lists through PUB-09's list object (OQ-1); SAF-04 registers the blockable action `propose_feature` for PUB-09. Reads or is read by: ANA-04, GAM-02, GAM-05, GAM-06, GMA-02, GMA-04, RPT-03, LCY-04, DPR-01, DPR-08, PRV-01, PRA-01, SHD-01, SHD-04, SHD-05, HOS-01, CTR-01, CTR-05, CFG-03, CFG-06, CFG-07, SAF-03, SAF-05, TRS-01, USR-02, USR-06, USR-09, NTF-01..NTF-04, BOT-02, BOT-04, CNT-01, CNT-02, CNT-03, PUB-01, PUB-03, PUB-06, LOC-02, LOC-03 |

## 1. Summary

PUB-09 adds three public surfaces to the web portal and the mini app. **Bedonor in numbers** (Bedonor raqamlarda / Bedonor в цифрах) shows donations, registered donors, active donors (statistic) [00 §2.1 Active donor (statistic)], requests fulfilled and an estimate of lives impacted [00 §2.9 Lives impacted], nationally and for the 14 regions of [03 §3]. It is rebuilt once a day from ANA-01's aggregates under cell-size suppression [00 §2.9 Cell-size suppression]. **Honour lists** [00 §2.9 Honour list] name, nationally or per region, the donors who received the Faxriy title in a year, led that year's completed calendar-year leaderboard or reached a donation milestone in it. They follow the leaderboard privacy rules ([02 §12.6.2]; GMA-03) and are usually published for World Blood Donor Day. PUB-09 owns the list object, the composer, the notices and the public pages for every scope; CTR-04 is only the regional coordinator's entry point. The **crowdboard** (takliflar taxtasi / доска предложений) lets account holders propose improvements and vote for them through "Open for votes", "In progress" and "Done".

It serves guests and donors who want evidence that donating and posting requests on Bedonor work [00 P1, P3], donors who want public recognition on their own terms [00 P2], and users and staff who want a visible route into the product. It fills three gaps: there is no current public donation figure beyond qonber.uz's partly stale stock tables [03 §12]; recognition works best in public (research: gamification 4.3); and users have no visible route into the product. References: DonorSearch's counters, Top-100 and crowdboard (research: donorsearch 1, 2.10, 2.16); the American Red Cross "lives impacted" counter (research: american-red-cross 2.10); DonorUA Awards and Lifeblood media releases naming top donors (research: gamification 2.13). Unlike DonorSearch, votes are free and cannot be bought, every figure says "recorded on Bedonor", and honour lists are opt-in and never indexed.

## 2. Goals and non-goals

**Goals**
- G1 A complete snapshot is published within 30 minutes of `public_stats.refresh_local_time` on at least 99% of days.
- G2 No published count c with 0 < c < K (BR-9) and no shown entry that fails the consent gate (BR-16): every snapshot is checked before publication and every active list every day (BR-23).
- G3 Each year the national `faxriy_title` list, and one list for each region that has a connected centre and eligible entries, are live on `recognition.faxriy.award_day` [01 §12.2] (proposed).
- G4 90% of proposals are reviewed within `feature_proposal.review_sla_working_days`; no proposal stays open for votes longer than `feature_proposal.status_note_due_days` without an official note; at least one shipped improvement a quarter started on the crowdboard (proposed).
- Guardrail, not a target: when more than 15% of the notified entrants of a list choose "Don't list me", the lead product manager reviews the list design and wording (proposed).

**Non-goals** (owner in brackets):
- Metric definitions and dashboards (ANA-01), funnels (ANA-02), league tables (ANA-03), open data, API and embeddable widgets (ANA-04).
- Leaderboards, their thresholds, hides on request and anti-gaming review (GAM-05, GMA-03); Faxriy progress, nomination and the order record (GAM-06, RPT-03, GMA-04); ceremony lists and physical awards (RPT-03, GAM-04); the regional coordinator's dashboards (CTR-04).
- Need levels (STK-02), while raw stock counts stay internal [00 §4.6 M34 note]; the open-requests count (PUB-04); a donor's own impact messages and lives counter (LCY-04).
- Surveys, complaints and support (USR-08, USR-07, USR-06); release notes (CNT-01, CNT-02); Telegram channel posts (OQ-12); comments on proposals (OQ-13).
- Any figure by district, mahalla, centre, sex, age, blood group or medical outcome, any rate per population, and any honour list by district, mahalla, centre or organisation.
- Any payment, prize or money vote [00 §2.17].

## 3. Users and roles

| Role (persona) | In PUB-09 |
|---|---|
| `guest` [00 P1, P3] | Reads figures, honour lists and the crowdboard |
| Any account holder, staff included as private users [00 P1, P2, P4, P6] | Proposes and votes (BR-24) |
| `donor` [00 P2] | Answers list notices; removes or restores own entries (S6); can leave every public list by withdrawing the opt-in (PRV-01) or through a GMA-03 hide |
| `regional_coordinator` | Compiles, schedules, cancels and closes the lists of its own region from the CTR-04 regional views [00 §4.6 M40] |
| `platform_admin` [00 P9] | Compiles national lists and any regional list; statistics settings and corrections log; proposal status and notes |
| `platform_moderator` [00 P10] | Reviews, merges and removes proposals in TRS-01; discounts flagged votes; executes hides and exclusions that also cover honour lists (GMA-03 BR-17, BR-22) [00 §4.6 M53] |
| `support_agent` [00 P10] | Logs hide requests and single-list declines made by phone (A9); submits suggestions heard by phone under their own account, tagged "via support" |
| `super_admin`, `compliance_officer` | Read lists, settings and audit; `compliance_officer` reviews any new figure (BR-1) and co-approves retention parameters |
| `platform_analyst` | Reads snapshots, the suppression log and check results; aggregates only [00 §4.7 SG-11] |
| `system` | Builds and checks snapshots, applies the gate at every render, publishes, cancels and archives lists, counts votes |

Centre roles have no rights here; their staff see public pages as anyone does. Section 10 lists the rights, several of them proposed (OQ-6).

## 4. User stories

1. As a first-time donor [00 P1], I want to see how many people donated in my region this year, so that donating feels ordinary.
2. As a patient's relative [00 P3], I want to see that requests on Bedonor get fulfilled, so that I trust it more than a Telegram group.
3. As a donor who has just received the Faxriy title [00 P2], I want to appear on the honour list under the name I chose and be told in advance, so that I can say no.
4. As a mother organising donors for her child [00 P4], I want to propose "repeat my request on a schedule" and see whether it is planned.
5. As a registrar [00 P6], I want to vote for a faster check-in and hear when it ships.
6. As a regional coordinator, I want to publish my region's list in minutes, with only consenting donors and none of their contact data.
7. As a platform moderator [00 P10], I want duplicates merged with their votes and bursts of new-account votes held back.
8. As a compliance officer, I want every published figure checked, so that no small number can be worked out.
9. Unhappy paths:
   - As a donor who withdraws the leaderboard opt-in, I want my entry gone at once.
   - As a donor who answered "No" when a centre asked whether my name may be published, I never want to find it on a public list.
   - As a visitor from a region with no connected centre, I want "Not yet on Bedonor", not a zero.
   - As an author whose idea was rejected, I want a clear reason and where to go instead.

## 5. How it works

### 5.1 Entry points

- **Figures:** "Bedonor in numbers" in the footer of the web portal and the mini app; the `public_counters` home widget once `platform_admin` places it (BR-13); PUB-03 region pages (OQ-10); search engines and shared links; ANA-04.
- **Lists:** the lists index S4, linked from S1 and the leaderboards (GAM-05); a CNT-02 featured card or a CNT-03 calendar item near `recognition.faxriy.award_day`; the notices of section 9; S6 in the donor's account.
- **Crowdboard:** "Suggest an improvement" in the footer, the account menu, the mini app and the Blood Center Portal help menu; USR-06 canned replies; release notes.
- **Staff:** Admin Portal › Recognition › Honour lists (S11) and › Statistics (S13); the CTR-04 regional views; the TRS-01 queue (S12).

### 5.2 Main flow

**Figures**
1. At `public_stats.refresh_local_time` the system builds a snapshot as of 23:59 the previous day from ANA-01's daily aggregates, applies suppression, runs the check and publishes the snapshot whole (BR-9 to BR-11).
2. S1 shows the tiles, the national monthly series (chart with a table), the region table, the donation-type split, coverage and "as of DD.MM.YYYY", with a link to the methodology (S2). Shared links preview the title and fixed text only.

**Honour list**
3. The compiler (the region's `regional_coordinator`, or a `platform_admin`) opens S11 and picks scope, basis, year and, for `milestone`, the values. The preview shows the entries exactly as the public will see them and counts exclusions in three buckets: "no public-list consent", "declined this list" and "not available for other reasons" (BR-16).
4. The compiler enters title and introduction, sets the publication time (pre-filled with 10:00 on the next `recognition.faxriy.award_day`) and schedules: `honour_list: draft → scheduled`. Entries are now fixed and each entrant gets the list notice [personal, T] (BR-19).
5. At the publication time the system re-applies the gate to every entry and publishes: `honour_list: scheduled → active`. Donors with a shown entry get "You are on the list" [personal, B].
6. S5 is not indexed. Every render re-applies the gate, display settings and cascades (BR-20). The list is archived `honour_list.archive_after_days` after publication (BR-22).

**Crowdboard**
7. A signed-in user types a title in S9, sees up to five similar proposals with "Vote for this instead", completes the form and submits.
8. The proposal enters `feature_proposal.pending_review` as a TRS-01 item; text held by SAF-05 stays hidden. A `platform_moderator` publishes it (`→ backlog`) or rejects it with a code, and the author is told [personal, T].
9. Users vote within their allowance. A vote from an account younger than `feature_proposal.min_account_age_days` waits and counts once the account reaches that age (BR-27).
10. A `platform_admin` moves the proposal to `in_progress` and then `completed`, each time with a note. The author is told [personal, T]; voters get the digest [personal, B].

### 5.3 Alternative flows

- **A1 Guest:** "Vote", "Suggest", "Remove me" and "How I appear" lead to sign-in (ACC-01, ACC-02) and back to the same item.
- **A2 Coverage:** a region without a connected centre, launched mid-period, or that lost its last connected centre (BR-7).
- **A3 Decline and restore:** "Don't list me" hides the entry on that list only; the donor restores it in S6 while the list is `scheduled` or `active` (BR-19, BR-20).
- **A4 Edit after scheduling:** the compiler returns the list to `draft`, edits it and schedules it again; declines are kept and a new notice round starts (BR-19).
- **A5 Source changes:** the `period_top` source returns to `leaderboard_period.finalising` within `leaderboard_period.correction_window_days`, or GMA-03 stops showing the source view (BR-20).
- **A6 Close and replace:** the compiler closes an active list with a reason and may schedule a corrected list for the same scope, basis and year (BR-14, BR-22).
- **A7 Duplicate proposal:** merged with its votes (BR-29) or rejected with a link to the original (BR-26).
- **A8 Misplaced content:** rejected with a routing link (BR-26).
- **A9 Phone support:** the agent logs a GMA-03 BR-17 hide request (every list, completed within 24 hours) or, when the caller wants to leave only one list, records "Don't list me" for that list on the caller's behalf, audited [00 §4.7 SG-9]. The agent submits suggestions under their own account, tagged "via support", without the caller's identity.
- **A10 National targets:** shown only with the Ministry of Health's recorded agreement (BR-8).
- **A11 Snapshot failure:** the last good snapshot stays and platform administrators get a Task (BR-11).
- **A12 Switches:** CFG-06 hides figures or lists, or freezes the crowdboard, without changing states [02 §1.6 R-7] (BR-13, BR-23, BR-30).
- **A13 Author changes their mind:** withdrawal is possible only in `pending_review`; afterwards the author asks support, and a `platform_moderator` may remove the proposal (BR-30).

### 5.4 States and transitions

Figures have no lifecycle; snapshots are dated records (section 7.2). 02-lifecycles has no machine for honour lists or proposals. The two tables below reuse the shared vocabulary of [02 §1.2] and are proposed as the machines `honour_list` and `feature_proposal`, owned by PUB-09 (OQ-2). Every transition is audited [02 §1.6 R-2]; closures, cancellations and rejections carry CFG-07 codes [02 §1.6 R-3] (OQ-7); when actions conflict the first committed wins and the other actor sees "This is no longer possible" with the current state [02 §1.6 R-4].

PUB-09 reads these states and never changes them: `donation.verified`, `.reversed` and `.archived` [02 §7.2]; `attendance.completed` [02 §7.1]; `request.fulfilled` [02 §3.1]; `leaderboard_period.completed` and `.finalising` [02 §12.6]; `faxriy_progress.awarded` [02 §12.4]; `identity_level.under_review` [02 §8.4]; `centre.active` [02 §9.1]; the `account` states [02 §10.1].

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `honour_list.draft` | Being compiled; visible to compilers only | → `scheduled`; → `cancelled` | Compiler | None |
| `honour_list.scheduled` | Publication time set; entries fixed; notices sent | → `active` at the publication time; → `draft` (edit, BR-19); → `cancelled` (compiler, or `system` when no entry would show at publication) | `system`, compiler | On entry: Notify entrants [personal, T] |
| `honour_list.active` | Published (S5) | → `closed`; → `archived` `honour_list.archive_after_days` after publication | Compiler, `system` | Feed: list page; Notify donors with a shown entry [personal, B] |
| `honour_list.closed` | Taken down with a `honour_list_closed` code (OQ-7); S5 reads "This list is no longer available" | → `archived` `honour_list.archive_after_days` after publication | Compiler, `system` | None to donors |
| `honour_list.cancelled` | Stopped before publication | → `archived` after `honour_list.cancelled_retention_days` | Compiler, `system` | Notify notified entrants who did not decline [personal, T] |
| `honour_list.archived` | Entries and notice records deleted; title, scope, basis, year and count of published entries kept | None (terminal) | `system` | Anonymisation |

"Compiler" means the `regional_coordinator` of the list's region or a `platform_admin` (BR-14). Entries are not a machine: an entry carries the flags `declined` (the donor's answer for that list, code `declined_for_list`) and `basis_lost` (code `basis_no_longer_holds`); every other reason to hide an entry is evaluated at each render (BR-16, BR-20). A list carries the flags `source_reopened` and `source_unavailable` (BR-20).

| State (display) | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `feature_proposal.pending_review` ("Under review") | Submitted; not public; review SLA runs | → `backlog`; → `rejected`; → `withdrawn` | `platform_moderator`; author | Task in TRS-01 |
| `feature_proposal.backlog` ("Open for votes") | Public; votes can be cast and removed | → `in_progress`; → `closed` | `platform_admin` (status); `platform_moderator` (merge, removal) | Notify author on publication, pause or re-opening [personal, T]; voter digest on pause [personal, B] |
| `feature_proposal.in_progress` ("In progress") | Being built; votes stay attached; no new votes | → `completed`; → `backlog` (paused); → `closed` | `platform_admin`; `platform_moderator` (removal) | Notify author [personal, T]; voter digest [personal, B] |
| `feature_proposal.completed` ("Done") | Available; total frozen; votes returned | → `archived` after `feature_proposal.archive_after_days` | `platform_admin`, `system` | Notify author [personal, T]; voter digest [personal, B] |
| `feature_proposal.closed` ("Not planned", "Merged", or "Removed" off the board) | Ended with a code; total frozen; votes returned or moved (BR-29) | → `backlog` (re-opened by `platform_admin`, only for the codes of BR-28); → `archived` after `feature_proposal.archive_after_days` | `platform_admin`, `platform_moderator`, `system` | Notify author [personal, T]; voter digest [personal, B], except for "Removed" |
| `feature_proposal.rejected` ("Not published") | Refused at review with a code | → `archived` after `feature_proposal.rejected_retention_days` | `platform_moderator`, `system` | Notify author with the code's text [personal, T] |
| `feature_proposal.withdrawn` | Taken back by the author before review | → `archived` at once | Author, `system` | None |
| `feature_proposal.archived` | Author and voter links deleted; text also deleted when rejected or withdrawn; otherwise title and frozen total kept | None (terminal) | `system` | Anonymisation |

Votes are records with the statuses of BR-27, not a machine.

### 5.5 Screens and key UI elements

**Public figures and lists**
- **S1 Bedonor in numbers:** tiles; the national series as a chart with a table; the region table in [03 §3] order with connected centres and "Bedonor since"; the donation-type split; "Recorded on Bedonor. Not official national statistics". Loading: text first, charts after. Stale (BR-11): the last snapshot with its date and, past the maximum age, "Figures are being updated". Empty before the first snapshot: "Figures will appear here after the first daily update".
- **S2 Methodology:** the definitions of BR-3 to BR-6, the as-of time, provisional periods, suppression with the current K, the completeness caveats of BR-7, the lives factor with its version, and the dated corrections log.
- **S3 Home widget and region block:** two to four tiles (donations this year, active donors (statistic), requests fulfilled this year and, for national figures only, lives impacted) and "More figures". Hidden when the figures switch is off or no tile can show.
- **S4 Lists index:** lists by year, national first, then [03 §3] order; closed lists marked "no longer available"; archived lists with title, year and count only. Empty: "No honour lists yet".
- **S5 List page:** title, introduction, publication date, entries (BR-18) and "Donors appear here only if they chose to be shown on public lists". Banners: "Results are being re-checked" (`source_reopened`); "This list is temporarily unavailable" (`source_unavailable`, the lists switch or a failed daily check). All entries hidden: "No entries to show at the moment".
- **S6 My honour lists (account):** the lists the donor is on or was notified about, with state and status ("Shown", "You removed yourself", "Not shown at the moment"), "How I appear" (DPR-08), "Remove me from this list" or "Show me again" (step-up, ACC-05), and a link to leave every public list (PRV-01 opt-in).

**Crowdboard**
- **S7 Crowdboard:** tabs "Open for votes", "In progress", "Done" and "Not planned"; a category filter; sorting by votes or newest. Each card shows title, category, language tag, counted total and the viewer's own vote. The page carries "Votes help us choose; they do not decide" (working copy). Empty tab: "Nothing here yet".
- **S8 Proposal:** text; the author ("A Bedonor user" or the DPR-08 alias, with a "via support" tag where it applies); status history with notes; the release or "Merged into" link; "Vote" or "Remove my vote"; "Votes left: N of M". Disabled controls say why (allowance used, state, account).
- **S9 Suggest form:** title, description, category and language (detected, editable); similar proposals; the "Need blood? Post a request" banner for request-like text (REQ-01); the community rules (PRA-01 `rules.community`). Inline errors: length, the weekly limit with the date it frees up, held text.
- **S10 My proposals and votes:** the user's proposals with states and reasons, and their votes with statuses (BR-27).

**Staff**
- **S11 Composer:** scope (fixed for `regional_coordinator`), basis, year and values; a preview as the public will see it with the three exclusion buckets and, after scheduling, delivery counts of the notices (no names); title and introduction per locale; publication time; "Schedule", "Edit", "Cancel" and "Close". Each opening of the preview is audited.
- **S12 Review and status:** TRS-01 items with SLA timers, similar proposals, auto-hold reasons, codes and merge; the status board; the "note due" list; vote discounts.
- **S13 Statistics settings:** the lives and targets switches (targets need the agreement reference); per-figure "Temporarily unavailable" with a reason; the snapshot log with check results; the corrections log with its due list.

Channel matrix at V2 [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: links to figures, lists and crowdboard | Complete | Handoff → mini app | Complete | Notify (list notice only) | None |
| Identification | Complete (none needed to read; ACC-01 or ACC-02 to act) | Complete (linked chat, BOT-01) | Complete (launch data, BOT-04) | None | None |
| Read figures and lists | Complete | Handoff → mini app | Complete | None | None (RPT-03 prints ceremony lists) |
| Answer the list notice | Complete (S6) | Complete ("Don't list me", BOT-02); "How I appear": Handoff → mini app | Complete | Notify (link) | Assisted (support by phone, A9) |
| Remove or restore an entry later | Complete | Handoff → mini app | Complete | None | Assisted (support by phone, removal only, A9) |
| Suggest; vote or remove a vote | Complete | Handoff → mini app | Complete | None | Assisted (support by phone, suggestion only, A9) |
| Follow outcomes | Complete (S10) | Notify (author messages, digest) | Complete | None | None |
| Recovery: action no longer possible | Complete (current state shown) | Complete ("This is no longer possible", BOT-02) | Complete | None | None |

## 6. Business rules

**Public figures**
- **BR-1 Fixed catalogue.**
  - Only the figures, scopes and periods of section 7.1 are published; there is no query builder.
  - No figure is published by district, mahalla, centre, sex, age, blood group or medical outcome, and no rate per population.
  - A new figure, scope or period needs a change to this PRD reviewed by `compliance_officer`.
- **BR-2 One definition.**
  - Each figure uses ANA-01's definition and daily aggregate [00 §2.16 National dashboard] and equals the internal figure for the same scope, period and as-of date unless suppressed. Until ANA-01 confirms them, BR-3 to BR-5 are the definitions (OQ-5).
  - No laboratory result, deferral or `excluded_from_counts` flag [02 §7.5 C-4] ever moves a public figure, so that no figure can reveal a medical fact (Health Law 265-I Art. 45).
- **BR-3 Donations.**
  - Counted: centre-recorded `donation.verified` records created from `attendance.completed`, allogeneic, free or paid, including records later moved to `donation.archived` by an executed account deletion [02 §15.2].
  - Dated by the collection date [02 §7.5 C-2] and placed in the region of the site's SHD-01 district, or of the mobile session's venue, as valid at capture [03 §7].
  - Excluded: certificate-verified self-reports and claimed legacy imports (not recorded on Bedonor), `under_collected` and autologous records, and `donation.reversed` records.
  - Ignored: `excluded_from_counts` and unit fate [02 §7.3].
- **BR-4 Registered and active donors.**
  - Donor accounts are accounts with a DPR-01 donor profile in `account.active`, `.locked`, `.suspended`, `.banned` or `.pending_deletion`. Pre-member, deleted, deceased, merged and archived accounts are not counted; after a merge the person counts once (USR-02).
  - Registered donors: donor accounts on the as-of date.
  - Active donors (statistic): donor accounts with at least one full, allogeneic `donation.verified` record of any verification source, free or paid, collected after the same date one year before the as-of date [01 §1.4 R-DATE-04], ignoring `excluded_from_counts`.
  - Both count in the DPR-01 profile region on the as-of date.
- **BR-5 Requests fulfilled.**
  - Counted: requests that entered `request.fulfilled` [02 §3.1], including those since archived, dated by that entry and placed in the region of their HOS-01 hospital.
  - A request that leaves `fulfilled` within `request.reopen_window_hours` leaves the figure at the next snapshot and returns, with the new date, only if it enters `fulfilled` again.
  - Requests that end in `request.closed` or `request.expired` are not counted, whatever outcome [02 §3.3] late credits give them (OQ-5).
- **BR-6 Lives impacted.**
  - National only. National donations (BR-3) are multiplied by LCY-04's factor (proposed `recognition.lives_impacted_factor`, OQ-4), rounded down to two significant figures and shown as "up to N" with the word "estimate".
  - Hidden while `public_stats.show_lives_impacted` is off, while the factor is unset or while national donations are suppressed.
  - A factor change recomputes every period at the next snapshot; S2 shows the factor and the date it took effect.
  - It never says "saved" and never names a patient or hospital [00 §5.6 WR-10].
- **BR-7 Coverage.**
  - Every figure carries "recorded on Bedonor"; S1 says "Not official national statistics" and shows the launch date and, per region, the connected centres (`centre.active` with a public site) and the first go-live date.
  - A region that never had a connected centre shows "Not yet on Bedonor" for donations; one that went live inside a period shows "since DD.MM.YYYY"; one whose last connected centre was suspended or closed keeps its figures with "No connected centre since DD.MM.YYYY". Donor and request figures show in all three cases.
  - S2 warns that figures are incomplete where Bedonor is only an engagement layer (`OD-13` default) and that facilities without donor recording add nothing (`OD-04` default).
- **BR-8 National targets.**
  - Progress against the 2030 targets of Presidential Resolution PP-19 (20.01.2026) [03 §1] shows only while `public_stats.show_national_targets` is on.
  - `platform_admin` turns it on only after recording the reference of the Ministry of Health's written agreement (OQ-11); recording that the agreement was withdrawn turns it off at once.
  - The panel is national only, labelled "recorded on Bedonor", and shows no regional figure or rate.

**Suppression and snapshots**
- **BR-9 Primary suppression.** A published count c with 0 < c < `disclosure.min_cell_size_count` (K, owned by GMA-03) reads "fewer than K"; zero reads 0; "Not yet on Bedonor" is a structural label, not a suppression. Every figure derived from a suppressed count is suppressed (GMA-03 BR-16).
- **BR-10 Complementary suppression and the check.**
  - Regional figures exist only for "this year", "previous year" and as-of counts; "since launch" and the monthly series are national only, so that no regional value can be worked out from other periods or older snapshots.
  - The snapshot's additive relations are the regions against the national figure (each figure and period) and the donation types against national donations this year. When exactly one term of a relation is suppressed, the smallest other non-zero term reads "hidden" ("hidden so that a small number cannot be worked out"); this repeats until no relation has exactly one suppressed term.
  - Once a term is chosen as the hidden one for a figure, period and year, it stays the chosen one while any suppression in that relation remains, even if another term becomes smaller.
  - Before publication an automated check confirms that every published count is 0 or at least K and that no suppressed value can be recovered by adding or subtracting figures of the snapshot. A snapshot that fails the check is not published.
- **BR-11 Daily snapshot.**
  - Built at `public_stats.refresh_local_time` as of 23:59 the previous day, Asia/Tashkent [00 §5.6 WR-7]; published whole and stamped "as of DD.MM.YYYY". "This year" is the calendar year of the as-of date.
  - If ANA-01's aggregates for the as-of date are incomplete, or the build or the check fails, the last good snapshot stays, platform administrators get a Task and the build is retried every hour until 23:59. Past `public_stats.max_snapshot_age_hours`, S1 adds "Figures are being updated".
  - The monthly series holds complete months only: a month appears once the as-of date is its last day.
- **BR-12 Provisional periods and corrections.**
  - A month or year stays provisional until `public_stats.provisional_days` after it ends, to absorb back-entry, crediting within `request.crediting_window_days` [02 §16.1] and reversals; S1 marks provisional values.
  - A later change of more than `public_stats.correction_note_min_percent` to a final national figure goes on the S13 due list until `platform_admin` adds a dated note per locale to S2.
- **BR-13 Surfaces.**
  - Figures appear only on S1, S2, the `public_counters` widget and, if agreed, PUB-03 region pages (OQ-10). ANA-04 uses the same snapshot (OQ-5).
  - `public_counters` joins CNT-02's widget catalogue and, as CNT-02 BR-21 sets, every layout hidden; `platform_admin` places it in the layout editor (recommended right after `top_donors`). It shows the visitor's PUB-01 region when that region has a connected centre and none of its tiles is suppressed, and national figures otherwise.
  - S1 and S2 are indexed; share previews show the title and fixed text, never a figure.
  - `platform_admin` may mark any figure "Temporarily unavailable" with an audited reason. The CFG-06 figures switch hides S1 and S3 ("Figures are temporarily unavailable"); S2 stays.

**Honour lists**
- **BR-14 A list.**
  - A list has one scope (national, or a region of [03 §3]), one basis (BR-15) and one year. The year is the current or a past year for `faxriy_title` and a past year for `period_top` and `milestone`, never before Bedonor's launch year.
  - At most one list per scope, basis and year may be in `draft`, `scheduled` or `active`; closed, cancelled and archived lists do not block a new one.
  - A `regional_coordinator` compiles only for its own region [00 §4.6 M40]; `platform_admin` compiles national lists and may compile, schedule, cancel or close any list (OQ-6). Scope is checked at every action [00 §4.7 SG-6].
  - `period_top` and `milestone` lists hold at most `honour_list.max_entries_count` entries plus ties at the cut-off, and a `period_top` list never more than GMA-03's `leaderboard.top_length_count`. A `faxriy_title` list holds every eligible entry.
- **BR-15 Bases.**
  - `faxriy_title`: `faxriy_progress.awarded` whose GAM-06 award record gives the list year as award year (from the order or the certificate).
  - `period_top`: the frozen, unfiltered final standings of the matching country or region view of that year's calendar-year `leaderboard_period` in `leaderboard_period.completed` (GMA-03 BR-13).
  - `milestone`: the donor's publicly admitted count (GMA-03 BR-3) under the leaderboard column of [02 §7.5] reached one of the chosen values of GMA-02's award ladder through a donation collected in the year; the entry shows the highest value reached. The certificate counts of Presidential Resolution PP-348 (09.08.2022) are the recommended values (CNF-55).
  - Regional membership: for `period_top`, the period's own membership (GMA-03 BR-6); for `milestone` and past-year `faxriy_title` lists, the DPR-01 region in force on 31 December of the list year, settled as GMA-03 BR-6 sets; for current-year `faxriy_title` lists, the region in force at scheduling.
  - Paid donations never count (`OD-03` default); free replacement donations count (`OD-02` default); bulk claims count only after review ([02 §7.5 C-6]; GMA-03 BR-19).
- **BR-16 Consent gate.** An entry shows only while every condition holds:
  - the donor holds the leaderboard opt-in `consent.optin.public_profile` (PRV-01) at a version whose stated purposes include honour lists (PRA-01, OQ-16) [02 §12.6.2 invariant 1];
  - the account is `account.active` or `account.locked` and the identity is not `identity_level.under_review`;
  - no GMA-03 hide (BR-17) or exclusion (BR-22) is in force;
  - the donor has not answered "No" to RPT-03's publication question for an award of the list year (RPT-03 BR-11; OQ-17) and has not declined this list (BR-19);
  - for `faxriy_title`, the DPR-08 toggle "Show my Faxriy donor title" is on (GAM-06 BR-16) and GMA-04's publication consent is recorded [02 §12.4].

  The gate is checked at scheduling, at publication and at every render. The preview counts exclusions only in the three buckets of step 3, so that compilers never learn of a sanction, an identity review or a death.
- **BR-17 Minimum participants.**
  - `period_top` and `milestone` lists need the scope's calendar-year view of the list year to meet its minimum-participant threshold (GMA-03 BR-8, floor `leaderboard_period.min_participants_count`) at scheduling and at publication [02 §12.6.2 invariant 3].
  - `faxriy_title` lists have no minimum: each entry rests on explicit consent to publish a state award whose order the Ministry itself publishes (Cabinet Resolution 202 (23.07.2014) item 2; [01 §12.2]).
- **BR-18 Entry content.**
  - Shown: the DPR-08 display name or alias in the viewer's script (LOC-02; aliases as typed) and, only where both the DPR-08 toggle and GMA-03's display switch allow, the photo and, on national lists, the region.
  - Honour as text: a `faxriy_title` entry reads "O'zbekiston Respublikasi faxriy donori" with the year and never uses the badge design [01 §12.2]; a `period_top` entry shows rank, public tier chip (GAM-02 BR-10) and count; a `milestone` entry shows the milestone, never the exact count.
  - Never shown: blood group, sex, age, phone, PINFL, centre, donation dates, identity level, sanctions or holds.
  - Order: `period_top` by rank with the GMA-03 BR-5 ties; `milestone` by milestone, highest first, then the date it was reached; `faxriy_title` by award date, then name in the viewer's collation (LOC-01). A hidden `period_top` entry leaves its rank unused and no other entry moves.
- **BR-19 Notice.**
  - Scheduling sends each entrant one notice [personal, T] naming the list, the publication date and how they will appear, with "Don't list me" and "How I appear". A donor on several lists gets one notice per list.
  - The publication time is at least `honour_list.prepublication_notice_days` after scheduling, or `honour_list.faxriy_notice_days` for `faxriy_title` lists, whose entries already rest on explicit consent.
  - "Don't list me" sets `declined` (`declined_for_list`) on that list only, at once and without step-up; it changes neither the opt-in nor other lists. Silence means the donor is listed.
  - `scheduled → draft` keeps every decline. Scheduling again recomputes the entries and sends the notice again to every entrant; a donor notified earlier who drops out because of the compiler's edit gets "You will not appear on this list after all" [personal, T]; one who drops out through the gate gets nothing.
- **BR-20 After publication.**
  - No entry is added after scheduling.
  - Every render re-applies BR-16 and DPR-08. Death and an executed deletion remove the entry permanently [02 §15.2]. A merge moves the duplicate's entry to the surviving account, which must then pass the gate; a second entry of the same person is removed. Any other gate failure hides the entry, which shows again while the list is `active` once the condition holds again (the sanction ends, the deletion is cancelled, the opt-in is given again).
  - A reversal or merge recomputation that removes the basis sets `basis_lost`. A count change caused by `excluded_from_counts` never hides a scheduled or published entry ([02 §7.5 C-4]; BR-2).
  - While the `period_top` source is in `leaderboard_period.finalising`, S5 shows "Results are being re-checked" (`source_reopened`). After re-completion entries show the new rank and count; an entry now below the cut-off gets `basis_lost`; if a donor not on the list would now be within it, the compiler and `platform_admin` get a Task to close the list (`data_error`) and schedule a corrected one.
  - While GMA-03 no longer shows the source view of a `period_top` or `milestone` list (switched off or below threshold), S5 reads "This list is temporarily unavailable" (`source_unavailable`) without a state change.
  - Hides on request and exclusions are GMA-03's (BR-17, BR-22) and already cover honour lists; PUB-09 adds no separate hide action.
  - The donor removes (`declined`) or restores an entry in S6 while the list is `scheduled` or `active`. Restoring needs step-up (ACC-05) and is refused while any other gate condition fails.
- **BR-21 No index, export or broadcast.** S4, S5 and S6 are excluded from search engines, sitemaps, PUB-05 and ANA-04, and previews show the title only [02 §12.6.2 invariant 7]. No role exports entries, and entries never appear in Telegram channel posts, broadcasts, banners, SMS or email (GMA-03 BR-15); announcements link to S4.
- **BR-22 Close, cancel and archive.**
  - The compiler closes an active list with a `honour_list_closed` code; S5 then reads "This list is no longer available" and shows no names.
  - A scheduled list with no entry left to show at the publication time is cancelled by `system`, and the compiler gets a Task.
  - Active and closed lists are archived `honour_list.archive_after_days` after publication; cancelled lists `honour_list.cancelled_retention_days` after cancellation. Archiving deletes entries and notice records and keeps the title, scope, basis, year and count of published entries.
- **BR-23 Switch and daily check.**
  - The CFG-06 lists switch hides S4, S5 and the S6 links ("Honour lists are temporarily unavailable") without changing states; a publication that falls due waits and happens, after the gate, when the switch returns.
  - Every day the system re-tests every shown entry of every active list against BR-16 to BR-18. A failure makes that list "temporarily unavailable" and gives platform administrators a Task; the list shows again once a `platform_admin` confirms the cause is fixed.

**Crowdboard**
- **BR-24 Taking part.**
  - Proposing and voting are own-account rights [00 §4.1 rule 9] of `account.active` accounts (ACC-07 P-18; OQ-6). Pre-members never take part.
  - A SAF-04 cooling-off whose blocked actions include `propose_feature` blocks proposing, not voting. Suspended, banned and pending-deletion accounts can do neither.
  - Roles add no weight.
- **BR-25 Proposal.**
  - Title of 10 to 80 characters, description of 30 to 1 000 characters and one category (section 7.4). No attachments, links or comments.
  - At most `feature_proposal.max_per_week_count` submissions per rolling 7 days, counted in every state, plus SAF-03 throttling. SAF-05 auto-hold applies.
  - The author cannot edit after submitting and may withdraw only in `pending_review`.
  - Authors show as "A Bedonor user" unless they choose their DPR-08 alias; while the author's public profile is hidden (sanction, pending deletion) and after deletion, "A Bedonor user" shows.
  - Nothing can be paid for [00 §2.17].
- **BR-26 Review.**
  - Within `feature_proposal.review_sla_working_days` (working days of the CFG-03 calendar) a `platform_moderator` publishes the proposal (fixing only typos and removing personal data, the author told with the published text), rejects it with a `feature_proposal_decision` code, or rejects a duplicate with a link to the original (`duplicate_of_existing`). A breach marks the item overdue in TRS-01.
  - Misplaced content is rejected with a routing link: blood requests to REQ-01 (`blood_request_route`); complaints to USR-07 (`complaint_route`); scams and abuse to SAF-02 (`abuse_report_route`); medical or legal rules to PUB-02 (`medical_or_legal_rule`), with a note that these rules come from Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) and Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022).
  - Ideas involving money, prizes or payment are rejected `out_of_scope`. There is no appeal against a decision here; the author may submit a revised proposal.
- **BR-27 Votes.**
  - One vote per account per proposal, cast or removed only in `backlog`; SAF-03 rate limits apply.
  - An account holds at most `feature_proposal.max_active_votes_count` active votes, meaning votes on proposals in `backlog` or `in_progress`. Votes return to the allowance at `completed` or `closed` (BR-29 for merges).
  - Vote statuses: "counting" (account `active` or `locked` and at least `feature_proposal.min_account_age_days` old); "waiting" (younger account); "paused" (account suspended, banned or pending deletion); "discounted" (by a `platform_moderator` for a SAF-03 flag, with an audited reason); "returned". Votes are deleted with a deleted or deceased account; a merge keeps one vote per proposal (USR-02).
  - Only counting votes make the public total. A discounted vote still shows to its voter as cast and still uses the allowance.
- **BR-28 Status.**
  - Only `platform_admin` moves a proposal to `in_progress` or `completed`, pauses it back to `backlog`, closes it (`not_planned`, `already_available`, `outside_bedonor_control`) or re-opens a proposal closed with one of those three codes. A re-opened proposal starts a new total from zero; its history keeps the frozen total.
  - Each move needs a note in uz-Latn and ru of up to 500 characters each; uz-Cyrl is derived under LOC-02 and other locales fall back under LOC-03.
  - A `completed` proposal links its release note (CNT-01 or CNT-02) when one exists.
  - A `backlog` proposal without a status note in the last `feature_proposal.status_note_due_days` goes on the due list.
- **BR-29 Merge.**
  - A `platform_moderator` merges a duplicate in `backlog` or `in_progress` into an original in `backlog` or `in_progress`; the duplicate goes `→ closed` with `merged_into_existing` and reads "Merged into …".
  - Its votes move to the original, and a voter of both keeps one vote and gets the other back; votes moved into an `in_progress` original stay attached.
  - The merged proposal's author is told [personal, T]. A duplicate of a `completed` or `closed` proposal is closed `already_available` or rejected, never merged, and a merge is never undone.
- **BR-30 Order, index, removal and switch.**
  - Proposals are ordered by counted total, then newest. Pages are not indexed.
  - A `platform_moderator` removes a published proposal that breaks the community rules (`→ closed` with `personal_data`, `offensive_content` or `spam`): it leaves the board, its votes are returned and the author is told.
  - The CFG-06 crowdboard switch makes the board read-only ("Suggestions and voting are paused") without changing states or votes.

**Configurable parameters.** New names, proposed for a new subsection of [02 §16] under [00 §5.5 RF-2] (OQ-2) and edited through CFG-03 with audit. A change that loosens privacy (a shorter notice, more entries) is a `config_change` approved by a second `platform_admin`, as GMA-03 BR-23 does.

| Parameter | Default | Who can change |
|---|---|---|
| `public_stats.refresh_local_time` | 06:00 | `platform_admin` |
| `public_stats.max_snapshot_age_hours` | 72 | `platform_admin` |
| `public_stats.provisional_days` | 21 (the crediting window plus a week, as `leaderboard_period.finalising_days` reasons) | `platform_admin` |
| `public_stats.correction_note_min_percent` | 1 | `platform_admin` |
| `public_stats.monthly_series_months` | 24 | `platform_admin` |
| `public_stats.show_lives_impacted` | On (no effect while the factor is unset) | `platform_admin` |
| `public_stats.show_national_targets` | Off | `platform_admin`, only with the agreement reference (BR-8) |
| `honour_list.prepublication_notice_days` | 7 (range 3 to 30) | `platform_admin`; shortening by `config_change` |
| `honour_list.faxriy_notice_days` | 1 (range 1 to 7) | As above |
| `honour_list.max_entries_count` | 100 (never above `leaderboard.top_length_count` for `period_top`) | `platform_admin`; raising by `config_change` |
| `honour_list.archive_after_days` | 730 | `platform_admin` with `compliance_officer` |
| `honour_list.cancelled_retention_days` | 30 | `platform_admin` with `compliance_officer` |
| `feature_proposal.review_sla_working_days` | 3 | `platform_admin` |
| `feature_proposal.max_per_week_count` | 3 | `platform_admin` |
| `feature_proposal.max_active_votes_count` | 10 | `platform_admin` |
| `feature_proposal.min_account_age_days` | 7 | `platform_admin` |
| `feature_proposal.status_note_due_days` | 180 | `platform_admin` |
| `feature_proposal.voter_digest_interval_days` | 7 | `platform_admin` |
| `feature_proposal.archive_after_days` | 730 | `platform_admin` with `compliance_officer` |
| `feature_proposal.rejected_retention_days` | 30 | `platform_admin` with `compliance_officer` |

Read, not owned:
- `disclosure.min_cell_size_count` (K) and `leaderboard_period.min_participants_count`, owned by GMA-03 (default 10 each, range 5 to 50; registration in [02 §16.10] pending GMA-03 Q-1), and GMA-03's `leaderboard.top_length_count`;
- LCY-04's proposed `recognition.lives_impacted_factor` (OQ-4);
- `recognition.faxriy.award_day` [01 §12.2];
- `leaderboard_period.finalising_days`, `leaderboard_period.correction_window_days` and the 24-hour hide-on-request rule [02 §16.10];
- `request.reopen_window_hours` and `request.crediting_window_days` [02 §16.1];
- the CFG-03 holiday calendar for working days.

## 7. Data

### 7.1 Public figure catalogue

| Figure | Definition | Scopes | Periods | Suppression |
|---|---|---|---|---|
| Donations | BR-3 | National; region of collection | National: since launch, this year, previous year, monthly series (`public_stats.monthly_series_months`). Region: this year, previous year | BR-9, BR-10 |
| Donations by type | BR-3, split into whole blood, plasma, platelets and other components (SHD-03) | National | This year | BR-9, BR-10 |
| Registered donors | BR-4 | National; profile region | As-of date; national month-end series | BR-9, BR-10 |
| Active donors (statistic) | BR-4 | National; profile region | 12 months to the as-of date | BR-9, BR-10 |
| Requests fulfilled | BR-5 | National; hospital region | As for donations | BR-9, BR-10 |
| Lives impacted (estimate) | BR-6 | National | Since launch; this year | With national donations |
| Connected centres | `centre.active` with a public site; first go-live date (CTR-01, ONB-01) | National; region | As-of date | None (organisation data) |
| National targets (off by default) | BR-8; ANA-01's PP-19 indicators | National | This year | BR-9 |

### 7.2 Snapshot (owned; aggregate, no personal data)

- As-of date, build time, status (published, failed, superseded) and the number of retries.
- Per value: figure key; scope (national, or an ISO 3166-2 region code of [03 §3]); period; value; display form (exact, "fewer than K", "hidden", "Not yet on Bedonor", "since DD.MM.YYYY", "No connected centre since DD.MM.YYYY", "Temporarily unavailable"); provisional mark; for "hidden", the relation that chose it (BR-10).
- The K, lives factor and definition versions used, shown in S2.
- The check result with the relations tested, shown in S13.
- Corrections log: date, figure, old and new value, a note per locale and an internal author field.
- Kept indefinitely; no field identifies a person.

### 7.3 Honour lists and entries (owned)

| Field | Type | Required | Validation / allowed values | Notes (PII; who sees it) |
|---|---|---|---|---|
| Scope | National, or an ISO code of [03 §3] | Yes | Own region for `regional_coordinator` (BR-14) | Public |
| Basis | `faxriy_title`, `period_top`, `milestone` | Yes | BR-15 | Public |
| Year | YYYY | Yes | BR-14: current or past year for `faxriy_title`, past year otherwise, not before the launch year | Public |
| Milestone values | Integers | For `milestone` | One or more values of GMA-02's award ladder | Public |
| Source period | `leaderboard_period` reference | For `period_top` | In `completed` at scheduling | Internal |
| Title | Text per locale, up to 120 characters | Yes (uz-Latn and ru; others fall back under LOC-03) | From the basis template (LOC-03); no reserved word of [01 §12.3] except the Faxriy title on a `faxriy_title` list (OQ-8) | Public |
| Introduction | Text per locale, up to 500 characters | No | No links, phone numbers or names (SAF-05 patterns) | Public |
| Publication time | Date and time, Asia/Tashkent | Yes | BR-19 | Public once active |
| State, flags, reason | `honour_list.*`; `source_reopened`, `source_unavailable`; `honour_list_closed` code | Yes; a code on close and cancel | Section 5.4 | Internal, audited |
| Compiler | Account and role | Yes | BR-14 | Staff personal data; internal |
| Entry: account | Reference | Yes | BR-15 and BR-16 at scheduling | Personal; never public |
| Entry: evidence | Award year with order or certificate reference; or rank and count; or milestone value and the date reached | Yes | BR-15 | Personal; only BR-18 fields public |
| Entry: region and position | ISO code; integer | Yes | BR-15, BR-18 | Public only as BR-18 allows |
| Entry: flags | `declined` with time, channel and the agent when recorded on behalf; `basis_lost` with code and time | When set | BR-19, BR-20 | The donor sees their own; staff internal |
| Entry: notice | Time sent, channel, delivery result | Yes after scheduling | BR-19 | The donor sees their own; staff see delivery counts only |

### 7.4 Proposals and votes (owned)

| Field | Type | Required | Validation / allowed values | Notes (PII; who sees it) |
|---|---|---|---|---|
| Reference | Number | Yes | Issued by the system | Public |
| Title; description | Text; text | Yes | 10 to 80 and 30 to 1 000 characters; SAF-05 | Public once published |
| Category; language | Enumeration (below); locale code | Yes | One category; language detected, the author may correct it | Public |
| Author | Account | Yes | BR-24, BR-25 | Never public; moderators see it in TRS-01 |
| Show alias | Boolean, default off | Yes | Needs a DPR-08 alias | Only the result is public |
| Via support | Boolean and agent | No | Set by `support_agent` only | Tag public; agent internal |
| Edited at review | Boolean | Yes | BR-26 | The author is told |
| State; decision code | `feature_proposal.*`; CFG-07 `feature_proposal_decision` code | Yes; a code on rejection and closure | Section 5.4 | The code's public text is public |
| Notes | Text per locale, role and time | On every status move | Up to 500 characters; uz-Latn and ru required | Text public; role internal |
| Merged into; release link | Reference; CNT-01 or CNT-02 item | As applicable | BR-28, BR-29 | Public |
| Counted total; frozen totals | Integers | Yes | BR-27, BR-28 | Public |
| Vote | Account, proposal, cast time, status (BR-27), discount reason | Yes | One per account and proposal | Personal; the voter sees their own; moderators see flagged votes |

Categories, with labels from LOC-03: finding a place and time; booking, intents and reminders; blood requests and replacement donation; recognition; Telegram bot and mini app; languages and accessibility; blood centre tools; other.

### 7.5 Displayed and seeded data

**Displayed, owned elsewhere:** ledger states and flags (SHD-05); request states (SHD-04); hospital regions (HOS-01); profile regions and their history (DPR-01); aliases, toggles and display settings (DPR-08); the opt-in and its version (PRV-01, PRA-01); standings, display switches, K and thresholds (GMA-03, GAM-05); the public tier chip (GAM-02); Faxriy award records and publication consent (GAM-06, GMA-04); the publication answer of ceremony invitations (RPT-03); the award ladder (GMA-02); the lives factor (LCY-04); centres and go-live dates (CTR-01, ONB-01); regions (SHD-01); aggregates (ANA-01).

**Seeded at launch:** the CFG-07 codes of OQ-7; categories, methodology texts and list title templates in every live locale, reviewed in CFG-04; the CFG-06 switches for figures, lists and the crowdboard (proposed keys); the CNT-02 catalogue entry `public_counters`. PUB-09 assumes, without owning them, that the LCY-04 factor and GMA-03's thresholds are configured.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Build or check fails, or ANA-01's aggregates are late | The last good snapshot stays; hourly retries until 23:59; Task to platform administrators; "Figures are being updated" past the maximum age (BR-11) |
| E2 | Back-entry or a late credit after a month ended | Absorbed while provisional; afterwards a change above the threshold reaches the due list (BR-12) |
| E3 | Bulk reversal of a centre's duplicate records | Figures drop at the next snapshot, with a correction note above the threshold; no record detail anywhere |
| E4 | A confirmed result excludes a donor [02 §7.5 C-4] | No figure moves (BR-2); scheduled and published entries stay (BR-20) |
| E5 | Account deletion executed | Donations still counted; registered and active donors drop; entries removed; votes deleted; proposals show "A Bedonor user" |
| E6 | Region without a connected centre, launched mid-year, or whose last centre closed | "Not yet on Bedonor", "since DD.MM.YYYY" or "No connected centre since DD.MM.YYYY" (BR-7) |
| E7 | One region below K in a totalled column, again the next day | Primary and complementary suppression with a stable choice; no regional since-launch figure exists to work it out (BR-10) |
| E8 | "Toshkent"; a device in another time zone | Toshkent shahri and Toshkent viloyati named in full [03 §3]; Tashkent dates; times with "(Tashkent time)" |
| E9 | RBTC disputes the factor, or the Ministry asks to remove a figure | Lives tile off, or the figure "Temporarily unavailable", at once and audited (BR-6, BR-13) |
| E10 | Private plasma centre; Bedonor only an engagement layer at some centres | Nothing counted from facilities that record nothing (`OD-04`); S2 caveat (`OD-13`) |
| E11 | A district moves to another region (SHD-01) | Past records keep the region valid at capture; later records use the new region [03 §7] |
| E12 | The lives factor changes | Every period recomputed at the next snapshot; S2 shows the factor and the date (BR-6) |
| E13 | Opt-in withdrawn between scheduling and publication | Hidden at publication and not messaged; shown if the opt-in is given again while the list is `active` (BR-20) |
| E14 | The donor's opt-in version does not name honour lists | Not listed; counted as "no public-list consent"; listed once the donor accepts a version that does (BR-16) |
| E15 | The donor answered "No" to the RPT-03 publication question | Left off every list of that year (BR-16) |
| E16 | Suspended after publication; the sanction ends | Hidden, then shown again while `active` (BR-20) |
| E17 | Entrant dies (USR-09) or the deletion is executed | Removed permanently; nobody told [02 §15.2] |
| E18 | Entrant's account merged into another | The entry moves to the surviving account, which must pass the gate; a duplicate entry is removed (BR-20) |
| E19 | A reversal drops a `milestone` entrant below the milestone; the `period_top` source re-opens | `basis_lost`; "Results are being re-checked", then new ranks; a Task when a newcomer would enter (BR-20) |
| E20 | GMA-03 switches the source view off, or it falls below its threshold | "This list is temporarily unavailable" without a state change; back when the view shows (BR-20) |
| E21 | Two compilers act at once, or the compiler's role ends | The first commit wins [02 §1.6 R-4]; a scheduled list still publishes and the region's new `regional_coordinator` or a `platform_admin` manages it |
| E22 | Notice undeliverable (no linked chat, SMS failed, number marked foreign) | Still listed while the gate holds; the notice stays in the inbox (NTF-04); S11 counts the failure without a name |
| E23 | Faxriy award without GMA-04 consent, or with the title toggle off | Left out (BR-16, OQ-14) |
| E24 | The Faxriy order is recorded four days before the award day | The `faxriy_title` list uses `honour_list.faxriy_notice_days` (BR-19) |
| E25 | A donor is on the national and the regional list | One notice per list; a decline affects only its list (BR-19) |
| E26 | The compiler edits a scheduled list | Back to `draft`; declines kept; new notices; donors dropped by the edit are told (BR-19) |
| E27 | Every entry of an active list becomes hidden | "No entries to show at the moment"; the state stays `active` |
| E28 | The daily check finds an entry shown without consent | The list becomes "temporarily unavailable"; Task to platform administrators (BR-23) |
| E29 | Cyrillic name, Latin viewer | LOC-02 transliteration; aliases as typed |
| E30 | Phone number, card number or link in a proposal | Auto-held and never public; published once removed, or rejected `personal_data` |
| E31 | "Qon kerak" posted as a proposal | S9 banner; request-like items first in TRS-01; rejected `blood_request_route` with the REQ-01 link |
| E32 | A burst of new-account votes | Votes wait for the account age; SAF-03 flags them; discountable (BR-27) |
| E33 | Allowance used up; two last votes at once; a vote on a proposal just merged or closed | "You have used all your votes" with how to free one; the first commit wins; "This is no longer possible" [02 §1.6 R-4] |
| E34 | Money proposal; staff proposal exposing centre data | Rejected `out_of_scope`; the data removed at review, or rejected `personal_data` |
| E35 | Pre-member, suspended, banned or pending-deletion account | Read only (BR-24) |
| E36 | The author is suspended or banned after publication | The proposal stays with "A Bedonor user"; content breaking the rules is removed (BR-30) |
| E37 | Duplicate of a completed proposal; a request to re-open a merged one | Closed `already_available` or rejected; the re-open is refused (BR-28, BR-29) |
| E38 | Traffic spike on the award day | Every visitor sees the same snapshot figures and entries; only the sign-in state differs |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection:** nothing is needed offline. The chat notice keeps the list name and date, and RPT-03 prints ceremony lists.
- **OL-2 No smartphone:** the notice falls back to SMS with a link; support handles removals and suggestions by phone (A9).
- **OL-3 Shared phone:** notices are `personal` and carry no health fact; restoring an entry needs step-up (ACC-05); public pages reveal nothing about the viewer.
- **OL-4 Low literacy:** icons come with one-line labels and every chart has a table; colour is never used alone; each notice asks for one action; plain language comes from PUB-06.
- **OL-5 Language and script:** all live locales; proposals are tagged with their language; SMS uses GSM-7 Latin.
- **OL-6 Data cost:** text loads before charts. In reduced-data mode (PUB-06) S1 shows tables only and S5 loads photos on request.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| List notice | `honour_list: draft → scheduled` | Each entrant | `personal` | T | Bot with "Don't list me" and "How I appear" (BOT-02); SMS fallback in GSM-7 Latin with a link; inbox | At scheduling; one per list and scheduling round | List, date, appearance |
| You are on the list | `scheduled → active` | Donors with a shown entry | `personal` | B (recall or promotional) | Bot, inbox | At publication; NTF-02 recognition purpose; SHD-08 caps and quiet hours | Link to S5 |
| List cancelled, or "You will not appear on this list after all" | `→ cancelled` after notices; a drop-out caused by an edit (BR-19) | Notified entrants who did not decline | `personal` | T | Bot, inbox | At once | Neutral; no reason |
| Proposal published, rejected, merged or removed | `pending_review → backlog`; `→ rejected`; merge; removal | Author | `personal` | T | Bot, inbox; no SMS | At once | CFG-07 code text |
| Proposal status changed | `→ in_progress`, `→ completed`, closed as not planned, paused, re-opened | Author | `personal` | T | Bot, inbox | At once | With the note |
| Voter digest | Status changes of proposals the voter voted for | Voters | `personal` | B (recall or promotional) | Bot, inbox | At most one per `feature_proposal.voter_digest_interval_days`; NTF-02 news purpose | One line per change |
| Staff Tasks | Snapshot failed; correction or status note due; daily list check failed; standings changed; list cancelled for no entries | `platform_admin`; the compiler | `personal` | T | Admin Portal Tasks; Telegram through NTF-01 when linked | At once | No donor names in Telegram |

Figures are pages, not messages. Bot messages carry the official-handle footer [00 §5.1 MS-7]. Cascades, consent and preferences override every message [00 §5.1 MS-6, MS-8]: nothing goes to deleted, deceased or merged accounts, and suspended and banned accounts receive none of these messages. NTF-03 assigns the template keys.

**Calls:**
- Data: ANA-01, SHD-01, SHD-04, SHD-05, HOS-01, CTR-01, DPR-01.
- Recognition and consent: DPR-08, PRV-01, PRA-01, GMA-02, GMA-03, GAM-02, GAM-05, GAM-06, GMA-04, RPT-03, LCY-04.
- Configuration: CFG-03, CFG-06, CFG-07.
- Safety: SAF-03, SAF-04, SAF-05, TRS-01, USR-02, USR-09.
- Messaging: NTF-01 to NTF-04, BOT-02, BOT-04.
- Content and localisation: CNT-01, CNT-02, LOC-01 to LOC-03, PUB-06.
- Privacy and step-up: PRV-03, PRV-04, ACC-05.

**Called by:** CNT-02 (widget), PUB-01, PUB-03 (OQ-10); CTR-04 (regional entry point); ANA-04 (snapshot); CNT-03 (award-day links); USR-06 (canned replies, phone requests); PRA-02 (exports).

## 10. Permissions and privacy

| Capability | Roles | Basis |
|---|---|---|
| Read S1 to S3, S7 and S8 | Every role, `guest` included | [00 §4.6 M01], extension accepted in principle (ACC-07 P-18) |
| Read S4 and S5 | Every role, `guest` included, as each entry's settings allow | [00 §4.6 M09] |
| Answer notices; remove or restore own entries; suggest; vote | Account holders (BR-19, BR-24) | Own-account rights [00 §4.1 rule 9] (ACC-07 P-18) |
| Compile, schedule, cancel and close regional lists | `regional_coordinator` (own region); `platform_admin` (any region) | [00 §4.6 M40]; `platform_admin` full proposed (OQ-6) |
| Compile, schedule, cancel and close national lists | `platform_admin`; read: `super_admin`, `platform_moderator`, `support_agent`, `compliance_officer` | New Admin Portal row "Honour lists" proposed (OQ-6) |
| Hides on request, exclusions and anti-gaming outcomes on entries | `platform_moderator` full; read: `platform_admin`, `support_agent` | [00 §4.6 M53] (GMA-03) |
| Review, merge and remove proposals; discount votes | `platform_moderator` | M62 "Feature proposals" (ACC-07 P-18); held content [00 §4.6 M44] |
| Proposal status and notes | `platform_admin`; read: `support_agent`, `platform_analyst`, `compliance_officer`, `super_admin` | M62 (ACC-07 P-18) |
| Statistics settings and corrections log | `platform_admin` full; read: `platform_analyst`, `compliance_officer`, `super_admin` | New Admin Portal row proposed (OQ-6); aggregates under [00 §4.6 M59] |

Staff act under their own accounts with a second factor and an accepted undertaking [00 §4.1 rule 8; 00 §4.7 SG-4, SG-5], and scope is checked at every action [00 §4.7 SG-6]. Support acting for a caller is recorded as such with a reason [00 §4.7 SG-9]. The composer shows entrants only as the public would see them, and its exclusion buckets disclose no sanction, review or death (BR-16).

**Data and legal basis** [00 §5.4 LC-8] under the Personal Data Law ZRU-547 (2019), with operators as `OD-14` assigns them:

| Data | Class | Legal basis | Operator and processors | Retention |
|---|---|---|---|---|
| Snapshots and figures | Aggregates; no personal data once suppressed | Computing them processes centre-operated records under the PRA-03 agreements and platform account data, on the anonymised-statistics ground (ZRU-547 Art. 18, research reading, unverified, OQ-9) | Platform | Indefinite |
| List entries: name or alias, photo, region, honour, rank or milestone | Personal, ordinary: recognition, not health status (as GAM-06 and GMA-03 read it); never a blood group | Consent only: the opt-in (PRV-01) at a version naming honour lists, plus GMA-04's publication consent for Faxriy entries (ZRU-547 Art. 21, research reading, unverified, OQ-9). Publication is dissemination, so no other ground applies; a recorded "No" (RPT-03) always wins | Platform (recognition, `OD-14` default); Telegram and SMS gateways process notices | Until hidden or removed; entries and notice records deleted at archiving |
| Declines and hides recorded by phone | Personal, ordinary | Carrying out the person's own request (ZRU-547 Art. 18, research reading, unverified) | Platform | With the entry |
| Proposals, authorship, votes | Personal, ordinary | Ordinary-data consent at registration (PRV-01; ZRU-547 Art. 21, research reading) under the community rules (PRA-01 `rules.community`) | Platform | Author and voter links deleted at archiving or account deletion; rejected and withdrawn texts deleted; totals kept |

**No health data.** No blood group, deferral, result or reaction is shown or counted per person; figures ignore results and exclusions (BR-2), and an exclusion never hides a list entry (BR-20). Health Law 265-I Art. 45 is therefore not engaged, and nothing falls under ZRU-547 Art. 25.

**Data-subject requests.** PRA-02 exports include a person's entries, notices, declines, proposals and votes; deletion follows ACC-06 and [02 §10.1].

**Audit** [02 §1.6 R-2; PRV-03]. Audited: list and proposal transitions with their reasons; composer previews; declines recorded on behalf; restores; merges, removals and vote discounts; status notes; settings changes, per-figure hiding and the agreement reference; each snapshot's check; each daily list check. Public reads are not audited.

## 11. Localization and regional notes

**Locales and formats**
- Every live locale at V2: uz-Latn (default), uz-Cyrl, ru, and English and Karakalpak from LOC-04. Texts go through LOC-03, with native and legal review in CFG-04.
- Numbers use a space between thousands and a decimal comma (1 234 567; 12,5) [03 §9] [03 U11]. "Fewer than K" and "up to N" are whole templates per locale; Russian takes plural forms and Uzbek nouns stay singular after numerals.
- Dates are DD.MM.YYYY in Asia/Tashkent; times on the 24-hour clock, shown with "(Tashkent time)" when the device is elsewhere [03 §9].
- Regions follow the [03 §3] order and names; the Cyrillic spellings are unverified [03 U4].
- Phone numbers appear nowhere in PUB-09's public content; SMS notices go only to verified +998 numbers in GSM-7 Latin, never to a number marked foreign or dormant [03 §5] (ACC-05).

**Names and terms**
- Names on lists appear in the viewer's script from DPR-01's dual-script fields (LOC-02); aliases appear as typed. Real names use Familiya Ism, without the patronymic [03 §8].
- "faxriy ro'yxat", the working Uzbek term for honour list [00 §2.9], uses the word reserved for the Faxriy title [01 §12.3; 02 §12]. List titles therefore name their basis, and CFG-04 settles the section name (OQ-8).
- Similar-proposal search matches across scripts, apostrophe variants and the 2026 alphabet [03 §8] [03 U9].

**Cultural fit**
- The alias default suits donors who prefer not to be named, many of them women [03 §13] [03 U15].
- Faxriy presentations take place on the award day [03 §10], which makes it the default publication date.
- The voice is official and non-emotive [03 §13].

## 12. Analytics and success metrics

**Events.** No event carries an account, device or location identifier.

| Event | Properties |
|---|---|
| `public_stats_viewed` | page, scope, locale, source |
| `public_stats_snapshot` | as-of date, lag, result, retries, suppressed and hidden cells |
| `honour_list_transition` | from, to, scope type, basis, reason code |
| `honour_list_notice` | channel, delivered or failed, answer |
| `honour_list_entry_hidden` | reason group (gate, declined, basis lost) |
| `honour_list_check` | result, lists made unavailable |
| `honour_list_viewed` | scope type, basis, locale |
| `feature_proposal_submitted` | category, locale |
| `feature_proposal_transition` | from, to, reason code |
| `feature_vote` | aggregated per proposal and day |
| `crowdboard_viewed` | tab, locale |

**KPIs**
- Goals G1 to G4 and the decline guardrail.
- No snapshot that failed its check is ever published, and the daily list check finds no entry without consent.
- At least 95% of list notices are delivered within one hour.
- The median proposal review time stays within the SLA.
- Monthly unique voters, the share of shipped improvements that started on the crowdboard and S1 visits around the award day are tracked.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-7 | The snapshot of 12.03.2028 | A guest opens S1 | Only section 7.1 figures, each "recorded on Bedonor", "as of 11.03.2028" and "Not official national statistics"; no district, centre, sex, age, blood-group or per-population figure anywhere |
| AC-2 | BR-2, BR-3, E4 | At a Samarqand viloyati site on 05.02.2028: three completed donations (one paid), one under-collected, one autologous; a certificate-verified 2019 donation; a completed donation later flagged `excluded_from_counts` | The next snapshots are built | February donations for Samarqand viloyati rise by exactly four, and setting the flag changes nothing |
| AC-3 | BR-3, BR-4, E3, E5 | A counted donation reversed as `wrong_person`; a donor with four counted donations, the last 3 months ago, whose deletion is executed | The next snapshot is built | Donations fall by one; registered and active donors fall by one; the deleted donor's four donations still count; their entries and votes are gone |
| AC-4 | BR-4 | A: donations 13 and 2 months ago; B: only a certificate-verified donation 6 months ago; C: suspended, donated 3 months ago; D: a pre-member | The snapshot is built | A, B and C are registered donors and active donors (statistic); D is in neither |
| AC-5 | BR-5 | Requests at Buxoro viloyati hospitals: A fulfilled; B closed `covered_from_stock`; C fulfilled, then a credit reversed within `request.reopen_window_hours`; D closed `no_longer_needed` and later credited up to its target | Snapshots follow | A counts for Buxoro viloyati; B and D never count; C counts, leaves at the next snapshot and returns only when fulfilled again |
| AC-6 | BR-6, E9, E12 | 12 345 national donations; factor 3 | S1 renders; the factor becomes 2; the factor is unset; the switch is turned off | "up to 37 000" with "estimate" and no "saved"; then "up to 24 000" with the new factor and date in S2; then hidden in both later cases |
| AC-7 | BR-7, E6, E10 | Sirdaryo viloyati: never a centre, 40 registered donors; Xorazm viloyati: live from 15.05.2028; Jizzax viloyati: its only centre closed on 01.09.2028 | S1 renders for 2028 | Sirdaryo: "Not yet on Bedonor" for donations and 40 donors; Xorazm: "since 15.05.2028"; Jizzax: figures with "No connected centre since 01.09.2028"; S2 carries both completeness caveats |
| AC-8 | BR-8 | Targets switch off | `platform_admin` turns it on without, then with, an agreement reference, and later records the agreement's withdrawal | Refused; then a labelled national panel with no regional figure; then off at once |
| AC-9 | BR-9, BR-10, E7 | K = 10; requests fulfilled this year: Jizzax 4, Navoiy 0, Namangan 12, every other region 20 or more; the national total published | Snapshots are built on two consecutive days; on the second Andijon falls to 11 after a correction and Jizzax is still 4 | Jizzax "fewer than 10", Navoiy 0, Namangan "hidden" with the note on both days; no regional since-launch figure exists; the check passes |
| AC-10 | BR-10, BR-11, E1 | A defect makes a suppressed value recoverable; on another day ANA-01's aggregates are late | The 06:00 builds run | Not published; the previous snapshot keeps its date; platform administrators get a Task; hourly retries; "Figures are being updated" after 72 hours |
| AC-11 | BR-11 | The build of 01.01.2029 | S1 is read | "This year" is 2028 as of 31.12.2028; the series ends with December 2028; no daily figure |
| AC-12 | BR-12, E2 | `public_stats.provisional_days` = 21; on 30.03.2028 a back-entry adds 2% to February nationally | Snapshots are built | February is marked provisional until 21.03.2028; the change sits on the due list until a dated S2 note is added |
| AC-13 | BR-13 | `public_counters` newly added to the catalogue; visitors in Samarqand viloyati (live) and Sirdaryo viloyati (no centre); one figure marked unavailable | Home and S1 render; S1 is shared | The widget shows only after `platform_admin` places it, then regional and national tiles respectively; the share preview has no figure; "Temporarily unavailable" with an audited reason; ANA-04 shows the same values |
| AC-14 | BR-14, E21 | The Navoiy viloyati `regional_coordinator`; an active 2027 Navoiy `milestone` list | They create a Buxoro list; a 2028 `milestone` list during 2028; a second 2027 Navoiy `milestone` list; they close the active one with `data_error` and create a corrected one; two compilers schedule one draft at once | Refused for scope; refused for the year; refused as a duplicate; accepted; the first commit wins and the other sees "This is no longer possible" |
| AC-15 | BR-15 | X reached 20 publicly admitted donations on 03.11.2028; Y reached 20 only with a paid one; W reached 20 through a bulk claim still under review; Z has a GAM-06 award record with award year 2028 and every consent | The 2028 `milestone` list is compiled in 2029 and the 2028 `faxriy_title` list on 01.06.2028 | X is on the `milestone` list ("20 donations"); Y and W are not; Z is on the `faxriy_title` list |
| AC-16 | BR-16, E14, E15, E23 | Faxriy awardees W (title toggle on, no GMA-04 consent) and V (both); milestone donors U (no opt-in), T (opt-in at a version without honour lists), S (answered "No" to the RPT-03 question in 2028), R (identity under review) | The two previews open | Only V shows; W, U, T and S count as "no public-list consent" and R as "not available for other reasons" |
| AC-17 | BR-17 | A region whose 2028 calendar-year view has 8 participants against a floor of 10 | Its 2028 `milestone` and `faxriy_title` lists are scheduled | `milestone` refused with "too few participants"; a two-entry `faxriy_title` list accepted |
| AC-18 | BR-18, E29 | V's alias "Lola_77", photo and real name hidden; a `period_top` list ranked 1, 2, 2, 4 whose first entry is later hidden | S5 renders in uz-Cyrl | Alias as typed; no photo; the Faxriy title as text without the badge design and without a count; no blood group, age, centre or dates; the other entries keep ranks 2, 2, 4 |
| AC-19 | BR-19, E24, E25 | Notice periods of 7 and 1 days; on 01.06 a donor on the national and the regional `milestone` lists | The lists are set for 05.06, then for 14.06; on 12.06 a `faxriy_title` list is scheduled for 14.06; the donor taps "Don't list me" on the regional list | 05.06 refused; 14.06 accepted with two notices to that donor on 01.06; the Faxriy list accepted; the donor hidden on the regional list only, at once, restorable in S6 with step-up |
| AC-20 | BR-19, E26 | A scheduled list where D declined and E is an entrant | The compiler returns it to `draft`, changes the milestone values so that E no longer qualifies and schedules it again | D stays declined; every remaining entrant gets a new notice; E gets "You will not appear on this list after all" |
| AC-21 | BR-20, E13, E16 to E18 | F withdraws the opt-in before publication; a live list holds A (opt-in withdrawn, later given again), B (suspended, then the sanction ends), C (deceased) and D (merged into D2, which passes the gate) | Each event | F hidden at publication; A hidden, then back; B hidden, then back; C removed permanently; D's entry now belongs to D2; nobody messaged |
| AC-22 | BR-20, E4, E19 | A `milestone` entrant whose donation is reversed below the milestone; another whose donation gets `excluded_from_counts`; a re-opened `period_top` source after which donor N would rank inside the cut-off | Pages render | The first gets `basis_lost`; the second is unchanged; "Results are being re-checked" until the source is `completed` again, then new ranks; the compiler and `platform_admin` get the "standings changed" Task |
| AC-23 | BR-20, E20 | A 2027 `period_top` list for Namangan viloyati | GMA-03 switches region lists off, then on | "This list is temporarily unavailable" with the state unchanged; the entries return with the switch |
| AC-24 | BR-20, A9 | An entry hidden by a GMA-03 exclusion; a hide request logged by support at 10:00; a caller who asks support to leave one list only | The donor tries to restore; time passes; the agent records the decline | Restore refused with "Not shown at the moment"; every list cleared by 10:00 the next day; the single-list decline recorded on behalf and audited |
| AC-25 | BR-21, BR-22 | An active, a closed, a cancelled and an archived list | Crawlers, PUB-05, ANA-04 and visitors reach them; staff look for an export | Active: not indexed, searchable or exported, title-only preview, no export control; closed: "This list is no longer available"; the cancelled one archived after `honour_list.cancelled_retention_days`; archived: title, year and count only |
| AC-26 | BR-22 | A scheduled list whose entrants all declined | The publication time arrives | `system` cancels it; nobody is messaged; the compiler gets a Task |
| AC-27 | BR-23, BR-30, E28 | Lists and crowdboard switches turned off, then on; a daily check that finds an entry shown without consent | Pages are used | Lists hidden with the notice and a due publication waits; the crowdboard is read-only; states and votes unchanged afterwards; the failing list stays "temporarily unavailable" with a Task until a `platform_admin` confirms the fix |
| AC-28 | BR-24, E35 | A pre-member; a suspended account; an account whose cooling-off blocks `propose_feature` | Each tries to propose and vote | No controls for the first two; the third votes but cannot propose |
| AC-29 | BR-25, BR-26, E30, E31 | "qon kerak, 3-shifoxona, +998 90 ..." typed by an account with two earlier submissions this week | It is submitted, then a fourth proposal; the author tries to edit a published proposal | REQ-01 banner; the text held, never public, rejected `blood_request_route` with the REQ-01 link; the fourth refused with the date it becomes possible; no edit control |
| AC-30 | BR-26 | A proposal in `pending_review` | Three working days pass | Shown overdue in TRS-01 and counted as an SLA breach |
| AC-31 | BR-27, E32, E33 | An account 2 days old; an account with 9 active votes | Both vote, the second on two proposals at the same moment | The first vote is recorded "waiting" and counts from day 7; of the two simultaneous votes the first committed is recorded and the other sees the allowance message |
| AC-32 | BR-27, BR-28 | A proposal with 30 counting votes | One vote is discounted; the proposal moves to `in_progress` without a note, then with uz-Latn and ru notes, then to `completed` | The public total reads 29 while that voter still sees the vote; the move without notes refused; uz-Cyrl derived; at `completed` the total freezes at 29, votes are returned, the author is told and the digest lists it |
| AC-33 | BR-29, E33, E37 | P1 with 40 votes; P2 with 15, 5 of them shared; P3 a duplicate of completed P4 | P2 is merged into P1; a voter then opens P2 and votes; a `platform_moderator` tries to merge P3 into P4; `platform_admin` tries to re-open P2 | P1 shows 50; 5 voters get a vote back; P2 reads "Merged into P1" and its author is told; the late vote gets "This is no longer possible" with a link; the P3 merge and the re-open are refused |
| AC-34 | BR-28, BR-30 | P with 30 votes; newer Q and older R with 12 each; P open for votes for 181 days without a note; S closed `not_planned` with 25 votes | S7 renders by default; a crawler requests a page; the due list opens; S is re-opened | Order P, Q, R; the page is not indexed; P is on the due list; S starts from 0 with "25 votes when closed" in its history |
| AC-35 | BR-30, E34, E36 | A published proposal naming a staff member's phone; a money proposal; a staff proposal quoting a centre's internal phone list; a published proposal whose author is then suspended | They are reported or reviewed | The first removed (`personal_data`), votes returned, author told; the second rejected `out_of_scope`; the third published only after the list is removed, or rejected `personal_data`; the fourth stays with "A Bedonor user" |
| AC-36 | E22 | An entrant without a linked chat whose SMS failed | The publication time arrives | Listed; the notice is in the inbox; S11 shows one failed delivery without a name |
| AC-37 | BR-2 | ANA-01 shows 1 834 donations for Navoiy viloyati in 2028 as of 11.03.2028 | S1 renders the snapshot of 12.03.2028 | S1 shows 1 834 for the same scope, period and as-of date |
| AC-38 | E8 | A device set to another time zone; rows for Toshkent shahri and Toshkent viloyati | S1 and a scheduled list render | Both rows named in full; dates are Tashkent dates; the publication time reads "10:00 (Tashkent time)" |
| AC-39 | E11 | A district moved from region A to region B on 01.07.2028 | Later snapshots are built | Donations collected before 01.07.2028 stay in A; later ones count in B |
| AC-40 | E27 | An active list whose every entry becomes hidden | S5 renders | "No entries to show at the moment"; the state stays `active` |
| AC-41 | E38 | Heavy traffic on the award day | Many visitors open S1 and S5 | All see the same snapshot figures and entries, differing only by sign-in state |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations on lists (BR-15) | They are free donations and count; flagged for review | Ministry / RBTC | Counting rules [02 §7.5 C-7] |
| `OD-03` | Paid donations off lists, in the donations figure (BR-3, BR-15) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Lists follow the leaderboard column; the figure follows ANA-01 (OQ-5) |
| `OD-04` | Facilities recording nothing add nothing (BR-7) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry read at each build |
| `OD-13` | Completeness caveat (BR-7) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Methodology text in S2 |
| `OD-14` | Operators (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-53, CNF-54, CNF-55 | Counting behind lists; milestone values | As [01 §12.1] to [01 §12.3] | Ministry of Health | Recomputed under [02 §7.5 C-7]; values chosen from GMA-02 |
| [02 §17] OI-14 | Leaderboard timers read by BR-20 | [02 §16.10] | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Parameters |

Product questions:

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| OQ-1 | [00 §4.6 M40] gives regional honour lists to CTR-04 at V1, but this PRD is V2. Ship the list part earlier? | Yes: BR-14 to BR-23, S4 to S6 and S11 ship with CTR-04 at V1; figures and crowdboard stay at V2 | Lead product manager |
| OQ-2 | Add the machines `honour_list` and `feature_proposal` and the `public_stats.*`, `honour_list.*` and `feature_proposal.*` parameters to 02-lifecycles? | Yes, as written | Owner of 02-lifecycles |
| OQ-3 | Names and defaults of the minimum cell size and minimum participants | Settled by GMA-03 (section 6: `disclosure.min_cell_size_count` and `leaderboard_period.min_participants_count`, 10 each, range 5 to 50); only the registration in [02 §16.10] remains (GMA-03 Q-1) | Owner of 02-lifecycles |
| OQ-4 | Lives-impacted factor | `recognition.lives_impacted_factor` = 3 per counted donation (the research's "up to three"), status P, owned by LCY-04, which may set one factor per donation type | RBTC (medical fact); LCY-04 author |
| OQ-5 | Confirm BR-3 to BR-5 (paid in, outside donations out, state-based request count), daily aggregates per region by 06:00, and ANA-04 using the same snapshot | As written | ANA-01 and ANA-04 authors |
| OQ-6 | Matrix changes | ACC-07 P-18 accepted M01 for PUB-09, own-account proposing and voting, and M62 "Feature proposals" in principle. Still proposed: a new Admin Portal row "Honour lists" (`platform_admin` full; `regional_coordinator` full for its region; read for `super_admin`, `platform_moderator`, `support_agent`, `compliance_officer`), replacing `platform_admin`'s read in M40; and a row "Public statistics settings" (`platform_admin` full; read for `platform_analyst`, `compliance_officer`, `super_admin`) | ACC-07 author with the owner of 00 |
| OQ-7 | CFG-07 additions | Family `feature_proposal_decision` (`duplicate_of_existing`, `merged_into_existing`, `blood_request_route`, `complaint_route`, `abuse_report_route`, `medical_or_legal_rule`, `out_of_scope`, `not_planned`, `already_available`, `outside_bedonor_control`, `personal_data`, `offensive_content`, `spam`); family `honour_list_closed` (`published_in_error`, `data_error`, `legal_request`, `consent_issue`); in `recognition_change`, the donor code `declined_for_list` and the system code `basis_no_longer_holds`, next to GMA-03's `hidden_on_request` (GMA-03 Q-5); keys reserved now for V2 | CFG-07 owner |
| OQ-8 | "faxriy ro'yxat" collides with the reserved word "faxriy"; may a `faxriy_title` list title quote the legal title of its own holders? | Replace the section term through CFG-04's legal-term glossary; titles name their basis; only `faxriy_title` lists quote "O'zbekiston Respublikasi faxriy donori", read as naming the legal status, not a product name ([02 §12]) | Lead product manager with CFG-04 reviewers and the owner of 02-lifecycles |
| OQ-9 | ZRU-547 grounds for statistics, phone requests and list content; whether list content is ordinary data | Anonymised-statistics ground and request execution under Art. 18, consent under Art. 21 (research readings, unverified); ordinary data published on consent, never with a blood group | Legal |
| OQ-10 | Do PUB-03 region pages show the region block from V2? | Yes, below "Especially needed", from the same snapshot | PUB-03 author |
| OQ-11 | May PP-19 target progress be public, and may Bedonor figures be cited as national figures? | Off; always labelled "recorded on Bedonor" | Ministry of Health with RBTC |
| OQ-12 | Monthly statistics posts in regional Telegram channels (NTF-06) | Not at V2; revisit after six months of snapshots | Product with the NTF-06 author |
| OQ-13 | Comments on proposals | Not at V2; official notes only | Product |
| OQ-14 | GMA-04 consent for Faxriy awards recorded from a certificate | GMA-04 asks once, when the DPR-08 title toggle is turned on | GMA-04 author |
| OQ-15 | BOT-02 quick actions "Don't list me" and "How I appear" | Yes | BOT-02 author |
| OQ-16 | `consent.optin.public_profile` names only leaderboards and the public profile (PRA-01); honour lists need it as a stated purpose | PRA-01 adds PUB-09 as an owner and honour lists as a purpose in a new version that donors re-accept; until then nobody is listed on the opt-in alone | `compliance_officer` with the PRA-01 author |
| OQ-17 | RPT-03 BR-11 asks ceremony invitees "May we include your name in published lists of honoured donors?" (default No) | A recorded "No" keeps the donor off every list of that year; an unanswered question does not block lists built from the ledger | RPT-03 author with `compliance_officer` |
| OQ-18 | TRS-01 needs an item type for proposals with its own SLA | Item type "Feature proposal" timed by `feature_proposal.review_sla_working_days`, request-like items first | TRS-01 author |
| OQ-19 | Suppression is per snapshot with stable complementary cells; daily regional values still allow some differencing over time | Accept at V2 without rounding; `compliance_officer` reviews six months of snapshots and may add ANA-03-style rounding | `compliance_officer` with the ANA-03 author |
