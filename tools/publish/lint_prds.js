// Mechanical checks over every PRD file that exists: template structure, metadata versus plan.json,
// numbered business rules and their coverage by acceptance criteria, portal-specific sections,
// dangling feature IDs, unknown foundation citations, parameter names not defined in the foundations.
//
//   node lint_prds.js [--json out.json] [--only ID,ID]
const fs = require('fs')
const path = require('path')

const DOCS = require('path').resolve(__dirname, '..', '..', 'docs')
const F = DOCS + '/foundations'
const plan = JSON.parse(fs.readFileSync(DOCS + '/prd/plan.json', 'utf8'))
const byId = Object.fromEntries(plan.features.map(f => [f.id, f]))
const areaCodes = new Set(plan.areas.map(a => a.area_code))
const args = process.argv.slice(2)
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null }
const only = opt('--only') ? new Set(opt('--only').split(',')) : null

const TEMPLATE_H2 = fs.readFileSync(DOCS + '/PRD-TEMPLATE.md', 'utf8').split('\n').filter(l => /^## /.test(l)).map(l => l.replace(/^## /, '').trim())

// Foundation section numbers and parameter names
const foundationSections = {}
const foundationParams = new Set()
const DOTTED = /`([a-z][a-z0-9_]*(?:\.[a-z0-9_]+)+)`/g
for (const [code, file] of [['00', '00-glossary-and-roles.md'], ['01', '01-domain-rules.md'], ['02', '02-lifecycles.md'], ['03', '03-uzbekistan-context.md'], ['04', '04-open-decisions-register.md'], ['05', '05-feature-inventory.md']]) {
  const text = fs.readFileSync(F + '/' + file, 'utf8')
  const nums = new Set()
  for (const l of text.split('\n')) { const m = l.match(/^#{2,4} (\d+(?:\.\d+)*)\.?\s/); if (m) nums.add(m[1]) }
  foundationSections[code] = nums
  for (const m of text.matchAll(DOTTED)) foundationParams.add(m[1])
}

function sectionsOf(lines) {
  // returns { h1, meta: {field: value}, h2: [{title, lines}] }
  const h1 = (lines.find(l => /^# /.test(l)) || '').replace(/^# /, '').trim()
  const meta = {}
  for (const l of lines.slice(0, 30)) { const m = l.match(/^\|\s*([^|]+?)\s*\|\s*(.*?)\s*\|\s*$/); if (m && !/^-+$/.test(m[1]) && m[1] !== 'Field') meta[m[1]] = m[2] }
  const h2 = []
  let cur = null
  for (const l of lines) {
    const m = l.match(/^## (.*)/)
    if (m) { cur = { title: m[1].trim(), lines: [] }; h2.push(cur); continue }
    if (cur) cur.lines.push(l)
  }
  return { h1, meta, h2 }
}
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const splitIds = s => (s || '').split(/[,;]\s*|\s+and\s+/).map(x => x.replace(/[`*]/g, '').trim()).filter(x => /^[A-Z]{3}-\d{2}$/.test(x))

const report = []
for (const f of plan.features) {
  if (only && !only.has(f.id)) continue
  if (!fs.existsSync(f.file_path)) { report.push({ id: f.id, file: f.file_path, missing: true, errors: ['file missing'], warnings: [], info: {} }); continue }
  const text = fs.readFileSync(f.file_path, 'utf8')
  const lines = text.split('\n')
  const { h1, meta, h2 } = sectionsOf(lines)
  const errors = [], warnings = [], info = {}
  info.words = text.split(/\s+/).filter(Boolean).length

  // 1. title and metadata
  if (!h1.startsWith(f.id + ' ')) errors.push('H1 does not start with the feature ID: "' + h1.slice(0, 60) + '"')
  if ((meta['Feature ID'] || '').replace(/`/g, '') !== f.id) errors.push('metadata Feature ID is "' + meta['Feature ID'] + '"')
  const prio = (meta['Priority'] || '').replace(/[`*]/g, '').trim()
  if (prio !== f.priority) errors.push('metadata Priority "' + prio + '" differs from plan "' + f.priority + '"')
  const deps = splitIds(meta['Depends on'])
  const want = [...f.depends_on].sort()
  if (deps.slice().sort().join(',') !== want.join(',')) warnings.push('metadata Depends on [' + deps.join(', ') + '] differs from plan [' + want.join(', ') + ']')

  // 2. template sections
  const titles = h2.map(s => norm(s.title))
  const expected = TEMPLATE_H2.map(norm)
  if (titles.length !== expected.length || titles.some((t, i) => t !== expected[i])) {
    const missing = expected.filter(e => !titles.includes(e))
    const extra = titles.filter(t => !expected.includes(t))
    errors.push('H2 sections differ from template' + (missing.length ? '; missing: ' + missing.join(' | ') : '') + (extra.length ? '; extra: ' + extra.join(' | ') : '') + (titles.length === expected.length && !missing.length && !extra.length ? '; order differs' : ''))
  }
  const sec = n => { const s = h2.find(x => norm(x.title).startsWith(String(n) + ' ')); return s ? s.lines.join('\n') : '' }
  for (const n of [1, 5, 6, 7, 8, 9, 10, 13]) if (sec(n).split(/\s+/).filter(Boolean).length < 40) errors.push('section ' + n + ' has under 40 words')

  // 3. business rules and acceptance criteria
  const s6 = sec(6), s13 = sec(13)
  const brDefs = [...new Set([...s6.matchAll(/\bBR-(\d+)\b/g)].map(m => +m[1]))].sort((a, b) => a - b)
  if (brDefs.length < 5) errors.push('only ' + brDefs.length + ' business rules (BR-n) in section 6')
  const gaps = brDefs.filter((n, i) => n !== i + 1)
  if (brDefs.length && gaps.length) warnings.push('BR numbering not consecutive from 1: ' + brDefs.join(','))
  const brInAc = new Set([...s13.matchAll(/\bBR-(\d+)\b/g)].map(m => +m[1]))
  const uncovered = brDefs.filter(n => !brInAc.has(n))
  if (brDefs.length && uncovered.length > Math.ceil(brDefs.length * 0.3)) warnings.push('business rules not referenced in acceptance criteria: BR-' + uncovered.join(', BR-'))
  // acceptance criteria are either Given/When/Then prose or a table with Given | When | Then columns (one row per AC)
  const acRows = (s13.match(/^\|\s*AC[- ]?\d+/gm) || []).length
  const givens = Math.max((s13.match(/\bGiven\b/g) || []).length, acRows)
  if (givens < 5) errors.push('only ' + givens + ' acceptance criteria (Given/When/Then lines or AC rows) in section 13')
  if (!/\|\s*(Parameter|Name)\s*\|/i.test(s6)) warnings.push('no parameter table in section 6')

  // 4. portal-specific requirements
  if (f.portal_code === 'DON' && !(/\|[^\n]*Telegram/i.test(sec(5)) && /SMS/i.test(sec(5)))) errors.push('DON PRD lacks a channel matrix table (Telegram/SMS) in section 5')
  if (f.portal_code === 'DON' && !/low.literacy|offline/i.test(sec(8))) warnings.push('DON PRD lacks an offline / low-literacy note in section 8')
  if (f.portal_code === 'BCP' && !/paper/i.test(sec(8))) errors.push('BCP PRD lacks a paper-fallback row group in section 8')
  if (!/sensitivit|class/i.test(sec(9))) warnings.push('section 9 does not state message sensitivity classes')
  if (!/legal basis/i.test(sec(10))) warnings.push('section 10 does not state a legal basis')

  // 5. references
  const idRefs = new Set([...text.matchAll(/(?<![\w-])([A-Z]{3})-(\d{2})(?![\w-])/g)].map(m => m[1] + '-' + m[2]))
  const unknownIds = [...idRefs].filter(id => areaCodes.has(id.slice(0, 3)) && !byId[id])
  if (unknownIds.length) errors.push('references to feature IDs that do not exist: ' + unknownIds.join(', '))
  const cites = [...text.matchAll(/\[(0[0-5]) §(\d+(?:\.\d+)*)/g)]
  const badCites = [...new Set(cites.filter(m => !foundationSections[m[1]].has(m[2])).map(m => '[' + m[1] + ' §' + m[2] + ']'))]
  if (badCites.length) warnings.push('citations to foundation sections that do not exist: ' + badCites.join(' '))
  info.citations = cites.length
  const params = [...new Set([...text.matchAll(DOTTED)].map(m => m[1]))]
  const newParams = params.filter(p => !foundationParams.has(p))
  info.parameters = params.length
  if (newParams.length) info.parameters_not_in_foundations = newParams
  if (/<(br|p|div|span|table|tr|td|th|ul|ol|li|a|b|i|u|strong|em|code|pre|h[1-6]|img|hr|sup|sub)(\s[^>]*)?\/?>/i.test(text.replace(/`[^`]*`/g, ''))) warnings.push('raw HTML tags present')
  if (/^\s*[-*] \[[ xX]\]/m.test(text)) warnings.push('task-list syntax present')
  if (info.words < 1800) warnings.push('under 1800 words')
  report.push({ id: f.id, file: f.file_path, errors, warnings, info })
}

const present = report.filter(r => !r.missing)
const withErr = present.filter(r => r.errors.length)
const withWarn = present.filter(r => !r.errors.length && r.warnings.length)
console.log('PRDs present:', present.length, '/', report.length, '| with errors:', withErr.length, '| warnings only:', withWarn.length, '| clean:', present.length - withErr.length - withWarn.length)
for (const r of present) {
  if (!r.errors.length && !r.warnings.length) continue
  console.log('\n' + r.id + ' (' + r.info.words + ' words)')
  for (const e of r.errors) console.log('  ERROR   ' + e)
  for (const w of r.warnings) console.log('  warning ' + w)
}
const out = opt('--json')
if (out) fs.writeFileSync(out, JSON.stringify(report, null, 1))
