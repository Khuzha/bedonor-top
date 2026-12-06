const DOCS = A.docs_dir
const RESEARCH = DOCS + '/research'
const FOUND = DOCS + '/foundations'
const TEMPLATE = DOCS + '/PRD-TEMPLATE.md'
const CTX = '/private/tmp/claude-501/-Users-st-projects-bedonor/442ea0e1-8df0-4d3e-88be-0ecd632c596f/scratchpad/ctx'
const FEATURES = A.features            // this portal's features, in dependency order
const ALL = A.all_features             // all 226 features (compact)
const AREAS = A.areas                  // this portal's areas
const PORTAL = A.portal_entry          // {portal_code, portal, dir, area_codes}
const byId = Object.fromEntries(ALL.map(f => [f.id, f]))
const ctxFile = f => CTX + '/features/' + f.id + '.md'
const areaCtx = a => CTX + '/areas/' + a.area_code + '.md'

const CONTEXT = [
  'PRODUCT CONTEXT: "Bedonor" is a planned national blood-donation platform for Uzbekistan with three top-level sites:',
  '(1) the Donor and Recipient Portal (DON: public web/mobile site plus Telegram bot): donors register, check eligibility, find centres, book and record donations, earn recognition; recipients (patients or relatives) post blood requests;',
  '(2) the Blood Center Portal (BCP): blood transfusion centres/stations and hospital blood banks moderate requests, manage schedules, donors, donations, deferrals, stock and outreach;',
  '(3) the Admin Portal (ADM): the platform operator manages centres, users, moderation, gamification, reference data, content, notifications, analytics and compliance;',
  'plus Platform (PLT, cross-cutting) capabilities: accounts and identity, shared domain objects, hospitals, notifications, localization, privacy, trust and safety, public pages, rules engine.',
  'The owner will implement features one by one with an AI coding agent directly from these PRDs, so every PRD must be self-contained and precise: what the feature is, how it works step by step, business rules, data, edge cases and how business logic handles each, notifications, permissions, acceptance criteria. ARCHITECTURE IS OUT OF SCOPE: no tech stack, database schemas, API designs or infrastructure. Data fields, states and rules are in scope.',
  'Local realities: Uzbek (Latin and Cyrillic), Russian, English; Telegram is the dominant messenger; phone numbers +998; identity via PINFL/OneID/MyID; replacement donation (relatives bringing donors for a patient) is common in hospitals; the law on donation grants donor benefits and the honorary (Faxriy) donor title; Regulation 2556 holds the medical rules; the Personal Data Law ZRU-547 requires localisation and consent; Health Law 265-I Article 45 protects medical confidentiality.',
].join(' ')

const STANDARDS = [
  'WRITING STANDARDS FOR EVERY PRD:',
  '1. Follow the template ' + TEMPLATE + ' exactly: same 14 numbered sections, same headings, same order, metadata table first. 2000-4000 words of substance; no placeholders, no "TBD" without a recommended default.',
  '2. Reuse the shared vocabulary exactly: terms, personas and role names from ' + FOUND + '/00-glossary-and-roles.md; rule values and dotted parameter names from ' + FOUND + '/01-domain-rules.md; state names and transitions from ' + FOUND + '/02-lifecycles.md; legal references, region names, identity and phone formats from ' + FOUND + '/03-uzbekistan-context.md; policy unknowns from ' + FOUND + '/04-open-decisions-register.md (cite the OD- row and the default it assumes instead of guessing). Do not restate those documents; cite them by their section numbers and add only feature-specific rules. The three large documents (00, 01, 02) are 20-50k words each: read the foundation extract named in your task first, then grep the full documents for anything it lacks and read only the matching section; never read them end to end.',
  '3. Refer to other features ONLY by their ID (for example REQ-01); never invent IDs that are not in the feature index below; never duplicate another feature\'s scope, point to it instead.',
  '4. Be concrete and decisive: exact fields with types, required flags, validation and limits; defaults; who may do what; what each role sees; what happens in every edge case (concurrency, duplicates, timing and timezone, missing or stale data, abuse and fraud, offline or Telegram-only users, partial failures, regional and language cases, under-age or deferred users, centre closures, legal constraints). Business rules are numbered BR-1, BR-2... and testable; configurable parameters are listed in a table (name, default, who can change). Acceptance criteria are Given/When/Then and cover every business rule and edge case.',
  '5. Donor-and-recipient (DON) PRDs include a channel matrix table in section 5.5 (web, Telegram bot, Telegram mini app, SMS, desk: what works where at this priority) and an "Offline and low-literacy" note in section 8. Blood-centre (BCP) PRDs include a "Degraded connection and paper fallback" row group in section 8. All PRDs state the sensitivity class of each outbound message in section 9 and the legal basis of personal or medical data in section 10, using the conventions in 00-glossary-and-roles.md Part D.',
  '6. Where a fact is unverified or depends on a Ministry decision, say so and name the decision owner. Where an MVP feature needs configuration whose editor ships later, say which seeded data it assumes.',
  '7. Plain Markdown only: headings, paragraphs, bullet and numbered lists, tables, bold, inline code, fenced code blocks for Given/When/Then if useful. No raw HTML, no task lists, no images.',
].join('\n')

const INDEX = ALL.map(f => f.id + ' | ' + f.name + ' | ' + f.portal_code + '/' + f.area_code + ' | ' + f.priority + ' | deps: ' + (f.depends_on.join(', ') || '-') + ' | ' + f.summary).join('\n')
const CONSTANT = CONTEXT + '\n\n' + STANDARDS + '\n\nFEATURE INDEX (all 226 features: ID | name | portal/area | priority | dependencies | summary):\n' + INDEX + '\n\n'

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    file_path: { type: 'string' },
    word_count: { type: 'number' },
    states_used: { type: 'array', items: { type: 'string' } },
    parameters_used: { type: 'array', items: { type: 'string' } },
    open_questions: { type: 'number' },
  },
  required: ['file_path', 'word_count', 'open_questions'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    file_path: { type: 'string' },
    issues_found: { type: 'array', items: { type: 'object', properties: {
      severity: { type: 'string', enum: ['high', 'medium', 'low'] },
      section: { type: 'string' },
      problem: { type: 'string' },
    }, required: ['severity', 'section', 'problem'] } },
    fixes_applied: { type: 'array', items: { type: 'string' } },
    edge_cases_added: { type: 'number' },
    word_count: { type: 'number' },
    residual_concerns: { type: 'array', items: { type: 'string' } },
  },
  required: ['file_path', 'issues_found', 'fixes_applied', 'edge_cases_added', 'word_count', 'residual_concerns'],
}
const AREA_SCHEMA = {
  type: 'object',
  properties: {
    readme_path: { type: 'string' },
    files_checked: { type: 'number' },
    fixes_applied: { type: 'array', items: { type: 'string' } },
    cross_area_issues: { type: 'array', items: { type: 'object', properties: {
      files: { type: 'array', items: { type: 'string' } },
      problem: { type: 'string' },
      proposed_fix: { type: 'string' },
    }, required: ['files', 'problem', 'proposed_fix'] } },
    coverage_gaps: { type: 'array', items: { type: 'string' } },
    overlaps: { type: 'array', items: { type: 'string' } },
  },
  required: ['readme_path', 'files_checked', 'fixes_applied', 'cross_area_issues', 'coverage_gaps', 'overlaps'],
}

const depFiles = f => f.depends_on.map(id => byId[id] ? id + ': ' + byId[id].file_path : id).join('\n')

const writePrompt = f => CONSTANT +
  'YOUR TASK: write the Product Requirement Document for feature ' + f.id + ' — ' + f.name + '.\n' +
  'Portal: ' + f.portal + ' (' + f.portal_code + '). Area: ' + f.area + ' (' + f.area_code + '). Priority: ' + f.priority + '.\n' +
  'Inventory summary: ' + f.summary + '\n' +
  'Depends on: ' + (f.depends_on.join(', ') || 'none') + '. Related (features that depend on this one): ' + (f.related.join(', ') || 'none') + '.\n' +
  'Supporting research reports to read: ' + (f.research_refs.map(r => RESEARCH + '/' + r + '.md').join(', ') || 'none') + '.\n' +
  'Dependency PRD files (read the ones that already exist; skip missing ones):\n' + (depFiles(f) || 'none') + '\n\n' +
  'BEFORE WRITING read, in this order: (a) the template; (b) the foundation extract for this feature at ' + ctxFile(f) + ' — the sections of the five foundation documents that concern this feature (vocabulary, personas, roles and their permission rows, shared conventions, rule values, lifecycle states and timers, open decisions, Uzbekistan context); when you need a term, state, parameter, role or rule that it does not contain, grep the full documents in ' + FOUND + ' and read only the matching section; (c) the research reports listed; (d) the existing dependency PRDs. Then write the PRD to ' + f.file_path + ' (overwrite if it exists). Cite the foundation documents by their own section numbers, never the extract. Return file_path, word_count, the lifecycle states you used, the rule parameters you cited, and the number of open questions.'

const fixPrompt = f => CONSTANT +
  'YOUR TASK: you are a fresh-eyes ADVERSARIAL REVIEWER (senior product manager, blood-centre operations director and QA lead in one) for the PRD at ' + f.file_path + ' (feature ' + f.id + ' — ' + f.name + ', ' + f.portal_code + '/' + f.area_code + ', priority ' + f.priority + '). A developer will implement the feature from this document alone, so find what is WRONG, MISSING, VAGUE or CONTRADICTORY, then FIX THE FILE IN PLACE.\n' +
  'Read: the PRD; the template; the foundation extract for this feature at ' + ctxFile(f) + ' (the relevant sections of the five foundation documents; grep the full documents in ' + FOUND + ' for anything it lacks and read only the matching section, never the whole file); the dependency PRDs that exist:\n' + (depFiles(f) || 'none') + '\n' +
  'Check at least: every template section present and substantive; main, alternative and unhappy flows for every role; states and transitions identical to 02-lifecycles.md; rule values and parameter names identical to 01-domain-rules.md; role names identical to 00-glossary-and-roles.md; business rules numbered, precise, testable, with configurable parameters tabled; data table complete (type, required, validation, PII/medical flag, visibility); edge cases exhaustive (add the missing ones with their handling); notifications with trigger, recipient, channel, sensitivity class, timing and throttling; permissions, consent, legal basis, retention and audit events; localization (uz-Latn/uz-Cyrl/ru/en, +998, Asia/Tashkent); DON channel matrix or BCP paper fallback as required; acceptance criteria covering every business rule and edge case; no overlap or contradiction with neighbouring features in the index; no architecture content; open questions with recommended defaults and OD- references where relevant.\n' +
  'Then rewrite ' + f.file_path + ' with all fixes applied (keep the template structure, keep bare feature IDs, plain Markdown). Return the issues you found (severity, section, problem), the fixes applied, how many edge cases you added, the new word count, and residual concerns you could not resolve.'

// ---------------- Write -> Review-and-fix, per feature, gated on same-portal dependencies ----------------
// A feature's writer starts only after the writers of its dependencies in this portal have finished, so the
// dependency PRDs exist when it reads them. Cross-portal dependencies are written by the other portal runs.
const gate = {}
for (const f of FEATURES) { let res; const p = new Promise(r => { res = r }); gate[f.id] = { p, res } }
const results = {}
let done = 0
const runs = FEATURES.map(f => (async () => {
  const deps = f.depends_on.filter(d => gate[d])
  if (deps.length) await Promise.all(deps.map(d => gate[d].p))
  let w = null
  try { w = await agent(writePrompt(f), { label: 'write:' + f.id, phase: 'Write', schema: WRITE_SCHEMA, model: 'opus', effort: 'max' }) }
  catch (e) { log('write failed: ' + f.id + ' — ' + String(e && e.message || e).slice(0, 160)) }
  gate[f.id].res(w)
  let x = null
  if (w) {
    try { x = await agent(fixPrompt(f), { label: 'fix:' + f.id, phase: 'Review and fix', schema: FIX_SCHEMA, model: 'opus', effort: 'max' }) }
    catch (e) { log('fix failed: ' + f.id + ' — ' + String(e && e.message || e).slice(0, 160)) }
  }
  done++
  log(f.id + ' done (' + done + '/' + FEATURES.length + ')' + (w ? '' : ' [WRITE FAILED]') + (w && !x ? ' [REVIEW FAILED]' : ''))
  results[f.id] = { written: w, fixed: x }
})())
await Promise.all(runs)

const summary = FEATURES.map(f => {
  const r = results[f.id]
  return { id: f.id, file: f.file_path, written: !!(r && r.written), fixed: !!(r && r.fixed), words: r && r.fixed ? r.fixed.word_count : (r && r.written ? r.written.word_count : 0), issues: r && r.fixed ? r.fixed.issues_found.length : null, residual: r && r.fixed ? r.fixed.residual_concerns : [] }
})
const failed = summary.filter(s => !s.written).map(s => s.id)
const unreviewed = summary.filter(s => s.written && !s.fixed).map(s => s.id)
log('PRDs: ' + (summary.length - failed.length) + '/' + FEATURES.length + ' written' + (failed.length ? '; FAILED: ' + failed.join(', ') : '') + (unreviewed.length ? '; not reviewed: ' + unreviewed.join(', ') : ''))

// ---------------- Areas: consistency + overview ----------------
phase('Areas')
const areaResults = (await parallel(AREAS.map(a => () => agent(
  CONSTANT +
  'YOUR TASK: you are the consistency editor and overview author for the area "' + a.area + '" (' + a.area_code + ') of the ' + a.portal + '. Area description: ' + a.description + '\n' +
  'The PRD files of this area (you may edit ONLY these files; read anything else you need):\n' + a.feature_ids.map(id => byId[id] ? '- ' + id + ' — ' + byId[id].name + ': ' + byId[id].file_path : '- ' + id).join('\n') + '\n\n' +
  'Step 1: read all of them fully, plus the area foundation extract at ' + areaCtx(a) + ' (the sections of the foundation documents that concern this area; grep the full documents in ' + FOUND + ' for anything it lacks and read only the matching section, never the whole file). Fix IN PLACE every inconsistency across the area: state names and transitions that differ from 02-lifecycles.md or between PRDs; rule values or parameter names that differ from 01-domain-rules.md or between PRDs; role names that disagree; notifications one PRD sends that the counterpart never receives; the same field defined differently; duplicated scope (keep it in the owning feature, leave a reference by ID elsewhere); contradictory edge-case handling; references to feature IDs that do not exist in the index. Keep the template structure.\n' +
  'Step 2: write the area overview to ' + a.dir + '/README.md (700-1200 words, plain Markdown) with: title "' + a.area + ' — Overview"; purpose (who uses it, why it matters); a table of the area\'s features (ID | Feature | Priority | One-sentence summary | Depends on); "How the pieces fit together" (the end-to-end flow across these features and the shared lifecycles they use); key business rules shared by the area; cross-area dependencies by feature ID; suggested implementation order for the area with a one-line reason. Reference features only by ID.\n' +
  'Return: readme_path, files_checked, fixes_applied (one line each), cross_area_issues (problems requiring edits in other areas, with files and a proposed fix; do not edit those files), coverage_gaps (capabilities the research or inventory implies but no PRD covers) and overlaps.',
  { label: 'area:' + a.area_code, phase: 'Areas', schema: AREA_SCHEMA, model: 'opus', effort: 'max' }
)))).filter(Boolean)
log('Areas done: ' + areaResults.length + '/' + AREAS.length + '; fixes: ' + areaResults.reduce((n, r) => n + r.fixes_applied.length, 0) + '; cross-area issues: ' + areaResults.reduce((n, r) => n + r.cross_area_issues.length, 0))

// ---------------- Portal overview ----------------
phase('Portal')
const portal = await agent(
  CONSTANT +
  'YOUR TASK: write the PORTAL OVERVIEW page for the ' + PORTAL.portal + ' (' + PORTAL.portal_code + '). Read the area overview files: ' + AREAS.map(a => a.dir + '/README.md').join(', ') + ' and, as needed, ' + FOUND + '/04-open-decisions-register.md and ' + FOUND + '/05-feature-inventory.md (do not read the other foundation documents end to end; grep them if you need a definition). Write ' + PORTAL.dir + '/README.md (900-1500 words, plain Markdown) with: title "' + PORTAL.portal + ' — Overview"; who uses this portal and its goals; a table of areas (Code | Area | Purpose | Features | of which MVP); the primary user journeys through this portal end-to-end (numbered, each step referencing feature IDs); cross-portal interactions (what this portal sends to or receives from the other portals, by feature ID); the recommended implementation sequence by release (MVP core, rest of MVP, V1, V2) with feature IDs. Reference features only by ID. Return readme_path, files_checked, fixes_applied (empty), cross_area_issues (empty), coverage_gaps and overlaps you noticed across the portal.',
  { label: 'portal:' + PORTAL.portal_code, phase: 'Portal', schema: AREA_SCHEMA, model: 'opus', effort: 'max' }
)

return {
  portal: PORTAL.portal_code,
  prds: summary,
  failed,
  unreviewed,
  areas: areaResults.map(r => ({ readme: r.readme_path, files: r.files_checked, fixes: r.fixes_applied.length, cross_area_issues: r.cross_area_issues, gaps: r.coverage_gaps, overlaps: r.overlaps })),
  portal_overview: portal ? { readme: portal.readme_path, gaps: portal.coverage_gaps, overlaps: portal.overlaps } : null,
}
