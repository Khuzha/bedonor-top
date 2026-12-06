# GAM-04 — Milestone awards and physical recognition

| Field | Value |
|---|---|
| Feature ID | GAM-04 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Recognition and Gamification (GAM) |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-05, GMA-02, RPT-03 |
| Related | GAM-01, GAM-02, GAM-03, GAM-06, GMA-03, PUB-10, GRW-08, DPR-02, DPR-09, DNR-01, DNR-09, RSP-06, CTR-05, ONB-05, CFG-05, CFG-06, CFG-07, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, ACC-03, ACC-06, USR-02, USR-04, USR-06, USR-09, LCY-01, PRV-01, PRV-03; V2: GMA-05 |

## 1. Summary

GAM-04 turns counted donations into milestone awards [00 §2.9 Milestone]. At each milestone of the award ladder configured in GMA-02 the donor at once receives a certificate with a verification code (PUB-10) and, at most milestones, a physical item (commemorative pin, milestone card or commemorative medal) collected at a centre, posted, or presented at a ceremony [00 §2.9 Physical award]. GAM-04 owns the `milestone_award` machine [02 §12.5] and its donor side: earning, the delivery choice, the mailing address, the souvenir rule, opt-out, revocation, screens and messages; staff hand over, post and present through RPT-03. It serves donors such as [00 P2] whose years of giving leave no tangible trace. Reference services do the same: NHS Give Blood posts cards, certificates and medals with an opt-out (research: nhs-give-blood §2.12), Canadian Blood Services hands pins over at centres (national-services §2.2), DonorSearch posts one souvenir a year (donorsearch §2.12) and Türk Kızılay presents medals from 14 June (national-services §2.5); symbolic awards work best when public, while cash backfires (gamification §4.3). Bedonor adds four guarantees: only records that [02 §7.5] admits count; certificates are withdrawn when their basis fails; no item has cash value or resembles a state award; and "regular" and "Faxriy" stay with the legal statuses of GAM-07 and GAM-06 (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21).

## 2. Goals and non-goals

**Goals**

- G-1 Correct: a weekly audit finds no live award above the donor's count and no valid certificate of a revoked award.
- G-2 Delivered: at least 80% of awards entering `milestone_award.to_collect` are delivered within `milestone_award.collect_window_days`; at most 10% expire (with RPT-03 G2).
- G-3 Responsive: a median of 7 days or less from the milestone notice to a delivery choice.
- G-4 Private: no mailing address outlives its delivery; no award text uses a reserved word (BR-22).
- G-5 Motivating (tracked, not attributed alone): return within 12 months after a milestone against donors one donation short of it (ANA-02).

**Non-goals:** tiers (GAM-02); badges, including the path badges of [01 §12.3] (GAM-03, GAM-06 BR-15); Faxriy progress and nomination (GAM-06, RPT-03, GMA-04); centre lists, hand-over checks, posting and ceremonies (RPT-03); the ladder editor (GMA-02); share cards (GRW-08); verification pages (PUB-10); honour lists (CTR-04; PUB-09, V2); stock and central fulfilment (GMA-05, V2); partner offers (GRW-06); the degree certificates of Presidential Resolution PP-348 (09.08.2022) App. 1 item 11.3 unless CNF-55 is confirmed; any payment ([01 §13] R-BEN-01).

## 3. Users and roles

| Role | In GAM-04 |
|---|---|
| `donor` [00 P2] | Own awards, certificates, choices, address and setting ([00 §4.6 M09], own; Q-9) |
| `family_proxy` (V1) | The same for a dependant (DPR-09) |
| `centre_registrar`, `centre_coordinator`, `centre_admin` [00 P6, P8] | Hand over, post, present and record desk choices in RPT-03 ([00 §4.6 M37] and note); never their own award ([00 §4.7 SG-2]) |
| Centre roles with [00 §4.6 M15] | Read awards (DNR-09 BR-16) |
| `support_agent` [00 P10] | Reads, resends notices, records a collection choice on the donor's behalf (BR-25) |
| `platform_admin` [00 P9] | Award ladder in GMA-02 ([00 §4.6 M52]); restores an award revoked in error |
| `platform_moderator` [00 P10] | Decides records held for anti-gaming review (GMA-03; [00 §4.6 M53]) |
| `guest` | Reads the ladder explainer (PUB-02) |
| `system` | Earns, queues, releases, expires and revokes ([02 §1.6] R-10) |

## 4. User stories

1. As a donor [00 P2], I want to see my next milestone and its item, so that each donation feels counted.
2. As a donor, I want to collect my pin at my centre or receive it by post, so that I need no extra trip.
3. As a donor who wants no objects, I want certificates only.
4. As a donor whose old certificates were verified at once, I want each milestone recognised and to know when items come.
5. As a registrar [00 P6], I want a donor who just reached a milestone to leave with the item.
6. As a platform administrator [00 P9], I want awards withdrawn when their count fails, without recalling objects or saying why.
7. Unhappy paths: returned parcels, uncollected items, suspension or death, centre closure, repeated "not received" reports.

## 5. How it works

### 5.1 Entry points

- Home card (DPR-02): "Award waiting: choose how to receive it", "ITEM ready at CENTRE".
- "My awards" (Mukofotlarim / Мои награды) on the web and in the mini app (BOT-04); buttons of the milestone notice (BOT-02); "Physical items" in profile settings.
- Desk banner and lists (RPT-03); the explainer article for guests (PUB-02).

### 5.2 Main flow

1. A donation is recorded (DNR-04) or a past one verified (DNR-08, GMA-08, DNR-07): `donation.verified` (SHD-05).
2. `system` recomputes the count and, at a milestone, creates the award in `milestone_award.earned` (BR-1 to BR-4).
3. At identity level 1 and without held records, PUB-10 issues the certificate (BR-5, BR-6, BR-8).
4. The souvenir rule gives the award the offer or queues it (BR-10); a digital-only award ends here.
5. The milestone notice goes (BR-20); the donor chooses collection, post, the item's ceremony, or no item (BR-9).
6. Collection: `milestone_award: earned → to_collect`; at check-in the desk checks identity and hands over: `to_collect → delivered` (RPT-03 BR-4).
7. Post: the centre posts to the donor's address (`→ mailed`); receipt or the mail window gives `mailed → delivered` and deletes the address (BR-12).
8. Ceremony: RPT-03 lists (`earned → ceremony_listed`) and presents (`ceremony_listed → delivered`).

### 5.3 Alternative flows

- **At the visit:** the registrar records "Take it now" (RPT-03 BR-3); the notice confirms the hand-over and no "ready" notice goes.
- **Several milestones at once; history from before the ladder:** BR-10, BR-4.
- **Level 0 or held records:** "Add your PINFL and document" or "Being checked" (BR-5, BR-6).
- **Return or "Not received":** the item waits at the centre (BR-12).
- **Ceremony item without a ceremony; "Certificates only"; region without items; dependant:** BR-9, BR-14, BR-23, BR-24.
- **Correction:** BR-15 to BR-17.

### 5.4 States and transitions

GAM-04 owns `milestone_award` [02 §12.5] and uses its states and transitions unchanged ([00 §5.5] RF-3).

| State | Meaning in GAM-04 | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `milestone_award.earned` | Created at the milestone; holds the offer, or is digital-only and final | → `to_collect`, `mailed`, `ceremony_listed`, `queued`, `opted_out`, `revoked` | `system`, `donor`, `centre_coordinator`; `centre_registrar` on-behalf | Certificate; milestone notice; share card (GRW-08) |
| `milestone_award.queued` | Waits for the next souvenir period | → `earned` (highest, at period start), `opted_out`, `revoked` | `system`, `donor` | Release notice |
| `milestone_award.to_collect` | At the handling centre; window runs | → `delivered`, `mailed`, `expired`, `revoked` | `centre_registrar`, `centre_coordinator`, `donor`, `system` | Ready notice, reminder, desk banner |
| `milestone_award.mailed` | Posted | → `delivered`, `to_collect` | `centre_coordinator`, `platform_admin`, `donor`, `system` | Posted notice |
| `milestone_award.ceremony_listed` | On an RPT-03 ceremony list | → `delivered`, `to_collect` | `centre_coordinator`, `centre_admin`, `system` | Invitation (RPT-03) |
| `milestone_award.delivered` | Item received | → `revoked` | Staff, `donor`, `system` | Address deleted |
| `milestone_award.opted_out` | Item declined; certificate kept | None | `donor` | — |
| `milestone_award.expired` | Not collected in time; certificate kept | None | `system` | Item back to stock |
| `milestone_award.revoked` | Basis lost (BR-15) | → previous state (BR-17) | `system`, `platform_admin` | Certificate revoked; line in the SHD-05 or USR-02 notice |

Holds (`awaiting_identity`, `records_under_review`, `account_restricted`, `deceased`, `items_unavailable`), `revocation_pending`, the method and the handling centre are attributes, not states.

### 5.5 Screens and key UI elements

- **S1 My awards:** "N counted donations; M more to MILESTONE" (hidden once `donor_status.permanently_deferred` is shown or at `donor_status.age_limit_reached` [02 §8.1]); the ladder with item pictures; awards with state chip and next action; the souvenir rule in one line; GAM-02's "What counts"; the note "Bedonor recognition: not a state award, not the Faxriy donor title, not a PP-348 certificate". Empty: "Your first award comes at MILESTONE counted donations." Failure: "We could not load your awards. Your donations are safe." with "Try again".
- **S2 Award:** milestone, reached date, certificate ("Download", "Other language", "Share"), item, status and the actions the state allows ("Change centre", "Send by post instead", "I received it", "Not received", "No physical item"); hold labels without reasons.
- **S3 Delivery choice:** allowed methods (BR-9); centres with address, landmark and hours, own region first; address form (section 7 B); "No physical item" for this or all items.
- **S4 Setting:** "Offer me items" (default) or "Certificates only".
- Stale actions show "This is no longer possible" with the current status ([02 R-4]).

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: awards, progress, ladder | Complete | Handoff → mini app (BOT-02) | Complete | None | Assisted (DNR-09) |
| Identification; identity level 1 (BR-5) | Complete (ACC-01, ACC-02, ACC-03) | Complete (linked chat, BOT-01); Handoff → mini app for ACC-03 | Complete (launch data, BOT-04) | None | Assisted (QR card or document, RPT-03 BR-4) |
| Choose collection | Complete | Partial: proposed centre only; Handoff → mini app for another | Complete | Notify (link) | Assisted ("Take it now") |
| Choose post, enter address | Complete | Handoff → mini app | Complete | Notify (link) | None (donor only) |
| Ceremony status and answer | Complete | Complete (RPT-03 buttons) | Complete | Notify (link) | Assisted (RPT-03 BR-11) |
| Decline an item; "Certificates only" | Complete | Handoff → mini app | Complete | None | None |
| Certificate and share card | Complete (GRW-08) | Partial: PDF sent to the linked chat; card through GRW-08 | Complete | None | Assisted (print, RPT-03 S2) |
| Confirm receipt; "Not received" | Complete | Complete (buttons) | Complete | Notify (link) | Assisted (support by phone) |
| Recovery: award held, changed, revoked | Complete | Complete (current status) | Complete | Notify | Assisted |

## 6. Business rules

**Earning and certificate**

- **BR-1 Count.** One per record that [02 §7.5] admits for tiers and donation-count badges, never weighted ([02 §7.5] C-3), since certificates state a number: free replacement donations count (`OD-02` default); paid ones (`OD-03` default, [01 §12.4]) and those at facilities CTR-05 excludes (`OD-04`) do not. Every identity level counts.
- **BR-2 Earning.** On every ledger change `system` at once creates one award per donor and milestone reached, in `milestone_award.earned` ([02 §12.5.2] invariants 1-2; [02 §1.6] R-4, R-10). "Reached on" is the collection date of the crossing record: the record that brings the count, in collection-date order ([02 §7.5] C-2), to the milestone.
- **BR-3 Ladder versions.** The item is set by the version in force on the crossing record's collection date and never changes. A milestone added later is awarded only for crossings from its effective date; a removed one creates no new awards.
- **BR-4 Earlier milestones.** A milestone crossed before the first version containing it took effect earns the certificate only, except the donor's highest such milestone at creation, which also earns its item (Q-3).
- **BR-5 Identity.** Below identity level 1, or in `identity_level.under_review`, the award shows "Add your PINFL and document" (ACC-03) and offers no certificate or delivery (PR-1 [00 §6.2]).
- **BR-6 Review hold.** While the count without records held under GMA-03 BR-19 is below the milestone, the award shows "Being checked" and nothing is issued, offered, shared or sent until GMA-03 BR-21 clears them.
- **BR-7 Silent exclusion.** An exclusion under [02 §7.5] C-4 never revokes, holds or changes an award and sends nothing; shown progress does not fall before the permanent deferral is shown (as GAM-02 BR-9).
- **BR-8 Certificate.** A PUB-10 "Milestone certificate" (Q-9) with a verification code, issued by the platform: full name as Familiya Ism Otasining ismi [03 §8], milestone, issue date and "Bedonor recognition: not a state award, not the Faxriy donor title, not a PP-348 certificate" (CNF-55); never a blood group, donation date, centre or medical data. Other languages keep the code; a name change allows a re-issue with a new code, the old one showing "superseded"; a revoked one verifies as "revoked" without a reason.

**Delivery**

- **BR-9 Methods.** Those GMA-02 allows for the item: collection; post, where the handling centre posts (proposed ONB-05 setting "Posts milestone items") and BR-12 permits; a ceremony. A ceremony-only item fixes the method; if it misses that year's award-day ceremony (`recognition.faxriy.award_day` [01 §12.2]) and allows "collect after the award day" (seeded on), collection opens the next day (RPT-03 Q-5).
- **BR-10 Souvenir rule.** Per `milestone_award.souvenir_period`, at most one award per donor first enters `to_collect`, `mailed` or `ceremony_listed`. Of the awards with an item awaiting a method, only the highest holds the offer in `earned`, and the offer moves up only while its holder has no chosen method; the others are `queued`, including all but the highest of several created at once ([02 §12.5.2] invariant 1). At 00:00 on a period's first day the highest queued award moves to `earned`. Queued items may be declined; digital-only awards never queue.
- **BR-11 Collection.** The picker lists `centre.active` centres counting recognition (CTR-05) with items enabled (BR-23), proposing RPT-03 BR-1's handling centre. `earned → to_collect` starts `milestone_award.collect_window_days`, with a reminder `milestone_award.collect_reminder_days` before its end, then `→ expired` (item restocked, certificate kept). A change of centre keeps the window, each centre handing over from its own stock; a pending post choice suspends reminder and expiry.
- **BR-12 Post.** Addresses in Uzbekistan only, entered by the donor under a purpose-bound consent (PRA-01); the handling centre posts (RPT-03 BR-6). "I received it", or no report within `milestone_award.mail_window_days` of posting, gives `mailed → delivered`; one "Not received" per award within the window, or a return (RPT-03 BR-8), gives `mailed → to_collect`. An award is posted at most `milestone_award.max_mailings_count` times, and post is withdrawn from a donor after `milestone_award.not_received_limit_count` reports. The address is deleted at delivery, return, report, any other end of the award and account deletion ([02 §12.5.2] invariant 4).
- **BR-13 Ceremony.** RPT-03 lists, invites and marks; a decline or absence returns the award to `to_collect` (RPT-03 BR-11, BR-14).
- **BR-14 Opt-out.** Confirmed "No physical item" moves `earned` or `queued` to `opted_out`. "Certificates only" does the same as a standing instruction for later awards at creation and for current `earned` and `queued` ones, never for awards in delivery; switching back affects later awards only. Certificates stay.

**Revocation and cascades**

- **BR-15 Revocation.** When a reversal, merge recomputation or false-evidence finding drops the count below a milestone, an award in `earned`, `queued`, `to_collect` or `delivered` moves to `revoked` with a CFG-07 `recognition_change` code (Q-7): certificate revoked, undelivered item restocked, delivered item never recalled, share links "no longer valid" (GRW-08). One neutral line rides in the SHD-05 or USR-02 notice; GAM-04 sends nothing itself (as GAM-02 BR-14).
- **BR-16 In transit.** [02 §12.5] has no exit to `revoked` from `mailed` or `ceremony_listed` (Q-1): the certificate is revoked at once with `revocation_pending`; a ceremony entry leaves by `ceremony_listed → to_collect` (code `basis_no_longer_holds`) and is revoked in the same commit; a mailed award is revoked on reaching `delivered` or `to_collect`.
- **BR-17 Restoration.** When the count reaches a revoked award's milestone again (merge reversal, corrected re-entry, later records), `system` returns it to its previous state with a new certificate and no message, `to_collect` with a new window, `earned` re-checked under BR-10 (Q-2); no line goes into an SHD-05 notice not yet sent. `platform_admin` may restore an award revoked in error, with a reason.
- **BR-18 Account cascades** ([02 §15.2]). Suspended or banned: no choice, hand-over, posting or presentation (RPT-03 BR-5; [02 §12.5.2] invariant 5), messages withheld, one summary afterwards. Deleted: awards, addresses and setting removed; certificates follow ACC-06. Deceased (V1): nothing sent or handed over; certificates stay obtainable by the family through USR-09 (Q-8). Merged: of two awards for one milestone the one further along (delivered, mailed, ceremony listed, to collect, earned, queued; then the earlier) survives and the other is revoked.
- **BR-19 Timers and centres.** Windows pause during a hold and resume with the remaining days (RPT-03 Q-4; Q-4). When a handling centre is suspended or closed ([02 §15.4]), its waiting donors choose again and the window restarts on the new choice.

**Messages and scope**

- **BR-20 Messages.** All `personal` and transactional ([02 §12.5]), sent between `quiet_hours.end_time` and `quiet_hours.start_time`, and after the LCY-01 thank-you for today's donation (LCY-01 BR-4). One notice covers a ledger change's awards and carries the GAM-02 and GAM-03 lines for it, which those features then omit (Q-6). Never a request to donate, a blood group, deferral or result.
- **BR-21 Privacy.** Awards are private (DPR-08); the only public traces are donor-made share cards (GRW-08) and consented ceremony or honour lists (RPT-03 BR-16).
- **BR-22 Names, design, value.** A ladder version applies only without the reserved words of GAM-02 BR-12 ([01 §12.3]), state emblems, likenesses of the official badge (Cabinet Resolution 202 (23.07.2014) item 5 and App. 2) or items of cash value ([02 §12.5.2] invariant 3); otherwise the previous version stays. Copy says delivery is free and Bedonor never asks for payment (SAF-01).
- **BR-23 Flags.** Proposed CFG-06 flags (Q-7): "Milestone awards" per region hides every surface and message while awards are still created ([02 §1.6] R-7); "Physical milestone items" per region stays off until stocked, the award waiting in `earned` with "Items are not yet available in your region"; enabling applies BR-10 silently.
- **BR-24 Dependants (V1).** Awards follow the dependant's ledger ([02 §7.5] C-11); the proxy receives, chooses and collects with their own document (RPT-03 BR-4); the certificate names the dependant.
- **BR-25 On-behalf.** Staff and support may record a collection choice or ceremony answer given in person or by phone, marked on-behalf ([00 §4.7 SG-9]); only the donor enters an address, declines an item or changes the setting.

| Parameter or setting | Default | Who can change |
|---|---|---|
| `milestone_award.souvenir_period`, `milestone_award.collect_window_days`, `milestone_award.collect_reminder_days`, `milestone_award.mail_window_days` | [02 §16.10] | `platform_admin` through GMA-02 ([00 §4.6 M52]) |
| `milestone_award.max_mailings_count`, `milestone_award.not_received_limit_count` (proposed) | 2; 2 | Same |
| `milestone_award.posting_due_working_days` (read; proposed in RPT-03) | 10 working days | `platform_admin`; `centre_admin` may lower it (ONB-05) |
| Award ladder: milestones, items, methods, ceremony-only, "collect after the award day", "posted centrally", names, images | Seeded version 1 (section 7 D) | `platform_admin` in GMA-02 |
| `quiet_hours.start_time`, `quiet_hours.end_time` (read) | CFG-05 seed | `platform_admin` (CFG-05) |
| CFG-06 "Milestone awards", "Physical milestone items" (proposed, per region) | On with V1 in the region; items off until stocked | `platform_admin` (CFG-06) |
| ONB-05 "Posts milestone items" (proposed) | On | `centre_admin` |

Proposed parameters go to the owner of [02 §16.10] under OI-14 ([00 §5.5] RF-2). Seeded data assumed: GMA-02 ladder version 1 (section 7 D), the CFG-07 codes of Q-7 and the CFG-03 calendar.

## 7. Data

**A. Award** (personal data; seen by the donor or proxy, the handling centre's lists, M15 roles, support and platform roles)

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Milestone; ladder version | Integer; reference | Yes | GMA-02 | One award per donor and milestone |
| Item set | Enumeration | Yes | `certificate_only`, or certificate plus `pin`, `milestone_card` or `medal` (a state certificate if CNF-55 is confirmed) | Fixed at creation |
| State; attributes | `milestone_award` state; holds, `revocation_pending`, earlier-milestone flag | Yes | Section 5.4 | Holds shown as labels only |
| Reached on; earned at; crossing record | Date; date-time; reference | Yes | Asia/Tashkent; BR-2 | Record reference internal |
| Method; chosen at, by, channel | Enumeration; time; actor | When chosen | `collect`, `mail`, `ceremony`; `donor`, on-behalf, `standing_preference` | Audited |
| Handling centre; site | References | With a method | BR-11; RPT-03 BR-1 | Staff of that centre |
| Collect deadline; paused days; postings; "Not received" date | Date; integers; date | As applicable | BR-11, BR-12, BR-19 | Donor and centre |
| Certificate | PUB-10 reference, code, status | At level 1 without hold | BR-8 | Code public; content personal |
| Revocation | CFG-07 code; date | On `revoked` | Internal-only codes show the generic text | Donor, staff |

**B. Mailing address** (ordinary personal data, held only while needed; the addressee is the donor's DPR-01 name, read-only)

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Region; district; mahalla | SHD-01 codes | Region, district | Codes in force [03 §7] | PII |
| Street; house; flat | Text | Street, house | 2-100; 1-10; 1-10 characters; script as typed | PII |
| Postal code | Digits | No | 6 digits (unverified format) | PII |
| Landmark (mo'ljal) | Text | No | Up to 100 characters | PII |
| Phone on the label | Yes or no | Yes | Default yes; verified number only | PII |
| Consent | Text version; time | Yes | PRA-01 | Audited |

Shown in full only to the handling centre's `centre_coordinator` on the posting screen (RPT-03 BR-7), masked to the donor after entry.

**C. Setting:** "Physical items", `offer` (default) or `certificates_only`, with time and channel of change.

**D. Seeded award ladder, GMA-02 version 1 (proposed, Q-5)**

| Milestone | Item (working name) | Methods | Note |
|---|---|---|---|
| 10, 20, 30 | Commemorative pin "10", "20", "30" | Collection, post | Slots for PP-348 degree certificates if CNF-55 is confirmed |
| 50, 75 | Milestone card "50", "75" (printed, not personalised) | Collection, post | — |
| 100, 150, 200 | Commemorative medal "100", "150", "200" | Ceremony; collection after the award day | — |

Every milestone carries the certificate; none sits at the Faxriy thresholds (`recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count` [01 §12.2]); one ladder for all sexes, no weights; "posted centrally" off until GMA-05 (V2). Other reference data: SHD-05 records and flags, GMA-03 holds, CTR-05, ONB-03, ONB-05, RSP-06, SHD-01, CFG-03, CFG-06, CFG-07, LOC-03.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two ledger changes cross one milestone at once | One award ([02 R-4]) |
| E-2 | History collected after the ladder's start crosses several milestones | Each recorded; highest offered, rest queued (BR-10) |
| E-3 | History collected before the ladder existed | Certificates for each; item for the highest only (BR-4) |
| E-4 | Crossing records held for review, then found false | "Being checked", then revoked with the SHD-05 line only (BR-6, BR-15) |
| E-5 | A reversal leaves the count at or above the milestone | Award stands; "reached on" recomputed |
| E-6 | Reversal while the item is posted or ceremony-listed | BR-16 |
| E-7 | Reversal and corrected re-entry minutes apart | Restored silently with a new certificate (BR-17) |
| E-8 | Milestone donation later excluded (C-4) | Nothing changes or is sent (BR-7) |
| E-9 | A higher milestone earned before the lower one's choice | Higher holds the offer, lower queued (BR-10) |
| E-10 | Offer holder declined while others are queued | They wait for the next period (BR-10) |
| E-11 | The donor never chooses | Offer stays; home card and desk prompt (RPT-03 BR-3); no timer |
| E-12 | Item out of stock | No state change; staff tell the donor (RPT-03 E-5) |
| E-13 | Parcel returned, or reported missing then arriving | `to_collect`, address deleted; a late parcel is restocked (RPT-03 E-6) |
| E-14 | Repeated "Not received" reports | Limits of BR-12 |
| E-15 | Donor abroad or moved | Post within Uzbekistan only; any centre may be chosen; the window may expire |
| E-16 | Ceremony-only item, no ceremony held | Collection after the award day (BR-9) |
| E-17 | Post chosen while the desk hands over | First commit wins; the other sees the current status |
| E-18 | Suspension, ban, death, deletion, merge | BR-18 |
| E-19 | Handling centre suspended or closed | BR-19 |
| E-20 | No Telegram link; dormant or foreign-marked number | SMS with a link; nothing to dormant or foreign-marked numbers ([00 §5.1] MS-5); inbox and home card keep the award |
| E-21 | Surname changed | Re-issue on request (BR-8) |
| E-22 | Someone offers to "deliver your medal" for a fee | Copy says delivery is free; reports go to SAF-02 (BR-22) |
| E-23 | Foreign donor keyed on a document; staff member as donor | Same rules at level 1; colleagues hand over ([00 §4.7 SG-2]) |
| E-24 | Certificate render fails | Award stands; "Certificate is being prepared"; retried; never an empty document |

**Offline and low-literacy** ([00 §5.2])

- **OL-1 No connection:** the desk hands over from its printed list after a QR or document check (RPT-03 section 8); a downloaded certificate needs no connection.
- **OL-2 No smartphone:** "Take it now" with a printed certificate (RPT-03 BR-3, S2); ceremony answers by phone; support records a collection choice (BR-25); proxies from V1 (DPR-09).
- **OL-3 Shared phone:** messages name only milestone and item; the address is masked; "My awards" sits behind sign-in and PIN (ACC-05).
- **OL-4 Low literacy:** item pictures with words, digits for counts, one action per message, help at the desk, voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru, plus Karakalpak and donor English (V1, LOC-04); certificates in each; SMS in GSM-7 Latin.
- **OL-6 Data cost:** S1 loads text and small cached icons first; PDFs and share images only on request (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Milestone reached | Award released under BR-5 and BR-6 | Donor; proxy (V1) | `personal` | T | Bot with "Collect at CENTRE", "Other options", "Certificate" (BOT-02); SMS fallback with link; inbox (NTF-04) | Milestone, item and options, or "item from DATE", or "certificate only"; GAM-02 and GAM-03 lines (BR-20) |
| Identity needed | Award created below level 1 | Donor | `personal` | T | Same | "Add your PINFL and document" |
| Item available | `queued → earned` | Donor | `personal` | T | Same | `quiet_hours.end_time` on the period's first working day (CFG-03) |
| Ready to collect | `→ to_collect` | Donor | `personal` | T | Same | Centre, address, landmark, hours, what to bring, deadline; skipped if handed over in the same visit |
| Collect reminder | `milestone_award.collect_reminder_days` before the deadline | Donor | `personal` | T | Same | "Send by post instead" where allowed |
| Posted | `→ mailed` | Donor | `personal` | T | Same | Posting and expected dates; "I received it", "Not received" |
| Back at the centre | `mailed → to_collect` | Donor | `personal` | T | Same | Centre and deadline |
| Withdrawal line | `→ milestone_award.revoked`; BR-16 | Donor | `personal` | T | Inside the SHD-05 or USR-02 notice | "Your award for N donations is no longer valid after a record correction on DATE" |
| Awards waiting | Sanction ended with awards earned meanwhile | Donor | `personal` | T | As the first row | One summary |
| Ceremony messages | RPT-03 | Donor | `personal` | T | RPT-03 | For completeness |

`delivered`, `opted_out` and `expired` send nothing ([02 §12.5]). Messages follow the donor's language and script with the official-handle footer, SMS in GSM-7 Latin without health terms on the platform SMS line (CFG-05 BR-25); [00 §5.1] MS-1 to MS-8 apply and cascades override them (MS-6).

**Calls:** SHD-05, GMA-02, GMA-03, PUB-10, GRW-08, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, RSP-06, CTR-05, CFG-05, CFG-06, CFG-07, SHD-01, LOC-02, LOC-03, ACC-03, PRV-01, PRV-03. **Called by:** RPT-03 (centre transitions), DPR-02, DNR-01, DNR-09 (displays), USR-02, USR-04, USR-09, ACC-06 (cascades), PUB-09 (milestone values); GMA-05 from V2.

## 10. Permissions and privacy

| Data or action | `donor` | `family_proxy` (V1) | Centre roles | `support_agent` | `platform_admin` | Public |
|---|---|---|---|---|---|---|
| Awards, states, certificate | Own: read and act | Dependant's | Handling centre lists (RPT-03 BR-2); M15 read (DNR-09) | Read; resend; on-behalf collection choice | Read; restore after an error | Nothing (BR-21) |
| Mailing address | Enter; masked view; delete before posting | Dependant's | Handling centre's `centre_coordinator`, posting screen only | No | No | No |
| Setting | Own | Dependant's | Read | Read | — | — |

- **Data classes:** awards are personal data derived from donation records, which are health data and special data under Personal Data Law ZRU-547 (2019) Art. 25; an award discloses only a count. The address is ordinary personal data.
- **Legal basis** ([00 §5.4] LC-8): the platform operates recognition (`OD-14` default) on the donor's consent (PRV-01); donation records reach it under the first visit's health-data consent (form per `OD-09`), whose purposes must name recognition (PRA-01, as GAM-02 requires). The address rests on a separate consent at the post choice naming the postal operator; whether the label is a transfer needing the notice of ZRU-547 Art. 31 is for legal (Q-10). Publication rests only on the donor's own acts (BR-21).
- **Confidentiality** (Health Law 265-I Art. 45; PRV-02): no award text or state implies a deferral, result or exclusion (BR-7, BR-15).
- **Retention:** awards and certificates live with the account and follow [02 §15.2] on deletion; addresses end under BR-12; PRV-04 schedules apply from V1.
- **Audit** (PRV-03): earning, holds, offers, queueing, choices with actor and channel, address entry, views and deletion, opt-outs, revocations, restorations, re-issues, staff and support reads.

## 11. Localization and regional notes

| English | uz-Latn (working, unverified) | ru (working) |
|---|---|---|
| Milestone award; certificate | marra mukofoti; marra sertifikati | награда за рубеж; сертификат за рубеж |
| Commemorative pin; card; medal | esdalik znachogi; esdalik kartochkasi; esdalik medali | памятный значок; памятная карточка; памятная медаль |
| Certificates only | Faqat sertifikat | Только сертификаты |

- "Esdalik" (commemorative) marks every item as a keepsake; never "ko'krak nishoni" (the state badge's form), "orden", "unvon", "faxriy" or "почётный"; "nishon" stays the virtual badge [00 §2.9 Badge]. Final strings go through LOC-03 and CFG-04.
- Certificates write Familiya Ism Otasining ismi, messages the given name; previous surnames match for re-issue (LOC-02, [03 U10]).
- Labels follow viloyat, tuman or shahar, mahalla, street, house, flat and landmark in the script typed [03 §7].
- Dates DD.MM.YYYY, long form on certificates ("14-iyun, 2027-yil", "14 июня 2027 г.", [03 U11]); Asia/Tashkent time ([01 §1.4] R-DATE-01).
- Some donors prefer contact through family or female staff [03 U15]; ceremony invitations say a family member may come (RPT-03).

## 12. Analytics and success metrics

**Events:** `milestone_award_transition` (from, to, milestone, item, actor, channel), `award_offer_made` (new or released), `delivery_method_chosen` (method, days since offer, on-behalf), `award_hold_started` and `award_hold_ended`, `certificate_issued`, `certificate_downloaded` (language), `certificate_verified` (PUB-10), `not_received_reported`, `address_deleted` (trigger), `award_message` (sent, failed, withheld with reason).

**KPIs:** G-1 to G-5; opt-out rate by item (watched); returned parcels under 5 per 100 posted; award support contacts under 1 per 100 awards.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2; E-1)** Given 9 counted donations, when a free whole-blood donation is recorded, then within 60 seconds exactly one `milestone_award.earned` for 10 exists, "reached on" is its collection date, and a replay adds nothing.
2. **AC-2 (BR-1)** Given 9 counted records plus a paid, an under-collected, an autologous, a pending self-reported and a CTR-05-excluded donation, then no award exists; a free replacement donation then earns 10; a plasma tier weight of 2 leaves 10 plasma donations at a count of 10.
3. **AC-3 (BR-3)** Given a pin award, when a new version gives milestone 10 a card, then the award keeps the pin; when a version adds 40 effective 01.03.2028, then a donor already at 45 gets nothing for 40 and one crossing it on 05.03.2028 does.
4. **AC-4 (BR-4; E-3)** Given 35 counted donations all collected before the first version, when it takes effect, then 10, 20 and 30 are earned with certificates, only 30 with its pin, none queued.
5. **AC-5 (BR-5)** Given a level-0 account crossing 10, then the award shows "Add your PINFL and document" without certificate or method; at level 1 the certificate issues and the notice goes.
6. **AC-6 (BR-6; E-4)** Given held records without which the count is below 10, then "Being checked" shows and nothing is issued, offered, shared or sent; clearance releases it with one notice; a false-evidence reversal revokes it with only the SHD-05 line.
7. **AC-7 (BR-7; E-8)** Given the donation that reached 20 becomes `excluded_from_counts`, then award, certificate and delivery continue, nothing is sent and progress does not fall before the permanent deferral is shown.
8. **AC-8 (BR-8; E-21, E-24)** Given an issued certificate, then verification shows type, milestone, issue date, issuer and "valid" without a name, and the PDF has no blood group, donation date or centre; a Russian copy keeps the code; a re-issue after a surname change gives a new code and the old shows "superseded"; a failed render shows "Certificate is being prepared".
9. **AC-9 (BR-9; E-16)** Given a ceremony-only medal, then S3 offers only the centre, and once the award day passes without it listed, collection opens the next day; given a handling centre that does not post, then post is not offered.
10. **AC-10 (BR-10; E-2)** Given a pin delivered on 10.03.2027, when 20 is earned on 20.09.2027, then it is `queued` with "Item from 01.01.2028", becomes `earned` at 00:00 on 01.01.2028 and is notified at `quiet_hours.end_time` on the first working day; of three queued awards only the highest is released; one verification crossing 50 and 75 offers 75 and queues 50.
11. **AC-11 (BR-10; E-9, E-10)** Given 10 offered without a method, when 20 is earned, then 20 holds the offer and 10 is queued; if 10 had a method, then 20 is queued; when the holder is declined, then queued awards wait for the next period.
12. **AC-12 (BR-11)** Given the donor picks centre B, then `→ to_collect` at B with the deadline `milestone_award.collect_window_days` ahead, a reminder `milestone_award.collect_reminder_days` before it and `expired` after it, certificate kept; moving to centre C keeps the deadline; a pending post choice blocks expiry.
13. **AC-13 (BR-12; E-15)** Given an address abroad or without street or house, then it is refused; given a valid one, then the award appears for posting; posting commits `→ mailed`; "I received it", or `milestone_award.mail_window_days` without a report, commits `→ delivered` and deletes the address.
14. **AC-14 (BR-12; E-13, E-14)** Given a mailed award, when "Not received" is reported, then `mailed → to_collect` and the address is deleted; a second report on it is refused; after `milestone_award.max_mailings_count` postings, or `milestone_award.not_received_limit_count` reports on the account, post is not offered.
15. **AC-15 (BR-13)** Given RPT-03 lists a medal, then `→ ceremony_listed` with date and place on S2; when the donor declines, then `→ to_collect`.
16. **AC-16 (BR-14)** Given a confirmed "No physical item" on an offered pin, then `→ opted_out` and the certificate stays; given "Certificates only", then later awards with items and current offered and queued ones become `opted_out` with channel `standing_preference`, awards in delivery do not, and switching back affects later awards only.
17. **AC-17 (BR-15; E-5)** Given a delivered 10 and a count of exactly 10, when a record is reversed, then `delivered → revoked`, the certificate verifies "revoked", nothing is recalled, share links show "no longer valid" and the SHD-05 notice carries one line; at a count of 12 only "reached on" changes.
18. **AC-18 (BR-16; E-6)** Given a `mailed` award whose basis fails, then the certificate is revoked at once with `revocation_pending`; on receipt confirmation `→ delivered` and `→ revoked` commit together; a `ceremony_listed` one is removed and revoked in one commit.
19. **AC-19 (BR-17; E-7)** Given a revoked delivered award, when a corrected record restores the count, then it returns to `delivered` with a new certificate, no message goes and no SHD-05 line is added if that notice has not left; a revoked `to_collect` award returns with a new window.
20. **AC-20 (BR-18; E-18)** Given `account.suspended`, then no choice, hand-over, posting or presentation occurs and messages are withheld, with one summary when it ends; given `account.deceased`, then nothing is sent or handed over and certificates stay available through USR-09; given deletion, then awards, addresses and the setting are gone; given a merge with two awards for 10, then the one further along survives and the other is revoked.
21. **AC-21 (BR-19; E-19)** Given a hold during `to_collect`, then the window pauses and resumes with its remaining days; given the handling centre becomes `centre.suspended`, then the donor is asked to choose again, the award cannot expire meanwhile and the window restarts on the new choice.
22. **AC-22 (BR-20)** Given a donation at 14:10 that earns 10 and raises the tier, then one notice after the LCY-01 thank-you carries both and GAM-02 sends nothing for that event; an earning at 23:30 is notified at `quiet_hours.end_time`; no award message names a blood group, deferral or result or asks for a donation.
23. **AC-23 (BR-21, BR-22; E-22)** Given default settings, then no public surface shows an award; given a ladder version with "Faxriy", "почётный" or an item of cash value, then the previous version stays; the explainer says delivery is free.
24. **AC-24 (BR-23)** Given "Physical milestone items" off for every eligible centre, then the award shows "Items are not yet available in your region" and nothing queues; enabling gives the highest waiting award per donor the offer without another message; with "Milestone awards" off, nothing shows or is sent while awards are still created.
25. **AC-25 (BR-24, BR-25; E-17)** Given a dependant (V1) reaching 10, then the award is the dependant's, the proxy gets the notice and chooses, and the certificate names the dependant; support may record "collect at centre X" as on-behalf but not an address; a post choice and a desk hand-over at once resolve to the first commit.
26. **AC-26 (E-11, E-12, E-20, E-23)** Given no choice for 90 days, then the offer stays and the desk prompt shows; given no stock, then nothing changes; without a Telegram link the notice goes by SMS in GSM-7 Latin; to a dormant number nothing is sent and the home card shows the award; a foreign donor at level 1 keyed on a document earns and receives as anyone; a staff member cannot hand over their own award.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations count (BR-1) | They are free donations and count; flagged for review | Ministry / RBTC | Flag `replacement`; recomputation ([02 §7.5] C-7) |
| `OD-03` | Paid donations (BR-1) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Flag `paid`; recomputation |
| `OD-04` | Private plasma centres (BR-1, BR-11) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry |
| `OD-09` | Consent behind counting (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 forms |
| `OD-14` | Operator (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| CNF-55 | Degree certificates (section 7 D) | Not issued by Bedonor until confirmed; path badges only | Ministry of Health | GMA-02 item at 10, 20, 30 |
| CNF-53, CNF-54 | Rule C-4 (BR-7) | The excluded donation leaves counts silently; awards already earned stay | RBTC and Ministry of Health | BR-7 |
| OI-14 | Timers and proposed parameters (section 6) | [02 §16.10] | GAM-04, RPT-03 | Parameters |
| PR-1 | Certificates at identity level 1 (BR-5) | Level 1 to receive certificates | ACC-03, ACC-07 | BR-5 gate |

1. **Q-1 Revocation in transit.** Recommended: add `milestone_award: mailed → revoked` and `milestone_award: ceremony_listed → revoked` to [02 §12.5]; BR-16 applies until then. Owner: owner of 02-lifecycles.
2. **Q-2 Restoration.** Recommended: read "the correction is itself reversed" as "the count reaches the milestone again", so every milestone keeps one award (BR-17). Owner: owner of 02-lifecycles.
3. **Q-3 Earlier milestones and certificate timing.** [02 §12.5] issues certificates at once and items for every milestone. Recommended: BR-4, and certificates after level 1 and clearance (BR-5, BR-6). Owner: owner of 02-lifecycles with GMA-02.
4. **Q-4 Souvenir slot and paused timers.** Recommended: the slot is used at the first entry into a delivery state (BR-10); holds pause windows (BR-19). Owner: owner of 02-lifecycles.
5. **Q-5 Seed ladder and supply.** Who funds and supplies items at V1 is unknown. Recommended: the operator supplies centres from RPT-03's "Items needed" summary, regions enable items once stocked (BR-23), and section 7 D is seeded without thresholds by sex. Owner: product with RBTC; GMA-02.
6. **Q-6 One recognition message per ledger event.** Recommended: BR-20, extending GAM-02 Q-5. Owner: GAM-02, GAM-03.
7. **Q-7 Codes, settings, flags.** Recommended: bind CFG-07 `recognition_change` to `milestone_award: → revoked`; add `reported_not_received` and `basis_no_longer_holds` to RPT-03's proposed `award_delivery` family; add the ONB-05 setting and the two CFG-06 flags. Owner: CFG-07, ONB-05, CFG-06.
8. **Q-8 Items of a deceased donor.** Recommended: a relative may receive an undelivered item at the handling centre through a USR-09 case with their own document. Owner: USR-09 with RPT-03.
9. **Q-9 Matrix and documents.** Recommended: add GAM-04 to [00 §4.6 M09]; add the PUB-10 type "Milestone certificate" and status "superseded"; list certificates among DPR-04 documents. Owner: owner of 00-glossary-and-roles; PUB-10; DPR-04.
10. **Q-10 Postal transfer.** Whether the label handed to the post or a courier is a transfer needing the ZRU-547 Art. 31 notice. Recommended: name the postal operator in the consent text as the notice. Owner: legal.
