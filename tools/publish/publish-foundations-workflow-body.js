const CLOUD = A.cloudId
const SPACE = A.spaceId
const PARENT = A.parentId          // "01 Foundations"
const DOCS = A.docs                // [{key,title,html,children:[{key,title,html}]}] or [{key,title,html,single:true}]

const RES = {
  type: 'object',
  properties: {
    created: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, id: { type: 'string' }, title: { type: 'string' } }, required: ['key', 'id', 'title'] } },
    failed: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, error: { type: 'string' } }, required: ['key', 'error'] } },
  },
  required: ['created', 'failed'],
}
const HOWTO = [
  'HOW TO DO IT: load the tool with ToolSearch("select:mcp__atlassian__createConfluenceContent"). Do NOT call getContentFormatGuide or getConfluenceSpace (this space has no instructions).',
  'For each page: Read the HTML file named (it is the complete page body in Confluence HTML format; it may contain <div data-type="extension" ...> macro wrappers that must be passed through unchanged), then call mcp__atlassian__createConfluenceContent with exactly: cloudId "' + CLOUD + '"; contentType "page"; parent {"spaceId": "' + SPACE + '", "parentContentId": "<parent id>"}; title exactly as given (keep the dashes and section signs); body {"format": "html", "value": <the file content, verbatim and complete>}.',
  'Never modify, summarise, reformat or truncate the HTML and never add content of your own. Record the numeric id Confluence returns. If a create call fails, retry it once; if it fails again, record {key, error} in failed and continue. Never create the same page twice.',
  'Return created (key, id, title) and failed.',
].join('\n')

const one = (p, parentId, label) => agent(
  'Create ONE Confluence page directly under the parent page id ' + parentId + ':\n' + JSON.stringify({ key: p.key, title: p.title, html_file: p.html }, null, 1) + '\n' + HOWTO,
  { label, phase: label.startsWith('parent') ? 'Parents' : 'Children', schema: RES, model: 'sonnet', effort: 'medium' }
)

const created = {}
const failed = []
const take = r => { if (!r) return; r.created.forEach(c => { created[c.key] = String(c.id) }); failed.push(...r.failed) }

// ---------------- Parents and single pages ----------------
phase('Parents')
const parentRes = await parallel(DOCS.map(d => () => one(d, PARENT, 'parent:' + d.key)))
parentRes.forEach(take)
log('parent pages created: ' + Object.keys(created).length + '/' + DOCS.length)

// ---------------- Children, one agent per page ----------------
phase('Children')
const childJobs = []
for (const d of DOCS) {
  if (d.single || !d.children) continue
  const pid = created[d.key]
  if (!pid) { log('no parent id for ' + d.key + '; its children are skipped'); continue }
  for (const c of d.children) childJobs.push({ page: c, parentId: pid })
}
const childRes = await parallel(childJobs.map(j => () => one(j.page, j.parentId, 'child:' + j.page.key)))
childRes.forEach(take)
log('child pages created: ' + childJobs.filter(j => created[j.page.key]).length + '/' + childJobs.length)

// ---------------- Order the children (append each in document order) ----------------
phase('Order')
const MOVE_HOWTO = 'HOW: load ToolSearch("select:mcp__atlassian__executeWrite"), then for each page id in the order given call executeWrite with name "moveConfluenceContent", cloudId "' + CLOUD + '", inputs {"id": "<page id>", "position": "append", "targetId": "<parent id>"}. Moving each child to the end of its parent in this order leaves them in this order. If a move fails, retry once and continue. Return created as an empty list and failed for any move that failed twice (key = page id).'
const orderJobs = DOCS.filter(d => !d.single && d.children && created[d.key]).map(d => ({ parent: created[d.key], ids: d.children.map(c => created[c.key]).filter(Boolean), key: d.key }))
const orderRes = await parallel(orderJobs.map(j => () => agent(
  'Reorder the child pages of Confluence page id ' + j.parent + ' into exactly this order (page ids): ' + j.ids.join(', ') + '.\n' + MOVE_HOWTO,
  { label: 'order:' + j.key, phase: 'Order', schema: RES, model: 'sonnet', effort: 'low' }
)))
orderRes.forEach(r => { if (r) failed.push(...r.failed) })

const missing = []
for (const d of DOCS) { if (!created[d.key]) missing.push(d.key); for (const c of (d.children || [])) if (!created[c.key]) missing.push(c.key) }
return { created, failed, missing }
