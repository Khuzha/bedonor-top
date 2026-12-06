# GAM-06 — Faxriy donor progress tracker

| Field | Value |
|---|---|
| Feature ID | GAM-06 |
| Portal | Donor & Recipient Portal |
| Area | Recognition and Gamification (GAM) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-05, CFG-03 |
| Related | Built on it: RPT-03, GMA-04 (V1). Reads or is read by: SHD-03, RUL-01, RUL-02, ACC-03, CTR-05, GAM-01, GAM-02, GAM-03, GAM-05, GMA-01, GMA-03, GMA-08, DNR-07, DNR-08, DNR-09, DPR-01, DPR-02, DPR-04, DPR-08, LCY-02, USR-01, USR-02, USR-04, USR-06, ACC-06, CFG-05, CFG-07, CNT-01, NTF-01, NTF-03; V1: DPR-06, DPR-09, GRW-08, CTR-04, USR-09, TRS-03, NTF-04; V2: PUB-09 |

## 1. Summary

GAM-06 gives each donor an exact, explained path to the state title "O'zbekiston Respublikasi faxriy donori" [00 §2.1 Faxriy donor] (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21; Cabinet Resolution 202 (23.07.2014) item 1; ZRU-1041 (2025)). From the verified donation ledger (SHD-05) it derives two separate counters of free donations, whole blood against `recognition.faxriy.whole_blood_count` and components against `recognition.faxriy.component_count` [01 §12.2], a paid and immune-plasma counter that never counts, an honest estimate, path badges and the `faxriy_progress` states [02 §12.4]. It tells the donor when a threshold is reached, shows centre staff the same facts and records a title the donor already holds. Bedonor never awards the title or pays the reward: the Minister of Health awards it by order (Resolution 202 item 2), and nomination arrives with RPT-03 and GMA-04 (V1). It serves the regular donor on the way to the title [00 P2], whose history is scattered over paper records; with 129 title holders by 2024 (research: uzbekistan-context §2.3), verified histories matter more than reach. DonorSearch tracks the Russian title with free and paid flags and a certificate upload; DonorUA lets donors claim the Ukrainian award (research: donorsearch §2.4; gamification §2.5).

## 2. Goals and non-goals

**Goals**
- Counters always equal the derivation of [02 §7.5] and [01 §12.4]: zero confirmed counting errors traced to GAM-06.
- Every ledger record appears on S1 once, counted or with one reason, except those BR-4 hides; during a BR-19 hold an excluded record still shows as counted.
- At least 95% of readiness notices delivered within 24 hours, quiet-hours wait included; at least 90% of title claims decided within `donation.verification_sla_working_days` [02 §16.5].
- Zero medical disclosures: no Faxriy surface, message or count change reveals a deferral, result or exclusion before the centre has told the donor (BR-19).

**Non-goals**
- Awarding, paying or nominating ([01 §13] R-BEN-01; RPT-03, GMA-04, V1); honour lists (CTR-04, V1; PUB-09, V2).
- Adding, verifying or correcting donations (GAM-01, DNR-08, GMA-08, DNR-04, SHD-05); the counting rules ([02 §7.5]); parameter editing (CFG-03).
- Badge mechanics (GAM-03, GMA-01); tiers (GAM-02); milestone items and the degree certificates of Presidential Resolution PP-348 (09.08.2022) App. 1 item 11.3 (GAM-04, V1; CNF-55); regular-donor status (GAM-07); rights documents (DPR-06, V1).
- Nudges as a threshold approaches: none, by design (guardrail in section 12).

## 3. Users and roles

| Role | In GAM-06 | Matrix |
|---|---|---|
| `donor` [00 P2, P1] | Own tracker, title claims, public-title opt-in; counting from identity level 1 (BR-6) | [00 §4.6 M09] own |
| `guest` and other account holders | Only the title label a donor chose to show (BR-16) | M09 read |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_moderator`, `centre_coordinator`, `centre_admin` [00 P6, P7, P8] | Read S5 in DNR-09 (BR-17); change inputs only through ledger actions | M15; M20 |
| `centre_registrar`, `centre_admin` | Decide, or confirm as second person, an original certificate at the desk (BR-12); `centre_admin` nominates from V1 (RPT-03) | M27; M37 (V1) |
| `platform_moderator` [00 P10] | Evidence reviewer and second approver of online claims in GMA-08 ([00 §4.4]); anti-gaming review; award-record corrections at MVP | M53 |
| `support_agent` [00 P10] | Explains the donor-visible counts; reopens claims beyond the cap; never claims for a donor ([00 §4.7 SG-9]) | M42; M53 read |
| `platform_admin` [00 P9] | Parameters (CFG-03), path-badge definitions (GMA-01), the article (CNT-01); order records from V1 (GMA-04) | M50, M52, M55; M54 (V1) |

`centre_inventory` cannot open S5 (M15 none). `compliance_officer` audits (M58). `platform_analyst` sees aggregates only, from V1 ([00 §4.7 SG-11]). `family_proxy` (V1) sees a dependant's own tracker, never combined with the proxy's (DPR-09; [02 §7.5] C-11).

## 4. User stories

1. As a donor on the way to the title [00 P2], I want both counters with the rule behind each counted and uncounted donation, so that I trust them.
2. As a donor with paper history, I want to see what awaits verification and by when.
3. As a donor, I want an estimate that never assumes donating more often than allowed.
4. As a title holder from before Bedonor, I want to record my title once, online or at the desk.
5. As a registrar [00 P6], I want to see readiness and record an original certificate shown to me.
6. As a platform moderator [00 P10], I want the certificate beside the profile names and a second approver, so that no wrong title is recorded.
7. Unhappy: as a donor whose counter fell, whose certificate was refused or whose paid donations do not count, I want a plain reason and the next step.
8. Unhappy: as a donor whose donation was excluded for a medical reason, I want to hear it from my centre first, never from a counter.

## 5. How it works

### 5.1 Entry points
"Recognition › Faxriy donor path" (faxriy donorlikka yo'l / путь к званию почётного донора) on the web and in the mini app (BOT-04); the home card (DPR-02); the "Counted for the title" chip in history (DPR-04); "Open my path" in bot messages (BOT-02) and SMS links; "I already hold this title" on S1; the public article (CNT-01, PUB-02). Staff: the Recognition tab of DNR-09 (S5); title claims in GMA-08 (online) and DNR-08 (desk); from V1 RPT-03's nomination list.

### 5.2 Main flow
1. A donation is recorded (DNR-04), a self-report is verified (DNR-08, GMA-08) or an import is claimed (DNR-07).
2. `system` admits the record (BR-1), assigns its counter (BR-2, BR-3) and recomputes counters, lists and state (BR-5).
3. Below both thresholds the state stays `in_progress`: S1 shows "c of T" per counter, the lists and the estimate (BR-14); path badges follow through GAM-03 (BR-15).
4. When either counter reaches its threshold, `faxriy_progress: in_progress → application_ready` (BR-7); one readiness notice goes (BR-8) and DNR-09 shows "Faxriy threshold reached" (BR-17).
5. At MVP nomination happens outside Bedonor (Resolution 202 item 2): the donor downloads the counted donations (DPR-04) and the centre reads S5. From V1 RPT-03 and GMA-04 run nomination and record the order.
6. Once awarded, the donor records the title from the certificate (BR-11 to BR-13), or from V1 GMA-04 records the order: `→ awarded` (BR-10) and the "Title recorded" notice.

### 5.3 Alternative flows
- **A. Level 0.** S1 shows only "Add your PINFL and identity document to start counting" (ACC-03; BR-6).
- **B. Missing history.** "Add a past donation" opens GAM-01; the record counts once verified, dated by collection ([02 §7.5] C-1, C-2). The count band declared in DPR-01 shows as a reminder ("You told us about 20–39 earlier donations; 12 are verified") and never counts.
- **C. Title already held.** Online through S2 and GMA-08 with a second approver (BR-11, BR-13), or at a connected centre's desk with the original certificate and a second staff member (BR-12).
- **D. Wrong count.** "Report a problem" opens USR-06; the recording centre corrects the ledger ([00 §4.6 M20]); drops follow BR-9.
- **E. Paused or restricted.** Identity review shows "Paused while we check your identity" (BR-6); suspended or banned accounts see S1 read-only (BR-18).
- **F. V1.** S1 shows `nominated` or `consolidated` with GMA-04's status block and consent request; a proxy opens a dependant's tracker (DPR-09).

### 5.4 States and transitions
GAM-06 owns `faxriy_progress` [02 §12.4] and adds no state or transition ([00 §5.5] RF-3). Each donor profile at identity level 1 or above has one record, starting in `in_progress`; at MVP only `in_progress`, `application_ready` and `awarded` are reachable. Up to `application_ready` the state is derived ([02 §1.6] R-10); claim, nomination and order steps are audited actions.

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `faxriy_progress.in_progress` | Both counters below threshold | → `application_ready` (BR-7); → `awarded` (BR-13) | `system`; `centre_registrar` or `centre_admin` through DNR-08 (Q-11); `platform_moderator` through GMA-08 | Counters, lists, estimate; path badges (BR-15) |
| `faxriy_progress.application_ready` | A counter met its threshold; flags `nomination_declined`, `not_in_order` (V1) | → `nominated` (V1); → `awarded` (BR-13); → `in_progress` (BR-9) | `system`; claim deciders as above; `centre_admin` (V1, RPT-03) | Notify donor [personal, T] (BR-8); DNR-09 chip; RPT-03 list (V1) |
| `faxriy_progress.nominated` (V1) | Nominated; consent asked | As [02 §12.4] | `donor`, `platform_admin`, `system` | Run by RPT-03 and GMA-04 |
| `faxriy_progress.consolidated` (V1) | On the national list | As [02 §12.4] | `platform_admin`, `system` | Transfer notice under Personal Data Law ZRU-547 (2019) Art. 31 (GMA-04) |
| `faxriy_progress.awarded` | Title recorded | None: terminal (Q-2) | Claim deciders; `platform_admin` (V1, GMA-04 BR-19); `system` on a merge (proposed, Q-10) | Notify donor [personal, T]; label only on opt-in (BR-16) |

### 5.5 Screens and key UI elements
- **S1 Faxriy donor path.** Heading by state: "In progress", "Threshold reached — application-ready" (taqdim etishga tayyor / готов к представлению) or "Faxriy donor since YYYY". Cards "Whole blood" and "Components": "c of T", a bar marked at the path levels, the reached date or estimate (BR-14), "Counted separately", "n awaiting verification, expected by DATE" and any CNF-54 count (BR-4). The paid counter with the paid chip ("pulli" belgisi / отметка «платно») and the immune line (BR-3). "Counted" and "Not counted" lists, 20 rows first. Actions: "Plan a donation" (DPR-02), "Add a past donation", "I already hold this title", "Download my counted donations" (DPR-04), "About the title", "Report a problem"; footer "For your information; this is not an official document". In `awarded`: title, award year, rights block and reward rule (BR-10), the DPR-08 opt-in, and the counters without thresholds, estimate or path marks. Variants: locked (level 0), paused (identity review), read-only (suspended, banned), "Updating" (BR-5), and "We could not load your path. Your records are safe." with "Try again".
- **S2 Record my title.** Section 7 B fields, the declaration and "Send for checking"; then "Being checked — expected decision by DATE" with "Withdraw"; after a refusal, the CFG-07 text with "Resubmit by DATE" while allowed, or for `suspected_forgery` the route of appeal against the decision (GMA-08 BR-23). An open claim shows its status instead of the form; S2 is never offered where BR-11 forbids a claim.
- **S3 About the title.** CNT-01 article with legal review: thresholds as parameter tokens, separate counters, what never counts, process and award day (`recognition.faxriy.award_day`), rights, the reward as `faxriy_reward_uzs` (CFG-03 BR-14), "Bedonor tracks progress; it does not award the title".
- **S4 Home card** (DPR-02), from the first counted donation: the counter proportionally nearer its threshold, "Threshold reached" or "Faxriy donor". Hidden at level 0, and in `in_progress` once DPR-02 shows `donor_status.permanently_deferred` or `donor_status.age_limit_reached`.
- **S5 Staff view** (DNR-09 Recognition tab): BR-17.
- **Counted-donations export** (DPR-04 renders it from GAM-06's lists): per counter, each counted record with collection date, type, centre or "outside Bedonor", verification source and DPR-04 confirmation code where one exists; totals, rule version, date, and "For information; Bedonor does not nominate or award". Never paid or immune records.

**Channel matrix (MVP).** The V1 nomination-consent steps belong to GMA-04; messages are in section 9.

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open the path | Complete | Handoff → mini app (BOT-02) | Complete | Notify (link in a GAM-06 message) | Assisted (staff read S5) |
| Identify; level-1 gate | Complete (ACC-01, ACC-03) | Partial: the linked chat identifies; PINFL entry Handoff → mini app (ACC-03 BR-12) | Complete (BOT-04) | None | Assisted (PINFL and document recorded at check-in, DNR-01) |
| View counters, lists, estimate; export | Complete | Handoff → mini app | Complete | None | Assisted (S5, without the estimate) |
| Add missing history | Handoff → GAM-01 | Handoff → mini app | Handoff → GAM-01 | None | Assisted (Donor guvohnomasi checked in DNR-08) |
| Record a title already held | Complete (S2) | Handoff → mini app | Complete (S2) | None | Assisted (original certificate, BR-12) |
| Public title choice | Complete (DPR-08) | Handoff → mini app | Complete | None | None |
| Recovery: wrong count, refused claim, failed load | Complete (S2; USR-06 form) | Partial: support chat (USR-06) | Complete | None | Assisted (corrections under M20; desk claim) |

## 6. Business rules

**Counting**
- **BR-1 Admission.** A record counts only when [02 §7.5] and [01 §12.4] admit it: `donation.verified`; full (never `under_collected`, CNF-54 default) and allogeneic (never `autologous`); basis free (Law 402-II Art. 21); without `excluded_from_counts`; collected at a facility whose CTR-05 entry counts recognition (`OD-04` default). Free replacement donations count (`OD-02` default), as do verified free donations collected abroad or before 2014 (CNF-54 default). Test results and unit fate never matter ([02 §7.3.2] invariant 6).
- **BR-2 Counters.** The recognition family (SHD-03 BR-17; CFG-03 BR-17) picks the counter: WB toward `recognition.faxriy.whole_blood_count`; PL, PLT, RC1, RC2, GRN and MCA toward `recognition.faxriy.component_count`. Each record adds one, unweighted; a multicomponent procedure adds one ([02 §7.5] C-3; OI-19). No surface sums the counters or implies one helps the other. Only `recognition.faxriy.mixed_counting` = `separate` is supported (CFG-03 BR-11 offers nothing else); another CNF-54 answer needs a revision of this PRD.
- **BR-3 Paid counter.** Paid records form a per-type counter that never counts (`recognition.faxriy.counts_paid`, locked by CFG-03 BR-2; `OD-03`), shown only on S1 and S5. Paid PL records flagged `immune` or `isoimmune` (SHD-03 BR-25) form their own line; since the flag implies an immunisation, the line shows only under the donor's health-data consent (PRV-01; section 10), otherwise folding into paid plasma. A free PL record with either flag counts as a component ([01 §2.3]). Neither the paid counter nor the immune line reaches messages, the export, public surfaces or record-level analytics.
- **BR-4 Lists.** S1 lists each record once. "Counted": counter, collection date, centre or "outside Bedonor", verification source, DPR-04 link; a record counted only under a CNF-54 default (collected abroad or before 2014; PLT, RC1, RC2, GRN or MCA) says "Counted under a rule the Ministry of Health has yet to confirm", and each counter shows how many it holds. "Not counted", with one section 7 A status: paid; not a full donation; autologous; facility does not count recognition; awaiting verification (expected date); awaiting evidence ("Add a certificate"); not accepted (CFG-07 text, generic for internal-only codes, and any resubmission deadline); or "Not counted. Your centre can explain." (BR-19). Hidden: `donation.unclaimed` imports (only the DNR-07 claim prompt) and `donation.withdrawn`, `donation.reversed` and `donation.archived` records. No line states or implies a deferral, result, screening outcome or why an estimate is missing.
- **BR-5 Recomputation.** `system` recomputes at once ([02 §1.6] R-10) on a ledger change to verification, type, basis, date, facility or flags; an identity-level change; a merge or merge reversal; and the activation of a CFG-03 rule version, CTR-05 entry, `OD-02`, `OD-03` or CNF-54 decision ([02 §7.5] C-7), using the version in force today (CFG-03 BR-10; a scheduled one shows "From DD.MM.YYYY: T′"). Records order by collection date in Asia/Tashkent, then recording time ([02 §7.5] C-2; [01 §1.4] R-DATE-01); a month-only date orders as that month's first day; offline records (SCH-07, V1) count after sync ([02 §1.6] R-8). Nobody edits counters or states. A failed recomputation keeps the last values under "Updating", moves no state and sends nothing until it succeeds.

**Identity and states**
- **BR-6 Identity.** Counting runs only at `identity_level.level_1` or `identity_level.level_2` ([02 §7.5] C-5; OI-18). At `identity_level.level_0` nothing is counted, shown, sent or claimable; verified records wait and count when the level rises, possibly entering `application_ready` at once with its notice (ACC-03 EC-42). `identity_level.under_review` freezes counters, state, path badges and claims behind "Paused while we check your identity" ([02 §8.4]). A return to `level_0` freezes and hides the record (S5: "Not counting: identity level 0"); an `awarded` record stays, its label hidden, and a `platform_moderator` Task checks it (Q-2). The flag `account.identity_review` alone changes nothing.
- **BR-7 Readiness.** When either counter reaches its threshold, `faxriy_progress: in_progress → application_ready`; concurrent recomputations make one transition ([02 §1.6] R-4). A counter's reached date is the collection date of the record at the threshold position in collection-date order, recomputed as records change; the second counter adds its date without a transition.
- **BR-8 Readiness notice.** Each `in_progress → application_ready` sends one notice [personal, T]: the path reached; that the head of a Ministry of Health unit, such as the donor's centre, nominates and the Minister decides (Resolution 202 item 2; Q-8); how to download the counted donations; "If you already hold the title, record it". None on a return from `nominated` or `consolidated` (V1) or as a threshold approaches; at most one per donor a day; a waiting notice is withdrawn if the state drops first. Held in `account.suspended` and `account.banned` ([02 §10.1.2] invariant 6) and sent on return to `account.active` only if still true; never sent in `account.pending_deletion`, `account.deleted`, `account.deceased` or `account.merged`.
- **BR-9 Drops.** When both counters fall below their thresholds, `faxriy_progress: application_ready → in_progress`. When a correction (reversal, audited edit, merge, merge reversal) changes a counter, GAM-06 adds "Your Faxriy path: whole blood c of T, components c of T" to the SHD-05 or USR-02 notice; when it drops the state and carries no such notice, GAM-06 sends the line alone [personal, T]; S1 shows "Updated on DATE after a correction". After a counting-rule change ([02 §7.5] C-7) one neutral notice goes [personal, B (recall)] (CFG-03 E-17) and S1 shows "Updated on DATE after a rule change"; [02 §12.4] names only reversals, so the wider trigger is proposed (Q-3). C-4 exclusions follow BR-19. In `nominated` and `consolidated` (V1) drops follow [02 §12.4] with GMA-04's correction; `awarded` never changes through recomputation.
- **BR-10 Awarded and wording.** `awarded` is recorded once (`recognition.faxriy.awarded_once`; Resolution 202 item 4) and is terminal: no estimate, readiness prompt, claim or GAM-06 notice follows ([02 §12.4] invariant 6), while counters keep counting for other recognition. Bedonor never revokes the title; a wrong award year or order reference is an audited edit by a `platform_moderator` confirmed by another (MVP) or under GMA-04 BR-19 (V1). Before `awarded` no copy says or implies the donor is or will be a Faxriy donor (invariant 5). Rights block: annual leave at a convenient time (Labor Code ZRU-798 Art. 228); free urban public transport except route and line taxis; out-of-turn vouchers to state sanatoriums and resorts (Law 402-II Art. 21; Resolution 202 item 3¹); "Your state certificate is the proof; Bedonor issues no document for the title". The reward appears only as a rule with "paid by the state; Bedonor never handles money" ([01 §13] R-BEN-01, R-BEN-02): before `awarded` as `faxriy_reward_uzs` from `recognition.faxriy.reward_brv_multiple` and today's `constant.brv_uzs` (CFG-03 BR-10, BR-14); in `awarded` without an amount, because the sum paid followed the BRV in force at the award. Copy follows [00 §5.6] WR-10.

**Recording a title already held**
- **BR-11 Online claim.** A donor at identity level 1 or above, in `account.active`, in `in_progress` or `application_ready`, with no open claim, may submit one claim for their own title (S2). It enters GMA-08 with route reason `title_claim` for a `platform_moderator` evidence reviewer; an acceptance commits only after a second `platform_moderator` approves (GMA-08 BR-17). Expected decision: submission plus `donation.verification_sla_working_days` platform working days (CFG-03 BR-22; GMA-08 BR-4), paused while GMA-08 holds the item. The donor may withdraw until commit. A refusal may be resubmitted within `donation.resubmit_window_days`, at most `donation.max_resubmissions` times, each as a new item; beyond that only `support_agent` reopens ([02 §7.2.3] applied to claims, Q-5). In `nominated` and `consolidated` (V1) the action creates a GMA-04 Task (GMA-04 BR-8); S2 opens once GMA-04 returns the file.
- **BR-12 Desk route.** Under BR-11's conditions (the registrar may first record the PINFL and document at check-in, DNR-01), a `centre_registrar` or `centre_admin` at any connected centre decides an original certificate in DNR-08 after checking the identity document, recording "original seen at the desk" and storing no image. A refusal applies at once; an acceptance only when a second [00 §4.6 M27] holder of that centre confirms it, during the visit or later from the DNR-08 queue (proposed under [00 §4.7 SG-3], Q-11). Nobody decides or confirms their own or a close relative's claim ([00 §4.7 SG-2]). A desk decision closes any open online claim with the same outcome (GMA-08 E-19).
- **BR-13 Decision.** Accept only when: the document is the certificate of "O'zbekiston Respublikasi faxriy donori" (layout unverified, Q-4); surname and given name match at `exact`, `script_variant` or `previous_surname`, or `partial` with a number check of `matches` (GMA-08 BR-10, BR-11; LOC-02; DPR-01 BR-8); the section 7 B checks pass; and order data, when given, agree with a published order where checkable (Resolution 202 item 2). Acceptance records the section 7 C award record, moves the state to `awarded` and sends "Title recorded" [personal, T]. Refusal codes (CFG-07 `evidence_review`): `unreadable`, `name_mismatch`, `not_title_certificate`, `suspected_forgery` (internal-only), `other`. One certificate or order number on two accounts holds every involved claim for GMA-08 pair review, the donors seeing "Being checked" (GMA-08 BR-19, BR-20). A `suspected_forgery` refusal shows only the generic explanation and the route of appeal against the decision, raises the GMA-03 flag, lets the reviewer propose a USR-04 sanction and from V1 opens a TRS-03 case (GMA-08 BR-21, BR-23).

**Estimate and badges**
- **BR-14 Estimate.** For a counter below threshold T with count c; computed when S1 opens, shown only to the donor, never stored or sent:
  1. n = records on the counter collected within the last `eligibility.lapsed_after_months` [01 §4.1]; with n = 0, "Donate again to see an estimate".
  2. Pace date P = today + ⌈(T − c) × D ÷ n⌉ days, D being the days from the later of the window start and the earliest counted collection on the counter inside the window, to today.
  3. Earliest date F = the date the counter would reach T if the donor gave the reference type on every earliest allowed date from the next eligible date DPR-02 shows (not before today), stepping by the same-type interval (`interval.*` [01 §3.3]; [01 §1.4] R-DATE-02 to R-DATE-04) within the annual cap (`cap.*` [01 §3.4]; R-DATE-06), by recorded sex, with female values while sex is unverified ([01 §3.1] R-INT-08). Reference type: WB for the whole-blood counter; the most recently counted component type for the other.
  4. S1 shows the later of P and F as a localised month and year, with "Estimate. It never assumes donating more often than the rules allow" and "How this is calculated".
  5. "No estimate available", without a reason, when DPR-02 shows `donor_status.permanently_deferred`, `donor_status.deferred_pending_review` or `donor_status.age_limit_reached`, or the date falls after the donor's last day at age `eligibility.age.physician_approval_max_years` [01 §4.1]. A status the donor cannot yet see never changes the estimate ([02 §8.1.2] invariant 5); during a BR-19 hold the donor-visible counts apply.
- **BR-15 Path badges.** GMA-01 seeds, in GAM-03's donor path family, the series `whole_blood_path` and `component_path`, one level per path level of [01 §12.3] (six awards). A level is earned (`badge_award.earned`, or `badge_award.pending_review` when a GMA-03 hook fires, for example on a `bulk_claim` record) when its counter first reaches it at identity level 1 or above (BR-6), and revoked (`badge_award.revoked`) only when a record it relied on is reversed or removed by a merge recomputation or an anti-gaming finding; a C-4 exclusion or a rule-version, CTR-05, `OD-02`, `OD-03` or CNF-54 change never revokes it (GMA-01 BR-15). GAM-03 sends their messages. Names pass GMA-01 BR-20 (no "faxriy", "doimiy", "honorary", "regular" or their Cyrillic and Russian forms; working labels "Whole-blood path L", "Component path L") and no image imitates the official badge (Resolution 202 item 5 and App. 2) or the PP-348 certificates (CNF-55; GMA-01 BR-21). A badge is public only as GAM-03 and DPR-08 allow and shows a level, never a count.

**Visibility and accounts**
- **BR-16 Public display.** Counters, estimates, dates, readiness, the paid counter and claims are never public. Only in `awarded`, while the DPR-08 opt-in "Show my Faxriy donor title" is on (default off; PRV-01) and BR-18 does not hide the account's public surfaces, may DPR-08, GAM-05 and, from V1, GRW-08 show the text label "Faxriy donor", never the official badge image ([01 §12.2]). The opt-in warns that the label may make the donor recognisable on small lists. Honour lists also need GMA-04's publication consent (V1; PUB-09 from V2).
- **BR-17 Staff view.** M15 roles of a related centre see in DNR-09 (DNR-09 BR-16, BR-20) the state; both counters against thresholds with reached dates; CNF-54 and pending counts; the paid counter (immune line under BR-3 and PRV-02); claim status; the award record; and the chips "Faxriy threshold reached" while `application_ready` and "Faxriy donor" when `awarded`. No estimate or edit control; reads audited (PRV-03). An excluded record shows as ordinary, with recomputed counters and no marker, except to the testing centre's `centre_lab` and `centre_physician` (DNR-09 BR-11). From V1 RPT-03 lists `application_ready` donors to each centre where they gave counted donations.
- **BR-18 Accounts** ([02 §15.2]).
  - `account.locked`: no effect; the flag `restricted` blocks claims only when its sanction lists them (SAF-04, V1).
  - `account.suspended`, `account.banned`: S1 read-only; label hidden; new claims refused; open claims decided with notices held until `account.active` (GMA-08 BR-27); readiness notices as BR-8.
  - `account.pending_deletion`: label hidden; new claims refused; open claims continue and their decision notices go; nothing else. A cancelled deletion restores the label setting.
  - Executed deletion: progress, claims, files and the award record go with the account (ACC-06).
  - `account.deceased` (V1): every message stops; the label leaves every public surface; records and the award record stay for the family ([02 §7.5] C-12); open claims are held and decided only on a USR-09 request (GMA-08 BR-27); a pending nomination follows GMA-04. A death reported in error restores label setting and claims.
  - Merge (USR-02): the survivor is recomputed once; claims move with their accounts, and of two open claims the later is cancelled. Both accounts `awarded`: the earlier award record stays and differing references open a `platform_moderator` Task. Only the merged-away account `awarded`: its record moves with its origin tag (USR-02 BR-22) and the survivor enters `awarded` (proposed, Q-10).
  - Merge reversal within `account.merge_reversal_days` (USR-02 BR-30): both accounts are recomputed and the award record returns by origin tag; a survivor left `awarded` without its own record keeps the state (no exit, Q-2), loses its label and a `platform_moderator` Task opens.

**Silent exclusion, delivery and claims**
- **BR-19 Silent exclusion.** When a record receives `excluded_from_counts` ([02 §7.5] C-4), the true counters and state change at once; staff (BR-17) and, from V1, RPT-03 read them. Donor-facing surfaces (S1, S4, the DPR-04 chip and export, the estimate) and support views (USR-01, USR-06) show donor-visible values instead, computed as if the excluded record still counted, and GAM-06 messages follow those values, until DPR-02 shows `donor_status.permanently_deferred` to the donor (after `deferral.donor_informed`, LCY-02 BR-5). Then the true values show and the record moves to "Not counted. Your centre can explain.", with no notice, note or analytics event. The hold is recorded in the audit trail only (PRV-03), as GAM-02 BR-9 holds tiers; path badges are unaffected (BR-15). In `nominated` and `consolidated` (V1) GMA-04 handles such a drop without any donor message while the hold lasts (Q-9).
- **BR-20 Delivery.** Donor messages go through NTF-01 in the donor's language and script (LOC-01): Telegram first with the official-handle footer; SMS fallback in the GSM-7 Latin variant with a link and no amounts, paid or immune counts or medical words ([00 §5.1] MS-4, MS-7); never to a `phone_verification.dormant` or `phone_verification.marked_foreign` number before re-verification (MS-5; ACC-05). Keys carry `hold_in_quiet_hours`: a message due between `quiet_hours.start_time` and `quiet_hours.end_time` (CFG-05) waits for the window's end and is re-checked before sending (NTF-01 BR-3, BR-16; as GMA-08 BR-25). Transactional messages ignore NTF-02 purpose preferences; the budgeted rule-change notice uses the purpose "recognition", counts against `contact_budget.recall.max_count` (CFG-05) and is dropped, never queued, when SHD-08 refuses it or LCY-02 BR-9 suppresses budgeted messages during a deferral.
- **BR-21 Claims and state changes.** An open claim continues when the state moves between `in_progress` and `application_ready` and never changes the counters. It is cancelled with a CFG-07 code (Q-6) when the title is recorded through another route (the other route of BR-11 and BR-12, or a GMA-04 order from V1), or by executed deletion; the donor receives only "Title recorded" or the deletion notices. Identity review and `account.merge_proposed` hold it in GMA-08 without its clock (GMA-08 BR-4, BR-6).

| Parameter | Default | Who can change |
|---|---|---|
| `recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count`, `recognition.faxriy.awarded_once`, `recognition.faxriy.award_day`, `recognition.faxriy.reward_brv_multiple`, `constant.brv_uzs` | [01 §12.2] | `platform_admin`, maker and checker in CFG-03, on a state act ([00 §4.6 M50]) |
| `recognition.faxriy.mixed_counting` | `separate` (CNF-54) | As above after the CNF-54 answer; only `separate` until this PRD is revised |
| `recognition.faxriy.counts_paid` | [01 §12.2] | Nobody: fixed by Law 402-II Art. 21 (CFG-03 BR-2) |
| `donation.verification_sla_working_days`, `donation.resubmit_window_days`, `donation.max_resubmissions` (reused) | [02 §16.5] | `platform_admin` through CFG-03; co-owned by DNR-08 and GMA-08 (OI-06) |
| `eligibility.lapsed_after_months` (reused as the pace window), `eligibility.age.min_years`, `eligibility.age.physician_approval_max_years`, `interval.*`, `cap.*` (read) | [01 §3.3, §3.4, §4.1] | RUL-01 releases; CFG-01 from V1 |
| `quiet_hours.start_time`, `quiet_hours.end_time`, `contact_budget.recall.max_count` (read) | CFG-05 | `platform_admin` in CFG-05 |
| `account.merge_reversal_days` (read) | [02 §16.8] | USR-02 |
| `faxriy_progress.nomination_cutoff`, `faxriy_progress.consent_answer_days`, `faxriy_progress.consent_reminder_days` (V1) | [02 §16.10] | GMA-04 |
| Path-badge levels and names | [01 §12.3] | `platform_admin` in GMA-01 ([00 §4.6 M52]) |

Seeded at MVP: the RUL-01 profile (edited in CFG-03), SHD-03 recognition families, the six GMA-01 path badges, CFG-07 `evidence_review` codes, the section 9 templates in uz-Latn, uz-Cyrl and ru with GSM-7 Latin SMS variants (NTF-03) and the S3 article (CNT-01). Until RPT-03 and GMA-04 ship (V1), nomination relies on the DNR-09 chip and the DPR-04 export.

## 7. Data

**A. Faxriy progress** (one per donor profile at identity level 1 or above; derived)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| State; flags | Enum; set | Yes | [02 §12.4]; `nomination_declined`, `not_in_order` (V1) | Personal; self, M15 roles, platform |
| Whole-blood and component counts; CNF-54-only and pending counts | Integers | Yes | 0 or more; a CNF-54-only count never exceeds its counter | Never public |
| Paid count per type; immune line | Integers | Yes | 0 or more | S1 and S5 only; immune line under BR-3 |
| Threshold and rule version per counter; reached date | Integer, version reference; date | Yes; date once reached | Version in force today; date not after today | BR-5, BR-7 |
| Donor-visible values during a hold | Counts, state, reached dates; excluded record references; hold start | While a BR-19 hold lasts | Ends when DPR-02 shows `donor_status.permanently_deferred` | Audit only; never labelled as a hold |
| Recomputed at; cause; updating; update note | Timestamp; enum; boolean; enum and date | Yes | Cause `ledger`, `identity`, `rule_version`, `policy`, `merge`, `merge_reversal`; note `correction`, `rule_change` | Note shown on S1 |
| Record line | Record reference, collection date, type, basis, verification source, facility; status; CNF-54 marker | Yes | Status `counted_whole_blood`, `counted_component`, `paid`, `not_full`, `autologous`, `facility_not_counted`, `awaiting_verification`, `awaiting_evidence`, `not_accepted`, `not_counted_centre_explains` | Never a medical reason (BR-4, BR-19) |

**B. Title claim** (recorded; an attribute of its GMA-08 or DNR-08 item, Q-1)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Certificate files | 1 to 4 files | Online yes; desk never stored | JPEG, PNG or PDF, each at most 10 MB | Reviewers only, watermarked (GMA-08 BR-28) |
| Name as printed | Text, 2 to 150 characters | Yes | Any script | LOC-02 matching (BR-13) |
| Previous surname | Text, up to 60 characters | No | From DPR-01 or typed; a typed one joins DPR-01's list (DPR-01 BR-8) | Never public |
| Award year | Year | Yes | From 2002 (Q-4) to the current year; not before the year the donor reached `eligibility.age.min_years` [01 §4.1] | — |
| Order number; order date | Text, up to 50 characters; date | No | Date not after today and within the award year | Checked against published orders where possible |
| Declaration | Boolean | Online yes | True: "This certificate is mine; process it to record my title" | The claim's consent (section 10) |
| Route; status; reason code; decider; confirmer; decided at; original seen; resubmission number | Enums; CFG-07 code; accounts; timestamp; boolean; integer | Route and status yes | Route `online`, `desk`; status `submitted`, `accepted`, `refused`, `withdrawn`, `cancelled`; resubmissions at most `donation.max_resubmissions` | Reason shown unless internal-only; decider and confirmer differ |

**C. Award record** (recorded): award year; order number and date; source (`certificate_online`, `certificate_desk`, `ministerial_order` from V1); claim reference; recorded by, confirmed by and when; origin tag after a merge (USR-02 BR-22); audited edits with before and after values. Seen by self, M15 roles (S5) and platform roles; public only as the BR-16 label, whose opt-in DPR-08 stores (default off).

**Inputs.** SHD-05: verification state, type, basis, collection date, recording time, facility, verification source, the flags `paid`, `replacement`, `under_collected`, `autologous`, `excluded_from_counts`, `bulk_claim` and `recorded_offline`, and the programme flags. CFG-03: rule-profile values, the holiday calendar, `faxriy_reward_uzs`. Also SHD-03 families, CTR-05 entries, CFG-07 codes, GMA-01 definitions, CNT-01 and LOC-03 texts, the ACC-03 level, DPR-01 date of birth, sex and previous surnames, from DPR-02 only what the donor is shown, and the PRV-01 health-data consent state. Never screening values, results or deferral reasons.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two qualifying changes, or two claim decisions, commit together | One transition, one notice; the later decider sees "This is no longer possible" ([02 §1.6] R-4) |
| E-2 | An old donation verified years later completes a threshold | Ordered by collection date; transition and notice on the verification day ([02 §7.5] C-2) |
| E-3 | Bulk claim from a Donor guvohnomasi (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 40) crosses a threshold | Counters and state change at once; path badges pass through `badge_award.pending_review`; leaderboards wait for GMA-03 ([02 §7.5] C-6) |
| E-4 | Forgery found after `awarded` | No exit: `platform_moderator` switches the label off, may propose a USR-04 sanction and opens a Task (Q-2) |
| E-5 | Permanent deferral, pending review or age limit after readiness | State and counters unchanged; only the estimate goes (BR-14) |
| E-6 | Foreign donor without a PINFL | Counts at level 1 on the document number (ACC-03); non-citizens may be awarded (Resolution 202 item 1) |
| E-7 | Donations at closed, unconnected or unknown centres; region not launched (CFG-06) | Count once verified in GMA-08 or claimed (DNR-07); GAM-06 is not regionally gated |
| E-8 | Certificate of another title (another country, a city title, a PP-348 degree certificate, a Donor guvohnomasi) | Refused `not_title_certificate`; S2 offers GAM-01 for the donations |
| E-9 | Claim for a relative's title | Refused `name_mismatch`; deceased users follow USR-09 (V1) |
| E-10 | Telegram blocked; number foreign or dormant | SMS fallback in GSM-7 Latin; nothing to unverified numbers (BR-20); S1 still shows the state |
| E-11 | Upload fails or a file is invalid | No claim; fields kept; the failed file named with the reason |
| E-12 | Type or basis corrected (WB to PL, free to paid, paid to free) | The record changes counter or moves to or from the paid counter; drops follow BR-9, entries BR-8 |
| E-13 | Historical record dated by month only (GAM-01) | Ordered as that month's first day; a reached date from it shows month and year |
| E-14 | A state act changes a threshold, or CNF-54 is answered | Applies from 00:00 on its effective date; entries [personal, T], drops [personal, B (recall)]; transitional rules per Q-3 |
| E-15 | Health-data consent withdrawn (PRV-01) | Counting continues; the immune line folds into paid plasma (BR-3; Q-7) |
| E-16 | C-4 exclusion before the donor is told | Donor and support views keep donor-visible values; nothing sent; staff see recomputed counters without a marker; once the deferral is shown, "Not counted. Your centre can explain." (BR-19) |
| E-17 | A rule version activates at 00:00 and moves thousands of donors | Readiness notices wait for the end of quiet hours (BR-20); drop notices stay within caps; CFG-03 previewed the counts (CFG-03 BR-12) |
| E-18 | Both counters reach their thresholds in one recomputation | One transition and one notice naming both paths |
| E-19 | Completing record reversed before the readiness notice leaves | The waiting notice is withdrawn; the drop follows BR-9 |
| E-20 | Claim open when a counter reaches its threshold | The claim continues; the readiness notice goes (BR-21) |
| E-21 | Claim open when the title is recorded through the other route (desk, online, or a GMA-04 order from V1) | Closed `decided_elsewhere` or `cancelled`; one "Title recorded" notice (BR-12, BR-21) |
| E-22 | Same certificate or order number on two accounts | Both claims held for GMA-08 pair review; "Being checked" (BR-13) |
| E-23 | Appeal against a `suspected_forgery` refusal | If upheld, `support_agent` reopens the claim for a different reviewer (GMA-08 BR-23) |
| E-24 | Award year in the future or before the donor reached `eligibility.age.min_years`; order date outside the award year | Refused at entry, naming the field (section 7 B) |
| E-25 | Desk acceptance with no second staff member available | "Original seen at the desk" recorded; "Being checked" until a second M27 holder confirms (BR-12) |
| E-26 | Merge where only the merged-away account is `awarded`; both accounts have open claims | The survivor enters `awarded` with the moved record (Q-10); the later claim is cancelled (BR-18) |
| E-27 | Merge reversed within `account.merge_reversal_days` | Both recomputed; the award record returns; a survivor left `awarded` loses its label and a Task opens (BR-18, Q-2) |
| E-28 | Binding removed (the PINFL belonged to someone else) on an `awarded` account | Level 0: record frozen, label hidden, `platform_moderator` Task (BR-6) |
| E-29 | Offline mobile session (SCH-07, V1) records a completing donation | Counted and messaged only after sync ([02 §1.6] R-8) |
| E-30 | Deletion requested while a claim is open | The claim is decided and notified; execution removes claims and files with the account (BR-18) |
| E-31 | An `awarded` donor keeps donating | Counters keep counting; no estimate, prompt or GAM-06 notice (BR-10) |
| E-32 | Blood Center Portal unavailable at the desk | No desk decision, nothing back-entered from memory; the donor claims online or returns with the original |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** S1 shows the last loaded values with their date; the desk needs only the QR card or an identity document (DPR-03, DNR-01).
- **OL-2 No smartphone:** staff read S5 and decide an original certificate at the desk (BR-12); proxies from V1 (DPR-09).
- **OL-3 Shared phone:** messages name a path and dates only, never paid or immune donations, deferrals or results; S1 sits behind sign-in and the PIN (ACC-05).
- **OL-4 Low literacy:** two bars with numbers and icons, one action per message, help at the desk; voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin.
- **OL-6 Data cost:** counters and the first 20 list rows load first; uploads open only on tap; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Threshold reached | `faxriy_progress: in_progress → application_ready`, on donor-visible values (BR-19) | Donor | `personal` | T | Bot with "Open my path"; SMS fallback; inbox from V1 (NTF-04) | BR-8; at most one a day; `hold_in_quiet_hours`; no amounts, paid or immune counts |
| Title recorded | `→ faxriy_progress.awarded` (BR-13; GMA-04 BR-19 from V1) | Donor | `personal` | T | As above | Rights summary; DPR-08 opt-in link; `hold_in_quiet_hours` |
| Claim refused | BR-13 refusal committed | Donor | `personal` | T | As above | CFG-07 text, generic if internal-only; resubmission date, or the route of appeal against the decision |
| Claim taking longer | GMA-08 BR-5 breach on a title claim | Donor | `personal` | T | As above | Sent by GMA-08 with GAM-06's template; once per claim; new expected date |
| Path line or "path updated" | A correction changes a counter (BR-9) | Donor | `personal` | T | Inside the SHD-05 or USR-02 notice, else its own message | Never for C-4 (BR-19) |
| Rule-change update | A drop caused by a rule change | Donor | `personal` | B (recall) | Bot, SMS | Neutral; NTF-02 purpose "recognition"; dropped under LCY-02 BR-9 |
| Consent request, reminder, transfer notice (V1) | GMA-04 | Donor | `personal` | T | GMA-04 | ZRU-547 Art. 31 |
| Claim to review; desk confirmation | Online submission; desk acceptance awaiting its second person | GMA-08 or DNR-08 queue | — | Task | Staff queues | BR-11, BR-12 |

Path-badge messages belong to GAM-03. [00 §5.1] MS-1 to MS-8 apply, and the BR-18 cascades override every message (MS-6).

**Calls:** SHD-05, SHD-03, CFG-03, RUL-01, RUL-02, DPR-01, DPR-02, ACC-03, CTR-05, GMA-01, GAM-03, GMA-08, DNR-08, CFG-07, NTF-01, NTF-03, BOT-02, BOT-04, CNT-01, LOC-02, PRV-01, PRV-03. **Called by:** DPR-02 (S4), DPR-04 (chips, export), DPR-08 and GAM-05 (label), DNR-09 (S5), USR-01 and USR-06 (donor-visible values), CFG-03 (impact preview, CFG-03 BR-12), SHD-05 and USR-02 (path lines), USR-04, ACC-06; from V1 RPT-03, GMA-04, DPR-06, DPR-09, GRW-08, CTR-04, USR-09; from V2 PUB-09.

## 10. Permissions and privacy

- **Rights:** the [00 §4.6] rows of section 3; [00 §4.7 SG-2] (no self-dealing), SG-3 (a second person before `awarded`), SG-9 and SG-13.
- **Legal basis** (ZRU-547; [00 §5.4] LC-8; operators per the `OD-14` default):

| Data | Class | Legal basis | Operator |
|---|---|---|---|
| Counters, states, dates, lists, estimate, paid counter | Personal, ordinary: no health status stated | Registration consent covering the recognition purpose (PRV-01; ZRU-547 Art. 21) | Platform operator, reading ledger records the centres operate |
| Immune line | Health data: it implies an immunisation (ZRU-547 Art. 25) | The donor's health-data consent, written or e-signed (PRV-01; `OD-09` default); only behind sign-in and to M15 roles under PRV-02 | As above |
| Claim files and fields; award record | Personal | The claim declaration and the recognition purpose (PRV-01) | Platform operator |
| Public label | Personal, public by choice | The separate DPR-08 opt-in, revocable at any time | Platform operator |
| Ministry export (V1) | Personal | Consent to nomination and publication; the Resolution 202 item 2 purpose; transfer notice (GMA-04) | Platform operator; the Ministry of Health receives |

- **Confidentiality** (Health Law 265-I Art. 45; PRV-02): no deferral, result, exclusion or reason for a missing estimate is shown or implied (BR-4, BR-14, BR-19); S5 holds no medical field; reviewers see donation facts only (GMA-08 BR-28).
- **Retention:** derived values live with the account; the award record and accepted files while the account exists; refused and withdrawn files are deleted when the resubmission window closes unused, except files behind `suspected_forgery`, kept as fraud-prevention data as GMA-08 sets (proposed; PRV-04 from V1); deletion follows [02 §15.2] and ACC-06.
- **Audit** (PRV-03; [02 §1.6] R-2): transitions with cause and rule version; claims submitted, withdrawn, held, moved, decided and confirmed; award-record edits; S5 reads; opt-in changes; BR-19 holds, visible in the audit trail only.

## 11. Localization and regional notes

- The title renders as "O'zbekiston Respublikasi faxriy donori" (legal), with the official characters [03 §8], and "Почётный донор Республики Узбекистан"; the public label is "Faxriy donor" in Uzbek and English and "Почётный донор" in Russian. LOC-02 derives Uzbek Cyrillic; strings pass LOC-03 and the CFG-04 legal glossary (V1). Paid donors are never called "active" ([00 §2.17]).
- Certificates may be in Uzbek Latin, Uzbek Cyrillic or Russian, with vowel shifts, dropped apostrophes and maiden names; LOC-02 and previous surnames drive matching, and the PINFL or document decides identity ([03 §8]; [03 U9], [03 U10]). The 2026 Latin alphabet and old spellings are both accepted (LOC-01).
- Dates DD.MM.YYYY; estimates as a localised month and year; whole so'm with spaced thousands ([03 §9]; [03 U11]); every date, day boundary and quiet hour in Asia/Tashkent.
- Messages go only to verified destinations: +998 numbers and Telegram-verified foreign numbers (ACC-01, ACC-05); SMS in GSM-7 Latin with plain apostrophes, Cyrillic only by the donor's choice ([03 §5]).
- The title is national, with no regional variant; the award day is World Blood Donor Day ([03 §10]). Karakalpak and donor English arrive with LOC-04 (V1).

## 12. Analytics and success metrics

Events: `faxriy_tracker_viewed` (channel, state, identity level), `faxriy_threshold_reached` (counter, verification-source shares, CNF-54-only share), `faxriy_ready_dropped` (correction, rule change, merge; C-4 drops emit nothing), `faxriy_claim_submitted` (route), `faxriy_claim_decided` (route, outcome, working days, time to second approval), `faxriy_estimate_shown` (available or not, never why), `faxriy_add_history_clicked`, `faxriy_export_downloaded`, `faxriy_label_toggled`.

| KPI | Target |
|---|---|
| Counting errors traced to GAM-06 | 0 |
| Readiness notices delivered within 24 hours; claims decided within the SLA | At least 95%; at least 90% |
| Medical disclosures traced to GAM-06 surfaces or messages (PRA-05 from V1) | 0 |
| Level-1 donors past the first path level who open S1 within 90 days | At least 60% (proposed) |
| Holders named in published orders recorded as `awarded` in launched regions within 12 months | At least 30% (proposed; measured against GMA-04's past-orders register from V1) |
| Guardrail: low-haemoglobin deferrals and minimum-interval donations among donors within three donations of a threshold | No rise against all donors; aggregates only ([00 §4.7 SG-11]); bunching near thresholds is documented (research: gamification §4.3) |

## 13. Acceptance criteria

Donors are at `identity_level.level_1` and `account.active` unless stated; T is the counter's threshold parameter and c its count.

1. **AC-1 (BR-1, BR-2, BR-4, E-7)** Given verified free WB records (one a replacement donation, one collected abroad in 2012, one from a closed centre verified in GMA-08) and verified free PL, PLT, RC2 and MCA records, when S1 opens, then each WB record adds one to the whole-blood counter, each other record one to the component counter, the 2012, PLT, RC2 and MCA records carry the CNF-54 note, and no sum appears anywhere.
2. **AC-2 (BR-3, BR-4, E-15)** Given a paid PL record, a paid and a free PL record flagged `immune`, and under-collected, autologous, pending, refused and CTR-05-excluded records, when S1 opens under health-data consent, then the paid counter shows two with an immune line of one, the free immune record counts as a component, and every other record shows once with its section 7 A status; after consent withdrawal counting is unchanged and the immune line folds into paid plasma.
3. **AC-3 (BR-4, BR-5, E-12, E-13)** Given an audited edit of a counted WB record to PL, then it moves counter at once; a paid record corrected to free that completes a threshold triggers the BR-8 notice; a month-only record orders as that month's first day; reversed, withdrawn and archived records appear nowhere on S1.
4. **AC-4 (BR-5, E-14, E-17)** Given a threshold version effective tomorrow, then S1 shows "From DD.MM.YYYY: T′" and today's state uses today's version; when it activates at 00:00, donors entering `application_ready` are notified at `quiet_hours.end_time` and donors dropping get one budgeted notice within `contact_budget.recall.max_count`.
5. **AC-5 (BR-6, E-6, E-28)** Given a level-0 donor with T verified WB records, then S1 shows only the PINFL step and nothing is sent; at level 1, `application_ready` and one notice follow; under `identity_level.under_review` a newly verified record changes nothing until the review ends; a foreign donor keyed on a document number counts; an `awarded` account returning to `level_0` has its label hidden and a `platform_moderator` Task opens.
6. **AC-6 (BR-7, BR-8, E-1, E-2, E-18)** Given c = T − 1 on both counters, when a WB donation collected at 23:40 on 31.12.2026 is recorded while a GMA-08 verification of a 2019 PL donation commits, then one transition and one notice naming both paths occur, each reached date being the collection date of the record at position T in collection-date order.
7. **AC-7 (BR-8, BR-18, E-19)** Given `account.suspended`, when a threshold is reached, then nothing is sent, and on return to `account.active` with the state unchanged the notice goes once; a notice waiting for `quiet_hours.end_time` whose completing record is reversed meanwhile is never delivered; a return from `nominated` to `application_ready` (V1) sends nothing from GAM-06.
8. **AC-8 (BR-9)** Given `application_ready`, when the completing record is reversed, then the state is `in_progress`, the SHD-05 notice carries the path line and S1 the correction note; an audited edit without an SHD-05 notice makes GAM-06 send its own "path updated" notice; a CNF-54 decision applied through CFG-03 that drops a counter sends one neutral budgeted notice, none while LCY-02 BR-9 suppresses budgeted messages.
9. **AC-9 (BR-10, E-31)** Given `application_ready`, then no string says the donor is or will be a Faxriy donor; given `awarded`, a new counted donation updates counters without thresholds and shows no estimate, claim action or GAM-06 notice; with a scheduled `constant.brv_uzs`, S3 shows `faxriy_reward_uzs` with "from DATE" while the `awarded` view shows the rule without an amount; an award-year edit commits only after a second `platform_moderator` confirms.
10. **AC-10 (BR-11, BR-21, E-20)** When a claim is submitted, then a GMA-08 item with route reason `title_claim` exists, the expected date adds `donation.verification_sla_working_days` platform working days skipping holidays, and a second claim is refused while it is open; a counter reaching T meanwhile leaves the claim open and sends the readiness notice; after `donation.max_resubmissions` refusals only `support_agent` can reopen; S2 is not offered at level 0, under identity review or in suspended, banned or pending-deletion accounts.
11. **AC-11 (BR-11, BR-13)** Given a reviewer's acceptance without a second `platform_moderator` approval, then the state is unchanged and S2 shows "Being checked"; after approval the state is `awarded` with source `certificate_online` and one "Title recorded" notice goes.
12. **AC-12 (BR-12, E-21, E-25)** When a registrar accepts an original at the desk, then "original seen at the desk" is recorded, no image is stored and the state changes only after a second M27 holder of that centre confirms; the open online claim then closes `decided_elsewhere`; nobody can decide or confirm their own claim.
13. **AC-13 (BR-13, E-4, E-8, E-9, E-22, E-23, E-24)** Another country's certificate is refused `not_title_certificate` and a relative's `name_mismatch`; one order number on two accounts holds both claims for pair review; a `suspected_forgery` refusal shows only the generic text with the route of appeal against the decision; an award year in the future or before the year the donor reached `eligibility.age.min_years`, or an order date outside the award year, is refused at entry; a forgery found after `awarded` keeps the state, switches the label off and opens a Task.
14. **AC-14 (BR-14, E-5)** Given n = 4, D = 400 days and T − c = 10, then P is today plus 1,000 days, and S1 shows P's month and year when F is earlier, else F's; with n = 0, "Donate again to see an estimate"; a permanent deferral DPR-02 does not yet show leaves the estimate unchanged, and once shown "No estimate available" appears without a reason while the state stays.
15. **AC-15 (BR-15)** When the component counter first reaches a path level, the badge is earned once, through `badge_award.pending_review` when it relied on a `bulk_claim` record; a reversal leaving the counter below the level revokes it; a C-4 exclusion or a rule change does not; GMA-01 refuses a name containing "faxriy" or "почётный".
16. **AC-16 (BR-16, BR-17)** Given `awarded`, the title shows publicly only as a text label while the opt-in is on and the account is not suspended, banned, pending deletion or deceased, never as the official badge, and counters never show publicly; M15 roles see the BR-17 fields without estimate or edit control, audited; `centre_inventory` cannot open S5.
17. **AC-17 (BR-19, E-16)** Given `application_ready` with c = T and the completing record flagged `excluded_from_counts` before the donor is told, then S1, S4, the export and the support view still show c = T and "Threshold reached", nothing is sent, and a registrar's S5 shows T − 1 without a marker; once DPR-02 shows `donor_status.permanently_deferred`, S1 shows "In progress" and the record under "Not counted. Your centre can explain.", with no notice, note or event.
18. **AC-18 (BR-18, E-26, E-27, E-30)** Merging two `awarded` accounts keeps the earlier record and tasks differing references; when only the merged-away account is `awarded`, the survivor shows `awarded` with the moved record and the later open claim is cancelled; reversing that merge returns the record and tasks a `platform_moderator`; a deletion request with an open claim lets the decision notice go, and execution removes tracker, claims, files and award record.
19. **AC-19 (BR-20, E-10)** With Telegram blocked the notice goes by SMS in GSM-7 Latin without amounts; to a `phone_verification.dormant` number nothing is sent until re-verification; every bot message carries the official-handle footer; a notice due at 23:30 leaves at `quiet_hours.end_time`.
20. **AC-20 (BR-5, E-3, E-11, E-29, E-32)** A bulk claim changes S1 at once while path badges wait in `badge_award.pending_review`; a failed upload creates no claim and names the file; a failed recomputation shows "Updating" and sends nothing; an offline-recorded donation counts only after sync; with the Blood Center Portal unavailable no desk decision can be recorded.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-54 (proposed OD row) | BR-1, BR-2, BR-4 | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | Ministry of Health | `recognition.faxriy.mixed_counting`; SHD-03 families; the CNF-54 note |
| CNF-55 | BR-15 | Not issued by Bedonor until confirmed; path badges only | Ministry of Health | GAM-04 (V1) |
| `OD-03` | BR-3 | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Fixed by law (CFG-03 BR-2); `paid` flag kept |
| `OD-04` | BR-1 | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry |
| `OD-02` | BR-1 | They are free donations and count; flagged for review | Ministry / RBTC | `replacement` flag kept |
| `OD-09` | BR-3; section 10 | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | The immune line depends only on the consent state |
| `OD-14` | Section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| OI-06 | BR-11 | Section 16.5 | SHD-05, DNR-08, GMA-08, DNR-07 with PRV-04 | Reused `donation.*` timers |
| OI-15 | Nomination (V1) | 1 April; section 16.10 | Ministry of Health through GMA-04 | `faxriy_progress.nomination_cutoff` |
| OI-18 | BR-6 | Level 1 (rule C-5; section 8.4) | ACC-03 and ACC-07 | Read from ACC-03 |
| OI-19 | BR-2 | One count (rule C-3); Faxriy treatment under CNF-54 | GAM-02, GAM-06 | Confirmed here pending CNF-54 |
| OI-20 | BR-1, BR-19 | Rule C-4 | RBTC and Ministry of Health (CNF-53, CNF-54) | Recomputation behind the BR-19 hold |

1. **Q-1 Claim status.** [02] has no machine for title claims. Recommended: an attribute of the GMA-08 or DNR-08 item, as GMA-08 treats its work statuses. Owner: lead product manager with the owner of [02].
2. **Q-2 Award recorded in error.** `awarded` has no exit. Recommended: a correction transition back to `in_progress` or `application_ready` with a CFG-07 `record_change` reason, by `platform_moderator` with a second approver; it also resolves merge reversals (BR-18) and removed bindings (BR-6). Owner: owner of [02] with the Ministry of Health.
3. **Q-3 Drops other than reversals.** Recommended: [02 §12.4] words the trigger of `application_ready → in_progress` as "the counter drops below its threshold" for every C-7 cause and C-4, and an act's transitional rule applies through CFG-03 effective dates. Owner: owner of [02]; Ministry of Health.
4. **Q-4 Award certificate.** Its layout, whether orders are publicly checkable and whether titles predate Resolution 202 are (unverified). Recommended: name and award year required, order data optional, years from 2002. Owner: Ministry of Health.
5. **Q-5 Claim timers.** Recommended: reuse `donation.verification_sla_working_days`, `donation.resubmit_window_days` and `donation.max_resubmissions`. Owner: DNR-08 and GMA-08.
6. **Q-6 Reason codes.** CFG-07's `evidence_review` family already holds `not_title_certificate`, used here. Missing: a code for a claim cancelled because the title was recorded through another route. Recommended: add `title_recorded_elsewhere` (sys). Owner: CFG-07.
7. **Q-7 Health-data consent withdrawn.** Recommended: counting continues, since counters state no health status, and the immune line folds into paid plasma, unless PRV-01 rules otherwise. Owner: PRV-01 with legal.
8. **Q-8 Nomination at MVP and message budget.** Who nominates under Resolution 202 item 2 is (unverified) for regional stations, and CFG-03 E-17 budgets post-change messages while [02 §12.4] makes the readiness notice transactional. Recommended: no MVP list beyond the DNR-09 chip and the DPR-04 export; entries T, drops B; CFG-03 E-17 aligned. Owner: Ministry of Health with the RBTC; CFG-03.
9. **Q-9 Silent exclusion.** [02 §7.5] C-4 recomputes at once but does not say what the donor sees before the centre tells them. Recommended: the BR-19 hold, as GAM-02 BR-9 and GMA-01 BR-15 already apply; GAM-07 BR-8 aligned to it; GMA-04 silent on such drops while the hold lasts. Owner: owner of [02] with PRV-02, GAM-07 and GMA-04.
10. **Q-10 Merges and award records.** [02 §12.4] names no merge trigger for `→ awarded`. Recommended: `system` commits `→ awarded` on a survivor that receives a verified award record through a merge (BR-18), Q-2's correction covering a reversal. Owner: owner of [02] with USR-02.
11. **Q-11 Desk deciders and the second person.** [02 §12.4] names only `centre_registrar` at the desk. Recommended: `centre_registrar` or `centre_admin` decides (M27) and another M27 holder of the centre confirms an acceptance (BR-12), mirroring GMA-08 BR-17; DNR-08 shows the confirmation step. Owner: owner of [02] with DNR-08 and ACC-07.
