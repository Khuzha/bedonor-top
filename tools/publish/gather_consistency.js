// Build the input for the consistency workflow from the four PRD workflow journals and the lint report.
//
//   node gather_consistency.js [session-workflows-dir]
//     -> writes bedonor-consistency.workflow.js (meta + const A + consistency-workflow-body.js) and consistency-input.json
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const S = __dirname
const DOCS = path.resolve(__dirname, '..', '..', 'docs')
const W = process.argv[2] || '/Users/st/.claude/projects/-Users-st-projects-bedonor/442ea0e1-8df0-4d3e-88be-0ecd632c596f/subagents/workflows'
const RUNS = { PLT: 'wf_6f9438e9-d93', DON: 'wf_6cfe07c4-801', BCP: 'wf_5c3e9384-39f', ADM: 'wf_3b34f2c6-f26' }
const plan = JSON.parse(fs.readFileSync(DOCS + '/prd/plan.json', 'utf8'))
const byId = Object.fromEntries(plan.features.map(f => [f.id, f]))
const byFile = Object.fromEntries(plan.features.map(f => [f.file_path, f]))
const areaByDir = Object.fromEntries(plan.areas.map(a => [a.dir, a]))
const idIn = s => { const m = String(s || '').match(/(?<![\w-])([A-Z]{3}-\d{2})(?![\w-])/); return m ? m[1] : null }

// 1. lint
execFileSync('node', [path.join(S, 'lint_prds.js'), '--json', path.join(S, 'lint-report.json')], { stdio: 'ignore' })
const lint = JSON.parse(fs.readFileSync(path.join(S, 'lint-report.json'), 'utf8'))

// 2. journals (last result per key wins)
const results = []
for (const [portal, run] of Object.entries(RUNS)) {
  const file = W + '/' + run + '/journal.jsonl'
  if (!fs.existsSync(file)) { console.error('no journal for', portal); continue }
  const byKey = {}
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue
    let o; try { o = JSON.parse(line) } catch (e) { continue }
    if (o.type === 'result' && o.result) byKey[o.key] = o.result
  }
  for (const r of Object.values(byKey)) results.push({ portal, r })
}

const issues = {}   // feature id -> [{kind, text}]
const counterparts = {}
const add = (id, kind, text, files) => {
  if (!byId[id]) return
  ;(issues[id] = issues[id] || []).push({ kind, text })
  for (const f of files || []) { const fid = byFile[f] ? byFile[f].id : idIn(path.basename(f)); if (fid && fid !== id && byId[fid]) (counterparts[id] = counterparts[id] || new Set()).add(byId[fid].file_path) }
}
const notes = { gaps: [], overlaps: [], residual: [], portal_gaps: [] }
let nFix = 0, nArea = 0, nPortal = 0
for (const { portal, r } of results) {
  if (r.residual_concerns && r.file_path) {               // fix-stage result
    nFix++
    const id = byFile[r.file_path] ? byFile[r.file_path].id : idIn(path.basename(r.file_path))
    if (id && r.residual_concerns.length) { notes.residual.push({ id, concerns: r.residual_concerns }); for (const c of r.residual_concerns) add(id, 'reviewer residual concern', c) }
  } else if (r.cross_area_issues && r.readme_path) {       // area or portal result
    const dir = path.dirname(r.readme_path)
    const area = areaByDir[dir]
    if (area) {
      nArea++
      for (const x of r.cross_area_issues) {
        const targets = new Set()
        for (const f of x.files || []) { const fid = byFile[f] ? byFile[f].id : idIn(path.basename(f)); if (fid) targets.add(fid) }
        for (const t of targets) add(t, 'cross-area issue from area ' + area.area_code, x.problem + ' PROPOSED FIX: ' + x.proposed_fix, x.files)
      }
      if (r.coverage_gaps && r.coverage_gaps.length) notes.gaps.push({ area: area.area_code, items: r.coverage_gaps })
      if (r.overlaps && r.overlaps.length) notes.overlaps.push({ area: area.area_code, items: r.overlaps })
    } else {
      nPortal++
      if (r.coverage_gaps && r.coverage_gaps.length) notes.portal_gaps.push({ portal, items: r.coverage_gaps })
      if (r.overlaps && r.overlaps.length) notes.overlaps.push({ area: portal + ' (portal)', items: r.overlaps })
    }
  }
}
for (const l of lint) {
  if (l.missing) continue
  for (const e of l.errors) add(l.id, 'lint error', e)
  for (const w of l.warnings) add(l.id, 'lint warning', w)
}

const CTX = S + '/ctx'
const jobs = Object.entries(issues).map(([id, list]) => ({ id, file: byId[id].file_path, area_code: byId[id].area_code, portal_code: byId[id].portal_code, ctx: CTX + '/features/' + id + '.md', issues: list, counterparts: [...(counterparts[id] || [])] }))
jobs.sort((a, b) => a.id.localeCompare(b.id))
const INDEX = plan.features.map(f => f.id + ' | ' + f.name + ' | ' + f.portal_code + '/' + f.area_code + ' | ' + f.priority + ' | deps: ' + (f.depends_on.join(', ') || '-') + ' | ' + f.summary).join('\n')
const A = { docs_dir: DOCS, ctx_dir: CTX, jobs, notes, index: INDEX }
const meta = `export const meta = {
  name: 'bedonor-consistency',
  description: 'Apply cross-area, reviewer and lint findings to the PRDs that need them, then write the review notes and backlog candidates page',
  phases: [
    { title: 'Fix files', detail: 'one agent per PRD with open findings' },
    { title: 'Review notes', detail: 'coverage gaps, overlaps, residual concerns, declined fixes' },
  ],
}

`
fs.writeFileSync(S + '/bedonor-consistency.workflow.js', meta + 'const A = ' + JSON.stringify(A) + '\n' + fs.readFileSync(S + '/consistency-workflow-body.js', 'utf8'))
fs.writeFileSync(S + '/consistency-input.json', JSON.stringify(A, null, 1))
const missing = lint.filter(l => l.missing).map(l => l.id)
console.log('journal results:', results.length, '| fix results:', nFix, '| area results:', nArea, '| portal results:', nPortal)
console.log('jobs:', jobs.length, '| issues:', jobs.reduce((n, j) => n + j.issues.length, 0), '| gaps:', notes.gaps.reduce((n, g) => n + g.items.length, 0), '| overlaps:', notes.overlaps.reduce((n, g) => n + g.items.length, 0), '| residual:', notes.residual.length)
console.log('PRDs missing on disk:', missing.length, missing.join(' '))
