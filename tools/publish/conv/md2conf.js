// Convert a Markdown PRD into Confluence-compatible HTML (the "HTML format" accepted by the
// official Atlassian MCP createConfluenceContent / updateConfluenceContent tools).
//
// Usage:
//   node md2conf.js <input.md> [--links links.json] [--toc] [--out out.html]
//
// links.json: { "REQ-01": "https://.../pages/123", ... } — every bare feature ID found in text
// (outside code and outside existing links) is turned into a link to its page.
const fs = require('fs')
const path = require('path')
const { marked } = require('marked')

const args = process.argv.slice(2)
const input = args[0]
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null }
const flag = (name) => args.includes(name)
const linksPath = opt('--links')
const outPath = opt('--out')
const links = linksPath ? JSON.parse(fs.readFileSync(linksPath, 'utf8')) : {}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// 1. Neutralise raw HTML in the markdown: PRDs are plain markdown; anything that looks like a
//    tag (e.g. "<role>", "<18") must be shown literally, not interpreted.
marked.use({
  gfm: true,
  walkTokens(t) {
    if (t.type === 'html') {
      t.type = 'text'
      t.text = escapeHtml(t.raw)
      t.tokens = undefined
    }
  },
})

let md = fs.readFileSync(input, 'utf8')

// 1b. Optionally drop the first H1: Confluence shows the page title itself.
if (flag('--strip-h1')) {
  const lines = md.split('\n')
  const i = lines.findIndex(l => /^#\s/.test(l))
  if (i >= 0) { lines.splice(i, 1); md = lines.join('\n') }
}

// 2. Auto-link feature IDs (outside fenced code, inline code and existing links).
const ids = Object.keys(links).sort((a, b) => b.length - a.length)
if (ids.length) {
  const idRe = new RegExp('(^|[^\\w\\[\\]/#-])(' + ids.map(i => i.replace(/[-]/g, '\\-')).join('|') + ')(?![\\w-])', 'g')
  const lines = md.split('\n')
  let inFence = false
  let seenTitle = false
  const out = lines.map(line => {
    if (/^\s*```/.test(line)) { inFence = !inFence; return line }
    if (inFence) return line
    if (!seenTitle && /^#\s/.test(line)) { seenTitle = true; return line } // never link inside the page title
    // split by inline code spans so IDs inside backticks stay untouched
    return line.split(/(`[^`]*`)/g).map(part => {
      if (part.startsWith('`')) {
        // a code span that is exactly one feature ID (as the foundation documents write them) becomes a linked code span
        const m = part.match(/^`([A-Z]{3}-\d{2})`$/)
        return m && links[m[1]] ? '[' + part + '](' + links[m[1]] + ')' : part
      }
      return part.replace(idRe, (m, pre, id) => pre + '[' + id + '](' + links[id] + ')')
    }).join('')
  })
  md = out.join('\n')
}

let html = marked.parse(md)

// 3. Task-list items: marked emits <input type="checkbox">, which Confluence HTML does not accept
//    inside ordinary lists. Render them as text glyphs instead.
html = html.replace(/<li><input checked="" disabled="" type="checkbox"> ?/g, '<li>&#9745; ')
html = html.replace(/<li><input disabled="" type="checkbox"> ?/g, '<li>&#9744; ')

// 4. Code block language class: marked emits class="language-x"; Confluence accepts that.
//    Strip heading ids if any; remove trailing newlines inside <pre>.
html = html.replace(/<h([1-6]) id="[^"]*">/g, '<h$1>')

// 5. Optional table of contents macro right after the metadata table (first </table>) or at top.
if (flag('--toc')) {
  const toc = '<div data-type="extension" data-extension-key="toc" data-extension-type="com.atlassian.confluence.macro.core" data-parameters=\'{"macroParams":{"minLevel":{"value":"2"},"maxLevel":{"value":"3"}},"macroMetadata":{"schemaVersion":{"value":"1"},"title":"Table of Contents"}}\'></div>'
  const i = html.indexOf('</table>')
  html = i >= 0 ? html.slice(0, i + 8) + toc + html.slice(i + 8) : toc + html
}

if (outPath) fs.writeFileSync(outPath, html)
else process.stdout.write(html)
