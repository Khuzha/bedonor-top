// Build per-feature and per-area "foundation extracts": the sections of the five foundation
// documents that concern one feature (or one area), so PRD-writing agents do not have to read
// ~140k words of foundations end to end.
//
//   node gen_context.js            -> ctx/features/<ID>.md, ctx/areas/<AREA>.md, ctx/index.json
const fs = require('fs')
const path = require('path')

const DOCS = require('path').resolve(__dirname, '..', '..', 'docs')
const F = DOCS + '/foundations'
const OUT = path.join(__dirname, 'ctx')
const plan = JSON.parse(fs.readFileSync(DOCS + '/prd/plan.json', 'utf8'))
const byId = Object.fromEntries(plan.features.map(f => [f.id, f]))
const FEATURE_ID = /\b[A-Z]{3}-\d{2}\b/g

const DOC = {
  g: '00-glossary-and-roles.md',
  r: '01-domain-rules.md',
  l: '02-lifecycles.md',
  u: '03-uzbekistan-context.md',
  o: '04-open-decisions-register.md',
}

// Glossary subsections (Part A) that an area always needs in full; other rows come in by mention.
const GLOSS = {
  ACC: ['2.13', '2.12'], SHD: [], HOS: ['2.7'], NTF: ['2.11'], LOC: ['2.16', '2.1'], PRV: ['2.12'], SAF: ['2.14'], PUB: ['2.16', '2.2'], RUL: ['2.5', '2.15'],
  DPR: ['2.1', '2.3'], REQ: ['2.2', '2.4'], RSP: ['2.2', '2.6'], APT: ['2.6'], ELG: ['2.5'], LCY: ['2.1', '2.11'], GAM: ['2.9'], GRW: ['2.10'], BOT: ['2.11'],
  ONB: ['2.7', '2.13'], SCH: ['2.6', '2.7'], MOD: ['2.2', '2.14'], DNR: ['2.3', '2.5'], DEF: ['2.5'], OUT: ['2.8', '2.11'], STK: ['2.8', '2.3'], DRV: ['2.10'], RPT: ['2.16', '2.3'],
  CTR: ['2.7'], USR: ['2.13', '2.1'], CFG: ['2.15'], GMA: ['2.9'], CNT: ['2.11', '2.16'], TRS: ['2.14'], PRA: ['2.12'], ANA: ['2.16'], OPS: ['2.16', '2.15'],
}
const PERSONAS = { DON: ['3.3', '3.4', '3.5', '3.6'], BCP: ['3.7', '3.8', '3.9', '3.10'], ADM: ['3.11', '3.12'], PLT: [] }

// ---------------------------------------------------------------- parsing helpers
const readLines = n => fs.readFileSync(F + '/' + n, 'utf8').split('\n')
const wc = lines => lines.join('\n').split(/\s+/).filter(Boolean).length

function parseTree(lines) {
  const root = { level: 0, title: '', head: null, body: [], children: [] }
  const stack = [root]
  for (const l of lines) {
    const m = l.match(/^(#{1,4}) (.*)/)
    if (m) {
      const node = { level: m[1].length, title: m[2], head: l, body: [], children: [] }
      while (stack[stack.length - 1].level >= node.level) stack.pop()
      stack[stack.length - 1].children.push(node)
      stack.push(node)
    } else stack[stack.length - 1].body.push(l)
  }
  return root
}
const num = node => (node.title.match(/^(\d+(?:\.\d+)*)\.?\s/) || [])[1] || null
const flat = node => [node.head, ...node.body, ...node.children.flatMap(flat)].filter(x => x !== null)
const text = node => flat(node).join('\n')
const own = node => [node.head, ...node.body].filter(x => x !== null)   // heading + intro, no children
const all = root => { const out = []; const walk = n => { out.push(n); n.children.forEach(walk) }; walk(root); return out }
const find = (root, n) => all(root).find(x => num(x) === n) || null
const byTitle = (root, t) => all(root).find(x => x.title === t) || null

const expandRanges = s => s.replace(/([A-Z]{3})-(\d{2})\.\.([A-Z]{3})-(\d{2})/g, (m, a, s1, b, s2) => {
  const out = []; for (let i = +s1; i <= +s2; i++) out.push(a + '-' + String(i).padStart(2, '0')); return out.join(', ')
})
const idRe = ids => ids.length ? new RegExp('(^|[^\\w-])(' + ids.map(i => i.replace('-', '\\-')).join('|') + ')(?![\\w-])') : null
const mentions = (s, ids) => { const re = idRe(ids); return !!(re && re.test(expandRanges(s))) }

// Keep prose, table headers and the rows matching pred; drop other rows. Notes "- M17: ..." are
// kept only when their code belongs to a kept row.
function filterRows(lines, pred, noteRe) {
  const out = []; const codes = new Set(); let block = []; let matched = 0
  const flush = () => {
    if (!block.length) return
    const header = block.slice(0, 2), rows = block.slice(2)
    const keep = rows.filter(pred)
    if (keep.length) {
      out.push(...header, ...keep)
      if (keep.length < rows.length) out.push('', '_(' + (rows.length - keep.length) + ' rows that do not concern this extract are omitted; see the full document)_')
      keep.forEach(r => { const c = (r.split('|')[1] || '').replace(/[*`]/g, '').trim(); if (c) codes.add(c) })
      matched += keep.length
    } else out.push('_(table omitted: no rows concern this extract; see the full document)_')
    block = []
  }
  for (const l of lines) {
    if (l.startsWith('|')) { block.push(l); continue }
    flush()
    if (noteRe) { const m = l.match(noteRe); if (m && !codes.has(m[1])) continue }
    out.push(l)
  }
  flush()
  return { lines: out, matched }
}

// ---------------------------------------------------------------- document trees (parsed once)
const T = {}
for (const k of Object.keys(DOC)) T[k] = parseTree(readLines(DOC[k]))
const top = k => T[k].children[0]   // the H1 node

// ---------------------------------------------------------------- extract builders
function extractGlossary(primary, ctx, areaCodes, portalCodes) {
  const g = T.g, parts = [], included = []
  const add = (node, label) => { if (node) { parts.push(...flat(node), ''); included.push(label || node.title) } }
  parts.push(...own(top('g')), '')
  add(byTitle(g, 'How to use this document'))
  add(find(g, '1.3')); add(find(g, '1.4'))
  // Part A
  const partA = find(g, '2'); parts.push(...own(partA), '')
  const mapped = new Set(areaCodes.flatMap(a => GLOSS[a] || []))
  for (const sub of partA.children) {
    const n = num(sub)
    if (n === '2.17' || mapped.has(n)) { add(sub); continue }
    const r = filterRows(flat(sub), row => mentions(row, ctx))
    if (r.matched) { parts.push(...r.lines, ''); included.push(sub.title + ' (matching rows only)') }
  }
  // Part B
  const partB = find(g, '3'); parts.push(...own(partB), '')
  add(find(g, '3.1')); add(find(g, '3.2'))
  const defaults = new Set(portalCodes.flatMap(p => PERSONAS[p] || []))
  const personas = partB.children.filter(p => /^3\.(3|4|5|6|7|8|9|10|11|12)$/.test(num(p) || ''))
  const byMention = personas.filter(p => mentions(text(p), primary))
  for (const p of personas) if (byMention.includes(p) || (byMention.length === 0 && defaults.has(num(p)))) add(p)
  // Part C
  const partC = find(g, '4'); parts.push(...own(partC), '')
  for (const n of ['4.1', '4.2', '4.3', '4.4', '4.5']) add(find(g, n))
  const m = find(g, '4.6')
  const mr = filterRows(flat(m), row => mentions(row, ctx), /^- (M\d+):/)
  parts.push(...mr.lines, ''); included.push('4.6 Permission matrix (rows and notes that mention ' + ctx.join(', ') + ')')
  add(find(g, '4.7'))
  // Part D
  const partD = find(g, '5'); parts.push(...own(partD), '')
  add(find(g, '5.1'))
  if (portalCodes.some(p => p === 'DON' || p === 'PLT')) add(find(g, '5.2'))
  if (portalCodes.some(p => p === 'BCP' || p === 'PLT')) add(find(g, '5.3'))
  for (const n of ['5.4', '5.5', '5.6']) add(find(g, n))
  // Section 6
  for (const n of ['6.1', '6.2']) {
    const s = find(g, n); const r = filterRows(flat(s), row => mentions(row, ctx))
    if (r.matched) { parts.push(...r.lines, ''); included.push(s.title + ' (matching rows only)') }
  }
  return { lines: parts, included }
}

const CODE_RE = /\b(?:[A-Z]{1,3}(?:-[A-Z]{1,3})?-\d{1,2})\b/g
function extractRules(primary, ctx) {
  const r = T.r, parts = [], included = []
  parts.push(...own(top('r')), '')
  const how = byTitle(r, 'How to use this document'); parts.push(...flat(how), ''); included.push(how.title)
  const s1 = find(r, '1'); parts.push(...flat(s1), ''); included.push(s1.title)
  // Sections named by the "where each feature uses these rules" table
  const s16 = find(r, '16')
  const rows16 = flat(s16).filter(l => l.startsWith('|') && mentions(l, primary))
  const wanted = new Set()
  const codes = new Set()
  for (const row of rows16) {
    for (const m of row.matchAll(/§(\d+(?:\.\d+)?)/g)) wanted.add(m[1])
    for (const c of row.replace(FEATURE_ID, '').matchAll(CODE_RE)) codes.add(c[0])
  }
  const sections = all(r).filter(n => n.level >= 2 && num(n) && +num(n).split('.')[0] >= 2 && +num(n).split('.')[0] <= 15)
  const chosen = new Set()
  for (const n of sections) {
    const k = num(n)
    if (wanted.has(k)) chosen.add(n)
    else if (mentions(text(n), primary) && n.level === 3) chosen.add(n)
    else if (n.level === 3 && [...codes].some(c => new RegExp('(^|[^\\w-])' + c.replace(/-/g, '\\-') + '(?![\\w-])').test(text(n)))) chosen.add(n)
  }
  // H2 sections without H3 children that mention the feature
  for (const n of sections) if (n.level === 2 && !n.children.length && mentions(text(n), primary)) chosen.add(n)
  // emit in document order; skip H3s whose H2 is already chosen
  for (const h2 of top('r').children) {
    const k = num(h2); if (!k || +k < 2 || +k > 15) continue
    if (chosen.has(h2)) { parts.push(...flat(h2), ''); included.push(h2.title); continue }
    const subs = h2.children.filter(c => chosen.has(c))
    if (subs.length) { parts.push(...own(h2), ''); for (const c of subs) { parts.push(...flat(c), ''); included.push(c.title) } }
  }
  // §16 rows for this feature, §17 rows mentioning the feature or its dependencies
  const r16 = filterRows(flat(s16), row => mentions(row, primary))
  if (r16.matched) { parts.push(...r16.lines, ''); included.push('16 (rows for ' + primary.join(', ') + ')') }
  const s17 = find(r, '17'); const r17 = filterRows(flat(s17), row => mentions(row, ctx))
  if (r17.matched) { parts.push(...r17.lines, ''); included.push('17 Confirmation register (matching rows only)') }
  return { lines: parts, included }
}

function extractLifecycles(primary, ctx) {
  const l = T.l, parts = [], included = []
  parts.push(...own(top('l')), '')
  const how = byTitle(l, 'How to use this document'); parts.push(...flat(how), ''); included.push(how.title)
  for (const n of ['1', '2']) { const s = find(l, n); parts.push(...flat(s), ''); included.push(s.title) }
  // index rows: owner / main readers
  const idx = find(l, '2.1')
  const wantedByIndex = new Set()
  for (const row of flat(idx).filter(x => x.startsWith('|'))) {
    const cells = row.split('|').map(c => c.trim())
    if (cells.length < 6 || !/^\d/.test(cells[1])) continue
    const sec = cells[1], owner = cells[4], readers = cells[5]
    if (mentions(owner, ctx) || mentions(readers, primary)) wantedByIndex.add(sec)
  }
  const machines = top('l').children.filter(h => { const k = num(h); return k && +k >= 3 && +k <= 14 })
  const chosenHeads = []
  for (const h2 of machines) {
    const k = num(h2)
    if (+k <= 6) {
      const hit = wantedByIndex.has(k) || [...wantedByIndex].some(s => s.startsWith(k + '.')) || mentions(h2.title, ctx) || mentions(text(h2), primary)
      if (hit) { parts.push(...flat(h2), ''); included.push(h2.title); chosenHeads.push(h2.title) }
      continue
    }
    const subs = h2.children.filter(c => {
      const ck = num(c) || ''
      return wantedByIndex.has(ck) || mentions(c.title, ctx) || mentions(text(c), primary)
    })
    if (subs.length) { parts.push(...own(h2), ''); for (const c of subs) { parts.push(...flat(c), ''); included.push(c.title); chosenHeads.push(c.title) } }
  }
  // cascades
  const s15 = find(l, '15'); parts.push(...own(s15), '')
  for (const c of s15.children) { if (num(c) === '15.1' || mentions(text(c), ctx)) { parts.push(...flat(c), ''); included.push(c.title) } }
  // parameters for the chosen machines
  const names = new Set(chosenHeads.flatMap(h => [...h.matchAll(/`([a-z_]+)`/g)].map(m => m[1])))
  const s16 = find(l, '16'); parts.push(...own(s16), '')
  for (const c of s16.children) {
    const k = num(c)
    const hit = k === '16.13' || [...names].some(n => c.title.includes('`' + n + '`')) || mentions(text(c), primary)
    if (hit) { parts.push(...flat(c), ''); included.push(c.title) }
  }
  // open items
  const s17 = find(l, '17'); const r17 = filterRows(flat(s17), row => mentions(row, ctx))
  if (r17.matched) { parts.push(...r17.lines, ''); included.push('17 Open items (matching rows only)') }
  return { lines: parts, included }
}

function buildPack(opts) {
  const { title, primary, ctx, areaCodes, portalCodes, note, includeUz } = opts
  const g = extractGlossary(primary, ctx, areaCodes, portalCodes)
  const r = extractRules(primary, ctx)
  const l = extractLifecycles(primary, ctx)
  const u = includeUz ? readLines(DOC.u) : null
  const o = readLines(DOC.o)
  const paths = Object.values(DOC).map(d => F + '/' + d).join(', ')
  const head = [
    '# Foundation extract: ' + title,
    '',
    '_' + note + ' This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): ' + paths + '. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features' + (includeUz ? '' : ', 03-uzbekistan-context.md (read it directly when legal, regional, identity or phone-format facts are needed)') + '._',
    '',
    '## Sections included',
    '',
    '- 00-glossary-and-roles.md: ' + g.included.join('; '),
    '- 01-domain-rules.md: ' + r.included.join('; '),
    '- 02-lifecycles.md: ' + l.included.join('; '),
    '- 03-uzbekistan-context.md: ' + (includeUz ? 'whole document' : 'not included'),
    '- 04-open-decisions-register.md: whole document',
    '',
  ]
  const sep = (name) => ['', '---', '', '> **Source document: docs/foundations/' + name + '** (extract)', '']
  const lines = [...head, ...sep(DOC.g), ...g.lines, ...sep(DOC.r), ...r.lines, ...sep(DOC.l), ...l.lines, ...(u ? [...sep(DOC.u), ...u] : []), ...sep(DOC.o), ...o]
  return { text: lines.join('\n'), words: wc(lines), parts: { g: wc(g.lines), r: wc(r.lines), l: wc(l.lines), u: u ? wc(u) : 0, o: wc(o) } }
}

// ---------------------------------------------------------------- generate
fs.mkdirSync(OUT + '/features', { recursive: true })
fs.mkdirSync(OUT + '/areas', { recursive: true })
const index = { features: {}, areas: {} }
for (const f of plan.features) {
  const deps = f.depends_on.filter(d => byId[d])
  const pack = buildPack({
    title: f.id + ' — ' + f.name,
    primary: [f.id],
    ctx: [f.id, ...deps],
    areaCodes: [f.area_code],
    portalCodes: [f.portal_code],
    includeUz: true,
    note: 'For the PRD of feature ' + f.id + ' (' + f.name + '; area ' + f.area_code + ' — ' + f.area + '; portal ' + f.portal_code + '; depends on ' + (deps.join(', ') || 'nothing') + ').',
  })
  fs.writeFileSync(OUT + '/features/' + f.id + '.md', pack.text)
  index.features[f.id] = { words: pack.words, parts: pack.parts }
}
for (const a of plan.areas) {
  const pack = buildPack({
    title: a.area_code + ' — ' + a.area + ' (area)',
    primary: a.feature_ids,
    ctx: a.feature_ids,
    areaCodes: [a.area_code],
    portalCodes: [a.portal_code],
    includeUz: false,
    note: 'For the consistency pass and overview of area ' + a.area_code + ' — ' + a.area + ' (' + a.portal + '; features ' + a.feature_ids.join(', ') + ').',
  })
  fs.writeFileSync(OUT + '/areas/' + a.area_code + '.md', pack.text)
  index.areas[a.area_code] = { words: pack.words, parts: pack.parts }
}
fs.writeFileSync(OUT + '/index.json', JSON.stringify(index, null, 1))
const fw = Object.values(index.features).map(x => x.words), aw = Object.values(index.areas).map(x => x.words)
const stat = arr => 'min ' + Math.min(...arr) + ' avg ' + Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) + ' max ' + Math.max(...arr)
console.log('features:', fw.length, stat(fw))
console.log('areas:', aw.length, stat(aw))
