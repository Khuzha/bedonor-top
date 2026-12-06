# CFG-07 — Operational reason-code catalogues

| Field | Value |
|---|---|
| Feature ID | CFG-07 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration (CFG) |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-03 |
| Related | MOD-01, USR-04 (depend on this feature); SHD-04, SHD-05, SHD-06, RSP-03, APT-03, SCH-04, DNR-04, DNR-08, GMA-08, SAF-02, SAF-04, SAF-05, TRS-01, TRS-02, CTR-02, ACC-08, NTF-03, CFG-02, CFG-03, CFG-05, LOC-01, LOC-02, PRV-03 |

## 1. Summary

CFG-07 is the single, versioned registry of reason codes ([00 §2.15 Reason code]) that transitions which end, refuse or restrict something carry ([02 R-3]): request rejection, transfer and closure, pledge and booking cancellations, record corrections, evidence verification outcomes, reasons for reports, sanctions and appeals against decisions, and facility, access and configuration decisions. Each code has a permanent key, a reason group that owners act on, an analytics category, flags such as internal-only, and short texts for staff, the person affected and, for closures, the public, in Uzbek Latin, Uzbek Cyrillic, Russian and English. Platform administrators ([00 P9]) change it without a software release, a second administrator approving each dated version, so a centre moderator working in Russian rejects a request and the requester reads why in Uzbek, while internal suspicions stay on staff screens. In the research, DonorUA, Blood Link and eRaktKosh publish no rejection-reason taxonomy, while NHS Give Blood explains its service-side cancellations (staff sickness, venue, equipment, transport, blood-group prioritisation) and needed an FAQ page after cancelling by blood group without in-product explanation.

## 2. Goals and non-goals

- **Goals:** a valid code on every transition bound in section 7.2 (100% of the monthly audit sample); reasons changed on every portal and both bots without a release, decided within `reason_catalogue.approval_reminder_working_days`; required texts complete in every version; `other` below `reason_catalogue.other_share_alert_percent` in every code family from the fourth month; no internal-only text or staff note ever shown outside staff screens.
- **Non-goals:** medical codes (deferral and questionnaire codes of RUL-03 and RUL-05 edited in CFG-02, results in DEF-02, reaction categories in DNR-05) and attendance outcomes, which are states (DNR-04); the owners' decisions, timers, routes of appeal against decisions and templates (MOD-01, SHD-04, USR-04, SAF-04, NTF-03); "ask for information" questions (MOD-01); the translation workbench (CFG-04, V1); Karakalpak and donor-facing English (LOC-04, V1); unit discard and withdrawal reasons, held by the product catalogue from V1 (SHD-03); enumerations that are neither reasons nor outcomes (Q-4).

## 3. Users and roles

- `platform_admin` ([00 P9]): full rights ([00 §4.6 M50]); maker and checker of change sets, retirement, protective actions, usage report.
- `centre_admin` ([00 P8]), `centre_physician`, `super_admin`, `compliance_officer`: read (M50); `centre_admin` prints the list; `super_admin` and `compliance_officer` receive protective-action notices.
- Selecting actors pick codes inside owner features (BR-4): centre roles ([00 P6, P7]), `platform_moderator`, `support_agent` only on a person's behalf ([00 P10], [00 §4.7 SG-9]), `regional_coordinator` (V1), `requester` ([00 P3, P4]), `donor` ([00 P1, P2]), reporters and `guest` where SAF-02 allows; `system` applies system codes.
- Affected persons read the explanation of a code applied to them; `platform_analyst` (V1) sees aggregates only ([00 §4.7 SG-11]).

## 4. User stories

1. As a platform administrator, I want to change a reason in every language, approved by a colleague and dated, so that every portal and bot changes together without a release.
2. As a centre moderator working in Russian ([00 P6]), I want my rejection to reach the requester in their language, and to choose again without losing my work if the reason was just retired.
3. As a relative of a patient ([00 P3]), I want to know why my request was rejected or closed, without seeing the centre's suspicions.
4. As a donor ([00 P2]), I want to withdraw a pledge without explaining my health.
5. As a platform administrator who finds a hurtful explanation live on a Friday evening, I want to hide it at once and have a colleague review that later.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Configuration › Reason codes, with approval and review Tasks.
- Blood Center Portal: read-only view and printable list for `centre_admin` and `centre_physician`, for paper fallback and back-entry ([00 §5.3 DP-5, DP-6]).
- The owner features' reason pickers on the web, in the mini app and in both bots (ONB-06, BOT-02).

### 5.2 Main flow

1. A platform administrator opens a change set on a code family, locking it, and adds, edits or retires codes, typing texts in uz-Latn, ru and en and reviewing the uz-Cyrl that "Derive Cyrillic" fills (LOC-02); previews show a picker button, a bot message, a web notice and any public line.
2. They set the effective time (on approval, or 00:00 Asia/Tashkent of a later date) and submit; another platform administrator approves with step-up confirmation or rejects with a `config_change_decision` code. At the effective time pickers refresh and centre administrators are told.
3. At runtime an owner's picker lists the codes the actor may select, `other` last, with staff guidance; the actor adds any required note and confirms a protected code. At commit the code is validated (BR-16) and stored with the transition as family, code, version, group and category ([02 R-2]).
4. The owner's template shows the person the explanation, or the generic one, in their language; third parties get only the owner's neutral wording (BR-9).

### 5.3 Alternative flows

- **Launch seed:** sections 7.2 and 7.3 load from the versioned seed file as version 1 of each family ([00 §2.15 Seeded configuration]), approved by two platform administrators.
- **Display correction, retirement, protective action, new family:** BR-12, BR-13, BR-15, BR-19.
- **V1:** CFG-04 adds translator files and missing-translation reports; LOC-04 adds donor English and Karakalpak.

### 5.4 States and transitions

`02-lifecycles` has no configuration-change machine; CFG-07 uses `config_change`, which CFG-03 proposes and CFG-05 uses, with one change set per code family (Q-1).

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being prepared; family locked | → `pending_approval` when valid; → `cancelled` by the maker or after `reason_catalogue.draft_expiry_days` | maker, `system` | Lock released |
| `pending_approval` | Read-only, awaiting a checker | → `active` (effective on approval) or `scheduled`; → `rejected` with a code; → `withdrawn` by the maker | checker, maker | Task and reminders [personal, T] |
| `scheduled` | Approved, waiting for its date | → `active` at 00:00; → `cancelled` with a code | `system`, `platform_admin` | Readers show "from DATE" |
| `active` | The family version in force | → `superseded` by the next version | `system` | Pickers refresh; notice to centre administrators |
| `superseded` | Replaced; renders for records committed under it | None | `system` | — |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None | as above | Maker told [personal, T] |

Codes have no machine: a code is in use from the version that adds it until the version that retires it, as CFG-02 treats deferral codes. The protective flags `explanation_hidden` and `removed_from_pickers` (BR-15) sit outside versions.

### 5.5 Screens and key UI elements

- **Registry home and family pages:** families with owner, codes in use, open change set and `other` share; search in either script (LOC-02); codes with group, category, flags and 30-day uses; history with maker and checker.
- **Code editor and change sets:** languages side by side with LOC-03 status and character counters; errors naming field, language and rule; difference view and checklist, "Approve" and "Reject" hidden from the maker and editors.
- **Usage report:** uses by family, code, category, centre, region and month, (h) codes under cell-size suppression ([00 §2.9 Cell-size suppression]); CSV of aggregates only.
- **Empty, loading and error states:** "Nothing waiting for approval"; actions disabled while loading; "Not saved" for an unconfirmed save; "Validation unavailable, try again" disables submission and approval.

## 6. Business rules

- **BR-1 Coverage.** Each transition bound in section 7.2 records exactly one code in use from its code family, or from `shared_system` for cascades and cross-machine rules ([02 §15.1 CS-7]); owners keep no reason lists or texts. Derived states ([02 R-10]), `archived` and unbound time endings (`no_show`, `lapsed`, `completed`) carry none.
- **BR-2 Keys.** Lowercase letters, digits and underscores, up to 40 characters, never renamed, deleted or reused. Every reason key [02] names is seeded under that key, as a code or, where [02] calls it a group, as a group. Keys are unique among the codes one transition accepts; a key in two families keeps one meaning ([00 §5.6 WR-11]).
- **BR-3 Groups and categories.** Each code has one group, the reason group [02] names for its transition (such as `invalid_or_fraud`) or else its own key, and one category (section 7.2). Owners key behaviour on the group (messaging, compassionate path, cascade), texts and analytics on the code; family, group and category never change.
- **BR-4 Selection.** A code is selectable by the non-system actors that [02] or the owner PRD names for its bound transition (request endings per group, [02 §3.3]), unless section 7.2 narrows them, within the owner's rights ([00 §4.6]), the capability policy and switches ([00 §4.7 SG-7]), checked again at commit (SG-6). System codes never appear in pickers; each selecting role keeps a code in every family it uses; bindings change only by release.
- **BR-5 Texts.** Every code has a staff label; person-selectable codes a picker label; codes people see an explanation unless internal-only; (pub) codes a public text; any code optional staff guidance; families whose codes people see a generic explanation. Labels take at most 40 characters (Telegram buttons), explanations 300, other texts 200. uz-Latn, uz-Cyrl and ru are required for every text, en for staff texts and, once LOC-04 enables donor English, for person-facing ones; Karakalpak is optional from V1. Missing or unreviewed required texts, derived uz-Cyrl included, block submission.
- **BR-6 Language at runtime.** People read their `interface_language`, staff their `staff_language` (LOC-01); a missing optional text makes the whole message fall back along `loc.fallback_chain.<locale>`, never mixing languages (LOC-03).
- **BR-7 Wording.** No personal data, names, phone or card numbers, links, variables, numbers of days or other parameter values ([00 §5.5 RF-2]), diagnoses or accusations; SAF-05's auto-hold patterns and a digit check enforce this. Explanations say calmly ([00 §5.6 WR-10]) what was decided and what the person can generally do next; dates, windows such as `request.resubmit_window_days`, routes and contacts come from the owner's template.
- **BR-8 Internal-only codes and notes.** Outside staff screens an internal-only code shows the generic explanation. (i) codes and staff `other` codes are internal-only; `centre_cancellation` codes and person-selected codes never are ([02 §6.3] invariant 9). (n) and staff `other` codes need a staff note of 10-500 characters; a person choosing `other` may add up to 300 characters, checked by SAF-05. Notes stay with staff who may see the record (PRV-02), never exported or analysed.
- **BR-9 Third parties.** Requesters, invitees, hosts, hospitals and other centres never see the code or texts of a decision about someone else, only the owner's neutral wording ([00 §5.1 MS-3], [02 R-12]).
- **BR-10 Health-related and protected codes.** An (h) explanation is `health`-class: bot, SMS and email carry only the neutral notice and a deep link ([00 §5.1]); donors see (h) codes in pickers only with PRV-01 health-data consent. A (k) code needs a confirmation step, triggers its group's immediate stop ([02 §3.3]) and is named to nobody but staff and the person who chose it.
- **BR-11 SMS.** No reason text enters an SMS; the owner's SMS gives the decision with a link or the centre's phone ([00 §5.1 MS-4], [03 §5]).
- **BR-12 Versions.** A family has one version in force and at most one scheduled, effective on approval or at 00:00 Asia/Tashkent of a later date, never retroactively ([00 §2.15 Effective date]). Records render the version in force at their commit, unless a later text-only version of unchanged meaning is flagged "display correction".
- **BR-13 Retirement.** A retired code leaves pickers at its effective time but still renders, and may name a successor that inherits its counts. System codes, keys [02] names and a role's last selectable code in a family cannot be retired.
- **BR-14 Maker and checker.** A change set takes effect only after a `platform_admin` who neither made nor edited it approves with step-up confirmation ([00 §4.7 SG-3, SG-4], [00 §6.2 PR-9]); clearing (i), (h), (k) or (w), or rewording a (k) code, needs the ticked wording and tone checklist; rejection and cancellation need a `config_change_decision` code.
- **BR-15 Protective action.** One platform administrator, with a written reason and step-up confirmation, may at once replace a code's explanation by the generic one everywhere, past records included, or remove a non-system code from pickers; sent messages stay sent. Another administrator confirms or reverses it within `reason_catalogue.protective_review_working_days`, then daily reminders run and `super_admin` is told.
- **BR-16 Validation at commit.** A retired, removed, unbound or unselectable code is refused with "This reason is no longer available. Choose another.", other input kept ([02 R-4]). Paper back-entry and V1 offline sync use the version in force at the original time ([02 R-8], [00 §5.3 DP-6]); unknown keys are stored as "needs re-coding" with a Task to the centre administrator. Cascades and system transitions are never blocked; mismatches alert platform administrators. If the registry cannot be read, a person's action gets "Try again".
- **BR-17 Family attributes.** (u) `report_reason` codes take the urgent class of `report.review_sla_hours`. `sanction_reason` codes list allowed sanction types and may set default days replacing `sanction.suspension_days` or `sanction.cooling_off_days`; only (x) codes allow a ban, and a ban or out-of-ladder suspension needs a second reviewer ([02 §13.2.2] invariant 2). (w) codes make SHD-04 and MOD-01 add the scam warning (SAF-01) for pledged donors and invitees.
- **BR-18 Watching `other`.** Above `reason_catalogue.other_share_alert_percent` of a family's uses over `reason_catalogue.other_share_window_days`, with at least `reason_catalogue.other_share_min_uses_count` uses, platform administrators get a review Task naming the family and centres.
- **BR-19 Seed and new families.** Version 1 of every family in sections 7.2 and 7.3 ships at MVP with the editor, its texts written by the lead product manager to BR-5 and BR-7 and reviewed by native speakers before go-live ([00 §6.1 UV-1]); V1 families arrive with their owners' releases on the keys 7.3 reserves.

| Parameter | Default | Who can change |
|---|---|---|
| `reason_catalogue.approval_reminder_working_days` (proposed) | 2 | `platform_admin`, by change set (BR-14) |
| `reason_catalogue.draft_expiry_days` (proposed) | 30 | As above |
| `reason_catalogue.protective_review_working_days` (proposed) | 2 | As above |
| `reason_catalogue.other_share_alert_percent` (proposed) | 15 | As above |
| `reason_catalogue.other_share_window_days` (proposed) | 30 | As above |
| `reason_catalogue.other_share_min_uses_count` (proposed) | 20 | As above |
| `report.review_sla_hours`, `sanction.suspension_days`, `sanction.cooling_off_days` [02 §16.11]; `loc.fallback_chain.<locale>` (LOC-01) | As their owners set | Their owners; read here |

The six new parameters are proposed for [02 §16] with `config_change`; working days run Monday to Friday outside the holiday calendar (CFG-03).

## 7. Data

### 7.1 Fields

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Family: key, owner, bindings, what the person sees, generic explanation | Text; feature ID; `machine: from → to` list; code, owner or staff; text per language | Yes | BR-1, BR-2, BR-5 | Bindings change by release only |
| Code: key, group, category, narrowed selectors, order, successor | Text; enumerations; role keys; 1-999; key | Yes; selectors and successor optional | BR-2 to BR-4, BR-13; `other` last | Key, group, category immutable |
| Flags and attributes | (i) internal-only, (n) note, (k) protected, (h) health-related, (w) scam warning, (pub) public text; (u) urgent, (x) serious, sanction types, default days | Yes | BR-8, BR-10, BR-17 | |
| Texts | Staff label, picker label, explanation, public text, guidance, per language with LOC-03 status | BR-5 | BR-5, BR-7 | Labels and guidance staff only |
| Family version; change set | Number, effective time, display-correction flag; purpose (up to 500 characters), before and after, state, comments, decision code, maker, checker, times | Yes | BR-12, BR-14 | Immutable once approved; staff personal data |
| Protective flag | Type, reason, actor, time, reviewer, outcome | When used | BR-15 | Staff personal data |
| Code use, on the owner's record | Family, code, version, group, category, role, scope, channel, time, note, "needs re-coding" | Yes | BR-1, BR-8, BR-16 | The record's visibility and retention |

Reference data read: role keys (ACC-07), transitions ([02]), locales and fallback chains (LOC-01, LOC-03), regions (SHD-01), centres (CTR-01), the holiday calendar (CFG-03) and the auto-hold patterns (SAF-05).

### 7.2 Seeded families and codes

Categories (BR-3): ver verification, inf information, dup duplicate, scp scope, cnd conduct, frd fraud and safety, prv consent and privacy, per personal circumstance, pat patient outcome, ops operational, err record error, sys system (selectable by `system` only, and only these), oth other; staff-selected `other` codes are (n). The person affected sees the explanation unless the family is marked [owner] (the owner's fixed wording) or [staff] (labels only). Tone example for `hospital_not_confirmed`: "The centre could not confirm this need with the hospital. Check the hospital and department, then send the request again or contact the centre."

| Family (owners): bound transitions | Seeded codes |
|---|---|
| `shared_system` ([02 §15]): cascade transitions; plans ended by a new centre-recorded deferral or donation ([02 §6.3] invariant 7) | sys: `account_cascade`, `account_closed`, `requester_account_closed`, `request_ended`, `centre_unavailable`, `duplicate_merged`, `not_eligible_on_date` (h) |
| `request_rejection` (MOD-01): `request: pending_moderation, needs_changes → rejected` | ver: `hospital_not_confirmed`, `requisition_not_valid`; inf: `incomplete_information`; dup: `duplicate_request`; scp: `outside_centre_scope`, `no_donors_needed`; cnd: `prohibited_content`; prv: `consent_or_representation_missing`; frd: `suspected_fraud` (i, w); oth: `other` |
| `request_transfer` (MOD-01, TRS-02): the transfer of [02 §3.4] invariant 2 | scp: `hospital_served_by_other_centre`, `component_not_collected_here`, `centre_capacity`; per: `requester_asked_for_other_centre`; ops: `responsible_centre_unavailable` (group `centre_unavailable`, `platform_moderator` only); err: `routing_correction`; oth: `other` |
| `request_end` (SHD-04): `request: → fulfilled, closed, cancelled, expired`; donors and invitees get the owner's wording | sys: `fulfilled`, `case_settled`, `search_until_passed`, `needs_changes_unanswered`, `no_moderation_decision`; pat: `covered_from_stock`, `no_longer_needed`, `patient_discharged_or_transferred`, `patient_died` (k); prv: `patient_withdrew_consent` (k); group `duplicate_merged`: `merged_into_live_request` (dup); group `withdrawn_before_approval`: `withdrawn_no_longer_needed` (pat), `withdrawn_patient_died` (pat, k), `withdrawn_posted_in_error` (err); group `invalid_or_fraud`: `fraud_or_scam` (frd, i, w), `impersonation` (frd, i, w), `consent_not_obtained` (prv), `duplicate_of_live_request` (dup) |
| `case_closure` (SHD-06): `replacement_case: → closed` | ver: `hospital_confirmed`; pat: `waived_by_hospital`, `patient_discharged`, `patient_died` (k), `transferred`, `partially_settled`; err: `opened_in_error`; sys: `lapsed` |
| `pledge_release` (RSP-03): `pledge: → released` | group `could_not_donate`: `could_not_donate` (sys), `credit_refused_component_mismatch` (scp); sys: `credit_reversed`, `waitlist_place_not_needed`; scp: `released_by_centre` (n); err: `pledge_entered_in_error` |
| `donor_cancellation` [owner] (RSP-03, APT-03, APT-07): `pledge: → withdrawn`; `appointment: → cancelled_by_donor`; the donor's `walk_in_intent: → cancelled` | per: `cannot_make_date`, `travelling`, `transport_difficulty`, `work_or_study`, `personal_matters`, `donated_elsewhere`; err: `booked_by_mistake`; sys: `not_stated` (the donor skipped); oth: `other` |
| `centre_cancellation` (SCH-04): `appointment: → cancelled_by_centre`, centre-initiated `→ rescheduled`; the centre's `walk_in_intent: → cancelled` | ops: `staff_unavailable`, `equipment`, `transport`, `venue_unavailable`, `utility_failure`, `weather_or_safety`; scp: `blood_group_prioritisation`, `site_closed_for_period`, `request_declined`; sys: `request_lapsed`; oth: `other_operational_reason` (with its own explanation) |
| `attendance_no_donation` [owner] (DNR-04): `attendance: → left_without_donating, aborted` | per: `left_before_screening`, `left_before_decision`, `left_before_collection`, `donor_felt_unwell` (h); prv: `declined_consent`; ops: `venepuncture_unsuccessful`, `equipment`; err: `checked_in_in_error` (i); sys: `no_outcome_recorded` |
| `record_change` (SHD-05, DEF-01): `donation: → reversed`; outcome corrections after the close-out ([02 §7.1]); `deferral: → cancelled, reinstated, ended` | group `entered_in_error` (err): `wrong_person`, `duplicate_record`, `did_not_happen`, `wrong_details`, `data_entry_error`, `sample_mix_up`; err: `import_rolled_back`; frd: `false_evidence` (i); ver: `cleared_at_visit`, `physician_review` (h, n); sys: `attendance_corrected`, `end_rule_met`, `superseded` |
| `evidence_review` (DNR-08, GMA-08, GAM-06): `donation: pending_verification → verified, rejected`; GAM-06 certificate decisions | ver: `verified_as_claimed`, `verified_with_corrections`, `no_centre_record`; inf: `unreadable`, `name_mismatch`, `donation_not_shown`, `not_title_certificate`; dup: `duplicate_of_ledger_record`; frd: `suspected_forgery` (i); oth: `other` |
| `recognition_change` (GAM-03, GMA-03): `badge_award: → revoked`; leaderboard exclusions; `leaderboard_period: → cancelled` | sys: `donation_reversed`, `group_confirmation_downgraded`, `recomputed_after_merge`; frd: `anti_gaming_finding` (i), `period_abuse`; ops: `period_misconfigured` |
| `report_reason` [owner for reporters; code for authors of held content] (SAF-02, SAF-05): opening or joining a `report` item ([02 §13.1]) | frd: `scam_or_payment_request` (u), `impersonation` (u), `fake_or_misleading`; cnd: `harassment_or_threats` (u), `safety_concern` (u), `offensive_content`, `spam`; prv: `personal_data_exposed` (u), `minor_in_photo` (u); sys: `auto_hold_phone_or_card_number`, `auto_hold_bank_money_or_transport`, `auto_hold_link`, `auto_hold_profanity`, `pattern_phone_reuse` (i), `pattern_cloned_story` (i), `pattern_unknown_relation_donors` (i), `capped_resubmission` (i); oth: `staff_referral` (staff only), `other` |
| `review_outcome` [owner for reporters] (TRS-01, SAF-04): `report: → actioned, dismissed` and each action; `appeal: → upheld, dismissed, cancelled, expired` | Actioned: the person-selectable `report_reason` keys, cnd: `prohibited_wording`, frd: `ban_evasion`, oth: `other_rule_breach`. Dismissed: ver: `no_breach_found`, `insufficient_evidence`, `hold_cleared`, dup: `duplicate_item`. Appeals against decisions: ver: `decision_overturned`, `decision_changed`, `decision_stands`, per: `withdrawn_by_appellant`, sys: `subject_ended`, `information_not_received` |
| `sanction_reason` (USR-04, SAF-04): `sanction: → pending_review, active, lifted, overturned, cancelled` | frd: `fraud_or_scam` (x), `impersonation` (x), `ban_evasion` (x); cnd: `harassment_or_threats` (x), `fake_or_misleading`, `offensive_content`, `spam`, `repeated_unfounded_reports`; prv: `personal_data_exposed`; per: `hardship_shown`; err: `issued_in_error`; ver: `proposal_not_confirmed`; sys: `superseded`, `basis_corrected`, `appeal_upheld`; oth: `other_rule_breach` |
| `facility_status` (CTR-02, ONB-01, ONB-03): `centre: → listed, suspended, closed`; `site: → temporarily_closed, closed`; `mobile_unit: → out_of_service, decommissioned` | ver: `unlicensed_facility`, `applicant_not_authorised`, `invalid_documents`, `licence_suspended`, `licence_revoked`; dup: `duplicate_registry_entry`, `merged_into_other_centre` (pub), `merged_into_other_site` (pub); scp: `facility_type_out_of_scope`, `application_withdrawn`, `agreement_ended`, `facility_closed` (pub), `closed_permanently` (pub), `end_of_service_life`; prv: `agreement_not_in_force`, `security_or_data_incident` (i); cnd: `serious_misuse` (i); ops: `renovation` (pub), `equipment` (pub), `staff_shortage` (pub), `utility_failure` (pub), `transport` |
| `account_access` (ACC-08, ACC-02, ACC-03, ACC-05): `role_assignment: → blocked, suspended, revoked, cancelled`; `phone_verification: → dormant, marked_foreign, detached`; `telegram_link: linked → not_linked`; `identity_level: → under_review` | prv: `access_anomaly_investigation` (i), `undertaking_breached`; cnd: `staff_matter` (i); scp: `holder_left_centre`, `role_changed`, `invitation_withdrawn`, `invitation_declined`; per: `unlinked_by_holder`, `number_no_longer_holders`; dup: `pinfl_or_document_already_bound`; ver: `identity_details_mismatch`, `identity_disputed`, `suspected_number_reissue`; sys: `undertaking_not_accepted`, `centre_not_operating`, `account_restricted`, `replaced`, `telegram_link_broken`, `no_activity`, `wrong_person_reply`, `chat_linked_elsewhere` |
| `broadcast_stop` [staff] (NTF-05, OUT-01): `broadcast: → rejected, cancelled, paused, expired` | inf: `wording_needs_changes`; scp: `audience_too_broad`, `wrong_purpose_or_template`, `timing_or_budget`; per: `withdrawn_by_author`, `paused_by_staff`; sys: `failure_threshold`, `gateway_outage`, `linked_object_ended`, `approval_deadline_passed`, `latest_send_time_passed`; oth: `other` |
| `config_change_decision` [staff] (CFG-02, CFG-03, CFG-05, CFG-07): `config_change: → rejected, withdrawn, cancelled` and CFG-02's equivalents | inf: `wording_needs_changes`, `source_or_evidence_missing`; ver: `value_incorrect`; scp: `wrong_effective_date`, `outside_editor_scope`; dup: `superseded_by_other_change`; per: `no_longer_needed`; oth: `other` |

### 7.3 Families requested by other PRDs and V1 reservations

Several PRDs call these lists "groups"; here they are code families, and "group" keeps the [02] meaning.

| Family (requested by) | Decision | Codes |
|---|---|---|
| `venue_info_report` (APT-01 BR-26, PUB-03 BR-22) | Accepted; picker for guests and donors | `wrong_hours`, `wrong_address_or_pin`, `phone_not_answering`, `closed`, `missing_place`, `other` |
| `need_level_override` [staff] (STK-02; [02 §14.1.2] invariant 2) | Accepted | `stock_count_unavailable`, `known_demand_ahead`, `stock_data_wrong`, `regional_instruction`, `other` |
| `content_review_return`, `content_closure` [staff] (CNT-01 OQ-6) | Accepted | As CNT-01 lists them |
| `announcement_rejected`, `announcement_closed` [staff] (CNT-02 section 5.4) | Accepted | Rejected: `wording_needs_changes`, `wrong_audience_or_region`, `timing`, `duplicate`, `other`; closed: `outdated`, `issue_resolved`, `content_error`, `legal_request`, `replaced`, `other` |
| `post_visit_report_outcome` [staff] (LCY-01 BR-23) | Accepted; (h) | `contacted_donor`, `reviewed_without_contact`, `could_not_reach`, `duplicate` |
| `mahalla_suggestion_decline` (SHD-01 BR-21) | Accepted, replacing SHD-01's interim list | `duplicate`, `not_a_mahalla`, `wrong_district`, `insufficient_information`, `abusive` (i) |
| `do_not_contact_reason`, `contact_outcome`, `retraction_reason` [staff] (DNR-09 BR-20, BR-24) | Accepted; the "illness after donation" and "reaction" outcomes are (h) | As DNR-09 lists them |
| DNR-09's purposes, channels, interpreter languages, duplicate evidence types, death-report sources | Declined (Q-4) | — |

All accepted families are MVP. DPR-01's photo removal uses `review_outcome`; ONB-01's withdrawal uses `application_withdrawn`. V1 owners add families by change set with their releases, on keys reserved now: `drive_review` (DRV-01, [02 §11.1]), `event_change` (SHD-07, `ended_early` and the reasons of [02 §11.2]), `shortage_closure` (OUT-03) with `shortage_ended` in `broadcast_stop`, `reaction_closure` (DNR-05: `illness_reported`, `duplicate`, `entered_in_error`), `volunteer_signup` (DRV-08), DRV-07's typing corrections in `record_change`, SAF-04's exemption, void and amnesty families with its ladder keys `repeated_no_shows`, `repeated_late_cancellations` and `stale_requests` in `sanction_reason`, and `declared_unwell` and `declared_pregnancy` (h) in `donor_cancellation`.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | A code is retired or removed while a picker is open (00:00 included), or an old bot button or crafted callback carries a retired code or another role's code | Refused (BR-16); the picker reloads, other input kept |
| E-2 | Paper back-entry or V1 offline sync uses a code retired after the original time, or an unknown key | Accepted under the original time's version; an unknown key is stored as "needs re-coding" with a Task |
| E-3 | A suspension, deletion or death cascade meets a retired or unknown code | It runs at once ([02 §15.1 CS-1]); administrators are alerted |
| E-4 | Two administrators open one family, or only one is available | The second sees the open change set and its maker; a lone administrator's change waits; harmful text goes through BR-15 |
| E-5 | An over-long Russian label, or an explanation with "+998 90 123 45 67", a link, "7 kun" or a patient's name | Blocked, naming field, language and rule |
| E-6 | Derived uz-Cyrl transliterates wrongly (ye or e, sʼh, x or h; [03 §8]) | The maker corrects it; marked hand-edited, it is re-derived after a Latin edit only on confirmation |
| E-7 | The reader's language lacks an optional text (donor English before V1, Karakalpak) | The whole message falls back (BR-6) |
| E-8 | An old decision is viewed, or contested through an appeal against a decision, after rewording or retirement | The recorded version renders unless corrected for display; the appeal against the decision proceeds ([02 §13.3]) |
| E-9 | A reason's meaning changes, for example after a change in law | A new code; the old one retires naming it as successor |
| E-10 | One centre uses `other` or internal-only codes far more than others | The BR-18 Task for `other`; internal-only shares per centre in the usage report for TRS-01 review |
| E-11 | A requester confirms `patient_died` by mistake | Final, as the confirmation warned ([02 R-6]); the centre may open a desk request (MOD-06) |
| E-12 | A guest requester can be reached only by SMS | Decision, claim link and centre phone by SMS; the explanation behind the link |
| E-13 | The registry cannot be read when a person acts | "Try again" and nothing changes; system transitions proceed and are validated later |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Change awaiting approval; reminder | `config_change: → pending_approval`; then every `reason_catalogue.approval_reminder_working_days` | Other `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram through NTF-01 when linked | Family and purpose only |
| Decision on my change | → `scheduled`, `active`, `rejected`, `cancelled`; draft expiry | Maker | `personal` | T | As above | Decision code and comment |
| Reasons changed | A version adding, retiring or rewording codes that centre roles select takes effect | `centre_admin` of every active centre | `public` | T | Blood Center Portal notices; staff bot (ONB-06) | What changed and from when; printable list |
| Protective action; overdue review | BR-15 | Other `platform_admin` holders, `compliance_officer`; `super_admin` when overdue | `personal` | T | Admin Portal; Telegram | Code, action, reason |
| `other` review | BR-18 | `platform_admin` holders | `personal` | T | Admin Portal Task | Family, centres, share |

CFG-07 sends nothing to donors, requesters or the public; reason texts in other features' messages take the template's class (NTF-03) within BR-9 to BR-11. Every owner feature of sections 7.2 and 7.3 and both bots call CFG-07; it calls LOC-01, LOC-02 and LOC-03 (texts, scripts, fallback), ACC-07 (roles), CTR-05 and CFG-06 (selection caps), SAF-05 (patterns), CFG-03 (calendar), NTF-01 (staff notices) and PRV-03 (audit), and feeds RPT-01, TRS-01 and, from V1, ANA-02.

## 10. Permissions and privacy

- Rights follow section 3 ([00 §4.6 M50]); everyone else meets codes only inside owner features (BR-4). The registry holds no personal data; change sets and protective flags hold staff identities; code uses and notes belong to the owner's record.

| Data | Kind | Legal basis and operator | Retention |
|---|---|---|---|
| Codes, texts, versions | Not personal | — | Kept while any record cites them |
| Change sets, protective flags | Staff ordinary personal data | The staff onboarding and undertaking (ACC-08, PRA-03); operator: the platform (`OD-14` default) | As the audit trail (PRV-03; schedule in PRV-04, V1) |
| Code uses and notes | Personal data of the owner's record; health data for (h) codes and medical records | The record's basis and operator under `OD-14`; (h) codes on donor records need PRV-01 health-data consent under Personal Data Law ZRU-547 (2019) Art. 25 and fall under medical secrecy (Health Law 265-I Art. 45) | The record's retention (PRV-04) |
| Usage report | Aggregates, small cells suppressed for (h) | No personal data | — |

- Audit (PRV-03, before and after values): `config_change` transitions, versions taking effect, retirements, protective actions and reviews, the seed load, parameter changes, usage exports and commit refusals; owners audit each code use ([02 R-2], [00 §4.7 SG-13]). Access and correction requests (ACC-06; PRA-02 from V1) show the explanation or generic text recorded for the person (Q-3).

## 11. Localization and regional notes

- uz-Latn is the default; uz-Cyrl is derived by LOC-02 and reviewed; ru uses the established terms (отвод, донация, явка; [00 §5.6 WR-4]); en serves staff at MVP, the Admin Portal offering uz-Latn, ru and en (LOC-01), and donors from V1 alongside Karakalpak (LOC-04).
- Script is the person's choice, never inferred from region ([03 §8]); uz-Latn texts store oʻ, gʻ and the tutuq belgisi as LOC-01 sets out, and search accepts the 2026 and older Latin spellings and every apostrophe form ([03 U9]).
- Explanations use the polite plural (siz, вы) and Russian forms that do not reveal the reader's sex, and carry no dates, numbers or amounts; labels fit 40 characters in every language, Uzbek and Russian running longer than English. Reason texts never enter SMS, where oʻ, gʻ and Cyrillic break GSM-7 ([03 §5]).
- Effective times are 00:00 Asia/Tashkent ([00 §5.6 WR-7]); working days skip the CFG-03 holiday calendar. Uzbek and Russian working texts stay unverified until native-speaker and legal review ([00 §6.1 UV-1]), owned by the lead product manager through LOC-03 and, from V1, the CFG-04 legal-term glossary. Regional detail goes in the note, never into a code (Q-2).

## 12. Analytics and success metrics

- **Events:** `reason_applied` from owners' audits (family, code, version, group, category, role, channel, centre, region; no personal identifiers or notes); `reason_commit_refused` (cause); each `config_change` transition; `reason_protective_action`; `reason_other_alert`; `reason_text_fallback` (family, locale).
- **KPIs:** a valid code on 100% of bound transitions in the monthly sample; zero non-staff renderings of internal-only texts or notes; `other` under its threshold in every family from month four; 90% of change sets decided within `reason_catalogue.approval_reminder_working_days`; every protective action reviewed in time; no runtime fallback for required languages. The same codes make rejection, cancellation, closure and evidence reasons, and reversals of appeals against decisions, comparable per centre (MOD-01, RPT-01, DNR-08, TRS-01).

## 13. Acceptance criteria

1. **AC-1 (BR-1 to BR-3, BR-19).** Given the launch seed, when it loads, then every reason key [02] names exists under that key in a family bound to its transition, each selecting role has a code in each family it uses, and approved keys, groups and categories are read-only.
2. **AC-2 (BR-1, BR-4, E-1).** Given a centre moderator rejecting a request, when they commit without a code, with another family's code or with a code their role may not select (crafted callbacks included), then it is refused and nothing changes; pickers show no system code and list `other` last.
3. **AC-3 (BR-5, BR-7, E-5, E-6).** Given a change set with an empty ru explanation, a 41-character label, unreviewed derived uz-Cyrl, or an explanation containing "+998 90 123 45 67", a link, "7 kun" or a patient's name, when submitted, then it is refused naming field, language and rule.
4. **AC-4 (BR-8).** Given a rejection with `suspected_fraud` and a note, when the requester opens the request, then they see only the generic explanation while the centre moderators see label and note; an internal-only `centre_cancellation` code, or a staff `other` without a note, is refused.
5. **AC-5 (BR-9 to BR-11, E-12).** Given a pledge withdrawn with any `donor_cancellation` code, when the requester is notified, then they read only "a donor cannot come"; a `not_eligible_on_date` cancellation sends bot and SMS only the neutral notice; an SMS-only guest's rejection SMS holds decision, claim link and centre phone, never the reason.
6. **AC-6 (BR-3, BR-10, BR-14, E-11).** Given a requester closing a request, when they choose `patient_died`, then a confirmation precedes the commit, SHD-04's compassionate path starts from the group, no later message names it, and rewording the code needs the tone checklist.
7. **AC-7 (BR-6, E-7).** Given a donor reading uz-Cyrl and a registrar working in ru, when the centre cancels the donor's appointment, then the picker shows ru and the donor reads uz-Cyrl; a missing optional text makes the whole message fall back.
8. **AC-8 (BR-12, E-8).** Given a rejection under version 1, when the requester reopens it, then they keep seeing version 1 after a rewording version 2, and sees version 3 once it is flagged "display correction"; a version approved at 10:00 for the next day enters pickers at 00:00 Asia/Tashkent.
9. **AC-9 (BR-13, BR-16, E-1, E-9).** Given a code retired from 00:00 naming a successor, when a picker opened at 23:58 commits at 00:01, then the BR-16 message shows with input kept; old records still render the code and its counts merge into the successor's; retiring a system code, a key [02] names or a role's last code is refused.
10. **AC-10 (BR-14, E-4).** Given a change set made or edited by administrator A, when A opens it, then A cannot approve it, a second administrator opening the family sees it, rejection needs a code, clearing (k) needs the checklist, and reminders follow every `reason_catalogue.approval_reminder_working_days`.
11. **AC-11 (BR-15).** Given a protective hide, when anyone opens a record with that code, then it shows the generic explanation at once and administrators and `compliance_officer` are told; unreviewed after `reason_catalogue.protective_review_working_days`, daily reminders start and `super_admin` is told.
12. **AC-12 (BR-16, E-2, E-3, E-13).** Given a paper record from 11:00 with a code retired at 12:00, when back-entered at 15:00, then it is accepted; an unknown key is stored as "needs re-coding" with a Task; a cascade with a retired code still runs; with the registry unreadable, a donor's withdrawal shows "Try again" and changes nothing.
13. **AC-13 (BR-17).** Given a platform moderator applying sanctions, when a ban is proposed with `spam`, then it is refused; a suspension with `impersonation` waits in `sanction.pending_review` for a second platform moderator; a code without default days uses `sanction.suspension_days`; `minor_in_photo` reports are urgent; `fraud_or_scam` cancellations send pledged donors the scam warning.
14. **AC-14 (BR-18, E-10).** Given `other` above `reason_catalogue.other_share_alert_percent` of a family's uses over `reason_catalogue.other_share_window_days` with at least `reason_catalogue.other_share_min_uses_count` uses, when the window closes, then a review Task names the family and centres; with fewer uses, none.
15. **AC-15 (section 10).** Given a `centre_admin`, when they open the registry, then it is read-only and printable while a `centre_moderator` cannot open it; change sets, protective actions and the seed load write PRV-03 entries with before and after values; usage exports are aggregates with small (h) cells suppressed.

## 14. Open questions

Rows this PRD depends on ([00 §5.5 RF-5]):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Escalation steps deciding for a closed centre select its rejection and transfer codes | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | Selectors follow the [02] triggers (BR-4) |
| `OD-12` | Explanations for appeals against decisions name no terms | Configurable SLAs seeded with NHSBT-style values | Legal | Terms stay in `appeal.*` parameters [02 §16.11] |
| `OD-14` | Operator of change records and code uses | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Code uses follow their record |

Product questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | One configuration-change machine for CFG-02, CFG-03, CFG-05 and CFG-07? | Adopt `config_change` as CFG-03 and CFG-05 propose, one change set per code family; CFG-02's `catalogue_version` folds into it | Lead product manager (`02-lifecycles`) |
| Q-2 | May centres add local codes? | No at MVP: detail goes in the note and centres propose codes through support (USR-06); revisit with V1 usage data | Product |
| Q-3 | Does a data-subject access export show the staff label of an internal-only code? | No: the generic explanation and the fact that an internal reason is recorded; legal decides on more | Legal with the State Personalization Center |
| Q-4 | Should DNR-09's enumerations (contact purposes, channels, interpreter languages, duplicate evidence types, death-report sources) live here? | No: they are neither reasons nor outcomes; DNR-09 keeps them as reference data with LOC-03 labels | DNR-09 owner with the lead product manager |
| Q-5 | Should `platform_moderator` read the registry screens (not in M50)? | No: pickers show each code's staff guidance | Lead product manager (ACC-07) |
| Q-6 | LOC-03 is not yet specified: does it use the text statuses missing, unreviewed, approved and stale and LOC-01's fallback chains, as BR-5 and BR-6 assume? | Yes | LOC-03 owner |
