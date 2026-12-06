# Publishing tools

Scripts that turn the Markdown under `docs/` into Confluence pages and keep the two in step. They were written for the first publication on 13 October 2026 and can be re-run after any edit.

## Setup

```bash
cd tools/publish && npm install        # installs marked (Markdown parser)
```

All scripts resolve `docs/` relative to this folder; run them from anywhere.

## Scripts

| Script | What it does |
|---|---|
| `conv/md2conf.js <file.md> [--links links.json] [--toc] [--strip-h1] [--out out.html]` | Converts one Markdown file to the HTML the official Atlassian MCP accepts (`body.format = "html"`). Escapes raw HTML, renders task lists as glyphs, turns every bare feature ID (and a code span holding one ID) into a link using `links.json`, optionally inserts a table-of-contents macro and drops the H1 (Confluence shows the title itself). |
| `publish_prep.js skeleton` | Lists the area and feature pages to create (titles, parents, placeholder bodies) in `docs/.publish/skeleton.json`. |
| `split_foundations.js` | Splits the large foundation documents into page-sized parts (parent page plus "Part n" pages, section numbers unchanged) into `docs/.publish/found/` with a manifest. |
| `publish_prep.js bodies [features\|areas\|portals\|foundations\|research]` | Converts every page body to `docs/.publish/<key>.html`, resolving feature IDs and relative Markdown links to Confluence URLs from `docs/.confluence-ids.json`, and writes `bodies-index*.json` (key, title, page id, file). |
| `publish_prep.js overviews` | Builds the landing page (`root.html`, appending the owner's existing project-plan macros from `root-existing-macros.html`), `foundations.html` and `research.html` from the folder READMEs. |
| `gen_context.js` | Builds per-feature and per-area "foundation extracts" (the sections of the foundation documents that concern one feature) into `ctx/`; the PRD-writing agents read these instead of the whole 140,000-word foundation set. |
| `lint_prds.js [--json out.json] [--only ID,ID]` | Mechanical checks over every PRD on disk: template sections, metadata versus `plan.json`, BR-n numbering and its coverage by acceptance criteria, portal-specific sections, dangling feature IDs, unknown foundation citations and parameter names not defined in the foundations. |
| `gather_consistency.js [session-workflows-dir]` | Reads the four PRD workflow journals and the lint report, and assembles `bedonor-consistency.workflow.js` (one fix agent per PRD with open findings, then the review-notes page `06-review-notes.md`) from `consistency-workflow-body.js`. |
| `assemble_publish.js [groups]` | Runs `publish_prep.js bodies` for each group (default `features,areas,portals,research`), warns about bodies over 90 KB and assembles `bedonor-publish-bodies.workflow.js` from `publish-bodies-workflow-body.js`. |
| `*-workflow-body.js` | Bodies of the Claude Code workflow scripts used to write the PRDs and to create or update pages in bulk; a header `const A = {...}` with the page list is prepended at launch. |

## Recovering workflow scripts

The Workflow runtime keeps the full text of every launched script in `~/.claude/projects/<project>/<session>/workflows/<runId>.json` (fields `script` and `scriptPath`). The scratchpad under `/private/tmp` is purged by macOS after about three idle days, so restore a script from that file before resuming a run, and regenerate `ctx/` with `gen_context.js` (copy it to the path the script names).

## Page map

`docs/.confluence-ids.json` holds every Confluence page id: the root and section pages, `areas` and `features` (by code and ID), `found` (foundation pages by key) and `research_reports` (by file name). Keep it when pages are moved or renamed; the scripts never create a page that already has an id there.

## Republishing after an edit

1. Edit the Markdown under `docs/` (a PRD, a foundation document, a README).
2. `node split_foundations.js` if a foundation document changed; `node publish_prep.js bodies <group>` (or `overviews`) to regenerate the HTML.
3. Update the page through the Atlassian MCP (`updateConfluenceContent` with `body.format = "html"` and the `snapshotToken` from `getConfluenceContent`), or run the body-update workflow for many pages at once.
