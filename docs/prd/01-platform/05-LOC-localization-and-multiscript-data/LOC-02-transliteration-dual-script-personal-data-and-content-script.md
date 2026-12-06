# LOC-02 — Transliteration, dual-script personal data and content script conversion

| Field | Value |
|---|---|
| Feature ID | LOC-02 |
| Portal | Platform (cross-cutting) |
| Area | Localization and Multiscript Data |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-01 |
| Related | Build on it: DPR-01, DNR-01, DNR-07, DNR-08, USR-01. Call it: ACC-01, ACC-03, ACC-08, USR-02, USR-03, ONB-01, ONB-02, ONB-03, ONB-04, ONB-05, CTR-01, HOS-01, SHD-01, SHD-03, REQ-01, REQ-04, PUB-03, APT-01, NTF-03, CFG-02, CFG-03, CFG-05, CFG-07, CNT-01, CNT-02, PRA-01, PRA-03, GMA-01, GMA-03, GMA-08, GAM-01, GAM-06, OUT-01, SCH-01, BOT-01, DNR-09, LOC-03; V1: LOC-04, CFG-04, ACC-04, DPR-09, GMA-04, RPT-03, ELG-03, DRV-07, DRV-08, CNT-03, GRW-06, SCH-07; V2: BOT-06, PUB-09 |

## 1. Summary

LOC-02 lets Bedonor hold and read the same name in both Uzbek alphabets. Uzbek Latin has been the official script since 1993, yet much of the population, media and web still write Cyrillic; identity documents print the Latin spelling, legacy registries and older certificates use Russian spellings (Шахрух for Shohruh), document Latin may drop apostrophes, and the revised Latin alphabet approved in September 2026 keeps old spellings valid [03 §8], [03 U9], [03 U10]. LOC-02 is the single set of rules for this: which fields keep two script forms; how the missing form is derived for the person or the registrar to confirm; how a name is shown in the reader's script; how names of people and places are compared and searched across scripts, apostrophe forms, Russian spellings, swapped order and maiden names, with a graded match level; how editors derive Uzbek Cyrillic content from Uzbek Latin; how free text is converted on screen; and how the conversion tables are maintained and tested. It serves [00 P2], who prefers Cyrillic and holds certificates under her maiden name, [00 P6], who must find a donor whatever spelling is spoken at the desk, and every feature that names people or places (DPR-01, DNR-01, DNR-07, DNR-08 and USR-01 build on it). DonorSearch keeps previous surnames so that certificates issued under a maiden name still match, and rejects certificates whose name differs from the profile (research: donorsearch §2.2, §2.3); Uzbek state sites publish in Latin, Cyrillic and Russian (research: uzbekistan-context §2.12); single-script services such as NHS Give Blood need none of this. LOC-02 never translates and never decides identity: the PINFL or the identity document does [03 §8], [02 §8.4.2] invariant 6.

## 2. Goals and non-goals

**Goals:**
- G1 Matching: every publication of LOC-02's tables passes the name-matching test set (BR-27) at `loc.match.test_set_min_pass_percent` or better on positive pairs and on 100% of negative pairs, which underpins USR-01's goal G2.
- G2 Derivation: per quarter, at least 85% of derived name forms shown for confirmation are kept unchanged, and at least 80% of derived uz-Cyrl content texts are approved without edits.
- G3 No overwrite: zero person-entered or hand-edited forms changed by a derivation, re-derivation or publication (BR-8, BR-19, BR-26).
- G4 Own script: at go-live every `person_name_dual` part has both forms or a recorded reason (BR-7), and fewer than 5% of views of automatically converted texts use "Show original" (BR-24).
- G5 Minimal data: no derived form, comparison key or match input appears in an export, analytics event or log outside the owner's audit (BR-28).

**Non-goals** (owner in brackets):
- Language settings, effective locale, formats and alphabetical order, the apostrophe storage rule, the 2026 orthography table and the display switch (LOC-01).
- The content model and per-locale review (LOC-03; CFG-04 from V1) and the editors that offer the derive actions (CFG-02, CFG-05, CFG-07, CNT-01, CNT-02, PRA-01, PRA-03, GMA-01, ONB-02, ONB-03, ONB-05, OUT-01).
- Karakalpak conversion and donor English (LOC-04, V1).
- The name fields themselves: parts, lengths, sources, locks and corrections (DPR-01; ACC-01 for the address name; REQ-01 for patient and contact names; DNR-01 for desk records; DNR-07 for imports).
- Search screens, minimum inputs, result caps, purpose prompts and search audit (USR-01, DNR-01, OUT-02, ONB-04, USR-03); identity decisions, reviews and merges (ACC-03, USR-02); evidence decisions (DNR-08, GMA-08).
- Translation between languages: no Russian or English is produced from Uzbek, or the reverse; no machine translation. Romanisation of Russian and SMS-safe letters for SMS (CFG-05 BR-8).
- Reading look-alike letters in codes, PINFL and document numbers (LOC-01 BR-19, BOT-01 BR-28).
- Edit-distance (typo) matching and phonetic matching of foreign names (OQ-6).

## 3. Users and roles

| Role [00 §4.3] | Personas | In LOC-02 |
|---|---|---|
| `guest` | [00 P1, P3] | Types names in a guest request (REQ-01); reads public texts converted to their script (REQ-04, PUB-03); searches pickers in either script (REQ-01, APT-01) |
| `donor`, `requester`; from V1 `family_proxy` | [00 P1, P2, P3, P4] | Enters names in either script and keeps or edits the derived form on their own profile ([00 §4.1] rule 9, DPR-01); reads names and texts in their script |
| `centre_registrar` | [00 P6] | Types names from the document at the desk, keeps or corrects the derived form (DNR-01, DPR-01 BR-12) and searches across scripts |
| Other roles of [00 §4.6 M15]; `centre_admin` | [00 P7, P8] | Read both forms on the staff donor record (DNR-09); `centre_admin` derives uz-Cyrl for centre texts (ONB-02, ONB-05) and imports legacy records (DNR-07) |
| `platform_admin` | [00 P9] | Maintains LOC-02's tables, exception list and test set, a second `platform_admin` approving ([00 §4.6 M50], [00 §4.7 SG-3]) |
| `centre_physician`, `centre_admin`, `super_admin`, `compliance_officer` | — | Read the tables, test results and versions (M50 read) |
| `platform_moderator`, `support_agent` | [00 P10] | Use cross-script search and read match levels with the rules applied (USR-01, USR-02, GMA-08) |
| `system` | — | Derives, re-derives, computes keys and converts at render |

LOC-02 grants no capability of its own: every use happens inside the permission of the feature that owns the field or screen.

## 4. User stories

1. As a donor who prefers Cyrillic [00 P2], I want my name typed once in Latin from my ID card to appear in Cyrillic wherever I read Cyrillic, so that I never type it twice.
2. As [00 P2], whose old certificates carry my maiden name in Russian spelling, I want them matched to me, so that my history counts.
3. As a registrar [00 P6], I want to find a donor whatever spelling is spoken (Шахрух, Shoxrux, Shohruh), exact matches first, so that I never create a duplicate.
4. As a student [00 P1] typing on a phone with a Russian keyboard, I want a stray Cyrillic letter in my Latin name fixed for me to confirm, not refused.
5. As a relative writing instructions in Cyrillic [00 P3], I want readers of Latin to read them, clearly marked as converted, so that nobody mistakes a machine conversion for my words.
6. As a station director [00 P8], I want the Cyrillic of our address derived once and my corrections never overwritten.
7. As a platform administrator [00 P9], I want to improve the conversion tables, know before publishing whether matching got worse, and undo a bad version at night.
8. As a support agent [00 P10], I want to see why two names matched ("Russian spelling: a for o"), so that I can explain a merge proposal.
9. As a woman whose brother is Karimov while I am Karimova, I want the platform never to treat our surnames as one person's spellings.
10. As a donor with the surname Цой, I want to correct a wrong derived Latin form once and have it kept.

## 5. How it works

### 5.1 Entry points

LOC-02 has no menu item of its own. It acts:
- in the name, address and landmark fields of its classes (BR-1): DPR-01 setup and profile, ACC-03's name step, ACC-01's given name, REQ-01's patient and contact fields, the DNR-01 desk record, DNR-07 imports, and certificate lines transcribed in GAM-01, DNR-08 and GMA-08;
- in search boxes over names of people or places: DNR-01, USR-01, USR-02, USR-03, ONB-04, OUT-02, REQ-01's hospital picker, APT-01, the CTR-01 and ONB-01 pickers, and the lists of CFG-02, CFG-05, CFG-07, GMA-01 and CNT-01;
- in content editors, through "Derive Cyrillic" and "Derive Latin" (BR-19);
- wherever stored text is rendered: screens, bot messages, SMS and documents (BR-10, BR-11, BR-22 to BR-24);
- on the Admin Portal's Localisation page (LOC-01), section "Scripts and matching" (S5).

### 5.2 Main flow

**A person's name.**
1. A donor types surname "Karimov", given name "Shoxrux" and patronymic "Akramovich" in Latin on DPR-01's step "Your name as on your ID card".
2. On leaving each field LOC-02 normalises the text (BR-2), checks the alphabet of every word (BR-3) and derives the Cyrillic form in name mode (BR-5): "Каримов", "Шохрух", "Акрамович".
3. The block under each field shows the derived form with "Change" (S1). The donor keeps two forms and edits none, or edits one.
4. On save both forms are stored with their provenance (section 5.4), the agreement check runs (BR-9) and the comparison keys of every part are computed (BR-12).
5. Screens, bot messages and documents show the name in the reader's script (BR-10, BR-11).
6. At the desk the ID card reads "Shohruh". The registrar's confirmation stores the document spelling (DPR-01 BR-12); the Cyrillic form, which the donor had kept unchanged, is re-derived as "Шоҳруҳ" and becomes `derived` again (BR-8); the profile shows "Check your name in Cyrillic".
7. Later [00 P6] searches "Шахрух Каримов" with the date of birth. LOC-02 returns the account at `spelling_variant` with the rules "Russian spelling: a for o; x for h" (BR-14, BR-17), and the registrar decides on the document.

**Content.**
1. A `platform_admin` writes a reason text in uz-Latn in CFG-07 and presses "Derive Cyrillic".
2. LOC-02 converts in content mode: protected tokens are copied (BR-20), exception entries apply (BR-21), then the letter rules (BR-5).
3. The uz-Cyrl text is saved marked derived, with LOC-01 status `unreviewed` (LOC-01 §5.4); a reviewer approves it or edits it, which marks it hand-edited.
4. When the uz-Latn text changes, an untouched derived text is re-derived as `unreviewed`; a hand-edited one is kept and marked "Check" (`stale`) (BR-19).

**Free text.**
1. A requester writes instructions in Cyrillic containing Uzbek letters (ў, қ).
2. A reader whose effective locale is uz-Latn opens the public request page (REQ-04 BR-12): the text is converted, labelled "Converted automatically", with "Show original" (BR-24).

### 5.3 Alternative flows

- **Typed in Cyrillic first.** The Latin form is derived for confirmation and remains a self-declared value until the desk records the document spelling (BR-7; DPR-01 BR-6, BR-12).
- **Desk record.** The registrar types the Latin spelling from the document; the derived Cyrillic is kept unless the donor gives another spelling (DNR-01).
- **Bot.** The given name typed in chat is stored as typed (`person_name_single`, ACC-01); legal names are entered in the mini app (BOT-04), which shows the same block S1.
- **Import.** DNR-07 rows bring one or both forms; a missing form is derived and stays `derived` until a person keeps or edits it.
- **State data (V1).** Names returned by OneID or MyID (ACC-04) are stored as `entered` in the scripts returned; a missing form is derived.
- **Underivable name.** A word with letters the active tables do not cover (C-10) is stored as typed; the other form is left for the person to type or stays empty ("Type it in Cyrillic, or leave it empty").
- **Single-form names.** The address name, a patient name for the centre and a certificate line are stored as typed, get keys, and are converted only when rendered in the other script (BR-11).
- **Places.** uz-Latn is typed, uz-Cyrl is derived unless typed and tagged "Converted automatically", Russian is typed and never derived (BR-19; ONB-02 BR-4, SHD-01 BR-4).
- **Table publication.** A new version re-derives every `derived` form, recomputes every key and reports counts to administrators (BR-26, section 9).

### 5.4 States and transitions

LOC-02 owns no lifecycle machine and adds no state ([00 §5.5 RF-3]). It reads:
- `account.deleted` [02 §10.1]: forms and keys are erased with the fields the deletion erases (ACC-06); after `account.merged` keys follow the surviving account's fields under USR-02's precedence; `account.deceased` (V1) keeps forms for family documents until `account.archived`.
- `identity_level.under_review` [02 §8.4]: LOC-02's comparisons feed USR-02's review; a match level never moves the level (BR-15). From V1, names that ACC-04 brings with `identity_level.level_2` are `entered`.
- `request.archived` [02 §3.1]: REQ-01 anonymises the patient name; its keys go with it.

Provenance is an attribute of each stored form of a `person_name_dual` part, not a machine:

| Provenance | Meaning | Becomes |
|---|---|---|
| `entered` | Typed by a person in this script, or imported from a source that held it (legacy registry, state data) | Never changed by a derivation; re-checked for agreement when the other form changes (BR-9) |
| `derived` | Made by LOC-02 and not yet seen by a person: imports, re-derivations, channels without block S1 | `derived_confirmed` when a person keeps it; `entered` when a person edits it; re-derived when the source form or the tables change |
| `derived_confirmed` | Made by LOC-02 and kept unchanged by the person or the registrar | `entered` on edit; `derived` when the source form changes and it is re-derived (BR-8) |

A part whose two forms disagree carries the flag `forms_differ` (BR-9). Content texts keep LOC-01's translation statuses with the marker `derived` or `hand_edited` (BR-19). LOC-02's table versions use the `config_change` statuses of CFG-03 exactly as LOC-01 §5.4 does.

### 5.5 Screens and key UI elements

- **S1 Name pair block** (inside the owner's form: DPR-01, ACC-03 S4, the DNR-01 desk record, DPR-09 from V1). The typed field; under it "In Cyrillic:" or "In Latin:" with the derived form and "Change". Underivable: an empty field "Type it in Cyrillic (optional)". Repair notice: "We changed 1 letter to Latin: Ali. Is this right?" with "Yes" and "Edit". Refusal: "Use one alphabet for each word", the letters underlined. Agreement warning: "These two spellings look like different names" with "Keep both" and "Fix". Offline: the derived form appears when the form is next saved online.
- **S2 Name display.** Readers see one form (BR-10). Staff identity headers (DNR-09 BR-8, USR-01 BR-17, USR-02 S2; RPT-03 and GMA-04 from V1) show both, the reader's script first, with the chips "Transliterated" (`derived`), "Transliterated, kept by the person" (`derived_confirmed`) and "Spellings differ" (`forms_differ`); previous surnames follow the surname under the same rules.
- **S3 Converted text label.** "Converted automatically · Show original" above converted free text; after "Show original", "Show converted". Where an owner offers manual conversion, the toggle "Show in Latin" or "Show in Cyrillic" (BR-23).
- **S4 Match explanation** (staff screens of USR-01, USR-02, DNR-01, DNR-08, GMA-08). The level label ("Exact", "Other script", "Spelling variant", "Previous surname", "Partial", "No match") and the rules applied in plain words ("Russian spelling: a for o; x for h", "Apostrophe missing", "Previous surname Karimova", "Surname and given name swapped", "Initial only").
- **S5 Scripts and matching** (Admin Portal, LOC-01's Localisation page; `platform_admin` edits, M50 readers view). Tabs: Conversion (C rules), Variants (V rules), Look-alikes, Exceptions (content only), Place words, Marker words, Patronymic words, Test set (pairs with expected levels; last run with pass rates and failing pairs). "Try it": convert a text in name or content mode, or compare two names and see the keys' rules and the level; inputs are neither stored nor logged. Versions: the `config_change` history with maker, checker and test results, and "Restore previous version". Export and import as XLSX or UTF-8 CSV whose cells never start with a formula character (LOC-01 BR-24). Empty: "No exceptions yet". Errors: rows refused with a reason ("This rule makes a male and a female ending equal").

**Channel matrix** (MVP; values per [00 §5.2]):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: type a name | Complete | Partial: the given name only (ACC-01); legal names Handoff → mini app | Complete | None; Latin-only entry from V2 (BOT-06), derived form stays `derived` | Assisted (typed from the document, DNR-01) |
| Keep or correct the other script | Complete (S1) | Handoff → mini app | Complete (S1) | None | Assisted (the donor tells the registrar) |
| Read names and texts in own script | Complete | Complete (the template's script, BR-11) | Complete | Notify (GSM-7 Latin form, Cyrillic form when chosen, BR-11) | Assisted (printouts in the document's script) |
| Search names of places in either script | Complete | Handoff → mini app; typed search from V1 (BOT-03, ELG-03) | Complete | None | Assisted |
| Recovery: a wrong derived form | Complete (edit on the profile, DPR-01) | Handoff → mini app | Complete | None | Assisted (correction from the document, DPR-01 BR-12) |

## 6. Business rules

**Field classes and storage**

- **BR-1 Field classes.** Every field that holds a name, an address or text that people read in either Uzbek script belongs to one class, chosen by its owner feature. The register below lists the members known at MVP; a PRD that cites LOC-02 for a field adds it, and a field changes class only through its owner's PRD. A field outside the register is shown as typed, never converted and matched only at `exact`. Bedonor keeps no street address of a person [03 §7]: addresses here are those of facilities and venues.

| Class | Holds | Stored forms | Derivation | Matching | Display | Members |
|---|---|---|---|---|---|---|
| `person_name_dual` | A person's surname, given name, patronymic and previous surnames kept for identity | Latin and Cyrillic form per part, each with provenance (5.4) | The other form in name mode, kept or edited in S1 (BR-7) | People (BR-12 to BR-17) | Reader's script (BR-10) | DPR-01, captured also through ACC-03 S4, the DNR-01 desk confirmation and DNR-07 import, read by DNR-09, USR-01, USR-02; RPT-03, DPR-09 and ACC-04 from V1 |
| `person_name_single` | A name typed once for one purpose | As typed | None stored; converted when rendered in the other script (BR-11) | People | As typed on screens; converted in messages, documents and cards of the other script | ACC-01 address name; REQ-01 patient name for the centre, contact and guest names; the consented display name (PRV-05, REQ-04 BR-4); names as printed on certificates and orders (GAM-01, GAM-06, DNR-08, GMA-08; GMA-04 from V1); expected names on staff invitations (ACC-08, ONB-04 BR-6) |
| `place_name` | Names, addresses and landmarks of facilities, sites, venues, hospitals, places and organisations | One text per locale (LOC-03), or one typed text where the owner keeps one | uz-Cyrl derived from uz-Latn unless typed; ru and en never derived (BR-19) | Places (BR-18) | The locale's text (LOC-01 BR-4) | CTR-01, ONB-02, ONB-03, HOS-01, SHD-01 (prefill only, SHD-01 BR-4), SHD-03; one typed text: REQ-01's unlisted hospital, SCH-01 chair names; SCH-05 and ACC-09 from V1 |
| `content` | Interface strings, templates, reason, deferral and questionnaire texts, articles, banners, legal texts, badge and tier names, centre texts | One text per locale | "Derive Cyrillic" or "Derive Latin" on request (BR-19 to BR-21) | List search (BR-18) | LOC-01 | The LOC-01 catalogue, LOC-03, CFG-02, CFG-03, CFG-05, CFG-07, CNT-01, CNT-02, PRA-01, PRA-03, GMA-01, GAM-02, GAM-07, ONB-02, ONB-05, OUT-01; ANA-01, CNT-03, GRW-06 and DRV-07 from V1 |
| `free_text` | Text people write for others to read | Exactly as typed | None stored | Term lists and word checks (BR-18) | As typed, with view conversion (BR-23, BR-24) | REQ-01 instructions and REQ-03 updates shown by REQ-04, DNR-09 notes and contact log, DPR-08 aliases; DRV-08 and GRW-02 texts from V1 |

- **BR-2 Normalisation on save.** In the Latin forms of `person_name_dual` and `place_name` fields and in ACC-01's address name, the fields LOC-01 BR-20 asks LOC-02 to designate, every apostrophe form after o or g (either case) is stored as U+02BB and every other as U+02BC [03 §8]. Other `person_name_single` values keep the apostrophes as typed (REQ-01); their keys read them as above (BR-12). Letters are stored in Unicode composed form, runs of spaces become one space, and spaces and hyphens at either end are removed; Cyrillic forms get the same space and composition rules. Case, letters and the 1995 or 2026 spelling stay as typed. `free_text` is stored exactly as typed; `content` follows LOC-01 BR-20.
- **BR-3 Alphabet of a word.** A word is Latin when all its letters are Latin (including o', g' and the Latin letters of C-10 and C-11) and Cyrillic when all are Cyrillic (including the letters of C-9 and the Cyrillic letters of C-10). In a word that mixes them, if every letter of the smaller group is on the look-alike list (section 7), the word is rewritten in the larger group's alphabet and shown back in S1 for confirmation; otherwise, or when both groups are the same size, the save is refused with "Use one alphabet for each word" and the letters are marked. All words of one person name part must share an alphabet; words of a place text may differ. Digits, emoji and other alphabets follow the owner's validation (DPR-01 BR-7, ACC-01, REQ-01). `free_text` is never repaired.

**Conversion**

- **BR-4 What is converted.** LOC-02 converts only Uzbek, between the Uzbek Latin and Uzbek Cyrillic alphabets. Russian is never produced from Uzbek and never converted as Uzbek: Russian names and addresses of places are typed (ONB-02 BR-4, SHD-01 BR-4). The one exception is a person's name, whose single Cyrillic form serves uz-Cyrl and ru readers, so a Russian-spelled Cyrillic name is converted to Latin by the same rules (C-9). English is never converted; Karakalpak conversion arrives with LOC-04 (V1).
- **BR-5 Rules and modes.** Conversion applies the seeded rules C-1 to C-11 (section 7) in this order: protected tokens set aside (BR-20), exception entries (BR-21), 2026 letters read through LOC-01's orthography table (C-11), o' and g', the s'h separator, the combinations sh, ch, yo, yu, ya and ye, then single letters with their context rules. Name mode differs from content mode in three ways: ц gives "ts" everywhere; exception entries never apply (CFG-04 BR-24); and a word with a letter of C-10 leaves the whole part underivable, where content mode keeps such a word as written and lists it for the reviewer. A capital letter that becomes two letters takes one capital ("Ш" gives "Sh") unless the whole word is in capitals ("ШОҲ" gives "SHOH"). Latin output is in 1995 spelling with U+02BB and U+02BC.
- **BR-6 Determinism and round trip.** The same input, mode and table version always give the same output. A Cyrillic word converted to Latin and back returns unchanged unless it contains ъ before е, ё, ю or я, ь, ц, щ or ы, whose information the Latin form does not keep; a Latin word converted to Cyrillic and back returns unchanged unless it contains "ye" after a consonant with no exception entry. The test set holds round trips in both directions (BR-27).

**People's names**

- **BR-7 Deriving and confirming.** When a `person_name_dual` part is entered in one script, the other form is derived in name mode and shown in S1 before the save. The person, or the registrar at the desk, keeps it (`derived_confirmed`), edits it (`entered`), or for an underivable part types it or leaves it empty, which the owner records with the reason "letters not covered". A form derived where nobody sees it (imports, Latin-only channels, re-derivation) is `derived`. For citizens the Latin form is the document spelling (DPR-01 BR-6): a Latin form derived from Cyrillic stays a self-declared value until the desk records the document spelling (DPR-01 BR-12), and LOC-02 never treats a derived form as a document value. Previous surnames follow the same rules.
- **BR-8 Re-derivation.** When one form of a part changes, a `derived` or `derived_confirmed` other form is replaced by a new derivation marked `derived`, and the person's profile shows "Check your name in Cyrillic" (or "in Latin") until they keep or edit it. An `entered` other form is never overwritten; BR-9 re-checks it. Re-derivation sends no message: DPR-01's notice of a desk change covers it.
- **BR-9 Agreement.** The two forms of a part agree when they match at `spelling_variant` or better (BR-13). On a save that leaves them disagreeing the person sees "These two spellings look like different names" and may keep both; the part then carries `forms_differ`, which staff see in S2 and which clears when the forms agree again. The flag never blocks an action and never changes the identity level; a mismatch with the document is the desk's matter (DPR-01 BR-12).
- **BR-10 Showing a name.** A `person_name_dual` name is shown in one script: Latin when the reader's effective locale (LOC-01 BR-4; `staff_language` on staff surfaces) is uz-Latn or en, Cyrillic when it is uz-Cyrl or ru, and as LOC-04 sets for Karakalpak (V1). If any part to be shown lacks a form in that script, the whole name is shown in the other script: scripts are never mixed in one displayed name. Staff headers that identify a person show both forms, the reader's script first, with the S2 chips and previous surnames (DNR-09 BR-8, USR-01 BR-17). Order is Familiya Ism Otasining ismi on documents and identity headers and the given name in messages [03 §8], [00 §5.6 WR-9].
- **BR-11 Names in messages, documents and SMS.** A message, document or public card takes each name in the form of its own script: Cyrillic templates and documents the Cyrillic form, Latin ones the Latin form (documents per PUB-10 and LOC-01 BR-13). SMS in GSM-7 Latin (LOC-01 BR-12) take the Latin form with CFG-05's SMS-safe letters (CFG-05 BR-8); Cyrillic SMS (`sms_letters` `cyrillic`) take the Cyrillic form. A `person_name_single` value rendered in the other script is converted in name mode at that moment and never stored; an underivable value is rendered as typed.

**Matching**

- **BR-12 Comparison keys.** Every part of a `person_name_dual` or `person_name_single` value, every previous surname and every word of a `place_name` text has three keys, recomputed whenever the text or the tables change:
  - canonical key: the text in its own script, lower case, composed, apostrophes read as in BR-2, single spaces, and 2026 letters read as their 1995 letters through LOC-01's orthography table once it is approved;
  - script key: the canonical key in Latin letters (Cyrillic converted in name mode), with spaces and hyphens inside a part removed; sh, ch, o' and g' count as single letters;
  - variant keys: the script key after the rules V-1 to V-12 (section 7); one key, or two for each o' and for each yo after a consonant (V-1, V-6).

  Keys are internal: never shown, exported, logged or used outside matching (BR-28).
- **BR-13 Part levels.** Two name parts are at `exact` when their canonical keys are equal, at `script_variant` when their script keys are equal and at `spelling_variant` when a variant key of one equals a variant key of the other; otherwise they do not match. No rule may make two endings that mark sex equal (-ov and -ova, -ev and -eva, -ovich and -ovna, o'g'li and qizi) or remove a final vowel (Nodir and Nodira, Karim and Karima): relatives' names stay different, and the negative pairs of the test set enforce it (BR-27).
- **BR-14 Person levels and markers.** Comparing two people's names gives one level, strongest first:
  - `exact`, `script_variant` or `spelling_variant`: surnames and given names both match, at the weaker of the two part levels;
  - `previous_surname`: the given names match and the surname matches only through a previous surname of either side (DPR-01 BR-8), at any part level;
  - `partial`: exactly one of surname and given name matches, including through a previous surname, or the given name is only an initial (BR-16);
  - `none`: neither matches.

  The patronymic never changes the level: it is compared whole, never parsed [03 §8], [03 U10], and returns `agrees` (a match at `spelling_variant` or better), `differs` or `absent`. When surname and given name match only crosswise, the result carries `order_swapped`. Every result lists the rule codes applied, which S4 words for staff.
- **BR-15 What a level may decide.** A level is evidence for a person to weigh, never an identity decision: the PINFL or the document decides ([03 §8], [02 §8.4.2] invariant 6). No feature may, on a name level alone, change an identity level, merge or link accounts, attach an imported record, credit a donation or verify evidence, and `spelling_variant` and lower levels never pre-select a candidate on a staff screen. Features that read five levels (USR-02 BR-6, GMA-08 BR-10; GMA-04 BR-7 and BR-8 from V1) read `spelling_variant` as `script_variant`, the tolerance their rules already describe, until they adopt the sixth value (OQ-1). Consumers that need strict equality, such as ONB-04 BR-6's name check at acceptance, accept `exact` and `script_variant` only.
- **BR-16 Lines, initials and double surnames.** A name given as one line (a certificate transcription, an order list) is split into words; surname and given name are each matched against any word, the pairing with the best level wins, and a matched surname that is not the first word marks `order_swapped`. The words o'g'li and qizi, in either script and in their Russian spellings, are never taken as a surname or given name; the remaining words are compared with the patronymic as a whole. A single letter, with or without a full stop, is an initial: it matches a part whose variant key starts with the initial's variant key, and a name matched through an initial reaches `partial` at most, marked `initial_only`. A hyphenated surname also matches on either half, at `partial` at most.
- **BR-17 Searching for people.** A person search compares the query with candidates under BR-14 on whole name parts only, never on prefixes, so that names cannot be browsed letter by letter. Results come grouped Exact, Other script (`script_variant`), Spelling variant, Previous surname and, only where the consumer allows it, Partial; within a group an agreeing patronymic comes first, then the reader's alphabetical order (LOC-01 BR-14). The consumer sets minimum inputs, caps, purpose prompts and audit (USR-01 BR-10, DNR-01, OUT-02, ONB-04, USR-03).
- **BR-18 Places, terms and words.**
  - (a) Place names are split into words at spaces and hyphens and compared word by word after removing the place words of section 7, quotation marks, punctuation and the № sign; two names are the same when the remaining words match in order at `script_variant` or better. Owners use this for duplicates and uniqueness and decide whether it warns or blocks (CTR-01 BR-7, ONB-01 BR-6, ONB-03 BR-3, ONB-02 BR-4, SCH-01 BR-9).
  - (b) Searches over names of places and organisations and over admin lists match word prefixes of at least `loc.match.thing_prefix_min_letters` letters at any level, across the uz-Latn, uz-Cyrl and ru texts and the owner's aliases, ranked by level, then in the owner's order.
  - (c) Term lists (CFG-05 BR-11) and word checks (REQ-01 BR-21's patient-name check) compare words at `spelling_variant` or better after look-alike letters are read in the word's main alphabet, so that a swapped letter, an apostrophe form or the other script does not evade a list.

**Content and free text**

- **BR-19 Deriving content; hand edits win.** Editors of `content` and `place_name` texts offer "Derive Cyrillic" (uz-Latn to uz-Cyrl) and, where the owner allows, "Derive Latin" (uz-Cyrl to uz-Latn), in content mode; `place_name` texts are also derived on save when their uz-Cyrl text is empty, never into ru or en. A derived text is marked `derived` with LOC-01's status `unreviewed` or the owner's equivalent ("Converted automatically" in ONB-02 BR-4, the proofread step of CNT-01 BR-9); deriving never makes a text reviewed. A person's edit marks it `hand_edited`. When the source changes, a `derived` text is re-derived as `unreviewed`, since an approval given to the old source lapses as LOC-01 §5.4 makes approved texts `stale`; a `hand_edited` text is kept, marked "Check" (`stale`), and never overwritten (CFG-04 BR-4). Review-required texts (LOC-01 BR-23; PRA-01 BR-8, PRA-03 BR-6) publish only after review, however they were made.
- **BR-20 Protected tokens.** Content mode and view conversion copy unchanged: placeholders and LOC-03 tokens ({centre}, block and link markers), web and email addresses, @handles and /commands, numbers, dates and times, identifiers and codes ([03 §4] patterns, request and intent codes), blood-group notation (LOC-01 BR-18) and Latin words containing c, w or a C-10 letter. A derived text carries exactly its source's tokens, which the owner's import and publish checks verify (LOC-01 BR-24).
- **BR-21 Exception list.** Content mode first applies the exception list (section 7): stems with their converted form, longest first, so that suffixes follow ("litsey" gives "лицей" and "litseyda" "лицейда"); letter sequences for loanword endings ("nsiya", "ksiya" and "tsiya" give "нция", "кция" and "ция", so "stansiyasi" gives "станцияси"); and "keep" entries left as written. Entries never apply to names. From V1 CFG-04's approved script pairs edit this list (CFG-04 BR-24), which settles CFG-04 OQ-6: content only; until then the list is kept by file under BR-25.
- **BR-22 Fallback text and variables.** (a) When LOC-01 BR-4's fallback gives a uz-Cyrl reader uz-Latn text, the text is converted to Cyrillic in content mode at render; should a fallback chain ever give a uz-Latn reader uz-Cyrl text, it is converted to Latin; nothing is stored. (b) A variable takes, for a `person_name_dual` value, the form of the text's script; for a `place_name` value, the locale's text, converted under (a) when it falls back; for a `person_name_single` or `free_text` value, the BR-11 conversion; codes, numbers, handles and links stay unchanged. In a GSM-7 Latin Russian SMS a Russian value is romanised by CFG-05's table (CFG-05 BR-8), never by LOC-02.
- **BR-23 Manual view conversion.** Where an owner shows `free_text` or `person_name_single` text to a reader whose effective locale is uz-Latn or uz-Cyrl, it may offer "Show in Latin" or "Show in Cyrillic", which converts the words of the other script in content mode for that view; words already in the reader's script and protected tokens stay; "Show original" returns; nothing is saved over the original (DNR-09 edge 57).
- **BR-24 Automatic view conversion.** An owner may convert `free_text` for readers of an Uzbek locale automatically (REQ-04 BR-12 does). Only text with evidence of being Uzbek is converted: a text whose letters are at least `loc.translit.script_share_percent` Cyrillic and that contains ў, қ, ғ or ҳ and neither щ nor ы, or at least `loc.translit.marker_words_min_count` marker words (section 7); or a text at least that share Latin that contains o' or g' in any apostrophe form, or the same count of marker words. Converted text always carries "Converted automatically" and "Show original" (S3). Text without evidence, Russian, English and Russian written in Latin letters are shown as typed, with the BR-23 toggle.

**Configuration, quality and limits**

- **BR-25 Tables, versions and publication.** LOC-02's reference data (section 7) is one versioned configuration under CFG-03's `config_change`, maintained by `platform_admin` holders ([00 §4.6 M50]) through file export and import with row checks as in LOC-01 BR-24, and in S5. A `platform_admin` submits a draft; another, who made none of its rows, approves with step-up ([00 §4.7 SG-3, SG-4]; LOC-01 BR-25), and approval activates at once or at a set Asia/Tashkent time. Submission runs the test set on the draft and is refused unless positive pairs pass at `loc.match.test_set_min_pass_percent` or better and every negative pair passes; both people see the result with the failing pairs. Rows are refused with a reason when they make sex-marking endings equal (BR-13), map to a letter outside the target alphabet, duplicate or contradict another row, or contain markup, a formula character or a name from a user record. Without a second active `platform_admin`, submission shows "No second approver" and `super_admin` holders are told.
- **BR-26 Effects of a publication; rollback.** On activation every `derived` person-name form and every `derived` content or place text not yet approved whose conversion changes under the new version is re-derived (content as `unreviewed`), and every key is recomputed; `derived_confirmed`, `entered`, `hand_edited` and approved texts never change. Matching switches to the new keys only once recomputation has finished, so results never mix versions. Administrators receive a report of re-derived counts per class and owner (section 9). Any `platform_admin` may, with step-up, restore the version active just before as a protective action that another `platform_admin` then reviews; the restore re-derives and recomputes the same way. An approved change of LOC-01's orthography table counts as a publication for keys and derivation, and the test set runs on it.
- **BR-27 Test set.** The test set holds at least 300 positive pairs, each with its expected level and the rule it exercises, covering every C and V rule, every pitfall of [03 §8], previous surnames, swapped order, lines and initials, round trips (BR-6) and content conversions; and at least 100 negative pairs of name parts that must not match at any level: sex-marking endings, names that differ by a final vowel and different names the variant rules bring close. A positive pair passes at its expected level or a stronger one; a negative pair passes when the parts do not match. Pairs come from public name lists, invented names and the research examples, never from user records. The set runs on every submission, on every LOC-01 orthography change and every Monday at 03:00; a run below the threshold alerts administrators (section 9).
- **BR-28 Purpose limits.** Derived forms and keys are personal data of the same kind, basis, visibility and retention as their source field and are erased with it (ACC-06; PRV-04 from V1). They are never exported (an export carries only the forms its owner exports, never keys), never sent to analytics and never used to infer ethnicity, nationality, religion or language, to build an audience (NTF-05), to match donors to requests (RSP-01) or to judge eligibility; the script a name was typed in is not a language signal (LOC-01 BR-5). Conversion and matching run inside the platform: names and texts are never sent to an outside transliteration, translation or search service.

**Configurable parameters** (new names proposed for [02 §16] under [00 §5.5 RF-2], OQ-2; seeded at deployment; changed through `config_change` under BR-25; edited in CFG-04 from V1)

| Parameter | Default | Who can change |
|---|---|---|
| `loc.translit.script_share_percent` | 90 | `platform_admin` with a second approver (BR-25) |
| `loc.translit.marker_words_min_count` | 2 | Same |
| `loc.match.thing_prefix_min_letters` | 2 | Same |
| `loc.match.test_set_min_pass_percent` | 95 | Same, with the product owner's sign-off recorded on the change |

LOC-02 also reads LOC-01's `loc.fallback_chain.<locale>` and `loc.uz_latn.display_orthography` and DPR-01's `donor_profile.previous_surnames_max_count`; it changes none of them.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Latin form of a name part | Text | As the owner sets (DPR-01 BR-7) | BR-2, BR-3; letters per the owner | Personal data; visible as the owning field is |
| Cyrillic form of a name part | Text | As the owner sets; derived when derivable | BR-2, BR-3 | Same |
| Provenance of a form | `entered`, `derived`, `derived_confirmed` | System, per form of a `person_name_dual` part | Section 5.4 | Staff see the S2 chips; the person sees "Check your name" (BR-8) |
| Table version of a derived form | Version reference | System, for `derived` and `derived_confirmed` forms | — | Re-derivation and audit |
| `forms_differ` | Yes or no per part | System | BR-9 | Staff only |
| Comparison keys | Canonical, script and variant keys per part, previous surname and place word | System | BR-12 | Internal; never shown, exported or logged; erased with the field |
| Match result | Level (six values), markers (`order_swapped`, `initial_only`, patronymic `agrees`, `differs` or `absent`), rule codes | Computed per request | BR-14 | Not stored by LOC-02; a consumer may store the level with its decision (USR-02, GMA-08) |
| Content marker | `derived` or `hand_edited`, beside LOC-01's status | Per derived text | BR-19 | No personal data |
| View conversion | — | Never stored | BR-23, BR-24 | — |
| LOC-02 configuration version | Tables and lists of this section; `config_change` with maker, checker and test result | Yes | BR-25 to BR-27 | No personal data |
| Test run | Version, time, trigger, pass rates, failing pairs | Per run | BR-27 | No personal data; kept with the version |

**Reference data** (seeded at deployment by file; working values, (unverified) until the linguist review of OQ-4 [03 U9]; Uzbek appears with plain apostrophes under [00 §5.6 WR-3] and is stored with U+02BB and U+02BC).

Conversion rules:

| Code | Uzbek Cyrillic | Uzbek Latin | Rule |
|---|---|---|---|
| C-1 | а б в г д ж з и й к л м н о п р с т у ф х ч ш | a b v g d j z i y k l m n o p r s t u f x ch sh | Letter for letter in both directions |
| C-2 | ў ғ қ ҳ | o' g' q h | o' and g' are read before any other combination, so "Yo'ldosh" gives "Йўлдош", never ё |
| C-3 | е | ye or e | To Latin: "ye" at the start of a word, after a vowel and after ъ or ь ("Aliyev"), "e" elsewhere. To Cyrillic: "ye" gives е |
| C-4 | э | e | To Cyrillic: "e" at the start of a word or after a vowel gives э ("Ergash", "Эргаш"; "poeziya", "поэзия"), elsewhere е |
| C-5 | ё ю я | yo yu ya | Both directions, also after a consonant ("byuro", "бюро") |
| C-6 | ц | ts or s | Name mode: "ts" ("Цой", "Tsoy"). Content mode: "s" at the start of a word and after a consonant ("sirk"), "ts" after a vowel ("litsey"). Latin "ts" gives тс; ц comes only from an exception entry |
| C-7 | ъ | ' or nothing | Before е, ё, ю, я dropped, the vowel taking ye, yo, yu, ya ("obyekt"); elsewhere the tutuq ("ma'lumot"). Latin tutuq gives ъ, except in C-8 |
| C-8 | с followed by ҳ | s'h | The tutuq keeps s and h from reading as sh ("Is'hoq", "Исҳоқ"); Latin s'h gives сҳ |
| C-9 | ь; щ; ы | nothing; sh; i | Russian letters in names and loanwords: ь dropped ("Гульнора", "Gulnora"; "Илья", "Ilya"); щ gives "sh" and ы "i" (OQ-3); Latin never gives them back |
| C-10 | Karakalpak letters (ә ө ү ң) | Latin c, w and accented letters (á ó ú ı ń ǵ and others) | Not converted: a name part becomes underivable, content keeps the word; Karakalpak arrives with LOC-04 (V1) |
| C-11 | — | 2026 letters | Read as their 1995 letters through LOC-01's approved orthography table; until then treated as C-10. Output is always 1995 spelling |

Variant rules (keys only; applied in the order V-7, V-10, V-3, V-8, V-12, V-1, V-2, V-4, V-6, V-5, V-9, V-11, so that s'h is joined into sh before h becomes x):

| Code | Rule on the script key | Variant covered |
|---|---|---|
| V-1 | o' gives two keys, one with u and one with o | Russian spelling ў as у (Ўткир, Уткир); document Latin without the apostrophe [03 §8], [03 U10] |
| V-2 | g' becomes g | Russian spelling ғ as г; the dropped apostrophe |
| V-3 | kh becomes x, then h becomes x (never the h inside sh or ch) | Russian romanisation kh (Khorezm, Xorazm); ҳ written х in Russian (Шахрух) |
| V-4 | q becomes k | қ written к in Russian |
| V-5 | o becomes a | Russian vowel shift (Тошкент and Ташкент; Шоҳруҳ and Шахрух) |
| V-6 | ye becomes e; yo after a consonant gives a second key with e | е and э; Russian ё written е (Семёнов, Семенов) |
| V-7 | dzh and zh become j | Russian romanisation of ж |
| V-8 | ts and c become s | ц written several ways |
| V-9 | w becomes v | Romanised names |
| V-10 | The s'h separator joins s and h into sh; any other tutuq is dropped | Apostrophes dropped by documents and typists |
| V-11 | A doubled letter becomes one | Doubled letters in Russian spellings (Мухаммад, Мухамад) |
| V-12 | Accented and Karakalpak letters become their base letter (á a, ó o, ú u, ı i, ń n, ǵ g; ә а, ө о, ү у, ң н before conversion) | Letters not yet converted (C-10, C-11) |

Other lists:
- **Look-alike letters**: upper case А A, В B, Е E, К K, М M, Н H, О O, Р P, С C, Т T, Х X, У Y; lower case а a, е e, о o, р p, с c, у y, х x, к k. BOT-01 BR-28 keeps its own table for codes.
- **Exception list** (content mode only): stems such as litsey, sotsial, obyekt, subyekt, podyezd, inyeksiya with their Cyrillic forms; the sequences nsiya, ksiya and tsiya; "keep" entries. It grows through BR-25 and, from V1, CFG-04.
- **Place words**: viloyati, viloyat, tumani, tuman, shahri, shahar, ko'chasi, ko'cha, mahallasi, mahalla, MFY, kvartal, massiv, "son" after a number, the № sign; their Uzbek Cyrillic forms; Russian область, район, город, улица, махалля, квартал, массив.
- **Marker words** (BR-24): common Uzbek words absent from Russian and English, in both scripts, such as va, uchun, bilan, kerak, qon, bemor, iltimos, rahmat, shifoxona.
- **Patronymic words** (BR-16): o'g'li and qizi in both scripts and their Russian spellings угли, кизи.
- **Test set** (BR-27): at least 300 positive and 100 negative pairs with expected levels and rule codes.

Seeded data assumed at MVP: LOC-01's locales and fallback chains; LOC-01's orthography table, empty until the act's letters are published [03 U9]; CFG-03's `config_change`; CFG-05's SMS-safe letters and Russian romanisation table; the owners' field registrations of BR-1.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Latin name typed with one Cyrillic look-alike ("Sаrdor") | Rewritten as "Sardor" and shown back for confirmation (BR-3) |
| 2 | A word mixing a non-look-alike letter ("Sarдor") or equal counts of both alphabets | Refused with "Use one alphabet for each word", letters marked (BR-3) |
| 3 | Surname typed in Latin, given name in Cyrillic | Each part derives its own other form; the name is displayed in one script (BR-7, BR-10) |
| 4 | "Is'hoq" and "Ishoq" | "Исҳоқ" and "Ишоқ" derived; the two match at `spelling_variant` (C-8, V-10) |
| 5 | "Yo'ldosh" | "Йўлдош": o' is read before yo (C-2) |
| 6 | Russian-spelled Cyrillic name (Шахрух) whose document reads "Shohruh" | Derived Latin "Shaxrux" stays self-declared until the desk records "Shohruh"; the `entered` Cyrillic stays; the forms agree at `spelling_variant`, so no flag (BR-7 to BR-9) |
| 7 | Surname Цой | Name mode gives "Tsoy"; the person corrects it once if needed and it is never overwritten (C-6, BR-8) |
| 8 | Names with ь or ъ (Илья, Маъмур) | "Ilya", "Ma'mur"; the stored Cyrillic is shown to Cyrillic readers, never a back-conversion (C-7, C-9, BR-6) |
| 9 | Letters the tables do not cover: Karakalpak ("Ájiniyaz"), Latin c or w ("William"), 2026 letters before LOC-01's table | Stored as typed; the other form is typed or left empty with "letters not covered"; matched through V-12 (C-10, C-11, BR-7) |
| 10 | LOC-01 approves the orthography table | Counts as a publication: keys recomputed, 2026 letters derivable, test set run (BR-26) |
| 11 | All-capitals names from a legacy file ("KARIMOVA GULNORA") | Stored as given; derived forms in capitals; keys ignore case (BR-5, BR-12) |
| 12 | Patronymic "Akram qizi" against "Akramovna" | Never parsed; `differs`; the level is unchanged (BR-14) |
| 13 | A derived form edited into another name (Latin "Ali", Cyrillic "Вали") | Warning; saved with `forms_differ` for staff; nothing blocked (BR-9) |
| 14 | The desk changes the Latin form and the Cyrillic form was `entered` | Kept; agreement re-checked; `forms_differ` only if it fails (BR-8, BR-9) |
| 15 | The desk changes the Latin form and the Cyrillic form was `derived_confirmed` | Re-derived as `derived`; "Check your name in Cyrillic" on the profile (BR-8) |
| 16 | Surname changed at marriage | The old surname stays a previous surname with both forms (DPR-01 BR-8); certificates under it match at `previous_surname` (BR-14) |
| 17 | Siblings or spouses: Karimov and Karimova; Nodir and Nodira | Never a part match; at most `partial` through the other part (BR-13) |
| 18 | Certificate line "Gulnora Karimova Akram qizi" | Matched with `order_swapped`; "qizi" is never a given name (BR-16) |
| 19 | Certificate showing "Karimova G. A." | At most `partial`, marked `initial_only` (BR-16) |
| 20 | Double surname "Karimova-Toshmatova" | Each half compared, at most `partial` (BR-16) |
| 21 | Two different people at `spelling_variant` (Dono and Dana) | Both listed as candidates, none pre-selected; the PINFL or document decides (BR-15) |
| 22 | The registrar types the Russian spelling a donor dictates | Exact and other-script results first, then spelling variants (BR-17) |
| 23 | Someone types the first letters of a person's name ("Kar") | No prefix matching for people; the consumer asks for the full part (BR-17) |
| 24 | A place name typed in Cyrillic for a seeded Latin entry; "1-son" against "№1" | Same name after place words are removed (words split at spaces and hyphens); the owner warns or blocks (BR-18) |
| 25 | A Russian-spelled place query ("Чиланзар") | Finds "Chilonzor" entries through V-5 and prefixes (BR-18) |
| 26 | A blocked term disguised with a Cyrillic letter, another apostrophe or the other script | Caught after look-alike reading (BR-18) |
| 27 | Placeholders, links, handles, times or codes in content to derive | Copied unchanged; the derived text carries the same tokens (BR-20) |
| 28 | Loanwords in derived content ("operatsiya", "stansiyasi") | Exception sequences give "операция" and "станцияси"; words with unsupported letters are kept and listed for the reviewer (BR-21, BR-5) |
| 29 | A hand-edited derived text whose uz-Latn source changes | Kept and marked "Check"; derived texts without a hand edit, approved or not, are re-derived as `unreviewed` (BR-19) |
| 30 | One editor edits the uz-Cyrl text while another changes the uz-Latn | The first committed change wins ([02 §1.6] R-4); a hand edit is never overwritten (BR-19) |
| 31 | A uz-Cyrl reader reaches a catalogue key missing in uz-Cyrl | Its uz-Latn text is converted at render; nothing is stored (BR-22) |
| 32 | Free text in Russian, in English, or Russian in Latin letters ("srochno nuzhna krov") | No Uzbek evidence: shown as typed with the toggle (BR-24) |
| 33 | Uzbek written in Cyrillic without ў, қ, ғ, ҳ on a Russian keyboard | Converted only with enough marker words, otherwise shown as typed with the toggle (BR-24) |
| 34 | An automatic conversion misreads a loanword | "Show original" is always available; administrators add the word to the exception list through BR-25 (BR-21, BR-24) |
| 35 | A Cyrillic message or document for a name that has only a Latin form | The whole name in Latin, never a garbled conversion (BR-10, BR-11) |
| 36 | A table change that makes a negative pair match or drops positives below the threshold | Submission refused with the failing pairs (BR-25) |
| 37 | A faulty version found at night | One `platform_admin` restores the previous version with step-up; another reviews (BR-26) |
| 38 | Searches while a new version's keys are being recomputed | The previous version answers until recomputation ends; versions never mix (BR-26) |
| 39 | `account.deleted`, `account.merged`, `request.archived` | Forms and keys erased or recomputed with their fields; merged-away accounts are no longer found (section 5.4) |
| 40 | An administrator types a real person's name into "Try it" | Neither stored nor logged; the console reads no records (S5, BR-28) |
| 41 | A name entered offline at a mobile session (V1, SCH-07) | Derived and keyed when the record syncs; credits and messages follow the synced record ([00 §5.3 DP-8]) |
| 42 | "Abdu Rahmon" against "Abdurahmon" | `script_variant`: spaces and hyphens inside a part are removed in the script key (BR-12) |
| 43 | A name with digits or emoji ("Ali2") | Refused by the owner's validation (DPR-01 BR-7); LOC-02 is not reached |

**Offline and low-literacy.**
- **OL-1 No connection.** Stored names display from loaded screens; derivation and search need the platform, so an offline entry is derived on its next online save; the QR card (DPR-03) identifies a donor without a name search.
- **OL-2 No smartphone.** The registrar types the name from the document and reads the derived Cyrillic aloud for the donor to keep or correct; printouts use the document's script (BR-11); dependants' names are managed by proxies from V1 (DPR-09).
- **OL-3 Shared phone.** LOC-02 adds nothing to message content; names appear only where their owner shows them.
- **OL-4 Low literacy.** S1 shows one name per line with "Change"; a person who reads one script never needs to read the other and can keep the derived form; desk staff help.
- **OL-5 Language and script.** Names in either Uzbek script, 1995 and 2026 Latin and Karakalpak letters are accepted; derivation for Karakalpak arrives with LOC-04 (V1); SMS carry the GSM-7 Latin form unless Cyrillic was chosen.
- **OL-6 Data cost and slow networks.** Conversion and matching run on the platform and return text only; the derived form is a few characters on the same screen.

**Degraded connection and paper fallback** (desk steps that use LOC-02)

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Search a donor by name (DNR-01) | Results may be slow; exact and other-script groups come first | Not available; the signed QR payload identifies registered donors ([00 §5.3 DP-3]) | Daily donor log with the name copied from the identity document ([00 §5.3 DP-5]) | Back-entry types the document spelling; a record found to duplicate an account goes to SAF-03 and USR-02 by PINFL or document, never by name |
| Enter a name for a desk record | The derived form appears when the save is confirmed; otherwise "not saved" ([00 §5.3 DP-1]) | Not recorded at a fixed site; mobile sessions from V1 (SCH-07) derive on sync | Same daily log | Derived at back-entry and marked entered from paper ([00 §5.3 DP-6]) |
| Show a name in the staff language's script | Shown from the loaded record | The staff bot shows the given name in the staff language's script ([00 §5.3 DP-4]) | Watermarked printouts (PRV-02) | — |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Approval needed; reminder | LOC-02 draft submitted (BR-25) | Other `platform_admin` holders | `personal` | T | Admin Portal task; Telegram | At once; a reminder each working day at 09:00 while pending; version, rows changed and test result, never names |
| Decision | Draft approved, rejected with a comment, or activated | Maker | `personal` | T | Same | At once |
| No second approver | Submission with no other active `platform_admin` | `super_admin` holders | `personal` | T | Same | At once |
| Protective restore | BR-26 | Other `platform_admin` holders | `personal` | T | Same, with a review Task | At once |
| Publication report | Recomputation finished (BR-26) | `platform_admin` holders | `personal` | T | Admin Portal | Counts of re-derived forms per class and owner |
| Test regression | A run below the threshold (BR-27) | `platform_admin` holders | `personal` | T | Admin Portal task; Telegram | Once per run, with failing pair numbers |

LOC-02 sends nothing to donors, requesters, guests or centre staff: the "Check your name" cue is an in-app chip, and desk changes are notified by DPR-01. No message carries health content or counts against the contact budget (SHD-08); messages use the recipient's `staff_language` (LOC-01 BR-11); the [02 §15] cascades override them ([00 §5.1 MS-6]).

- **Calls:** LOC-01 (effective locale, orthography table, apostrophe rule, translation statuses, file route and approval flow), LOC-03 (texts and statuses), CFG-03 (`config_change`), CFG-05 (SMS-safe letters, Russian romanisation), ACC-05 (step-up), ACC-07 (M50 checks), NTF-01 (staff notices), PRV-03 (audit); from V1 CFG-04 (script pairs) and LOC-04 (Karakalpak).
- **Called by:** DPR-01, ACC-01, ACC-03, ACC-08, DNR-01, DNR-07, DNR-08, DNR-09, USR-01, USR-02, USR-03, ONB-01 to ONB-05, CTR-01, HOS-01, SHD-01, SHD-03, REQ-01, REQ-04, PUB-03, APT-01, NTF-03 (variables), LOC-01 (fallback conversion), CFG-02, CFG-05, CFG-07, CNT-01, CNT-02, PRA-01, PRA-03, GMA-01, GMA-03, GMA-08, GAM-01, GAM-06, OUT-01, SCH-01, BOT-01; from V1 ACC-04, DPR-09, GMA-04, RPT-03, ELG-03, DRV-07, DRV-08, CNT-03, GRW-06, SCH-07; V2 BOT-06, PUB-09.

## 10. Permissions and privacy

- **Rights.** LOC-02 grants nothing. Name forms are seen and changed only through their owner: the holder on their own profile ([00 §4.1] rule 9; DPR-01), `centre_registrar` at the desk (DPR-01 BR-12), corrections through ACC-06 and merges through USR-02 ([00 §4.6 M43]). Keys are seen by nobody. Match levels and S4 explanations appear only on staff screens that show the level: USR-01 ([00 §4.6 M42]), USR-02 (M43), DNR-01 and DNR-08 for the roles of M15, GMA-08 for the evidence reviewer. LOC-02's tables: `platform_admin` full with a second approver; `centre_physician`, `centre_admin`, `super_admin` and `compliance_officer` read ([00 §4.6 M50]); "Try it" is open to M50 holders and stores nothing.
- **Legal basis ([00 §5.4 LC-8]).** Names and their derived forms are ordinary personal data. On accounts and profiles they rest on ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01) with the platform operator as operator (`OD-14` default); in centre records (desk confirmations, imports) on the centre's donor record under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Arts. 12, 17, with the centre as operator (`OD-14`). A patient's name on a request sits in a health context: conversion and matching keep REQ-01's centre-only visibility and PRV-05's basis and never move it to another surface (Health Law 265-I Art. 45). Derived forms and keys serve only the purpose of their source field (ZRU-547 Art. 31); LOC-02 processes no health data of its own and transfers nothing to third parties (BR-28).
- **Retention.** Forms, provenance, flags and keys last as long as their source field and are erased with it: at `account.deleted` (ACC-06), at `request.archived` for patient names (REQ-01), and on PRV-04's schedule from V1. Configuration versions and test runs hold no personal data and are kept; "Try it" inputs are never kept.
- **Audit (PRV-03).** Every `config_change` transition with maker, checker, file name and test result; imports and exports; protective restores; each publication's re-derivation counts. Provenance changes are written to the owner's field history (DPR-01). Searches and comparisons are audited by the features that run them (USR-01, DNR-01, USR-02, GMA-08).

## 11. Localization and regional notes

- **Script is a choice.** uz-Latn is the default and uz-Cyrl a personal choice, never inferred from the region, the phone or the alphabet a name was typed in (LOC-01 BR-5) [03 §8]. Russian readers see the Cyrillic form of a person's name, English readers the Latin form.
- **The pitfalls of [03 §8] map to rules.** ш and ч against s'h (C-1, C-8); ў and ғ with their apostrophe glyphs (C-2, BR-2); х against ҳ and Russian kh (C-1, C-2, V-3); е and э, ye and e (C-3, C-4, V-6); ц as s or ts (C-6, V-8); ъ as the tutuq (C-7).
- **Russian spellings and document Latin.** Vowel shifts (Тошкент and Ташкент), у for ў, х for ҳ, к for қ, г for ғ and dropped apostrophes [03 U10] are folded by V-1 to V-5 and V-10; they help search and never decide identity [03 §8].
- **Revised alphabet.** Names in the 2026 letters are accepted as typed and read through LOC-01's orthography table once it is approved [03 U9]; derived Latin stays in 1995 spelling (OQ-5); LOC-01 BR-21's display switch never rewrites a person's name.
- **Karakalpak.** Its letters (á, ó, ú, ı, ń, ǵ and the Cyrillic ә, ө, ү, ң) are accepted in names and folded by V-12; their conversion arrives with LOC-04 (V1) [03 §8], [03 U9].
- **Name patterns.** Familiya Ism Otasining ismi on documents and identity headers, the given name in messages; surnames take the sex-marked endings -ov or -ova and -ev or -eva, which never fold (BR-13); patronymics in Russian (-ovich, -ovna) or Uzbek style (o'g'li, qizi) are optional free text, never parsed [03 §8], [03 U10].
- **Places.** Region, district and mahalla names come from SHD-01's reviewed seeds [03 §3]; LOC-02 only prefills SHD-01's uz-Cyrl for review and never derives Russian; landmarks (mo'ljal) are searchable in either script, and quarters (kvartal, massiv) are matched by their number and name, the generic word being a place word [03 §7], [03 U8].
- **SMS.** The Latin form with plain apostrophes in GSM-7; the Cyrillic form only when `sms_letters` is `cyrillic` [03 §5], [00 §5.1 MS-4].
- **Time.** Scheduled test runs and timed activations use Asia/Tashkent ([00 §5.6 WR-7]).

## 12. Analytics and success metrics

Events carry no name, form, key, typed input, account or chat identifier:
- `translit_pair_shown` (owner, direction) and `translit_pair_result` (kept, edited, typed, left empty);
- `translit_repair` (repaired, refused) and `translit_forms_differ` (set, cleared);
- `translit_content_derived` (owner, direction) and `translit_content_reviewed` (approved unchanged, edited);
- `name_match` (consumer, level, markers);
- `view_conversion` (surface, automatic or manual, "Show original" used);
- `translit_version` (transition, re-derived counts) and `translit_test_run` (trigger, pass rates).

KPIs: G1 to G5 of section 2; the share of person searches with no result in USR-01 and DNR-01, split by the query's script, to find missing variant rules; the share of S1 edits per C rule, to find weak conversions; the "Show original" rate per owner surface.

## 13. Acceptance criteria

1. **AC-1 (BR-2)** Given "O`tkir", "O‘tkir" and "O'tkir" typed as a given name, when each is saved, then o' is stored as U+02BB and the three compare at `exact`; given request instructions typed with a backtick, then they are stored with the backtick.
2. **AC-2 (BR-3; edges 1, 2)** Given "Sаrdor" with a Cyrillic а, when the field is left, then S1 shows "Sardor" for confirmation; given "Sarдor", or a word with two letters of each alphabet, then the save is refused with "Use one alphabet for each word".
3. **AC-3 (BR-5; C-1, C-2; edge 5)** Given Latin "Shohruh", "Yo'ldosh" and "Mashhura", when derived, then the Cyrillic forms are "Шоҳруҳ", "Йўлдош" and "Машҳура".
4. **AC-4 (C-3, C-4, BR-6)** Given "Ergash", "Yelena" and "Aliyev", when derived, then the Cyrillic forms are "Эргаш", "Елена" and "Алиев", and converting them back gives "Ergash", "Yelena" and "Aliyev".
5. **AC-5 (C-6; edge 7)** Given "Цой" in a name, when converted, then name mode gives "Tsoy"; given "цирк" and "лицей" in content, then content mode gives "sirk" and "litsey".
6. **AC-6 (C-7 to C-9; edges 4, 8)** Given "Маъмур", "Исҳоқ", "Гульнора" and "Илья", when converted, then the Latin forms are "Ma'mur" (U+02BC), "Is'hoq", "Gulnora" and "Ilya", and "Is'hoq" converts back to "Исҳоқ".
7. **AC-7 (BR-6)** Given any test-set Cyrillic word without ъ before е, ё, ю or я, ь, ц, щ or ы, when converted to Latin and back, then it is unchanged; the same input, mode and version twice give the same output.
8. **AC-8 (BR-7; C-10; edge 9)** Given "Ájiniyaz" or "William", when typed, then no Cyrillic form is derived, S1 shows "Type it in Cyrillic (optional)", and leaving it empty records "letters not covered".
9. **AC-9 (BR-7)** Given a derived form in S1, when the donor keeps it, then it is `derived_confirmed`, and when they edit it, then it is `entered`; given a DNR-07 row with only a Cyrillic name, when imported, then its Latin form is `derived`.
10. **AC-10 (BR-8, BR-9; edges 6, 14, 15)** Given "Shoxrux" with a `derived_confirmed` "Шохрух", when the registrar records "Shohruh", then the Cyrillic form becomes "Шоҳруҳ", `derived`, and the profile shows "Check your name in Cyrillic"; given instead an `entered` "Шахрух", then it is kept and no `forms_differ` is set.
11. **AC-11 (BR-9; edge 13)** Given Latin "Ali" and a Cyrillic form edited to "Вали", when saved, then the warning shows, "Keep both" saves, staff see "Spellings differ" and no action is blocked.
12. **AC-12 (BR-10; edge 35)** Given a surname with both forms and a given name with only a Latin form, when a ru reader views the name, then the whole name is in Latin; a staff member working in uz-Cyrl sees both forms, Cyrillic first, with "Transliterated" on `derived` forms.
13. **AC-13 (BR-11, BR-22)** Given a uz-Cyrl reminder and an SMS with `sms_letters` `latin`, when both are sent, then the bot message uses the Cyrillic given name and the SMS the Latin form with a plain apostrophe; given the address name "Gulnora" in a uz-Cyrl message, then "Гулнора" is rendered and the stored name is unchanged.
14. **AC-14 (BR-12, BR-13)** Given the pairs "Шоҳруҳ" and "Shohruh", "Шахрух" and "Shohruh", "Уткир" and "O'tkir", "OTKIR" and "O'tkir", "SHOHRUH" and "Shohruh", when compared, then the part levels are `script_variant`, `spelling_variant`, `spelling_variant`, `spelling_variant` and `exact`.
15. **AC-15 (BR-13; edge 17)** Given "Karimov" and "Karimova", "Nodir" and "Nodira", "Akramovich" and "Akramovna", when compared, then no pair matches at any level.
16. **AC-16 (BR-14; edge 16)** Given "Toshmatova Gulnora" with the previous surname "Karimova", when compared with "Каримова Гулнора", then the level is `previous_surname`; with "Karimova Dilnoza", then `partial`.
17. **AC-17 (BR-14, BR-16; edges 12, 18, 19)** Given the line "Gulnora Karimova Akram qizi" against "Karimova Gulnora Akramovna", when compared, then the level is `exact` with `order_swapped` and the patronymic `differs`, and "qizi" is never taken as a given name; given "Karimova G. A.", then `partial` with `initial_only`.
18. **AC-18 (BR-16; edge 20)** Given "Karimova-Toshmatova Gulnora" against "Karimova Gulnora", when compared, then the level is `partial`.
19. **AC-19 (BR-15; edge 21)** Given two candidates at `spelling_variant` on a DNR-01 search, when the results show, then neither is pre-selected and no identity level, link or merge follows from the match; USR-02 shows the result as `script_variant` until OQ-1 is settled.
20. **AC-20 (BR-17; edges 22, 23)** Given accounts named "Shohruh Karimov", "Шоҳруҳ Каримов" and "Shaxrux Karimov" and one matching only through a previous surname, when "Shohruh Karimov" is searched, then the groups are Exact, Other script, Spelling variant, Previous surname in that order; the query "Kar" lists no person.
21. **AC-21 (BR-18 (a); edge 24)** Given the CTR-01 entry "Toshkent shahar 1-son klinik shifoxonasi" and a new entry "Тошкент шаҳар №1 клиник шифохонаси" in the same region, when the new entry is saved, then the names are the same and CTR-01's duplicate check fires.
22. **AC-22 (BR-18 (b); edge 25)** Given the query "Чиланзар", when searched in APT-01, then it lists the "Chilonzor" entries; a single letter searches nothing.
23. **AC-23 (BR-18 (c); edge 26)** Given CFG-05's blocked term "transport pul", when a maker types it with a Cyrillic а or in Cyrillic letters, then it is caught.
24. **AC-24 (BR-19; edges 29, 30)** Given a derived uz-Cyrl reason text, when its uz-Latn changes, then it is re-derived as `unreviewed`; given an approved one without a hand edit, then it is also re-derived as `unreviewed`; given a hand-edited one, then it is kept and marked "Check"; of two simultaneous edits the first committed wins and a hand edit is never overwritten.
25. **AC-25 (BR-20, BR-21; edges 27, 28)** Given "{centre} stansiyasida operatsiya @SaxiyQahramon 10:00", when "Derive Cyrillic" runs, then the result is "{centre} станциясида операция @SaxiyQahramon 10:00" with the same tokens as the source; the exception list is never applied to a name.
26. **AC-26 (BR-22 (a); edge 31)** Given a uz-Cyrl reader and a catalogue key missing in uz-Cyrl, when the screen renders, then its uz-Latn text renders in Cyrillic and nothing is stored.
27. **AC-27 (BR-23, BR-24; edges 32, 33)** Given the instructions "Qon kerak, bemor 3-bo'limda" and a uz-Cyrl reader, when the public page opens, then the text shows as "Қон керак, бемор 3-бўлимда" with "Converted automatically" and "Show original"; given "srochno nuzhna krov", then a uz-Cyrl reader sees it as typed with "Show in Cyrillic"; given "Срочно нужна кровь", then a uz-Latn reader sees it as typed with "Show in Latin".
28. **AC-28 (BR-4, BR-19)** Given a centre's ru name, when saved, then no Uzbek text is derived from it and it is never converted; given an empty uz-Cyrl name, then it is derived from uz-Latn and tagged "Converted automatically".
29. **AC-29 (BR-25; edge 36)** Given a draft row dropping a final a, when imported, then it is refused as making sex-marking endings equal; given a draft whose positive pairs pass at 94% or whose one negative pair matches, then submission is refused with the failing pairs.
30. **AC-30 (BR-25)** Given administrator A's submission, when approval is attempted, then A cannot approve and B's approval with step-up activates it; with no other active `platform_admin`, "No second approver" shows and `super_admin` holders are told.
31. **AC-31 (BR-26; edges 37, 38)** Given an activated version that changes C-6, when recomputation runs, then `derived` forms are re-derived, `entered` and `derived_confirmed` forms are unchanged, searches use the previous version until recomputation ends, and the report reaches administrators; a protective restore by one administrator creates a review Task for another.
32. **AC-32 (BR-26, BR-27; edge 10)** Given LOC-01's orthography table, when it is approved, then keys are recomputed and the test set runs; given the Monday 03:00 run, when positives fall below the threshold, then administrators are alerted with the failing pairs.
33. **AC-33 (BR-28, G5; edge 40)** Given a day of analytics events, exports and logs, when they are inspected, then no name, derived form, key or "Try it" input appears in them, and NTF-05, RSP-01 and RUL-02 receive no LOC-02 key or script.
34. **AC-34 (section 5.4; edge 39)** Given an account, when `account.deleted` is reached, then the forms and keys of its names are erased; given `request.archived`, then the patient name's keys are gone; given `account.merged`, then searches find only the surviving account.
35. **AC-35 (BR-1, BR-12; edges 3, 11, 42)** Given a field outside the BR-1 register, when text is saved and searched, then it is shown as typed, never converted and matched only at `exact`; given a surname typed in Latin and a given name in Cyrillic, when saved, then each part derives its own other form and the name displays in one script; given "KARIMOVA" from a legacy file, when imported, then its Cyrillic form is "КАРИМОВА" and it matches "Karimova" at `exact`; given "Abdu Rahmon" and "Abdurahmon", when compared, then the level is `script_variant`.
36. **AC-36 (BR-23, BR-24, BR-25; edges 34, 41)** Given an automatically converted text, when the reader taps "Show original", then the text exactly as typed appears and "Show converted" returns the conversion; an exception entry for the misread word takes effect only after BR-25's approval; given a mobile-session record entered offline (V1, SCH-07), when it syncs, then its names are derived and keyed, and no derived form or key exists before the sync.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of name forms and keys in accounts and in centre records | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Forms follow their field's operator; no LOC-02 rule depends on it |
| [03 U9] | 2026 letters, Karakalpak letters and the conversion rules | 2026 letters accepted as typed and read through LOC-01's table once approved; seeded C and V rules | Product owner with a linguist; legal for the act | Reference data under BR-25 |
| [03 U10] | Patronymic styles; apostrophes dropped in document Latin | Patronymics never parsed; V-1, V-2 and V-10 | Product owner | Variant rules |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | USR-02 BR-6, GMA-08 BR-10 and GMA-04 BR-7 and BR-8 list five levels; should they adopt `spelling_variant`? | Yes, and GMA-08 accepts it as it accepts `script_variant`; until then BR-15's reading applies | Lead product manager with the owners of those PRDs |
| OQ-2 | Add the `loc.translit.*` and `loc.match.*` parameters to [02 §16], and "script form", "transliteration" and "name match level" to [00 §2.11] and [00 §2.13], under [00 §1.5]? | Yes, with LOC-01 OQ-5 | Lead product manager |
| OQ-3 | Russian letters in names: щ as "sh" or "shch", ы as "i", ц as "ts" | "sh", "i" and "ts", checked against a sample of ID cards at the pilot desks before go-live | Product owner with RBTC registrars |
| OQ-4 | Who reviews the seeded tables and builds the test set? | A contracted Uzbek linguist with two registrars of the pilot centres, before go-live, alongside LOC-01 OQ-4 | Product owner |
| OQ-5 | Derive Latin in 2026 spelling once LOC-01 switches the display? | No: 1995 until identity documents print the 2026 letters, then derive in 2026 and keep folding both | Product owner with legal |
| OQ-6 | Typo (edit-distance) tolerance or a "close spelling" group for place pickers | None at MVP; decide for V1 from three months of no-result searches in APT-01 and REQ-01 | Product owner |
| OQ-7 | Further variant rules: e for i (Эргаш, Иргаш), ya for o (Гулом, Гулям), e for a (Muhammad, Mukhammed) | Not at launch; each added only with test-set evidence that negatives stay at 100% | Product owner with the linguist |
| OQ-8 | Automatic view conversion on staff surfaces | Manual toggle only (DNR-09 edge 57); automatic only where an owner asks, as REQ-04 BR-12 does | Product owner |
| OQ-9 | Does the registrar keep a derived Cyrillic form by saving the desk record, or by an explicit tick? | By saving with S1 visible (`derived_confirmed`), to keep desk work fast | Product owner with the DNR-01 owner |

Settled here for neighbouring PRDs: CFG-04 OQ-6 (approved script pairs feed content conversion only, BR-21); LOC-01 BR-4's conversion of fallback text (BR-22); LOC-01 BR-20's designated name, address and landmark fields (BR-1, BR-2); USR-01 G2's test set (BR-27).
