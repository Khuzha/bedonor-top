# LCY-04 — Impact feedback

| Field | Value |
|---|---|
| Feature ID | LCY-04 |
| Portal | Donor and Recipient Portal |
| Area | Donor Lifecycle and Retention (LCY) |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-05, STK-05, NTF-01 |
| Related | No feature depends on LCY-04. Interacts with LCY-01, LCY-02, DPR-01, DPR-02, DPR-04, DPR-09, SHD-04, SHD-06, SHD-08, HOS-01, PRV-01, PRA-01, NTF-02, NTF-03, NTF-04, BOT-02, BOT-04, CNT-01, CNT-05, CFG-05, CFG-06, DEF-07, ELG-04, ELG-05, PUB-09, OPS-02, ANA-02 |

## 1. Summary

LCY-04 tells donors where their blood went. When a centre records a donation's first issue event [00 §2.8 Issue event], an opted-in donor receives the impact message "your donation was sent to HOSPITAL OR CITY on DATE" [00 §2.9 Impact message] within `donation_processing.impact_message_max_days` [02 §16.5] of the recording, as Presidential Resolution PP-348 (09.08.2022) App. 1 item 9.4 requires ([01 §15]). At V1 the trigger is the batch-level issue event that `centre_inventory` enters in STK-05; per-unit data (RPT-04, and the electronic blood-products accounting of Presidential Resolution PP-19 (20.01.2026)) later sharpens it. LCY-04 also keeps "Where my donations went" with the lives-impacted counter [00 §2.9 Lives impacted] and fulfilled requests, and sends a birthday greeting and a year in review, for donors [00 P1, P2] and relatives who donated for a patient [00 P3, P4]. NHS Give Blood texts the receiving hospital, the American Red Cross "Blood Journey" lost trust through lagging updates, and Kızılay texts when blood is used; a hospital-naming SMS raised return from 62.6% to 70.3% (Gemelli 2018; gamification §4.3). Messages never name a patient ([02 §7.3.2] invariant 8).

## 2. Goals and non-goals

**Goals**

- G1: ≥95% of qualifying first issue events at reporting centres on S1 the next day; ≥85% of opted-in, reachable donors pushed by the due date (BR-8).
- G2: ≥60% of donors of a reporting centre opted in six months after its launch.
- G3: 12-month return of first-time donors with an impact message ≥5 points above those at centres not yet reporting (ANA-02).
- G4: zero messages naming a department, patient, group or test; zero entries or pushes during a look-back.
- G5: under 2% withdraw the opt-in within 30 days of a push.

**Non-goals** (owner): issue events and allocation (STK-05); processing and look-back (SHD-05, DEF-07); the fulfilment thank-you (SHD-04); the post-visit thank-you (LCY-01); results and plasma return (DPR-07, ELG-05); tiers, badges, public profile (GAM-02, GAM-03, DPR-08); share cards (GRW-08); national statistics (PUB-09); consent, preferences, inbox, delivery (PRV-01, NTF-02, NTF-04, NTF-01); transfusion outcomes, never recorded [00 §2.1 Recipient].

## 3. Users and roles

| Role | In LCY-04 |
|---|---|
| `donor` [00 P1, P2, P3, P4] | Own opt-in, screens and messages ([00 §4.6 M08, M09], LCY-04 proposed for both); identity level 0 suffices |
| `family_proxy` (V1) | Acts for a dependant (BR-22) |
| `centre_inventory`, `centre_admin` [00 P8] | Record issue events ([00 §4.6 M34]); see counts only |
| `centre_registrar` [00 P6] | Records a donor's signed opt-in (proposed, BR-4) |
| `platform_admin` [00 P9] | Templates, settings, flags ([00 §4.6 M51]); the lives factor by rule-profile release ([00 §4.6 M50]) |
| `support_agent` [00 P10] | Delivery metadata, neutral statuses ([00 §4.6 M42]) |
| `compliance_officer` | Opt-in text, audit ([00 §4.6 M56, M58]) |
| `platform_analyst` | Aggregates ([00 §4.7 SG-11]) |
| `requester`, `org_lead`, hosts, other centres, `guest` | Nothing ([00 §5.1] MS-3) |

## 4. User stories

1. As a first-time donor [00 P1], I want to hear where my blood went, so that donating feels real and I return.
2. As a regular donor [00 P2], I want one short message per donation, without noise.
3. As a relative who donated for a patient [00 P3], I want no hint that my blood went to my relative and nothing cheerful after a bereavement.
4. As a donor sharing a phone [03 U5], I want nothing medical in messages, and no meaning in silence.
5. As an inventory manager, I want my ordinary issue record to drive the notices; as a platform administrator [00 P9], I want impact on only where issue data is reliable.

## 5. How it works

### 5.1 Entry points

The push button (BOT-02) into the mini app (BOT-04); menu, home tile with a "New" marker and a history line (proposed to DPR-02, DPR-04); inbox (NTF-04); LCY-01 (BR-21); NTF-02; the fulfilment thank-you (BR-16); the desk form (BR-4).

### 5.2 Main flow

1. `centre_inventory` records an issue event in STK-05 (date, place, product, group, count, units or batch allocation); for each linked donation without an earlier issue, LCY-04 creates an entry `scheduled` (BR-1 to BR-4).
2. At `impact.daily_send_time` the next day LCY-04 re-checks it (BR-11) and shows it on S1 (BR-5 to BR-7).
3. The same run sends one push per donor (BR-8 to BR-10), retried daily until the due date when blocked.
4. "Where my donations went" opens S1 in the mini app or on the web.

### 5.3 Alternative flows

No or late opt-in (BR-4, BR-21); non-reporting centres (BR-3); batch precision and fractionation (BR-5, BR-6); look-back, corrections, reversals (BR-11 to BR-14); fulfilment (BR-16); yearly messages (BR-18, BR-19); dependants (BR-22); SMS-only donors (BR-10).

### 5.4 States and transitions

LCY-04 owns no machine ([00 §5.5] RF-3). It reacts to issue events recorded against donations in `donation_processing.released`, stays silent on `donation_processing: released → withdrawn` ([02 §7.3.1]) and reads `donation: verified → reversed` ([02 §7.2.1]), `request.fulfilled` ([02 §3.1]), compassionate endings ([02 §15.3]), `donor_status` (LCY-02), account cascades ([02 §15.2]) and a `shortage.active` of type `mass_casualty` (CNT-05); processing states are never shown ([02 §7.3.2] invariant 2). Record values, not states: entry `scheduled`, `shown`, `corrected`, `voided`, `cancelled`; push `pending`, `sent`, `not_sent`, `cancelled`.

### 5.5 Screens and key UI elements

- **S1 Where my donations went** (Qonim qayerga yuborildi / Куда отправлена моя кровь), signed in: the counter with "How we count" (BR-17); per entry, collection date and site, "Sent on DATE. Where: PLACE", further places, "From the centre's delivery record" (batch), "Corrected on DATE", an outside "Show on map" link (SHD-02); fulfilment lines; a line per non-reporting centre; the general line "Not every donation is reported here: blood may be kept in reserve, sent to another centre, used to make medicines or reach its expiry date. A missing entry says nothing about your health". Empty: "Your first entry appears when a centre records where your donation was sent"; error: "Could not load. Try again"; without the opt-in, S2 replaces the places.
- **S2 Opt-in card:** "Want to know where your blood goes?", the PRA-01 text, "Turn on", "Not now"; once on, "Turn off".
- **S3 My year** (Mening yilim / Мой год): BR-19 content, current and previous year.

Channel matrix at V1 [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete | Notify (button) | Complete | Notify (link, BR-10) | Assisted (staff explain) |
| Identification | Sign-in (ACC-01) | Linked chat (BOT-01) | Launch data (BOT-04) | Verified number ([00 §5.1] MS-5) | Document or QR (DNR-01) |
| Opt-in on or off | Complete | Handoff → mini app | Complete | None; STOP (NTF-02); keywords from V2 (BOT-06) | Assisted: signed form (BR-4) |
| Impact message | Partial: inbox (NTF-04) | Complete | Partial: inbox | Notify (BR-10) | None |
| S1 and S3 | Complete | Handoff → mini app | Complete | Handoff → web | None |
| Birthday, year in review | Partial: inbox | Complete | Partial: inbox | None; year in review under the class switch | None |
| Recovery | Complete ([02 R-4]) | Complete ("This is no longer available") | Complete | Notify | Assisted (USR-06) |

## 6. Business rules

**Entries**

- **BR-1 Trigger.** STK-05's first issue event recorded against a donation in `donation_processing.released` ([02 §7.3.1]) creates an entry when it goes to a HOS-01 hospital, an SHD-01 city or district, or plasma fractionation (CTR-01's production enterprise); transfers between centres, returns and discards do not (proposed to STK-05). Later issues add places; one push per donation ever ([02 §7.3.3]).
- **BR-2 Qualifying donation.** `donation.verified`, centre-recorded, not autologous, of an account in `account.active` (other states: BR-15). Paid and under-collected donations qualify: an entry is information, not recognition. Batch allocations cover only the issuing centre's own collections; transferred units need unit precision (proposed to STK-05).
- **BR-3 Reporting centres.** The CFG-06 flag "Impact feedback" (proposed, off) is on for the centre and its region, and the centre records issue events in STK-05, directly or by integration (OPS-03; `OD-13`).
- **BR-4 Opt-in.** Entries and pushes need an active `consent.optin.impact` (key proposed to PRA-01) in PRV-01, off by default [00 §2.12 Opt-in] (OQ-1). It is offered on S2, in NTF-02 under "recognition", by LCY-01 (BR-21) and at the desk, where `centre_registrar` records the donor's signed form (proposed to PRV-01, OQ-5). Giving it backfills S1 without pushes; withdrawing it at once cancels pending pushes, hides places and stops entries.

**Place and wording**

- **BR-5 Place.** One place: the HOS-01 short name valid on the issue date, with its city; the SHD-01 city or district when STK-05 recorded only that; or "to make medicines from plasma". Hospitals flagged in HOS-01 "name hidden in impact messages" (proposed) show their city. Never a department, ward, physician, patient, request, case, group, product, volume, unit number or test.
- **BR-6 Precision.** STK-05 marks each link `unit` or `batch`. The message is the same; S1 adds "From the centre's delivery record" for `batch`, which names only the city when `impact.batch_place_level` = `city` (OQ-2). Per-unit data (RPT-04, V2) changes only the precision.
- **BR-7 Wording.** "Your donation of DATE1 at SITE was sent on DATE2. Where: PLACE. Thank you.", button "Where my donations went". PP-348 speaks of blood being used; Bedonor reports the issue, never a transfusion ([00 §5.4] LC-5); nothing on testing or results ([01 §8.3] N-01, N-04); no call to donate. Donations credited to a request or case (SHD-06) add CNT-01's `replacement-explainer` line ("Donated blood joins the hospital's supply for every patient who needs it"), never a directed-donation promise [00 §2.2 Directed donation]; after reason `patient_died`, no push and no line [00 §2.2 Compassionate closure].

**Timing and delivery**

- **BR-8 Schedule.** Events recorded on a day are processed at `impact.daily_send_time` the next day ([02 R-5]): S1 shows the entries and one push per donor lists them (three lines, then "and N more"), copied to the inbox (NTF-04). A blocked push is retried daily until 23:59 of the recording date plus `donation_processing.impact_message_max_days` ([01 §1.4] R-DATE-02); then S1 alone holds it, with the home "New" marker. Issues dated more than `impact.late_push_cutoff_days` before recording get S1 only.
- **BR-9 Budget.** The push is [personal, B (promotional)] under NTF-02's "recognition" purpose: `contact_budget.promotional.*`, `contact_budget.all_classes.*` and quiet hours apply, and only a `telegram_link.linked` chat or a `phone_verification.verified` number receives it ([00 §5.1] MS-5, MS-8; SHD-08, CFG-05). In LCY-02 BR-9's deferred statuses it is dropped, not retried.
- **BR-10 SMS.** Without a linked chat, or when Telegram fails, SMS goes only while `impact.sms_fallback_enabled` is on (a per-key exception to `sms.budgeted_fallback.promotional` proposed to CFG-05, OQ-3; until accepted, the class switch applies): GSM-7 Latin unless Cyrillic was chosen (LOC-01 BR-12), within `sms.max_segments.budgeted_gsm7_count`, the city replacing a hospital name that does not fit, charged to `sms_budget.platform_monthly_segments_count`.

**Suppression and corrections**

- **BR-11 Re-check.** Each run re-reads opt-in, record, event, account, destination, DEF-07 and ELG-04 links, deferrals and CNT-05; a failure cancels the entry or push. A `mass_casualty` `shortage.active` covering the donor's region only pauses pushes inside the due date (proposed to CNT-05).
- **BR-12 Look-back silence.** A donation in an open DEF-07 case or ELG-04 illness report gets nothing until the case closes without withdrawal, then an entry without a push. A donation that reaches `donation_processing.withdrawn` before its entry never gets one; after it, nothing changes and nothing is sent ([02 §7.3.1]; [01 §8.3] N-01). Under a class C or permanent deferral ([01 §5.4]) nothing new is created. These cancellations store only the reason `not_available`.
- **BR-13 Silence is neutral.** Nothing calls a donation pending, unused, discarded, withdrawn or held; donations without entries show only S1's general line, which notes that plasma can appear months later, after the donor's next tests (`OD-10`, ELG-05).
- **BR-14 Corrections.** STK-05 corrections before display apply silently. Afterwards a changed place shows "Corrected on DATE" with one correction [personal, T] if pushed; a voided event shows "Your centre corrected this delivery record on DATE", without a message. `donation: verified → reversed` removes the entry; SHD-05's notice is the only message.
- **BR-15 Accounts.** `account.suspended`, `account.banned`, `account.pending_deletion`: no pushes, S1 on the restricted screens; `account.deleted`: entries removed; `account.deceased`: everything stops at once ([00 §5.1] MS-6; USR-09); `account.merged`: entries follow the records, one push per donation ([02 §15.2]).

**Fulfilment, counter and yearly messages**

- **BR-16 Fulfilment.** When a request to which one of the donor's donations is credited ([02 §2.2]) enters `request.fulfilled`, S1 shows "The request you donated for (CODE) was fulfilled on DATE", with or without the opt-in, since no issue data is read. LCY-04 sends nothing: it adds "Where my donations went" to the [personal, T] thank-you of `request.fulfilled` (proposed to SHD-04). Other endings add nothing; leaving `fulfilled` removes the line silently.
- **BR-17 Lives counter.** `recognition.lives_impacted_factor` (proposed for [01 §12]; PUB-09 OQ-4) times the donations counted in the tiers column of [02 §7.5], so `OD-03` and rules C-1 to C-7 apply and paid donations stay out by default. Label "Your donations may have helped up to N patients": an estimate, never "saved" ([00 §5.6] WR-10). Hidden without counted donations or at factor 0; changes are silent; never public, ranked or on the public profile (DPR-08); PUB-09 uses the same factor; offered to DPR-02 as a tile (proposed).
- **BR-18 Birthday.** On the DPR-01 birthday (29 February as 1 March, [01 §1.4] R-DATE-04) at `impact.daily_send_time`, a donor with a counted donation gets one greeting [personal, B (promotional)]: given name, counted donations, counter, "My impact", no call to donate; not retried.
- **BR-19 Year in review.** On `impact.year_in_review_send_date`, donors with a counted donation collected that calendar year get one message [personal, B (promotional)] opening S3: counts by type, places (with the opt-in), fulfilment lines, the year's counter, links to GAM-02, GAM-06 and GAM-07, and the next eligible date (DPR-02) with "Plan a visit" only in `donor_status.eligible`; retried daily until 31 December.
- **BR-20 Style.** "Siz" and "вы", given name only, non-emotive (LOC-01 BR-27); language at send time (LOC-01 BR-11); DD.MM.YYYY (LOC-01 BR-15); plurals (LOC-01 BR-17); official footer (BOT-01 BR-2); official links only, never a request for money, codes or data (SAF-01).

**Neighbours**

- **BR-21 LCY-01 promise.** LCY-04 supplies CNT-01's `impact-promise` block to LCY-01 for reporting centres only: opted in, "We will tell you where your donation was sent within N days of the centre recording it" (N: `donation_processing.impact_message_max_days`); otherwise "Want to know where your blood goes?" with "Turn on", at most twice per account.
- **BR-22 Dependants and centres.** A dependant's opt-in and pushes follow DPR-09 (V1), with the dependant's given name; the counter stays on their profile ([02 §7.5] C-11). Saving an issue event shows in STK-05 how many entries it creates, without names; RPT-01 and CTR-03 show the recording lag and on-time pushes (proposed).

| Parameter or setting | Default | Who can change |
|---|---|---|
| `donation_processing.impact_message_max_days` | [02 §16.5], set by PP-348 | Rule-profile release only ([02 §17] OI-07) |
| `recognition.lives_impacted_factor` (proposed for [01 §12]) | 3 per counted donation, status P | RUL-01 release after RBTC sign-off; `platform_admin` in CFG-01 |
| `impact.daily_send_time` (registered under CFG-05 BR-28, proposed) | 11:00 | `platform_admin` with a checker (CFG-05) |
| `impact.late_push_cutoff_days` (same) | 30 after the issue date | Same |
| `impact.year_in_review_send_date` (same) | 27 December | Same |
| `impact.sms_fallback_enabled` (same) | On | Same |
| `impact.batch_place_level` (same) | `hospital` | Same |
| Contact budget, quiet hours, SMS segments and budgets | CFG-05 values | `platform_admin` (CFG-05) |
| "Impact feedback" flag per region and centre (proposed) | Off | `platform_admin` (CFG-06) |
| HOS-01 "name hidden in impact messages" (proposed) | Off | `platform_admin` (HOS-01) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Entry | Donation record, account, collecting site, donation type, collection date | Yes | One per donation | Personal; self |
| Issue link | STK-05 event, issue date, recording time, precision `unit` or `batch` | Yes | BR-1, BR-2 | Centre record read under the opt-in |
| Place | `hospital`, `city` or `fractionation`; HOS-01, SHD-01 or CTR-01 reference; further places | Yes | BR-5 | Institutional |
| Entry status | `scheduled`, `shown`, `corrected`, `voided`, `cancelled`; reason `optin_absent`, `optin_withdrawn`, `reversed`, `account_state`, `late_event`, `not_available` | Yes | BR-11 to BR-15 | `not_available` covers every medical reason |
| Push | `pending`, `sent`, `not_sent`, `cancelled`; attempts, channel, template version | Yes | BR-8 to BR-10 | Metadata for `support_agent` |
| Fulfilment line | Request, short code, date | No | BR-16 | Personal |
| Yearly message | `birthday` or `year_review`, year, status | No | Once a year each | Metadata |
| Opt-in | PRV-01 record of `consent.optin.impact`: text version, channel (web, mini app, desk form), time | Yes for entries | PRV-01 | Evidence kept after withdrawal |

The counter is derived on read. Reference data: HOS-01 names in four languages and the proposed flag; SHD-01 names [03 §3]; CTR-01's production enterprise; CNT-01 blocks `impact-general`, `impact-how-we-count`, `impact-promise`, `replacement-explainer`; NTF-03 keys. Seeded without an LCY-04 editor: the factor (RUL-01) and the blocks.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| 1 | Event recorded at 23:50 on a Saturday; back-entered issue older than the cutoff | Sunday's run; S1 only |
| 2 | Components issued on different days; two donations first issued the same day | One push at the first issue; one push lists both |
| 3 | Promotional cap exhausted until the due date | No push; S1 entry with "New" |
| 4 | Donor deferred (class A or B) after donating | Push dropped; entry shown |
| 5 | Later positive result, class C deferral, illness report or look-back | Nothing new, nothing removed, no message |
| 6 | Donation recorded on the wrong person, then moved | SHD-05's reversal removes the entry; the right donor's is pushed only before the due date |
| 7 | Opt-in withdrawn with a push pending; given after the issue | Cancelled at once; S1 backfilled, no push |
| 8 | Replacement donation; request or case ended `patient_died` | No push, no explainer |
| 9 | Hospital renamed, merged or flagged | Name valid on the issue date; flagged: city |
| 10 | Clinical plasma in quarantine (`OD-10`); plasma for fractionation | Entry months later; "to make medicines from plasma" |
| 11 | Units received from another centre, issued in a batch | No entry; with unit precision, the final place |
| 12 | Centre not reporting; centre closed after the issue | One S1 line per centre; recorded events still processed |
| 13 | Bot blocked, SMS fallback off; dormant or foreign-marked number | S1 only, logged in OPS-02; no SMS |
| 14 | Mass-casualty emergency in the region | Paused; sent if it ends before the due date |
| 15 | Look-alike message asking payment "to learn where your blood went" | Official footer; Bedonor never asks for money; SAF-02 report |
| 16 | Donation at 23:30 on 31 December; language changed after the issue | Counts in that year (Asia/Tashkent); new language |
| 17 | Request fulfilled, then re-opened by a reversed credit | Line removed silently |

Corrections, reversals and account states follow BR-14 and BR-15.

**Offline and low-literacy** [00 §5.2]

- **OL-1 No connection:** delivered pushes stay readable; S1 needs a connection; nothing is needed at the desk.
- **OL-2 No smartphone:** desk opt-in with SMS pushes (BR-4, BR-10); proxies from V1 (DPR-09); voice from V2 (NTF-07).
- **OL-3 Shared phone:** pushes say only that the person donated and where the blood went; PIN lock (ACC-05); switching off "recognition" leaves only S1 [03 U5].
- **OL-4 Low literacy:** one fact and one button per message, icons with words; plain language (PUB-06, V1); voice from V2.
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru; Karakalpak and donor English with LOC-04; SMS in GSM-7 Latin.
- **OL-6 Data cost:** text only; no embedded map or images.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing |
|---|---|---|---|---|---|---|
| Impact message | Entry shown (BR-8) | Donor; proxy from V1 | `personal` | B (promotional) | Bot with button; SMS under BR-10; inbox | Daily until the due date; once per donation |
| Correction | Place changed after a push (BR-14) | Donor | `personal` | T | Bot, SMS fallback, inbox | Once per correction |
| Fulfilment button | `request: → fulfilled` | Donors with a credited donation | `personal` | T (SHD-04's message) | As SHD-04 | No separate message |
| Birthday greeting | BR-18 | Donor | `personal` | B (promotional) | Bot, inbox; SMS under the class switch | Yearly, not retried |
| Year in review | BR-19 | Donor | `personal` | B (promotional) | Bot, inbox; SMS under the class switch | Retried until 31 December |

NTF-03 assigns the keys. **Reads:** SHD-05, STK-05, HOS-01, SHD-01, CTR-01, SHD-04, SHD-06, DPR-01, `donor_status` (DPR-02, LCY-02), DEF-07, ELG-04, PRV-01, NTF-02, CFG-06, RUL-01, CNT-05. **Calls:** NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, CNT-01, SHD-02. **Called by:** LCY-01, SHD-04, DPR-02, DPR-04, PUB-09, ANA-02, OPS-02.

## 10. Permissions and privacy

- **Rights:** donors control their own entries, counter and messages ([00 §4.6 M08, M09]); nobody gives or withdraws the opt-in for another account except the registrar recording the donor's signed form and a DPR-09 proxy ([00 §4.7 SG-9]). Centre staff record issue events ([00 §4.6 M34]) and see counts; `support_agent` sees statuses with neutral reasons, never processing states.
- **Data classes:** entries, counter and yearly messages are personal data. LCY-04 writes no health data: no group, product or test, and medical reasons collapse into `not_available` (BR-12). Issue records stay centre records under medical secrecy (Health Law 265-I Art. 45); the message is `personal` [00 §5.1].

| Flow | Legal basis | Operator (`OD-14` default) |
|---|---|---|
| Reading a donor's issue events; entries and impact pushes | The impact opt-in (PRV-01; Personal Data Law ZRU-547 (2019) Art. 21) | Platform operator for entries and messages; the issuing centre for its issue records, read under PRA-03 (unverified; owner legal) |
| Counter, fulfilment lines, yearly messages | Registration consent for the recognition purpose (PRV-01; ZRU-547 Art. 21) | Platform operator |
| Delivery | As above | Telegram and SMS gateways as processors |

- **Retention:** entries are a view: hidden on withdrawal, rebuilt on a new opt-in, removed with the account (ACC-06), scheduled by PRV-04; delivery records follow NTF-01, consent evidence PRV-01; issue events stay with the centre.
- **Audit** (PRV-03): opt-in changes, entry and push outcomes with neutral reasons, corrections, setting and factor changes (CFG-05 BR-30, RUL-01), support views ([00 §4.7 SG-13]).

## 11. Localization and regional notes

Working wordings, final through LOC-03 and CFG-04. The place follows a label so that no Uzbek suffix or Russian case attaches to a name (LOC-01 BR-27): "Your donation of 02.11.2026 at SITE was sent on 06.11.2026. Where: PLACE. Thank you." (… Qayerga: PLACE. Rahmat. / … Куда: PLACE. Спасибо.). Place names come from HOS-01 and [03 §3] per locale; uz-Cyrl via LOC-02. Dates DD.MM.YYYY; every day boundary, the year end included, is Asia/Tashkent (LOC-01 BR-15; [03 §9]). Shared phones and family-mediated contact [03 U15] justify neutral bodies, look-alike bots [03 §6] the footer. The year in review lands before Yangi yil [03 §10]; the birthday greeting obeys CFG-05's Ramadan quiet hours.

## 12. Analytics and success metrics

Events, without free text: entry created (precision, destination type, recording lag, centre), shown or cancelled (neutral reason); push sent or not (budget, quiet hours, deferred, no destination, late, paused); button tapped; S1 and S3 viewed; opt-in changes (surface); yearly messages sent and opened. KPIs: section 2 goals; recording lag per centre; opt-in rate by surface, language, region and first-time flag; SMS cost per push; complaints (USR-07); 12-month return with and without impact messages, estimated by ANA-02 from the staged CFG-06 rollout, since PP-348 rules out a random holdout.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2, edge 11).** Given an opted-in donor's verified donation in `donation_processing.released` at a reporting centre, when an issue to a HOS-01 hospital is recorded on 05.11.2026, then one entry is `scheduled`; for an autologous or self-reported donation, or units received from another centre and issued in a batch, none.
2. **AC-2 (BR-1, BR-8, edge 2).** Given a first issue on 05.11 and a second component issued on 09.11, when processed, then one push on 06.11 and two places on S1; two donations first issued on 05.11 share one push.
3. **AC-3 (BR-3, BR-21, edge 12).** Given a centre without the CFG-06 flag, when its donor opens S1, then a "does not yet report" line, no entry and no LCY-01 promise; an issue recorded before a centre closes still produces its entry.
4. **AC-4 (BR-4, edge 7).** Given no opt-in, when an issue is recorded, then no entry and S2 shows; when the opt-in follows, then earlier entries appear without a push; when it is withdrawn with a push pending, then the push is cancelled and places hidden.
5. **AC-5 (BR-5, edge 9).** Given a flagged hospital, a hospital renamed on 07.11 for an issue on 05.11, and a fractionation issue, when rendered, then the city, the old name and "to make medicines from plasma", never a department, group, product or unit number.
6. **AC-6 (BR-6).** Given batch precision, when shown, then the unit-precision text plus S1's delivery-record note; with `impact.batch_place_level` = `city`, the city.
7. **AC-7 (BR-7, edge 8).** Given a donation credited to a replacement case, when pushed, then the explainer line without patient or request; if the case closed with `patient_died`, then no push and no explainer.
8. **AC-8 (BR-8, edge 1).** Given an event recorded at 23:50 on Saturday 07.11.2026, when the run starts on 08.11, then entry and push; given an issue dated 40 days before recording, then S1 only.
9. **AC-9 (BR-8, BR-9, edge 3).** Given the promotional cap exhausted from 06.11 to 10.11 for an event recorded on 05.11, when each run fails, then no push after 23:59 on 10.11, no inbox item, and S1 shows "New".
10. **AC-10 (BR-9, edge 4).** Given `donor_status.temporarily_deferred`, when the run comes, then the push is dropped, not retried, and the entry shows.
11. **AC-11 (BR-10, edge 13).** Given no linked chat and `impact.sms_fallback_enabled` on, when pushed, then one GSM-7 segment on the platform budget, a long hospital name replaced by the city; with the switch off or a dormant number, no SMS.
12. **AC-12 (BR-11, BR-12, edge 5).** Given an open DEF-07 case listing the donation, when the run comes, then no entry; when it closes without withdrawal, then the entry without a push; given `donation_processing.withdrawn` after the entry appeared, then nothing changes or is sent, and `support_agent` sees `not_available` only.
13. **AC-13 (BR-13, edge 10).** Given three donations and one entry, when S1 opens, then the others show no status and the general line shows, with its plasma note.
14. **AC-14 (BR-14, edge 6).** Given a pushed entry whose place changes, when corrected, then one correction [personal, T] and "Corrected on DATE"; a voided event shows the corrected-record line without a message; a reversal removes the entry and LCY-04 sends nothing.
15. **AC-15 (BR-15).** Given `account.suspended`, when the run comes, then no push and S1 readable; `account.deceased` cancels a pending push; a merge with one donation on both accounts gives one push.
16. **AC-16 (BR-16, edge 17).** Given a credited donor, when the request becomes `fulfilled`, then the SHD-04 thank-you carries "Where my donations went", S1 shows the line and LCY-04 sends nothing else; when a reversed credit re-opens it, the line disappears silently.
17. **AC-17 (BR-17).** Given a factor of 3, four counted free donations and one paid, when S1 opens, then "up to 12"; at factor 0, hidden; after a reversal, lower without a message; never on the public profile.
18. **AC-18 (BR-18).** Given a donor born 29.02.2000 with a counted donation, when 01.03.2027 comes, then one greeting at `impact.daily_send_time`; for a prospective donor or an exhausted cap, none and no retry.
19. **AC-19 (BR-19, edge 16).** Given counted donations in 2026, when 27.12.2026 comes, then one message opens S3 with counts, places (with the opt-in), fulfilment lines and links, "Plan a visit" only in `donor_status.eligible`; a donation at 23:30 on 31.12.2026 shows under 2026.
20. **AC-20 (BR-20, BR-21, edges 15, 16).** Given a donor who switched to uz-Cyrl after the issue, when pushed, then uz-Cyrl text with the place after its label, "Siz", the footer, no outside link and no request for money, codes or data; given an opted-in donor at a reporting centre, when LCY-01 thanks, then the promise with N; without the opt-in, the invitation at most twice.
21. **AC-21 (BR-22).** Given a dependant's donation, when pushed, then the proxy receives it with the dependant's given name; when an issue event is saved, then STK-05 shows the entry count without names.
22. **AC-22 (BR-11, edge 14).** Given a `mass_casualty` `shortage.active` covering the region on 06.11 and 07.11, when it closes on 08.11, then the pending push goes on 09.11, inside the due date.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-03` | Paid donations in the counter (BR-17) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Tiers column of [02 §7.5] |
| `OD-10` | When plasma impact can appear (BR-13) | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RBTC | Rule profile; S1 wording |
| `OD-13` | Which centres can report (BR-3) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | CFG-06 flag; STK-05 integrations |
| `OD-14` | Operators (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| [02 §17] OI-07 | The due date (BR-8) | `donation_processing.impact_message_max_days` as [02 §16.5]; LCY-04 confirms the PP-348 value | DEF-02, LCY-04, DNR-05 | Rule-profile release |

1. **OQ-1** Does PP-348 App. 1 item 9.4 make the notice a duty to every donor (default-on with an opt-out, as the inventory row reads)? Recommended: keep the opt-in of [00 §2.12], offered at four moments; if legal finds a duty, PRV-01 makes the key default-on. Owner: legal with `compliance_officer`.
2. **OQ-2** May a batch allocation name a hospital? Recommended: yes, with the S1 note; `impact.batch_place_level` = `city` if the RBTC objects. Owner: RBTC.
3. **OQ-3** Should impact pushes fall back to SMS while promotional SMS is off? Recommended: yes, a per-key exception costing about one segment per issued donation. Owner: product with SHD-08 and CFG-05.
4. **OQ-4** The lives factor: recommended 3 per counted donation for every type, added to [01 §12] as P (PUB-09 OQ-4). Owner: RBTC.
5. **OQ-5** May the desk record the opt-in from a signed form, as for the health-data consent? Recommended: yes, for donors without smartphones. Owner: legal with PRV-01.
6. **OQ-6** Promotional budget class with daily retries (recommended), or an SHD-08 exemption for a legal notice? Revisit if under 85% of pushes arrive by the due date. Owner: product with SHD-08.
