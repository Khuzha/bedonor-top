// Split the foundation documents into Confluence-sized pages (one parent page per document plus
// child pages of at most ~8k words), keeping every section number intact so citations such as
// [02 §7.1] still resolve to a heading on the child page.
//
//   node split_foundations.js   -> docs/.publish/found/*.md + docs/.publish/found/manifest.json
const fs = require('fs')
const path = require('path')

const DOCS = require('path').resolve(__dirname, '..', '..', 'docs')
const F = DOCS + '/foundations'
const OUT = DOCS + '/.publish/found'
fs.mkdirSync(OUT, { recursive: true })

// A selector is an H2 number ("3"), an H2 title ("How to use this document") or an H3 number ("2.4").
const PLAN = [
  {
    doc: '00-glossary-and-roles.md', slug: '00',
    parent: { title: '00 Glossary, personas, roles and conventions', sections: ['How to use this document', '1'] },
    children: [
      { slug: 'a1', title: '00 Part A1 — Glossary: people, requests, donations, blood groups (§2.1–2.4)', sections: ['2.1', '2.2', '2.3', '2.4'] },
      { slug: 'a2', title: '00 Part A2 — Glossary: eligibility, visits, facilities, stock, recognition (§2.5–2.9)', sections: ['2.5', '2.6', '2.7', '2.8', '2.9'] },
      { slug: 'a3', title: '00 Part A3 — Glossary: growth, messages, privacy, accounts (§2.10–2.13)', sections: ['2.10', '2.11', '2.12', '2.13'] },
      { slug: 'a4', title: '00 Part A4 — Glossary: trust, rules, portals, words to avoid (§2.14–2.17)', sections: ['2.14', '2.15', '2.16', '2.17'] },
      { slug: 'b', title: '00 Part B — Personas (§3)', sections: ['3'] },
      { slug: 'c1', title: '00 Part C1 — Roles, identity levels, role catalogue, designations (§4.1–4.5)', sections: ['4.1', '4.2', '4.3', '4.4', '4.5'] },
      { slug: 'c2', title: '00 Part C2 — Permission matrix and access safeguards (§4.6–4.7)', sections: ['4.6', '4.7'] },
      { slug: 'd', title: '00 Part D — Shared conventions for PRDs (§5)', sections: ['5'] },
      { slug: 'e', title: '00 Part E — Unverified and proposed items; index of shared names (§6–7)', sections: ['6', '7'] },
    ],
  },
  {
    doc: '01-domain-rules.md', slug: '01',
    parent: { title: '01 Domain rules (Uzbekistan default rule profile)', sections: ['How to use this document', '1'] },
    children: [
      { slug: 's2-5', title: '01 Part 1 — §2–5 Donation types, intervals, eligibility thresholds, temporary deferrals', sections: ['2', '3', '4', '5'] },
      { slug: 's6-9', title: '01 Part 2 — §6–9 Permanent deferrals, questionnaire, laboratory screening, plasma quarantine', sections: ['6', '7', '8', '9'] },
      { slug: 's10-15', title: '01 Part 3 — §10–15 Compatibility, shelf lives, regular and honorary donors, guarantees, adverse reactions, advice', sections: ['10', '11', '12', '13', '14', '15'] },
      { slug: 's16-18', title: '01 Part 4 — §16–18 Where features use the rules, confirmation register, sources', sections: ['16', '17', '18'] },
    ],
  },
  {
    doc: '02-lifecycles.md', slug: '02',
    parent: { title: '02 Lifecycles (canonical state machines)', sections: ['How to use this document', '1', '2'] },
    children: [
      { slug: 's3-6', title: '02 Part 1 — §3–6 Request, pledge, replacement case, appointment and walk-in intent', sections: ['3', '4', '5', '6'] },
      { slug: 's7', title: '02 Part 2 — §7 Attendance and donation', sections: ['7'] },
      { slug: 's8', title: '02 Part 3 — §8 Donor status, deferral and identity', sections: ['8'] },
      { slug: 's9-10', title: '02 Part 4 — §9–10 Blood centre, sites, accounts and staff', sections: ['9', '10'] },
      { slug: 's11-12', title: '02 Part 5 — §11–12 Drives, events and recognition', sections: ['11', '12'] },
      { slug: 's13-14', title: '02 Part 6 — §13–14 Trust, moderation, stock, shortage and broadcast', sections: ['13', '14'] },
      { slug: 's15-17', title: '02 Part 7 — §15–17 Cross-machine cascades, parameters and timer defaults, open items', sections: ['15', '16', '17'] },
    ],
  },
  { doc: '03-uzbekistan-context.md', slug: '03', single: { title: '03 Uzbekistan context' } },
  { doc: '04-open-decisions-register.md', slug: '04', single: { title: '04 Open decisions register' } },
  {
    doc: '05-feature-inventory.md', slug: '05',
    parent: { title: '05 Feature inventory (226 features)', sections: ['How to read this document', 'Summary'] },
    children: [
      { slug: 'plt-don', title: '05 Part 1 — Features of the Platform (PLT) and the Donor and Recipient Portal (DON)', sections: ['Portal PLT — Platform (cross-cutting)', 'Portal DON — Donor and Recipient Portal'] },
      { slug: 'bcp-adm', title: '05 Part 2 — Features of the Blood Center Portal (BCP) and the Admin Portal (ADM)', sections: ['Portal BCP — Blood Center Portal', 'Portal ADM — Admin Portal'] },
      { slug: 'deps', title: '05 Part 3 — Dependency overview, implementation order and ID changes', sections: ['Dependency overview', 'Suggested implementation order', 'ID changes in this revision'] },
    ],
  },
]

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
const own = node => [node.head, ...node.body].filter(x => x !== null)
const wc = lines => lines.join('\n').split(/\s+/).filter(Boolean).length

function select(top, sel) {
  // returns lines for one selector; H3 selectors also carry their H2 heading + intro
  for (const h2 of top.children) {
    if (num(h2) === sel || h2.title === sel) return flat(h2)
    for (const h3 of h2.children) if (num(h3) === sel) return { h2, lines: flat(h3) }
  }
  throw new Error('selector not found: ' + sel)
}
function assemble(top, sections) {
  const out = []
  let lastH2 = null
  for (const sel of sections) {
    const r = select(top, sel)
    if (Array.isArray(r)) { out.push(...r, ''); lastH2 = null; continue }
    if (r.h2 !== lastH2) { out.push(...own(r.h2), ''); lastH2 = r.h2 }
    out.push(...r.lines, '')
  }
  return out
}

const manifest = []
for (const p of PLAN) {
  const lines = fs.readFileSync(F + '/' + p.doc, 'utf8').split('\n')
  const root = parseTree(lines)
  const top = root.children[0]
  const entry = { doc: p.doc, slug: p.slug }
  if (p.single) {
    const file = OUT + '/' + p.slug + '.md'
    fs.writeFileSync(file, lines.join('\n'))
    entry.single = { key: 'found:' + p.slug, title: p.single.title, file, words: wc(lines) }
    manifest.push(entry); continue
  }
  const children = p.children.map(c => {
    const body = ['# ' + c.title, '', '_Part of **' + p.parent.title + '**. Section numbers are those of the full document ' + p.doc + '; cite them as before (for example [' + p.slug + ' §' + (c.sections[0].match(/^\d/) ? c.sections[0] : '…') + '])._', '', ...assemble(top, c.sections)]
    const file = OUT + '/' + p.slug + '-' + c.slug + '.md'
    fs.writeFileSync(file, body.join('\n'))
    return { key: 'found:' + p.slug + ':' + c.slug, title: c.title, file, words: wc(body), sections: c.sections }
  })
  const parentBody = [
    ...own(top), '',
    ...assemble(top, p.parent.sections),
    '## Pages of this document', '',
    '_This document is published as one page per group of sections. Section numbers are unchanged, so citations such as [' + p.slug + ' §n] point to the page that holds section n._', '',
    '| Page | Sections |', '|---|---|',
    ...children.map(c => '| ' + c.title + ' | ' + c.sections.map(s => /^\d/.test(s) ? '§' + s : s).join(', ') + ' |'),
    '',
  ]
  const pfile = OUT + '/' + p.slug + '.md'
  fs.writeFileSync(pfile, parentBody.join('\n'))
  entry.parent = { key: 'found:' + p.slug, title: p.parent.title, file: pfile, words: wc(parentBody) }
  entry.children = children
  manifest.push(entry)
}
fs.writeFileSync(OUT + '/manifest.json', JSON.stringify(manifest, null, 1))
for (const e of manifest) {
  if (e.single) { console.log(e.single.key.padEnd(16), String(e.single.words).padStart(6), e.single.title); continue }
  console.log(e.parent.key.padEnd(16), String(e.parent.words).padStart(6), e.parent.title)
  for (const c of e.children) console.log(('  ' + c.key).padEnd(16), String(c.words).padStart(6), c.title)
}
