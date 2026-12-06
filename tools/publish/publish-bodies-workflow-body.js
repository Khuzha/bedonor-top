const CLOUD = A.cloudId
const PAGES = A.pages              // [{key, title, page_id, html}] in publish order
const BATCH = A.batch || 4

const RES = {
  type: 'object',
  properties: {
    updated: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, id: { type: 'string' }, version: { type: 'number' } }, required: ['key', 'id'] } },
    failed: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, error: { type: 'string' } }, required: ['key', 'error'] } },
  },
  required: ['updated', 'failed'],
}
const HOWTO = [
  'HOW TO DO IT: load the tools with ToolSearch("select:mcp__atlassian__getConfluenceContent,mcp__atlassian__updateConfluenceContent"). Do NOT call getContentFormatGuide or getConfluenceSpace (this space has no instructions).',
  'For each page in the list, in order: (1) call mcp__atlassian__getConfluenceContent with cloudId "' + CLOUD + '", content_id "<page_id>", detail "summary", and take the snapshotToken from the response; (2) Read the HTML file named (the complete new page body in Confluence HTML format; it may contain <div data-type="extension" ...> macro wrappers that must be passed through unchanged); (3) call mcp__atlassian__updateConfluenceContent with cloudId "' + CLOUD + '", contentId "<page_id>", snapshotToken "<token from step 1>", title exactly as given, body {"format": "html", "value": <the file content, verbatim and complete>}, versionMessage "Published from docs".',
  'Never modify, summarise, reformat or truncate the HTML and never add content of your own. If the update is rejected because the snapshot token is stale, repeat steps 1 and 3 once; on any other failure retry once, then record {key, error} in failed and continue with the next page.',
  'Return updated (key, id, new version number if shown) and failed.',
].join('\n')

const batches = []
for (let i = 0; i < PAGES.length; i += BATCH) batches.push(PAGES.slice(i, i + BATCH))
log('pages: ' + PAGES.length + ' in ' + batches.length + ' batches')

phase('Update')
const results = await parallel(batches.map((b, i) => () => agent(
  'Replace the body of these ' + b.length + ' existing Confluence pages with the prepared HTML:\n' + JSON.stringify(b.map(p => ({ key: p.key, page_id: p.page_id, title: p.title, html_file: p.html })), null, 1) + '\n' + HOWTO,
  { label: 'update:' + b[0].key + (b.length > 1 ? '…' + b[b.length - 1].key : ''), phase: 'Update', schema: RES, model: 'sonnet', effort: 'medium' }
)))

const updated = {}
const failed = []
for (const r of results.filter(Boolean)) { r.updated.forEach(u => { updated[u.key] = String(u.id) }); failed.push(...r.failed) }
const missing = PAGES.filter(p => !updated[p.key]).map(p => p.key)
log('updated ' + Object.keys(updated).length + '/' + PAGES.length + (missing.length ? '; missing: ' + missing.join(', ') : ''))
return { updated_count: Object.keys(updated).length, failed, missing }
