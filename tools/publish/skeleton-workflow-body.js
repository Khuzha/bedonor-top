const CLOUD = A.cloudId
const SPACE = A.spaceId
const PAGES = A.pages

const RES = {
  type: 'object',
  properties: {
    created: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, id: { type: 'string' }, title: { type: 'string' } }, required: ['key', 'id', 'title'] } },
    failed: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, error: { type: 'string' } }, required: ['key', 'error'] } },
  },
  required: ['created', 'failed'],
}

const HOWTO = [
  'HOW TO DO IT: first load the tool with ToolSearch("select:mcp__atlassian__createConfluenceContent"). If the tool description asks for space instructions, load ToolSearch("select:mcp__atlassian__executeRead") and call executeRead once with name "getConfluenceSpace", cloudId "' + CLOUD + '", inputs {"spaceIdOrKey": "' + SPACE + '"}; whatever it returns, continue (there are no special instructions in this space). Do NOT call getContentFormatGuide.',
  'Then call mcp__atlassian__createConfluenceContent once per page, strictly in the order listed (the order matters for the page tree), with exactly: cloudId "' + CLOUD + '"; contentType "page"; parent {"spaceId": "' + SPACE + '", "parentContentId": "<the parent id given below>"}; title exactly as given (keep the em dash and spacing); body {"format": "markdown", "value": "<the body text given>"}.',
  'Record the numeric id Confluence returns for every created page. Never create the same page twice: if a call errors, retry it once; if it fails again, record {key, error} in failed and continue with the next page. Do not change titles, do not add content, do not create extra pages.',
  'Return created (key, id, title) for every page you created and failed for the rest.',
].join('\n')

const list = (items) => 'PAGES TO CREATE (JSON, in this order):\n' + JSON.stringify(items.map(p => ({ key: p.key, title: p.title, body: p.body })), null, 1)

// ---------------- Area pages (one agent per portal, sequential inside) ----------------
phase('Areas')
const areaPages = PAGES.filter(p => p.key.startsWith('area:'))
const portals = [...new Set(areaPages.map(p => p.portal))]
const areaRes = await parallel(portals.map(pc => () => {
  const items = areaPages.filter(p => p.portal === pc)
  return agent(
    'Create these ' + items.length + ' Confluence pages, in this order, all directly under the parent page id ' + items[0].parent_id + ' (the portal page of ' + pc + ').\n' + HOWTO + '\n' + list(items),
    { label: 'areas:' + pc, phase: 'Areas', schema: RES, model: 'sonnet', effort: 'medium' }
  )
}))
const areaId = {}
const failed = []
for (const r of areaRes.filter(Boolean)) { r.created.forEach(c => { areaId[c.key] = String(c.id) }); failed.push(...r.failed) }
log('area pages created: ' + Object.keys(areaId).length + '/' + areaPages.length + (failed.length ? '; failed: ' + failed.map(f => f.key).join(', ') : ''))

// ---------------- Feature pages (one agent per area, sequential inside) ----------------
phase('Features')
const feats = PAGES.filter(p => p.key.startsWith('feature:'))
const groups = areaPages.filter(a => areaId[a.key]).map(a => ({ area: a, items: feats.filter(f => f.parent_key === a.key) }))
const featRes = await parallel(groups.map(g => () => agent(
  'Create these ' + g.items.length + ' Confluence pages, in this order, all directly under the parent page id ' + areaId[g.area.key] + ' (the area page "' + g.area.title + '").\n' + HOWTO + '\n' + list(g.items),
  { label: 'features:' + g.area.key.slice(5), phase: 'Features', schema: RES, model: 'sonnet', effort: 'medium' }
)))
const featureId = {}
for (const r of featRes.filter(Boolean)) { r.created.forEach(c => { featureId[c.key] = String(c.id) }); failed.push(...r.failed) }
const missingAreas = areaPages.filter(a => !areaId[a.key]).map(a => a.key)
const missingFeatures = feats.filter(f => !featureId[f.key]).map(f => f.key)
log('feature pages created: ' + Object.keys(featureId).length + '/' + feats.length + (missingFeatures.length ? '; missing: ' + missingFeatures.join(', ') : ''))

return { areas: areaId, features: featureId, failed, missing_areas: missingAreas, missing_features: missingFeatures }
