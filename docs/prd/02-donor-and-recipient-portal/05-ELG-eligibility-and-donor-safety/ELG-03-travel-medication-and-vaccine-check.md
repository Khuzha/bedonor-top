# ELG-03 — Travel, medication and vaccine check

| Field | Value |
|---|---|
| Feature ID | ELG-03 |
| Portal | Donor and Recipient Portal |
| Area | Eligibility and Donor Safety (ELG) |
| Priority | V1 |
| Status | Draft |
| Depends on | RUL-03 |
| Related | ELG-01 (shared self-deferral, "Look it up"); RUL-01, RUL-02, CFG-02, CFG-06, BOT-01, BOT-04, DPR-02, DPR-09, RSP-06, APT-01, APT-05, LCY-02, PUB-02, PUB-05, LOC-02, LOC-04, SAF-03, DNR-09 |

## 1. Summary

The self-check [00 §2.5 Eligibility self-check] asks about travel, medicines and vaccines only as yes or no. ELG-03 answers "until when?": a country list with malaria areas and the stay-abroad rule, a medicine lookup and a vaccine lookup turn a name and a date into a dated advisory result built from RUL-03 codes, and a guided assistant in the Telegram bot does the same in chat and can save a self-deferral [00 §2.5 Self-deferral]. It serves donors back from trips or long stays abroad or after common medicines and vaccines [00 P1, P2], invited relatives who must decide fast [00 P3] and physicians who want fewer wasted visits [00 P7]. Like ELG-01 it is advisory (level L4 [01 §1.5]) and keeps no answers. Comparable: DRK's Reise-Check, the Japanese Red Cross medicine and vaccine chatbot, HSA's country A–Z, NHS Give Blood's medicine and travel guidance and the American Red Cross A–Z keyword search.

## 2. Goals and non-goals

**Goals**
- 75% of started lookups reach a result, with a median under two minutes.
- Unmatched medicine and vaccine searches fall below 10% within three months of launch (BR-24).
- Desk deferrals with TD-04, TD-11, TD-15 to TD-19, TD-23 or TD-24 [01 §5.2] fall quarter on quarter in launched regions (RPT-01).
- Nothing is stored, logged or messaged beyond the user's open dialogue; evaluation errors stay below 0.5%.

**Non-goals:** the general self-check and other topics (ELG-01); questionnaires (RUL-05, DNR-02, APT-05); codes, durations and list editing (RUL-03, CFG-02); next-eligible dates (RUL-02); centre deferrals and their notices (DEF-01, LCY-02); articles (PUB-02); other chat flows (BOT-03); availability (RSP-06); free-form medical advice, which stays with the centre physician (DNR-02) and support (USR-06).

## 3. Users and roles

| Role | Rights in ELG-03 |
|---|---|
| `guest` | Every lookup, entry page and the bot assistant; nothing is kept [00 §4.6 M02] |
| `donor` | As guest, with profile context (BR-17); saves and removes their own self-deferral (BR-18) |
| `family_proxy` | Saves on a dependant's profile through the `donor` column (DPR-09) |
| `requester`; invitee (REQ-05, not a role) | As guest or donor |
| `centre_registrar`, `centre_nurse` (proposed), `centre_physician` | See a resulting self-deferral as ELG-01 BR-19 sets out; only the physician's acceptance ends it ([00 §4.6] note M21; [00 §4.7 SG-1]) |
| `platform_admin` | Publishes the lists in CFG-02 after sign-off by the Republican Blood Transfusion Center (RBTC); sets flags (CFG-06) and parameters |
| `support_agent` | Sees only "paused by the donor until DATE" (PRV-02); never acts on it [00 §4.7 SG-9] |

## 4. User stories

1. As a student back from seasonal work abroad [00 P1], I want to enter my dates and see when I can donate, so that I do not travel for nothing.
2. As a regular donor [00 P2] after antibiotics or a rabies course, I want to type the name in either script and get a date.
3. As a relative invited tonight [00 P3], I want to know in a minute whether last month's trip rules me out.
4. As a Telegram-only donor, I want to answer in the bot and pause requests until my date.
5. As a donor planning a trip, I want to know whether to donate before I leave.
6. As a centre physician [00 P7], I want self-deferrals shown as information, never as decisions.
7. As someone on a shared phone, I want my answers gone and the chat cleared.

## 5. How it works

### 5.1 Entry points

- "Travel, medicines and vaccines" on PUB-02 eligibility pages, DPR-02 home cards and the ELG-01 result; "Look it up" inside ELG-01 (BR-25).
- Public entry pages (A–Z) from PUB-02, PUB-05 and search engines; poster QR codes at venues (APT-01).
- Bot: /travel, the guest and linked menus and a start code (BOT-01, OQ-6); the mini app (BOT-04).

### 5.2 Main flow

1. **L1 Hub:** scope, "The centre physician decides on the day", "Your answers are not saved"; "Start" (BR-2).
2. **L2 Travel:** trip status; per trip the countries, listed sub-areas and dates; malaria history and fever (BR-5 to BR-10).
3. **L3 Medicines:** search, pick, last dose date and time, "Still taking it", "I take it regularly" (BR-11 to BR-13).
4. **L4 Vaccines:** buttons or search, kind when ambiguous, last dose date, the COVID-19 course question (BR-14, BR-15).
5. Topics combine; "See result" shows **L5** (BR-16, BR-17); a signed-in donor may open **L6 Save** (BR-18); "Close" discards everything (BR-23).

### 5.3 Alternative flows

- **A1 Bot:** B1 language and privacy note; B2 topic buttons; B3 one question per message; B4 result or "Your result is ready in the app"; B5 "Pause requests until DATE" and "Delete this conversation" (BR-19 to BR-22).
- **A2 Inside ELG-01:** "Look it up" returns the lines as that answer (BR-25). **A3 Abroad now or planned trip:** BR-10.
- **A4** A guest who registers from L5 (ACC-01) within the idle time returns with the answers kept (ELG-01 BR-21). **A5** "Check my dates" on an entry page opens the lookup with that entry chosen.

### 5.4 States and transitions

ELG-03 has no lifecycle. A save creates the `deferral` record [02 §8.3] whose self-declared part ELG-01 owns; ELG-03 reuses it and adds nothing ([00 §5.5] RF-3).

| State or transition | Meaning | Allowed transitions | Who or what triggers | ELG-03 side effects |
|---|---|---|---|---|
| `deferral.self_declared` | Saved from ELG-03: TS-16 [01 §5.3], origin "travel, medicine or vaccine check" | → `ended`; → `withdrawn` | `donor` (BR-18, BR-19) | `donor_status.self_deferred` when it covers every willing type [02 §8.1]; asks paused (ELG-01 BR-15) |
| `deferral: self_declared → ended` | End date (`end_rule_met`), physician acceptance (`cleared_at_visit`) or a centre deferral (`superseded`) | Terminal | `system`, `centre_physician` | ELG-01 BR-17, BR-19 |
| `deferral: self_declared → withdrawn` | Removed, or replaced by a new save | Terminal | `donor` | Silent (ELG-01 BR-16) |

### 5.5 Screens and key UI elements

- **L1–L4:** one question per screen; "Yes", "No", "Not sure"; dates as "Exact date", "Month and year" or "I don't remember"; "Why we ask" (PUB-02). Search takes two or more characters in any script and lists up to ten matches with generic name, brand names and form. Empty state: "We could not find 'X'. Check the spelling, browse A–Z, or continue: the centre physician will decide."
- **L5:** headline (section 11); one line per cause with "Why?" (guidance, act and item, list date); donor-context lines; check time; actions: plan from the date (APT-01), "Pause requests" (L6), "Check everything else" (ELG-01), "I'm away until" (RSP-06). Error: "We could not work out your result", "Try again".
- **L6:** ELG-01's S11 with the never-shorten note (BR-18). **L7 Entry page:** names, "Must not donate if / May donate when", the wait rendered from its parameter, "Check my dates".

Channel matrix at V1 [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete | Complete (/travel, menus, start code) | Complete | None | Handoff → web (poster QR) |
| Identification | Not needed; sign-in to save (ACC-01, ACC-02) | Linked chat (BOT-01); unlinked chats act as guests | Launch data (BOT-04) | None | None |
| Travel | Complete | Complete (buttons, typed country names) | Complete | None | None: the official questionnaire covers it (DNR-02) |
| Medicines | Complete | Partial: the statutory groups by button; other medicines Handoff → mini app | Complete | None | None |
| Vaccines | Complete | Complete | Complete | None | None |
| Result | Complete | Partial: class A lines; others Handoff → mini app | Complete | None | None |
| Save a pause | Complete | Partial: default pause; options Handoff → mini app | Complete | None | Assisted, ending only (ELG-01 BR-19) |
| Entry pages (A–Z) | Complete | Handoff → mini app | Complete | None | Assisted: staff may show a page |
| Recovery | Complete ("Try again") | Complete ("Start again", "Open in the app") | Complete | None | Assisted: screening decides |

## 6. Business rules

**Scope and evaluation**

- **BR-1 Access.** Anyone may use ELG-03 signed out, at any identity level ([00 §4.6 M02]). Saving needs a signed-in `account.active` with a donor profile (DPR-01), or a `family_proxy` on a dependant (DPR-09); in the bot also `telegram_link.linked`.
- **BR-2 Evaluation.** RUL-01 evaluates at level L4 (R-DEF-05 [01 §5.1]) with the codes [01 §16] lists for ELG-03 plus TS-07 and TS-13 [01 §5.3], under the profile and catalogue versions in force at "Start", kept to the end (CFG-02 BR-7); a start from a centre's page applies its tightened values (R-OVR-01 [01 §1.5]). Results say the centre physician decides on the day (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21; [02 R-11]).
- **BR-3 Lists.** Only the active catalogue's malaria-area list (CFG-02 BR-16) and lookup entries (section 7) decide codes; nothing unmatched yields "eligible".
- **BR-4 Launch gate.** Travel, medicines, vaccines and the bot assistant each have one national CFG-06 flag, since the rules are national, turned on only after the RBTC signs off the seed (CNF-29; OQ-1).

**Travel**

- **BR-5 Trips.** The check asks about stays outside Uzbekistan that ended within the longer of `deferral.stay_abroad_months` and `deferral.malaria_area_months` before the check date (R-DATE-03 [01 §1.4]), a current stay or a planned one: up to ten trips of up to ten countries. A trip runs from leaving to returning to Uzbekistan; arrival to live there counts as return (start event "return to Uzbekistan" [01 §5.1]). Places in Uzbekistan are asked only if the list holds one for TD-11b (seeded empty, CNF-29).
- **BR-6 Stay abroad (TD-23).** A return later than departure plus `deferral.stay_abroad.trigger_months` (R-DATE-03) gives TD-23, ending at return plus `deferral.stay_abroad_months` (Regulation 2556 App. 2 Section II item 23). Trips are never added together and a visit home breaks a stay (CNF-30 default).
- **BR-7 Malaria area (TD-11b).** A stay in a listed country, or in a listed sub-area where the entry has them, within the entry's validity dates, gives TD-11b ending at the last day there (the return date unless an earlier day is given) plus `deferral.malaria_area_months` (Regulation 2556 App. 2 Section II item 11). An airport transit is not a stay (OQ-2).
- **BR-8 Malaria history and fever.** Past malaria gives TD-11a from full recovery plus `deferral.malaria_history_years` (R-DATE-04); a fever during or after a TD-11b trip gives `see_physician` (TS-13).
- **BR-9 Imprecise answers.** A month-and-year departure takes the month's first day; a month-and-year return or last day in an area takes the month's last day, or today if that is later; an unknown return is today (R-DATE-07); an unknown departure asks the length ("Up to {trigger}", "Longer", "Not sure"). "Not sure" about a date, length, sub-area or vaccine kind applies the stricter reading, marked "assumed"; "Not sure" whether malaria or a fever happened gives `see_physician`.
- **BR-10 Current and planned trips.** "I'm abroad now" computes from a planned return date, labelled "If you return as planned", or else reads "From {duration} after you return, if your stay lasts longer than {trigger}"; it offers RSP-06 "unavailable until" pre-filled with the result. "I'm planning a trip" accepts dates up to 12 months ahead, labels lines "If you travel as planned" and shows "Donate before you go" (APT-01) to a signed-in donor whose soft date [02 §8.2] falls before departure. Neither offers a save.

**Medicines**

- **BR-11 Medicine entries.** An entry maps to one or more of TD-04a, TD-04b, TS-07 (platelets only, R-DEF-02) and TS-13, or to "no effect: mention it at the centre", which needs explicit RBTC sign-off. Every form counts (tablets, injections, creams, drops) unless the entry exempts one. An unmatched name gives `see_physician` ("Not in our list: the centre physician decides").
- **BR-12 Dose timing.** Under Regulation 2556 App. 2 Section II item 4, TD-04a counts `deferral.antibiotics_days` from the last dose date (R-DATE-02) and adds "The illness it treated may have its own wait: check everything else" (ELG-01), and TD-04b counts `deferral.analgesics_salicylates_hours` from the dose time, or from the end of that day if the time is unknown (R-DATE-05); TS-07 counts `eligibility.platelets.antiplatelet_free_days` from the dose date (Regulation 2556 Art. 35). "Still taking it" computes from today, labelled "at the earliest"; "I take it regularly" gives `see_physician` unless the entry is "no effect" (Q-04 [01 §7.3]).
- **BR-13 Private entries.** Entries whose name reveals a class C condition [01 §5.4] (for example antiretroviral medicines) take ELG-01 BR-9's private wording, have no public page and are never named in chat, analytics or support tools.

**Vaccines**

- **BR-14 Vaccine entries.** Entries map to TD-15 to TD-19 or TD-24 (Regulation 2556 App. 2 Section II items 15-19, 24); a combination maps to every component's code; a name under two codes (cholera, typhoid) asks the kind and, if unknown, takes the latest-ending code. Waits start at the last dose ("completion of vaccination" [01 §5.1]) or the Mantoux test; TD-24 with doses still planned adds "If you get another dose, check again". An unmapped vaccine gives `see_physician` (OQ-3); TD-01f is not applied until CNF-26 settles.
- **BR-15 Unknown vaccine.** "I don't know which" asks "Was it after an animal bite or scratch?": "Yes" or "Not sure" gives TD-18; "No" gives the latest-ending of TD-15, TD-16, TD-17 and TD-24.

**Result**

- **BR-16 Outcome.** One line per cause: code, class A reason (CFG-02 BR-15 texts), start, end (with a time for hour rules), types and "assumed". Headline: `see_physician` if any TS-13 line, dated lines still listed; otherwise `not_before_date` with the latest end (R-DEF-01), platelet-only lines apart; otherwise `eligible` ("Your travel, medicines and vaccines do not stop you donating"). The result names its scope and links ELG-01.
- **BR-17 Donor context.** ELG-01 BR-18 applies to signed-in donors (told centre deferrals lead; untold ones are never hinted at); a later soft next-eligible date (RUL-02) of a willing type shows as a "waiting period" line, never as a deferral [00 §2.17].

**Self-deferral**

- **BR-18 Save.** ELG-01 BR-13 to BR-17 govern it, except that: it is offered when any line except a current or planned trip ends after now or gives `see_physician`; the end is the later of the computed end (a timed end moves to the next date) and any active self-deferral's end, whose basis it then keeps, and the types are the union of both, so a save never shortens or narrows a pause; a TS-07-only result covers platelets only; the origin "travel, medicine or vaccine check" is kept.
- **BR-19 Bot save.** A linked chat gets ELG-01 BR-13's acknowledgement and "Pause requests until DATE"; other options open the mini app.

**Bot assistant**

- **BR-20 Guided only.** Scripted questions with buttons; typed text only searches country and vaccine names (LOC-02) and returns up to five matches as buttons; there are no generated or free-form medical answers. While a name is awaited, free text goes to the assistant, not to BOT-01's menu reply (proposed to BOT-01).
- **BR-21 Chat content.** As in ELG-01 BR-22, the chat shows only class A outcomes and dates. TS-13 lines, centre-deferral lines (BR-17), private entries and medicines outside "Antibiotics" and "Painkillers, fever reducers or aspirin" (which asks "Aspirin or another blood-thinning medicine?") continue in the mini app as "Your result is ready in the app". B1 says "Messages here stay in your Telegram. For private questions use the app."
- **BR-22 Chat session.** Answers live only in the open dialogue and are discarded on completion, "Cancel", /menu or after `self_check.idle_discard_minutes` (ELG-01, proposed). B5 offers "Delete this conversation", which deletes the dialogue where Telegram allows and otherwise explains how (OQ-5).

**Privacy and reliability**

- **BR-23 Nothing kept.** ELG-01 BR-20 (fail closed) and BR-21 (no stored answers) apply to trips, countries, searched names, dates and results; only BR-18 writes to the account.
- **BR-24 Missing names.** Unmatched searches are counted per lookup and language without their text; a normalised term reaches CFG-02's missing-names report only after `travel_check.unmatched_term_min_count` (proposed) distinct checks in a calendar month, linked to nobody; terms with digits are dropped.
- **BR-25 Pages and reuse.** Non-private entries have public, deep-linkable pages (L7) that PUB-02 links and PUB-05 indexes. ELG-01's screens S6.3, S6.6 and S6.7 offer "Look it up", whose lines return as that answer while ELG-01 keeps the result; APT-05 may reuse it (proposed to its owner).
- **BR-26 Abuse.** SAF-03 throttles repeated searches and dialogues per device and chat; bot messages carry BOT-01's official-handle footer.

| Parameter | Default | Who can change |
|---|---|---|
| `deferral.stay_abroad_months`, `deferral.stay_abroad.trigger_months`, `deferral.malaria_area_months` (floor `deferral.malaria_area.floor_months`), `deferral.malaria_history_years` | [01 §5.2] | `platform_admin` in CFG-02 with the CNF-29 or CNF-30 owner's sign-off |
| `deferral.antibiotics_days`, `deferral.analgesics_salicylates_hours`, `deferral.live_vaccine_months`, `deferral.killed_vaccine_months`, `deferral.toxoid_months`, `deferral.rabies_vaccine_months`, `deferral.mantoux_days`, `deferral.covid_vaccine_months` | [01 §5.2] | `platform_admin` in CFG-02 with RBTC sign-off |
| `eligibility.platelets.antiplatelet_free_days` | [01 §5.3] | `platform_admin` in CFG-01 after medical sign-off |
| `deferral.self_declared_default_days`; ELG-01's proposed `deferral.self_declared_max_days` and `self_check.idle_discard_minutes` | [02 §16.6]; 365 days; 30 minutes | `platform_admin` |
| `travel_check.unmatched_term_min_count` (proposed) | 20 | `platform_admin` |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Trip status | Returned, abroad now, planned, none | Travel | BR-5 | Session only; health data, like every answer |
| Countries; sub-areas | ISO 3166-1 alpha-2, 1–10 per trip; sub-area, "Only other places", "Not sure" | Per trip | From the list | Session |
| Departure, return, last day in an area | Date: exact, month and year, unknown | Return | Departure not after return; returned trips not in the future; planned dates up to 12 months ahead | Session; BR-9 |
| Length if departure unknown | "Up to {trigger}", "Longer", "Not sure" | Then | BR-9 | Session |
| Malaria history, recovery date; fever | Yes, No, Not sure; date | Travel; fever after a TD-11b line | Not future | Session |
| Medicines (up to 10) | Entry or unmatched; last dose date and optional time; still taking; regular | Each | Not future | Session; unmatched text never kept |
| Vaccines (up to 10) | Entry or "Don't know"; kind; last dose date; course complete; after a bite | Each | Not future | Session |
| Result | Lines (code, class, start, end, types, assumed); headline; versions | System | BR-16 | Session only |
| Self-deferral | ELG-01's fields plus origin | On save | BR-18 | Self; centres per ELG-01 BR-19 |

Reference data, versioned in the CFG-02 deferral catalogue (OQ-7): **country** (ISO code; names in uz-Latn, uz-Cyrl, ru and en, kaa with LOC-04; up to 20 aliases per language; malaria status none, whole country or listed sub-areas, with validity dates, source and sign-off, CFG-02 BR-16); **sub-area** (names, aliases, validity dates); **medicine** (generic and brand names per language and script; codes or "no effect"; exempt forms; class, where C marks a private entry; "Why we ask"); **vaccine** (names, diseases, components; codes, or one per kind; unmapped flag).

Seed of version 1 [00 §2.15 Seeded configuration]: CFG-02's malaria list once the RBTC confirms it; the antibiotics, analgesics, salicylates and antiplatelet medicines sold in Uzbekistan and the other medicines donors ask about most; the national immunisation calendar, travel vaccines, rabies, COVID-19 and the Mantoux test. Which names are common is (unverified); the RBTC supplies and signs off both lists (OQ-1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| E-1 | Stay of exactly the trigger length; 31.12.2025 to 28.02.2026 | Not longer (R-DATE-03 gives 01.03.2026); no TD-23 (BR-6) |
| E-2 | A long stay and a malaria-area trip | Both lines; the latest end leads (R-DEF-01) |
| E-3 | Returned today; a trip before the look-back | Counted from today; the old trip shows "No effect any more" |
| E-4 | Area listed after the stay, or removed since | Validity dates decide (BR-7) |
| E-5 | Unsure which part of a country | TD-11b "assumed" (BR-9) |
| E-6 | Foreign national now living in Uzbekistan | Arrival counts as return (BR-5) |
| E-7 | Writing to the bot from abroad | Works; no save; RSP-06 offered (BR-10) |
| E-8 | Other script, misspelling, missing apostrophes | LOC-02 matching; no match gives `see_physician` (BR-11) |
| E-9 | Aspirin with paracetamol; aspirin before whole blood | TD-04b for every type, TS-07 for platelets (BR-11) |
| E-10 | Typhoid or cholera vaccine of unknown kind | Latest-ending code (BR-14) |
| E-11 | Unfinished COVID-19 course | From the last dose, with "check again" (BR-14) |
| E-12 | Longer self-deferral already active | The later end is kept (BR-18) |
| E-13 | Told or untold centre deferral | ELG-01 BR-18 (BR-17) |
| E-14 | Midnight passes before saving; wrong device clock | Asia/Tashkent server date; L6 recomputes |
| E-15 | Catalogue version changes mid-check | Start version kept (BR-2) |
| E-16 | Evaluation down, connection lost, mini-app launch expired | No guessed result (ELG-01 BR-20) |
| E-17 | Unlinked chat reaches B5 | "Sign in to pause requests" (BOT-01), then back to B4 within the idle time |
| E-18 | Another command, a notification or idle time mid-dialogue | Discarded; a late answer gets "This check has ended. Start again" |
| E-19 | Suspended, pending-deletion, deleted or deceased account; merge | ELG-01 E-7, E-8 |
| E-20 | Scraping or flooding | SAF-03 (BR-26) |
| E-21 | Flag off (CFG-06) | Lookup and "Look it up" hidden; pages read "Not available now" |
| E-22 | Two saves at once | First committed wins ([02 R-4]) |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection:** loaded questions stay; results need a connection; the desk needs nothing from ELG-03 and the QR card works offline (DPR-03).
- **OL-2 No smartphone:** the official questionnaire covers these topics at the desk (DNR-02); a relative may run an unsaved check; proxies (DPR-09).
- **OL-3 Shared phone:** nothing kept (BR-23); "Delete this conversation" (BR-22); PIN lock (ACC-05).
- **OL-4 Low literacy:** one question per screen, common vaccines and medicine groups as buttons, icons with words, plain RBTC wording; simplified variants (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru, plus Karakalpak and donor English with LOC-04; search in any script.
- **OL-6 Data cost:** text only, one evaluation per result, no images; reduced-data mode (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Assistant replies: questions, matches, class A result lines, "Your result is ready in the app" | The user's own dialogue | The chat user | `health` for result lines, else `personal` | T; replies only, never pushed | Bot, private chat | Never repeated later; class B and C content never in chat (BR-21); in an unlinked chat a reply concerns only what that user typed, as on the web |
| Re-check prompt; eligible again | End of an ELG-03 self-deferral | Donor | `health` | B (recall) | As ELG-01 BR-17 and LCY-02 BR-11 | Owned there |

Nothing else is sent: no result, answer or reason is messaged ([01 §8.3] N-01, N-08). ELG-03 calls RUL-01, RUL-02, the CFG-02 lists, LOC-02, SAF-03, ACC-01, BOT-01, BOT-04, ELG-01's save, RSP-06 and APT-01; ELG-01, PUB-02, PUB-05, DPR-02 and, if accepted, APT-05 call it.

## 10. Permissions and privacy

- **Rights:** section 3 ([00 §4.6 M02], note M21; [00 §4.7 SG-1, SG-9]).
- **Data classes:** trips, medicines, vaccines and results are health data, special under Personal Data Law ZRU-547 (2019) Art. 25, processed only in the open check or dialogue. The self-deferral follows ELG-01 section 10: reason-free on the ordinary-data consent pending `OD-09`; a kept class A source code needs health-data consent and the tick. Centre reads fall under Health Law 265-I Art. 45.

| Data flow | Legal basis ([00 §5.4] LC-8) | Operator (`OD-14` default) |
|---|---|---|
| Evaluating answers in the open check | Explicit consent by "Start" after the purpose notice; sufficiency (unverified), `OD-09` | Platform operator |
| Bot dialogue | The same consent at B1 | Platform operator; Telegram as processor |
| Self-deferral; centre view | As ELG-01 section 10 | Platform operator; the centre for the visit |
| Missing-names report | Aggregates linked to nobody (BR-24) | Platform operator |

- **Retention:** nothing from a check is kept; the self-deferral as ELG-01 section 10.
- **Audit (PRV-03):** saving, removing and ending a self-deferral and every staff read; list changes in CFG-02; lookups leave no trail.

## 11. Localization and regional notes

- Country names follow LOC-03 in uz-Latn, uz-Cyrl and ru, with aliases for spoken and Russian forms (Turkiya, Туркия, Турция; Rossiya, Россия) and both Latin alphabets (LOC-01, [03 §8], [03 U9]). Medicine names match generic and brand names across scripts, ignoring apostrophe variants and Russian vowel shifts (LOC-02).
- Rule texts are RBTC-approved per language, never raw transliterations (CFG-02 BR-15; R-QST-09 [01 §7.1]).
- Working headlines until LOC-03 review: "Your travel, medicines and vaccines do not stop you donating" (Safar, dori va emlashlar qon topshirishga to'sqinlik qilmaydi / Поездки, лекарства и прививки не мешают донации); "You can donate from DATE" (DATE dan boshlab qon topshira olasiz / Сдать кровь можно с DATE); "Talk to the centre physician first" (Avval markaz shifokori bilan maslahatlashing / Сначала посоветуйтесь с врачом центра).
- Dates DD.MM.YYYY, 24-hour times, Asia/Tashkent; the return date is the arrival date in Uzbekistan, whatever the time zone abroad ([00 §5.6] WR-7).
- Long stays for seasonal work and pilgrimages (Umrah, Hajj) are expected to drive use (unverified; not in [03]; the RBTC confirms from centre data).

## 12. Analytics and success metrics

Events carry no answer, searched text or account, phone, chat or device identifier, only a random per-check identifier; class C entries report as "private": `travel_check_started` (lookup, entry point, channel, language, signed in), `travel_check_completed` (outcome, class A codes, assumed lines, versions, duration), `travel_check_search` (lookup, matched, language), `travel_check_saved` (channel), `travel_check_handoff` (reason), `travel_check_error`.

KPIs: the section 2 goals; result and unmatched rates per lookup and channel; share of "assumed" lines; bot dialogues finished in chat versus handed off; ELG-03 self-deferrals ended `cleared_at_visit`.

## 13. Acceptance criteria

Dates assume the default parameters.

1. Given a guest, when a lookup completes, then nothing is stored, logged, linked or messaged and no save is offered (BR-1, BR-23).
2. Given a check started on catalogue version N, when N+1 is published, then it finishes on N and the result says the centre physician decides (BR-2, E-15).
3. Given a start from a venue whose centre tightened a value, when evaluated, then that value applies (BR-2).
4. Given a seed without RBTC sign-off or a flag off, when the lookup is opened, then it is hidden and entry pages read "Not available now" (BR-4, E-21).
5. Given a trip that ended before the look-back, when evaluated, then it shows "No effect any more"; a foreign national's arrival counts as return (BR-5, E-3, E-6).
6. Given 10.03.2026 to 11.05.2026, when evaluated, then TD-23 ends 11.11.2026; 10.03 to 10.05 or 31.12.2025 to 28.02.2026 gives none, and two shorter trips are never added (BR-6, E-1).
7. Given a return on 01.10.2026 from a listed country, when evaluated, then TD-11b ends 01.04.2027; an area valid only after the stay, or an airport transit, adds nothing (BR-7, E-4).
8. Given a country with sub-areas, when "Only other places" is chosen, then no TD-11b; when "Not sure", then TD-11b marked "assumed" (BR-7, BR-9, E-5).
9. Given recovery from malaria on 15.03.2024, when evaluated, then TD-11a ends 15.03.2027; given "Not sure" about malaria, or "Yes" or "Not sure" about a fever after a TD-11b trip, when evaluated, then `see_physician` (BR-8, BR-9).
10. Given a return in "May 2026" checked on 13.10.2026, when evaluated, then the return is 31.05.2026; "I don't remember" gives 13.10.2026 (BR-9).
11. Given a long stay and a malaria-area trip, when evaluated, then both lines show and the latest end leads (E-2).
12. Given "I'm abroad now" with a planned return, when evaluated, then lines read "If you return as planned", RSP-06 is offered and no save; a planned trip shows "Donate before you go" when the donor's soft date precedes departure, and dates beyond 12 months are refused (BR-10, E-7).
13. Given antibiotics last taken on 20.10.2026, when evaluated, then TD-04a ends 03.11.2026 with the illness note; "Still taking it" computes from today, labelled "at the earliest" (BR-12).
14. Given paracetamol at 09:00 on 20.10.2026, when evaluated, then TD-04b ends 23.10.2026 09:00; without a time it ends 24.10.2026 00:00 (BR-12).
15. Given aspirin and willing types whole blood and platelets, when evaluated, then TD-04b covers both and only the platelet line carries TS-07 (BR-11, E-9).
16. Given "I take it regularly", when evaluated, then `see_physician`, except for a "no effect" entry (BR-11, BR-12).
17. Given a name with no match in either script, when searched, then the result is `see_physician`, never "eligible", and the text is never stored (BR-3, BR-11, BR-24, E-8).
18. Given a private entry, when matched, then the line uses private wording, no public page exists and analytics say "private" (BR-13).
19. Given a typhoid vaccine of unknown kind, when evaluated, then the latest-ending code applies; DTP gives TD-16 and TD-17 (BR-14, E-10).
20. Given an unknown vaccine, when the bite question is answered "Yes" or "Not sure", then TD-18; when "No", then the latest-ending other code (BR-15).
21. Given an unmapped vaccine, when evaluated, then `see_physician`; TD-01f is never applied; an unfinished COVID-19 course adds "check again" (BR-14, E-11).
22. Given any TS-13 line, when the result shows, then the headline is `see_physician` with dated lines still listed; with no line it reads "Your travel, medicines and vaccines do not stop you donating" (BR-16).
23. Given a signed-in donor with a later waiting period, when the result shows, then it appears as a "waiting period" line; a told centre deferral leads and an untold one is never hinted at (BR-17, E-13).
24. Given an active self-deferral ending 30.11.2026 and a new end of 10.11.2026, when saved, then the new record ends 30.11.2026 with the old basis and the union of types, and the old one is `withdrawn` (BR-18, E-12).
25. Given an aspirin-only cause and no active self-deferral, when saved, then the record covers platelets only and keeps the ELG-03 origin; a planned or current trip offers no save (BR-10, BR-18).
26. Given a suspended or pending-deletion account, when a result shows, then no save is offered (BR-1, E-19).
27. Given a linked chat, when "Pause requests until DATE" is tapped after the acknowledgement, then the record is saved; an unlinked chat is led to sign-in (BR-19, E-17).
28. Given the bot awaiting a country name, when text is typed, then up to five matches appear as buttons and no generated answer is given (BR-20).
29. Given a TS-13 line or a medicine outside the buttons, when the bot reaches the result, then it shows only "Your result is ready in the app" (BR-21).
30. Given an open dialogue, when `self_check.idle_discard_minutes` pass idle, then answers are discarded and a late reply gets "Start again"; "Delete this conversation" deletes the dialogue where Telegram allows (BR-22, E-18).
31. Given an unmatched term searched in 20 distinct checks in a month, when the report runs, then it appears linked to nobody; 19, or a term with digits, does not (BR-24).
32. Given an ELG-01 check, when "Look it up" returns a vaccine line, then ELG-01 uses it as that answer; a non-private entry has a public page (BR-25).
33. Given searches beyond SAF-03 limits, when another is made, then the device or chat is throttled (BR-26, E-20).
34. Given an evaluation failure, when "See result" is tapped, then no result shows and the answers remain (E-16).
35. Given a result computed before midnight, when saved after it, then L6 recomputes; of two simultaneous saves the first wins (E-14, E-22).

## 14. Open questions

Register dependencies ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-29 | Malaria areas and their wait | 6 months; list maintained in CFG-02 | RBTC | `deferral.malaria_area_months`; CFG-02 list |
| CNF-30 | Continuous or cumulative stay abroad | Continuous stay, 6 months from return | Ministry of Health (MoH) | BR-6; a counting rule would be proposed to [01 §5.2] |
| CNF-26 | TD-01f "tissue injury during vaccination" | Both defer 6 months | RBTC | Not applied until settled (BR-14) |
| CNF-33 | Class of every code | As in [01 §5.2], [01 §5.3], [01 §5.4] | RBTC + legal | CFG-02 class field |
| `OD-09` | Consent for evaluation and a reason-free pause | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Fallback in ELG-01 section 10 |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| OI-08 | `deferral.self_declared_default_days` | [02 §16.6] | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | Parameter |

| # | Product question | Recommended default |
|---|---|---|
| OQ-1 | A confirmation item in [01 §17] for the medicine and vaccine seed, including every "no effect" entry | Add it, owner RBTC; those lookups stay off until signed off (BR-4) |
| OQ-2 | Airport transit through a malaria country | Not a stay unless the donor left the airport; RBTC confirms under CNF-29 |
| OQ-3 | Vaccines on no Appendix 2 list (meningococcal, pneumococcal, HPV, hepatitis A, varicella, tick-borne encephalitis) | `see_physician` until mapped; recommend inactivated as TD-16 and live as TD-15 |
| OQ-4 | Medicines with foreign waits but no Uzbek code (isotretinoin, finasteride, acitretin, anticoagulants) | TS-13 entries; never a foreign duration as a rule ([00 §5.4] LC-7) |
| OQ-5 | "Delete this conversation" in the bot | Keep, where Telegram lets a bot delete both sides (unverified) |
| OQ-6 | /travel and an ELG-03 start code in BOT-01's routing | Add both, opening B1 |
| OQ-7 | Lookup entries inside CFG-02's catalogue version, with an editor tab | Yes; the V1 seed is imported as a CFG-02 change set |
| OQ-8 | `travel_check.unmatched_term_min_count` among CFG-02's feature settings | Yes, 20 |
