# GMA-05 — Partner offers, points and souvenir catalogue

| Field | Value |
|---|---|
| Feature ID | GMA-05 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops |
| Priority | V2 |
| Status | Draft |
| Depends on | SHD-05, GRW-06 |
| Related | Built on by GRW-10 (V2). Interacts with GAM-04, RPT-03, RPT-05, GMA-02, GMA-03, GMA-06, GMA-07, DNR-04, CTR-05, DPR-01, ACC-03, ACC-05, USR-01, USR-02, USR-04, USR-06, USR-09, SAF-01, SAF-03, SAF-04, TRS-03, PRV-01, PRV-03, PRV-04, PRA-01, PRA-02, NTF-01 to NTF-04, SHD-08, CFG-03, CFG-05, CFG-06, CFG-07, CNT-01, CNT-03, BOT-02, BOT-04, LOC-01 to LOC-04, ANA-02 |

## 1. Summary

GMA-05 is the Admin Portal workspace where the platform operator runs the non-cash thank-yous that sit beside recognition, plus the small donor wallet they need. It covers six things:

1. **Partners and offers.** The partner registry [00 §2.1 Partner] and the offer editor for the GRW-06 catalogue [00 §2.10 Partner offer]. It replaces GRW-06's V1 seed versions (GRW-06 BR-16) and adds the points offer: a partner offer paid for with points instead of opened by a recent donation.
2. **Transport budgets.** Funder-backed pools of ride codes or group seats. GRW-10 draws transport codes from them [00 §2.10 Transport code].
3. **Points.** A wallet [00 §2.9 Points] credited for free, centre-recorded donations in the verified donation ledger (SHD-05). Each credit has a pending state and an expiry date.
4. **Souvenirs.** Physical items that donors order with points and collect or receive by post.
5. **Item stock and fulfilment.** Counts of every physical recognition item at the central store, centres and collection points: souvenirs, GAM-04 milestone items and GMA-07 prize items. A central queue posts the parcels. In this PRD "item stock" never means blood stock (STK-01).
6. **Redemption reporting.** Exports for partners and funders without personal data, and the operator's points liability.

The platform administrator [00 P9] configures. Support agents and platform moderators [00 P10] answer donors, post parcels and review abuse. Donors such as [00 P1] and [00 P2] earn and redeem. Centre staff [00 P6, P8] receive and count milestone items.

Reference platforms:
- **Followed:** the American Red Cross's Blood Donor Rewards (a pending state before points can be used, expiry after the earning month, one merchandise store a year); the Japanese Red Cross's points, exchanged only for commemorative items, never cash; Hong Kong's GIFT·OF·LIFE souvenirs, with expiry reminders; DonorSearch's promo codes and yearly souvenirs (research: american-red-cross §2.13, gamification §2.8, donorsearch §2.12, §2.13).
- **Rejected:** e-gift cards (Red Cross, OneBlood, Vitalant); bonuses by blood group; credits for deferred attempts; DonorSearch's postage paid by the donor.

The frame is narrow:
- Donation is voluntary (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 4).
- Presidential Resolution PP-348 (09.08.2022) names tickets, sport passes and merchandise as donor rewards ([03 §1]; item number unverified).
- Cash-like rewards can crowd out safe donors (research: gamification §4.3).

So every benefit here meets SAF-01 BR-2. It is funded by the operator, a partner or a centre; non-cash and personal; issued after a centre-recorded event; value-capped; and it never depends on a medical outcome.

## 2. Goals and non-goals

**Goals**
- G-1 Every points credit traces to one qualifying ledger record, one approved bonus or one approved adjustment. No order or points-offer claim commits against points that were not spendable at that moment.
- G-2 No credit, price, bonus, limit or message varies with blood group, results, deferrals or reactions. A monthly audit sample finds no credit changed after its record was flagged `excluded_from_counts`.
- G-3 95% of postal orders are posted within `fulfilment.posting_due_working_days`; fewer than 5 parcels per 100 come back or are reported "Not received".
- G-4 Every region where points are enabled has at least one souvenir deliverable there; DonorSearch found big-city-only perks hurt loyalty.
- G-5 Quarterly count variance is below 2% of units at every location.
- G-6 No export to a partner or funder contains personal data, and every export is audited.
- G-7 Points liability and the 90-day expiry forecast are current daily. No transport budget issues more units than it holds.

**Non-goals** (owner in brackets)
- The donor offer catalogue: its opt-in, window gate, claims, code screens and offer notices (GRW-06). GMA-05 adds only the points mode and the points and souvenir screens of section 5.5.
- Issuing transport codes: triggers, release after check-in and abuse rules (GRW-10).
- Milestone earning, delivery choice, the souvenir period and centre posting (GAM-04, RPT-03).
- The award ladder (GMA-02); prize lines and their hand-over (GMA-07); bonus rules (GMA-06).
- Badges, tiers and leaderboards (GMA-01, GMA-02, GMA-03).
- Any money flow: buying or topping up points, postage, deposits, cash on delivery, conversion, transfer or gifting of points ([01 §13] R-BEN-01; SAF-01 BR-2).
- Points for anything except one's own donations: pledges, alerts, check-ins, referrals, volunteering and sharing earn nothing.
- Partner and funder accounts, and tax documents (Q-6).

## 3. Users and roles

| Role | In GMA-05 |
|---|---|
| `platform_admin` [00 P9] | Maker or checker, never both on one change ([00 §4.7 SG-3]): partners, offers, budgets, items, prices, parameters; adjustments; deliveries, transfers and write-off approvals; reports and exports |
| `platform_moderator` [00 P10] | Decides `rewards_pattern` review items and misuse findings (BR-35) |
| `support_agent` [00 P10] | Reads wallets and orders with masked addresses and codes; cancels an order at the donor's request ([00 §4.7 SG-9]); proposes adjustments |
| Fulfilment operator (designation, proposed) on `support_agent` or `platform_admin` | Works S8: sees addresses of queued parcels, prints labels, records postings, returns and collection-point hand-overs |
| `centre_admin` [00 P8] | Confirms budgets the centre funds; approves the centre's write-offs; reads the centre's budgets and item stock |
| `centre_coordinator` | Records items received, counts, damage and loss at the centre; requests items |
| `regional_coordinator` | Reads aggregates of budgets and item stock for the viloyat |
| `donor` [00 P1, P2] | Own wallet, orders and points-offer claims |
| `compliance_officer`, `super_admin` | Read; legal hold and retention (PRA-02, PRV-04) |
| `platform_analyst` | Aggregates only ([00 §4.7 SG-11]) |

Everyone else, including `guest` and `family_proxy`, has no access to points or souvenirs: a proxy cannot opt in or order for a dependant (GRW-06 BR-26; Q-10). `centre_registrar` [00 P6] works only in RPT-03, whose hand-overs move item stock automatically. Partners, suppliers and funders have no account. Permissions are proposed as a new row of [00 §4.6] (section 10, Q-2).

## 4. User stories

1. As a platform administrator [00 P9], I want to register a partner and its agreement once, and publish its offers only through a second approver.
2. As a platform administrator, I want a regional station's ride-code budget to pause itself when it runs out, so that we never promise rides nobody funds.
3. As a regular donor [00 P2], I want to see my points, what is pending and what expires when, so that I can choose a souvenir in time.
4. As a student donor [00 P1] who joined two days after donating, I want that donation to count.
5. As a donor in Nukus, I want to collect a souvenir nearby or receive it by post without paying anything.
6. As a fulfilment operator, I want one queue with due dates and labels, so that no parcel waits.
7. As a centre coordinator, I want to record the box of pins that arrived, so that "Items needed" stops showing a shortage.
8. Unhappy: as a donor whose parcel never came, I want to report it once and get it re-sent or my points back.
9. Unhappy: as a platform moderator [00 P10], I want orders from many accounts to one address held for review.
10. Unhappy: as a donor whose donation was entered on my account by mistake, I want a fair correction even though I already spent the points.

## 5. How it works

### 5.1 Entry points
- Admin Portal › Recognition › Rewards: S1 Overview, S2 Partners, S3 Offers, S4 Transport budgets, S5 Points, S6 Items, S7 Item stock, S8 Fulfilment and S9 Reports; Admin Portal Tasks.
- Blood Center Portal › Recognition › Item stock (C1), also linked from "Items needed" in RPT-03 S1.
- Donors: the "Points" and "Souvenirs" tabs added to the GRW-06 catalogue on the web and in the mini app (BOT-04); notice deep links (BOT-02); the inbox (NTF-04).
- Other features: GRW-10 reserves budget units; GAM-04, RPT-03 and GMA-07 move item stock.

### 5.2 Main flow

**A. Partner and offer.** Maker and checker are two `platform_admin` accounts.
1. The maker records the partner in S2: identity, contacts, the agreement and its clause checklist (BR-7). The checker approves: `partner: pending_approval → active`.
2. The maker creates an offer in S3 with the GRW-06 fields, an access mode and, for a points offer, a price, then uploads the code file. Validation runs (BR-9 to BR-11).
3. The checker approves with step-up: `partner_offer: pending_approval → scheduled` or `→ active` (GRW-06 section 5.4). Donors then claim in GRW-06.

**B. Transport budget.**
1. The maker creates a budget in S4 (BR-12).
2. The checker approves it. For a centre-funded budget, the centre's authorised signatory also confirms (BR-13). The budget then moves `transport_budget: pending_approval → scheduled` or `→ active`.
3. GRW-10 reserves, issues and releases units (BR-14).

**C. Earning points** (`system`).
1. The donor joins in W5: `consent.optin.points` is recorded, and qualifying donations inside the backdating window are credited at once (BR-17, BR-18).
2. A centre records a qualifying donation (DNR-04). A credit is created in `points_credit.pending_confirmation`, with its amount and expiry date (BR-18, BR-21).
3. Once the recording site's close-out is signed (RPT-05) and the holding days have passed, the credit becomes `available` (BR-20). One notice follows (BR-45).

**D. Items and item stock.**
1. The maker defines a souvenir in S6 as a `config_change` (CFG-03), and the checker approves it (BR-26 to BR-28).
2. An administrator records a delivery into the central store in S7 and sends units to collection points and centres (`item_transfer`). Receivers confirm the counts (BR-38).

**E. Order and fulfilment.**
1. The donor picks an item, a variant and a method in W2 and W3, and confirms with step-up. The checks of BR-29 run.
2. On success the order is `souvenir_order.placed`: the price is debited, one unit is reserved and an order code is issued (BR-30).
3. Collection: when the chosen collection point holds the unit, the order moves to `to_collect` at once; otherwise it waits as a backorder (BR-31). Staff check the identity document and the order code, then record `delivered` (BR-32).
4. Post: the order enters S8. The fulfilment operator prints the label and records the posting (`→ mailed`). "I received it", or the end of the mail window, gives `delivered`, and the address is deleted (BR-33).

**F. Reporting.** On the first operator working day of each month, S9 prepares partner, funder and supplier exports for the previous month. An administrator reviews and sends each one (BR-42, BR-43). Liability and item-stock positions are recomputed daily.

### 5.3 Alternative flows
- **A1 Points offer.** GRW-06 S2 shows the price and "Get code for N points" instead of the window line. The claim and the debit commit together (BR-10).
- **A2 Switch from seed versions.** At go-live, the last approved GRW-06 seed version becomes GMA-05's starting state, in one change approved by two administrators (BR-9).
- **A3 Milestone items posted centrally.** For a GMA-02 item marked "posted centrally", a GAM-04 post choice puts the award in S8, not in RPT-03 "To post" (BR-41).
- **A4 Prize items.** GMA-07 prize lines name GMA-05 items and reserve item stock at their collection point. Posting starts once `prize_award` gains `mailed` (GMA-07 Q-7; BR-41).
- **A5 Backorder.** The order waits with `backordered` until units arrive, or is cancelled with a refund after `souvenir_order.backorder_max_days` (BR-31).
- **A6 Cancellation.** The donor cancels before the label is printed; support cancels at the donor's request; `system` cancels on cascades and timers (BR-34).
- **A7 Return or "Not received".** The order goes back to `placed` for re-posting, up to `fulfilment.max_mailings_count` postings (BR-33).
- **A8 Adjustment.** Support proposes, or an administrator enters, a credit or debit with a reason (BR-24).
- **A9 Reversal after spending.** The spent part becomes points owed (BR-23).
- **A10 Partner-venue collection point.** The venue works from a printed hand-over list, which the fulfilment operator enters later (BR-32).

### 5.4 States and transitions

`02-lifecycles` has no machine for partners, budgets, points, orders or transfers. GMA-05 proposes the five below (Q-1), as new sections after [02 §12.6], with parameters in [02 §16.10] and rows in [02 §15.2]. It only reads `partner_offer` and `offer_claim` (GRW-06 section 5.4), `milestone_award` [02 §12.5], `prize_award` (GMA-07), `config_change` (CFG-03), `donation` [02 §7.2], `account` [02 §10.1] and `identity_level` [02 §8.4].

Every transition is audited ([02 R-2]) and checked at commit ([02 R-4]); ending transitions carry CFG-07 codes ([02 R-3]). `pending_confirmation` keeps the shared meaning of `pending_*` ([02 §1.2]): it waits for the close-out signature of the physician in charge [00 §4.4], under a timer.

**`partner`**

| State | Meaning | Allowed transitions (who or what) | Side effects |
|---|---|---|---|
| `draft` | Being prepared | → `pending_approval` (maker) | — |
| `pending_approval` | Awaits the checker | → `active` (checker); → `draft` (checker, with a comment) | Task [personal, T] |
| `active` | May hold offers and budgets | → `suspended` (`platform_admin`, code); → `expired` (`system`, 23:59 on the agreement end date); → `closed` (`platform_admin`, code) | Task `partner.agreement_end_warning_days` before the end |
| `suspended` | Temporarily stopped | → `active` (`platform_admin`); → `expired` (`system`, at the agreement end); → `closed` (`platform_admin`, code) | Live offers and budgets → `paused` (BR-8) |
| `expired`, `closed` | Agreement over | → `archived` (`system`, after `partner.archive_after_days`) | Offers → `closed` (`agreement_ended`); budgets → `closed` (`partner_ended`) |
| `archived` | Record and audit only | None | — |

**`transport_budget`**

| State | Meaning | Allowed transitions (who or what) | Side effects |
|---|---|---|---|
| `draft` | Being prepared | → `pending_approval` (maker) | — |
| `pending_approval` | Awaits the checker and, for a centre funder, the centre's confirmation | → `scheduled` or `active` (once both confirm); → `draft` (checker or centre, with a comment) | Tasks [personal, T] |
| `scheduled` | Approved; start date not reached | → `active` (`system`, 00:00 on the start date); → `closed` | — |
| `active` | GRW-10 may reserve units | → `paused` (`platform_admin`; `system`: `budget_exhausted`); → `expired` (`system`, 23:59 on the end date); → `closed` (`platform_admin`; `system`: `partner_ended`) | Low-level Task (BR-14) |
| `paused` | No new reservations; reserved units can still be issued or released | → `active` (`platform_admin`; `system` when units are added within the validity); → `expired`; → `closed` | — |
| `expired`, `closed` | No new reservations; units reserved at entry are issued or released by GRW-10 by the end of their visit day | → `archived` (`system`, `transport_budget.archive_after_days` after the end) | Unissued codes voided |
| `archived` | Aggregates and audit only | None | — |

**`points_credit`** (one per credit; spending lowers its remaining amount)

| State (display) | Meaning | Allowed transitions (who or what) | Side effects |
|---|---|---|---|
| `pending_confirmation` ("Pending") | Credited but not spendable: the close-out is unsigned or the holding days have not passed | → `available` (`system`, BR-20); → `reversed` (`system`, BR-23) | Shown with the expected date |
| `available` ("Available") | Spendable; remaining amount above zero | → `spent` (`system`, remaining reaches zero); → `expired` (`system`, 23:59 on the expiry date); → `reversed` (`system`) | Notice once per donation (BR-45) |
| `spent` ("Used") | Remaining amount is zero | → `available` (`system`, refund, BR-34); → `reversed` (`system`) | — |
| `expired` ("Expired") | Remaining amount lost on the expiry date | → `available` (`system`, overturned sanction, BR-44) | — |
| `reversed` ("Adjusted") | The basis no longer holds; remaining removed, spent part owed (BR-23) | None | Neutral line in the SHD-05 or USR-02 notice |
| `archived` | Anonymised `points_credit.archive_after_days` after `spent`, `expired` or `reversed` | None | — |

Debits (orders, points-offer claims, owed points, expiry, manual debits) and refunds are immutable entries in the wallet history, not machines. The balance is derived ([02 R-10]): spendable = remaining in `available` credits minus points owed, never shown below zero.

**`souvenir_order`** (flags `backordered`, `on_hold`)

| State | Meaning | Allowed transitions (who or what) | Side effects |
|---|---|---|---|
| `placed` | Points debited; one unit reserved at the fulfilling location | → `to_collect` (`system`, unit at the chosen collection point); → `mailed` (fulfilment operator); → `cancelled` (`donor` before the label print; `support_agent`; `platform_admin`; `platform_moderator`; `system`) | Order confirmation [personal, T] |
| `to_collect` | At the collection point; the collect window runs | → `delivered` (fulfilment operator or `platform_admin`; `donor` "I received it"); → `expired` (`system`); → `cancelled` (as from `placed`; the donor at any time) | Ready notice and one reminder [personal, T] |
| `mailed` | Posted | → `delivered` (`donor`; `system` after `souvenir_order.mail_window_days`); → `placed` (fulfilment operator records a return; `donor` reports "Not received"; BR-33) | Posted notice [personal, T] |
| `delivered` | Received | → `archived` | Address deleted |
| `cancelled`, `expired` | Ended without delivery; unit back in item stock | → `archived` | Refund (BR-34); notice [personal, T] |
| `archived` | `souvenir_order.archive_after_days` after the end | None | — |

**`item_transfer`** (flag `discrepancy`)

| State | Meaning | Allowed transitions (who or what) | Side effects |
|---|---|---|---|
| `in_transit` | Units left the source | → `received` (at a centre `centre_coordinator` or `centre_admin`; elsewhere the fulfilment operator or `platform_admin`); → `cancelled` (sender, before receipt) | Task after `item_transfer.receipt_reminder_days` |
| `received` | Counted in | → `archived` | A difference becomes an adjustment (BR-38) |
| `cancelled` | Units back at the source | → `archived` | — |
| `archived` | Retention end | None | — |

### 5.5 Screens and key UI elements

**Admin Portal**
- **S1 Overview:** tiles for live offers and pools; live budgets and units left; points outstanding, pending, owed and expiring within 90 days; orders due and overdue; backorders and holds; item-stock alerts; changes awaiting the viewer's approval. Each tile opens its list. Empty state: "Nothing needs attention".
- **S2 Partners:** list (name, roles, state, agreement end, live offers and budgets). The partner page shows identity, contacts, agreement, clause checklist, offers, budgets, items supplied and history, with "Submit", "Approve", "Return", "Suspend", "Resume", "Close" and "Extend agreement".
- **S3 Offers:** GRW-06 S6 moves here. It has the editor (GRW-06 fields, access mode, price), the code upload with its row report, a watermarked "Not public" preview of GRW-06 S2 per locale, the live actions (pause, resume, close, withdraw issued codes, add or void codes, reissue), and claims, codes left and problem reports.
- **S4 Transport budgets:** list, editor and monitor (units by state and day, by region and centre), with "Pause", "Resume", "Close" and "Add units".
- **S5 Points:** the rules as `config_change`, with a worked example ("A whole-blood donation on DATE earns N points, available from DATE, expiring DATE"); a liability dashboard; wallet lookup from USR-01 (credits and debits); "Adjust points".
- **S6 Items:** souvenirs, milestone items and prize items. The souvenir editor has names, images, variants, value, cost, price, window, regions, methods, limits and backorders, with a donor preview. Milestone and prize items are read-only apart from their item stock.
- **S7 Item stock:** a grid of locations by items (on hand, reserved, available, short) with "Record delivery", "Send items", "Record receipt", "Record count" and "Adjust", reorder suggestions and movement history.
- **S8 Fulfilment:** tabs "To post" (due date, item, source: souvenir, milestone or prize), "Backordered", "On hold", "Posted", "Returns" and "Collection points" (orders per point, "Print hand-over list", "Enter hand-over list"). The address shows only on the label screen. Actions "Record posting" and "Record return"; error "This order changed — refresh" ([02 R-4]).
- **S9 Reports:** report pickers, an export preview with suppression applied, and the send log.

**Blood Center Portal**
- **C1 Item stock:** the centre's items with on hand, reserved, short and reorder level; incoming transfers with "Record receipt" (counts per variant); "Record count"; "Report damage or loss"; "Request items"; history; a printable, watermarked item-stock sheet ([00 §5.3] DP-5).

**Donor, web and mini app** (tabs of the GRW-06 catalogue)
- **W1 Points** (Mening ballarim / Мои баллы): spendable points in large type; "Pending: N, expected DATE"; "Owed: N" with one plain line when any; the next expiry; history (donation at a centre on a date, national campaign bonus, order, refund, expiry, adjustment); "How points work" (CNT-01); "Leave the points programme". Not joined: an explainer and "Join". Error: "We could not load your points. They are safe." with "Try again".
- **W2 Souvenirs** (Esdalik sovg'alari / Сувениры): cards with picture, name, price and method icons, each showing "Order" or the reason it is unavailable ("Not enough points", "Limit reached until DATE", "Out of stock", "Not available in your region"). No countdowns or scarcity cues. Empty: "No souvenirs for REGION yet".
- **W3 Order:** variant; method (collection points with address, landmark and hours, or the post address form with its consent); a summary (price, balance after, deadlines); "Confirm order" with step-up; the safety line "Bedonor never asks you to pay for a souvenir or its delivery" (SAF-01).
- **W4 My orders:** "Open" and "Closed" tabs. Each order shows its state, the order code with a QR code for collection, tracking, "I received it", "Not received", "Cancel order" while allowed, and "Confirm address" after a return.
- **W5 Join:** the `consent.optin.points` text, an unchecked "Tell me about my points" box, "Join", and the line "Points count from donations on or after DATE".

**Channel matrix (V2)** ([00 §5.2]; points offers follow GRW-06's matrix)

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry and identification | Complete (ACC-01, ACC-02) | Handoff → mini app (BOT-02) | Complete (BOT-04) | None | None (BR-5) |
| Join or leave the points programme | Complete | Handoff → mini app | Complete | None | None |
| Balance, pending points and expiry | Complete | Notify (points notices) | Complete | None | None |
| Order a souvenir | Complete | Handoff → mini app | Complete | None | None |
| Collect at a collection point | Complete (code and QR) | Partial: order code in the confirmation | Complete | Notify (ready notice, no code) | None (Q-8) |
| Posted, received, "Not received", cancel | Complete | Notify, with "I received it" and "Not received" buttons (BOT-02) | Complete | Notify | None |
| Recovery: refused at commit, order changed, held | Complete (current status, [02 R-4]) | Notify | Complete | Notify (cancellation only) | None |

## 6. Business rules

**General**
- **BR-1 Permitted benefit.** Every GMA-05 benefit (offer, points, souvenir, transport unit) meets SAF-01 BR-2 (a) to (e) and is listed on the "Safety and scams" page of each region where it is live (SAF-01 BR-8). Nothing in GMA-05 sells, tops up, transfers, converts or gives away points. No order costs the donor money: no postage, no deposit, no cash on delivery. Points have no so'm value anywhere in the product ([01 §13] R-BEN-01).
- **BR-2 Medical blindness.** This extends GRW-06 BR-5 to points, souvenirs and budgets.
  - A credit reads only: the record's state and verification source; the flags `paid`, `replacement`, `autologous` and `under_collected`; the donation type; the collection date; the recording site and its centre's CTR-05 capability; and the site's close-out status.
  - No GMA-05 rule, price, bonus, limit, target, report filter or message may read: blood group, Rh or phenotype; donation processing or `excluded_from_counts`; deferrals, results or reactions; `donor_status`; tier, badges, or regular-donor or Faxriy status. The legal basis is Health Law 265-I Art. 45 and [00 §5.1].
- **BR-3 Wording.** Every GMA-05 text passes the GMA-01 BR-20 reserved-term check, with one exception: points texts and prices may use the points word (ball / балл / points). Texts are non-emotive ([00 §5.6] WR-10). They never present an item as a reason or payment for donating, never name a blood group or health effect, and never state a so'm amount other than a partner's own discount. uz-Latn and ru are required (section 11).
- **BR-4 Value ceilings.** On its approval date, a declared value may not exceed its multiple of `constant.brv_uzs` [01 §12.2], computed under [01 §13] R-BEN-02:
  - an offer: `partner_offer.max_value_brv_multiple` (GRW-06 BR-7);
  - a souvenir (the higher of the operator's unit cost and the supplier's retail value): `souvenir_item.max_value_brv_multiple`;
  - one ride code's face value: `transport_budget.max_code_value_brv_multiple`.

  Approved objects keep their check when `constant.brv_uzs` changes; their next edit is checked against the new value.
- **BR-5 Away from donation moments.** GRW-06 BR-9 applies to every GMA-05 surface and message.
  - Points, prices and souvenirs never appear in self-checks, questionnaires, booking, intent, reminder, alert, pledge or outreach flows, or on desk screens. Staff never see a donor's wallet.
  - The only exceptions are RPT-03's existing milestone hand-over and GRW-10's transport units, which appear only inside GRW-10's own flows.
  - Points offers and souvenirs show only to signed-in donors. They are never shown to guests and never indexed.
- **BR-6 Maker and checker.** Every partner, offer, budget, item version, price and GMA-05 parameter takes effect only after a second `platform_admin` approves it with step-up ([00 §4.7 SG-3, SG-4]).
  - Parameters and item versions use `config_change` as CFG-03 BR-4 describes. Partners, offers and budgets use their own `pending_approval` state.
  - One change may be open per object.
  - Nobody approves their own change, or acts on their own wallet, orders or adjustments ([00 §4.7 SG-2]).

**Partners and offers**
- **BR-7 Partner record.** A partner needs a legal name, INN [03 §4], display names in uz-Latn and ru, a business contact, at least one role (offer provider, transport funder, item supplier), and an agreement.
  - The agreement needs a reference, start and end dates and a signed copy.
  - It must contain the GRW-06 BR-17 clauses: honour issued codes until their use-until date; ask only for the code; never ask for health data, donor documents or payment details. For a funder, it must also commit to fund its budgets. The maker ticks each clause.
  - A business on the GRW-06 BR-6 exclusion list cannot be a partner. This includes any business that pays for blood or plasma (`OD-04` default).
  - Partners never receive personal data ([00 §2.1 Partner]).
- **BR-8 Partner suspension and end.**
  - `partner: active → suspended` pauses its live offers (`partner_offer: active → paused`) and budgets (`transport_budget: active → paused`); issued codes stay valid. Resuming reactivates only what the suspension paused.
  - At `expired` or `closed`, offers close with `agreement_ended` (GRW-06 BR-17) and budgets with `partner_ended`.
  - An agreement end date may be extended, but never set before a live offer's use-until date or a live budget's end date.
- **BR-9 Offer editor.** GMA-05 edits every `partner_offer` with the validations of GRW-06 BR-6 to BR-8, BR-10, BR-11, BR-14 and BR-17.
  - Once an offer is live, codes are only added or voided, use-until dates are only extended, and a text change creates a new terms version.
  - At go-live, the last approved GRW-06 seed version becomes the starting state, in one change approved by two administrators. Offers, codes, claims, parameter values and audit carry over unchanged, and seed uploads stop (GRW-06 BR-16).
  - From then on, GRW-06 parameters change only through `config_change` in S5.
- **BR-10 Points offers.** An offer's access mode is either `window` (GRW-06 BR-4 gate 5) or `points`.
  - A points offer costs 1 to `partner_offer.max_points_price_count` points. Instead of gate 5, it needs: a current points opt-in (BR-17); spendable points at least equal to the price; and no SAF-04 restriction on `redeem_points`.
  - GRW-06 BR-12 and BR-13 apply unchanged, and the claim and its debit commit together (BR-30).
  - A `code_faulty` reissue costs nothing. Revocation for `code_faulty` without a reissue, or for `partner_stopped_honouring`, refunds the price. Revocation for `misuse` does not.
  - A points offer never uses the GRW-06 window, and a window offer never costs points.
- **BR-11 Code pools.** A code file holds one code per row: A-Z, digits and hyphen, 4 to 32 characters, unique among the partner's codes, with an optional expiry date.
  - The whole file is accepted or refused, with a row-level report.
  - Codes are never deleted. They are voided singly or by range with a CFG-07 code and listed in the partner's void list.
  - Screens mask codes to their last four characters. An exact-code search shows the full code and is audited.
  - GRW-06 BR-15 (low-pool alert and automatic pause) applies to offers; BR-14 applies to budgets.

**Transport budgets (for GRW-10)**
- **BR-12 Budget definition.** A budget has:
  - a funder: an `active` partner, or a centre (BR-13);
  - a type: `ride_codes` (one unit is one pooled code whose face value meets BR-4) or `group_seats` (one unit is one seat on transport the funder arranges, booked by GRW-10);
  - a scope: regions, and optionally centres, sites or one event code (SHD-07);
  - start and end dates, and a quantity (for ride codes, the codes loaded);
  - `units_per_visit` (1 or 2), a per-donor limit (default `transport_budget.per_donor_max_count` per `transport_budget.per_donor_window_days`) and an optional daily cap;
  - the GRW-10 triggers it accepts: booking, intent and accepted pledge.
- **BR-13 Centre-funded budgets.** A centre-funded budget also needs confirmation, with step-up, from that centre's `centre_admin` holding the authorised signatory designation [00 §4.4]. Its scope may contain only the centre's own sites and events. Changes to quantity, dates or scope need the same confirmation. The centre's administrators see its use.
- **BR-14 Units and commit.** A unit is available, reserved (held by GRW-10 for one visit), issued or voided.
  - GRW-10 reserves only in `transport_budget.active` and within every limit, checked at commit ([02 R-4]). The first commit takes the last unit.
  - When several budgets fit a visit, the one with the narrowest scope is used (event, then site, then centre, then region); among equals, the one that ends first.
  - At `transport_budget.low_alert_percent` of units left, the platform administrators and the funder's administrators get a Task. At zero, `system` pauses the budget (`budget_exhausted`). Units added within the validity resume it.
- **BR-15 Not a reward.** Transport units never cost points and never appear in the points or souvenir catalogues. No setting may make a unit depend on the attendance outcome, the blood group or any BR-2 attribute, so a unit never rewards donating over being deferred ([00 §2.10 Incentive rule]).

**Points**
- **BR-16 Where points exist.** Points exist only for donors whose home region (DPR-01) has the proposed CFG-06 flag "Points and souvenirs" on, checked when crediting and when ordering (Q-4).
  - Turning the flag off stops crediting and ordering in that region. Wallets keep their points and expiry dates, and open orders continue.
  - The proposed kill switch "Points redemption" blocks orders and points-offer claims only. Crediting and the fulfilment of open orders continue ([02 R-7]).
- **BR-17 Joining and leaving.** The wallet opens when the donor accepts `consent.optin.points`. This proposed PRA-01 key is off by default and separate from the partner-offers opt-in. The text version, channel and time are recorded (PRV-01).
  - Joining is open at any identity level. Ordering and points-offer claims need `identity_level.level_1` or `identity_level.level_2`; `identity_level.under_review` counts as level 0 ([00 §4.2]).
  - Leaving takes effect at once, after a screen showing the points that will be lost and the open orders.
  - On leaving, remaining points are forfeited and orders in `placed` or `to_collect` are cancelled without refund (`optin_withdrawn`). `mailed` orders complete.
  - A new opt-in starts from zero, apart from BR-18 backdating.
- **BR-18 Qualifying donations.** One credit is created for each ledger record that meets all of these:
  - it is `donation.verified`, centre-recorded (DNR-04), and a full allogeneic donation from `attendance.completed`. This is the base rule of [02 §7.5] without its `excluded_from_counts` test (BR-22);
  - it has no `paid` flag (`OD-03` default);
  - it was recorded at a facility whose CTR-05 capability counts recognition (`OD-04` default);
  - its collection date is on or after both the date the region's flag was turned on and the opt-in date minus `points_credit.optin_backdate_days`.

  Replacement donations qualify (`OD-02` default). Certificate-verified and claimed legacy records never earn points (Q-7), and neither do under-collected, autologous, `samples_only`, deferred or aborted visits.

  The amount is `points_credit.earn_<type>_count` for the record's donation type, using the type tokens of [01 §1.3]. A record is credited at most once, ever.
- **BR-19 National campaign bonus.** A GMA-06 bonus rule may carry a points amount (proposed, Q-4). Such a rule names a national campaign window (CNT-03), regions and, optionally, donation types, never a BR-2 attribute.
  - A qualifying record collected at a site inside the rule gets one linked bonus credit, capped at `points_credit.bonus_max_count`.
  - The bonus is decided once, when the donation credit is created. It follows that credit's pending, expiry and reversal rules.
  - A record gets at most one bonus.
- **BR-20 Pending.** A credit becomes `available` at the later of two moments:
  - 00:00 on the collection date plus `points_credit.pending_days`;
  - the signature of the recording site's close-out for that date (RPT-05).

  Without a close-out by the collection date plus `points_credit.pending_max_days`, it matures on that date (`OD-13` default). W1 shows "expected DATE" from the first condition.
- **BR-21 Expiry and order of use.** Each credit expires at 23:59 on the last day of the month that is `points_credit.expiry_months` after its collection month ([01 §1.4] R-DATE-01, R-DATE-03).
  - Debits use the credit that expires first, then the oldest.
  - No deferral, pregnancy or suspension extends an expiry date (BR-2). The only exception is BR-44.
  - A reminder goes `points_credit.expiry_reminder_days` before the first date on which at least `points_credit.expiry_reminder_min_count` points expire.
- **BR-22 Stability.** A credit changes only through:
  - a reversal of its record;
  - an audited correction of the record's type, date, basis or facility;
  - an account merge, or its reversal;
  - BR-44.

  Laboratory and processing states, deferrals, results, reactions and `excluded_from_counts` ([02 §7.5] C-4) never change a credit or trigger a message. A vanishing credit would disclose a result before the physician does ([01 §8.3] N-01, N-02).
- **BR-23 Reversals and corrections.** On `donation: verified → reversed`:
  - a `pending_confirmation` credit becomes `reversed`;
  - an `available` or `spent` credit becomes `reversed`, its remaining amount is removed, and its spent part is added to points owed;
  - new credits pay owed points first;
  - orders and claims stand, and nothing delivered is recalled.

  A type correction credits or owes the difference. A date correction recomputes pending and expiry. A basis changed to paid, or a facility that no longer counts, is treated as a reversal. Credits move with their records in a merge (USR-02).

  GMA-05 sends no message of its own. One neutral line rides in the SHD-05 or USR-02 notice.
- **BR-24 Manual adjustments.** A `platform_admin` credits or debits a wallet with a CFG-07 `points_adjustment` code and a note of 10 to 500 characters.
  - A `support_agent` may only propose an adjustment.
  - An adjustment above `points_credit.adjustment_second_approval_count` points needs a second administrator. None may exceed `points_credit.adjustment_max_count`.
  - A credit adjustment expires under the BR-21 calendar rule, counted from its month.
- **BR-25 Personal points.** Points cannot be transferred, sold, pooled for a team or inherited. A merge combines only one person's duplicate accounts (USR-02).
  - Ordering for others, reselling souvenirs or codes, or using several accounts breaks the community rules (PRA-01).
  - A `platform_moderator` may then cancel open orders without refund (`misuse`) and open a TRS-03 case. USR-04 or SAF-04 may restrict `redeem_points`.

**Souvenirs and orders**
- **BR-26 Item definitions.** An item has a kind:
  - `souvenir`: ordered with points;
  - `milestone_item`: mirrors a GMA-02 ladder item for item-stock purposes only;
  - `prize_item`: named by GMA-07 prize lines.

  Every item has names and descriptions per locale, one to three images, up to `souvenir_item.max_variants_count` variants (with item stock kept per variant), and a declared value (BR-4).

  A souvenir also has a points price, an order window, regions, delivery methods, a per-donor limit, a backorder switch, an optional total cap (it stops being orderable when the cap is reached) and an "orderable" switch.

  Orders keep the price and texts of the version they were placed under. The GAM-04 souvenir period (`milestone_award.souvenir_period`) applies only to milestone items.
- **BR-27 Regions and methods.** A souvenir lists region codes [03 §3] or "all", with the methods `collect` and/or `post`.
  - `collect` offers the active GMA-07 collection points in the donor's home region that hold the item or have it in transit.
  - `post` accepts addresses in Uzbekistan only, under the GAM-04 BR-12 address rules and a purpose-bound consent recorded at entry.
  - Centres are not collection points for souvenirs or prize items at V2 (Q-8). An item with no method available in a region is not listed there.
- **BR-28 Limits.** A donor may place at most `souvenir_order.donor_max_count` orders in any rolling `souvenir_order.donor_window_days`, and no more of one item than its per-donor limit in that window.
  - Cancelled and expired orders do not count.
  - A donor may have only one order in `placed` at a time.
  - W2 shows the next possible date.
- **BR-29 Order commit.** "Confirm order" needs step-up (ACC-05). It is checked at commit in this order, and the first failure is shown:
  1. the flag is on and the kill switch is off (BR-16);
  2. `account.active` without a SAF-04 restriction on `redeem_points`;
  3. the points opt-in is current;
  4. identity level 1 or higher;
  5. the item is orderable, in its window and listed for the home region;
  6. the limits of BR-28 are met;
  7. spendable points are at least the price;
  8. a unit is available at the fulfilling location, or the item allows backorders;
  9. the address or collection point is valid.

  The first commit wins ([02 R-4]). A repeated tap returns the existing order. A refused order debits and reserves nothing.
- **BR-30 Debit and reservation.** In one commit:
  - the price is debited in the BR-21 order;
  - one unit is reserved at the central store (post) or at the chosen point (collect);
  - the order gets an eight-character code from the PUB-03 BR-21 alphabet, as GMA-07 BR-20 uses it, never reused.

  Prices are whole points.
- **BR-31 Backorders.** When an item allows backorders and no unit is available, the order is accepted with `backordered`. W4 shows the expected date of a transfer in transit, or "We will tell you when it is ready".
  - Arriving units go to orders in order-time order.
  - After `souvenir_order.backorder_max_days`, `system` cancels the order with a full refund (`backorder_time_exceeded`).
- **BR-32 Collection.** Once a unit is reserved at the chosen point, the order moves to `to_collect` and `souvenir_order.collect_window_days` starts. One reminder goes `souvenir_order.collect_reminder_days` before the end.
  - At hand-over, staff check an identity document against the order name, and the order code, then mark `delivered`. They do it at once, or by entering a printed hand-over list within `prize_award.handover_entry_working_days`, as in GMA-07 BR-22. The list shows only the order code, the given name with the surname's initial, and the item.
  - Nobody else may collect for the donor.
  - When the window ends, the order moves to `expired`: the unit returns to item stock and the points are refunded (BR-34).
- **BR-33 Posting, returns and "Not received".** A postal order is due `fulfilment.posting_due_working_days` operator working days after it is placed or its backorder is filled. Operator working days are Monday to Friday, without the CFG-03 holidays and with its moved working days.
  - The fulfilment operator records the posting: a date that is not in the future, the service and an optional tracking number. This commits `→ mailed`.
  - The label carries the DPR-01 name (Familiya Ism), the address, the order code and the operator's public phone. It never carries the donor's phone ([00 §4.7 SG-8]).
  - "I received it", or `souvenir_order.mail_window_days` without a report, gives `delivered`.
  - A recorded return, or one "Not received" within the window, gives `mailed → placed`. The donor confirms or changes the address, or switches to collection.
  - After `fulfilment.max_mailings_count` postings, or `fulfilment.not_received_limit_count` reports on the account, post is withdrawn and the order is cancelled with a refund.
- **BR-34 Cancellation and refunds.**
  - The donor may cancel a `placed` order until its label is printed, and a `to_collect` order at any time.
  - A `support_agent` may cancel at the donor's request, recorded as on-behalf ([00 §4.7 SG-9]).
  - Staff cancel with a CFG-07 `order_end` code.
  - Every cancellation and expiry returns the unit to item stock. It also refunds the price, except for `misuse` and `optin_withdrawn`.
  - A refund returns each debited amount to its original credit. An amount whose credit has expired, or expires within `points_credit.refund_grace_days`, gets a new expiry `points_credit.refund_grace_days` after the refund.
- **BR-35 Holds and abuse review.** An order is flagged `on_hold`, and fulfilment stops, when:
  - its normalised address, or the collecting identity document, was used by more than `fulfilment.address_reuse_max_accounts` accounts within `fulfilment.address_reuse_window_days`;
  - or the account has an open TRS-03 case or a GMA-03 anti-gaming flag;
  - or the wallet received more than `points_credit.adjustment_second_approval_count` adjustment points within `souvenir_order.donor_window_days`.

  The system opens a GMA-03 review item of type `rewards_pattern` (proposed), due within `badge_award.review_sla_working_days` (GMA-03 BR-18). The donor sees "Your order is being checked", without a reason.

  A `platform_moderator` decides "Clear", which lifts the hold and restarts the due date, or "Misuse found" (BR-25). Suspicion alone cancels nothing.

**Item stock**
- **BR-36 Locations and positions.** Item stock is held at the central stores, at each `centre.active` centre in a region where GAM-04's "Physical milestone items" flag is on (GAM-04 BR-23), at each GMA-07 collection point, and in transit.
  - Per location and variant, the system keeps on hand, reserved, available (on hand minus reserved, never below zero) and short (reserved beyond on hand). Short feeds RPT-03 "Items needed".
  - Item stock never blocks a GAM-04, RPT-03 or GMA-07 transition (RPT-03 E-5).
- **BR-37 Automatic movements.**
  - Milestone awards: `milestone_award: → to_collect` reserves a unit at the handling centre. `→ delivered` consumes it. `→ expired` or `→ revoked` before delivery releases it. A move between centres moves the reservation. `→ mailed` consumes a unit at the posting location.
  - Prize awards: a GMA-07 award reserves a unit at its collection point (`→ to_collect`) or at the central store (`→ ceremony_listed`). `→ delivered` consumes it. `declined`, `expired` and undelivered `revoked` release it.
  - Souvenir orders reserve under BR-30, consume at `mailed` or at collection, and release on cancellation or expiry.
  - Parcels: a returned parcel goes back into item stock where it arrives. A parcel returned after delivery is recorded as "Returned after delivery" (RPT-03 BR-8).
- **BR-38 Transfers.** Sending moves the units to in transit. The receiver records the counts per variant. A difference sets `discrepancy` and becomes an adjustment (`transfer_discrepancy`). A transfer not received within `item_transfer.receipt_reminder_days` creates a Task for both sides.
- **BR-39 Adjustments.** Count corrections and write-offs carry a CFG-07 `item_stock_adjustment` code. A reduction of more than `item_stock.writeoff_second_approval_count` units needs a second approver who did not make it: the centre's `centre_admin` at a centre, or another `platform_admin` elsewhere.
- **BR-40 Replenishment and counts.** Each location and item has a reorder level: `item_stock.reorder_level_count` by default, changed by a `platform_admin`, or by the `centre_admin` for a centre.
  - When available plus in transit falls below the reorder level plus short, administrators get a Task proposing that difference as a transfer.
  - C1 "Request items" raises the same Task, with the centre's note.
  - Every location is counted at least every `item_stock.count_interval_days`. An overdue count creates a Task.
- **BR-41 Central posting.** The S8 queue holds:
  - souvenir orders sent by post;
  - GAM-04 awards with a post choice for items that GMA-02 marks "posted centrally", due under `milestone_award.posting_due_working_days` (proposed in RPT-03), which RPT-03 BR-6 already keeps out of the centre's list;
  - prize awards with a post choice, from the release in which `prize_award` gains `mailed` (GMA-07 Q-7).

  Milestone postings and returns use the transitions of [02 §12.5] (`→ mailed`, `mailed → to_collect`). Until [02 §12.5] names the fulfilment operator designation as a trigger (Q-2), only a `platform_admin` may record them.

**Reporting**
- **BR-42 Reports.** S9 reports on:
  - points: credited, matured, spent, expired, reversed and owed per month, region and source; outstanding, pending and owed balances; the expiry forecast for 30 and 90 days;
  - orders: by state, item, method and region; time to posting; backorders, returns and holds;
  - item stock: positions, movements and count variance;
  - budgets: reserved, issued, released and voided per month, region and centre;
  - offers: the GRW-06 BR-27 figures.

  An optional internal estimated cost (orders times unit cost) shows only in S9 and is never presented as the value of a point. Any breakdown below `partner_offer.report_min_cell_count` is merged into "other" [00 §2.9 Cell-size suppression]. `platform_analyst` sees these aggregates.
- **BR-43 Exports.** Exports run monthly:
  - per partner: the GRW-06 BR-27 export;
  - per funder: the budget figures by region and centre, after suppression;
  - per supplier, on request: units ordered and delivered per item.

  No export contains names, phones, accounts, addresses, donation data or per-donor rows. Postal labels are the only personal data that leave Bedonor, and only to the postal operator or courier (Q-9). Every export and label print is audited.

**Accounts and messages**
- **BR-44 Account cascades** ([02 §15.2]; [02 §15.1] CS-4).

| State or event | Wallet | Orders | Budget units |
|---|---|---|---|
| `account.locked` | Unchanged | Continue | Unchanged |
| `account.suspended` | Crediting continues; ordering and claims blocked; no budgeted messages | `placed` and `to_collect` paused, windows stopped; `mailed` continue | Reservations released by GRW-10 |
| `account.banned` | Frozen | Orders not yet `mailed` → `cancelled` (`account_cascade`), refunded into the frozen wallet | Released |
| `account.pending_deletion` | No new orders; the deletion screen shows the points to be lost | Continue | Unchanged |
| `account.deleted` | Ended; credits archived anonymously | Orders not yet `mailed` → `cancelled`; addresses deleted | Released |
| `account.deceased` (V1) | Ended; every message stops | `placed` and `to_collect` → `cancelled`, units back in item stock; `mailed` orders reach `delivered` silently at the end of the mail window | Released |
| `account.merged` | Credits move with their records; the wallet opens once the surviving account holds the opt-in | Move to the surviving account | Move |
| Sanction lifted or expired | Ordering resumes | Paused orders resume with their remaining window | — |
| Sanction overturned (appeal against a decision upheld) | As lifted; points that expired meanwhile return with `points_credit.refund_grace_days` | As lifted | — |

- **BR-45 Messages.** All messages follow [00 §5.1] MS-1 to MS-8 and section 9.
  - Points notices are `personal`, B (promotional), and need the proposed NTF-02 purpose `points`. The purpose is off by default and turned on by "Tell me about my points".
  - They go by bot and inbox only, never by SMS. A notice withheld by a cap or quiet hours (SHD-08) is dropped.
  - "Points available" goes once per donation and never when the record carries `replacement`. "New souvenirs" goes at most once every `souvenir_item.new_items_notice_min_days`.
  - Order notices are `personal`, T.
  - No message carries an offer code, a so'm value, a blood group or an invitation to donate.

**Configurable parameters** (proposed for [02 §16.10], Q-1; changed by `platform_admin` as maker and checker through `config_change` unless stated)

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `points_credit.earn_<type>_count` (every [01 §1.3] type except `autologous`) | 100 for every type | 0-500 | Maker and checker |
| `points_credit.pending_days`; `points_credit.pending_max_days` | 7; 30 | 1-30; 14-60 | Same |
| `points_credit.expiry_months` | 24 | 12-36 | Same |
| `points_credit.optin_backdate_days` | 30 | 0-90 | Same |
| `points_credit.bonus_max_count` | 100 | 0-300 | Same |
| `points_credit.refund_grace_days` | 30 | 14-90 | Same |
| `points_credit.expiry_reminder_days`; `points_credit.expiry_reminder_min_count` | 30; 50 | 7-60; 1-500 | Same |
| `points_credit.adjustment_second_approval_count`; `points_credit.adjustment_max_count` | 200; 1000 | 50-1000; 100-5000 | Same |
| `partner_offer.max_points_price_count` | 1000 | 100-5000 | Same |
| `souvenir_item.max_value_brv_multiple` | 0.25 | 0.05-1 | Same, after the Q-5 sign-off |
| `souvenir_item.max_variants_count`; `souvenir_item.new_items_notice_min_days` | 6; 30 | 1-12; 14-90 | Same |
| `souvenir_order.donor_max_count`; `souvenir_order.donor_window_days` | 3; 365 | 1-12; 30-365 | Same |
| `souvenir_order.collect_window_days`; `souvenir_order.collect_reminder_days` | 60; 7 | 14-180; 1-14 | Same |
| `souvenir_order.mail_window_days` | 56 | 28-90 | Same |
| `souvenir_order.backorder_max_days` | 45 | 14-90 | Same |
| `fulfilment.posting_due_working_days` | 10 | 2-20 | Same |
| `fulfilment.max_mailings_count`; `fulfilment.not_received_limit_count` | 2; 2 | 1-3; 1-5 | Same |
| `fulfilment.address_reuse_max_accounts`; `fulfilment.address_reuse_window_days` | 3; 365 | 2-10; 30-730 | Same |
| `transport_budget.max_code_value_brv_multiple` | 0.1 | 0.02-0.5 | Same, after the Q-5 sign-off |
| `transport_budget.per_donor_max_count`; `transport_budget.per_donor_window_days` | 4; 90 | 1-12; 30-365 | Same; a budget may set lower |
| `transport_budget.low_alert_percent` | 20 | 5-50 | Same |
| `partner.agreement_end_warning_days` | 30 | 7-90 | Same |
| `item_transfer.receipt_reminder_days` | 7 | 2-30 | Same |
| `item_stock.writeoff_second_approval_count` | 10 | 1-100 | Same |
| `item_stock.reorder_level_count` | 5 | 0-100 | Same; per location also `centre_admin` for the centre |
| `item_stock.count_interval_days` | 90 | 30-365 | Same |
| `points_credit.archive_after_days`; `souvenir_order.archive_after_days`; `transport_budget.archive_after_days` | 365 each | 90-1095 | `platform_admin` with `compliance_officer` (PRV-04) |
| `partner.archive_after_days` | 1095 | 365-3650 | Same |
| Read only: `constant.brv_uzs` [01 §12.2]; `milestone_award.*` [02 §16.10]; `badge_award.review_sla_working_days` [02 §16.10]; `milestone_award.posting_due_working_days` (RPT-03); `prize_award.handover_entry_working_days` (GMA-07); `partner_offer.*` and `offer_claim.*` (GRW-06); `contact_budget.promotional.*`, `quiet_hours.*` (CFG-05) | — | — | Their owners; the GRW-06 parameters change in S5 from V2 |

## 7. Data

Offer fields are GRW-06 section 7, plus access mode (`window` or `points`; required; default `window`) and points price (integer, required for `points`, BR-10). Codes follow BR-11.

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Partner: legal name, INN | Text ≤ 200; 9 digits | Yes | INN format [03 §4]; unique | Admin and compliance |
| Partner: display name, logo, website, public phone | Text ≤ 60 per locale; image ≤ 100 KB; https URL; phone | Name in uz-Latn and ru | Phone [03 §5]; domain on CNT-01's allowlist | Public through offers |
| Partner: roles; contact; agreement (reference, dates, signed PDF ≤ 10 MB, clause checklist); state and code | Set; name, phone, email; mixed; `partner` state, `partner_status` code | Yes | BR-7, BR-8 | Contact is partner staff personal data: admin and compliance only |
| Budget: funder, type, provider name, code face value | Reference; `ride_codes`, `group_seats`; text ≤ 60; whole so'm | Yes; face value for ride codes | BR-4, BR-12, BR-13 | Admin; the funding centre's administrators |
| Budget: scope, dates, quantity, units per visit, per-donor limit, daily cap, triggers; state and code | SHD-01 regions, CTR-01 centres, ONB-03 sites, SHD-07 event; dates; integers; set | Yes, except sites, event and daily cap | start ≤ end ≤ agreement end | Same |
| Budget unit | Unit, state, GRW-10 visit reference, times | System | BR-14 | Account link is personal data; masked in S4; funders see aggregates |
| Points credit | Account, source (`donation`, `campaign_bonus`, `adjustment`), record and rule references, amount, remaining, collection date, expected and actual maturity, expiry, state, code | System | BR-18 to BR-24 | Personal data. Donor: amount, source label ("Donation at CENTRE on DATE", national campaign name, "Adjustment"), dates. Support: the same without record references |
| Debit or refund entry | Account, kind (`order`, `points_offer_claim`, `owed`, `expiry`, `adjustment`, `refund`), amount, linked object, credits touched, time | System | — | As above |
| Points owed; opt-in | Integer ≥ 0; key, version, channel, time; purpose `points` | System | PRV-01 | Donor and admins |
| Item: kind, names, descriptions, images, variants | Enumeration; text ≤ 60 and ≤ 600 per locale; up to 3 images ≤ 300 KB; labels ≤ 20 | uz-Latn and ru; one image for souvenirs | BR-3, BR-26; `milestone_item` mirrors GMA-02 | Signed-in donors for souvenirs |
| Item: declared value, unit cost | Whole so'm | Value yes; cost optional | BR-4 | Admin only |
| Souvenir: price, window, regions, methods, per-donor limit, backorders, total cap, orderable; version | Integer ≥ 1; dates; region list or all; set; integers; switches; `config_change` reference | Yes, except the total cap | BR-26 to BR-28 | Donor sees price, regions, methods |
| Location | Kind (central store, centre, collection point), reference, name, address, reorder levels | Yes | Centre from CTR-01; point from GMA-07 data section C | Admin; a centre's staff for their own |
| Position per location and variant | On hand, reserved, available, short | System | BR-36 | Same |
| Movement | Kind (receipt, transfer out or in, reservation, release, consumption, return, adjustment), quantity, linked object, actor, time, code, delivery-note reference | System | BR-37 to BR-39 | Actor is staff personal data |
| Transfer; count | Source, destination, lines, sent and received counts, actors, times, state, `discrepancy`; location, date, counts, variance | System; yes at count | BR-38, BR-40 | Same |
| Order | Account, item, variant, version, price, method, point, order code, times, state, flags, CFG-07 ending code, postings (date, service, tracking ≤ 30), reports | System | BR-29 to BR-35 | Personal data: donor in full; support with the code masked to four characters |
| Order address | Region and district (SHD-01), street, house, flat, landmark (mo'ljal), postal code of 6 digits (unverified, as in GAM-04) | For post | Uzbekistan only (GAM-04 BR-12) | Full only on the S8 label screen; masked elsewhere; deleted at the order's end |

**Reference data:** SHD-01 regions and districts; CTR-01 centres and the CTR-05 capability; GMA-07 collection points; GMA-02 ladder items; GMA-06 bonus rules; CNT-03 national campaign calendar; CFG-03 holidays, moved working days and `constant.brv_uzs`; GMA-01 BR-20 reserved terms; GRW-06's deny-list and code families; PRA-01 `consent.optin.points` (proposed).

**Proposed CFG-07 families** (Q-4; categories as CFG-07 defines them)

| Family (bound transitions) | Codes |
|---|---|
| `partner_status`: `partner: → suspended, closed` | ops: `partner_request`, `agreement_breach`, `quality_problems`; frd: `misconduct` (i); sys: `agreement_ended`; oth: `other` |
| `budget_change`: `transport_budget: → paused, closed` | sys: `budget_exhausted`, `partner_ended`; ops: `funder_request`, `abuse_detected`, `content_error`; oth: `other` |
| `points_adjustment`: adjustments; `points_credit: → reversed` | per: `goodwill`; err: `system_error_correction`, `missed_credit`; frd: `misuse_finding` (i); sys: `donation_reversed`, `record_corrected`, `recomputed_after_merge`, `sanction_overturned`; oth: `other` |
| `order_end`: `souvenir_order: → cancelled, expired` | per: `cancelled_by_donor`, `optin_withdrawn`; ops: `out_of_stock`, `item_withdrawn`, `undeliverable`, `collection_point_closed`; sys: `backorder_time_exceeded`, `not_collected`, `account_cascade`; frd: `misuse` (i); oth: `other` |
| `item_stock_adjustment` [staff] | `count_variance`, `damaged`, `lost`, `found`, `transfer_discrepancy`, `returned_after_delivery`, `other` |

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two donors take the last unit at one collection point | First commit wins; the other sees "Out of stock here" with other points or post (BR-29) |
| E-2 | Double tap, two devices or a retry on "Confirm order" | The existing order returns; nothing is debited twice |
| E-3 | Points expire at 23:59 or the price changes while W3 is open; the device clock is in another time zone | Refused at commit with current values; server time in Asia/Tashkent decides ([02 R-4], [02 R-5]) |
| E-4 | Donation recorded offline at a mobile session (SCH-07) | Credit created only after sync; dates from the collection date ([02 R-8]) |
| E-5 | Later `excluded_from_counts`, discarded units, a deferral or a result | No change and no message (BR-22) |
| E-6 | Reversal after the points were spent | Points owed; the delivered item stays with the donor (BR-23) |
| E-7 | Opt-in after the backdating window | The older donation is not credited; W5 states from which date points count (BR-18) |
| E-8 | Close-out never signed at a centre where Bedonor is not the record system | Credit matures at `points_credit.pending_max_days` (BR-20; `OD-13`) |
| E-9 | Home region changes to one without points | No new credits or orders; wallet and open orders stay (BR-16) |
| E-10 | A partner or funder asks who claimed, ordered or rode | Refused; only BR-43 exports; authorities use PRA-04 |
| E-11 | A collection point closes with orders `to_collect` | Task; administrators move the orders, with their reservations and windows, to another point in the region; otherwise they are `cancelled` (`collection_point_closed`) with a refund and the donor may order again by post |
| E-12 | An item is withdrawn (defect, supplier failure) | Open orders `cancelled` (`item_withdrawn`) with a refund and a notice |
| E-13 | Budget runs out during GRW-10 reservations | First commit wins; GRW-10 tells the donor that no transport support is available (BR-14) |
| E-14 | Funder suspended with units reserved for tomorrow | Budget `paused`; reserved units are still issued or released by GRW-10 |
| E-15 | Partner agreement ends with live offers and budgets | BR-8 |
| E-16 | Several accounts order to one address | `on_hold` and review (BR-35) |
| E-17 | A parcel reported missing arrives after re-posting | The donor keeps it; a duplicate returned by post goes back into item stock |
| E-18 | A parcel comes back after `delivered` | Back into item stock as "Returned after delivery"; Task to contact the donor; state unchanged |
| E-19 | Suspension with orders open | BR-44: `placed` and `to_collect` paused with their windows stopped; `mailed` continue |
| E-20 | Death reported with a parcel `mailed` | No message; the mail window passes silently; other open orders cancelled (BR-44) |
| E-21 | Two wallets merged | BR-23, BR-44; limits count both accounts' orders |
| E-22 | Level 0 or identity under review tries to order | Refused with "Add your PINFL and document" or "We are checking your identity" (BR-17) |
| E-23 | Foreign donor keyed on a document; non-+998 phone | Eligible at level 1; Telegram and inbox; post only within Uzbekistan |
| E-24 | Code file with duplicates or invalid rows | Whole file refused with a row report (BR-11) |
| E-25 | A maker tries to approve; no second administrator exists | Refused; "No second approver available"; Task to `super_admin` (CFG-03 BR-4) |
| E-26 | Transfer arrives short or damaged | Discrepancy adjustment (BR-38); backorders filled in order |
| E-27 | The switch from seed versions fails validation | Nothing switches; GRW-06 seed versions continue (BR-9) |
| E-28 | Kill switch on during an abuse wave | Orders and points-offer claims blocked; crediting and fulfilment continue (BR-16) |
| E-29 | A relative donated for a patient who has since died | No "points available" notice for `replacement` records; the credit is silent (BR-45) |
| E-30 | Partner-venue collection point without a connection | Printed hand-over list (BR-32) |
| E-31 | Staff member's own donation | Credited like anyone's; the staff member never acts on their own wallet or orders ([00 §4.7 SG-2]) |
| E-32 | A GMA-06 bonus rule is edited after a donation | The bonus stays as decided at crediting (BR-19) |
| E-33 | Opt-in withdrawn, then given again | No record is credited twice (BR-18) |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** the order code and its QR stay in the bot chat and in a screenshot; collection staff can also find the order from the document and the printed list.
- **OL-2 No smartphone:** no wallet at V2. Neither the desk (BR-5) nor a proxy (Q-10) can join or order for a donor; this gap is accepted.
- **OL-3 Shared phone:** messages carry no health data; addresses are masked; the app has a PIN lock (ACC-05).
- **OL-4 Low literacy:** pictures of items, icons with words, one action per screen, the balance as one large number, "Pending" with a date.
- **OL-5 Language:** uz-Latn, uz-Cyrl, ru, Karakalpak and donor English (LOC-04); codes never transliterated.
- **OL-6 Data cost:** text loads first; images are capped and lazy-loaded; low-bandwidth mode (PUB-06) shows text only.

**Degraded connection and paper fallback** (C1 and collection points; [00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Receive a transfer (C1) | Shown as received only when confirmed (DP-1) | Not recorded; the box stays sealed | The delivery note, signed with date and counts | Entered with the note reference and original date; discrepancies then (BR-38) |
| Desk hand-over of a milestone item | RPT-03's own table | — | — | Item stock moves when RPT-03's back-entry commits (DP-8) |
| Count or write-off | Saved only when confirmed | Not recorded | The printed C1 item-stock sheet, signed | Entered with the original date; approvals then (BR-39) |
| Collection-point hand-over | Lookup may be slow; check against the printed list | The printed hand-over list | List with order code, given name, surname initial and item; signatures | Entered within `prize_award.handover_entry_working_days` with the original time (BR-32) |
| Record a posting (S8) | Saved only when confirmed | Not recorded | The postal receipt | Entered with the real posting date; the due date still counts from placement |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Points available | First `points_credit: pending_confirmation → available` of a donation | Donor with the opt-in and purpose `points` | `personal` | B (promotional) | Bot, inbox | "N points are ready to use until DATE"; never for `replacement` |
| Points expiring | BR-21 reminder | Same | `personal` | B (promotional) | Bot, inbox | Amount, date, link to W2 |
| New souvenirs | A souvenir becomes orderable in the home region | Same | `personal` | B (promotional) | Bot, inbox | At most once every `souvenir_item.new_items_notice_min_days` |
| Order placed | `→ placed` | Donor | `personal` | T | Bot, inbox; SMS fallback in GSM-7 Latin without the code | Item, points, method; order code in bot and inbox only |
| Order delayed | `backordered` set, and when filled | Donor | `personal` | T | Bot, inbox | Expected date |
| Ready to collect; collect reminder | `→ to_collect`; BR-32 | Donor | `personal` | T | Bot, SMS fallback, inbox | Point, address, landmark, hours, deadline |
| Posted | `→ mailed` | Donor | `personal` | T | Bot, SMS fallback, inbox | Posting date, window, tracking; "I received it", "Not received" |
| Order ended | `→ cancelled`, `→ expired` | Donor | `personal` | T | Bot, SMS fallback, inbox | Neutral CFG-07 text; refund line; none after a death |
| Order being checked | `on_hold` set | Donor | `personal` | T | Inbox | No reason given |
| Points adjusted | Reversal or correction (BR-23) | Donor | `personal` | T | Inside the SHD-05 or USR-02 notice | One neutral line |
| Staff Tasks | Approvals; pool or budget low or empty; agreement ending; posting overdue; backorder; transfer not received; count overdue; reorder; review item; collection point closing | `platform_admin`, funder `centre_admin`, `centre_coordinator`, `platform_moderator`, fulfilment operators | `personal` | T | Admin and BCP Tasks; staff bot "You have a new task" | No donor names outside the portals |

Templates follow [00 §5.1] MS-1 to MS-8. Cascades override them (MS-6), and SHD-08 caps and quiet hours apply to every B message (MS-8).

**Calls:** SHD-05 (records, reversals, corrections), RPT-05 (close-outs), CTR-05, DPR-01, ACC-03, ACC-05, PRV-01, PRA-01, NTF-01 to NTF-04, SHD-08, CFG-03 (`config_change`, calendar, BRV), CFG-05 to CFG-07, GMA-03 (review queue), GMA-06 (bonus rules), GRW-06 (offers and claims), SAF-03 (order rate limits), SAF-04, TRS-03, USR-02, USR-04, USR-09, PRV-03, PRV-04, LOC-01 to LOC-03, CNT-01 ("How points work"), SAF-01 (safety page).

**Called by:** GRW-10 (budget units), GRW-06 (points offers), GAM-04, RPT-03 and GMA-07 (item stock and posting), USR-06 (support card), ANA-02 (aggregates).

## 10. Permissions and privacy

**Proposed [00 §4.6] row** (Q-2): "Rewards administration: partners, offers, transport budgets, points rules and adjustments, items, item stock, central fulfilment and redemption reports (`GMA-05` V2)". GRW-06's proposed partner-offers row is extended to points and souvenirs, with `donor` own.

| Role | Access |
|---|---|
| `platform_admin` | Full, as maker or checker |
| `platform_moderator` | Read; decides `rewards_pattern` items and misuse findings (M53) |
| `support_agent` | Read: wallet history without record references, orders with masked address and code; cancels on request; proposes adjustments; S8 only with the designation |
| `compliance_officer`, `super_admin` | Read, including audit |
| `centre_admin` | Own: the centre's item stock, write-off approvals and the budgets it funds |
| `centre_coordinator` | Own: the centre's item stock |
| `regional_coordinator` | Read: aggregates for the viloyat |
| `platform_analyst` | Aggregates only (M59) |
| `donor` | Own wallet, orders and points-offer claims |
| Everyone else | None |

**Proposed designation** [00 §4.4] (Q-2): Fulfilment operator, on `support_agent` or `platform_admin`. It adds S8: addresses of queued parcels, label printing, postings, returns and collection-point hand-overs.

**Legal basis and operator** ([00 §5.4] LC-8)
- **Wallets, credits and orders:** the opt-in `consent.optin.points`, under Personal Data Law ZRU-547 (2019) Art. 21, separate from the two consent tiers and from the partner-offers opt-in. The operator is the platform (`OD-14` default).
- **Donation records:** read under the health-data consent whose purposes name recognition (PRA-01; form per `OD-09`), as GAM-02 and GAM-04 read them. Only the BR-2 fields are read. No blood group, results or deferrals are processed, so medical secrecy (Health Law 265-I Art. 45) is untouched.
- **Postal address:** a purpose-bound consent at entry, naming the postal operator or courier; deleted at the order's end. Whether the label is a transfer that needs the ZRU-547 Art. 31 notice is for Legal (Q-9).
- **Collection points:** the identity document is seen, not stored; only the check and its method are recorded.
- **Partner, supplier and funder contacts:** the agreement.
- **Budget units:** the account link serves GRW-10's purpose, under GRW-10's basis.
- **Third parties:** partners, suppliers and funders receive no personal data and are neither operators nor processors. Postal operators, couriers and any fulfilment vendor are processors (Q-9).

**Retention**

| Record | Kept until |
|---|---|
| Credits, debits and refunds | `points_credit.archive_after_days` after the credit's end state, then anonymised into liability totals; removed from the account at deletion (BR-44) |
| Orders | `souvenir_order.archive_after_days` after their end state |
| Addresses | The order's end (delivery, cancellation, expiry, withdrawal of post) or account deletion |
| Budgets and units | `transport_budget.archive_after_days` after the end; account links removed then |
| Partners and agreements | `partner.archive_after_days` after `expired` or `closed` |
| Item-stock movements, transfers, counts | PRV-04 schedule for operational records; order links removed when the order is archived |
| Consents | PRV-01 |

A legal hold postpones archiving (PRA-02).

**Audit** (PRV-03): opt-in changes; credits created, matured, expired and reversed; adjustments and their decisions; orders and every state change; address views and label prints; hand-overs with their method; holds and decisions; partner, offer, budget, item and parameter changes with before and after values; code uploads, voids and exact searches; item-stock movements, transfers, counts and write-offs; exports and sends; support reads of wallets.

## 11. Localization and regional notes

- **Texts:** uz-Latn and ru required. uz-Cyrl is derived by LOC-02 and reviewed. English and Karakalpak (LOC-04) are optional and use `loc.fallback_chain.<locale>` (LOC-01).
- **The points word:** ball (uz) and балл (ru). Russian plural forms come from LOC-01 (1 балл, 2 балла, 5 баллов); Uzbek keeps the singular after numbers (5 ball).
- **Numbers and dates:** numbers use space separators (1 250 ball); dates are DD.MM.YYYY; every expiry and deadline is 23:59 Asia/Tashkent [03 §9].
- **Never translated or transliterated:** codes, tracking numbers and brand names. Order codes use the PUB-03 BR-21 alphabet, as GMA-07 BR-20 does.
- **Addresses** follow [03 §7]: region and district from SHD-01, street (ko'cha), house (uy), flat (xonadon) and landmark (mo'ljal), with Tashkent quarter-based addresses accepted [03 U8]. Region names follow [03 §3]. Labels use the name order Familiya Ism [03 §8] in the donor's script.
- **Regional reach:** souvenirs are planned per region from launch (G-4). Collection points outside Tashkent come from GMA-07's regional defaults.
- **Content:** items avoid anything the GRW-06 BR-6 list excludes and stay modest ([03 §13], no cash rewards). Variants include women's sizes, and prices never differ by sex. During Ramadan, quiet hours (SHD-08) and the collection points' own hours apply.

## 12. Analytics and success metrics

**Events** (pseudonymous, ANA-02):
- `points_joined`, `points_left`
- `points_credited` (source, type, region), `points_matured`, `points_expired` (amount), `points_reversed`, `points_adjusted` (code)
- `souvenirs_viewed`, `order_placed` (item, method, region), `order_refused` (gate), `order_state_changed` (from, to, code), `order_held`
- `points_offer_claimed`
- `budget_unit_reserved`, `budget_unit_issued`, `budget_unit_released`
- `item_stock_moved` (kind), `count_variance`
- notices sent, withheld and opened

**KPIs:**
- G-1 to G-7
- opt-in rate among donors with a qualifying donation in enabled regions
- points redeemed against points expired, per cohort
- median time from placement to posting, and on-time posting
- returns and "Not received" per 100 postings
- backorder rate
- holds per 100 orders, and the share cleared
- liability trend
- budget use (issued against quantity) and released share
- 12-month return rate of members against non-members, reported as a description, not a cause

**Guardrail:** each quarter, the RBTC compares aggregate post-donation information (DEF-07) and confirmed-positive rates among first-time donors in each region before and after points launch. A rise is an early signal that rewards draw donors who conceal contraindications. The kill switch and the parameters are the response.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-5).**
   - Given any GMA-05 screen or message, then none accepts payment details, charges for delivery, offers to transfer, sell or convert points, or states a so'm value for points.
   - Given a guest, when a souvenir or points-offer link is opened, then sign-in is asked first.
   - Given the GRW-06 BR-9 flows and staff screens, when they render, then none shows a balance, a price or a souvenir.
2. **AC-2 (BR-2, BR-22; E-5).** Given two members with the same donation type and date but different blood groups, then their credits are equal. When one record is later flagged `excluded_from_counts`, or a deferral is recorded, then the credit, the wallet and messages stay unchanged. No editor offers a BR-2 attribute.
3. **AC-3 (BR-3, BR-4).**
   - Given an item name with "faxriy" in Cyrillic look-alike letters, or a value one so'm above `souvenir_item.max_value_brv_multiple` × `constant.brv_uzs`, when submitted, then it is refused with the rule named.
   - "ball" in a points text is accepted.
   - When `constant.brv_uzs` later falls, approved items stay listed and their next edit is checked against the new value.
4. **AC-4 (BR-6; E-25).** Given a price change by administrator A, when A tries to approve it, then it is refused; when B approves with step-up, then it takes effect. With no second administrator, "No second approver available" shows and `super_admin` gets a Task.
5. **AC-5 (BR-7, BR-8; E-14, E-15).**
   - Given a checklist without the payment-details clause, then the partner cannot be submitted.
   - Given an active partner with a live offer and a budget, when the agreement end passes, then the partner is `expired`, the offer `closed` (`agreement_ended`) and the budget `closed` (`partner_ended`), and issued codes work until their use-until date.
   - Suspending the partner pauses both; resuming reactivates only them.
   - An agreement end before a live use-until date is refused.
6. **AC-6 (BR-9; E-27).** Given the last approved seed version, when two administrators approve the switch, then every offer, code, claim and parameter value appears unchanged in S3 and seed upload is gone. A switch that fails validation changes nothing.
7. **AC-7 (BR-10).** Given a points offer at 300 and a donor with both opt-ins and 250 spendable points, when claiming, then it is refused. With 300 spendable:
   - the claim and the debit commit together;
   - a `code_faulty` reissue debits nothing;
   - a `partner_stopped_honouring` revocation refunds 300;
   - a `misuse` revocation refunds nothing;
   - a window offer never debits.
8. **AC-8 (BR-11; E-24).** Given a code file with one duplicate, when uploaded, then the whole file is refused with a row report. Voided codes join the void list, and codes show masked except in an exact search, which is audited.
9. **AC-9 (BR-12, BR-13).** Given a centre-funded budget whose scope includes another centre's site, then it is refused. Given a valid one approved by the checker but not by the centre's authorised signatory, then it stays `pending_approval`; after both, it is `scheduled` or `active`.
10. **AC-10 (BR-14, BR-15; E-13).**
    - Given one unit left and two GRW-10 reservations at once, then exactly one succeeds.
    - At `transport_budget.low_alert_percent`, the platform and funder administrators get a Task. At zero, the budget is `paused` (`budget_exhausted`), and units added within its validity resume it.
    - Given a site budget and a region budget fitting one visit, the site budget is used.
    - No budget field can condition a unit on the attendance outcome, the blood group or points.
11. **AC-11 (BR-16; E-9, E-28).**
    - Given the "Points redemption" kill switch on, when a donor orders or claims a points offer, then it is refused, while donations recorded meanwhile are credited and open orders are posted.
    - Given the flag off in the donor's new home region, then no credit is created and open orders continue.
12. **AC-12 (BR-17; E-22).** Given a donor leaving with 400 available points, one `placed` order and one `mailed` order, then the leave screen lists them. After confirmation:
    - the points are forfeited;
    - the `placed` order is `cancelled` (`optin_withdrawn`) without refund;
    - the `mailed` order continues.

    A level-0 donor can join but cannot order.
13. **AC-13 (BR-18; E-7, E-33).** Given `points_credit.optin_backdate_days` = 30 and an opt-in on 10.04.2028:
    - a free, centre-recorded donation collected on 14.03.2028 is credited at once, and one collected on 01.03.2028 is not;
    - paid, certificate-verified, claimed legacy, under-collected and autologous records, and records from facilities that do not count recognition, are never credited;
    - a replacement donation is credited;
    - a record credited before the donor left and re-joined is not credited again.
14. **AC-14 (BR-19; E-32).** Given a GMA-06 bonus rule worth 50 points for donations in Toshkent shahri during Donor Week, when a qualifying donation is recorded there that week, then one linked bonus credit is created with the donation credit's pending and expiry dates. A second matching rule adds nothing, and a later edit of the rule changes nothing.
15. **AC-15 (BR-20; E-8).** Given `points_credit.pending_days` = 7 and a donation collected on 14.03.2028:
    - with the close-out signed that day, the credit is `available` at 00:00 on 21.03.2028;
    - with the close-out signed on 23.03.2028, it is available at the signature;
    - with no close-out and `points_credit.pending_max_days` = 30, it is available at 00:00 on 13.04.2028.
16. **AC-16 (BR-21).** Given `points_credit.expiry_months` = 24, a credit from a donation collected on 14.03.2028 expires at 23:59 on 31.03.2030. A 150-point order uses the credit that expires first. The reminder goes `points_credit.expiry_reminder_days` before the first date on which at least `points_credit.expiry_reminder_min_count` points expire.
17. **AC-17 (BR-23; E-6).** Given a fully spent 100-point credit, when its record is reversed, then:
    - the credit is `reversed` and points owed are 100;
    - the delivered item is untouched;
    - the next credit pays the debt first, and spendable stays at 0 until then;
    - the only message is the neutral line in the SHD-05 notice.

    A type correction credits or owes the difference, and a basis corrected to paid acts as a reversal.
18. **AC-18 (BR-24; E-31).** Given a support agent's proposal, then nothing changes until an administrator decides. An adjustment above `points_credit.adjustment_second_approval_count` needs a second administrator, and one above `points_credit.adjustment_max_count` is refused. A staff member cannot adjust their own wallet.
19. **AC-19 (BR-25, BR-35; E-16).** Given `fulfilment.address_reuse_max_accounts` = 3 and four accounts ordering to one normalised address within `fulfilment.address_reuse_window_days`, then the fourth order is `on_hold`, a `rewards_pattern` item opens and the donor sees "Your order is being checked".
    - "Clear" restarts the order's due date.
    - "Misuse found" cancels open orders without refund (`misuse`) and opens a TRS-03 case, and a SAF-04 `redeem_points` restriction then refuses new orders.
20. **AC-20 (BR-26, BR-27).**
    - Given an order placed under item version 3, when version 4 changes the price and texts, then the order keeps version 3.
    - A milestone item cannot be priced.
    - Given a donor in Qoraqalpog'iston Respublikasi with no collection point there, then only post is offered, and an item without post is not listed.
    - An address abroad is refused.
21. **AC-21 (BR-28).** Given `souvenir_order.donor_max_count` = 3 per 365 days and three delivered orders, when the donor orders again, then it is refused with the next possible date. Cancelled orders do not count, and a second order while one is `placed` is refused.
22. **AC-22 (BR-29, BR-30; E-1, E-2, E-3).**
    - Given each gate failing in turn, then the order is refused showing only the first failure.
    - Given one unit and two donors confirming at once, exactly one order is placed.
    - A double tap returns one order.
    - A price raised, or points expiring at 23:59, while W3 is open is refused at commit with the current values.
    - A refused order debits and reserves nothing.
23. **AC-23 (BR-31, BR-34; E-12).**
    - Given a cancelled 300-point order, then the points return to their original credits, and a part whose credit expired meanwhile expires `points_credit.refund_grace_days` later.
    - Given a backordered item, arriving units go to orders by time; after `souvenir_order.backorder_max_days` the order is cancelled with a full refund (`backorder_time_exceeded`).
    - Withdrawing an item cancels its open orders with refunds (`item_withdrawn`).
24. **AC-24 (BR-32; E-11, E-30).** Given an order `to_collect`:
    - one reminder goes `souvenir_order.collect_reminder_days` before the window ends, and after it the order is `expired`, refunded and its unit back in item stock;
    - hand-over needs the document check and the order code;
    - a printed list entered within `prize_award.handover_entry_working_days` commits with the original time;
    - a collection point that closes creates a Task.
25. **AC-25 (BR-33; E-17, E-18).** Given `fulfilment.posting_due_working_days` = 10, no moved working days and an order placed on 31.08.2028, then it is due on 15.09.2028, skipping the holiday of 01.09.2028.
    - A future posting date is refused, and the label has no donor phone.
    - "Not received" moves `mailed → placed`; after `fulfilment.max_mailings_count` postings, the order is cancelled with a refund.
    - The address is deleted at the order's end.
    - A parcel back after `delivered` keeps the state and goes back into item stock as "Returned after delivery".
26. **AC-26 (BR-36, BR-37).** Given a centre with 2 pins on hand and 3 milestone awards entering `to_collect`, then reserved is 3 and short is 1, RPT-03 "Items needed" shows 1, and no award changes state. A hand-over consumes one unit, an expiry releases one, and a move to another centre moves the reservation.
27. **AC-27 (BR-38 to BR-40; E-26).**
    - Given a transfer of 20 received as 18, then an adjustment of minus 2 (`transfer_discrepancy`) is recorded.
    - A centre write-off above `item_stock.writeoff_second_approval_count` waits for the centre's `centre_admin`, never its maker.
    - Available plus in transit below the reorder level plus short creates one Task with the proposed quantity.
    - A count overdue by `item_stock.count_interval_days` creates a Task.
28. **AC-28 (BR-41).** Given a GMA-02 item marked "posted centrally" and a post choice, then the award shows in S8 and not in RPT-03 "To post". A `platform_admin` can record `→ mailed`; a support agent with the designation cannot until Q-2 is resolved.
29. **AC-29 (BR-42, BR-43; E-10).** Given 7 claims in Jizzax viloyati and `partner_offer.report_min_cell_count` = 10, then the export merges them into "other regions". No export holds names, phones, accounts, addresses or donation data. The estimated cost appears only in S9, and every export and label print is audited.
30. **AC-30 (BR-44; E-19, E-20, E-21).**
    - Given each account state in BR-44, then the wallet, orders and units behave as listed.
    - When a sanction is overturned, points that expired during it return with `points_credit.refund_grace_days`.
    - After a merge, the surviving account holds both wallets and BR-28 counts every order.
31. **AC-31 (BR-45; E-29).** Given a member with purpose `points` on:
    - "Points available" goes once per donation, by bot and inbox, outside quiet hours, never by SMS and never for a `replacement` record;
    - a notice withheld by a cap is dropped;
    - no message has a so'm value or invites a donation;
    - order notices are transactional, with an SMS fallback that carries no code.
32. **AC-32 (E-4, E-23; section 11).**
    - Given a donation recorded offline, then its credit is created only after sync, with dates from the collection date.
    - Given a uz-Cyrl reader and a uz-Latn item text, then the converted text shows, with codes and brand names unchanged, and 1 250 points display with a space.
    - A foreign donor at level 1 with a non-+998 number can order, with notices by Telegram and inbox.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Add `partner`, `transport_budget`, `points_credit`, `souvenir_order` and `item_transfer` to `02-lifecycles`, with parameters in [02 §16.10] and rows in [02 §15.2]? | Yes, as in section 5.4 and BR-44 | Lead product manager |
| Q-2 | Add the section 10 matrix row, extend GRW-06's proposed row, add the Fulfilment operator designation [00 §4.4] and name it as a trigger of `milestone_award: → mailed` and `mailed → to_collect` [02 §12.5]? | Yes | Lead product manager with ACC-07 |
| Q-3 | Add the glossary terms Points offer (a qualified Partner offer [00 §1.5]), Souvenir, Recognition item, Item stock (never blood stock), Collection point and Points owed? | Yes, as this PRD uses them | Lead product manager |
| Q-4 | Can other features add these items: the PRA-01 key `consent.optin.points`; the NTF-02 purpose `points`; the SAF-04 action `redeem_points`; the CFG-06 flag "Points and souvenirs" and kill switch "Points redemption"; the CFG-07 families of section 7; the GMA-03 item type `rewards_pattern`; points amounts on GMA-06 bonus rules; SAF-03 order rate limits? | Yes; each live before GMA-05 launches in a region | Owners of PRA-01, NTF-02, SAF-04, CFG-06, CFG-07, GMA-03, GMA-06, SAF-03 |
| Q-5 | Are points, souvenirs and points offers compatible with voluntary-donation policy, and up to what value? | Yes, as non-cash thanks under PP-348 [03 §1]; ceilings as section 6 | Ministry of Health / RBTC with Legal |
| Q-6 | Is an item received for points income in kind, and who reports it? | The operator or partner bears any duty; Bedonor issues no tax documents; nearest item CNF-59 | Legal |
| Q-7 | Should certificate-verified and claimed legacy donations earn points? | No; they keep counting for recognition | Product with RBTC |
| Q-8 | Should centres be collection points for souvenirs and prize items (also GMA-07 Q-8)? | Not at V2; revisit as a per-centre opt-in after two quarters | Product with RBTC |
| Q-9 | Are postal operators, couriers and fulfilment vendors processors under `OD-14`, and does a label need the ZRU-547 Art. 31 notice (also GAM-04 Q-10)? | Processors listed in PRV-04, receiving label data only; no notice once Legal confirms processor status | Legal |
| Q-10 | Should dependant profiles (DPR-09) earn points through their proxy? | No at V2: a proxy cannot give the opt-in ([00 §4.7 SG-9]) | Product |
| Q-11 | Should points have an annual earning cap beyond the medical caps? | No: only centre-recorded donations earn, and `cap.*` [01 §3.4] already bounds them | Product with RBTC |
| Q-12 | Should donors be able to give their points to a cause? | No: it moves value to a third party (SAF-01 BR-2 (c)) | Product with Legal |

**Open decisions and confirmations this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations earn points (BR-18) | They are free donations and count; flagged for review | Ministry / RBTC | The `replacement` flag on every record |
| `OD-03` | Paid donations earn no points (BR-18) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag; BR-18 follows any change |
| `OD-04` | Donations at private plasma centres earn nothing; such businesses cannot be partners (BR-7, BR-18) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | The CTR-05 capability "counts recognition" |
| `OD-13` | Credits mature without a close-out where Bedonor is not the record system (BR-20) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | `points_credit.pending_max_days` |
| `OD-14` | The platform operates wallets and orders; carriers are processors (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | The PRV-04 register entry for GMA-05 |
| CNF-59 | Nearest confirmation item to Q-6 | Exempt | Legal | Items stay under the BR-4 ceiling until Q-6 is answered |
