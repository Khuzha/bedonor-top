// Generate all page bodies and assemble the body-update workflow for the PRD tree (and research pages).
//
//   node assemble_publish.js [groups]   groups default: features,areas,portals,research
//     -> docs/.publish/*.html + bodies-index-*.json, and bedonor-publish-bodies.workflow.js next to this script
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const S = __dirname
const DOCS = path.resolve(__dirname, '..', '..', 'docs')
const OUT = DOCS + '/.publish'
const groups = (process.argv[2] || 'features,areas,portals,research').split(',')
const ids = JSON.parse(fs.readFileSync(DOCS + '/.confluence-ids.json', 'utf8'))

const pages = []
for (const g of groups) {
  const log = execFileSync('node', [path.join(S, 'publish_prep.js'), 'bodies', g]).toString()
  process.stdout.write(log)
  const idx = JSON.parse(fs.readFileSync(OUT + '/bodies-index-' + g + '.json', 'utf8'))
  for (const w of idx) {
    if (!w.page_id) { console.error('no page id for', w.key); continue }
    pages.push({ key: w.key, title: w.title, page_id: String(w.page_id), html: w.file, bytes: w.bytes })
  }
}
const big = pages.filter(p => p.bytes > 90000)
if (big.length) console.log('pages over 90 KB:', big.map(p => p.key + ' ' + p.bytes).join(', '))
const A = { cloudId: ids.space.cloudId, pages: pages.map(p => ({ key: p.key, title: p.title, page_id: p.page_id, html: p.html })), batch: 4 }
const meta = `export const meta = {
  name: 'bedonor-publish-bodies',
  description: 'Replace the bodies of the PRD, area, portal and research pages in Confluence with the prepared HTML',
  phases: [{ title: 'Update', detail: 'batches of four pages per agent' }],
}

`
fs.writeFileSync(S + '/bedonor-publish-bodies.workflow.js', meta + 'const A = ' + JSON.stringify(A) + '\n' + fs.readFileSync(S + '/publish-bodies-workflow-body.js', 'utf8'))
console.log('pages:', pages.length, 'total bytes:', pages.reduce((n, p) => n + p.bytes, 0), '-> bedonor-publish-bodies.workflow.js')
