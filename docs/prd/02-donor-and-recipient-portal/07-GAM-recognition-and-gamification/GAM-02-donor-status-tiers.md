# GAM-02 — Donor status tiers

| Field | Value |
|---|---|
| Feature ID | GAM-02 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Recognition and Gamification (GAM) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-05, GMA-02 |
| Related | DPR-02, DPR-08, GAM-01, GAM-03, GAM-05, GAM-06, GAM-07, GMA-03, GMA-08, DNR-08, DNR-09, CTR-05, REQ-03, LCY-01, ACC-03, PRA-01, USR-01, USR-02, USR-06, CFG-05, CFG-06, CFG-07, NTF-01; V1: GAM-04, GRW-02, GRW-08, DPR-09, BOT-03, NTF-04, LCY-04; V2: PUB-09 |

## 1. Summary

GAM-02 gives every donor profile one tier [00 §2.9 Tier]: a named rank on a ladder of counted donations, shown as a colour chip with an icon on the donor's own screens and, where the donor allows it, on the public profile, leaderboard rows, team pages and requesters' pledge lists. The ladder is the nine `tier` states of [02 §12.2], with thresholds, weights and names configured in GMA-02. It gives first-time and repeat donors ([00 P1], [00 P2]) the symbolic recognition the research favours over material incentives, which works best when visible (research: gamification §4.3). DonorSearch shows such chips on profiles and top lists (research: donorsearch §2.4); NHS Give Blood and DonorUA weight donation types (research: gamification §2.1); Singapore Red Cross lowers award thresholds for women (research: gamification §2.4). Bedonor adds five guarantees:

- only records that [02 §7.5] admits count;
- the donor sees why each record counts or not;
- no tier sounds like the regular-donor status of Presidential Resolution PP-348 (09.08.2022) item 4(в) (GAM-07) or the Faxriy donor title of Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21 and Cabinet Resolution 202 (23.07.2014) item 1 (GAM-06);
- only a ledger correction or an account merge lowers a tier;
- no chip, screen or message reveals health, a deferral, a paid basis or a record still under review.

## 2. Goals and non-goals

**Goals**

- G-1 Correct: the weekly full recomputation audit finds zero tiers or public tiers that differ from the ledger, the holds and the ladder in force.
- G-2 Fast: 99% of tier changes are visible on every surface within 60 seconds of the ledger change being saved.
- G-3 Trusted: under one tier-related support contact (USR-06, tag "tier") per 1,000 donors with a counted donation per quarter.
- G-4 Private: zero findings in a monthly sample of at least 200 chips, screens and messages: no surface reveals a deferral or exclusion, and no public or third-party surface reveals a paid basis, identity level, sanction or record under review.
- G-5 Motivating (tracked, not attributed alone): second counted donation within 12 months among `tier.beginner` donors, by cohort, against the pre-launch baseline (ANA-02, V1).

**Non-goals** (owner in brackets)

- Badges (GAM-03), milestone items (GAM-04, V1), leaderboards (GAM-05), Faxriy progress (GAM-06), regular-donor status (GAM-07), team pages (GRW-02, V1), share cards (GRW-08, V1).
- The ladder editor, versions and simulation (GMA-02); the public profile and visibility settings (DPR-08); anti-gaming review and its hold triggers (GMA-03); what the ledger admits and how records are corrected (SHD-05, DNR-04); adding and verifying past donations (GAM-01, DNR-08, GMA-08); delivery, contact budget and quiet hours (NTF-01, SHD-08, CFG-05).
- Any benefit: a tier gives no priority, offer, document, booking or matching effect and is never a targeting criterion (BR-19).

## 3. Users and roles

| Role | Personas | In GAM-02 |
|---|---|---|
| `donor` | [00 P1], [00 P2] | Own tier, progress, "What counts", history, notes and messages ([00 §4.6 M09], own); chip visibility in DPR-08 |
| `guest`, `requester` and other account holders | [00 P3], [00 P4] | Another donor's public tier chip where DPR-08 and GMA-03 allow (M09, read); the public explainer (S3) |
| `family_proxy` (V1) | — | A dependant's tier and messages (DPR-09; BR-18) |
| Centre roles holding [00 §4.6 M15] (`centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_moderator`, `centre_coordinator`, `centre_admin`) | [00 P6], [00 P7], [00 P8] | Read the tier chip and tier count in DNR-09 (DNR-09 BR-16), audited; change a tier only by correcting records ([00 §4.6 M20], [00 §4.7 SG-2]) |
| `support_agent` | [00 P10] | Reads tier, public tier, "What counts" and history in USR-01 and the USR-06 console (USR-01 BR-23, BR-25); changes nothing |
| `platform_admin` | [00 P9] | Ladder versions in GMA-02 ([00 §4.6 M52], full); sees tiers in USR-01 |
| `platform_moderator` | [00 P10] | Clears or rejects records held for anti-gaming review (GMA-03; [00 §4.6 M53]), which moves the public tier |
| `compliance_officer` | — | Audit entries, including exclusion holds that no other screen shows (PRV-03; OPS-01 from V1) |
| `system` | — | Computes every tier and public tier ([02 §1.6] R-10) |

## 4. User stories

1. As a donor [00 P1], I want to see my tier, what the next one needs and why some donations do not count, so that I trust the number.
2. As a donor with paper history [00 P2], I want verified past donations to move my tier at once and to see which still await verification and by when.
3. As a donor whose record was corrected, I want one plain notice naming the record and my new tier, not a second message.
4. As a deferred or privacy-minded donor, I want no recognition messages while I cannot donate, and control over who sees my chip.
5. As a requester [00 P3], I want a pledged donor's chip to show experience only, never health or eligibility.
6. As a platform administrator [00 P9], I want a new ladder to start on a set date without demoting anyone.
7. As a platform moderator [00 P10], I want tiers raised by unreviewed bulk claims kept off public chips until I clear them.
8. As a support agent [00 P10], I want the "What counts" list the donor sees, so that I can answer "my tier looks wrong" without medical data.
9. As a desk registrar [00 P6], I want to tell a donor without a smartphone their tier.
10. As a donor whose account was suspended or merged, I want my tier back correctly, without being congratulated again for tiers I already had.

## 5. How it works

### 5.1 Entry points

- The home widget (S4), rendered by DPR-02 from GAM-02 data.
- "My tier" in the profile menu (web; mini app, BOT-04); the "Open my tier" button of a tier-up message (BOT-02); the tier line of a GAM-03 badge message or, from V1, a GAM-04 milestone notice.
- A chip: the donor's own opens "My tier"; anyone else's opens the public explainer (S3), which guests also reach from leaderboards, public profiles and the knowledge base (PUB-02).
- Staff: the recognition section of DNR-09 (DNR-09 BR-16). Support and platform roles: USR-01 and the USR-06 console.

### 5.2 Main flow

1. A centre records a donation (DNR-04); the record is born `donation.verified` (SHD-05) and saved.
2. `system` gives each of the donor's records one count status (BR-21): counted with its weight, or not counted with one reason (BR-2, BR-3).
3. It sums the weights into the tier count and finds the computed tier on the donor's ladder (BR-4, BR-5).
4. It applies any hold, giving the tier (BR-7, BR-8), and repeats steps 3 and 4 without the records GMA-03 holds for review, giving the public tier (BR-10).
5. On a change of tier, public tier or hold it writes history (BR-16), sets the marker on a rise, and every surface shows the new chip within G-2.
6. When a ledger event lifts the tier above every tier already announced to the account, one tier-up message names the final tier, after the LCY-01 thank-you for a same-day donation (BR-13).

### 5.3 Alternative flows

- **A1 First counted donation:** `tier.beginner` with the marker and no tier message; LCY-01 thanks the donor and DPR-05 reveals the group that day.
- **A2 Verified history:** `donation: pending_verification → verified` (DNR-08, GMA-08) or a claimed import `donation: unclaimed → verified` (DNR-07) may move several tiers; one message names the final one ([02 §12.2.2] invariant 1). Records GMA-03 holds reach the public tier only after review (BR-10).
- **A3 Correction or merge:** a reversal, an audited edit before the site's close-out, a merge or a merge reversal may lower the tier (BR-7, BR-8); the SHD-05 or USR-02 notice names the new tier (BR-14).
- **A4 Rule changes:** a GMA-02 version, a CTR-05 entry, the paid rule after an `OD-03` decision or a sex correction never lowers the tier. Rises are silent with an in-app note; would-be falls become holds (BR-7, BR-17).
- **A5 to A8:** permanent exclusion (BR-9); account restrictions and endings ([02 §15.2], BR-15); dependants and pre-members (BR-18); feature switched off (BR-20).

### 5.4 States and transitions

GAM-02 owns the `tier` machine of [02 §12.2] and uses it unchanged: derived by `system`, no timers, several steps at once, lowered only by a reversal or merge ([02 §12.2.2] invariants 1, 3, 4). This PRD reads an audited edit before the close-out as the reversal it replaces (Q-2) and confirms the display names "Steadfast" and "Tireless" ([02 §17] OI-14).

| State | Meaning: tier count at or above | Allowed transitions | Who or what triggers | Side effects in GAM-02 |
|---|---|---|---|---|
| `tier.prospective` | No counted donation: below `tier.beginner_min_count` | → `tier.beginner` or a higher tier when the count reaches its threshold | `system` | No public chip (BR-11); first-donation line in S2 |
| `tier.beginner` | `tier.beginner_min_count` | → the tier the count reaches; → a lower tier only by a correction or merge (BR-7) | `system` | Marker; no tier-up message (BR-13); a fall adds a line to the carrying notice (BR-14) |
| `tier.responsible`, `tier.dedicated`, `tier.experienced`, `tier.veteran`, `tier.steadfast`, `tier.tireless` | `tier.responsible_min_count`, `tier.dedicated_min_count`, `tier.experienced_min_count`, `tier.veteran_min_count`, `tier.steadfast_min_count`, `tier.tireless_min_count` [02 §16.10] | As `tier.beginner` | `system` | Rise: marker and tier-up message or carried line (BR-13); fall: line in the carrying notice (BR-14); Faxriy note at `tier.steadfast` and `tier.tireless` (BR-12) |
| `tier.legendary` | `tier.legendary_min_count` | → a lower tier only by a correction or merge | `system` | As above; "You have reached the top tier" (BR-23) |

Holds (BR-7) and the public tier (BR-10) are attributes, not states.

### 5.5 Screens and key UI elements

- **S1 Chip:** tier name, colour and icon only; never a count, date, blood group, eligibility, deferral, paid basis, identity level, hold or review status. Colour is never the only signal, and chip text meets WCAG 2.1 AA contrast. Where a public chip is not shown, nothing takes its place (BR-11).
- **S2 My tier:**
  - Header: chip, "since DATE" (BR-22) and any hold note. The note reads "Your tier is kept: Bedonor's tier rules changed on DATE" for a rule change, or "Your tier is kept: your profile was corrected on DATE" for a sex correction. An exclusion never has a note (BR-9).
  - Progress line and bar (BR-23); the donor's ladder (base or women's) with the current tier marked.
  - "What counts" (BR-21).
  - "What others see": the public chip, or "Your chip is not shown publicly" with one reason (chip setting off, no public-profile opt-in, no counted donation yet, account restricted); "Your public chip updates after a routine check" while the public tier is lower (BR-10); a DPR-08 link.
  - History (BR-16), 20 rows then "Show more".
  - The legal-status note "Tiers are Bedonor recognition. They are not the regular-donor status or the Faxriy donor title and give no legal right." and the Faxriy note (BR-12).
  - "Add a past donation" (GAM-01; identity level 1, ACC-03 G-10) and "Something looks wrong" (USR-06, category "tier").
  - Empty: "Your first counted donation makes you a Beginner donor", with uncounted records listed.
  - Loading never shows "Prospective". Error: "We could not load your tier. Your donations are safe." with "Try again". Pending recomputation: "Updating" over the last tier (BR-6).
- **S3 Public explainer:** the ladders in force (both sets when thresholds by sex are on) with names, colours, icons and thresholds; weights when any differ from 1; what counts in plain words; how public chips work (opt-in, DPR-08); the legal-status note; "A tier never authorises anyone to ask for money" (SAF-01). Open to guests; no personal data.
- **S4 Home widget** (DPR-02): chip, progress line (BR-23) and a "New" marker after a rise until "My tier" opens.

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: see own tier | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | None | Assisted (DNR-09 BR-16) |
| Identification | Complete (ACC-01, ACC-02) | Complete (linked chat, BOT-01) | Complete (launch data, BOT-04) | None | Assisted (document or QR card, DNR-01) |
| Progress, "What counts", history | Complete | Handoff → mini app | Complete | None | Assisted (staff explain from DNR-09) |
| Tier-up message | Partial: marker; inbox from V1 (NTF-04) | Notify ("Open my tier", BOT-02) | Partial: marker; inbox from V1 | None (BR-13) | None |
| Tier line after a correction or merge | Partial: history | Notify (SHD-05, USR-02 notices) | Partial: history | Notify (SHD-05, USR-02 notices) | Assisted |
| Chip visibility and public opt-in (DPR-08, PRV-01) | Complete | Handoff → mini app | Complete | None | None |
| Another donor's chip, explainer | Complete, guests too | Handoff → web | Complete | None | None |
| Add a past donation | Complete (GAM-01) | Handoff → mini app | Complete (GAM-01) | None | None: claims are the donor's own; centres verify them in DNR-08 |
| Share a tier card | None; Complete from V1 (GRW-08) | None; Complete from V1 | None; Complete from V1 | None | None |
| Recovery: "my tier looks wrong" | Complete (USR-06 form) | Partial: support chat (USR-06) | Complete | None | Assisted (records corrected, DNR-04, DNR-08) |

## 6. Business rules

- **BR-1 One derived tier.** Each donor profile has one `tier` state, starting at `tier.prospective` and set only by `system` ([02 §1.6] R-10); people change only its inputs. No identity level is needed: a level-0 account's verified records count (ACC-03 G-14), unlike Faxriy progress ([02 §7.5] rule C-5).
- **BR-2 What counts.** Exactly what [02 §7.5] admits for tiers. That is a `donation.verified` record from any source (centre-recorded, certificate-verified, claimed import) which is:
  - a full donation (not `under_collected`) and allogeneic (not type AUT or `autologous`);
  - free: `paid` is excluded under the `OD-03` default, as [01 §2.3] and [01 §12.4] apply it;
  - without `excluded_from_counts` once BR-9 applies it;
  - from a facility whose CTR-05 entry counts recognition (not private plasma centres by default, `OD-04`).

  A record with no CTR-01 facility (abroad, unknown, pre-platform) counts when the rest holds. Free replacement donations count; `OD-02` touches tiers only if it rules them not free. Counting is all-time; results, unit fate and the verification date never change it ([02 §7.3.2] invariant 6).
- **BR-3 Weights.** Each counted record adds the GMA-02 weight of its SHD-03 type (WB, PL, PLT, RC1, RC2, GRN, MCA): a whole number from 1 to 3, seeded at 1. An MCA or RC2 procedure is one record ([02 §7.5] rule C-3; [02 §17] OI-19, confirmed here). Tier weights never reach GAM-04, GAM-06 or GAM-07; badge weights (GMA-01 BR-7) never reach tiers.
- **BR-4 Computed tier and valid ladders.** The computed tier is the highest tier whose threshold the tier count reaches, else `tier.prospective`. A GMA-02 version applies only when it passes every check below; otherwise the previous version stays, and GMA-02 shows the refusal with the failed check.
  - All nine tiers are defined, in the order of [02 §12.2].
  - `tier.beginner_min_count` is 1, so that `tier.prospective` still means "no counted donation" ([02 §12.2.1]; proposed, Q-8).
  - Thresholds are whole numbers, each strictly above the one below.
  - Every name passes BR-12 and has at most 24 characters in each donor language of LOC-01 BR-1 (uz-Cyrl derived by LOC-02; all reviewed through LOC-03).
  - Each tier has its own colour and icon, the colour meeting WCAG 2.1 AA contrast.
- **BR-5 Thresholds by sex.** Off in the seed. When on, the women's set (each threshold at or below the base one, valid under BR-4) applies to a donor recorded female in DPR-01 and confirmed at the desk (DPR-01 BR-12) or, from V1, at identity level 2. Everyone else, including a self-declared or missing sex, uses the base set ([02 §12.2.2] invariant 5; Q-12). A change of sex or its confirmation recomputes; a fall is held (BR-7).
- **BR-6 Recomputation.** `system` recomputes the tier and the public tier at once when:
  - a record is verified, claimed, reversed or edited;
  - `excluded_from_counts` is applied (BR-9) or removed;
  - accounts are merged, or a merge is reversed;
  - the sex or its confirmation changes;
  - GMA-03 decides a review;
  - a ladder version, CTR-05 entry or paid or counting rule reaches 00:00 Asia/Tashkent on its effective date.

  Each recomputation uses the ledger as saved after its trigger, so the later of two simultaneous changes includes both and only its result is shown and messaged ([02 §1.6] R-4). A failed recomputation keeps the last tier with "Updating", sends nothing and is retried; its eventual result follows every rule.
- **BR-7 What lowers a tier; holds.** Only corrections and merges lower a tier ([02 §12.2.2] invariants 3-4; [02 §17] OI-22):
  - a reversal, including one after a false-evidence finding;
  - an audited edit of type or basis before the site's close-out, which stands for the reversal and re-entry it replaces ([02 §7.2.1]; proposed, Q-2);
  - a merge or merge reversal (USR-02).

  Any other cause that would put the computed tier below the tier creates a hold: a ladder version, CTR-05 entry, paid or counting rule, sex correction or exclusion (BR-9). The hold stores the held tier, its ladder and version, the tier count on that version (held count), the cause and the date. The tier is the higher of the held and computed tiers, and the hold ends when the computed tier reaches it. Each track (BR-10) has at most one hold; a later cause changes only the computed tier. Time, lapsing (`eligibility.lapsed_after_months` [01 §4.1]), deferrals, the age limit, account restrictions and identity reviews never lower or hold a tier.
- **BR-8 Corrections under a hold.** Removing records in the held count lowers it by their weights on the hold's version and recomputes the held tier there. The tier is then the higher of the new held tier and the computed tier, so a correction never lowers a tier further than the removed records justify. A held tier at or below the computed tier ends the hold.
- **BR-9 Silent exclusion.** GAM-02 applies `excluded_from_counts` ([02 §7.5] rule C-4) only once the permanent deferral is visible to the donor, after DEF-01 records the physician's contact ([02 §8.1]), as GMA-03 BR-4 does (Q-11). Until then the record counts as before. From then on:
  - the record leaves the tier count and "What counts" without a label (as GAM-06 BR-4);
  - a fall on either track is held with cause `exclusion`, and nothing is sent;
  - the hold appears only in the audit trail (PRV-03): never in history, a note, DNR-09, a support view or an analytics event.

  C-4 covers confirmed infection results (PL-01 to PL-03 [01 §6]), which are human-contact-only content ([00 §5.1]), so no surface may point to the donation. If the deferral is cancelled as an error ([01 §6] R-PRM-01) and the flag removed, the record counts again silently. C-4 is proposed pending CNF-53 and CNF-54 ([02 §17] OI-20).
- **BR-10 Public tier.** Outside the donor's own screens, DNR-09, USR-01 and the support console, every surface shows the public tier. It is BR-4 to BR-8 run on a second track without the records GMA-03 BR-19 holds for review (bulk claims, outside-record jumps, top-place entries, counts over a `cap.*` limit, open flags). The track has its own hold and is never above the tier (GMA-03 BR-3, settling Q-1). While the public tier is lower, "My tier" says "Your public chip updates after a routine check". Clearance raises it silently; a false-evidence finding reverses the records (CFG-07 `false_evidence`, internal-only) under BR-14. Share cards (GRW-08, V1) use the public tier.
- **BR-11 Chip placement.** The public tier chip shows:
  - on the public profile and leaderboard rows (GAM-05; GMA-03 BR-14), only while the donor holds `consent.optin.public_profile` (PRA-01) and DPR-08's chip setting is on;
  - on team pages (GRW-02, V1) and requesters' pledge lists ([02 §4.1], REQ-03), only while that setting is on;
  - never beside a blood group the donor hides ([02 §12.2.2] invariant 6);
  - only for `account.active` or `account.locked` accounts.

  `tier.prospective` never shows publicly, so paid-only and uncounted donors are never labelled (narrowing [02 §12.2.1], Q-9). Nothing takes a missing chip's place, so prospective, hidden, held and restricted donors look alike. GAM-02 publishes no counts.
- **BR-12 Names and legal statuses.** No tier name may contain a GMA-01 BR-20 reserved term after its case, apostrophe and Latin-Cyrillic look-alike folding ([01 §12.3]; [00 §2.17]); such a version fails BR-4. The terms are the legal-status stems (regular, honorary, faxriy, doimiy, muntazam and the Russian and Uzbek Cyrillic equivalents GMA-01 BR-20 lists), the paid-donation terms (paid, pullik, "faol donor", "active donor" and their listed equivalents) and the value terms. "My tier" and the explainer carry the legal-status note. At `tier.steadfast` and `tier.tireless`, "My tier" adds that the Faxriy title counts free whole-blood and free component donations separately (`recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count` [01 §12.2]) and links GAM-06. A tier-up for a tier whose threshold equals `recognition.regular_donor.min_donations_count` [01 §12.1] or a Faxriy threshold carries the one-line legal-status note. No copy equates a tier with the regular-donor status or the PP-348 degree certificates (PP-348 App. 1 item 11.3; CNF-55).
- **BR-13 Tier-up message.** A ledger event (centre recording, verification, claim or correction) may raise the tier above the highest tier ever announced to the account. Then one message [personal, B (promotional)] goes under the NTF-02 purpose "recognition". It names the final tier, the counted donations and, when BR-23 shows it, the next tier, with one button "Open my tier" and no call to donate.
  - (a) **No message:** for `tier.beginner`; for rises by configuration, review clearance, merge, merge reversal or a removed exclusion; for accounts in `account.suspended`, `account.banned`, `account.pending_deletion`, `account.merged`, `account.deleted` or `account.deceased`; while `donor_status` is `temporarily_deferred`, `deferred_pending_review` or `permanently_deferred` or flagged `contact_restricted` ([02 §8.1]); while "recognition" is off (NTF-02).
  - (b) **Channels:** bot (BOT-02) and, from V1, inbox (NTF-04) variants only. There is no SMS or email variant, so `sms.budgeted_fallback.promotional` never applies (Q-13).
  - (c) **Timing:** for a donation collected that day, its not-before time is the due time of the LCY-01 thank-you (LCY-01 BR-4; NTF-01 BR-5). It goes outside quiet hours (CFG-05 BR-23), within `contact_budget.promotional.*` and `contact_budget.all_classes.*` (SHD-08). The send-by is the NTF-03 key's, else `notification.default_send_by_hours` (NTF-01 BR-5). A budget refusal or a passed send-by suppresses the message for good.
  - (d) **Supersession:** a waiting message is replaced by one for a higher tier, and withdrawn when the tier falls to or below the highest announced.
  - (e) **Announced:** the highest announced tier rises only when NTF-01 sends the message or a carrying message (f); nothing suppressed or withdrawn is caught up. The dedup key is the account plus the tier (NTF-01 BR-4).
  - (f) **One recognition message per ledger event:** a GAM-04 milestone notice (V1), else a GAM-03 badge message, carries the tier-up line instead (GAM-04 BR-20; Q-5), only when (a) allows a tier-up.
  - (g) **Marker:** every rise sets the "New" marker on S4 and the profile menu until "My tier" opens.
- **BR-14 Lines on correction notices.** GAM-02 never messages a fall itself. A correction that changes the tier adds "Your tier is now NAME" to SHD-05's correction or reversal notice [personal, T], plus "Your public chip: NAME" when it differs. A merge or its reversal adds the line to USR-02's notice [personal, T] (USR-02 BR-28, BR-30). The record, date, centre and CFG-07 `record_change` text are SHD-05's content (the generic explanation when internal-only, CFG-07 BR-8). Without a carrying notice, only history shows the change. Holds, public-tier changes and exclusions add no line.
- **BR-15 Account cascades** ([02 §15.2]; [02 §10.1.2] invariant 4).
  - `account.locked`: no change.
  - `account.suspended`, `account.banned`: recomputation continues (a walk-in donation counts, [02 §15.1] CS-6), but there is no public chip or tier-up message. The chip returns silently when no sanction remains.
  - `account.pending_deletion`: the chip is hidden at once and restored on cancellation.
  - `account.deleted`: all tier data goes. A new account starts at `tier.prospective`, may rise from claimed centre records (DNR-07) and is messaged as usual.
  - `account.deceased` (V1): nothing is sent and there is no public trace. The tier stays for the family ([02 §7.5] C-12), is restored silently if the report was an error (USR-09) and is anonymised at `account.archived`.
  - `account: active → merged`: the survivor is recomputed once after duplicates are reversed. It keeps its own hold (BR-8), the other hold lapses, and it takes the higher of the two highest announced tiers. No tier-up message goes.
  - A merge reversed within `account.merge_reversal_days`: both accounts are recomputed. Each regains its pre-merge highest announced tier, the survivor's raised by any tier announced since. No tier-up message goes.
- **BR-16 History.** Every change of the tier, the public tier or a hold (except exclusion holds) records before, after, track, cause, reference and Asia/Tashkent time.
  - Causes: centre recording, verification, claim, correction, merge, merge reversal, ladder version, facility policy, paid or counting rule, sex correction, review clearance, review reversal.
  - References: the record with its CFG-07 code, the version, or the merge case.

  Entries use current state names, last as long as the account, are shown to the donor and support (USR-01, USR-06) and are audited ([02 §1.6] R-2; PRV-03).
- **BR-17 Ladder versions.** A GMA-02 version applies from 00:00 Asia/Tashkent on its effective date after GMA-02's simulation and approval, never retroactively; one approved after its date applies from the next 00:00. Donors raised by a configuration change see "Bedonor updated the tier rules on DATE" in "My tier" and history, without a message. Until GMA-02's editor is live, seeded version 1 applies:
  - thresholds of [02 §16.10], weights 1, thresholds by sex off, paid excluded;
  - the section 11 names;
  - colours from one sequential palette distinct from STK-02 need-level colours, and a blood-drop icon gaining one ring per tier (proposed seed).
- **BR-18 Dependants and pre-members.** A dependant (DPR-09, V1) has its own tier from its own ledger ([02 §7.5] rule C-11). It is shown and messaged to the proxy with the dependant's given name and is never public (proposed). Pre-members (LCY-05, V2) have no tier (LCY-05 BR-15).
- **BR-19 No effect elsewhere.** These ignore tiers: matching (RSP-01), booking (APT-02), segments (NTF-05), outreach (OUT-01), documents (PUB-10), regular-donor status (GAM-07 BR-7), reliability and sanctions (SAF-04, V1) and partner offers (GRW-06 BR-5, V1).
- **BR-20 Feature flag.** A national CFG-06 flag "Donor tiers" (proposed; on) hides chips, "My tier", S4, the explainer and carried tier lines, and stops tier messages. Recomputation, history and staff and support views continue. Re-enabling sends nothing retroactively ([02 §1.6] R-7). The ladder is national, so regional enablement does not apply.
- **BR-21 "What counts".** Each of the account's records is listed once, by collection date.
  - **Counted:** date, type, centre or "Outside Bedonor", the weight when not 1, and "Counts on your public chip after a routine check" while GMA-03 holds the record.
  - **Not counted**, with one reason: "Paid donation" (with the paid chip); "Not a full donation"; "Own-use donation"; "Donations at this centre do not count for tiers"; "Waiting for verification"; or "Not accepted".
    - "Waiting for verification" shows "Expected decision by DATE" (`donation.verification_sla_working_days` [02 §16.5] from the evidence upload), "Taking longer than expected" after that date, or "Add a certificate" while `awaiting_evidence`.
    - "Not accepted" shows the CFG-07 text (generic when internal-only) and the resubmission deadline (`donation.resubmit_window_days`, `donation.max_resubmissions` [02 §16.5]).
  - **Not listed:** `donation.unclaimed` (the DNR-07 claim prompt instead), `donation.withdrawn`, `donation.reversed` (history shows the change), `donation.archived`, records excluded under BR-9, and attendances without a record.

  No line names a deferral, result, screening outcome or reaction. Support sees the same list.
- **BR-22 Tier since.** The date depends on how the donor entered the current tier:
  - by a ledger event: the collection date of the record whose weight first brings the count to the tier's threshold, taking records in collection-date order with ties by recording time ([02 §7.5] C-2, as GAM-04 BR-2 does);
  - by configuration: its effective date;
  - into a held tier: the date it had when the hold started.

  A month-only date sorts as the last day of its month and shows as MM.YYYY. Dates are Asia/Tashkent.
- **BR-23 Progress line.** "N more counted donations to NEXT", where N is the next threshold on the ladder in force minus the tier count, in LOC-01 BR-17 plural forms. When a weight is not 1, a line names the weighted types. At `tier.legendary` the line reads "You have reached the top tier". It is hidden at `donor_status.age_limit_reached` and once `donor_status.permanently_deferred` is visible to the donor ([02 §8.1]).
- **BR-24 Consents.** Withdrawing `consent.optin.public_profile` removes the chip from the public profile and leaderboard rows at once. DPR-08's setting off removes it everywhere at the next render. Shared images (GRW-08, V1) are not recalled. Withdrawing `consent.health_data` follows PRV-01; until PRV-01 rules, counting continues on the records centres hold, as GAM-06 E-15 does (Q-10).
- **BR-25 Staff and support views.** DNR-09 shows M15 roles of a related centre the tier chip and tier count, read-only (DNR-09 BR-16). USR-01 and the USR-06 console show platform roles and support the tier, tier count, public tier, holds other than exclusion holds, history and "What counts", read-only. Every read is audited with role and scope ([00 §4.7] SG-13; PRV-03). Acting on a donor's behalf never changes a tier ([00 §4.7] SG-9).

| Parameter or setting | Default | Who can change |
|---|---|---|
| `tier.beginner_min_count` | 1, locked by BR-4 (proposed, Q-8) | Nobody while BR-4 stands |
| `tier.responsible_min_count`, `tier.dedicated_min_count`, `tier.experienced_min_count`, `tier.veteran_min_count`, `tier.steadfast_min_count`, `tier.tireless_min_count`, `tier.legendary_min_count` | Seeds of [02 §16.10] | `platform_admin` in GMA-02 ([00 §4.6 M52]) after simulation and approval |
| Thresholds by sex: switch and women's set (proposed GMA-02 setting) | Off; women's set equal to the base set | Same |
| Weight per SHD-03 type (proposed GMA-02 setting) | 1 for every type | Same |
| Paid rule for tiers (GMA-02) | Excluded (`OD-03` default) | Same, only after the `OD-03` owner decides |
| Recognition per facility type | CTR-05 entries (`OD-04` default) | `platform_admin` (CTR-05) |
| Names, colours, icons | Seeded version 1 (BR-17, section 11) | `platform_admin` (GMA-02) after LOC-03 review |
| Promotional and all-classes caps, quiet hours | `contact_budget.promotional.*`, `contact_budget.all_classes.*`, `quiet_hours.start_time`, `quiet_hours.end_time` with the Ramadan exception (CFG-05 BR-22, BR-23) | `platform_admin` (CFG-05) |
| Tier-up send-by | NTF-03 key default, else `notification.default_send_by_hours` (NTF-01) | `platform_admin` (NTF-03, CFG-05) |
| "Donor tiers" flag (proposed) | On, national only | `platform_admin` (CFG-06) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Tier | Enumeration | Yes | The nine `tier` states [02 §12.2] | Personal, derived from donation records; donor, M15 roles (DNR-09), support and platform roles (USR-01); public only as the public tier |
| Public tier | Enumeration | Yes | A `tier` state at or below the tier | The only tier value on public surfaces, pledge lists, team pages and share cards |
| Tier count | Whole number | Yes | 0 or more; sum of the weights of counted records on the ladder in force | Donor, M15 roles, support; never public |
| Review-free count | Whole number | Yes | 0 or more; the tier count without records GMA-03 BR-19 holds | Internal; drives the public tier |
| Ladder | Enumeration | Yes | `base`, `women` (BR-5) | Shown to the donor in "My tier" |
| Ladder version | Reference | Yes | GMA-02 version in force at the last recomputation | Holds and history |
| Hold, one per track | Group | No | Held tier, ladder, version, held count, cause (`ladder_version`, `facility_policy`, `paid_rule`, `counting_rule`, `sex_correction`, `exclusion`), start date and time | `exclusion` shown to nobody (BR-9); other causes as S2 notes |
| Highest announced tier | Enumeration | Yes | Starts at `tier.prospective`; rises only under BR-13 (e) | Internal; restored on a merge reversal (BR-15) |
| Tier since | Date | From `tier.beginner` | DD.MM.YYYY, or MM.YYYY for a month-only date (BR-22); Asia/Tashkent | Donor and staff |
| New-tier marker | Yes or no | Yes | Set on every rise; cleared when "My tier" opens | Donor only |
| Tier-up message | Group per message | When requested | Tier named, ledger event, dedup key, send-by, outcome (sent, withdrawn, superseded, suppressed with the NTF-01 reason) | Personal; support sees it in the NTF-01 delivery log |
| History entry | Group per change | Yes | Before and after, track, cause, reference, Asia/Tashkent time (BR-16) | Donor, support and platform roles; never for exclusion holds |
| Record count status | Enumeration per record, derived | Yes | `counted`, `counted_public_pending`, `not_counted_paid`, `not_counted_partial`, `not_counted_autologous`, `not_counted_facility`, `pending_verification`, `rejected`; others not listed (BR-21) | Never a medical reason |

GAM-02 reads, without copying:

- **SHD-05:** each record's verification state and source, basis, type, collection date with its month-only marker, recording time, facility and flags (`paid`, `under_collected`, `autologous`, `excluded_from_counts`, `bulk_claim`, `replacement`, `awaiting_evidence`, `recorded_offline`).
- **DPR-01:** sex and its confirmation source.
- **GMA-03:** review holds.
- **DPR-08 and PRV-01:** the chip setting, `consent.optin.public_profile` and `consent.health_data`.
- **Accounts and status:** account state; `identity_level`; the `donor_status` headline and flags, and whether a permanent deferral is visible to the donor (DEF-01, DPR-02).

It never reads screening values, results, deferral reasons or reactions. Reference data: GMA-02 versions, SHD-03 types, the CTR-01 registry and CTR-05 entries, CFG-07 texts (`record_change`, `recognition_change`), LOC-03 names, NTF-03 templates and PRA-01 consent texts.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two records verified within seconds by different reviewers | Later recomputation includes both; one message names the final tier (BR-6, BR-13) |
| 2 | Bulk claim of 25 historical donations verified at once | Own tier jumps; public tier waits for GMA-03 review; one message (BR-10, BR-13) |
| 3 | A `tier.beginner` donor's only record is reversed | `tier.prospective`; public chip gone; line on SHD-05's notice (BR-11, BR-14) |
| 4 | Record reversed after the close-out and re-entered with a corrected type | May dip and return; no message on return; "since" unchanged (BR-13, BR-22) |
| 5 | Only paid donations | `tier.prospective`; paid chips in "What counts"; no public chip (BR-2, BR-11) |
| 6 | Under-collected or autologous records; attendances deferred at screening, aborted or samples-only | No tier effect; records listed with reasons, attendances not; GAM-03 may grant behaviour badges ([02 §7.5] rule C-9) (BR-2, BR-21) |
| 7 | Free donation at a private plasma centre | Not counted while CTR-05 excludes it; a policy change recomputes; a fall is held (BR-2, BR-7) |
| 8 | Self-report past `donation.verification_sla_working_days`, or without evidence | Not counted; "Taking longer than expected" or "Add a certificate" (BR-21) |
| 9 | A ladder version raises or lowers thresholds | Falls held, no message; rises silent with the note (BR-7, BR-17) |
| 10 | Sex corrected with thresholds by sex on; or female self-declared, unconfirmed | Recomputed, a fall held; unconfirmed sex uses the base set (BR-5) |
| 11 | A correction removes a record counted before a hold | Falls only as BR-8 allows |
| 12 | Permanent exclusion under rule C-4 | Nothing changes until the deferral is visible; then the record leaves "What counts" unlabelled, the tier is held, nothing is sent and the public chip never changes (BR-9) |
| 13 | A deferred donor has history verified | Tier rises; marker only (BR-13) |
| 14 | Age limit reached, or donor lapsed | Tier kept without a hold; progress line hidden at the age limit (BR-7, BR-23) |
| 15 | A message waits, then a correction drops the tier to or below the highest announced | Message withdrawn; the correction notice carries the line (BR-13, BR-14) |
| 16 | Budget refusal, send-by passed, no linked chat, bot blocked | No message or SMS; marker shows; a suppression, not a delivery failure, in NTF-01 (BR-13) |
| 17 | A suspended donor donates as a walk-in | Counts; nothing public or sent until the sanction ends ([02 §15.1] CS-6) (BR-15) |
| 18 | Merge of accounts with overlapping records | Duplicates reversed, survivor recomputed once, higher announced tier kept, merge notice only (BR-15) |
| 19 | A deleted account's owner registers again and claims centre records (DNR-07) | Starts at `tier.prospective`; claims recompute; messages allowed (BR-15) |
| 20 | Recomputation fails or the ledger is unavailable | Last tier with "Updating"; nothing sent; retried (BR-6) |
| 21 | Language or script changed | Chips and later messages follow; sent messages not resent (section 11) |
| 22 | A version with a missing, over-long or reserved name, `tier.beginner_min_count` other than 1, or no colour or icon | Not applied; previous version stays; never a raw key (BR-4, BR-12) |
| 23 | A Telegram post uses a chip screenshot to ask for money | Explainer says tiers authorise nothing; reports go to SAF-02 (S3) |
| 24 | Donations in regions not yet enabled in CFG-06, or at a centre since closed | Keep counting ([02 §15.1] CS-3); national ladder (BR-2, BR-20) |
| 25 | Foreign donor keyed on a document; a staff member who donates | Same rules; staff never record their own donations ([00 §4.7] SG-2) (BR-1) |
| 26 | A dependant (V1) reaches a tier | Proxy messaged with the dependant's given name; no public chip (BR-18) |
| 27 | An audited edit before the close-out turns a record from free to paid | Weight removed; the tier may fall as a correction; line on SHD-05's notice when sent (BR-7, BR-14) |
| 28 | Verified free donation collected abroad or at an unlisted facility | Counts (BR-2) |
| 29 | Month-only collection date | Sorted as the month's last day; "since MM.YYYY" (BR-22) |
| 30 | "Recognition" purpose off in NTF-02 | No tier-up and no carried line; marker only (BR-13) |
| 31 | `consent.optin.public_profile` withdrawn or DPR-08's setting off | Chip gone at once from the affected surfaces; shared images not recalled (BR-11, BR-24) |
| 32 | A GMA-03 review passes its SLA (GMA-03 BR-18) | Public tier and note stay; no date promised (BR-10) |
| 33 | GMA-03 holds centre-recorded records above a `cap.*` limit | Own tier counts them; public tier waits for clearance (BR-10) |
| 34 | A version approved after its effective date | Applies from the next 00:00, never backdated (BR-17) |
| 35 | Thresholds by sex switched off while the women's set is lower | Women's falls held with the note (BR-5, BR-7) |
| 36 | A `tier.legendary` donor gives more | No message; "You have reached the top tier" (BR-13, BR-23) |
| 37 | "Open my tier" tapped on a withdrawn or outdated message | Opens the current state ([02 §1.6] R-4) (BR-13) |
| 38 | `account.locked` after failed sign-ins | Chips and messages continue (BR-15) |
| 39 | Merge reversed within `account.merge_reversal_days` | Both recomputed; the survivor's fall on USR-02's notice; announced tiers restored (BR-15) |
| 40 | Permanent deferral cancelled as an error | Record counts again silently (BR-9) |
| 41 | A same-day donation raises the tier | Tier-up not attempted before the LCY-01 thank-you's due time; both wait through quiet hours (BR-13) |
| 42 | A reversal and a verification land together with no net change | No line, message or tier history entry (BR-6, BR-14) |
| 43 | `OD-03` decides that paid donations count, then reverses it | Silent rises with the note, then holds (BR-7, BR-17) |
| 44 | `consent.health_data` withdrawn | Counting continues until PRV-01 rules (BR-24) |
| 45 | `identity_level.under_review` | Tier and chips unaffected (ACC-03 G-14); leaderboard rows per GMA-03 BR-1 (BR-1, BR-11) |
| 46 | One weighted record crosses two thresholds | Final tier only; "since" is that record's date (BR-13, BR-22) |
| 47 | A level-0 account with centre-recorded donations | Counts; "Add a past donation" asks for level 1 (ACC-03 G-10) (BR-1) |
| 48 | A new version renames a tier | Chips and history use the new name; sent messages unchanged (BR-16, BR-17) |
| 49 | A requester views a pledged donor whose chip is hidden, held back or prospective | Nothing in its place (BR-11) |
| 50 | Donation recorded offline at a mobile session (V1, SCH-07) | Counts after sync; tier-up follows the sync ([02 §1.6] R-8) (BR-6, BR-13) |
| 51 | Tier-up during the Ramadan quiet-hours exception | Waits for the extended window (BR-13) |
| 52 | Ledger change at 23:59:59 and a version effective at 00:00 | Old version first, recomputed at 00:00; a message only for the ledger rise (BR-6, BR-17) |

**Offline and low-literacy** ([00 §5.2])

- **OL-1 No connection:** nothing at a centre needs the tier; the QR card (DPR-03) works offline and staff read the tier in DNR-09 once connected; an offline donation (V1, SCH-07) changes the tier after sync.
- **OL-2 No smartphone:** staff tell the donor their tier at the desk (DNR-09 BR-16); proxies manage dependants from V1 (DPR-09); there is no SMS or USSD access to tiers.
- **OL-3 Shared phone:** tier messages are `personal` and state only the tier, counted donations and the next tier; "My tier" sits behind sign-in and the app PIN (ACC-05); "What counts" shows no medical reason, and an excluded record disappears only after the donor has been told (BR-9).
- **OL-4 Low literacy:** icon, colour and word on every chip; one button per message; digits for counts; a plain-words explainer; desk help; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); no SMS tier-up.
- **OL-6 Data cost:** "My tier" loads chip, progress and 20 history rows, the rest on "Show more"; icons are small and shared; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| Tier-up | A ledger event raises the tier above the highest announced (BR-13) | Donor; proxy for a dependant (V1) | `personal` | B (promotional) | Bot with "Open my tier" (BOT-02); inbox from V1 (NTF-04); never SMS or email | After the LCY-01 thank-you for a same-day donation; waits through quiet hours; promotional and all-classes caps (SHD-08); send-by per NTF-01 BR-5; one per ledger event; superseded or withdrawn under BR-13 (d) | Final tier, counted donations, next tier when shown (BR-23); legal-status line under BR-12; "Share" from V1 (GRW-08) |
| Tier-up line in another recognition message | Same trigger, when GAM-03 (MVP) or GAM-04 (V1) messages the same ledger event | Donor; proxy (V1) | `personal` | That message's: B for GAM-03, T for GAM-04 | That message's | That message's | Only when BR-13 (a) allows a tier-up |
| Tier line in a correction notice | A correction changes the tier (BR-14) | Donor | `personal` | T | SHD-05 notice: bot, SMS fallback, inbox from V1 | With that notice | "Your tier is now NAME"; public line when it differs |
| Tier line in the merge notice | `account: active → merged` | Surviving account | `personal` | T | USR-02 notice | With that notice | The survivor's tier |
| Tier line in the merge-reversal notice | Merge reversed within `account.merge_reversal_days` | Both accounts | `personal` | T | USR-02 notices | With those notices | Each account's tier |

Messages use the donor's language and script with the official-handle footer; [00 §5.1] MS-1 to MS-8 apply and the cascades of [02 §15] override them (MS-6). Holds, configuration rises, review clearances, public-tier changes and exclusions send nothing; the marker and notes are not messages.

**Calls:** SHD-05, GMA-02, GMA-03, SHD-03, CTR-01, CTR-05, DPR-01, DPR-08, PRV-01, DEF-01, ACC-03, NTF-01, NTF-02, NTF-03, SHD-08, CFG-05, CFG-06, CFG-07, LOC-01, LOC-02, LOC-03, PRV-03.

**Called by:**

- Displays: DPR-02 (S4), DPR-08, GAM-05, REQ-03, DNR-09 (BR-16), USR-01, USR-06.
- Messages: GAM-03 (carried line); SHD-05 and USR-02 (notice lines).
- Configuration: GMA-02 (simulation applies BR-2 to BR-8 and BR-17).
- From V1: GAM-04 (carried line; its S1 reuses "What counts"), GRW-02, GRW-08, DPR-09, BOT-03, NTF-04, LCY-04 (year in review links "My tier").
- From V2: PUB-09.

## 10. Permissions and privacy

- **Rights:** [00 §4.6] M09 (donor own; everyone else only what DPR-08 and GMA-03 allow), M15 (every read audited), M20, M52 and M53 as section 3 sets out; [00 §4.7] SG-2, SG-9 and SG-13 apply.
- **Legal basis** (Personal Data Law ZRU-547 (2019); [00 §5.4] LC-8; operators per the `OD-14` default):

| Data | Class | Legal basis | Operator |
|---|---|---|---|
| Tier, tier count, holds, history, marker | Personal data derived from donation records, which are health data and special data under ZRU-547 Art. 25; the tier states a count, not a health status, and is handled with the care of health-derived data (Q-10) | `consent.ordinary_data` covering the recognition purpose (PRV-01, PRA-01); the records read are held by centres under `consent.health_data` (form per `OD-09`), whose purposes must name recognition (PRA-01 CT-2) | Platform operator, reading records the centres operate |
| Public tier on the public profile and leaderboard rows | Personal, public by choice | `consent.optin.public_profile` (PRA-01) and DPR-08's chip setting; revocable (BR-24) | Platform operator |
| Public tier on pledge lists and team pages | Personal, shown to named counterparties | DPR-08's chip setting | Platform operator |
| Tier-up messages | Personal | As the first row; NTF-02 "recognition" purpose | Platform operator; Telegram is a processor |
| Audit entries, including exclusion holds | Personal; an exclusion hold implies a medical fact and is handled as health data | PRV-03's basis (PRV-04 register from V1) | Platform operator |

- **Confidentiality** (Health Law 265-I Art. 45; PRV-02): no surface states or implies a deferral, result, exclusion or reaction, and no public or third-party surface states a paid basis, identity level or sanction (BR-9, BR-11, BR-13, BR-21).
- **Retention:** derived values follow the ledger and the account; history lives for the account's life and is deleted with it ([02 §15.2]; ACC-06). A deceased account's tier is anonymised at `account.archived` after `account.deceased_archive_days` [02 §16.8]. A merged-away account's tier data stays read-only until `account.merge_reversal_days` ends, then is deleted. PRV-04 governs from V1.
- **Audit** (PRV-03; [02 §1.6] R-2):
  - every change of the tier, the public tier and a hold, with its cause, exclusion holds included;
  - every staff and support read (DNR-09, USR-01, USR-06), with role and scope;
  - message requests, withdrawals and outcomes (NTF-01);
  - every version applied or refused (GMA-02).

## 11. Localization and regional notes

Working names for seeded version 1, (unverified) until native-speaker and legal review through LOC-03 (CFG-04 from V1); LOC-02 derives Uzbek Cyrillic ([00 §5.6] WR-3):

| State | English | uz-Latn (working) | ru (working) |
|---|---|---|---|
| `tier.prospective` | Prospective | bo'lajak donor | потенциальный донор |
| `tier.beginner` | Beginner | boshlang'ich donor | начинающий донор |
| `tier.responsible` | Responsible | mas'uliyatli donor | ответственный донор |
| `tier.dedicated` | Dedicated | sadoqatli donor | преданный донор |
| `tier.experienced` | Experienced | tajribali donor | опытный донор |
| `tier.veteran` | Veteran | veteran donor | донор-ветеран |
| `tier.steadfast` | Steadfast | sobitqadam donor | стойкий донор |
| `tier.tireless` | Tireless | tinimsiz donor | неутомимый донор |
| `tier.legendary` | Legendary | afsonaviy donor | легендарный донор |

- Uzbek often says "faxriy" for a veteran ("mehnat faxriysi"). That word belongs to the state title, so translators keep the loanword "veteran" (BR-12). "Boshlovchi" is avoided because it usually means a television presenter.
- Names include the noun donor or донор, so Russian adjectives agree with one masculine noun for every donor and no gendered variant is needed.
- Messages are whole templates per language (NTF-03), never a name dropped into a fixed sentence, because Uzbek adds suffixes ("tajribali donorsiz"). Counts use LOC-01 BR-17 plural forms and are never a number joined to a word.
- Dates are DD.MM.YYYY, or MM.YYYY for month-only dates (BR-22). Numbers follow [03 §9]. Times, quiet hours and the Ramadan exception are Asia/Tashkent (CFG-05 BR-23).
- Colours stay distinct from need-level indicators (STK-02). Icons avoid national emblems, state award imagery, the official Faxriy badge (Resolution 202 item 5 and App. 2) and religious symbols.
- There is one national ladder; regions change nothing. Karakalpak names and donor English arrive with LOC-04 (V1), and the explainer is in uz-Latn, uz-Cyrl and ru at MVP (LOC-01 BR-1).
- No phone number, address or region appears on any tier surface. Tier lines reach SMS only inside SHD-05 and USR-02 notices, in GSM-7 Latin unless the donor chose Cyrillic letters (LOC-01 BR-12).

## 12. Analytics and success metrics

**Events:** `tier_changed` (from, to, track, direction, cause), `tier_hold_started` and `tier_hold_ended` (cause; never for exclusion holds, BR-9), `tier_message` (requested, sent, delivered, suppressed with reason, superseded, withdrawn, "Open my tier" tapped), `my_tier_viewed` (source), `what_counts_opened`, `explainer_viewed` (guest or signed in), `tier_recompute_failed`, and support contacts tagged "tier". Events carry a pseudonymous account key; `platform_analyst` sees aggregates only ([00 §4.7] SG-11).

**KPIs:**

- G-1 to G-4 as section 2 states, and zero reserved terms in every applied version.
- "Open my tier" tapped within 7 days for at least 40% of delivered tier-up messages.
- Under 2% of recipients switch off the "recognition" purpose (NTF-02) within 7 days of a tier-up.
- Holds by cause per month (exclusion holds never counted, BR-9).
- Median time from a review hold to the public-tier update, within GMA-03's SLA.
- G-5 by cohort (ANA-02, V1).

## 13. Acceptance criteria

All criteria assume seeded version 1 unless stated.

1. **AC-1 (BR-1, BR-4, BR-22, BR-23; edge 47)** Given a level-0 account at `tier.prospective`, when a centre records a free whole-blood donation, then within 60 seconds:
   - the tier is `tier.beginner`, since the collection date;
   - "My tier" shows `tier.responsible_min_count` − 1 more counted donations to Responsible, in the locale's plural form;
   - the marker shows, no tier message goes, and nothing offers to edit the tier.
2. **AC-2 (BR-2, BR-21; edges 5, 6)** Given free centre-recorded, paid, under-collected, autologous and pending self-reported records and an attendance deferred at screening, then the tier count is 1. "What counts" gives the other four records their reasons (paid chip; expected decision date) and lists no attendance.
3. **AC-3 (BR-2, BR-7; edges 7, 28)** Given a free donation at a facility CTR-05 excludes, then it reads "Donations at this centre do not count for tiers". When CTR-05 counts it, the tier rises silently with the rule-change note; when CTR-05 excludes it again, the tier is held. A verified free donation abroad counts.
4. **AC-4 (BR-3)** Given PL weighted 2, then three free plasma records count 6, an MCA or RC2 procedure adds one weight once, and GAM-04, GAM-06 and GAM-07 counts are unchanged.
5. **AC-5 (BR-5; edges 10, 35)** Given thresholds by sex on, then a desk-confirmed female donor at the women's `tier.experienced` threshold is `tier.experienced`, while a man or an unconfirmed self-declared female with that count is not. Correcting her sex to male, or switching thresholds by sex off, holds her tier with the matching note.
6. **AC-6 (BR-6; edges 1, 42, 52)**
   - Given two verifications in one second, then the tier reflects both and at most one message names the final tier.
   - Given a reversal and a verification with no net change, then no line, message or history entry results.
   - Given a ledger change at 23:59:59 and a version effective at 00:00, then the change is computed on the old version, and 00:00 recomputes on the new one.
7. **AC-7 (BR-7, BR-17; edges 9, 34)** Given `tier.veteran`, when a version raising `tier.veteran_min_count` above the donor's count takes effect, then from 00:00 Asia/Tashkent on its date, not before, the tier is held with "Your tier is kept: Bedonor's tier rules changed on DATE" and no message. A lowering version raises donors silently with "Bedonor updated the tier rules on DATE". A version approved late starts at the next 00:00.
8. **AC-8 (BR-8; edge 11)** Given that hold, when an earlier record is reversed, then the held count drops by its weight on the hold's version, the tier is the higher of the recomputed held and computed tiers, and the hold ends when they meet.
9. **AC-9 (BR-7, BR-23; edge 14)** Given a lapsed donor or `donor_status.age_limit_reached`, then the tier stays without a hold, and at the age limit the progress line is hidden.
10. **AC-10 (BR-9; edges 12, 40)**
    - Given `excluded_from_counts` before the permanent deferral is visible, then nothing visible to anyone changes and nothing is sent.
    - Once the deferral is visible, the record leaves "What counts" unlabelled, both tracks stay held, and only the audit trail shows the hold.
    - Cancelling the deferral as an error restores the record silently.
11. **AC-11 (BR-10; edges 2, 32, 33)** Given 18 bulk-claimed records held by GMA-03, then:
    - the own tier rises at once, public surfaces keep the previous public tier, and "My tier" shows "Your public chip updates after a routine check";
    - clearance raises the public tier silently, and an overdue review keeps it;
    - GMA-03 BR-19 (d) holds and ladder holds never let held records into the public tier;
    - a false-evidence finding reverses the records under BR-14.
12. **AC-12 (BR-11; edges 3, 45, 49)** Given `tier.prospective`, the DPR-08 setting off, no `consent.optin.public_profile` (public profile, leaderboard rows) or `account.suspended`, then no public surface shows a chip or a placeholder. Under `identity_level.under_review`, pledge lists still show the chip. No chip shows a count, date, deferral, paid basis or hold, or sits beside a hidden blood group.
13. **AC-13 (BR-4, BR-12; edge 22)** Given a version with a folded reserved term, a missing or over-long name, `tier.beginner_min_count` other than 1, non-rising thresholds or a missing colour or icon, then the previous version stays, and GMA-02 shows the refusal with the failed check.
14. **AC-14 (BR-12)** Given `tier.steadfast`, then "My tier" shows the Faxriy note with a GAM-06 link and the legal-status note. A `tier.responsible` tier-up (seeded threshold equal to `recognition.regular_donor.min_donations_count`) carries the legal-status line.
15. **AC-15 (BR-13; edges 2, 46)** Given highest announced `tier.responsible`, when a bulk verification reaches `tier.veteran`, then one message names `tier.veteran` with one "Open my tier" button and no call to donate. Reaching `tier.beginner` sends none.
16. **AC-16 (BR-13, BR-22; edge 4)** Given highest announced `tier.experienced`, when a reversal drops a tier and a re-entered record restores it, then no message goes and "since" is unchanged.
17. **AC-17 (BR-13; edges 13, 30)** Given a deferral headline, `contact_restricted` or "recognition" off, when the tier rises, then nothing is sent now or later, and the marker shows until "My tier" opens.
18. **AC-18 (BR-13; edges 15, 16, 51)**
    - Given a message waiting through quiet hours (Ramadan exception included), then a higher rise replaces it, and a fall to or below the highest announced withdraws it.
    - Given a budget refusal, a passed send-by or no linked chat, then no message or SMS goes, the log shows a suppression rather than a failure, and the marker shows.
19. **AC-19 (BR-13; edge 41)** Given a GAM-03 badge message for the same ledger event, then one message carries both. From V1, a GAM-04 milestone notice carries the line and GAM-02 sends nothing. A same-day tier-up is not attempted before the LCY-01 thank-you's due time.
20. **AC-20 (BR-14; edges 3, 27)** Given `tier.dedicated` at exactly its threshold, when one record is reversed with `duplicate_record`, then the tier is `tier.responsible` and only SHD-05's notice goes, with "Your tier is now Responsible". A same-day edit from free to paid lowers the tier the same way.
21. **AC-21 (BR-15; edges 17, 38)** Given `account.suspended`, when the donor walks in and donates, then the tier recomputes without a public chip or message, and the chip returns silently at the sanction's end. `account.locked` changes nothing.
22. **AC-22 (BR-15; edge 19)** Given `account.pending_deletion`, then the chip hides and returns on cancellation. After `account.deleted`, the tier data is gone; a new account starts at `tier.prospective`, with tier-ups after claiming records.
23. **AC-23 (BR-15; edges 18, 39)** Given a merge, then the survivor is recomputed once without duplicates, keeps the higher of the two highest announced tiers, gets no tier-up, and its USR-02 notice carries the line. Reversing within `account.merge_reversal_days` recomputes both and restores each one's announced tier.
24. **AC-24 (BR-15)** Given `account.deceased` (V1), then nothing is sent, no chip is public and the tier stays for the family. An error reversal restores it silently; `account.archived` anonymises it.
25. **AC-25 (BR-16; edge 48)** Given any change outside BR-9, then donor and support see an entry with before, after, track, cause, reference and Asia/Tashkent time, and an audit entry exists. A renamed tier shows its new name in older entries.
26. **AC-26 (BR-18; edge 26)** Given a dependant (V1) reaching a tier, then only its tier changes, the proxy is messaged with its given name, and no chip is public. A pre-member (V2) has no tier.
27. **AC-27 (BR-19)** Given two donors identical except for tier, then matching, booking, segments, outreach, documents and partner offers treat them alike.
28. **AC-28 (BR-20; edge 24)** Given the flag off, then no chip, "My tier", S4, explainer or carried line shows, while staff and support views and recomputation continue. Switching it on sends nothing for the past. A donation in a region not yet enabled counts.
29. **AC-29 (BR-6, BR-21; edges 8, 20)** Given a self-report past the SLA, then "Taking longer than expected" shows ("Add a certificate" when it has no evidence). Given a failed recomputation, the last tier shows "Updating", nothing is sent, and the next success applies every rule.
30. **AC-30 (BR-1, BR-2; edges 21, 23, 25)** Given a switch to Russian, then chips and later messages use Russian names, and sent messages are not resent. The explainer says tiers authorise no request for money. Donations from closed centres, from foreign donors, and from staff recorded by a colleague count.
31. **AC-31 (BR-21)** Given rejected, unclaimed, withdrawn and reversed records, then "What counts" lists only the rejected one, with its CFG-07 text (generic when internal-only) and resubmission deadline. The import appears only as the DNR-07 prompt.
32. **AC-32 (BR-22; edges 29, 46)** Given records collected 05.03.2019, in 11.2020 (month-only) and on 14.02.2024, verified in reverse order, then each tier's "since" is its crossing record's date or MM.YYYY in collection-date order. A configuration rise shows the effective date.
33. **AC-33 (BR-23; edge 36)** Given `tier.legendary`, then "My tier" shows "You have reached the top tier" without a progress line, and further donations send no message.
34. **AC-34 (BR-24; edges 31, 44)** Given `consent.optin.public_profile` withdrawn, then the public profile and leaderboard rows lose the chip at once, while pledge lists follow DPR-08. Given `consent.health_data` withdrawn, counting continues.
35. **AC-35 (BR-25)** Given a related centre's registrar opening DNR-09, then only the tier chip and tier count show, read-only, with an audit entry. Support sees "What counts" and history as the donor does. Neither sees an exclusion hold, and acting on a donor's behalf changes nothing.
36. **AC-36 (BR-13; edge 37)** Given a withdrawn or outdated tier-up, when "Open my tier" is tapped, then the current tier shows.
37. **AC-37 (BR-7, BR-17; edge 43)** Given an `OD-03` decision that paid donations count, applied as GMA-02's paid rule, then donors with paid records rise silently with the rule-change note. Reversing the decision holds those tiers.
38. **AC-38 (BR-6, BR-13; edge 50)** Given a donation recorded offline at a mobile session (V1), then it counts only after sync, and any tier-up follows the sync.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations (BR-2) | They are free donations and count; flagged for review | Ministry / RBTC | Flag `replacement`; a ruling that they are not free applies as a counting-rule change with holds (BR-7) |
| `OD-03` | Paid donations (BR-2) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip ([01 §12.4] applies it to tiers) | Ministry / RBTC / product | GMA-02 paid rule; silent rises or holds (BR-7, BR-17) |
| `OD-04` | Private plasma centres (BR-2) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry; holds |
| `OD-09` | Form of the health-data consent that brings records to recognition (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-24 reads PRV-01 whatever form is decided |
| `OD-14` | Operator (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| OI-20 (CNF-53, CNF-54) | Rule C-4 (BR-9) | Rule C-4: the donation whose result led to the exclusion leaves every count silently; earlier ones keep counting | RBTC and Ministry of Health | BR-9; holds |
| CNF-55 | Degree certificates (BR-12) | Not issued by Bedonor until confirmed; path badges only | Ministry of Health | Copy only; GAM-04 |
| OI-14 | Display names (section 11) | [02 §16.10]; tier names as [02 §12.2] (confirmed here) | GAM-02 to GAM-07 | GMA-02 names |
| OI-19 | Multicomponent count (BR-3) | One count (rule C-3); Faxriy treatment under CNF-54 (confirmed here for tiers) | GAM-02, GAM-06 | SHD-03 type and GMA-02 weight |
| OI-22 | No demotion by configuration (BR-7) | No demotion until the ledger moves the donor | GMA-02 | Holds |

1. **Q-1 Public tier during review.** Settled by GMA-03 BR-3, which confirms BR-10 with the triggers of GMA-03 BR-19.
2. **Q-2 Lowering causes and hold arithmetic.** [02 §12.2.2] names only reversals and merges. It does not cover audited edits before the close-out, a correction under a hold, or holds caused by sex corrections and exclusions. Recommended: BR-7, BR-8. Owner: GMA-02 with the owner of 02-lifecycles.
3. **Q-3 Names.** Review every working name and the 24-character limit, above all "veteran donor" (never "faxriy") and "boshlang'ich donor". Recommended: section 11. Owner: LOC-03 and CFG-04 with RBTC communications.
4. **Q-4 Fairness at launch.** Plasma donors may give up to `cap.plasma_procedures_per_year_count` procedures a year [01 §3.4], while women's whole-blood intervals are longer [01 §3.2]. Recommended: weights and thresholds by sex off at launch, reviewed after 12 months with GMA-03 Q-7. Owner: product with RBTC.
5. **Q-5 Message policy.** One recognition message per ledger event, shared with GAM-03 and, from V1, GAM-04 (GAM-04 Q-6). A marker instead of a message for `tier.beginner`, configuration, clearance and merge rises (GMA-01 Q-3 follows). This narrows the side effect of [02 §12.2.1]. Recommended: BR-13. Owner: GAM-03 with the owner of 02-lifecycles.
6. **Q-6 Staff view.** Settled by DNR-09 BR-16 (BR-25).
7. **Q-7 Feature flag.** CFG-06's kill switches cover only abuse-prone surfaces. Recommended: a national "Donor tiers" flag, on (BR-20). Owner: CFG-06.
8. **Q-8 Beginner threshold.** Any `tier.beginner_min_count` other than 1 would leave donors with a counted donation in `tier.prospective`, which [02 §12.2.1] defines as "no counted donation". Recommended: lock it at 1 (BR-4). Owner: GMA-02 with the owner of 02-lifecycles.
9. **Q-9 Prospective chip.** [02 §12.2.1] lets `tier.prospective` show publicly as DPR-08 allows. Recommended: never (BR-11), so that paid-only and first-time donors are not labelled. Owner: DPR-08 with the owner of 02-lifecycles.
10. **Q-10 Data class and consent withdrawal.** GAM-06 and GAM-07 treat their counters as ordinary data, while GAM-04 and GAM-02 treat recognition as health-derived. PRV-01 has not said what withdrawing `consent.health_data` does to recognition. Recommended: section 10 and BR-24. Owner: PRV-01 with legal.
11. **Q-11 Exclusion timing.** [02 §7.5] rule C-4 removes the record at once. GAM-02 applies it when the deferral becomes visible to the donor, without a label (as GMA-03 BR-4), because earlier or labelled removal would point to a human-contact-only result ([00 §5.1]). Recommended: BR-9. Owner: RBTC and the Ministry of Health (CNF-53, CNF-54) with the owner of 02-lifecycles (OI-20).
12. **Q-12 Sex confirmation.** DPR-01 BR-10 allows a self-correction of sex, which could buy a tier under thresholds by sex. Recommended: only a desk-confirmed or state-verified sex selects the women's set (BR-5). Owner: GMA-02 with product.
13. **Q-13 No SMS for tier-ups.** CFG-05 can switch `sms.budgeted_fallback.promotional` on. Recommended: no SMS variant for the tier-up template (BR-13 (b)), keeping SMS cost and shared-phone exposure out of recognition. Owner: product with CFG-05.
