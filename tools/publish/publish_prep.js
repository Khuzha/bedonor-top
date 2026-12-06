// Prepare Confluence publishing for the Bedonor PRD tree.
//
//   node publish_prep.js skeleton    -> docs/.publish/skeleton.json: ordered page list (titles, parents, keys)
//   node publish_prep.js bodies      -> docs/.publish/<key>.html for every feature, area, portal and foundation
//                                       page, with feature-ID links and relative Markdown links resolved from
//                                       docs/.confluence-ids.json; foundation pages come from
//                                       docs/.publish/found/manifest.json (run split_foundations.js first)
//   node publish_prep.js overviews   -> docs/.publish/root.html, foundations.html, research.html,
//                                       implementation-plan.html
//
// Page keys: portal:<CODE>, area:<CODE>, feature:<ID>, found:<doc>[:<part>], research:<file>, root,
//            foundations, research, prd-template
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const DOCS = require('path').resolve(__dirname, '..', '..', 'docs')
const OUT = DOCS + '/.publish'
const CONV = path.join(__dirname, 'conv', 'md2conf.js')
const plan = JSON.parse(fs.readFileSync(DOCS + '/prd/plan.json', 'utf8'))
const ids = JSON.parse(fs.readFileSync(DOCS + '/.confluence-ids.json', 'utf8'))
const BASE = ids.space.base + '/spaces/' + ids.space.key + '/pages/'
fs.mkdirSync(OUT, { recursive: true })

const mode = process.argv[2]
const manifestPath = OUT + '/found/manifest.json'
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : []

function areaTitle(a) { return String(a.order).padStart(2, '0') + ' ' + a.area_code + ' — ' + a.area }
function featureTitle(f) { return f.id + ' — ' + f.name }

// ---------------------------------------------------------------- page lookup
// absolute markdown path -> page key
function pageIndex() {
  const map = {}
  map[DOCS + '/README.md'] = 'root'
  map[DOCS + '/foundations/README.md'] = 'foundations'
  map[DOCS + '/research/README.md'] = 'research'
  map[DOCS + '/PRD-TEMPLATE.md'] = 'prd-template'
  map[DOCS + '/implementation-plan.md'] = 'implementation-plan'
  for (const p of plan.portals) map[p.dir + '/README.md'] = 'portal:' + p.portal_code
  for (const a of plan.areas) map[a.dir + '/README.md'] = 'area:' + a.area_code
  for (const f of plan.features) map[f.file_path] = 'feature:' + f.id
  for (const file of Object.keys(ids.pages.research_reports || {})) map[DOCS + '/research/' + file] = 'research:' + file
  for (const e of manifest) map[DOCS + '/foundations/' + e.doc] = e.single ? e.single.key : e.parent.key
  return map
}
function pageId(key) {
  const P = ids.pages
  if (key === 'root') return P.root.id
  if (key === 'foundations' || key === 'research' || key === 'prd-template') return P[key].id
  if (key === 'implementation-plan') return P[key] && P[key].id
  if (key.startsWith('portal:')) return P[key.slice(7)] && P[key.slice(7)].id
  if (key.startsWith('area:')) return P.areas && P.areas[key.slice(5)] && P.areas[key.slice(5)].id
  if (key.startsWith('feature:')) return P.features && P.features[key.slice(8)] && P.features[key.slice(8)].id
  if (key.startsWith('research:')) return P.research_reports && P.research_reports[key.slice(9)] && P.research_reports[key.slice(9)].id
  if (key.startsWith('found:')) return P.found && P.found[key] && P.found[key].id
  return null
}
const INDEX = pageIndex()
let unresolved = []

// Rewrite relative Markdown links (…/file.md) to Confluence page URLs. Anchors are dropped because
// Confluence heading anchors differ from Markdown ones; unresolved links are left untouched.
function rewriteLinks(mdPath) {
  const md = fs.readFileSync(mdPath, 'utf8')
  const dir = path.dirname(mdPath)
  return md.replace(/\]\(([^)\s]+?\.md)(#[^)]*)?\)/g, (m, target) => {
    if (/^[a-z]+:/i.test(target)) return m
    const abs = path.resolve(dir, target)
    const key = INDEX[abs]
    const id = key ? pageId(key) : null
    if (!id) { unresolved.push(path.relative(DOCS, mdPath) + ' -> ' + target); return m }
    return '](' + BASE + id + ')'
  })
}

const childrenMacro = '<div data-type="extension" data-extension-key="children" data-extension-type="com.atlassian.confluence.macro.core" data-parameters=\'{"macroParams":{"all":{"value":"false"},"depth":{"value":"1"}},"macroMetadata":{"schemaVersion":{"value":"2"},"title":"Child pages"}}\'></div>'

function writeLinks() {
  const links = {}
  for (const f of plan.features) {
    const rec = ids.pages.features && ids.pages.features[f.id]
    if (rec) links[f.id] = BASE + rec.id
  }
  fs.writeFileSync(OUT + '/links.json', JSON.stringify(links))
  return links
}
function convert(mdPath, opts) {
  const tmp = OUT + '/.tmp.md'
  fs.writeFileSync(tmp, rewriteLinks(mdPath))
  return execFileSync('node', [CONV, tmp, '--links', OUT + '/links.json', '--strip-h1', ...(opts.toc ? ['--toc'] : [])], { maxBuffer: 64 * 1024 * 1024 }).toString()
}

// ---------------------------------------------------------------- modes
if (mode === 'skeleton') {
  const pages = []
  for (const p of plan.portals) {
    const parentId = ids.pages[p.portal_code].id
    for (const a of plan.areas.filter(a => a.portal_code === p.portal_code)) {
      pages.push({ key: 'area:' + a.area_code, portal: p.portal_code, title: areaTitle(a), parent_key: 'portal:' + p.portal_code, parent_id: parentId, body: a.description })
      for (const id of a.feature_ids) {
        const f = plan.features.find(x => x.id === id)
        pages.push({ key: 'feature:' + f.id, portal: p.portal_code, area: a.area_code, title: featureTitle(f), parent_key: 'area:' + a.area_code, parent_id: null, body: f.summary + ' (Priority: ' + f.priority + '. Full PRD is being published.)' })
      }
    }
  }
  fs.writeFileSync(OUT + '/skeleton.json', JSON.stringify(pages, null, 1))
  console.log('skeleton pages:', pages.length, '-> ' + OUT + '/skeleton.json')
}

if (mode === 'bodies') {
  const links = writeLinks()
  const written = []
  const emit = (key, html, title, parentKey) => {
    const file = OUT + '/' + key.replace(/:/g, '_') + '.html'
    fs.writeFileSync(file, html)
    written.push({ key, title, parent_key: parentKey, page_id: pageId(key) || null, file, bytes: Buffer.byteLength(html) })
  }
  const only = process.argv[3] // optional filter: features | areas | portals | foundations
  let missing = 0
  if (!only || only === 'features') for (const f of plan.features) {
    if (!fs.existsSync(f.file_path)) { console.error('MISSING PRD:', f.id, f.file_path); missing++; continue }
    emit('feature:' + f.id, convert(f.file_path, { toc: true }), featureTitle(f), 'area:' + f.area_code)
  }
  if (!only || only === 'areas') for (const a of plan.areas) {
    const readme = a.dir + '/README.md'
    const body = fs.existsSync(readme) ? convert(readme, { toc: false }) : '<p>' + a.description + '</p>'
    emit('area:' + a.area_code, body + '<h2>Pages in this area</h2>' + childrenMacro, areaTitle(a), 'portal:' + a.portal_code)
  }
  if (!only || only === 'portals') for (const p of plan.portals) {
    const readme = p.dir + '/README.md'
    const body = fs.existsSync(readme) ? convert(readme, { toc: false }) : ''
    emit('portal:' + p.portal_code, body + '<h2>Areas</h2>' + childrenMacro, ids.pages[p.portal_code].title, 'root')
  }
  if (only === 'research') for (const [file, rec] of Object.entries(ids.pages.research_reports || {})) {
    const md = DOCS + '/research/' + file
    if (!fs.existsSync(md)) { console.error('MISSING research report:', md); continue }
    emit('research:' + file, convert(md, { toc: true }), rec.title, 'research')
  }
  if (!only || only === 'foundations') {
    if (!manifest.length) console.error('no foundation manifest; run split_foundations.js first')
    for (const e of manifest) {
      if (e.single) { emit(e.single.key, convert(e.single.file, { toc: true }), e.single.title, 'foundations'); continue }
      emit(e.parent.key, convert(e.parent.file, { toc: false }) + childrenMacro, e.parent.title, 'foundations')
      for (const c of e.children) emit(c.key, convert(c.file, { toc: true }), c.title, e.parent.key)
    }
  }
  fs.writeFileSync(OUT + '/bodies-index' + (only ? '-' + only : '') + '.json', JSON.stringify(written, null, 1))
  const total = written.reduce((n, w) => n + w.bytes, 0)
  console.log('bodies written:', written.length, 'links:', Object.keys(links).length, 'missing PRDs:', missing, 'total bytes:', total, 'max:', Math.max(...written.map(w => w.bytes)), '->', OUT)
  if (unresolved.length) console.log('unresolved relative links:', unresolved.length, unresolved.slice(0, 20))
}

if (mode === 'overviews') {
  writeLinks()
  const macros = fs.readFileSync(OUT + '/root-existing-macros.html', 'utf8')
  fs.writeFileSync(OUT + '/root.html', convert(DOCS + '/README.md', { toc: false }) + '<h2>Project plans</h2>' + macros)
  fs.writeFileSync(OUT + '/foundations.html', convert(DOCS + '/foundations/README.md', { toc: false }) + '<h2>Pages in this section</h2>' + childrenMacro)
  fs.writeFileSync(OUT + '/research.html', convert(DOCS + '/research/README.md', { toc: false }) + '<h2>Pages in this section</h2>' + childrenMacro)
  // The plan page carries the summary written by tools/plan/plan.js md; the full task tables stay in the repository.
  fs.writeFileSync(OUT + '/implementation-plan.html', convert(OUT + '/implementation-plan.summary.md', { toc: false }))
  console.log('overviews written: root.html, foundations.html, research.html, implementation-plan.html')
  if (unresolved.length) console.log('unresolved relative links:', unresolved.length, unresolved)
}
