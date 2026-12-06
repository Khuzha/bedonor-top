#!/usr/bin/env node
// Implementation plan generator for the Bedonor Jira project (BEDONOR).
//
//   node tools/plan/plan.js build            write implementation-plan.json (keeps recorded keys)
//   node tools/plan/plan.js check            validate order and print a summary
//   node tools/plan/plan.js batches          list creation batches and their state
//   node tools/plan/plan.js batch <n>        print createJiraIssue arguments for batch n
//   node tools/plan/plan.js record ID=KEY..  store Jira keys returned by the connector
//   node tools/plan/plan.js md               render docs/implementation-plan.md and the Confluence summary
//
// Decisions behind the structure are recorded in docs/implementation-plan.md ("Conventions").

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(__dirname, 'implementation-plan.json');
const MD_OUT = path.join(DOCS, 'implementation-plan.md');
// Confluence page body: the plan without the per-epic task tables (one page body must stay small).
const SUMMARY_OUT = path.join(DOCS, '.publish', 'implementation-plan.summary.md');

const SITE = 'https://sardorkhuja.atlassian.net';
const CLOUD_ID = '25c53f6f-cb82-4081-bb21-7ab952ff5b84';
const PROJECT = 'BEDONOR';
const BATCH_SIZE = 15;

const RELEASES = [
  { code: 'P-ENG', name: 'P-ENG Engineering foundations' },
  { code: 'P0', name: 'P0 Platform foundations' },
  { code: 'P1', name: 'P1 Centre backbone and the desk' },
  { code: 'P2', name: 'P2 Requests, replacement and walk-in intent' },
  { code: 'P3', name: 'P3 Booking, reminders and the visit loop' },
  { code: 'P4', name: 'P4 Recognition (MVP complete)' },
  { code: 'P5', name: 'P5 V1 close the loop and grow' },
  { code: 'P6', name: 'P6 V2 scale and ecosystem' },
];

// Platform (PLT) features whose main deliverable is a user journey are slices;
// every other PLT feature is a horizontal. DON, BCP and ADM features are slices.
const PLT_SLICES = new Set([
  'ACC-01', 'ACC-02', 'ACC-03', 'ACC-04', 'ACC-05', 'ACC-06', 'ACC-08', 'ACC-09',
  'HOS-02', 'HOS-03', 'HOS-04', 'HOS-05', 'NTF-02', 'NTF-04', 'PRV-01', 'PRV-05',
  'SAF-01', 'SAF-02', 'PUB-01', 'PUB-02', 'PUB-03', 'PUB-04', 'PUB-05', 'PUB-09', 'PUB-10',
]);

const ENG_EPIC = {
  code: 'ENG',
  summary: 'ENG · Engineering foundations and go-live',
  description:
    'Engineering work that has no PRD: repository and CI, architecture decisions (each recorded as an ADR), ' +
    'environments, backend plumbing, frontend shells, bot runtimes, external gateways, the pilot go-live tasks ' +
    'and the plumbing that only V1 or V2 features need.',
};

// Engineering tasks. phase: 'P-ENG' (before every feature), 'GO-LIVE' (after the P2 features),
// 'P5' / 'P6' (start of that release). deps may name ENG or feature IDs.
const ENG_TASKS = [
  ['ENG-01', 'horizontal', 'P-ENG', 'Git repository, monorepo layout and workspace tooling', [], ['backend']],
  ['ENG-02', 'decision', 'P-ENG', 'Decide: bounded-context map and backend folder scheme', ['ENG-01'], ['backend']],
  ['ENG-03', 'decision', 'P-ENG', 'Decide: frontend stack and app split (donor web, centre web, admin web, mini app)', ['ENG-01'], ['donor-web', 'centre-web', 'admin-web', 'mini-app']],
  ['ENG-04', 'decision', 'P-ENG', 'Decide: Telegram bot framework and runtime model (donor bot, staff bot)', ['ENG-01'], ['donor-bot', 'staff-bot']],
  ['ENG-05', 'decision', 'P-ENG', 'Decide: background jobs, timers and queue technology', ['ENG-01'], ['backend']],
  ['ENG-06', 'decision', 'P-ENG', 'Decide: hosting, environments and data residency (OD-14)', ['ENG-01'], ['backend']],
  ['ENG-07', 'decision', 'P-ENG', 'Decide: API style, sessions and tokens across web, bot and mini app', ['ENG-01'], ['backend']],
  ['ENG-08', 'decision', 'P-ENG', 'Decide: map and geocoding provider (OD-11)', ['ENG-01'], ['backend']],
  ['ENG-09', 'decision', 'P-ENG', 'Decide: SMS gateway provider and Telegram Gateway setup', ['ENG-01'], ['backend']],
  ['ENG-10', 'decision', 'P-ENG', 'Decide: file storage and document generation', ['ENG-01'], ['backend']],
  ['ENG-11', 'horizontal', 'P-ENG', 'CI pipeline: lint, test and build for every app', ['ENG-01'], ['backend']],
  ['ENG-12', 'horizontal', 'P-ENG', 'Environments and deployment pipeline (dev, staging, production)', ['ENG-06', 'ENG-11'], ['backend']],
  ['ENG-13', 'horizontal', 'P-ENG', 'Secrets and configuration management', ['ENG-12'], ['backend']],
  ['ENG-14', 'horizontal', 'P-ENG', 'Observability: structured logs, metrics, tracing and alerts', ['ENG-12'], ['backend']],
  ['ENG-15', 'horizontal', 'P-ENG', 'Database backups and point-in-time restore', ['ENG-12'], ['backend']],
  ['ENG-16', 'horizontal', 'P-ENG', 'Typed domain errors and HTTP error mapping', ['ENG-02'], ['backend']],
  ['ENG-17', 'horizontal', 'P-ENG', 'Unit of Work: thread the transaction client through repositories', ['ENG-02'], ['backend']],
  ['ENG-18', 'horizontal', 'P-ENG', 'Domain-event dispatch after persistence (outbox)', ['ENG-17'], ['backend']],
  ['ENG-19', 'horizontal', 'P-ENG', 'Background job scheduler and timer runtime', ['ENG-05', 'ENG-18'], ['backend']],
  ['ENG-20', 'horizontal', 'P-ENG', 'Hashing port for one-time codes and tokens', ['ENG-02'], ['backend']],
  ['ENG-21', 'horizontal', 'P-ENG', 'Session and token infrastructure for web, bot and mini app', ['ENG-07', 'ENG-20'], ['backend']],
  ['ENG-22', 'horizontal', 'P-ENG', 'API contract publishing and typed frontend clients', ['ENG-03', 'ENG-07'], ['backend', 'donor-web', 'centre-web', 'admin-web', 'mini-app']],
  ['ENG-23', 'horizontal', 'P-ENG', 'Design system and UI component library', ['ENG-03'], ['donor-web', 'centre-web', 'admin-web', 'mini-app']],
  ['ENG-24', 'horizontal', 'P-ENG', 'Donor web app shell', ['ENG-22', 'ENG-23'], ['donor-web']],
  ['ENG-25', 'horizontal', 'P-ENG', 'Centre portal web shell', ['ENG-22', 'ENG-23'], ['centre-web']],
  ['ENG-26', 'horizontal', 'P-ENG', 'Admin portal web shell', ['ENG-22', 'ENG-23'], ['admin-web']],
  ['ENG-27', 'horizontal', 'P-ENG', 'Telegram mini app shell', ['ENG-04', 'ENG-22', 'ENG-23'], ['mini-app']],
  ['ENG-28', 'horizontal', 'P-ENG', 'Donor Telegram bot runtime', ['ENG-04', 'ENG-12'], ['donor-bot']],
  ['ENG-29', 'horizontal', 'P-ENG', 'Staff Telegram bot runtime', ['ENG-04', 'ENG-12'], ['staff-bot']],
  ['ENG-30', 'horizontal', 'P-ENG', 'Telegram Bot API and Telegram Gateway integration', ['ENG-09', 'ENG-28'], ['backend', 'donor-bot']],
  ['ENG-31', 'horizontal', 'P-ENG', 'SMS gateway integration', ['ENG-09', 'ENG-13'], ['backend']],
  ['ENG-32', 'horizontal', 'P-ENG', 'Map and geocoding provider integration', ['ENG-08', 'ENG-13'], ['backend']],
  ['ENG-33', 'horizontal', 'P-ENG', 'File storage integration', ['ENG-10', 'ENG-13'], ['backend']],
  ['ENG-34', 'horizontal', 'P-ENG', 'PDF and document generation service', ['ENG-10'], ['backend']],
  ['ENG-35', 'horizontal', 'P-ENG', 'Seed-data pipeline (rule profile, geography, catalogue, reason codes, translations)', ['ENG-17'], ['backend']],
  ['ENG-36', 'horizontal', 'P-ENG', 'End-to-end test harness for web, mini app and bots', ['ENG-24', 'ENG-27', 'ENG-28'], ['donor-web', 'mini-app', 'donor-bot']],
  ['ENG-37', 'horizontal', 'GO-LIVE', 'Pilot go-live: security review and penetration test', ['RSP-04'], ['backend']],
  ['ENG-38', 'horizontal', 'GO-LIVE', 'Pilot go-live: load and performance test', ['RSP-04'], ['backend']],
  ['ENG-39', 'horizontal', 'GO-LIVE', 'Pilot go-live: State Register personal-data filing', ['RSP-04'], []],
  ['ENG-40', 'horizontal', 'GO-LIVE', 'Pilot go-live: hosting and data-processor legal sign-off (OD-14)', ['ENG-06'], []],
  ['ENG-41', 'horizontal', 'GO-LIVE', 'Pilot go-live: legacy registry import rehearsal (DNR-07)', ['DNR-07'], ['backend']],
  ['ENG-42', 'horizontal', 'GO-LIVE', 'Pilot go-live: runbooks, on-call and incident process', ['ENG-14'], []],
  ['ENG-43', 'horizontal', 'GO-LIVE', 'Pilot go-live: backup restore and disaster-recovery drill', ['ENG-15'], ['backend']],
  ['ENG-44', 'horizontal', 'GO-LIVE', 'Pilot go-live: regional enablement and launch (CFG-06)',
    ['CFG-06', 'ENG-37', 'ENG-38', 'ENG-39', 'ENG-40', 'ENG-41', 'ENG-42', 'ENG-43'], ['backend']],
  ['ENG-45', 'horizontal', 'P5', 'OneID and MyID integration', ['ENG-21'], ['backend']],
  ['ENG-46', 'horizontal', 'P5', 'Offline sync infrastructure for mobile sessions', ['ENG-25'], ['backend', 'centre-web']],
  ['ENG-47', 'horizontal', 'P5', 'Analytics data store and pipeline', ['ENG-18'], ['backend']],
  ['ENG-48', 'horizontal', 'P6', 'Voice (IVR) provider integration', ['NTF-01'], ['backend']],
  ['ENG-49', 'horizontal', 'P6', 'USSD gateway integration', ['ENG-31'], ['backend']],
].map(([id, kind, phase, title, deps, surfaces]) => ({ id, kind, phase, title, deps, surfaces }));

// Engineering prerequisites added to the first feature that consumes them.
const EXTRA_DEPS = {
  'ACC-01': ['ENG-21', 'ENG-24', 'ENG-30', 'ENG-31'],
  'SHD-01': ['ENG-35'],
  'SHD-02': ['ENG-32'],
  'RUL-01': ['ENG-35'],
  'NTF-01': ['ENG-19'],
  'CFG-03': ['ENG-26'],
  'ACC-08': ['ENG-25'],
  'BOT-01': ['ENG-28'],
  'BOT-04': ['ENG-27'],
  'ONB-06': ['ENG-29'],
  'GAM-01': ['ENG-33'],
  'DPR-04': ['ENG-34'],
  'ACC-04': ['ENG-45'],
  'SCH-07': ['ENG-46'],
  'ANA-01': ['ENG-47'],
  'RPT-02': ['ENG-47'],
  'NTF-07': ['ENG-48'],
  'BOT-06': ['ENG-49'],
};

const EXTRA_NOTES = {
  'ACC-01': 'Replaces the email/password `user` slice in `backend/` with a phone-first account aggregate (keep `src/domain/common/` and the layering).',
};

const GATE_LINE =
  'Before starting: run /grill-me over the PRD §14 open questions, the applicable OD rows, assumptions inherited ' +
  'from dependency PRDs, UX and tech choices, plus any other questions. Record answers in the PRD, ' +
  '`docs/foundations/04-open-decisions-register.md` and ADRs (`docs/architecture/`), then summarise them in a comment here.';

// --- Sources ---

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}

function prdPaths() {
  const byId = {};
  for (const file of walk(path.join(DOCS, 'prd'))) {
    const m = path.basename(file).match(/^([A-Z]{3}-\d{2})-.+\.md$/);
    if (m) {
      (byId[m[1]] = byId[m[1]] || []).push(path.relative(ROOT, file));
    }
  }
  return byId;
}

function buildOrder() {
  const text = fs.readFileSync(path.join(DOCS, 'foundations', '05-feature-inventory.md'), 'utf8');
  const section = text.split('## Suggested implementation order')[1].split('### Working rules')[0];
  const order = [];
  let phase = null;
  for (const line of section.split('\n')) {
    const p = line.match(/^### Phase (\d)/);
    if (p) {
      phase = `P${p[1]}`;
    }
    const w = line.match(/^- Wave (\d+):/);
    if (w) {
      for (const m of line.matchAll(/`([A-Z]{3}-\d{2})`/g)) {
        order.push({ id: m[1], phase, wave: Number(w[1]) });
      }
    }
  }
  return order;
}

function section(text, heading, next) {
  const start = text.indexOf(heading);
  if (start < 0) {
    return '';
  }
  const rest = text.slice(start + heading.length);
  const end = rest.search(next);
  return end < 0 ? rest : rest.slice(0, end);
}

function channelMatrixSurfaces(text) {
  const idx = text.search(/Channel matrix/i);
  if (idx < 0) {
    return null;
  }
  const lines = text.slice(idx).split('\n');
  const start = lines.findIndex((l) => l.trim().startsWith('|'));
  if (start < 0) {
    return null;
  }
  const rows = [];
  for (const l of lines.slice(start)) {
    if (!l.trim().startsWith('|')) {
      break;
    }
    rows.push(l.split('|').slice(1, -1).map((c) => c.trim()));
  }
  const header = rows[0].map((h) => h.toLowerCase());
  const body = rows.slice(2);
  const used = (pred, active) => {
    const col = header.findIndex(pred);
    return col >= 0 && body.some((r) => active.test(r[col] || ''));
  };
  const surfaces = [];
  if (used((h) => h === 'web', /complete|partial/i)) {
    surfaces.push('donor-web');
  }
  if (used((h) => h.includes('bot'), /complete|partial|handoff/i)) {
    surfaces.push('donor-bot');
  }
  if (used((h) => h.includes('mini app'), /complete|partial/i)) {
    surfaces.push('mini-app');
  }
  return surfaces;
}

function keywordSurfaces(text) {
  const s = new Set();
  if (/mini app/i.test(text)) {
    s.add('mini-app');
  }
  if (/staff bot/i.test(text)) {
    s.add('staff-bot');
  }
  if (/(donor )?bot(?! api)/i.test(text.replace(/staff bot/gi, ''))) {
    s.add('donor-bot');
  }
  if (/admin portal/i.test(text)) {
    s.add('admin-web');
  }
  if (/blood center portal|centre portal/i.test(text)) {
    s.add('centre-web');
  }
  if (/\bweb\b|public|landing|donor home|the page/i.test(text)) {
    s.add('donor-web');
  }
  return [...s];
}

// Features whose surfaces the heuristics cannot see (no PRD yet, or a channel named in the title).
const SURFACE_OVERRIDES = {
  'BOT-02': ['donor-bot'],
  'BOT-03': ['donor-bot'],
  'BOT-04': ['mini-app'],
  'BOT-05': ['mini-app', 'donor-bot'],
  'BOT-06': [],
  'ONB-06': ['centre-web', 'staff-bot'],
  'NTF-06': [],
  'NTF-07': [],
  'ACC-04': ['donor-web', 'mini-app'],
  'ACC-06': ['donor-web', 'mini-app', 'donor-bot'],
  'ACC-08': ['centre-web', 'admin-web'],
  'ACC-09': ['donor-web', 'admin-web'],
  'NTF-02': ['donor-web', 'mini-app', 'donor-bot'],
  'NTF-04': ['donor-web', 'mini-app'],
  'PRV-05': ['donor-web', 'mini-app'],
  'PUB-02': ['donor-web'],
  'PUB-04': ['donor-web', 'mini-app'],
  'PUB-05': ['donor-web'],
  'PUB-10': ['donor-web'],
  'HOS-02': ['centre-web', 'admin-web'],
  'HOS-03': ['centre-web'],
  'HOS-04': ['centre-web'],
  'HOS-05': ['centre-web'],
};

const SURFACE_ORDER = ['backend', 'donor-web', 'centre-web', 'admin-web', 'mini-app', 'donor-bot', 'staff-bot'];

function surfacesFor(feature, text) {
  const s = new Set(['backend']);
  const entry = section(text, '### 5.1 Entry points', /\n### /);
  const screens = section(text, '### 5.5', /\n## /);
  if (feature.portal_code === 'DON') {
    const matrix = channelMatrixSurfaces(text);
    (matrix && matrix.length ? matrix : ['donor-web']).forEach((x) => s.add(x));
  } else if (feature.portal_code === 'BCP') {
    s.add('centre-web');
    if (/staff bot/i.test(entry)) {
      s.add('staff-bot');
    }
  } else if (feature.portal_code === 'ADM') {
    s.add('admin-web');
  } else if (screens.trim()) {
    keywordSurfaces(screens).forEach((x) => s.add(x));
  }
  if (SURFACE_OVERRIDES[feature.id]) {
    return ['backend', ...SURFACE_OVERRIDES[feature.id]];
  }
  return SURFACE_ORDER.filter((x) => s.has(x));
}

// --- Build ---

function build() {
  const plan = readJson(path.join(DOCS, 'prd', 'plan.json'));
  const ids = readJson(path.join(DOCS, '.confluence-ids.json'));
  const pages = ids.pages;
  const wiki = ids.space.base;
  const paths = prdPaths();
  const order = buildOrder();
  const previous = fs.existsSync(OUT) ? readJson(OUT) : null;
  const oldKeys = {};
  if (previous) {
    [...previous.epics, ...previous.tasks].forEach((x) => {
      if (x.key) {
        oldKeys[x.id || x.code] = x.key;
      }
    });
  }
  const byId = Object.fromEntries(plan.features.map((f) => [f.id, f]));
  const areaByCode = Object.fromEntries(plan.areas.map((a) => [a.area_code, a]));

  const epics = [
    { ...ENG_EPIC, key: oldKeys.ENG || null },
    ...plan.areas.map((a) => {
      const page = pages.areas[a.area_code];
      return {
        code: a.area_code,
        summary: `${a.area_code} · ${a.area}`,
        description:
          `${a.description}\n\n**Portal:** ${a.portal} (${a.portal_code})  \n` +
          `**PRDs:** \`${path.relative(ROOT, a.dir)}/\`` +
          (page ? `  \n**Confluence:** [${page.title}](${wiki}/spaces/${ids.space.key}/pages/${page.id})` : ''),
        key: oldKeys[a.area_code] || null,
      };
    }),
  ];

  const features = order.map(({ id, phase, wave }) => {
    const f = byId[id];
    const written = Boolean(paths[id]);
    const file = written ? paths[id][0] : path.relative(ROOT, f.file_path);
    const text = written ? fs.readFileSync(path.join(ROOT, file), 'utf8') : '';
    const page = pages.features[id];
    const kind = f.portal_code !== 'PLT' || PLT_SLICES.has(id) ? 'slice' : 'horizontal';
    return {
      id,
      title: f.name,
      kind,
      priority: f.priority,
      portal: f.portal_code,
      epic: f.area_code,
      phase,
      wave,
      release: phase,
      depends_on: [...(EXTRA_DEPS[id] || []), ...f.depends_on],
      surfaces: surfacesFor(f, text),
      summary_text: f.summary,
      prd_path: file,
      prd_written: written,
      confluence_url: page ? `${wiki}/spaces/${ids.space.key}/pages/${page.id}` : null,
      note: EXTRA_NOTES[id] || null,
      key: oldKeys[id] || null,
    };
  });

  const eng = (phase) => ENG_TASKS.filter((t) => t.phase === phase).map((t) => ({
    id: t.id,
    title: t.title,
    kind: t.kind,
    priority: phase === 'P5' ? 'V1' : phase === 'P6' ? 'V2' : 'MVP',
    portal: null,
    epic: 'ENG',
    phase: phase === 'GO-LIVE' ? 'P2' : phase,
    wave: phase === 'GO-LIVE' ? 99 : 0,
    release: phase === 'GO-LIVE' ? 'P2' : phase,
    depends_on: t.deps,
    surfaces: t.surfaces,
    summary_text: null,
    prd_path: null,
    prd_written: null,
    confluence_url: null,
    note: null,
    key: oldKeys[t.id] || null,
  }));

  const inPhase = (p) => features.filter((x) => x.phase === p);
  const tasks = [
    ...eng('P-ENG'),
    ...inPhase('P0'), ...inPhase('P1'), ...inPhase('P2'),
    ...eng('GO-LIVE'),
    ...inPhase('P3'), ...inPhase('P4'),
    ...eng('P5'), ...inPhase('P5'),
    ...eng('P6'), ...inPhase('P6'),
  ].map((t, i) => ({ ...t, order: i + 1 }));

  assignBatches(tasks);
  const releases = RELEASES.map((r) => ({
    ...r,
    id: previous ? (previous.releases.find((x) => x.code === r.code) || {}).id || null : null,
  }));
  const out = {
    generated_by: 'tools/plan/plan.js',
    site: SITE,
    cloudId: CLOUD_ID,
    project: PROJECT,
    releases,
    epics,
    tasks,
  };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  return out;
}

// A batch never mixes releases and never holds a task together with one it depends on.
function assignBatches(tasks) {
  let batch = 0;
  let current = [];
  let currentRelease = null;
  const inCurrent = new Set();
  for (const t of tasks) {
    const clash = t.depends_on.some((d) => inCurrent.has(d));
    if (current.length && (clash || t.release !== currentRelease || current.length >= BATCH_SIZE)) {
      batch += 1;
      current = [];
      inCurrent.clear();
    }
    currentRelease = t.release;
    current.push(t);
    inCurrent.add(t.id);
    t.batch = batch + 1;
  }
}

// --- Checks ---

function check(planOut) {
  const errors = [];
  const plan = readJson(path.join(DOCS, 'prd', 'plan.json'));
  const paths = prdPaths();
  const featureIds = plan.features.map((f) => f.id);
  const position = Object.fromEntries(planOut.tasks.map((t) => [t.id, t.order]));
  for (const id of featureIds) {
    const n = planOut.tasks.filter((t) => t.id === id).length;
    if (n !== 1) {
      errors.push(`${id} appears ${n} times`);
    }
    if (paths[id] && paths[id].length !== 1) {
      errors.push(`${id} has ${paths[id].length} PRD files`);
    }
  }
  for (const t of planOut.tasks) {
    for (const d of t.depends_on) {
      if (!(d in position)) {
        errors.push(`${t.id} depends on unknown ${d}`);
      } else if (position[d] >= position[t.id]) {
        errors.push(`${t.id} (#${position[t.id]}) depends on later ${d} (#${position[d]})`);
      }
      const dep = planOut.tasks.find((x) => x.id === d);
      if (dep && dep.batch === t.batch) {
        errors.push(`${t.id} and its dependency ${d} share batch ${t.batch}`);
      }
    }
  }
  return errors;
}

// --- Jira payloads ---

function keyOf(planOut, id) {
  const t = planOut.tasks.find((x) => x.id === id);
  return t && t.key;
}

function link(key) {
  return `[${key}](${SITE}/browse/${key})`;
}

function description(planOut, t) {
  const lines = [];
  if (t.prd_path) {
    lines.push(`**Feature:** ${t.id} — ${t.title} (${t.priority}, ${t.portal})`);
    lines.push('');
    lines.push(t.summary_text);
    lines.push('');
    lines.push(`**PRD:** \`${t.prd_path}\`` + (t.prd_written ? '' : ' (not written yet)') +
      (t.confluence_url ? ` · [Confluence page](${t.confluence_url})` : ''));
    if (!t.prd_written) {
      lines.push('');
      lines.push('**PRD missing:** write the PRD at that path from `docs/PRD-TEMPLATE.md` (and publish it) before the grill.');
    }
  } else {
    lines.push(`**Engineering task:** ${t.id} (${t.kind}, no PRD)`);
  }
  if (t.note) {
    lines.push('');
    lines.push(`**Note:** ${t.note}`);
  }
  const deps = t.depends_on.map((d) => {
    const k = keyOf(planOut, d);
    if (!k) {
      throw new Error(`${t.id}: dependency ${d} has no Jira key yet`);
    }
    return `${d} ${link(k)}`;
  });
  lines.push('');
  lines.push(`- **Depends on:** ${deps.length ? deps.join(', ') : 'none'}`);
  lines.push(`- **Surfaces:** ${t.surfaces.length ? t.surfaces.join(', ') : 'none (non-code task)'}`);
  const release = planOut.releases.find((r) => r.code === t.release);
  lines.push(`- **Release:** ${release.name}` + (t.wave && t.wave < 99 ? `, wave ${t.wave}` : ''));
  lines.push('');
  lines.push(`> ${GATE_LINE}`);
  return lines.join('\n');
}

function payload(planOut, t) {
  const epic = planOut.epics.find((e) => e.code === t.epic);
  if (!epic.key) {
    throw new Error(`epic ${t.epic} has no Jira key yet`);
  }
  const release = planOut.releases.find((r) => r.code === t.release);
  return {
    id: t.id,
    cloudId: CLOUD_ID,
    projectKey: PROJECT,
    issueType: 'Task',
    parent: epic.key,
    summary: `${t.id} · ${t.title}`,
    labels: [t.kind, ...t.surfaces, ...(t.prd_written === false ? ['prd-missing'] : [])],
    additional_fields: { fixVersions: [{ name: release.name }] },
    description: description(planOut, t),
  };
}

// --- Markdown ---

function renderMd(planOut, summaryOnly = false) {
  const rel = Object.fromEntries(planOut.releases.map((r) => [r.code, r.name]));
  const keyCell = (k) => (k ? `[${k}](${SITE}/browse/${k})` : '—');
  const out = [];
  out.push('# Implementation plan');
  out.push('');
  out.push(
    `The work to build Bedonor, decomposed into epics and tasks in the Jira project [${PROJECT}](${SITE}/jira/software/c/projects/${PROJECT}/issues). ` +
    'Jira is the source of truth for status; this page and `tools/plan/implementation-plan.json` are generated by ' +
    '`tools/plan/plan.js` and record the structure and each task\'s Jira key. The plan is a decomposition only: ' +
    'the behaviour of every feature is in its PRD, and the details of every task are settled in a grill session before it starts.',
  );
  out.push('');
  out.push('## Conventions');
  out.push('');
  out.push('- **Epics.** One epic per feature area (36, e.g. `ACC · Accounts, Identity and Access`) plus one engineering epic, `ENG · Engineering foundations and go-live`, for work that has no PRD.');
  out.push('- **Tasks.** One task per PRD (226), named `<feature ID> · <feature name>`; engineering tasks are named `ENG-nn · <title>`. A task is split or merged only when its grill shows it should be.');
  out.push('- **Kind labels.** `slice`: a feature delivered end to end across its surfaces (every DON, BCP and ADM feature, and Platform features led by a user journey). `horizontal`: shared platform capability (the other Platform features) or engineering work with no PRD. `decision`: an architecture choice made at its grill and recorded as an ADR in `docs/architecture/`.');
  out.push('- **Surface labels.** `backend`, `donor-web`, `centre-web`, `admin-web`, `mini-app`, `donor-bot`, `staff-bot`. Derived from each PRD\'s channel matrix or screens; a hint for the grill, not a contract. There is no native mobile app: mobile means responsive web plus the Telegram mini app.');
  out.push('- **Releases (build order).** One Jira release per phase of the feature inventory\'s suggested implementation order, plus `P-ENG` for the engineering foundations, which all come first. The pilot go-live tasks close `P2`; plumbing that only V1 or V2 features need opens `P5` or `P6`.');
  out.push('- **What to do next.** Tasks were created in build order, so the next task is the highest-ranked open task: `project = ' + PROJECT + ' AND issuetype = Task AND statusCategory = "To Do" ORDER BY Rank`. Work is sequential (one person with Claude Code); before starting a task, check that every key under "Depends on" is Done.');
  out.push('- **Missing PRDs.** On 6 December 2026, 134 of the 226 PRDs were not yet written (the PRD pipeline stopped partway) and the Confluence feature pages were still placeholders. Those tasks carry the `prd-missing` label; the PRD is written from `docs/PRD-TEMPLATE.md` when the task comes up, before its grill.');
  out.push('- **Dependencies.** Listed as Jira keys in each task\'s description (no Jira links); every prerequisite comes earlier in the backlog.');
  out.push('- **Before every task.** Run /grill-me over the PRD §14 open questions, the applicable OD rows, assumptions inherited from dependency PRDs, UX and tech choices, plus any other questions. Product answers go into the PRD (§14 marked resolved), policy answers into `docs/foundations/04-open-decisions-register.md`, tech answers into an ADR; a comment on the Jira task summarises them.');
  out.push('');
  out.push('## Releases');
  out.push('');
  out.push('| Release | Tasks | Features |');
  out.push('|---|---|---|');
  for (const r of planOut.releases) {
    const ts = planOut.tasks.filter((t) => t.release === r.code);
    out.push(`| ${r.name} | ${ts.length} | ${ts.filter((t) => t.prd_path).length} |`);
  }
  out.push('');
  out.push('## Epics');
  out.push('');
  out.push('| Epic | Key | Tasks | Features | Releases |');
  out.push('|---|---|---|---|---|');
  for (const e of planOut.epics) {
    const ts = planOut.tasks.filter((t) => t.epic === e.code);
    const rels = [...new Set(ts.map((t) => t.release))].join(', ');
    out.push(`| ${e.summary} | ${keyCell(e.key)} | ${ts.length} | ${ts.filter((t) => t.prd_path).length} | ${rels} |`);
  }
  if (summaryOnly) {
    out.push('');
    out.push('The task list of every epic, with its Jira key, kind, release, surfaces, PRD status and dependencies, is in Jira and in `docs/implementation-plan.md` in the repository (too long for one Confluence page).');
    out.push('');
    return out.join('\n');
  }
  out.push('');
  out.push('## Tasks by epic');
  for (const e of planOut.epics) {
    const ts = planOut.tasks.filter((t) => t.epic === e.code);
    out.push('');
    out.push(`### ${e.summary} (${keyCell(e.key)})`);
    out.push('');
    out.push('| # | Task | Key | Kind | Release | Surfaces | PRD | Depends on |');
    out.push('|---|---|---|---|---|---|---|---|');
    for (const t of ts) {
      const prd = t.prd_written === null ? '—' : t.prd_written ? 'written' : 'missing';
      out.push(`| ${t.order} | ${t.id} · ${t.title} | ${keyCell(t.key)} | ${t.kind} | ${t.release} | ${t.surfaces.join(', ')} | ${prd} | ${t.depends_on.join(', ') || '—'} |`);
    }
  }
  out.push('');
  return out.join('\n');
}

// --- CLI ---

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'build') {
    const p = build();
    const errors = check(p);
    console.log(`tasks ${p.tasks.length}, epics ${p.epics.length}, batches ${Math.max(...p.tasks.map((t) => t.batch))}`);
    console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'checks passed');
    process.exitCode = errors.length ? 1 : 0;
    return;
  }
  const p = readJson(OUT);
  if (cmd === 'check') {
    const errors = check(p);
    console.log(errors.length ? errors.join('\n') : 'checks passed');
  } else if (cmd === 'batches') {
    const n = Math.max(...p.tasks.map((t) => t.batch));
    for (let b = 1; b <= n; b += 1) {
      const ts = p.tasks.filter((t) => t.batch === b);
      const done = ts.filter((t) => t.key).length;
      console.log(`batch ${b}: ${ts[0].release} ${ts.length} tasks, ${done} created — ${ts.map((t) => t.id).join(' ')}`);
    }
  } else if (cmd === 'batch') {
    const b = Number(args[0]);
    const items = p.tasks.filter((t) => t.batch === b && !t.key).map((t) => payload(p, t));
    console.log(JSON.stringify(items, null, 1));
  } else if (cmd === 'record') {
    for (const pair of args) {
      const [id, key] = pair.split('=');
      const item = p.tasks.find((t) => t.id === id) || p.epics.find((e) => e.code === id);
      const release = p.releases.find((r) => r.code === id);
      if (item) {
        item.key = key;
      } else if (release) {
        release.id = key;
      } else {
        throw new Error(`unknown id ${id}`);
      }
    }
    fs.writeFileSync(OUT, JSON.stringify(p, null, 2) + '\n');
    console.log(`recorded ${args.length}`);
  } else if (cmd === 'md') {
    fs.writeFileSync(MD_OUT, renderMd(p));
    fs.mkdirSync(path.dirname(SUMMARY_OUT), { recursive: true });
    fs.writeFileSync(SUMMARY_OUT, renderMd(p, true));
    console.log(`wrote ${path.relative(ROOT, MD_OUT)} and ${path.relative(ROOT, SUMMARY_OUT)}`);
  } else {
    console.log('usage: plan.js build|check|batches|batch <n>|record ID=KEY...|md');
  }
}

main();
