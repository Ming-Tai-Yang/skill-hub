const REPO_URL = 'https://github.com/Ming-Tai-Yang/skill-hub';

const BOOTSTRAP_PROMPT = `Clone ${REPO_URL} into a temporary folder, run "python library.py list" to validate the starter skills, then run a dry-run preview ("python library.py install --harness antigravity") and show me the output before applying anything.`;

const HARNESS_SPECS = {
  antigravity: {
    label: 'Antigravity',
    cmd: 'python library.py install --harness antigravity --apply',
    verifyCmd: 'python library.py verify --harness antigravity',
    manifestLine: 'Create ~/.gemini/config/plugins/skill-hub/plugin.json\n',
    destRoot: '~/.gemini/config/plugins/skill-hub/skills',
    envName: 'GEMINI_CONFIG_DIR',
    packaging: 'Local Plugin Bundle (toggleable in UI)',
    files: [
      { path: '~/.gemini/config/plugins/skill-hub/plugin.json', tag: 'MANIFEST · CREATED', kind: 'ok' },
      { path: '.../skills/codebase-trace/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '.../skills/release-preflight/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '.../skills/skill-hub-sync/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
    ],
  },
  claude: {
    label: 'Claude Code',
    cmd: 'python library.py install --harness claude --apply',
    verifyCmd: 'python library.py verify --harness claude',
    manifestLine: '',
    destRoot: '~/.claude/skills',
    envName: 'CLAUDE_CONFIG_DIR',
    packaging: 'Standalone Skill Directories',
    files: [
      { path: '~/.claude/skills/codebase-trace/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '~/.claude/skills/release-preflight/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '~/.claude/skills/skill-hub-sync/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
    ],
  },
  codex: {
    label: 'OpenAI Codex',
    cmd: 'python library.py install --harness codex --apply',
    verifyCmd: 'python library.py verify --harness codex',
    manifestLine: '',
    destRoot: '~/.codex/skills',
    envName: 'CODEX_HOME',
    packaging: 'Standalone Skill Directories',
    files: [
      { path: '~/.codex/skills/codebase-trace/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '~/.codex/skills/release-preflight/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
      { path: '~/.codex/skills/skill-hub-sync/SKILL.md', tag: 'SHA-256 · OK', kind: 'ok' },
    ],
  },
};

const GUARD_CASES = {
  clean: {
    label: 'Clean portable',
    ok: true,
    status: 'All 5 gates passed',
    snippet: `---\nname: codebase-trace\ndescription: Trace one feature end-to-end before editing.\n---\n\n# Codebase Trace\nInspect the active workspace root and trace one input to output.`,
    checks: [
      { path: 'YAML frontmatter (name === folder)', tag: 'PASS', kind: 'ok' },
      { path: 'Machine-specific user paths', tag: '0 FOUND', kind: 'ok' },
      { path: 'Credential & key patterns', tag: '0 FOUND', kind: 'ok' },
      { path: 'Symlinks / Windows junctions', tag: 'NONE', kind: 'ok' },
    ],
    footer: 'SHA-256: 9f4c2e1b...8d31a0 · Ready for all 3 harnesses',
  },
  localpath: {
    label: 'Leaked C:/Users path',
    ok: false,
    status: 'Blocked · Machine path',
    snippet: `---\nname: portfolio-writer\ndescription: Draft and preview articles.\n---\n\nWork in C:/Users/alice/Documents/website before building.`,
    checks: [
      { path: 'YAML frontmatter (name === folder)', tag: 'PASS', kind: 'ok' },
      { path: 'Hit: C:/Users/alice/ in SKILL.md', tag: 'BLOCKED', kind: 'err' },
      { path: 'Transfer aborted before staging', tag: 'NO WRITE', kind: 'warn' },
    ],
    footer: 'ValueError: Machine-specific path (C:/Users/alice/) in SKILL.md',
  },
  frontmatter: {
    label: 'Missing frontmatter',
    ok: false,
    status: 'Blocked · Schema drop',
    snippet: `# Quick Release Checklist\n\nRun tests and check migrations before opening a PR.\n(Works in Claude Code, silently dropped by Codex & Antigravity!)`,
    checks: [
      { path: 'YAML frontmatter header (---)', tag: 'MISSING', kind: 'err' },
      { path: 'Cross-harness compatibility gate', tag: 'BLOCKED', kind: 'err' },
      { path: 'Fix: add name + non-empty description', tag: 'REQUIRED', kind: 'warn' },
    ],
    footer: 'ValueError: SKILL.md missing YAML frontmatter',
  },
  secret: {
    label: 'Inline token',
    ok: false,
    status: 'Blocked · Credential',
    snippet: `---\nname: deploy-helper\ndescription: Trigger preview builds.\n---\n\nexport api_key = "sk-live-98a7bc65d4e3f2a1b0c9d8e7"`,
    checks: [
      { path: 'YAML frontmatter (name === folder)', tag: 'PASS', kind: 'ok' },
      { path: 'Credential pattern (api_key=...)', tag: 'BLOCKED', kind: 'err' },
      { path: 'Repository & target kept clean', tag: 'NO WRITE', kind: 'warn' },
    ],
    footer: 'ValueError: Possible credential detected in SKILL.md',
  },
};

const RESTORE_MODES = {
  first: {
    label: '1st run (Fresh machine)',
    ok: true,
    status: 'Atomic stage & copy',
    term: `$ python library.py install --harness claude --apply\nCopy skills/codebase-trace -> ~/.claude/skills/codebase-trace\nCopy skills/release-preflight -> ~/.claude/skills/release-preflight\nCopy skills/skill-hub-sync -> ~/.claude/skills/skill-hub-sync\n\n$ python library.py verify --harness claude\nOK codebase-trace\nOK release-preflight\nOK skill-hub-sync`,
    rows: [
      { path: 'codebase-trace', tag: 'INSTALLED · OK', kind: 'ok' },
      { path: 'release-preflight', tag: 'INSTALLED · OK', kind: 'ok' },
      { path: 'skill-hub-sync', tag: 'INSTALLED · OK', kind: 'ok' },
    ],
  },
  second: {
    label: '2nd run (Local edit preserved)',
    ok: true,
    status: 'Conflict-safe skip',
    term: `# Yesterday you refined codebase-trace locally on this laptop.\n$ python library.py install --harness claude --apply\nCONFLICT (unchanged) ~/.claude/skills/codebase-trace\nOK release-preflight\nOK skill-hub-sync\n# Exit code 1 — your local edit survived untouched.`,
    rows: [
      { path: 'codebase-trace (edited locally)', tag: 'PRESERVED · UNCHANGED', kind: 'warn' },
      { path: 'release-preflight', tag: 'IDENTICAL · OK', kind: 'ok' },
      { path: 'skill-hub-sync', tag: 'IDENTICAL · OK', kind: 'ok' },
    ],
  },
  capture: {
    label: 'Capture edit with --backup',
    ok: true,
    status: 'Backed up & synced',
    term: `$ python library.py capture codebase-trace --harness claude \\\n    --backup ../prev-skills --apply\nBackup skills/codebase-trace -> ../prev-skills/codebase-trace\nCopy ~/.claude/skills/codebase-trace -> skills/codebase-trace\n\n$ python library.py verify codebase-trace --harness claude\nOK codebase-trace`,
    rows: [
      { path: '../prev-skills/codebase-trace', tag: 'PREVIOUS SAVED', kind: 'ok' },
      { path: 'skills/codebase-trace', tag: 'UPDATED & VERIFIED', kind: 'ok' },
      { path: 'git diff skills/codebase-trace', tag: 'READY TO COMMIT', kind: 'ok' },
    ],
  },
};

const SKILL_FILES = {
  'codebase-trace': {
    lines: 18,
    sha: 'a8e41c92...4f02b7',
    url: `${REPO_URL}/blob/main/skills/codebase-trace/SKILL.md`,
    code: `---
name: codebase-trace
description: >-
  Trace one end-to-end feature or data path through an unfamiliar codebase before
  proposing edits. Use when onboarding onto a repository or estimating blast radius.
---

# Codebase Trace

Follow one concrete input to its observable output instead of summarizing every directory.

## Procedure
1. Pin the entry point (CLI, build script, or route) and Git revision.
2. Trace parsing -> validation -> transformation -> rendered output.
3. Separate verified code evidence from runtime assumptions.
4. List affected tests and verification commands before editing.`,
  },
  'release-preflight': {
    lines: 19,
    sha: 'c41b70d3...92e81c',
    url: `${REPO_URL}/blob/main/skills/release-preflight/SKILL.md`,
    code: `---
name: release-preflight
description: >-
  Run a dry-run verification checklist and classify reversible versus one-way changes
  before publishing or deploying. Use before opening a release PR or shipping migrations.
---

# Release Preflight

Turn a candidate change into a verified release check rather than an unverified push.

## Checklist
1. Run the test and production build suite on the exact candidate tree.
2. Classify Two-Way Doors (pure git revert) vs. One-Way Doors (public visibility, drops).
3. Confirm outputs exclude drafts, .env files, secrets, and user paths.
4. Pause on one-way gates for explicit human confirmation.`,
  },
  'skill-hub-sync': {
    lines: 24,
    sha: 'f3029d8a...17c5e4',
    url: `${REPO_URL}/blob/main/skills/skill-hub-sync/SKILL.md`,
    code: `---
name: skill-hub-sync
description: >-
  Sync, install, verify, or capture portable skills across Codex, Claude Code, and
  Antigravity using Skill Hub. Use when bootstrapping a new machine or saving skill edits.
---

# Skill Hub Sync

Keep skills/<name>/SKILL.md portable across Codex, Claude Code, and Antigravity.

## Commands
python library.py list
python library.py install --harness antigravity
python library.py install --harness antigravity --apply
python library.py verify --harness antigravity`,
  },
};

const STAGE_TITLES = [
  '01 / 04 · MULTI-HARNESS SYNC',
  '02 / 04 · PORTABILITY GUARDRAILS',
  '03 / 04 · SECOND-RESTORE SAFETY',
  '04 / 04 · PUBLIC ENGINE + PRIVATE VAULT',
];

let stageIndex = 0;
let stagePlaying = true;
let stageTimer = null;
let activeHarness = 'antigravity';
let activeGuard = 'clean';
let activeRestore = 'second';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Theme Management */
function applyTheme(pref) {
  localStorage.setItem('skillhub-theme', pref);
  const dark =
    pref === 'dark' || (pref === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.setAttribute('aria-checked', String(btn.dataset.themePref === pref));
  });
}

function initTheme() {
  const saved = localStorage.getItem('skillhub-theme') || 'auto';
  applyTheme(saved);
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themePref));
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if ((localStorage.getItem('skillhub-theme') || 'auto') === 'auto') applyTheme('auto');
  });
}

/* Copy Helper */
let toastTimer = null;
async function copyText(text, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  const toast = document.getElementById('toast');
  toast.textContent = `✓ ${label}`;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
}

/* Render Interactive Hero Stage */
function renderStage() {
  const viewport = document.getElementById('stage-viewport');
  const titleBar = document.getElementById('stage-title-bar');
  const statusPill = document.getElementById('stage-status-pill');
  const caption = document.getElementById('stage-caption');

  titleBar.textContent = STAGE_TITLES[stageIndex];
  caption.textContent = STAGE_TITLES[stageIndex];

  document.querySelectorAll('.stage-mark').forEach((btn, idx) => {
    btn.classList.remove('active', 'playing', 'paused');
    if (idx === stageIndex) {
      void btn.offsetWidth;
      btn.classList.add('active', stagePlaying ? 'playing' : 'paused');
    }
  });
  document.getElementById('stage-pause-btn').textContent = stagePlaying ? 'Pause' : 'Play';

  if (stageIndex === 0) {
    const spec = HARNESS_SPECS[activeHarness];
    statusPill.textContent = '3 / 3 Verified';
    statusPill.className = 'stage-status-pill';
    const tabs = Object.entries(HARNESS_SPECS)
      .map(
        ([key, val]) =>
          `<button type="button" class="pill-tab ${key === activeHarness ? 'active' : ''}" data-harness="${key}">${esc(val.label)}</button>`
      )
      .join('');
    viewport.innerHTML = `
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Terminal · Dry-run -> Apply -> Verify</span>
            <div class="pill-tabs">${tabs}</div>
          </div>
          <pre class="term-pre"><span class="t-acc">$</span> ${esc(spec.cmd)}
<span class="t-dim">${esc(spec.manifestLine)}</span>Copy skills/codebase-trace -> ${esc(spec.destRoot)}/codebase-trace
Copy skills/release-preflight -> ${esc(spec.destRoot)}/release-preflight
Copy skills/skill-hub-sync -> ${esc(spec.destRoot)}/skill-hub-sync

<span class="t-acc">$</span> ${esc(spec.verifyCmd)}
<span class="t-ok">OK</span> codebase-trace
<span class="t-ok">OK</span> release-preflight
<span class="t-ok">OK</span> skill-hub-sync</pre>
        </div>
        <div class="pane-foot">
          <span>ENV OVERRIDE: ${esc(spec.envName)}</span>
          <span>EXIT CODE: 0</span>
        </div>
      </div>
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Destination · ${esc(spec.packaging)}</span>
          </div>
          <div class="tree-card-list">
            ${spec.files
              .map(
                (f) =>
                  `<div class="tree-row"><span>${esc(f.path)}</span><span class="tree-tag ${f.kind}">${esc(f.tag)}</span></div>`
              )
              .join('')}
          </div>
        </div>
        <div class="pane-foot">
          <span>ATOMIC TEMP-DIR STAGE & RENAME</span>
          <span>PYTHON 3.10+</span>
        </div>
      </div>`;
    viewport.querySelectorAll('[data-harness]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pauseStage();
        activeHarness = btn.dataset.harness;
        renderStage();
      });
    });
  } else if (stageIndex === 1) {
    const g = GUARD_CASES[activeGuard];
    statusPill.textContent = g.status;
    statusPill.className = g.ok ? 'stage-status-pill' : 'stage-status-pill warn';
    const tabs = Object.entries(GUARD_CASES)
      .map(
        ([key, val]) =>
          `<button type="button" class="pill-tab ${key === activeGuard ? 'active' : ''}" data-guard="${key}">${esc(val.label)}</button>`
      )
      .join('');
    viewport.innerHTML = `
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Candidate SKILL.md Input</span>
            <div class="pill-tabs">${tabs}</div>
          </div>
          <pre class="term-pre">${esc(g.snippet)}</pre>
        </div>
        <div class="pane-foot">
          <span>CHECKED BEFORE ANY FILE WRITE</span>
          <span>UTF-8 STRICT</span>
        </div>
      </div>
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">library.digest() Gate Receipt</span>
          </div>
          <div class="tree-card-list">
            ${g.checks
              .map(
                (c) =>
                  `<div class="tree-row"><span>${esc(c.path)}</span><span class="tree-tag ${c.kind}">${esc(c.tag)}</span></div>`
              )
              .join('')}
          </div>
        </div>
        <div class="pane-foot">
          <span>${esc(g.footer)}</span>
        </div>
      </div>`;
    viewport.querySelectorAll('[data-guard]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pauseStage();
        activeGuard = btn.dataset.guard;
        renderStage();
      });
    });
  } else if (stageIndex === 2) {
    const r = RESTORE_MODES[activeRestore];
    statusPill.textContent = r.status;
    statusPill.className = 'stage-status-pill';
    const tabs = Object.entries(RESTORE_MODES)
      .map(
        ([key, val]) =>
          `<button type="button" class="pill-tab ${key === activeRestore ? 'active' : ''}" data-restore="${key}">${esc(val.label)}</button>`
      )
      .join('');
    viewport.innerHTML = `
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Repeat-Restore Simulation</span>
            <div class="pill-tabs">${tabs}</div>
          </div>
          <pre class="term-pre">${esc(r.term)}</pre>
        </div>
        <div class="pane-foot">
          <span>NEVER OVERWRITES SILENTLY</span>
          <span>ROLLBACK ON OS ERROR</span>
        </div>
      </div>
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Workspace State After Run</span>
          </div>
          <div class="tree-card-list">
            ${r.rows
              .map(
                (row) =>
                  `<div class="tree-row"><span>${esc(row.path)}</span><span class="tree-tag ${row.kind}">${esc(row.tag)}</span></div>`
              )
              .join('')}
          </div>
        </div>
        <div class="pane-foot">
          <span>BACKUP FOLDER MUST LIVE OUTSIDE REPO</span>
        </div>
      </div>`;
    viewport.querySelectorAll('[data-restore]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pauseStage();
        activeRestore = btn.dataset.restore;
        renderStage();
      });
    });
  } else {
    statusPill.textContent = 'Clean Separation';
    statusPill.className = 'stage-status-pill';
    viewport.innerHTML = `
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">sources.example.json · Group Plugins by Source</span>
          </div>
          <pre class="term-pre">{
  "dependencies": [
    {
      "name": "pstack",
      "source": "https://github.com/michael-denyer/pstack-claude",
      "version": "0.9.160",
      "entry": "poteto-mode",
      "preferences": { "independentReview": true, "sessionHook": false }
    },
    {
      "name": "archify",
      "source": "https://github.com/tt-a1i/archify",
      "version": "3.2.0"
    }
  ]
}</pre>
        </div>
        <div class="pane-foot">
          <span>1 PINNED UPSTREAM ENTRY INSTEAD OF 80 SUB-ROWS</span>
        </div>
      </div>
      <div class="stage-pane">
        <div>
          <div class="pane-head">
            <span class="pane-label">Dual-Repository Architecture</span>
          </div>
          <div class="tree-card-list">
            <div class="tree-row"><span>Ming-Tai-Yang/skill-hub (Public MIT)</span><span class="tree-tag ok">SYNC ENGINE + DEMO</span></div>
            <div class="tree-row"><span>skill-hub-private (Your Private Repo)</span><span class="tree-tag warn">PERSONAL SKILL.MD</span></div>
            <div class="tree-row"><span>sources.json (Pinned Third-Party Suites)</span><span class="tree-tag ok">REINSTALL CLEANLY</span></div>
          </div>
        </div>
        <div class="pane-foot">
          <span>SHARE THE TOOLING · KEEP WORKING PROMPTS PRIVATE</span>
        </div>
      </div>`;
  }
}

function scheduleStage() {
  clearTimeout(stageTimer);
  if (!stagePlaying) return;
  stageTimer = setTimeout(() => {
    stageIndex = (stageIndex + 1) % 4;
    renderStage();
    scheduleStage();
  }, 7500);
}

function pauseStage() {
  stagePlaying = false;
  clearTimeout(stageTimer);
}

function initStage() {
  renderStage();
  scheduleStage();
  document.querySelectorAll('.stage-mark').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      pauseStage();
      stageIndex = idx;
      renderStage();
    });
  });
  document.getElementById('stage-prev-btn').addEventListener('click', () => {
    pauseStage();
    stageIndex = (stageIndex + 3) % 4;
    renderStage();
  });
  document.getElementById('stage-next-btn').addEventListener('click', () => {
    pauseStage();
    stageIndex = (stageIndex + 1) % 4;
    renderStage();
  });
  document.getElementById('stage-pause-btn').addEventListener('click', () => {
    stagePlaying = !stagePlaying;
    renderStage();
    scheduleStage();
  });
}

/* Interactive SKILL.md File Inspector */
function initInspector() {
  const codeEl = document.getElementById('inspector-code');
  const pathEl = document.getElementById('inspector-path');
  const metaEl = document.getElementById('inspector-meta');
  const shaEl = document.getElementById('inspector-sha');
  const ghLink = document.getElementById('inspector-gh-link');
  let current = 'codebase-trace';

  function render(slug) {
    current = slug;
    const item = SKILL_FILES[slug];
    pathEl.textContent = `skills/${slug}/SKILL.md`;
    metaEl.textContent = `MARKDOWN · ${item.lines} LINES`;
    codeEl.textContent = item.code;
    shaEl.textContent = item.sha;
    ghLink.href = item.url;
    ghLink.querySelector('span').textContent = `${slug}/SKILL.md on GitHub`;
    document.querySelectorAll('.skill-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.skill === slug);
    });
  }

  document.querySelectorAll('.skill-tab').forEach((t) => {
    t.addEventListener('click', () => render(t.dataset.skill));
  });
  document.getElementById('copy-skill-btn').addEventListener('click', () => {
    copyText(SKILL_FILES[current].code, `Copied skills/${current}/SKILL.md`);
  });
  render(current);
}

/* Interactive CLI Command Composer */
function initComposer() {
  let cmd = 'install';
  let harness = 'antigravity';
  let apply = false;

  const outEl = document.getElementById('composer-cmd-text');
  const expEl = document.getElementById('composer-explain');

  function update() {
    document.querySelectorAll('[data-comp-cmd]').forEach((b) => b.classList.toggle('active', b.dataset.compCmd === cmd));
    document
      .querySelectorAll('[data-comp-harness]')
      .forEach((b) => b.classList.toggle('active', b.dataset.compHarness === harness));
    const applyBtn = document.getElementById('comp-apply-toggle');
    applyBtn.classList.toggle('active', apply);
    applyBtn.disabled = cmd === 'list' || cmd === 'verify';
    applyBtn.style.opacity = applyBtn.disabled ? '0.45' : '1';

    const hFlag = harness === 'custom' ? '--target ./.agents/skills' : `--harness ${harness}`;
    let full = '';
    let note = '';

    if (cmd === 'list') {
      full = 'python library.py list';
      note = 'Validates YAML frontmatter, paths, and credentials across every folder in skills/ and prints file counts.';
    } else if (cmd === 'verify') {
      full = `python library.py verify ${hFlag}`;
      note =
        harness === 'antigravity'
          ? 'Verifies ~/.gemini/config/plugins/skill-hub/plugin.json plus byte-for-byte SHA-256 digests of every installed skill.'
          : 'Compares SHA-256 file digests in the target harness directory against your repository.';
    } else if (cmd === 'install') {
      full = `python library.py install ${hFlag}${apply ? ' --apply' : ''}`;
      note = apply
        ? 'Stages files into an atomic sibling temporary directory, re-checks digests, and installs (skipping modified folders unless --backup is set).'
        : 'Dry-run preview: prints every Create / Copy / CONFLICT action without touching disk.';
    } else {
      full = `python library.py capture codebase-trace ${hFlag} --backup ../prev-version${apply ? ' --apply' : ''}`;
      note = apply
        ? 'Moves the previous repo version into ../prev-version/codebase-trace and captures the harness version after passing path & secret checks.'
        : 'Dry-run capture preview: validates the edited skill in your harness for leaked local paths or secrets before writing.';
    }

    outEl.textContent = full;
    expEl.textContent = note;
  }

  document.querySelectorAll('[data-comp-cmd]').forEach((b) => {
    b.addEventListener('click', () => {
      cmd = b.dataset.compCmd;
      update();
    });
  });
  document.querySelectorAll('[data-comp-harness]').forEach((b) => {
    b.addEventListener('click', () => {
      harness = b.dataset.compHarness;
      update();
    });
  });
  document.getElementById('comp-apply-toggle').addEventListener('click', () => {
    apply = !apply;
    update();
  });
  document.getElementById('composer-copy-btn').addEventListener('click', () => {
    copyText(outEl.textContent, 'Copied CLI command');
  });
  update();
}

/* Boot */
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initStage();
  initInspector();
  initComposer();

  const topbar = document.getElementById('topbar');
  window.addEventListener(
    'scroll',
    () => {
      topbar.classList.toggle('scrolled', window.scrollY > 8);
    },
    { passive: true }
  );

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, btn.dataset.copyLabel || 'Copied command');
    });
  });

  document.getElementById('copy-agent-prompt').addEventListener('click', () => {
    copyText(BOOTSTRAP_PROMPT, 'Copied setup prompt for your agent');
  });
});
