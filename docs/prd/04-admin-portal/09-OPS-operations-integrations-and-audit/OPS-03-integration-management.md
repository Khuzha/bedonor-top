# OPS-03 — Integration management

| Field | Value |
|---|---|
| Feature ID | OPS-03 |
| Portal | Admin Portal |
| Area | Operations, Integrations and Audit (OPS) |
| Priority | V1 |
| Status | Draft |
| Depends on | NTF-01, SHD-02 |
| Related | HOS-05 and DEF-09 depend on this feature (V2). It replaces the deployment configuration that NTF-01, ACC-01, ACC-02, BOT-01, BOT-04, ONB-06, CFG-05, OPS-02 and SHD-02 use at MVP. Also CFG-06, CFG-07, NTF-05, APT-01, ONB-02, PUB-03, STK-01, CTR-01, USR-06, PRA-01, PRA-03, PRV-03; V1: ACC-04, NTF-06, STK-05, LCY-04, PRV-04, PRA-02, PRA-05, OPS-01, OPS-05; V2: RPT-04, BOT-06, NTF-07, LCY-05 |

## 1. Summary

OPS-03 is the Admin Portal console in which the platform operator registers, configures, approves, tests and watches every connection between Bedonor and an outside system [00 §2.16 Integration]. At V1 these are the SMS gateways, the donor and staff Telegram bots, Telegram Gateway for one-time codes, the map providers and, once contracted, the missed-call and email providers; as their consuming features go live they also include OneID and MyID, a centre's own blood-service system [00 §2.7 BECS], the Unified Donor Centre, the Unified Digital Health Platform and the electronic blood-products accounting that Presidential Resolution PP-19 (20.01.2026) orders from 01.03.2027 ([03 §1], [03 §12]). At MVP these connections are deployment configuration that only a release can change (NTF-01, ACC-02, BOT-01, CFG-05, OPS-02). OPS-03 replaces it with one register in which each integration has an owner and custodians, a contract, the purposes it may serve, a data-flow sheet of what it may send and receive, its role and processing location under the Personal Data Law ZRU-547 (2019), write-only credentials with rotation dates, test results, health and usage. Nothing carries live data until a second administrator approves and the compliance gates pass. OPS-03 also owns the SMS routing order that NTF-01 and ACC-01 follow and the primary and fallback map providers that SHD-02 uses (`OD-11`); it measures the health of non-messaging integrations and shows OPS-02's health for the messaging ones. It serves the platform administrator [00 P9] and, read-only, the support agent [00 P10].

Local facts shape it: gateways price by traffic type and pre-approve senders and texts ([03 §5], [03 U6]); Telegram is the primary channel and look-alike bots are expected [03 §6]; OneID admits commercial operators only after approval and a test environment, and MyID's price is not public [03 §4]; map quality differs by city [03 §7]; and since 26.03.2026 only biometric, genetic and telecom-user data must stay in Uzbekistan (ZRU-547 Art. 27-1, [03 §1]). Reference platforms connect to blood services in three ways: as the front end of a centre's BECS (NHS Blood and Transplant, Lifeblood), as a recruiting layer beside the centres (DonorUA; DonorSearch, which imports centres' need levels nightly from yadonor.ru and checks donations by hand because the state service shares no data), or as a national exchange (Russia's donor registry, whose AIST subsystem exchanges data daily between connected organisations). Bedonor starts as a recruiting layer; OPS-03 lets it add connections of the other two kinds without a release and without losing track of who processes what.

## 2. Goals and non-goals

**Goals**

- G1: `integration.import_review_days` after go-live, every outside connection used in production is an OPS-03 record with an owner, a contract, purposes, a data-flow sheet and passing gates, and deployment configuration holds none.
- G2: An outage of an `active` non-messaging integration is detected within 15 minutes of its start, by day or by night, and every active `platform_admin` is told on a channel that does not depend on it.
- G3: Once a fallback map provider is `active`, map display and geocoding are served by one of the two providers in at least 99.5% of minutes each month.
- G4: No credential value is ever displayed, exported, sent or written to the audit trail; at least 95% of credentials are replaced before their rotate-by date, and none is used after a provider-declared expiry.
- G5: No live call goes through an integration for a purpose it is not `active` for, and no data category beyond its data-flow sheet is sent or kept.
- G6: A routing change, a credential rotation or a new SMS gateway is live within one working day of submission, provider waits excluded, without a release.

**Non-goals** (owners in brackets)

- What each consumer exchanges, shows people and does when an integration is unavailable (the consuming feature: NTF-01, ACC-01, ACC-02, ACC-04, BOT-01, BOT-04, ONB-06, NTF-06, SHD-02, APT-01, STK-01, STK-05, LCY-04, DNR-01, DEF-09, RPT-04, HOS-05, BOT-06, NTF-07).
- Health, outages and failover of messaging channels, the bounce catalogue, SMS holds, messaging costs and invoices, bulk resends (OPS-02).
- Sender names and text approvals at gateways, code-channel switches, bot profile texts and the official-handle list (CFG-05; ownership of the list is open in CFG-05 OQ-7).
- Feature flags, regional rollout and kill switches (CFG-06).
- Privacy notices (PRA-01); centre agreements and their processors annex (PRA-03); the register of processing (PRV-04, V1); transfer notices (PRA-02, V1); breach records (PRA-05, V1).
- The status page and incident banners (OPS-05, V1); audit search (OPS-01, V1); imports from files (OPS-04, V1).
- Direction links to Yandex Maps, Google Maps and 2GIS (APT-01 BR-22), plain links to outside sites and files that staff upload or download by hand: none of them is an integration.
- Hosting, networks and security architecture.

## 3. Users and roles

Access follows [00 §4.6 M60]; the fields each role sees follow BR-33.

| Role | Persona | In OPS-03 |
|---|---|---|
| `platform_admin` | [00 P9] | Full: creates and changes records as maker, approves others' changes as checker, takes protective actions, runs tests, keeps contracts, quotas, prices and reviews, acts as owner or custodian; receives alerts |
| `support_agent` | [00 P10] | Read: list, status, health, consumers and open alerts; the USR-06 banner (BR-30); no contract, price, data-flow, contact or credential fields |
| `super_admin` | — | Read; told of credential compromise, of changes waiting with no second approver and of unacknowledged critical alerts (OPS-02 BR-12) |
| `compliance_officer` | — | No access (M60; OQ-3); receives Tasks when a processor is added, changed or closed (BR-10, BR-28) and decides in PRA-01, PRA-03 and PRV-04 |
| `centre_admin` | [00 P8] | No access; sees the status and last successful exchange of its own centre's connection in ONB-05 ([00 §4.6 M38], proposed, OQ-9) and is told when it is suspended, resumed or closed |
| `system` | — | Runs checks, evaluates gates, computes the health of non-messaging integrations, switches map providers, applies expiry and contract-end suspensions |
| Consuming features | — | Read status, purposes, routing and health before each call; report each call's outcome without personal data (BR-17) |

## 4. User stories

1. As a platform administrator [00 P9], I want to reorder SMS gateways or rotate a gateway key in the Admin Portal with a colleague's approval, so that fixing a gateway problem never waits for a release.
2. As a platform administrator, I want maps to switch to the fallback provider when the primary fails or runs out of quota, so that donors still see venues on a map (APT-01).
3. As a platform administrator, I want activation blocked until the contract, the processor listing and the data-flow sheet are complete, so that no personal data reaches a provider the privacy notice does not name.
4. As a platform administrator, I want warnings before a credential or contract expires, so that OneID verification does not stop on a Saturday.
5. As a platform administrator, I want to revoke and replace a leaked bot token in one step, so that nobody can write to donors as Bedonor.
6. As a support agent [00 P10], I want to see that OneID, MyID or the map is down, so that I can tell a caller the problem is ours.
7. As a station director [00 P8], I want to know whether our blood-service system still exchanges data with Bedonor, so that stock and issue figures are not silently stale.
8. As a compliance officer, I want a Task whenever a processor is added, changed or removed, so that the privacy notice and the centres' processors annex stay true.
9. As a platform administrator, I want every integration reviewed each quarter, so that unused connections are closed and custodians stay current.

Unhappy paths: a reorder while SMS are in flight; a new gateway without approved texts; both map providers down; a registry asked to go live before its open decision is taken; no second approver on duty; a test that would use a real person's data; Telegram blocking the donor bot.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Operations › "Integrations" (Integratsiyalar / Интеграции), with the screens of section 5.5.
- Alert notices by Telegram, SMS and the Admin Portal, each with a deep link (BR-29).
- Approval, review and expiry Tasks in the staff portal inbox (NTF-01 BR-25).
- Links from OPS-02's health tiles, CFG-05's sender register, CFG-06's readiness check, USR-06's banner and, proposed, ONB-05's connection status.

### 5.2 Main flow

Adding a second SMS gateway:

1. A `platform_admin` creates a record: kind `sms_gateway`, provider and contract, purposes `one_time_codes`, `transactional_messages`, `budgeted_messages` and `staff_messages`, country of processing, role `processor` (`OD-14` default) and the data-flow sheet prefilled from the purpose catalogue. The record is `planned`, and Tasks reach the `compliance_officer` (BR-10).
2. CFG-05 now lists the gateway. In the gateway's own cabinet the custodians register the platform sender and submit the SMS texts; CFG-05 records the registration and the approvals (CFG-05 BR-16, BR-20). Prices go into OPS-02 (OPS-02 BR-8) and the gateway's error codes into OPS-02's bounce catalogue (OPS-02 BR-6).
3. The administrator enters the service address, account identifier and credentials with step-up; the record becomes `testing`. "Test connection" runs the account check and sends a TEST SMS to the seed list (BR-15).
4. The gate panel shows every gate passing, or the failing ones with a link to the fix (BR-9).
5. The administrator submits "Activate at position 2" (`config_change: draft → pending_approval`). A second administrator reviews the difference, the gates and the test result and approves with step-up; the record becomes `active`.
6. From the next attempt NTF-01 and ACC-01 may use the gateway under BR-19; OPS-02 measures its health, and the daily standby check keeps it measured while it waits in reserve (BR-16).
7. The other administrators are told, the readiness result updates (BR-31) and every step is audited (BR-34).

### 5.3 Alternative flows

- **A. Planned credential rotation.** The new value is entered as pending, tested and approved; the old value is revoked and destroyed, and a custodian revokes it at the provider (BR-13).
- **B. Compromise.** Protective rotation or revocation at once; `super_admin` told; incident records offered (BR-14).
- **C. Maintenance.** For a non-messaging integration, a protective maintenance window makes health `down` with cause `maintenance` and failover applies (BR-7, BR-8); messaging channels use OPS-02's override (OPS-02 BR-14).
- **D. Map failover and failback.** Automatic on `down` or exhausted quota; manual "Use fallback now" (BR-21).
- **E. Contract or credential expiry.** Warnings ahead; a contract end or provider expiry suspends; renewal resumes the record after a test and an approval (BR-11, BR-8).
- **F. Centre system.** A centre asks in writing to connect its BECS; the record is scoped to that centre and follows its state (BR-24).
- **G. Registry waiting for a decision.** A seeded `planned` record stays there until its consumer ships and its decisions are taken (BR-24).
- **H. New primary map provider.** A dated two-administrator change after a new selection record; nothing is re-geocoded (BR-21).
- **I. Closure.** Purposes end, credentials are destroyed and the provider's deletion confirmation is recorded (BR-28).
- **J. Go-live migration** from deployment configuration (BR-32) and **K. quarterly review** (BR-27).

### 5.4 States and transitions

OPS-03 adds no machine, state or transition to [02] ([00 §5.5] RF-3). It reads `centre` [02 §9.1] and `role_assignment` [02 §10.3]. Every change that needs approval runs through `config_change` as CFG-03 proposes it (CFG-03 section 5.4): `draft → pending_approval → scheduled` or `active`, and `rejected`, `withdrawn`, `cancelled` and `superseded`, with CFG-05's `protective` flag on actions that act before approval (BR-7); drafts are discarded after `integration.draft_expiry_days`. OPS-03's own records carry attribute values, not [02] states (OQ-1):

| Record | Value | Meaning | Changes to | Who or what | Side effects |
|---|---|---|---|---|---|
| Integration | `planned` | Registered with contract, purposes and data-flow sheet; no connection settings; no traffic | `testing`; `cancelled` | `platform_admin` | Tasks to the `compliance_officer` for a processor (BR-10) |
| | `testing` | Settings and credentials entered; synthetic data only (BR-15) | `active` (two administrators, gates pass); `planned`; `cancelled` | `platform_admin` | None |
| | `active` | Live within its purposes | `suspended`; `closed` | `platform_admin`; `system` (BR-11, BR-24) | Consumers see the change at their next call; routing and readiness update |
| | `suspended` | No live traffic, for a coded reason | `active` (BR-8); `closed` | `platform_admin`; `system` | Failover; alert; centre told for `centre_system` |
| | `closed` | Ended after going live, for a coded reason | None; reconnecting starts a new record copied from it | `platform_admin` (two); `system` (centre closed) | Credentials destroyed; deletion confirmation Task (BR-28) |
| | `cancelled` | Abandoned before going live | None | `platform_admin` | Credentials destroyed |
| Health of a non-messaging record | `unknown`, `healthy`, `degraded`, `down`, with a cause | BR-18; messaging records show OPS-02's value (BR-16) | As BR-18 | `system`; maintenance window | Alerts; map failover |
| Credential slot | `valid` | In use | `expired`; `revoked` | — | — |
| | `expired` | A provider-declared expiry passed | `revoked` when replaced | `system` | Record `suspended` (BR-11) |
| | `revoked` | Replaced or withdrawn; value destroyed | None | `platform_admin` | Checklist item "Revoked at the provider" |
| Map serving | `primary`, `fallback`, `none` | Which provider SHD-02 is served by now | BR-21 | `system`; "Use fallback now" | `failover_active` warning; `failback_done` information |

Suspension and closure reasons come from a CFG-07 family `integration_status` proposed here (OQ-1): `planned_maintenance`, `credential_compromised`, `credential_expired`, `contract_ended`, `gate_lapsed`, `legal_instruction`, `provider_incident`, `replaced`, `no_longer_needed`, and the group `centre_unavailable` ([02 §15.1] CS-7).

### 5.5 Screens and key UI elements

Web only, in the Admin Portal. Times are Asia/Tashkent; while loading, figures read "Updating"; a failed load keeps the last figures under "Data as of TIME"; actions are hidden from read-only roles; credential values are never rendered.

- **S1 Integrations:** one row per record, grouped by kind: status, health (OPS-02's for messaging kinds, marked as such), purposes, failing gates, next credential or contract date, quota used and owner; filters by kind, status, consumer and centre; "New integration". Empty state: "No integrations yet".
- **S2 Integration page**, with tabs "Overview" (status history, health timeline, consumers, purposes, open alerts), "Connection" (settings, credential slots with last four characters and dates, "Test connection", test history), "Data and legal" (data-flow sheet, role, country and cross-border basis, links to the PRA-01 notice, the PRA-03 annex and the PRV-04 entry with the state of each Task), "Contract and cost" (contract, provider contacts, quota, prices, usage, invoices), "Custody and review" (owner, custodians, checklist, reviews) and "History".
- **S3 Gate panel and change review:** each gate with pass or fail, its evidence and a link to fix it; the change's difference without credential values; "Approve" with step-up and "Reject" with a comment, both hidden from the maker; "No second approver available" when nobody else can approve.
- **S4 SMS routing:** the ordered gateways with OPS-02 health, purposes carried, sender registration and text approval per gateway, throughput limit and the receipts, balance and reply-route flags; "Move up", "Move down" and "Submit order".
- **S5 Maps:** primary and fallback with health, the provider serving now, quota use and the `OD-11` selection record; "Use fallback now".
- **S6 Telegram:** the donor and staff bots with username checked against the official-handle list, token slot, Login Widget address, mini-app address and posting rights per NTF-06 channel.
- **S7 Readiness:** the BR-31 result per region, as CFG-06 shows it.
- **S8 Settings:** the values of section 6 with their change history.

Alerts appear in OPS-02's alert list (OPS-02 S7) under an "Integrations" filter (BR-29).

## 6. Business rules

**Register**

- **BR-1 One register.** Every connection through which Bedonor exchanges data with an outside system in production is an OPS-03 record with one kind (section 7) and one scope: national, or one centre for `centre_system`. After go-live (BR-32) deployment configuration holds no gateway order, credential, provider address or registered domain, and the "deployment order" and "deployment configuration" of NTF-01 BR-24, OPS-02 BR-4, ACC-02, BOT-01 and CFG-05 mean OPS-03's records.
- **BR-2 Purposes.** A record lists purposes from the seeded purpose catalogue (section 7); each purpose names its consuming feature, the data categories it may send and receive and the consumer's documented fallback. A consumer calls an integration only for a purpose of an `active` record; any other call, including a live call to a `planned` or `testing` record, is refused before it leaves Bedonor and counted as `out_of_purpose` (BR-17). Adding a purpose is a two-administrator change that must pass the gates for that purpose (BR-9).
- **BR-3 Uniqueness and slots.** At most one record per provider, kind and scope; a provider serving two kinds has one record per kind, and each centre has its own `centre_system` record. Slots: one `active` donor bot and one staff bot; one primary and at most one fallback map provider (`OD-11`); one OneID and one MyID record; one Telegram Gateway, one missed-call, one email and, from V2, one voice record; any number of SMS gateways, in the order of BR-19.
- **BR-4 Owner and custodians.** Each record names an owner, a `platform_admin` who answers its alerts first and runs its reviews, and at least `integration.min_custodians_count` custodians: `platform_admin` holders who can sign in to the provider's own cabinet (Telegram's bot settings, the gateway account, the OneID operator account), protected there by a second factor where the provider offers one. When an owner's or custodian's assignment leaves `role_assignment.active` [02 §10.3], the record shows "Owner needed" or "Custodian needed" and the other administrators get a Task; a departed custodian also triggers a rotation Task for every credential of the record (BR-13) and the checklist item "Access removed at the provider".

**Change control**

- **BR-5 Live data.** Only `active` records carry live data. `testing` records carry synthetic data only (BR-15); `planned` records hold no connection settings.
- **BR-6 Maker and checker.** The changes marked "two administrators" below take effect through `config_change`: a `platform_admin` who neither made nor edited the change approves it with step-up, effective at once or at a scheduled date and time ([00 §4.7 SG-3] as extended under [00 §6.2 PR-9]; SG-4). One change is open per record; another is refused with "Another change to this integration is open (NAME, since DATE)". Roles are checked at every action, as CFG-05 BR-14 does (SG-6). Without another active administrator the screen says "No second approver available" and `super_admin` is told; protective actions still work.

| Change | Control |
|---|---|
| Activation; adding or removing a purpose; data categories, country, cross-border basis or role | Two administrators; gates re-run |
| SMS order; map roles; bot username, Login Widget address or mini-app address; provider service address | Two administrators |
| Planned credential replacement | Two administrators, after a passed test with the new value |
| Resume after a suspension (BR-8); closure | Two administrators |
| Contract dates and references, contacts, quotas, prices, invoices, owner, custodians, notes, review confirmation | One administrator, with a reason |
| Protective actions (BR-7) | One administrator, at once, reviewed afterwards |
| Values marked "two administrators" in the table at the end of this section | Two administrators |

- **BR-7 Protective actions.** A `platform_admin` may, with a reason and step-up, at once: suspend a record; revoke a credential; replace a credential as a protective rotation (BR-14); set a maintenance window on a non-messaging record (messaging uses OPS-02 BR-14); switch maps with "Use fallback now"; stop a running test. The change carries the `protective` flag, the other administrators are told, and a Task asks a second administrator to confirm it or open a reversing change within `integration.protective_review_working_days` (working days per CFG-03). Lifting a protective action follows BR-8.
- **BR-8 Resume.** `suspended → active` needs the cause cleared (credentials `valid`, contract in force, gates passing and, for `centre_system`, the centre `centre.active`), a test passed within `integration.test_validity_hours` and a second administrator's approval. At the end of a maintenance window set in OPS-03, the record returns to `active` by itself if the next scheduled check passes; otherwise it stays `suspended` and a `maintenance_overran` warning opens.

**Gates**

- **BR-9 Activation gates.** Activation, and each purpose added later, needs every gate to pass; S3 shows each gate with its evidence.
  - G-1 Contract: provider legal name, INN for an Uzbek entity [03 §4], contract reference, start date, end date or "open-ended" and notice period; for a state service, its approval reference (OneID admits commercial operators after approval [03 §4]).
  - G-2 Consumer: each purpose's consuming feature is released and, where CFG-06 flags it, enabled or scheduled in at least one region; its fallback is documented in the purpose catalogue.
  - G-3 Data-flow sheet: categories sent and received per purpose, none beyond the catalogue's list for that purpose; health categories only where the purpose allows them; biometric categories never (BR-23).
  - G-4 Role: `processor` under the `OD-14` default for Telegram, SMS gateways, map providers and OneID or MyID; for any other provider, the role legal records, with its reference (OQ-4).
  - G-5 Listing: a processor is in the register of processing (PRV-04; before PRV-04 is live, legal's written confirmation reference) and is named, itself or by category, in the privacy notice in force (PRA-01); a processor handling data for centres (PRA-03 DA-2) is listed in the processors annex of a data agreement version that has reached its effective date (PRA-03 DA-5, BR-20).
  - G-6 Location: the country of processing; outside Uzbekistan, the cross-border basis that legal records, which the research names as adequacy, approved standard contractual clauses or an approved international standard (unverified; OQ-8); no category that legal marks as data that must stay in Uzbekistan (biometric, genetic and telecom-user data, ZRU-547 Art. 27-1 [03 §1]) is sent to it.
  - G-7 Credentials: every required slot `valid`, not past a provider expiry and, once the import period of BR-32 is over, not marked "Imported".
  - G-8 Test: a test with synthetic data passed within `integration.test_validity_hours` (BR-15).
  - G-9 Kind checks: those of BR-19 to BR-24.
  - G-10 Custody: an owner, the custodians of BR-4 and a first review date.
- **BR-10 Processor changes reach legal.** Creating a processor record, adding a purpose or data category, changing the country, basis or role, and closing a processor each open a Task for the `compliance_officer`: the privacy-notice review of PRA-01 BR-24, a new processors annex where centre data is involved (PRA-03 E-26) and, once PRV-04 is live, its register entry. S3 shows the state of each Task; OPS-03 never edits those documents.
- **BR-11 Gates keep running.** The gates of `active` records are re-evaluated daily at `integration.gate_check_time` and whenever a referenced item changes (a notice or agreement version, a register entry, a credential, a CFG-06 flag, a centre's state). A lapse opens a critical `gate_lapsed` alert and a Task to the owner and never suspends the record by itself, except that:
  - a contract end date passed without renewal suspends it at 00:00 the next day ([02 R-5]), reason `contract_ended`, after warnings `integration.expiry_warning_days` before and on the last day;
  - a provider-declared credential expiry suspends it at that moment, reason `credential_expired`;
  - a centre leaving `centre.active` suspends or closes its `centre_system` record (BR-24).
  The owner decides on any other lapse; when legal states that a lapse of G-5 or G-6 makes the processing unlawful, the record is suspended with reason `legal_instruction`.

**Credentials**

- **BR-12 Write-only.** A credential (key, token, password, certificate or client secret) is entered only by a `platform_admin` with step-up and is shown as dots while typed; it is never again displayed, exported, copied, printed, sent in a message, shown to support or written to the audit trail or analytics. Screens show its slot, last four characters, entry date and actor, provider expiry and rotate-by date. A note, contract field or test input that contains the value of a stored credential is refused: "This looks like a secret; use a credential slot".
- **BR-13 Rotation and expiry.** A slot's rotate-by date is its entry date plus `integration.credential_rotation_days`, or earlier when the provider requires it. Warnings go to the owner and the administrators `integration.expiry_warning_days` ahead and on the last day. A passed rotate-by date raises a warning and never suspends; a passed provider expiry suspends (BR-11). In a planned rotation the new value is entered as pending, tested and approved, then used for every call that starts afterwards; the old value becomes `revoked` and is destroyed, and a custodian records "Revoked at the provider" with the date.
- **BR-14 Compromise.** When a value may be exposed (a token posted in a chat, a shared password, a custodian's lost device), a protective action either revokes it and suspends the record (reason `credential_compromised`) or, when a new value is ready, replaces it at once. `super_admin` is told at once, and once PRA-05 is live a breach record is offered with the integration, its data categories and the exposure window. For a bot, an OPS-05 incident draft (V1) and a CNT-02 warning draft are also offered, because whoever holds the old token can write to people as Bedonor until Telegram revokes it [03 §6].

**Tests, health and outcomes**

- **BR-15 Synthetic data only.** Tests and scheduled checks never use a real person's data:
  - messaging kinds: the provider's account check where it exists, and a message prefixed "TEST" to the seed list [00 §2.11 Seed list] (for email, which the seed list does not hold, to the owner's confirmed address), sent through NTF-01 outside the contact budget on the platform line and costed by OPS-02;
  - maps: geocoding the addresses of centre sites whose pins staff confirmed (ONB-02), passing within `integration.geocode_tolerance_meters`, and one map view;
  - OneID and MyID: the provider's test environment and test identities while `testing`; once `active`, only a check that the provider's sign-in service answers;
  - registries, the health platform and centre systems: the provider's test exchange with test records.
  NTF-01 sends a TEST message only through the named record (proposed to NTF-01, OQ-2), whatever its status or place in the order, and never re-routes it when it fails; TEST messages are the only messages a `testing` messaging record carries. A free-text test input shaped like a PINFL or a document number, or a +998 number that is not on the seed list, is refused; tests use the seed list, reference addresses and the provider's test identities instead. Results keep time, actor, pass or fail, duration and the provider's message, with seed destinations masked.
- **BR-16 Messaging health is OPS-02's.** For `sms_gateway`, `telegram_bot`, `telegram_gateway`, `missed_call`, `email` and, from V2, `voice` and `operator_connection`, OPS-03 shows OPS-02's health (OPS-02 BR-3) and computes none. At `integration.standby_check_time`, each `active` messaging record that carried no qualifying attempt in the previous 24 hours gets one TEST message to the seed list (email: the owner's confirmed address), so that OPS-02 can judge a gateway that waits in reserve.
- **BR-17 Call outcomes.** Consumers report every call to a non-messaging record with the record, purpose, time, duration and one outcome class: `success`; `no_result` (the provider answered, for example no place found or a person cancelling at OneID); `rejected_input`; `temporary`; `provider`; `authentication` (the provider refused Bedonor's own credentials); `quota`; `out_of_purpose` (BR-2); `scope_violation` (the answer held data beyond the sheet, which the consumer discarded, BR-23). No identifier, address, coordinate or other personal value is reported.
- **BR-18 Health of other integrations.** Computed per record from call outcomes and from checks every `integration.check_interval_minutes`. Failures are `temporary`, `provider`, `authentication` and `quota`; `success` and `no_result` are answers; the other classes are ignored.
  - `down`: in the last `integration.outage_window_minutes`, at least `integration.outage_min_calls_count` calls with `integration.outage_failure_percent` or more failing; or `integration.outage_consecutive_failures_count` failures in a row, calls and checks together; or one `authentication` or `quota` failure; or a maintenance window. The cause is recorded as `failures`, `authentication`, `quota` or `maintenance`.
  - `degraded`: at least `integration.outage_min_calls_count` calls in the window with `integration.degraded_failure_percent` or more failing, or a median duration of `integration.slow_response_seconds` or more.
  - `unknown`: too few calls and no check in the window; treated like `healthy`.
  - `healthy`: otherwise. `down` ends after `integration.recovery_window_minutes` without a failure and with `integration.recovery_min_successes_count` answers; the `quota` cause ends when the quota period renews or the quota rises.
  - Consumers read health before each call and decide what people see. No consumer may make a donation, a screening decision, a check-in or a transactional message depend on a non-messaging integration without the manual route it documents (G-2): staff record that the Unified Donor Centre check was made (R-SCR-01 [01 §4.4]); maps fall back to lists and typed coordinates (APT-01 E14; ONB-02 edge case 2).

**Kind rules**

- **BR-19 SMS routing.** The routing order is one ordered list of `active` SMS gateways; CFG-05 lists every SMS gateway record from `planned` on, so that senders and texts can be registered before activation. For each SMS attempt, NTF-01, and ACC-01 for codes, use the first gateway in the order that (a) carries the attempt's purpose; (b) is not `down` in OPS-02, except for probes (OPS-02 BR-3, BR-4); (c) has the chosen sender `registered` for the traffic type (CFG-05 BR-20); and (d) for an attempt on a centre's budget line (CFG-05 BR-25), is listed in the processors annex of the agreement version that governs that centre (PRA-03 DA-5, BR-20). With no such gateway the attempt waits with reason `channel_down` (NTF-01 BR-29) and a critical `no_sms_route` alert opens. An order change applies to attempts started after its approval; an SMS that a gateway accepted is never sent again elsewhere (NTF-01 BR-24). G-9 for a gateway: the platform sender `registered` on it; where `gateway.requires_template_preapproval` is on, every active transactional and `health` SMS text approved on it (CFG-05 BR-16); a price per traffic type in OPS-02 (OPS-02 BR-8); and its error codes in OPS-02's bounce catalogue (OPS-02 BR-6). The record also holds the contracted throughput limit, which NTF-01 BR-7 respects, and whether the gateway gives receipts, balances and a reply route (OPS-02 BR-10; NTF-01 BR-31).
- **BR-20 Code and email channels.** CFG-05 may switch on `channel.code_telegram_gateway_enabled`, `channel.code_missed_call_enabled` or `channel.email_enabled` only while an `active` record of that kind carries the purpose (proposed to CFG-05); while none does, the channel is skipped as if switched off. ACC-01 OQ-4's "until a provider is contracted and listed" thus becomes a checked condition.
- **BR-21 Maps.** One `active` record holds the primary role and at most one the fallback role, for the purposes `map_display`, `geocoding` and `place_search` (`OD-11`). The primary's G-9 is the selection record that `OD-11` asks for: the candidates compared on regional coverage (for example Yandex's detail in Tashkent, Andijon and Namangan and 2GIS's in Tashkent [03 §7]), licensing, cost and label languages, with the decision, its date and the decider. When the primary is `down`, for any cause, and the fallback is `active` and not `down`, SHD-02 is served by the fallback from the next call; it returns to the primary after `integration.map_failback_minutes` of continuous `healthy`. "Use fallback now" holds the fallback until it is lifted. With neither available, consumers use their documented fallback. Changing the primary is a dated two-administrator change with a new selection record; coordinates and address text stored by Bedonor are provider-independent and are never re-geocoded because of a switch [03 §7]; the first direction link follows the primary (APT-01 BR-22).
- **BR-22 Telegram bots.** The donor bot (BOT-01) and the staff bot (ONB-06) each hold a username equal to a handle on the official-handle list (CFG-05) and a token; the donor bot also holds the web address registered with Telegram for the Login Widget (ACC-02) and the mini-app address (BOT-04); the posting rights of the bot that NTF-06 uses are checked daily in every channel NTF-06 lists. A token rotation keeps the same bot, so every `telegram_link.linked` chat stays linked [02 §10.2.2] and CFG-05 re-applies the bot profile. OPS-03 never changes the username of an `active` bot: replacing a bot means closing one record and activating another after the handle list changes, with the relinking journey owned by BOT-01 and ACC-02 (OQ-5). A daily check compares the username Telegram reports with the record, and a difference opens a critical `bot_identity_mismatch` alert. Authentication failures of a bot token are `provider` errors in OPS-02's catalogue (OPS-02 BR-6), never destination failures, so they never break links.
- **BR-23 State identity.** For OneID and MyID (ACC-04; the electronic consent route of `OD-09`; LCY-05 at V2): the sheet for `identity_verification` equals ACC-04's list (PINFL, passport data, full name, date of birth and address), and a scope that would add other data, such as the phone, is not requested; return addresses are Bedonor's own web addresses; Bedonor never sends or receives face images or biometric templates, which the person gives in the provider's own interface, and keeps only the result, token and attributes ([02 §8.4] invariant 4). A face-check provider must process in Uzbekistan (ZRU-547 Art. 27-1; G-6). Data in an answer beyond the sheet is discarded by the consumer and reported as `scope_violation`, which opens a warning. Live credentials are entered in the activation change, and the test credentials are destroyed then.
- **BR-24 Registries and centre systems.**
  - Seeded `planned` records (section 7) stand for the Unified Donor Centre, the Unified Digital Health Platform, the electronic blood-products accounting, the Ministry of Health licence registry (ONB-04 Q-10) and a qonber.uz stock feed (STK-01 open question 6). None passes G-2 before its consumer's PRD describes the exchange and that consumer ships it (for the Unified Donor Centre a revision of DNR-01 and DEF-01; DEF-09; RPT-04 with HOS-05; ONB-04; STK-01), and the qonber.uz feed also needs the RBTC's recorded decision that public counts are acceptable.
  - Unified Donor Centre: until `OD-05` is decided and CNF-47 is confirmed, no deferral or exclusion data leaves Bedonor through an integration and the record stays `testing` at most. Centres report exclusions themselves (N-07 [01 §8.3]; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Arts. 13, 41) and DNR-01 records that the manual check was made (R-SCR-01 [01 §4.4]). Where the Centre sits is (unverified) [03 U3].
  - A state body that is not a processor receives data as a third party: before activation legal records its role (`OD-14`, OQ-4) and PRA-02 holds the transfer-notice route for the people whose data it receives (ZRU-547 Art. 31).
  - A `centre_system` record serves one centre at its written request, recorded with its data agreement (PRA-03), for the purposes its stance under `OD-13` allows; Bedonor acts for the centre (PRA-03 DA-2). The centre going `centre.suspended` [02 §9.1] suspends the record and `centre.closed` closes it, both with reason group `centre_unavailable` ([02 §15.1] CS-7); the centre's reinstatement does not resume it (BR-8). The centre's `centre_admin` holders are told.

**Usage, cost and review**

- **BR-25 Usage and quotas.** OPS-03 counts calls per non-messaging record, purpose, outcome and day, without personal data; messaging usage is OPS-02's. Against a contracted quota per day or month, `integration.quota_warning_percent` opens a `quota_low` warning, and 100% makes the record `down` with cause `quota` until the period renews or the quota rises; maps then fail over (BR-21).
- **BR-26 Prices and reconciliation.** Prices per unit (map request, verification, exchange) are whole so'm with an effective date; a price set in another currency is entered in so'm and no exchange rates are kept (as OPS-02 BR-8). The monthly estimate is units times price. An invoice within `integration.reconciliation_variance_percent` of it closes the month; above that a `reconciliation` warning opens and closing needs a note; a closed month changes only by an adjustment entry. Usage without a price shows "Unpriced" and opens an `unpriced` warning.
- **BR-27 Reviews.** Every `integration.review_interval_days` the owner reviews each `active` record: contract, purposes, sheet, country, custodians, credential dates and the period's calls; a record without calls for a whole period is proposed for closure. "Confirm current" records reviewer and date; an overdue review opens a `review_overdue` warning and never suspends.
- **BR-28 Closure.** Closing ends every purpose at its effective time; consumers stop calling; credentials are revoked and destroyed, and custodians record "Access removed at the provider". For a processor the owner records, within `integration.deletion_confirmation_days`, the provider's confirmation that it deleted or returned the data under the contract (ZRU-547 Art. 31); when that is overdue, the `compliance_officer` is told. Closed and cancelled records are never deleted: they are the evidence of who processed what, and when.

**Alerts, readiness, migration, disclosure and audit**

- **BR-29 Alerts.** OPS-03 alerts use OPS-02's alert record, severities, acknowledgement, renotification, escalation and out-of-band notices (OPS-02 BR-12, BR-13) in the same list, with these kinds (proposed to OPS-02, OQ-2): critical `integration_down` (an `active` non-messaging record), `credential_compromised`, `gate_lapsed`, `bot_identity_mismatch` and `no_sms_route`; warning `integration_degraded`, `credential_expiring`, `contract_expiring`, `quota_low`, `failover_active`, `check_failed`, `scope_violation`, `maintenance_overran`, `review_overdue`, `reconciliation` and `unpriced`; information `failback_done`, `owner_needed` and `custodian_needed`. A notice about an integration never travels only through that integration.
- **BR-30 Telling people.** While OneID, MyID, a map role or a bot is `degraded` or `down`, USR-06 shows support agents a banner with the start time and a suggested reply. From an alert that affects people, "Draft incident" opens an OPS-05 incident prefilled from a seeded text, under OPS-05's own wording and approval; "Report vendor incident" opens a PRA-05 record (both V1).
- **BR-31 Readiness.** OPS-03 publishes a readiness result that CFG-06 shows next to CFG-05's before a region is enabled (proposed to CFG-06): both bots `active`; at least one SMS gateway carrying `one_time_codes` and `transactional_messages`, and at least `integration.min_active_sms_gateways_count` once more than `integration.single_gateway_max_regions_count` regions are enabled (OPS-02 OQ-6 default); a primary map provider `active`; none of them with an open critical alert or a lapsed gate. Each failure names the record and links to it; enabling despite a failure needs a second administrator (proposed to CFG-06).
- **BR-32 Go-live migration.** At go-live each connection held in deployment configuration becomes an `active` record, version 1, marked "Imported", with a Task to its owner; its credential slots keep the deployed values, marked "Imported" and never shown (BR-12). From then on the records are the only source and deployment configuration is no longer read. For `integration.import_review_days` the record's gate failures are warnings, not lapses; in that time an administrator completes the contract and sheet and replaces every imported credential by planned rotation (BR-13), so that no value set outside OPS-03 stays in use. Afterwards BR-11 applies, and an imported credential still in use is a lapse of G-7.
- **BR-33 Minimum disclosure.** OPS-03 holds no donor, requester or patient data ([00 §4.7 SG-8]): call outcomes and usage carry no personal values (BR-17); seed destinations are masked as ACC-01 BR-2 sets; provider contacts are shown to `platform_admin` only; `support_agent` sees status, health, consumers and alerts only; exports contain configuration and aggregates, never credentials.
- **BR-34 Audit.** Every creation, change, submission, approval, rejection, protective action and its review, credential entry, rotation, revocation and destruction (slot and last four characters, never the value), test, gate result, routing or role change, failover and failback, alert action, review, invoice and export is audited with actor, role, reason, time and before and after values ([02 R-2], PRV-03, [00 §4.7 SG-13]); OPS-01 (V1) searches the entries by integration.

**Configurable values.** These are OPS-03 configuration, not rule-profile parameters or lifecycle timers ([00 §5.5 RF-2]); the names are proposed for [00 §7] (OQ-1) and the defaults are product proposals, reviewed after three months of data. They are seeded at go-live and edited in S8 under BR-6.

| Value | Default | Who can change |
|---|---|---|
| `integration.check_interval_minutes` | 3 | `platform_admin`, two administrators |
| `integration.outage_window_minutes`; `.outage_min_calls_count`; `.outage_failure_percent`; `.outage_consecutive_failures_count` | 10; 20; 50; 3 | Same |
| `integration.degraded_failure_percent`; `.slow_response_seconds` | 15; 5 | Same |
| `integration.recovery_window_minutes`; `.recovery_min_successes_count` | 15; 3 | Same |
| `integration.map_failback_minutes` | 30 | Same |
| `integration.geocode_tolerance_meters` | 200 | Same |
| `integration.test_validity_hours` | 24 | Same |
| `integration.credential_rotation_days` | 365 | Same |
| `integration.min_custodians_count` | 2 | Same |
| `integration.min_active_sms_gateways_count`; `.single_gateway_max_regions_count` | 2; 3 | Same |
| `integration.expiry_warning_days` | 30 | `platform_admin`, one administrator |
| `integration.quota_warning_percent` | 80 | Same |
| `integration.review_interval_days` | 90 | Same |
| `integration.protective_review_working_days` | 2 | Same |
| `integration.import_review_days` | 30 | Same |
| `integration.deletion_confirmation_days` | 30 | Same |
| `integration.draft_expiry_days` | 30 | Same |
| `integration.gate_check_time`; `.standby_check_time` | 06:00; 10:00 | Same |
| `integration.reconciliation_variance_percent` | 2 | Same |
| `integration.test_log_retention_days` | 90 | Same, after a `compliance_officer` review |

OPS-03 also reads OPS-02's `delivery.alert_renotify_minutes`, `delivery.alert_escalation_minutes`, `delivery.alert_reopen_minutes` and `delivery.daily_summary_time`, and CFG-05's `gateway.requires_template_preapproval`, `channel.code_telegram_gateway_enabled`, `channel.code_missed_call_enabled` and `channel.email_enabled`.

## 7. Data

**Integration record**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key | Text | Yes | Lowercase letters, digits, dots and underscores; 3 to 40; unique; never changed or reused | Not personal |
| Kind | Enum | Yes | `sms_gateway`, `telegram_bot`, `telegram_gateway`, `missed_call`, `email`, `map_provider`, `state_identity`, `health_platform`, `registry`, `centre_system`; V2: `voice`, `operator_connection` | |
| Name; provider legal name; INN | Text 3-80; text 3-200; 9 digits | Yes; from `testing`; for Uzbek entities | INN format [03 §4] | A seeded `planned` record may wait for its provider |
| Scope | National, or one CTR-01 centre | Yes | A centre only for `centre_system` | |
| Status, reason, since | Section 5.4; CFG-07 code; date and time | Yes | | |
| Slot | `donor_bot`, `staff_bot`, `primary`, `fallback`, `oneid`, `myid` or an SMS position | Per kind | BR-3, BR-19 | |
| Purposes and data-flow sheet | Catalogue keys; per purpose, the categories sent and received | Yes | Within the catalogue (G-3) | |
| Role | `processor` or `third_party`, with legal's reference | Yes | `OD-14` (G-4) | |
| Country; cross-border basis | ISO 3166-1 code; `adequacy`, `standard_clauses` or `international_standard` with a reference of up to 200 characters | Yes; outside Uzbekistan | G-6 | |
| Contract | Reference up to 64 characters; start; end or open-ended; notice days; document (PDF, up to 10 MB) | From `testing` | End after start | The document may name a signatory |
| Provider contacts | Name, function, phone (E.164), email | No | | Business contact data; `platform_admin` only |
| Connection settings | Service address; account identifier; bot username; Login Widget and mini-app addresses; return addresses; throughput limit per second; receipts, balance and reply-route flags | Per kind | Addresses that point to Bedonor must be Bedonor's own web addresses | Not personal |
| Credential slot | Name; type (key, token, password, certificate, client secret); last four characters; entered at and by; provider expiry; rotate-by; status | Per kind | BR-12, BR-13 | The value is never shown |
| Owner; custodians | `platform_admin` holders | Yes | At least `integration.min_custodians_count` custodians | Staff data |
| Custodian checklist | Item, done by, date | — | "Revoked at the provider", "Access removed at the provider" | Staff data |
| Test result | Time, actor, test, pass or fail, duration, provider message, masked destination | Yes | BR-15 | Seed-list staff data, masked |
| Gate result | Gate, pass or fail, evidence reference, checked at | `system` | BR-9, BR-11 | |
| Health | Value, cause, since, figures | `system` | BR-18 | Not personal |
| Call counts | Record, purpose, day, outcome class, count, median duration | `system` | BR-17 | No personal data |
| Quota; price; invoice | Units per day or month; whole so'm per unit from a date; month, units, amount and reference | No | Whole numbers, 0 or more; no overlapping price periods | |
| Review | Date, reviewer, result, note | For `active` records | BR-27 | |
| Map selection record | Candidates, criteria with notes, decision, date, decider | For the primary map | `OD-11` | |

**Purpose catalogue** (seeded; a new purpose is added by a two-administrator change that cites the consumer's PRD)

| Purpose | Kinds | Consumer, and its fallback | Sends | Receives | From |
|---|---|---|---|---|---|
| `one_time_codes` | `telegram_gateway`, `sms_gateway`, `missed_call` | ACC-01 (next channel, ACC-01 EC-9) | Phone number, code | Delivery status | MVP |
| `transactional_messages`, `budgeted_messages` | `telegram_bot` (donor), `sms_gateway`, `email` | NTF-01 (cascade, NTF-01 BR-19) | Destination; text of class `public` or `personal`; for `health` messages the neutral notice only (NTF-01 BR-21) | Delivery status; replies where offered | MVP |
| `staff_messages` | `telegram_bot` (staff), `sms_gateway`, `email` | NTF-01 with ONB-06 (staff portal inbox) | As above | As above | MVP |
| `bot_conversations` | `telegram_bot` | BOT-01, BOT-02, BOT-04, ACC-02, ONB-06 (web portal, SMS) | Bot texts and buttons | Telegram identifiers, shared contact, typed input | MVP |
| `channel_posts` | `telegram_bot` | NTF-06 (public pages) | Anonymised `public` posts | Post status | V1 |
| `map_display`, `geocoding`, `place_search` | `map_provider` | SHD-02 with APT-01, ONB-02, ONB-03, PUB-03 (lists, typed coordinates, direction links) | Map area; typed place text | Map images; coordinates; places | MVP; fallback V1 |
| `identity_verification` | `state_identity` | ACC-04 (the account keeps its level; desk check) | A sign-in or check request; for MyID, the PINFL or document data to match | PINFL, passport data, full name, date of birth, address; result | V1 |
| `consent_signature` | `state_identity` (OneID) | PRV-01 with ACC-04 (`OD-09`); LCY-05 at V2 (in-person route, LCY-05 E-7) | Consent text version | Signature result | V1 |
| `centre_stock_and_issue` | `centre_system` | STK-01, STK-05, LCY-04 (file import, manual entry) | — | Stock counts, issue events | V1 |
| `exclusion_check`; `exclusion_report` | `registry` | DNR-01 (manual check, R-SCR-01); DEF-01 with RPT-05 (centre reports, N-07) | PINFL or document data; exclusion facts | Exclusion status (health); acknowledgement | Check: when its consumer ships; report: after `OD-05` and CNF-47 |
| `health_record_check` | `health_platform` | DEF-09 (the physician's own decision) | PINFL, with health-data consent | Contraindication indicators (health) | V2 |
| `blood_products_accounting` | `registry` | RPT-04 and HOS-05 (exports; Bedonor ordering) | Issue events, INN and SHIF codes, stock counts | Orders and their statuses | V2 |
| `licence_check` | `registry` | ONB-04 (the administrator's declaration) | Licence numbers | Validity | Later |
| `public_stock_feed` | `registry` | STK-01 (a link to STK-02 levels) | Aggregate stock counts | — | After an RBTC decision |
| `voice_calls`; `two_way_sms`, `ussd` | `voice`; `operator_connection` | NTF-07; BOT-06 | As their PRDs list | As their PRDs list | V2 |

**Data categories** used in sheets: phone number, email address, Telegram identifiers, one-time code, message text (classes `public` and `personal` only), neutral notice, typed place text, coordinates, map area, PINFL, document data, full name, date of birth, address, verification or signature result, stock counts, issue events, exclusion status (health), contraindication indicators (health), licence data, organisation codes (INN, SHIF). A "biometric" category exists only so that G-3 can refuse it.

**Seeded `planned` records:** the Unified Donor Centre, the Unified Digital Health Platform (dhp.uz [03 §12]), the electronic blood-products accounting (PP-19), the Ministry of Health licence registry and the qonber.uz stock feed (all `registry` or `health_platform`); the missed-call and email providers until contracted (ACC-01 OQ-4; CFG-05).

**Reference data:** CTR-01 centres and their states [02 §9.1]; CFG-05 senders, text approvals, switches and the official-handle list; OPS-02 health, bounce catalogue and prices; PRA-01 notice versions; PRA-03 agreement versions and annexes; PRV-04 entries (V1); CFG-06 flags and regions; CFG-07 codes; the CFG-03 holiday calendar for working days; the seed list (NTF-05); ONB-02 confirmed site pins; NTF-06 channels (V1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | The order changes while SMS are being accepted | Attempts started before keep their gateway; nothing is sent twice (BR-19) |
| E-2 | A new gateway lacks approval for one transactional text | G-9 fails naming the key; activation refused (BR-19) |
| E-3 | A centre has not accepted the agreement version that lists a new gateway | The gateway is skipped for that centre's budget line and used for other lines (BR-19 (d)) |
| E-4 | No gateway qualifies for codes | SMS codes wait with `channel_down`; critical `no_sms_route`; codes still go by Telegram Gateway (ACC-01 BR-6) |
| E-5 | Two administrators edit or approve at once | One open change per record; the first committed action wins ([02 R-4]) |
| E-6 | Only one active administrator | "No second approver available"; `super_admin` told; protective actions still work (BR-6) |
| E-7 | A maker tries to approve their own change | Not offered; refused if forced (BR-6) |
| E-8 | A bot token is posted in a public chat | Protective rotation; `super_admin` told; PRA-05, OPS-05 and CNT-02 drafts offered (BR-14) |
| E-9 | Telegram blocks or deletes the donor bot | OPS-02 marks the bot `down` on authentication errors and NTF-01 falls back to SMS; no link is broken (BR-22); critical alert; replacement per OQ-5 |
| E-10 | The bot's username is changed in Telegram's settings | Critical `bot_identity_mismatch`; custodians check who changed it (BR-22) |
| E-11 | The primary map's quota runs out at 15:00 | `down` with cause `quota`; the fallback serves; return after renewal and `integration.map_failback_minutes` of `healthy` (BR-21, BR-25) |
| E-12 | The primary map flaps | No return before a continuous healthy period; no switching back and forth (BR-21) |
| E-13 | Both map providers are down | Lists, typed coordinates and direction links still work (APT-01 E14; ONB-02 edge case 2) |
| E-14 | The primary map provider is replaced for good | Pins and addresses unchanged; nothing re-geocoded; the first direction link follows the new primary (BR-21) |
| E-15 | A geocoding check lands far from a confirmed pin | The check fails with a `check_failed` warning; repeated failures make the record `down` (BR-15, BR-18) |
| E-16 | OneID returns the phone although it was not requested | ACC-04 discards it; `scope_violation` warning (BR-23) |
| E-17 | A face-check provider processes abroad | G-6 fails; it cannot be activated (BR-23) |
| E-18 | OneID is down | ACC-04 tells people verification is temporarily unavailable; no identity level changes ([02 §8.4]); support banner (BR-30) |
| E-19 | A contract ends on a Saturday without renewal | Warnings ahead; suspension at 00:00 on Sunday, Asia/Tashkent; failover (BR-11) |
| E-20 | Renewal is recorded after the suspension | Resuming needs a test and a second administrator (BR-8) |
| E-21 | A provider-declared credential expiry passes at 14:00 | Suspended at 14:00 (BR-11) |
| E-22 | A rotate-by date passes | Warning only (BR-13) |
| E-23 | Legal rules that numbers sent to Telegram Gateway must stay in Uzbekistan (ACC-01 OQ-5) | G-6 lapses with a critical alert; suspension with `legal_instruction`; ACC-01 sends codes by SMS first (BR-11, BR-20) |
| E-24 | A centre with a connection is suspended, then reinstated | Record suspended with `centre_unavailable`; it stays suspended after reinstatement until resumed (BR-24, BR-8) |
| E-25 | A Unified Donor Centre connection is requested before `OD-05` is decided | `testing` at most, with test records (BR-24) |
| E-26 | CFG-06 turns a consumer off in every region | The record stays `active` and carries no traffic; `gate_lapsed` alert, no suspension ([02 R-7]; BR-11) |
| E-27 | A test input holds a real PINFL, or a number not on the seed list | Refused (BR-15) |
| E-28 | The seed list is empty | Messaging tests and standby checks cannot run: "Add a test destination to the seed list (NTF-05)"; G-8 fails |
| E-29 | A credential is pasted into a note | Refused (BR-12) |
| E-30 | The owner or a custodian leaves the team | "Owner needed" or "Custodian needed"; rotation Tasks (BR-4) |
| E-31 | A provider stamps times in UTC | Converted to Asia/Tashkent; days cut at 00:00 local time ([02 R-5]; R-DATE-01 [01 §1.4]) |
| E-32 | A provider reports a breach of its own systems | "Report vendor incident" opens PRA-05 (V1); protective suspension if the owner judges it necessary (BR-30) |
| E-33 | The Admin Portal is unavailable | Checks and failover continue; notices go by Telegram and SMS (OPS-02 BR-13); changes wait |
| E-34 | An imported record fails a gate during the review period | Warning, not a lapse (BR-32) |
| E-35 | A second record for the same provider, kind and scope | Refused (BR-3) |
| E-36 | A maintenance window overruns | The record stays `suspended`; `maintenance_overran` warning (BR-8) |
| E-37 | A call for a purpose that is not live on the record | Refused before leaving Bedonor; counted as `out_of_purpose` (BR-2) |
| E-38 | A centre system without the centre's agreement version | G-5 fails (BR-9) |

## 9. Notifications and integrations

OPS-03 messages staff only, through NTF-01, in each addressee's `staff_language` (LOC-01 BR-3). Every message is transactional, outside the contact budget and on the platform line ([00 §5.1] MS-2; CFG-05 BR-25), and goes only to verified destinations (MS-5).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Critical integration alert; reminder | BR-29 | Active `platform_admin` holders | `personal` | T | Admin Portal; staff bot; SMS (OPS-02 BR-13) | Kind, integration, cause, start; never only through the failing integration |
| Escalation | BR-29 | `super_admin` | `personal` | T | Same | Unacknowledged critical alert |
| Warning alert | BR-29 | Active `platform_admin` holders | `personal` | T | Admin Portal; staff bot, or SMS when Telegram is failing | Once per alert |
| Approval needed | BR-6 | Other `platform_admin` holders | `personal` | T | Admin Portal Task; staff bot | Summary of the change, never a credential |
| Protective action taken; review due | BR-7, BR-14 | Other `platform_admin` holders; `super_admin` for a credential compromise | `personal` | T | Admin Portal; staff bot | Reason and actor |
| Expiry, review and custody reminders | BR-4, BR-11, BR-13, BR-27 | Owner; `platform_admin` holders | `personal` | T | Admin Portal Task; staff bot | Dates |
| Processor change for legal review; deletion confirmation overdue | BR-10, BR-28 | `compliance_officer` | `personal` | T | Admin Portal Task | Integration, change, links to PRA-01, PRA-03 and PRV-04 |
| Centre connection suspended, resumed or closed | BR-24 | That centre's `centre_admin` holders | `personal` | T | Blood Center Portal inbox; staff bot | Reason text from CFG-07 |
| TEST message | BR-15, BR-16 | Seed list | `public` | T | The channel tested | Prefixed "TEST" |
| Support banner | BR-30 | `support_agent` | — | — | USR-06 banner | Not a message |

**Integrations**

- **Reads:** OPS-02 (health, bounce catalogue, prices, alert list); CFG-05 (senders, approvals, switches, official handles); CFG-06 (flags, regions); PRA-01, PRA-03, PRV-04 (listing); CTR-01 and the centre states; role assignments (ACC-08); the seed list (NTF-05); ONB-02 pins; NTF-06 channels; consumers' call outcomes.
- **Read by:** NTF-01 and ACC-01 (routing, throughput, records behind the CFG-05 switches); SHD-02 (map roles and health); ACC-02, BOT-01, BOT-04 and ONB-06 (bot settings); ACC-04 (identity records); STK-01, STK-05 and LCY-04 (centre systems); CFG-05 (switch conditions, gateway list); CFG-06 (readiness); USR-06 (banner); OPS-05 and PRA-05 (drafts); OPS-01 (audit); ONB-05 (centre status, proposed); from V2 DEF-09, HOS-05, RPT-04, BOT-06, NTF-07 and LCY-05.

## 10. Permissions and privacy

- Access follows section 3 and [00 §4.6 M60]. Every platform role needs a second factor and an accepted undertaking ([00 §4.7 SG-4, SG-5]); scope is checked at each action (SG-6); nobody approves their own change (SG-3, [00 §6.2 PR-9]); the capability policy and kill switches override grants (SG-7).
- OPS-03 holds no health data and no donor data. Purposes that carry health categories (`exclusion_check`, `exclusion_report`, `health_record_check`) are allowed only on the basis that the consumer's PRD and PRV-04 name for health data, either health-data consent (PRV-01; `OD-09`) or a legal duty such as the exclusion report of Regulation 2556 Art. 41, and under medical secrecy (Health Law 265-I Art. 45); messaging purposes never carry health content (NTF-01 BR-21; [00 §5.1]).
- Data localisation is checked per record (G-6, BR-23); which categories legal marks as data that must stay in Uzbekistan is open (OQ-8).

| Data | Personal? | Legal basis under ZRU-547; operator; processors | Retention |
|---|---|---|---|
| Records, sheets, gates, health, usage, prices, reviews, selection records | No | Not personal data; platform operator | While the platform runs; closed records kept as evidence (BR-28) |
| Credentials | No; secret | Not personal data | Until replaced or revoked, then destroyed (BR-13) |
| Provider contacts; a signatory named in a contract | Business contact data | The contract with the provider (ZRU-547 Art. 18 as the research reads it, (unverified); legal names it in PRV-04); platform operator | While the contract runs, then per PRV-04 (V1) |
| Test results with masked seed destinations | Staff personal data | Staff contract and undertaking (ACC-08, PRA-03) and the seed list's terms (NTF-05); platform operator; gateways and Telegram as processors (`OD-14` default) | `integration.test_log_retention_days`, then counts only |
| Owner, custodian and actor fields; audit entries | Staff personal data | Staff contract and undertaking; PRV-03 | PRV-03 periods |
| Data flowing through integrations | Per consumer | Named with its operator by the consuming feature's PRD and the PRV-04 register ([00 §5.4] LC-8); OPS-03 only checks that the flow is listed (G-5) and lawfully located (G-6) | Per consumer |

- **Deletion:** account deletions do not touch OPS-03, which holds no account data; processors' deletion at closure follows BR-28.
- **Audit:** BR-34.

## 11. Localization and regional notes

- **Languages.** Screens and notices are in uz-Latn, ru and en, the staff languages (`staff_language`, LOC-01 BR-3); provider messages are shown as received, with the outcome class translated.
- **Identifiers.** INN of 9 digits and SHIF of 3 letters and 6 digits [03 §4]; phone numbers in E.164, masked ([00 §5.6] WR-6).
- **Time.** Asia/Tashkent, DD.MM.YYYY, the 24-hour clock, weeks from Monday; working days from the CFG-03 calendar ([00 §5.6] WR-7); provider times are converted.
- **Money.** Whole so'm with spaces between thousands: "so'm" in Uzbek, "сум" in Russian [03 §9].
- **Maps.** The selection record notes label languages (uz-Latn, uz-Cyrl, ru; Karakalpak from LOC-04) and coverage by region, named as [03 §3] names them; map labels follow the provider (APT-01).
- **State services.** OneID's and MyID's screens are the provider's; the record notes their languages so that ACC-04 can say which are offered. Telegram Gateway codes use Telegram's own wording (ACC-01; (unverified)).
- **Regions.** Readiness lists regions with their ISO codes and Uzbek Latin names [03 §3].

## 12. Analytics and success metrics

**Events** (no personal data, no credential data): `integration_created`, `integration_status_changed` (from, to, reason), `integration_health_changed` (value, cause), `integration_test_run` (kind, result), `integration_gate_changed`, `credential_rotated` (planned or protective), `credential_revoked`, `sms_routing_changed`, `map_failover`, `map_failback`, `quota_warning`, `scope_violation`, `review_completed`; alert events through OPS-02.

**KPIs:**

- G1 to G6;
- median time from submission to activation, provider waits excluded;
- share of `active` records with every gate passing, and the median age of a lapse;
- protective actions reviewed on time;
- minutes per month with no map provider serving, and failover duration;
- standby-check pass rate per messaging record;
- credential age distribution, and reviews completed on time (target 95%);
- cost per state verification and per 1,000 map requests.

## 13. Acceptance criteria

```
AC-1 (BR-1, BR-32) Given OPS-03 live and the import period over, then NTF-01, ACC-01, ACC-02, BOT-01, ONB-06 and SHD-02 resolve every connection they use to an active OPS-03 record, and a change made in deployment configuration has no effect.
AC-2 (BR-2, BR-5, E-37) Given a record active only for geocoding, when SHD-02 calls it for place_search, then the call is refused before leaving Bedonor and counted out_of_purpose; given a testing record, when a consumer makes a live call, then it is refused the same way.
AC-3 (BR-3, E-35) Given an active primary map provider, when a second record is submitted as primary, then it is refused; a second record for the same provider, kind and scope is refused.
AC-4 (BR-4, E-30) Given a custodian whose platform_admin assignment becomes revoked, then the record shows "Custodian needed", the other administrators get a Task, each credential of the record gets a rotation Task and "Access removed at the provider" is open.
AC-5 (BR-6, E-5, E-7) Given a routing change made by A, then it takes effect only when B approves with step-up and A sees no "Approve"; a second change to the record while the first is open is refused naming its maker and date; of two simultaneous approvals the first is kept.
AC-6 (BR-6, E-6) Given A is the only active platform_admin, when A submits an activation, then "No second approver available" shows, super_admin is told and the record stays testing, while A can still suspend a record.
AC-7 (BR-7) Given an active OneID record, when an administrator suspends it with a reason and step-up, then it is suspended at once, the other administrators are told and a review Task is due within integration.protective_review_working_days working days.
AC-8 (BR-8, E-20, E-36) Given a record suspended for contract_ended, when the renewal is recorded, then it stays suspended until a test passes and a second administrator approves; given a maintenance window ending with a failed check, then it stays suspended and maintenance_overran opens; given one ending with a passed check, then it returns to active by itself.
AC-9 (BR-9, BR-19, E-2) Given a new gateway with gateway.requires_template_preapproval on, the platform sender registered and one active transactional SMS text not approved on it, then G-9 fails naming that key and activation cannot be submitted.
AC-10 (BR-9, E-38) Given a processor that would carry centre data and a data agreement version listing it that takes effect in 10 days, then G-5 fails until that date.
AC-11 (BR-9, BR-23, E-17) Given a face-check record whose country is not Uzbekistan, then G-6 fails and activation is refused; given a sheet with a biometric category, then G-3 fails.
AC-12 (BR-10) Given a new map provider record, when it is created and when a purpose is added, then the compliance_officer receives Tasks for the PRA-01 review and, once PRV-04 is live, its register entry, and S3 shows their states.
AC-13 (BR-11, E-19) Given a gateway contract ending on Saturday 14.11.2026 without renewal, then warnings go out integration.expiry_warning_days before and on that day, and at 00:00 on 15.11.2026 Asia/Tashkent the record is suspended with contract_ended and leaves the routing order.
AC-14 (BR-11, BR-20, E-23) Given legal marks numbers sent for one-time codes as data that must stay in Uzbekistan while Telegram Gateway's country is elsewhere, then G-6 lapses and a critical gate_lapsed alert opens without suspension; when an administrator suspends the record with legal_instruction, then ACC-01 skips Telegram Gateway and sends codes by SMS first.
AC-15 (BR-11, E-26) Given CFG-06 turns NTF-06 off in every region, then G-2 lapses for channel_posts with a gate_lapsed alert and the record stays active.
AC-16 (BR-12, E-29) Given a stored token ending "x9Q2", then no screen, export, message, audit entry or analytics event contains the token, screens show its last four characters and dates, and a note containing the token is refused.
AC-17 (BR-13, E-21, E-22) Given a slot entered 365 days ago without a provider expiry, then a rotate-by warning opens and the record stays active; given a provider expiry at 14:00, then the record is suspended at 14:00 with credential_expired; given an approved planned rotation, then calls starting afterwards use the new value and the old one is revoked and destroyed.
AC-18 (BR-14, E-8) Given a leaked donor-bot token and a new token ready, when an administrator runs a protective rotation, then the new token is used at once, super_admin is told and PRA-05, OPS-05 and CNT-02 drafts are offered.
AC-19 (BR-15, E-27, E-28) Given a OneID record in testing, then tests use only the provider's test identities; a test input 30211975910033 is refused; with an empty seed list an SMS test cannot run and G-8 fails.
AC-20 (BR-16) Given an active second SMS gateway with no attempt in 24 hours, then at integration.standby_check_time one TEST SMS goes to the seed list through it and OPS-02's health for it updates; OPS-03 computes no health of its own for it.
AC-21 (BR-17, BR-33) Given 1,000 geocoding calls in a day, then OPS-03 holds counts by outcome class and a median duration with no address, coordinate or account reference; given a support_agent, then S2 shows status, health, consumers and alerts only.
AC-22 (BR-18) Given 25 OneID calls in 10 minutes with 13 provider failures, then health is down; given 30 calls with 12 failures, never 3 in a row, then it is degraded; given 3 failed checks in a row at night, then it is down; given one authentication failure, then it is down at once; given no calls and no checks in the window, then it is unknown; down ends after 15 minutes without a failure and with 3 answers.
AC-23 (BR-18) Given a no_result answer and a person cancelling at OneID, then neither counts as a failure; given the Unified Donor Centre record down, then check-in continues and DNR-01 records the manual check.
AC-24 (BR-19, E-1) Given gateways A then B, when the order changes to B then A while A has accepted an SMS, then that SMS is not sent again and attempts started after the approval try B first.
AC-25 (BR-19, E-3) Given gateway C listed only in an agreement version that centre K has not accepted, then SMS on K's budget line skip C and SMS on the platform line may use it.
AC-26 (BR-19, E-4) Given no gateway carrying one_time_codes is usable, then SMS codes wait with channel_down, a critical no_sms_route alert opens and ACC-01 still sends codes by Telegram Gateway.
AC-27 (BR-20) Given no active missed_call record, then CFG-05 refuses to switch channel.code_missed_call_enabled on; given the email record suspended, then email is skipped as if switched off.
AC-28 (BR-21, BR-25, E-11, E-12) Given primary P and fallback F active, when P reaches its daily quota, then the next map call goes to F and failover_active opens; when P has been healthy for integration.map_failback_minutes without a break, then calls return to P and failback_done is recorded; a failure of P inside that time restarts the wait.
AC-29 (BR-21, E-13, E-14) Given P and F both down, then consumers show their fallbacks and direction links work; given an approved dated change making F the primary, then no stored coordinate changes and the first direction link becomes F's.
AC-30 (BR-21) Given a map record without a selection record, then it cannot take the primary role.
AC-31 (BR-22, E-9) Given a donor-bot token rotation, then every linked chat stays telegram_link.linked and CFG-05 re-applies the bot profile; given Telegram answering with authentication errors, then OPS-02 marks the bot down, NTF-01 falls back to SMS and no link becomes broken.
AC-32 (BR-22, E-10) Given a bot whose username is not an official handle, then G-9 fails; given an active bot whose username as Telegram reports it differs from the record, then a critical bot_identity_mismatch alert opens.
AC-33 (BR-22) Given NTF-06 lists channel K and the bot lost its posting rights there, then the daily check fails for K and a check_failed warning names it.
AC-34 (BR-23, E-16) Given a OneID scope that would also return the phone, then G-3 fails; given an answer with an unrequested field, then ACC-04 discards it, reports scope_violation and a warning opens.
AC-35 (BR-24, E-25) Given OD-05 not decided, when a Unified Donor Centre record is submitted for activation with exclusion_report, then it is refused and the record can be testing at most, with test records.
AC-36 (BR-24, E-24) Given centre K's system record active, when K becomes centre.suspended, then the record is suspended with centre_unavailable and K's centre_admin holders are told; when K is reinstated, then the record stays suspended until resumed under BR-8.
AC-37 (BR-24) Given a registry record with role third_party and no PRA-02 transfer-notice route, then activation is refused.
AC-38 (BR-25) Given a MyID quota of 10,000 checks a month, then at 8,000 a quota_low warning opens and at 10,000 the record is down with cause quota until the month renews.
AC-39 (BR-26) Given 120,000 map requests at a set price and an invoice within 2% of the estimate, then the month closes; above it a reconciliation warning opens and closing needs a note; usage without a price shows "Unpriced".
AC-40 (BR-27) Given a review past its due date, then review_overdue opens and the record stays active; given a record without calls for a whole period, then the review proposes closure.
AC-41 (BR-28) Given a closed processor, then its credentials are destroyed and consumers stop calling; without a deletion confirmation within integration.deletion_confirmation_days the compliance_officer is told; the record stays viewable.
AC-42 (BR-29, E-33) Given the primary map down, then integration_down reaches every active platform_admin through the Admin Portal, the staff bot and SMS and is repeated under OPS-02's rules; given a donor-bot alert, then it also goes by SMS; given the Admin Portal unavailable, then notices still go by Telegram and SMS.
AC-43 (BR-30, E-18, E-32) Given OneID down, then USR-06 shows support agents a banner with the start time; "Draft incident" opens a prefilled OPS-05 incident; "Report vendor incident" opens a PRA-05 record.
AC-44 (BR-31) Given one active SMS gateway, three regions enabled and every other check passing, then readiness passes; when a fourth region is about to be enabled, then readiness fails naming the SMS routing.
AC-45 (BR-32, E-34) Given an imported gateway without a data-flow sheet, then for integration.import_review_days a warning shows and it keeps routing; when the period ends with the sheet still missing, then a gate_lapsed alert opens.
AC-46 (BR-34) Given a protective rotation, then its audit entry holds actor, role, reason, time, the slot and the last four characters of the old and new values, never the values.
AC-47 (E-15) Given a geocoding check landing more than integration.geocode_tolerance_meters from the confirmed pin, then the check fails and a check_failed warning opens.
AC-48 (E-31) Given a provider time of 19:30 UTC, then OPS-03 shows 00:30 on the next day, Asia/Tashkent.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | `02-lifecycles` has no machine for integrations or configuration. Should OPS-03 reuse CFG-03's proposed `config_change` with CFG-05's `protective` flag, keep the integration, health, credential and map-serving values as feature-local attributes (as OPS-02 OQ-3 does), add the CFG-07 family `integration_status` and list the `integration.*` names in [00 §7]? | Yes to all | Lead product manager, with the CFG-03, CFG-07 and OPS-02 authors |
| OQ-2 | Should OPS-02's alert list and notice rules carry OPS-03's kinds (BR-29), so that operations works one list, and should NTF-01 send TEST messages through a named record whatever its place in the order (BR-15, BR-16)? | Yes to both | Lead product manager, with the OPS-02 and NTF-01 authors |
| OQ-3 | Should the `compliance_officer` read the "Data and legal" tab, which [00 §4.6 M60] does not allow? | This PRD assumes no access and sends Tasks; recommended: add read access to that tab through ACC-07 | Product, through ACC-07 |
| OQ-4 | Under `OD-14`, are the Unified Donor Centre, the Unified Digital Health Platform and the blood-products accounting processors or independent operators, and do exchanges with them need transfer notices (ZRU-547 Art. 31)? | Independent operators receiving data as third parties; no activation until legal records the role; notices through PRA-02 | Legal, with the Ministry of Health |
| OQ-5 | If Telegram bans or deletes the donor bot, who tells linked people, how do they relink, and when do their links count as broken? | Never replaced by choice; on loss, a new record and handle, a CNT-02 warning and an SMS invitation to press Start on the new bot; journey owned by BOT-01 and ACC-02 | Lead product manager, with the BOT-01 and ACC-02 authors |
| OQ-6 | Is two active SMS gateways once more than three regions are live the right threshold? | Yes, matching OPS-02 OQ-6 | Product, with finance |
| OQ-7 | Should the map provider be chosen per region, given Yandex's detail in Tashkent, Andijon and Namangan [03 §7]? | No: one national primary and one fallback (`OD-11`); revisit after six months of failover and quality data | Product |
| OQ-8 | Which cross-border bases apply to Telegram, the map providers and any foreign gateway, and are numbers sent to Telegram Gateway telecom-user data under ZRU-547 Art. 27-1 (ACC-01 OQ-5)? | Record per record the basis legal names; Telegram Gateway stays first under the `OD-14` default until legal decides otherwise | Legal |
| OQ-9 | Should a centre's `centre_admin` see its connection's status and last exchange in ONB-05? | Yes, status and time only, under [00 §4.6 M38] | Product, with the RBTC |
| OQ-10 | Should a contract end suspend a messaging integration automatically, given the risk when renewal paperwork is late? | Yes, after warnings; one administrator may extend the end date with the provider's written confirmation | Product, with legal and finance |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-11` | Map roles and the selection record (BR-21) | "Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1" | Product | The selection record; roles changed by a dated two-administrator change |
| `OD-14` | Role and listing of each record (G-4, G-5) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | The role field per record; OQ-4 |
| `OD-13` | Purposes of a centre system (BR-24) | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | Purposes per `centre_system` record |
| `OD-05` | Exclusion data to the Unified Donor Centre (BR-24) | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | The record stays `testing` until decided |
| `OD-09` | The OneID consent-signature purpose (BR-23) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | Purpose `consent_signature` added or removed by a two-administrator change |
| CNF-47 | Format and timing of exclusion reports (BR-24) | Sent by the centre at close-out (RPT-05) | Ministry of Health | As for `OD-05` |
| [03 U3] | Where the Unified Donor Centre sits (BR-24) | Unknown; seeded `planned` record | RBTC | Record details completed when known |
| [03 U6] | Sender and text approval at gateways (BR-19) | Pre-approval required | Legal | `gateway.requires_template_preapproval` (CFG-05) |
| [00 §6.2] PR-9 | Two administrators for changes with automatic effects (BR-6) | Maker and checker | Product, through ACC-07 | The BR-6 change table |
