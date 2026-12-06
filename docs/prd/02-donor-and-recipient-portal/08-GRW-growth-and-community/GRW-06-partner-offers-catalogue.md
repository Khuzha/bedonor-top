# GRW-06 — Partner offers catalogue

| Field | Value |
|---|---|
| Feature ID | GRW-06 |
| Portal | Donor & Recipient Portal |
| Area | Growth and Community |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-05, PRV-01 |
| Related | GMA-05 (V2, depends on it); GRW-10 (V2); PRA-01, NTF-01 to NTF-04, SHD-08, CFG-05, CFG-06, CFG-07, ACC-03, DPR-01, SAF-01, SAF-03, SAF-04, USR-04, USR-06, TRS-03, GMA-03, GMA-08, LOC-01 to LOC-04, BOT-02, BOT-04, CNT-01, PRV-03, PRV-04 |

## 1. Summary

GRW-06 is the donor-facing catalogue of partner offers [00 §2.10 Partner offer]. Partners are businesses and institutions [00 §2.1 Partner] that offer non-cash thank-yous: theatre and cinema tickets, cafe cards, sport passes and telecom packs.

How it works:
- A donor can use the catalogue for a fixed period after a verified donation in the ledger (SHD-05).
- The donor must also turn on a separate partner-offers opt-in [00 §2.12 Opt-in] (PRV-01).
- The donor takes a code and shows it to the partner. Partners receive no personal data.

Presidential Resolution PP-348 (09.08.2022) names tickets and sport passes among donor rewards ([03 §1]; item number (unverified)). But donation is voluntary (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 4), and cash-like incentives backfire ([03 §13]; research gamification §4.3). So offers are modest and value-capped. They stay away from pre-donation moments and never touch medical data.

The catalogue serves [00 P1] and [00 P2]. The platform administrator [00 P9] runs it from seeded data until GMA-05 (V2) adds an editor.

Reference platforms:
- **Followed:** DonorSearch's bonus programme (promo codes, city limits, offers open 180 days after a confirmed donation).
- **Shaped the design:** DonorUA's discounts and Lifeblood's opt-in gifts.
- **Avoided:** the American Red Cross's e-gift cards and its promotions to deferred donors.

## 2. Goals and non-goals

**Goals**
- G-1 No code ever goes to an account that failed a gate at commit (BR-4, BR-13).
- G-2 25% of donors with an open window in launched regions opt in within six months (proposed).
- G-3 Fewer than 2 problem reports per 100 claims; every `asked_for_payment_or_card` report is reviewed within one working day.
- G-4 Every launched region has an active offer. DonorSearch found that offers limited to big cities hurt loyalty.
- G-5 No personal data goes to partners, and no notice is sent without the opt-in.

**Non-goals**
- Partner and offer editor, souvenirs, transport budgets, redemption reporting and any accumulated balance: GMA-05 (V2).
- Ride codes: GRW-10 (V2).
- Milestone items, badges and tiers: GAM-04, GAM-03, GAM-02.
- Event gifts: DRV-02.
- Statutory guarantees: DPR-06.
- Money ([01 §13] R-BEN-01).
- Partner accounts.

## 3. Users and roles

| Role | In GRW-06 |
|---|---|
| `guest`; `requester`, `org_lead` or `hospital_dept_user` without a donor profile | Read S1 and S2 |
| `donor` ([00 P1], [00 P2]; [00 P3, P4] when donating) | Own opt-in, codes and reports; claims need identity level 1 ([00 §4.2]) |
| `family_proxy`; centre roles | Nothing (BR-26, BR-9) |
| `platform_admin` ([00 P9]) | Seed maker or checker, never both ([00 §4.7 SG-3]); pause, close, codes, reissue, revocation, exports |
| `platform_moderator` ([00 P10]) | Misuse findings and sanctions (TRS-03, USR-04) |
| `support_agent` ([00 P10]) | Problem tickets (USR-06), seeing masked codes only (BR-26) |
| `compliance_officer`, `super_admin` | Read |
| `platform_analyst` | Aggregates only ([00 §4.7 SG-11]) |

Partners have no account at V1. They work with the operator under an agreement (BR-17).

## 4. User stories

1. As a first-time donor [00 P1], I want thank-you offers in my city, so that the visit feels appreciated.
2. As a regular donor [00 P2], I want offers without extra messages.
3. As a donor, I want to know until when offers are open, and why they are locked.
4. As a donor at a counter with no signal, I want my code in my Telegram chat.
5. As a relative who donated for my father [00 P3], I want no cheerful offer messages at a hard time.
6. As a donor whose code was refused at the counter, I want to report it and get a working code.
7. As a platform administrator [00 P9], I want to load, approve and pause offers safely.

## 5. How it works

### 5.1 Entry points

"Partner offers" (hamkor takliflari / предложения партнёров) can be reached from:
- the web menu and the mini-app menu (BOT-04);
- a public page;
- notice deep links (BOT-02, NTF-04);
- the status line, which DPR-02 may show;
- S6 in the Admin Portal.

### 5.2 Main flow
1. S1 shows the status line (BR-4), offers for the home region (DPR-01) and national offers.
2. If the donor has not opted in, S5 shows the PRA-01 text `consent.optin.partner_offers` and an optional "Tell me about new offers" box. Confirming records the consent (BR-20).
3. If the donor has a qualifying donation (BR-1), S1 reads "Open until DATE" (BR-2).
4. On S2, "Get code" on an `any_region` offer outside the home region first asks for confirmation (BR-10). It is then checked at commit (BR-13), the claim enters `offer_claim.active`, and S3 shows the code.
5. The partner applies its terms to the code. Bedonor learns nothing from this.
6. The donor may mark the code as used (BR-21). Otherwise it expires after one reminder (BR-22).

### 5.3 Alternative flows
- **Guest:** "Get code" leads to sign-in (ACC-01, ACC-02) and back to the offer.
- **A gate fails:** S1 shows the status line of the first failing gate.
- **Telegram-only donor:** the notice button opens the mini app (BOT-04), and "Send to my Telegram" returns the code to the chat.

### 5.4 States and transitions

`02-lifecycles` has no machine for offers or codes. This PRD proposes two machines owned by GRW-06 (Q-1):
- `partner_offer` (GMA-05 edits offers from V2);
- `offer_claim`.

They are proposed as a new [02 §12.7], with their parameters in [02 §16.10] and a row in [02 §15.2]. Display names are the state names in sentence case. Ending transitions carry CFG-07 codes ([02 R-3]), and every transition is audited ([02 R-2]).

**`partner_offer`**

| State | Meaning | Allowed transitions (who or what triggers) | Side effects |
|---|---|---|---|
| `draft` | In an uploaded seed version | → `pending_approval` (maker) | Discarded with its version |
| `pending_approval` | Awaits the checker | → `scheduled` or `active` (checker); → `draft` (checker, with a reason) | Task [personal, T] |
| `scheduled` | Approved; claim start not yet reached | → `active` (`system`, 00:00 on the claim start); → `closed` (as from `active`) | — |
| `active` | Listed and claimable | → `paused` (`platform_admin`; `system`: `codes_exhausted`); → `expired` (`system`, 23:59 on the claim end); → `closed` (`platform_admin`; `system`: `agreement_ended`, `removed_from_catalogue`) | New-offers notice |
| `paused` | Not listed; issued codes still work | → `active` (`platform_admin`; `system` when codes are added within the claim period); → `expired`; → `closed` | — |
| `expired`, `closed` | Claim period over, or ended early | → `archived` (`system`, `partner_offer.archive_after_days` after the later of the end and the use-until date) | Unissued codes voided; BR-18 |
| `archived` | Only aggregates and audit remain | None | — |

**`offer_claim`**

| State | Meaning | Allowed transitions (who or what triggers) | Side effects |
|---|---|---|---|
| `active` | Code revealed and usable | → `used` (`donor`); → `expired` (`system`, BR-14); → `revoked` (`platform_admin`; `system`, BR-25) | Reminder planned |
| `used` | Marked as used; the code stays visible | → `archived` | Reminder cancelled |
| `expired` | Ended without being used | → `archived` | — |
| `revoked` | Taken back: `code_faulty`, `misuse`, `partner_stopped_honouring`, `basis_removed`, `account_cascade` | → `archived` | Notify donor [personal, T] except for `code_faulty` and `account_cascade`; code added to the void list |
| `archived` | `offer_claim.archive_after_days` after leaving `active` | None | Account link removed |

Catalogue access is not a machine. It is derived ([02 R-10]): either "Open until DATE" or a BR-4 block.

### 5.5 Screens and key UI elements
- **S1 Catalogue:** status line; region filter (the home region by default); category chips with icons and words; offer cards (logo, title, benefit, regions, end date); "My codes (N)".
  - Empty state: "No offers in REGION yet".
  - Error state: "We could not load offers", with "Try again".
- **S2 Offer:** partner, benefit, declared value, terms, where, regions and dates; "Get code", or the reason it is unavailable. The safety line reads: "Bedonor and its partners never ask for payment, card details, one-time codes, your donor card or medical papers".
- **S3 Code:** the code in large monospace type, in groups of four, with a QR code; "Copy", "Send to my Telegram", "Mark as used", "Report a problem"; the end date and the terms as they stood when the code was taken.
- **S4 My codes:** "Active", "Used" and "Ended" tabs; ended codes show a neutral reason.
- **S5 Opt-in:** the consent text, an unchecked "Tell me about new offers" box, and "Turn on". Turning it off mirrors this.
- **S6 Admin (V1 interim):** seed versions with their validation report, submit, approve and return; per offer: state, codes left, claims and reports; pause, resume, close (optionally "Withdraw issued codes"), add or void codes, reissue, and the BR-27 exports.

**Channel matrix (V1)** ([00 §5.2])

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry and identification | Complete (ACC-01, ACC-02; guests read) | Handoff → mini app (BOT-02) | Complete (BOT-04) | None | None (BR-9) |
| Browse, opt in or out, get a code | Complete | Handoff → mini app | Complete | None (STOP ends budgeted SMS only, NTF-02) | None |
| Show or use the code | Complete | Partial: code in the chat via "Send to my Telegram" | Complete | None | None |
| My codes, mark used, report a problem | Complete | Handoff → mini app | Complete | None | None (Telegram support chat, USR-06) |
| Notices | Partial: inbox (NTF-04) | Notify | Partial: inbox | Notify (revocation only) | None |
| Recovery: gate failed, offer ended, code revoked | Complete (current status, [02 R-4]) | Notify | Complete | Notify (revocation only) | None |

## 6. Business rules

**Access**
- **BR-1 Qualifying donation.** A record qualifies only if all of the following hold:
  - it meets the base rule of [02 §7.5] (`donation.verified`, a full allogeneic donation, no `excluded_from_counts`);
  - it is free: a `paid` record never qualifies, in line with the `OD-03` default;
  - it comes from a facility whose capability policy counts recognition (CTR-05, `OD-04`);
  - if it carries `bulk_claim`, GMA-03 has cleared it (GMA-03 BR-19).

  Replacement donations qualify (`OD-02`). These never qualify: under-collected, autologous or unverified records, and visits without a record (Q-6).
- **BR-2 Window.** The window opens when a record qualifies. It closes at 23:59 Asia/Tashkent on the collection date plus `offer_claim.unlock_window_days` ([01 §1.4] R-DATE-01, R-DATE-02). It always counts from the collection date, never the verification date ([02 §7.5] C-2). The latest qualifying record sets the end; a record that is already past its window opens nothing.
- **BR-3 Stable once open.** Only three events recompute an open window: a reversal, an audited correction of the record's date, basis or type, and a merge. A later `excluded_from_counts` flag ([02 §7.5] C-4), processing state, deferral, result or reaction never changes it. This way the catalogue reveals no medical outcome ([00 §5.1]; Health Law 265-I Art. 45).
- **BR-4 Gates.** Anyone may browse. A claim must pass these gates in order, and the first failure is the status line:

| Order | Gate | Status line if it fails |
|---|---|---|
| 1 | GRW-06 is enabled for the home region and its kill switch is off (CFG-06, [02 R-7]) | "Partner offers are temporarily unavailable" or "Not yet available in your region" |
| 2 | `account.active` with no `restricted` flag blocking `claim_partner_offer` (SAF-04) | "Paused for your account until DATE" |
| 3 | The opt-in is on (BR-20) | "Turn on partner offers" |
| 4 | `identity_level.level_1` or `identity_level.level_2`; `identity_level.under_review` counts as level 0 ([00 §4.2]) | "Add your PINFL and document", or "We are checking your identity" |
| 5 | A window is open | "No donation in the last N days that opens offers", linked to the CNT-01 article "How partner offers open"; plus "Your donation on DATE is being checked" when a self-report in the window is `donation.pending_verification` |

- **BR-5 Medical blindness.** GRW-06 keeps only the collection date, the record reference and the `replacement` flag. It never reads or targets: blood group, Rh, phenotype, donation type or count, tier, badges, regular-donor or Faxriy status, deferrals, results or reactions (GAM-02 BR-19).

**Offers**
- **BR-6 Allowed offers.** Only non-cash discounts, free tickets or items, and telecom data or minutes packs, in six categories: culture, food, sport, telecom, learning, shopping. Never allowed ([00 §2.10 Partner offer], [01 §13] R-BEN-01, [03 §13]):
  - cash, cashback, or card, e-wallet or mobile-balance top-ups;
  - multi-merchant gift cards;
  - lotteries, loans or insurance;
  - alcohol, tobacco or gambling;
  - medicines, supplements, medical services or health claims;
  - political or religious bodies;
  - businesses that pay for blood or plasma;
  - ride codes (GRW-10).
- **BR-7 Value ceiling.** An offer's declared value in whole so'm (for a percentage discount, the largest discount per use) may not exceed `partner_offer.max_value_brv_multiple` × `constant.brv_uzs` [01 §12.2] on the approval date ([01 §13] R-BEN-02; Q-4).
- **BR-8 Wording.** An offer is a partner's thank-you to people who have donated. It is never a payment, a price or a reason to donate. Offer texts:
  - are non-emotive ([00 §5.6] WR-10);
  - never use "regular", "doimiy", "honorary" or "faxriy" ([01 §12.3]);
  - name no blood group, health effect or donor data;
  - pass the seed deny-list.

  S2 always shows the safety line (SAF-01).
- **BR-9 Away from donation moments.** GRW-06 gives no content, variable, widget or link to any of these:
  - self-checks (ELG-01, ELG-03);
  - questionnaires (APT-05, DNR-02);
  - booking, intent and reminder flows (APT-02 to APT-07);
  - request alerts and pledges (RSP-02 to RSP-05);
  - outreach (OUT-01 to OUT-04), NTF-05 or NTF-06;
  - desk screens (DNR-01 to DNR-09).

  Staff never see a donor's offers. A locked status links only to the explainer. Offers and codes get no share card (GRW-08).
- **BR-10 Regions.** Each offer lists region codes [03 §3] or "all". Under `claim_scope` `listed_regions`, only donors whose home region is listed may claim. Under `any_region`, anyone may claim after confirming "This offer can be used only in REGIONS".
- **BR-11 Codes.** A `unique` offer gives each claim one code from its pool. A `shared` offer shows one code to every claimant and is allowed for discounts only.
- **BR-12 Limits.** Per offer, a donor may make at most `per_donor_max_count` claims. Across offers, at most `offer_claim.donor_max_count` claims in any rolling `offer_claim.donor_window_days`. Revoked claims and reissues do not count. S2 then says "You have taken this offer" or shows the next possible date.
- **BR-13 Commit.** A claim is checked at commit against BR-4, BR-10, BR-12, the offer state and the pool ([02 R-4]). The first commit takes the last code. A repeated claim returns the existing one. A refused claim uses nothing. SAF-03 rate-limits claims per account, device and PINFL.
- **BR-14 Validity.** A claim ends at 23:59 on the earlier of the offer's use-until date and the code's own expiry. It keeps the terms version it was taken under.
- **BR-15 Pool.** When available codes fall to `partner_offer.low_pool_alert_percent`, `platform_admin` gets a Task. At zero, `system` pauses the offer (`codes_exhausted`). Adding codes during the claim period resumes it.

**Administration at V1**
- **BR-16 Seed versions.** Until GMA-05 ships, partners, offers, codes and this section's parameters arrive as seed versions. One `platform_admin` uploads a version and another approves or returns it ([00 §4.7 SG-3]).
  - A version applies atomically after the section 7 validation.
  - An offer missing from a later version closes (`removed_from_catalogue`).
  - Codes can only be added or voided.
  - A live use-until date may be extended but never shortened.

  The launch seed holds the partners and offers that the operator has signed for the regions CFG-06 enables first, their code files, and the parameter defaults below. With no approved seed, S1 shows its empty state.
- **BR-17 Partner agreement.** An offer's use-until date must fall within the partner's agreement (Q-7). The agreement obliges the partner to honour issued codes until then, to ask only for the code, and never to ask for health data, donor documents or payment details. On the agreement's end date, `system` closes the partner's offers (`agreement_ended`).
- **BR-18 Pause and close.** `platform_admin` pauses, resumes or closes an offer with a CFG-07 reason. Issued codes stay active unless the admin chooses "Withdraw issued codes"; that revokes them (`partner_stopped_honouring`) and notifies the holders.
- **BR-19 Reissue.** When the partner confirms a `code_not_accepted` report, `platform_admin` revokes the claim (`code_faulty`) and issues a new code, which does not count toward BR-12.

**Donor choices and messages**
- **BR-20 Opt-in.** The opt-in is off by default.
  - "Turn on" records `consent.optin.partner_offers` with the text version, channel and time (PRV-01, PRA-01).
  - "Tell me about new offers" sets the NTF-02 purpose `partner_offers`, which is also off by default (Q-3).
  - Withdrawing stops evaluation, claims and messages at once; codes already held stay in S4.
- **BR-21 Used.** A code marked as used stays visible under "Used" and gets no reminder. Partners never report use.
- **BR-22 Notices.** All notices need the opt-in and the purpose. Each is `personal`, B (promotional), Telegram and inbox only (its template has no SMS variant, CFG-05), and subject to caps and quiet hours (SHD-08); a withheld notice is dropped. The three notices:
  - **Unlock:** once per change from locked to open, `offer_claim.unlock_notice_delay_hours` after qualification, if the window is still open; never when the opening record carries `replacement`.
  - **New offers:** at `offer_claim.new_offers_notice_time` when an offer has become claimable, at most once every `offer_claim.new_offers_notice_min_days`.
  - **Expiry:** once per active claim, `offer_claim.expiry_reminder_days` before it ends.

  No message carries a code, invites a donation, announces a window ending or follows a deferral.
- **BR-23 Problems.** "Report a problem" opens a USR-06 ticket with a CFG-07 reason. The reasons `asked_for_payment_or_card` and `asked_for_health_or_documents` also raise an immediate Task. Reaching `partner_offer.problem_review_threshold_count` reports on one offer within `partner_offer.problem_review_window_days` raises a review Task. Only people pause offers.
- **BR-24 Misuse.** Selling or publishing codes, or claiming through several accounts, breaks the community rules. `platform_admin` revokes the claims (`misuse`), TRS-03 opens a case, and USR-04 or SAF-04 may block `claim_partner_offer`.

**Accounts, roles and exports**
- **BR-25 Cascades and corrections** ([02 §10.1], [02 §15.2]):

| State or event | Effect |
|---|---|
| `account.locked` | Notices continue |
| `account.suspended` | No claims or notices; S4 read-only |
| `account.banned` | Active claims revoked (`account_cascade`) |
| `account.pending_deletion` | No claims; S4 warns that codes will be deleted |
| `account.deleted` | Claims archived |
| `account.deceased` | All messages stop (USR-09) |
| `account.merged` | Claims move to the surviving account; BR-2 recomputed; BR-12 counts both accounts |
| Reversal (`donation: verified → reversed`) leaving no qualifying record | Catalogue locks silently; held codes stay usable |
| Reversal for false evidence (GMA-08 BR-22) | The claims that record opened are revoked (`basis_removed`) |

- **BR-26 Proxies and support.** A `family_proxy` cannot opt in or claim for a dependant ([00 §4.7 SG-9]). A `support_agent` sees only a claim's state, its dates and the last four characters of its code.
- **BR-27 Partner exports.** Each month, per offer, Bedonor exports:
  - counts of claims, "used" marks and problem reasons, with regional cells under `partner_offer.report_min_cell_count` merged [00 §2.9 Cell-size suppression];
  - issued and void code lists (codes and dates only).

  Nothing else about donors leaves Bedonor.

**Configurable parameters** (proposed for [02 §16.10], Q-1). At V1 they change only through an approved seed version; from V2 they change in GMA-05.

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `offer_claim.unlock_window_days` | 180 ([00 §2.10 Partner offer]) | 90-365 | `platform_admin`, maker and checker; glossary updated under [00 §1.5] |
| `offer_claim.donor_max_count`, `offer_claim.donor_window_days` | 4 per 30 days | 1-10; 7-90 | `platform_admin`, maker and checker |
| `offer_claim.unlock_notice_delay_hours` | 48 | 24-168 | Same |
| `offer_claim.new_offers_notice_min_days`, `offer_claim.new_offers_notice_time` | 14; 11:00 | 7-60; 09:00-19:00 | Same |
| `offer_claim.expiry_reminder_days` | 3 | 1-7 | Same |
| `partner_offer.low_pool_alert_percent` | 20 | 5-50 | Same |
| `partner_offer.problem_review_threshold_count`, `partner_offer.problem_review_window_days` | 5 in 7 days | 2-20; 1-30 | Same |
| `partner_offer.max_value_brv_multiple` | 1 | 0.1-2 | `platform_admin`, after the Q-4 sign-off |
| `offer_claim.archive_after_days`, `partner_offer.archive_after_days` | 365 | 90-1095 | `platform_admin` with `compliance_officer` (PRV-04) |
| `partner_offer.report_min_cell_count` | 10 | 5-50 | Same |
| Offer field `per_donor_max_count` | 1 | 1-3 | Per offer, in the seed |
| `constant.brv_uzs` [01 §12.2]; `contact_budget.promotional.*` and `quiet_hours.*` (CFG-05); `loc.fallback_chain.<locale>` (LOC-01) | Read only | — | Their owners |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Partner: legal name, INN | Text ≤ 200; 9 digits | Yes | INN format [03 §4] | Admin only |
| Partner: display name; logo, website, public phone | Text ≤ 60 per locale; image ≤ 100 KB; https URL; phone | Name in uz-Latn and ru | Domain on CNT-01's allowlist; phone format [03 §5] | Public |
| Partner: business contact, agreement reference and dates | Name, phone, email; text; dates | Yes | Agreement end on or after every use-until date | Personal data of partner staff; `platform_admin` only |
| Offer: category, redemption | Enumerations | Yes | Six categories; in_person, online, both | Public |
| Offer: title, summary, description, terms, where | Text ≤ 60, 120, 600, 1,000, 300 per locale | uz-Latn, ru | Passes the deny-list; contains no codes | Public; LOC-03 |
| Offer: benefit type and value; declared value | Enumeration; percent 1-100 or so'm; whole so'm | Yes | discount_percent, discount_amount, free_item, package; BR-7 | Public |
| Offer: regions, claim scope | ISO list or "all"; enumeration | Yes | SHD-01 codes; listed_regions, any_region | Public |
| Offer: code type, shared code | Enumeration; text 4-32 | Yes; shared code only for `shared` | A-Z, digits, hyphen; `shared` only for discounts | Shown only after a claim |
| Offer: claim start, claim end, use-until | Dates | Yes | start ≤ end ≤ use-until ≤ agreement end | Public |
| Offer: `per_donor_max_count`, total cap, terms version, state | Integers; state | Cap optional | 1-3; version increases on every text change | Admin only |
| Code: value, own expiry, status | Text 4-32; date; available, issued, voided | Expiry optional | Unique among the partner's codes | Masked for admins except exact search |
| Claim: offer, account, code, time, channel, region, terms version, end, state, used time, revocation reason, reissued-from, qualifying record | Mixed | System | — | Personal data. Donor and `platform_admin` see it; support sees it masked; the record reference is internal only |
| Problem report: reason, text | CFG-07 code; text ≤ 500 | Reason | — | Becomes a USR-06 ticket |
| Seed version: files, report, maker, checker, times | — | System | Maker ≠ checker | Audited |

**Reference data:**
- SHD-01 regions.
- The seed deny-list: the words in [00 §2.17], plus money, payment and health terms in every locale.
- PRA-01 `consent.optin.partner_offers`.
- CFG-07 families (Q-3):

| Family | Codes |
|---|---|
| `partner_offer_change` | `partner_request`, `agreement_ended`, `codes_exhausted`, `problem_reports`, `content_error`, `removed_from_catalogue`, `other` |
| `offer_claim_revocation` | `code_faulty`, `misuse`, `partner_stopped_honouring`, `basis_removed`, `account_cascade` |
| `offer_problem_report` | `code_not_accepted`, `terms_differ`, `asked_for_payment_or_card`, `asked_for_health_or_documents`, `place_closed`, `other` |

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two donors claim the last code at the same time; or one donor taps twice, uses two devices or retries | First commit wins. The other donor sees "All codes have been taken" and nothing counts. A repeat returns the existing claim (BR-13) |
| E-2 | Window or offer ends, a switch turns on, or a sanction starts while S2 is open | Refused at commit with the current status ([02 R-4]) |
| E-3 | Claim at 23:59 on the last day; device clock in another time zone | Server time in Asia/Tashkent decides ([02 R-5]) |
| E-4 | Late-verified self-report, or a donation recorded offline (SCH-07) | Opens only until its window ends (BR-2), and only after sync ([02 R-8]) |
| E-5 | Later laboratory exclusion, discarded units or a new deferral | No change and no message (BR-3) |
| E-6 | Only recent visit was paid, autologous, under-collected or a screening deferral | Generic locked status; nothing medical stated |
| E-7 | Donor changes home region | S1 follows at once; held codes unaffected; BR-12 limits region hopping |
| E-8 | Seed version fails validation, or the upload breaks | Nothing applies; the previous version stays (BR-16) |
| E-9 | Seed version changes a live offer's texts or regions | New claims follow; held claims keep their terms version (BR-14) |
| E-10 | Partner asks for the list of claimants | Refused; only BR-27 exports; authorities use PRA-04 |
| E-11 | Codes sold in a Telegram group | Void the codes with the partner, revoke (`misuse`), open a TRS-03 case (BR-24) |
| E-12 | Look-alike bot offers "free gifts" for a card number; cashier asks for a donor card | SAF-02 impersonation report, TRS-03 ([03 §6]); report `asked_for_health_or_documents` (BR-23) |
| E-13 | Relative donated for a patient who has since died | No unlock notice (BR-22); GRW-06 never reads the case or its compassionate closure (SHD-04) |
| E-14 | Telegram not linked or bot blocked; a cap or quiet hours withhold a notice | Inbox only, and "Send to my Telegram" is hidden; a withheld notice is dropped, while S1 still shows the facts |
| E-15 | Foreign donor keyed on a document number; non-+998 phone | Eligible at level 1; Telegram and inbox only |
| E-16 | Region not launched, or kill switch on, while the donor holds codes | Claims blocked; S4 stays readable ([02 R-7]) |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** a revealed code stays in the chat or a screenshot.
- **OL-2 No smartphone:** no access at V1. Neither the desk (BR-9) nor a proxy (BR-26) can claim. This gap is accepted.
- **OL-3 Shared phone:** notices never contain codes; S3 warns that the chat shows them; the app has a PIN lock (ACC-05).
- **OL-4 Low literacy:** icons with words, one action per screen, a large code with a QR code, and terms in plain words.
- **OL-5 Language:** uz-Latn, uz-Cyrl and ru, with Karakalpak and donor English from V1 (LOC-04). Codes are never transliterated.
- **OL-6 Data cost:** text loads first; logos are at most 100 KB and load lazily; low-bandwidth mode skips them (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Offers open | Catalogue opens; sent after the BR-22 delay | Donor with the opt-in and the purpose | `personal` | B (promotional) | Bot, inbox | "Partner offers are open for you until DATE" |
| New offers | BR-22 schedule | Same | `personal` | B (promotional) | Bot, inbox | Count, categories, region |
| Code ends soon | BR-22 expiry | Claimant with the purpose | `personal` | B (promotional) | Bot, inbox | Partner, offer, end date |
| Your code | "Send to my Telegram" | Claimant, `telegram_link.linked` chat only | `personal` | T | Bot | Code, end date, terms |
| Code no longer valid | `offer_claim: active → revoked`, except `code_faulty` and `account_cascade` | Claimant | `personal` | T | Bot, SMS fallback (GSM-7 Latin, no code), inbox | Neutral reason |
| Admin Tasks | Seed awaiting approval; pool low or empty; serious report; report threshold reached; agreement ending | `platform_admin` | `personal` | T | Admin Portal Task | — |

Templates follow [00 §5.1] MS-1 to MS-8; cascades override them (MS-6).

**Calls:** SHD-05 and GMA-03 (qualification); ACC-03, DPR-01, PRV-01, PRA-01; NTF-01 to NTF-04; SHD-08; CFG-05 to CFG-07; LOC-01 to LOC-03; SAF-01, SAF-03, SAF-04; USR-06; TRS-03; PRV-03; CNT-01.

**Called by:** SHD-05 (reversals, corrections); USR-04 and USR-09 (cascades); DPR-02 (status line); GMA-05 (V2).

## 10. Permissions and privacy

**Proposed [00 §4.6] row** (Q-2): "Partner offers (`GRW-06` V1; administration `GMA-05` V2)".

| Role | Access |
|---|---|
| `guest`, `requester`, `org_lead`, `hospital_dept_user` | Read |
| `donor` | Own |
| Centre roles, `regional_coordinator` | None |
| `super_admin`, `platform_moderator`, `compliance_officer` | Read |
| `platform_admin` | Full |
| `support_agent` | Read, with masked codes (BR-26) |
| `platform_analyst` | None, except aggregates under M59 |

**Legal basis and operator.**
- Donor data is processed on the opt-in: a consent under Personal Data Law ZRU-547 (2019) Art. 21 (as [00 §2.12 Consent] cites it), separate from both consent tiers.
- The data covered is the account, home region, identity-level gate, qualification result, claims and reports.
- No health data is processed (BR-3, BR-5), so neither the health-data consent nor `OD-09` applies.
- The operator is the platform operator (`OD-14`).
- Partner staff contacts rest on the partner agreement.
- Partners get no personal data, so they are neither operators nor processors, and no ZRU-547 Art. 31 transfer notice arises ([00 §2.1 Partner]).

**Retention.**

| Record | Kept until |
|---|---|
| Claims | `offer_claim.archive_after_days` |
| Offers | `partner_offer.archive_after_days` |
| Consents | Per PRV-01 |
| Seed versions and audit | Per PRV-04 |

A legal hold postpones archiving (PRA-02).

**Audit (PRV-03).** The audit records opt-in changes, claims, revocations, reissues, seed actions, pausing and closing, code changes, exports, support reads and exact-code searches.

## 11. Localization and regional notes

- Offer texts are required in uz-Latn and ru. LOC-02 converts uz-Cyrl, which is then reviewed. English and Karakalpak (LOC-04, V1) are optional and use `loc.fallback_chain.<locale>` (LOC-01).
- Codes, URLs and brand names are never translated or transliterated. Codes display as Latin capitals in monospace, in groups of four, and screen readers read them character by character.
- Formats: dates as DD.MM.YYYY in Asia/Tashkent; whole so'm with space separators [03 §9]; phones as +998 90 123 45 67 [03 §5]; region names from SHD-01 [03 §3].
- No cash rewards ([03 §13]). Quiet hours cover Ramadan. Partners outside Tashkent are recruited from launch (G-4).

## 12. Analytics and success metrics

**Events** (pseudonymous, ANA-02):
- `offers_viewed` (status)
- `offers_optin_changed`
- `offer_claimed` (category, region, channel)
- `offer_claim_refused` (gate or limit)
- `offer_code_sent_to_telegram`
- `offer_claim_used`, `offer_claim_expired`
- `offer_claim_revoked`, `offer_problem_reported` (reasons)
- notices sent, withheld and opened

**KPIs:**
- opt-in rate (G-2)
- claims per donor with an open window
- share of codes marked used
- reports per 100 claims (G-3)
- codes expired unused
- regions with an active offer (G-4)
- time from upload to approval
- 12-month return rate of claimants against non-claimants, reported as description, not cause

**Guardrail:** each quarter, the RBTC compares aggregate post-donation information (DEF-07) and confirmed-positive rates among first-time donors, between regions with and without live offers. A rise in regions with offers is an early signal of concealed contraindications (Q-6).

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2).** Given `offer_claim.unlock_window_days` = 180 and an opted-in donor at identity level 1 whose free, centre-recorded donation was collected on 01.03.2027, when the donor opens S1, then it reads "Open until 28.08.2027"; a claim at 23:59 on 28.08.2027 succeeds and one at 00:00 on 29.08.2027 is refused.
2. **AC-2 (BR-1; E-6).**
   - Given the only recent record is paid, under-collected or autologous, comes from a facility that does not count recognition, or carries a `bulk_claim` that GMA-03 has not cleared, when the donor opens S1, then the locked status shows.
   - Given a replacement donation instead, when the donor opens S1, then the catalogue opens.
3. **AC-3 (BR-2; E-4).**
   - Given a self-report collected 200 days ago, when it is verified today, then nothing opens.
   - Given a self-report collected 20 days ago, when it is verified today, then the catalogue opens until its collection date plus the window.
   - Given a self-report that is still pending, when the donor opens S1, then "Your donation on DATE is being checked" shows.
4. **AC-4 (BR-3; E-5).** Given an open window, when `excluded_from_counts` or a deferral is recorded, then the status, offers and messages stay unchanged.
5. **AC-5 (BR-25).** Given an active claim:
   - when its only qualifying record is reversed as entered in error, then the catalogue locks silently and the code stays active;
   - when the reversal is for false evidence, then the claim is revoked (`basis_removed`) and the donor is notified.
6. **AC-6 (BR-4; E-16).** Given each gate failing in turn, when the donor taps "Get code", then the claim is refused and S1 shows only the first failure, in BR-4 order. With the kill switch on, S4 still shows held codes.
7. **AC-7 (BR-5).** Given two donors in one region with open windows but different blood groups, tiers and donation counts, when they open S1, then they see the same offers. No seed field can target those attributes.
8. **AC-8 (BR-6 to BR-8, BR-11; E-8).** Given a seed row that contains any of the following, when the version is validated, then the row is refused with its reason and nothing in the version applies:
   - a mobile-balance top-up;
   - a value over the BR-7 ceiling;
   - the word "faxriy";
   - a shared code on a free item.
9. **AC-9 (BR-9).** Given the templates and screens of the features BR-9 lists, when they render, then none contains a GRW-06 variable, widget or link, and no staff screen shows codes.
10. **AC-10 (BR-10).** Given a donor whose home region is Buxoro viloyati:
    - when they claim a `listed_regions` offer for Samarqand viloyati, then the claim is refused;
    - when they claim an `any_region` offer there, then it succeeds after the confirmation.
11. **AC-11 (BR-13; E-1, E-2).**
    - Given one code left, when two donors commit at once, then exactly one succeeds and the other's attempt counts nothing.
    - When one donor double-taps, then the same code returns.
    - When the offer expires while S2 is open, then the claim is refused with the current status.
12. **AC-12 (BR-12).** Given a donor who has reached `offer_claim.donor_max_count` within the window, when they claim again, then the claim is refused and S2 shows the next possible date. Revoked claims and reissues do not count toward the limit.
13. **AC-13 (BR-14; E-9).** Given a use-until date of 30.06.2027 and a code that expires on 15.06.2027, when 23:59 on 15.06.2027 passes, then the claim becomes `expired`. A later text change leaves its terms version unchanged.
14. **AC-14 (BR-15).** Given the pool reaches the low threshold, when the next claim commits, then a Task is raised. When the pool is empty, the offer becomes `paused` (`codes_exhausted`). When codes are added within the claim period, it becomes `active` again.
15. **AC-15 (BR-16, BR-17).** Given a seed version, when it is processed, then:
    - its maker cannot approve it, and approval applies it atomically;
    - an offer missing from a later version becomes `closed`;
    - shortening a live use-until date, deleting codes, or an agreement ending before the use-until date is refused;
    - on the agreement's end date, the partner's offers close (`agreement_ended`).
16. **AC-16 (BR-18).** Given an offer with active claims:
    - when it is closed without "Withdraw issued codes", then its claims stay active;
    - when it is closed with that option, then the claims are revoked, holders are notified and the codes join the void list.
17. **AC-17 (BR-19, BR-23).**
    - Given a confirmed `code_not_accepted` report, when `platform_admin` reissues, then the old claim is revoked (`code_faulty`) without a notice, S3 shows the new code and the limits are unchanged.
    - When a report gives the reason `asked_for_payment_or_card`, then a Task is raised at once.
    - When reports reach the threshold, then a review Task is raised and the offer stays `active`.
18. **AC-18 (BR-20, BR-21).**
    - Given the opt-in is off, when the donor tries to claim, then the claim is refused and no notice is sent.
    - When the donor turns the opt-in on, then the text version, channel and time are recorded.
    - When the donor withdraws, then notices stop at once and S4 remains.
    - When a code is marked used, then it moves to "Used" and gets no reminder.
19. **AC-19 (BR-22; E-13, E-14).** Given an opted-in donor with the purpose on, when the catalogue opens, then one notice goes out `offer_claim.unlock_notice_delay_hours` later, outside quiet hours, by bot and inbox, never by SMS. In addition:
    - if the opening record carries `replacement`, no notice is sent;
    - a notice withheld by a cap is dropped;
    - no notice contains a code;
    - without a linked chat, the notice goes to the inbox and "Send to my Telegram" is hidden.
20. **AC-20 (BR-24; E-11).** Given a misuse finding, when `platform_admin` acts on it, then the claims are revoked (`misuse`) and a TRS-03 case opens. A sanction blocking `claim_partner_offer` refuses later claims.
21. **AC-21 (BR-25, BR-26).**
    - Given each account state in BR-25, when the donor or `system` acts, then claims, notices and S4 behave as listed.
    - After a merge, the surviving account holds both accounts' claims and BR-12 counts them all.
    - A `family_proxy` cannot turn on offers for a dependant.
    - A `support_agent` sees only the claim's state, its dates and the last four characters of its code.
22. **AC-22 (BR-27; E-10).** Given 7 claims in Jizzax viloyati and `partner_offer.report_min_cell_count` = 10, when the monthly export runs, then those claims are merged into "other regions" and the export contains no names, phone numbers, accounts or donation data.
23. **AC-23 (section 11; E-3).**
    - Given a uz-Cyrl reader and an offer written only in uz-Latn, when S2 opens, then the text appears converted while the code, URL and brand name stay unchanged.
    - Given a device clock set to UTC+3, when the donor claims at 23:30 device time on the claim end date, then the claim is refused.
24. **AC-24 (E-7, E-15).**
    - Given a donor who moves their home region from Buxoro viloyati to Toshkent shahri, when S1 reloads, then Toshkent shahri offers show and the donor's Buxoro codes stay active.
    - Given a foreign donor at level 1 with a non-+998 number, when they claim, then the claim succeeds and notices use only Telegram and the inbox.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Should `partner_offer` and `offer_claim` be added to `02-lifecycles` (section 12.7), with their parameters [02 §16.10], a claims row [02 §15.2] and a "Partner offers" column [02 §7.5]? | Yes, as in section 5.4, BR-1 and BR-25 | Lead product manager |
| Q-2 | Should [00 §4.6] get a partner-offers row, and should the glossary's "Partner offer" cite `offer_claim.unlock_window_days` instead of a number? | Yes, as in section 10, with the row number assigned under [00 §1.5] | Lead product manager with ACC-07 |
| Q-3 | Can other features add these items: PRA-01 `consent.optin.partner_offers`; NTF-02 purpose `partner_offers`; SAF-04 action `claim_partner_offer`; a SAF-03 claim throttle; the CFG-07 families in section 7; a CFG-06 kill switch? | Yes, as proposed. Each must be live before GRW-06 launches in a region | Owners of PRA-01, NTF-02, SAF-03, SAF-04, CFG-06 and CFG-07 |
| Q-4 | Are non-cash offers compatible with voluntary donation policy, and up to what value? | Yes, as PP-348 names tickets and sport passes [03 §1]; `partner_offer.max_value_brv_multiple` = 1 | Ministry of Health / RBTC with Legal |
| Q-5 | Is a free item income in kind for the donor, and who reports it? | The partner bears any duty under the agreement; Bedonor issues no tax documents. Free-item offers stay off until Legal confirms (nearest item: CNF-59) | Legal |
| Q-6 | Should a screening deferral also open offers, as event gifts reach all attendees [00 §2.10 Incentive rule]? | No, per [00 §2.10 Partner offer]. Revisit after two quarters of the section 12 guardrail | Product with RBTC |
| Q-7 | What should the partner agreement template contain, and should PRA-03 register it? | Legal keeps it, with the BR-17 and BR-27 clauses; the partner record stores the reference and dates | Legal |

**Open decisions and confirmations this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations open offers (BR-1) | They are free donations and count; flagged for review | Ministry / RBTC | The `replacement` flag on every record |
| `OD-03` | Paid donations never open offers (BR-1) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag; BR-1 follows any change |
| `OD-04` | Donations at private plasma centres open nothing | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | The CTR-05 capability "counts recognition" |
| `OD-14` | The platform operates partner-offer data; partners are not processors | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | The PRV-04 register entry for GRW-06 |
| CNF-59 | Nearest confirmation item to Q-5 | Exempt | Legal | Free-item offers stay off until Q-5 is answered |
