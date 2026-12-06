const DOCS = A.docs_dir
const FOUND = DOCS + '/foundations'
const CTX = A.ctx_dir                 // per-feature foundation extracts
const JOBS = A.jobs                   // [{id, file, area_code, portal_code, ctx, issues: [{kind, text}], counterparts: [file]}]
const NOTES = A.notes                 // {gaps: [{area, items}], overlaps: [{area, items}], residual: [{id, concerns}], portal_gaps: [...]}
const INDEX = A.index                 // compact feature index text
const TEMPLATE = DOCS + '/PRD-TEMPLATE.md'

const FIX_SCHEMA = {
  type: 'object',
  properties: {
    file_path: { type: 'string' },
    fixes_applied: { type: 'array', items: { type: 'string' } },
    declined: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, reason: { type: 'string' } }, required: ['issue', 'reason'] } },
    word_count: { type: 'number' },
  },
  required: ['file_path', 'fixes_applied', 'declined', 'word_count'],
}
const NOTES_SCHEMA = { type: 'object', properties: { file_path: { type: 'string' }, sections: { type: 'array', items: { type: 'string' } }, candidate_features: { type: 'number' } }, required: ['file_path', 'sections', 'candidate_features'] }

const COMMON = 'CONTEXT: Bedonor is a planned national blood-donation platform for Uzbekistan (donor and recipient portal DON, blood centre portal BCP, admin portal ADM, cross-cutting platform PLT). Each feature has a PRD in Markdown following ' + TEMPLATE + ' (14 numbered sections, metadata table first). PRDs cite the foundation documents in ' + FOUND + ' by section (for example [02 §7.1]) and reuse their vocabulary, role keys, dotted parameter names and lifecycle state names exactly; they refer to other features only by ID. Architecture is out of scope. Plain Markdown only; no raw HTML; no task lists. The foundation documents are 20-50k words each: read the foundation extract named in the task first, then grep the full documents for anything it lacks; never read them end to end.\n\nFEATURE INDEX (ID | name | portal/area | priority | dependencies | summary):\n' + INDEX + '\n\n'

phase('Fix files')
let done = 0
const results = await parallel(JOBS.map(j => () => agent(
  COMMON +
  'YOUR TASK: you are the consistency editor for the PRD at ' + j.file + ' (feature ' + j.id + ', ' + j.portal_code + '/' + j.area_code + '). Apply the fixes below IN PLACE, keeping the template structure and everything that is already right. Foundation extract for this feature: ' + j.ctx + '.\n' +
  'Counterpart PRDs you may need to read (do NOT edit them): ' + (j.counterparts.length ? j.counterparts.join(', ') : 'none') + '.\n\n' +
  'ISSUES TO RESOLVE (each from a reviewer, an area editor of a neighbouring area, or the mechanical lint):\n' + j.issues.map((x, i) => (i + 1) + '. [' + x.kind + '] ' + x.text).join('\n') + '\n\n' +
  'RULES: (1) Metadata "Priority" must be exactly MVP, V1 or V2 as in the index; move any qualification ("X from V1") into section 2 goals and non-goals. (2) Metadata "Depends on" must list exactly the dependencies in the index. (3) Section 6 must number business rules BR-1..BR-n consecutively and hold a parameter table (Parameter | Default | Who can change) even if it only lists the parameters cited from the foundations. (4) Section 13 must cover every business rule with Given/When/Then criteria (prose or an AC table). (5) DON PRDs need a channel matrix table in section 5 and an offline and low-literacy note in section 8; BCP PRDs need a degraded-connection and paper-fallback row group in section 8; section 9 states sensitivity classes; section 10 states the legal basis. (6) Never cite a foundation section or a feature ID that does not exist; fix the citation or remove it. (7) When a cross-area issue proposes a change you judge wrong after reading the counterpart, decline it with a one-sentence reason instead of applying it. (8) Do not shorten substantive content; do not add architecture.\n' +
  'Return file_path, fixes_applied (one line each), declined (issue and reason) and the new word count.',
  { label: 'fix:' + j.id, phase: 'Fix files', schema: FIX_SCHEMA, model: 'opus', effort: 'high' }
).then(r => { done++; log(j.id + ' fixed (' + done + '/' + JOBS.length + ')'); return r }).catch(e => { log('fix failed: ' + j.id + ' — ' + String(e && e.message || e).slice(0, 120)); return null })))

const fixed = results.filter(Boolean)
const declined = fixed.flatMap(r => r.declined.map(d => ({ file: r.file_path, ...d })))
log('files fixed: ' + fixed.length + '/' + JOBS.length + '; fixes: ' + fixed.reduce((n, r) => n + r.fixes_applied.length, 0) + '; declined: ' + declined.length)

phase('Review notes')
const notes = await agent(
  COMMON +
  'YOUR TASK: write ' + FOUND + '/06-review-notes.md, a foundation document titled "06 Review notes and backlog candidates" (plain Markdown, 1500-3000 words) that records what the PRD reviews surfaced, so the product owner can decide on each item. Inputs (JSON below): coverage gaps reported by the 36 area editors and 4 portal editors (capabilities the research or inventory implies but no PRD covers), overlaps they found between features, residual concerns the adversarial reviewers could not resolve inside a PRD, and cross-area fixes that the consistency editors declined with their reasons.\n' +
  'Structure: metadata table (Document, Status "Draft for the product owner", Date 24 October 2026, Owner); "How to use this document"; 1. Candidate features (deduplicated table: candidate ID CF-nn | proposed name | what it covers | source areas | nearest existing feature IDs | suggested priority | recommendation: new feature, fold into an existing PRD, or out of scope) — merge duplicates, drop anything an existing feature already covers (check the index), and keep only genuine gaps; 2. Overlaps (table: features | overlap | resolution applied or proposed); 3. Residual concerns by portal (table: feature ID | concern | owner to decide | suggested default); 4. Declined cross-area fixes (table: file | proposed fix | reason declined | what to do instead); 5. Suggested next revision of the inventory (which candidates would become features, with IDs continuing each area\'s numbering). Refer to features only by ID.\n' +
  'INPUT JSON:\n' + JSON.stringify({ gaps: NOTES.gaps, overlaps: NOTES.overlaps, residual: NOTES.residual, portal_gaps: NOTES.portal_gaps, declined }, null, 1) + '\n' +
  'Return file_path, the list of section headings written and the number of candidate features.',
  { label: 'review-notes', phase: 'Review notes', schema: NOTES_SCHEMA, model: 'opus', effort: 'high' }
).catch(e => { log('review notes failed: ' + String(e && e.message || e).slice(0, 120)); return null })

return { fixed: fixed.length, jobs: JOBS.length, fixes: fixed.reduce((n, r) => n + r.fixes_applied.length, 0), declined, notes, failed: JOBS.filter((j, i) => !results[i]).map(j => j.id) }
