const REPO_URL = 'https://github.com/Ming-Tai-Yang/skill-hub';

const I18N = {
  en: {
    pageTitle: 'Skill Hub — Write one skill. Sync it everywhere.',
    navArch: 'Architecture',
    navExample: 'Example',
    navStart: 'Quickstart',
    navCta: 'GitHub',
    heroPill: 'Claude Code · OpenAI Codex · Google Antigravity',
    heroTitle1: 'Write one skill.',
    heroTitle2: 'Sync it everywhere',
    heroSub:
      'Write a SKILL.md once in one folder, run a single Python script, and sync it cleanly to every coding agent you use.',
    heroBtnGh: 'View on GitHub',
    heroBtnAgent: 'Copy preview prompt for your AI agent',
    heroCliHint: 'Or clone directly:',
    archEyebrow: 'SYSTEM ARCHITECTURE',
    archHeading: 'One skill, one script, three folders.',
    archSub:
      'Step through ① → ② → ③ or click any box in the diagram to trace how a skill is checked and synced across tools.',
    stepAll: 'Overview',
    step1Btn: '① Write SKILL.md',
    step2Btn: '② Run library.py',
    step3Btn: '③ Sync to tools',
    nextStepBtn: 'Next step →',
    svgTitle:
      'Skill Hub architecture: SKILL.md flows through library.py to Google Antigravity, Claude Code, and OpenAI Codex.',
    svgZone1: '1 · SKILL FOLDER (GIT)',
    svgZone2: '2 · SYNC SCRIPT',
    svgZone3: '3 · AI TOOL FOLDERS',
    svgEdge1: '① Read',
    svgEdge2: '② Sync',
    svgSkillDesc: 'Write your workflow once',
    svgSkillTag: 'Single source',
    svgSourcesOpt: 'optional manifest',
    svgSourcesDesc: '3rd-party plugin URLs',
    svgScriptMeta: 'Python 3.10+ · 0 deps',
    svgCheck1: '✓ Check --- header',
    svgCheck2: '✓ Block laptop paths',
    svgCheck3: '✓ Keep local edits',
    exEyebrow: 'SIMPLE EXAMPLE',
    exHeading: 'Write one SKILL.md, sync to three folders.',
    exSub:
      'Here is a minimal skill file. Before syncing, library.py does a quick check so a missing header or laptop-specific path won’t fail silently in another tool.',
    presetClean: '✓ Standard SKILL.md',
    presetHeader: '⚡ Missing --- header',
    presetPath: '⚡ Hardcoded laptop path',
    pgClearBtn: '✎ Test your own SKILL.md',
    outcomeEyebrow: 'SYNC RESULT BY DESTINATION',
    autofixLabel: '✨ Fix automatically',
    syncToLabel: 'Sync to:',
    applyToggleLabel: 'Apply changes (<code>--apply</code>)',
    qsEyebrow: 'QUICKSTART',
    qsHeading: 'Three steps to use it daily.',
    qsSub:
      'No background service and no extra packages—just a folder of Markdown skills and one Python script.',
    step1Title: 'Put your skill in skills/',
    step1Desc:
      'Keep your own private copy of <code>skill-hub</code> and add each workflow as a simple <code>skills/&lt;name&gt;/SKILL.md</code> file.',
    step2Title: 'Preview, then add --apply',
    step2Desc:
      'Run once without <code>--apply</code> to preview what will be copied. Add <code>--apply</code> to write into the target tool’s folder.',
    step3Title: 'Sync to your other tools',
    step3Desc:
      'Switch <code>--harness</code> to <code>codex</code> or <code>antigravity</code> anytime—or run <code>capture</code> if you edited a skill locally and want to save it back.',
    faqHeading: 'Quick answers.',
    faqSub: 'Questions or suggestions?',
    faqIssueLink: 'Open an issue on GitHub ↗',
    faqQ1: 'Why run a script instead of symlinking folders?',
    faqA1:
      'Many agent sandboxes block symlinks or Windows junctions, and Antigravity needs a <code>plugin.json</code> wrapper rather than a plain folder. Running <code>library.py</code> adapts the layout automatically and checks the file header first.',
    faqQ2: 'What if I tweaked a skill directly inside Claude Code or Codex?',
    faqA2:
      '<code>library.py</code> compares file hashes before copying. If a local file was edited, it skips overwriting by default so you don’t lose work—and you can run <code>python library.py capture &lt;skill&gt;</code> to pull that update back into your repo.',
    faqQ3: 'Why keep a public repo and a private repo?',
    faqA3:
      'The public <code>Ming-Tai-Yang/skill-hub</code> repo shares the MIT sync script and generic starter skills. Your private repo stores your personal or work-specific prompts so you can sync across computers without exposing internal workflows.',
    ctaHeading: 'Write once, sync to every agent',
    ctaSub: 'Grab the zero-dependency Python script on GitHub, or let your AI agent run a dry-run preview first.',
    ctaBtnGh: 'Open Repository on GitHub',
    ctaBtnAgent: 'Copy agent preview prompt',
    footerTagline: 'One folder of SKILL.md files, synced cleanly across your AI coding tools.',
    footerColGuide: 'Guide',
    footerColRepo: 'Open Source',
    footerColAuthor: 'Author',
    footerFieldNote: 'Design Field Note ↗',
    footerLicense: 'MIT License · Zero external runtime dependencies',
    motionLive: 'Live',
    motionStill: 'Still',
    toastCopied: 'Copied to clipboard',
    toastPrompt: 'Copied safe preview prompt for your AI agent',
    agentPrompt: `Clone ${REPO_URL} into a temporary folder, run "python library.py list" to inspect the starter skills, then run a dry-run preview ("python library.py install --harness antigravity") without --apply and show me what it would do before installing anything.`,
  },
  zh: {
    pageTitle: 'Skill Hub — 寫好一份 Skill，一鍵同步到所有工具',
    navArch: '雲端架構圖',
    navExample: '簡單實例',
    navStart: '三步上手',
    navCta: 'GitHub',
    heroPill: '同時支援 Claude Code · OpenAI Codex · Google Antigravity',
    heroTitle1: '寫好一份 Skill，',
    heroTitle2: '同步到每一套工具',
    heroSub:
      '在同一個資料夾寫好 SKILL.md，執行一支零依賴 Python 腳本，就能自動同步到 Claude Code、OpenAI Codex 與 Google Antigravity。',
    heroBtnGh: '前往 GitHub 查看',
    heroBtnAgent: '複製「交給 AI Agent 預覽」指令',
    heroCliHint: '或直接 Clone：',
    archEyebrow: '系統運作架構',
    archHeading: '寫好一份技能，透過腳本同步到各處。',
    archSub:
      '點選上方 ① → ② → ③ 漸進步驟（或直接點圖中任一方塊），就能看懂一份技能如何從資料夾分發到不同工具。',
    stepAll: '完整全覽',
    step1Btn: '① 寫好 SKILL.md',
    step2Btn: '② 執行同步腳本',
    step3Btn: '③ 同步到各處',
    nextStepBtn: '下一步 →',
    svgTitle:
      'Skill Hub 架構圖：寫好一份 SKILL.md，透過 library.py 同步到 Google Antigravity、Claude Code 與 OpenAI Codex。',
    svgZone1: '1 · 你的技能資料夾 (Git)',
    svgZone2: '2 · Python 同步腳本',
    svgZone3: '3 · 各家 AI 工具目錄',
    svgEdge1: '① 讀取',
    svgEdge2: '② 同步',
    svgSkillDesc: '只需要維護這一份原稿',
    svgSkillTag: '唯一來源',
    svgSourcesOpt: '選填清單',
    svgSourcesDesc: '記錄外部外掛網址',
    svgScriptMeta: 'Python 3.10+ · 零依賴',
    svgCheck1: '✓ 檢查開頭 --- 格式',
    svgCheck2: '✓ 攔截本機專屬路徑',
    svgCheck3: '✓ 改過的檔案不硬蓋',
    exEyebrow: '簡單實例',
    exHeading: '寫好一份 SKILL.md，同步到三個地方。',
    exSub:
      '下面就是一份最簡單的技能檔。同步前 library.py 會順手幫你檢查格式，避免少寫開頭或寫死電腦路徑，換一套工具就讀不到。',
    presetClean: '✓ 標準寫法',
    presetHeader: '⚡ 漏寫開頭 ---',
    presetPath: '⚡ 寫死本機路徑',
    pgClearBtn: '✎ 貼上自己的 SKILL.md',
    outcomeEyebrow: '同步到各工具的結果',
    autofixLabel: '✨ 一鍵補齊修正',
    syncToLabel: '同步目標：',
    applyToggleLabel: '正式寫入 (<code>--apply</code>)',
    qsEyebrow: '三步上手',
    qsHeading: '日常使用只要三個步驟。',
    qsSub: '不用裝額外套件、也不用開背景程式——就是一個技能資料夾配上一支 Python 腳本。',
    step1Title: '把技能放進 skills/',
    step1Desc:
      '在自己的 Private 倉庫裡，把寫好的工作流存成單純的 <code>skills/&lt;名稱&gt;/SKILL.md</code>。',
    step2Title: '先預覽，再加 --apply',
    step2Desc:
      '不加 <code>--apply</code> 時只會印出預覽清單、不會動到硬碟；確認無誤後加上 <code>--apply</code> 即可同步。',
    step3Title: '隨時同步到其他工具',
    step3Desc:
      '把 <code>--harness</code> 換成 <code>codex</code> 或 <code>antigravity</code> 就能分發過去；若在本地改過也能用 <code>capture</code> 收回。',
    faqHeading: '常見問題。',
    faqSub: '有其他問題或建議？',
    faqIssueLink: '到 GitHub 開 Issue ↗',
    faqQ1: '為什麼用腳本同步，而不是直接建捷徑（Symlink）？',
    faqA1:
      '許多 Agent 沙盒會阻擋 Symlink 或 Windows Junction，而且 Antigravity 需要額外包一層 <code>plugin.json</code> 才能載入。透過 <code>library.py</code> 同步能自動幫你轉好目錄結構並先做格式檢查。',
    faqQ2: '如果我直接在某套工具裡改了技能，同步時會被蓋掉嗎？',
    faqA2:
      '不會。<code>library.py</code> 複製前會先核對檔案雜湊值，發現本地有修改時預設會跳過保護，不會硬蓋；之後你可以用 <code>python library.py capture &lt;技能名&gt;</code> 把新版收回倉庫。',
    faqQ3: '公開版倉庫跟自己的私人倉庫怎麼分工？',
    faqA3:
      '公開的 <code>Ming-Tai-Yang/skill-hub</code> 提供 MIT 開源同步腳本與通用範例；你自己的 Private 倉庫則放日常個人或工作專用的提示詞，跨電腦同步時不怕內部流程外洩。',
    ctaHeading: '寫好一份技能，同步到每一套工具',
    ctaSub: '到 GitHub 取得零依賴 Python 腳本，或複製指令讓你的 AI Agent 先跑一次安全預覽。',
    ctaBtnGh: '打開 GitHub 倉庫',
    ctaBtnAgent: '複製 AI Agent 預覽指令',
    footerTagline: '用一個資料夾管理 SKILL.md，乾淨同步到你常用的 AI 開發工具。',
    footerColGuide: '導覽',
    footerColRepo: '開源專案',
    footerColAuthor: '作者',
    footerFieldNote: '設計思考筆記 ↗',
    footerLicense: 'MIT 開源授權 · 零外部套件依賴',
    motionLive: '動態 Live',
    motionStill: '靜態 Still',
    toastCopied: '已複製到剪貼簿',
    toastPrompt: '已複製給 AI Agent 的安全預覽指令',
    agentPrompt: `請幫我把 ${REPO_URL} clone 到暫存資料夾，先執行 "python library.py list" 查看範例技能，再執行不加 --apply 的安全預覽指令 "python library.py install --harness antigravity"，把預覽結果貼給我看，等我確認後再正式安裝。`,
  },
};

/* Progressive Cloud Architecture Views (Steps + Individual Node Clicks) */
const STEP_ORDER = ['all', '1', '2', '3'];

const ARCH_VIEWS = {
  all: {
    litZones: [],
    litEdges: [],
    litNodes: [],
    cmd: 'python library.py install --harness antigravity --apply',
    en: '<strong>End-to-end flow:</strong> Write one <code>SKILL.md</code> in your folder, run <code>library.py</code>, and it syncs cleanly to Antigravity, Claude Code, and Codex.',
    zh: '<strong>完整流程：</strong>在資料夾寫好一份 <code>SKILL.md</code>，執行 <code>library.py</code> 腳本，就會自動檢查並同步到三套 AI 工具目錄。',
  },
  '1': {
    litZones: ['zone-source'],
    litEdges: [],
    litNodes: ['node-skill', 'node-sources'],
    cmd: 'python library.py list',
    en: '<strong>Step ① · Write once:</strong> Keep plain <code>skills/&lt;name&gt;/SKILL.md</code> files in one Git folder instead of maintaining three copies by hand.',
    zh: '<strong>步驟 ① · 寫好一份技能：</strong>只要在同一個資料夾維護 <code>skills/&lt;名稱&gt;/SKILL.md</code>，不用再手動顧三個隱藏目錄。',
  },
  '2': {
    litZones: ['zone-source', 'zone-engine'],
    litEdges: ['edge-read', 'edge-sources'],
    litNodes: ['node-skill', 'node-sources', 'node-script'],
    cmd: 'python library.py install --harness claude',
    en: '<strong>Step ② · Run library.py:</strong> The script reads your skill and checks the top <code>---</code> header and paths (omit <code>--apply</code> for a safe dry-run preview).',
    zh: '<strong>步驟 ② · 執行同步腳本：</strong><code>library.py</code> 讀取技能並順手檢查開頭 <code>---</code> 格式與本機路徑（不加 <code>--apply</code> 可先預覽）。',
  },
  '3': {
    litZones: ['zone-engine', 'zone-targets'],
    litEdges: ['edge-sync-agy', 'edge-sync-claude', 'edge-sync-codex', 'edge-sync-label'],
    litNodes: ['node-script', 'node-agy', 'node-claude', 'node-codex'],
    cmd: 'python library.py install --harness antigravity --apply',
    en: '<strong>Step ③ · Sync to tools:</strong> Copies the verified skill into each tool’s expected folder—and automatically adds <code>plugin.json</code> for Antigravity.',
    zh: '<strong>步驟 ③ · 同步到各處：</strong>將通過檢查的技能分發到各工具專屬目錄（若目標是 Antigravity 還會自動包好 <code>plugin.json</code>）。',
  },
  'node:skill': {
    litZones: ['zone-source'],
    litEdges: ['edge-read'],
    litNodes: ['node-skill', 'node-script'],
    cmd: 'python library.py list',
    en: '<strong>SKILL.md:</strong> Your single Markdown workflow file with a short <code>name</code> and <code>description</code> header at the top.',
    zh: '<strong>SKILL.md：</strong>你寫好的技能原稿，最上方帶一個簡單的 <code>name</code> 與 <code>description</code> 標題區即可跨工具通用。',
  },
  'node:sources': {
    litZones: ['zone-source'],
    litEdges: ['edge-sources'],
    litNodes: ['node-sources', 'node-script'],
    cmd: 'python library.py sources',
    en: '<strong>sources.json (optional):</strong> Records external community plugin URLs and versions so you don’t have to vendor big 3rd-party repos into <code>skills/</code>.',
    zh: '<strong>sources.json（選填）：</strong>用來記錄外部第三方套件的網址與版本，不用把別人的大專案整包塞進 <code>skills/</code>。',
  },
  'node:script': {
    litZones: ['zone-engine'],
    litEdges: ['edge-read', 'edge-sync-agy', 'edge-sync-claude', 'edge-sync-codex', 'edge-sync-label'],
    litNodes: ['node-skill', 'node-script', 'node-agy', 'node-claude', 'node-codex'],
    cmd: 'python library.py install --harness claude --apply',
    en: '<strong>library.py:</strong> Zero-dependency Python 3.10+ script (~210 lines) that validates headers, skips locally edited files, and syncs cleanly.',
    zh: '<strong>library.py：</strong>約 210 行的零依賴 Python 腳本，負責檢查格式、保護本地改過的檔案，並把技能分發到目標目錄。',
  },
  'node:agy': {
    litZones: ['zone-engine', 'zone-targets'],
    litEdges: ['edge-sync-agy', 'edge-sync-label'],
    litNodes: ['node-script', 'node-agy'],
    cmd: 'python library.py install --harness antigravity --apply',
    en: '<strong>Google Antigravity:</strong> Syncs into <code>~/.gemini/config/plugins/skill-hub/</code> and auto-generates the required <code>plugin.json</code> manifest.',
    zh: '<strong>Google Antigravity：</strong>自動同步到 <code>~/.gemini/config/plugins/skill-hub/</code>，並幫你補齊外掛必備的 <code>plugin.json</code>。',
  },
  'node:claude': {
    litZones: ['zone-engine', 'zone-targets'],
    litEdges: ['edge-sync-claude', 'edge-sync-label'],
    litNodes: ['node-script', 'node-claude'],
    cmd: 'python library.py install --harness claude --apply',
    en: '<strong>Claude Code:</strong> Syncs each skill directly to <code>~/.claude/skills/&lt;name&gt;/SKILL.md</code> with SHA-256 verification.',
    zh: '<strong>Claude Code：</strong>直接將技能同步到 <code>~/.claude/skills/&lt;名稱&gt;/SKILL.md</code> 並核對檔案雜湊一致。',
  },
  'node:codex': {
    litZones: ['zone-engine', 'zone-targets'],
    litEdges: ['edge-sync-codex', 'edge-sync-label'],
    litNodes: ['node-script', 'node-codex'],
    cmd: 'python library.py install --harness codex --apply',
    en: '<strong>OpenAI Codex:</strong> Syncs each skill to <code>~/.codex/skills/&lt;name&gt;/SKILL.md</code> after confirming frontmatter fields are valid.',
    zh: '<strong>OpenAI Codex：</strong>確認開頭資訊完整後，自動同步到 <code>~/.codex/skills/&lt;名稱&gt;/SKILL.md</code>。',
  },
};

const PRESETS = {
  clean: {
    folder: 'codebase-trace',
    en: `---\nname: codebase-trace\ndescription: Trace one feature from entry command to output before editing code.\n---\n\n# Codebase Trace\n\n1. Locate the entry script or route in the current workspace.\n2. Follow data through parsing, validation, and rendering.\n3. List affected tests before changing any file.`,
    zh: `---\nname: codebase-trace\ndescription: 改碼前先追蹤一個功能從入口指令到最終畫面的完整呼叫路徑。\n---\n\n# 專案路徑導讀\n\n1. 從目前工作目錄找到建置或路由入口。\n2. 沿著解析、驗證到畫面輸出，標出對應檔案與函式。\n3. 列出受影響的測試指令後再動手修改。`,
  },
  noHeader: {
    folder: 'codebase-trace',
    en: `# Codebase Trace\n\n1. Locate the entry script or route in the current workspace.\n2. Follow data through parsing, validation, and rendering.\n\n(Forgot the top --- name & description block)`,
    zh: `# 專案路徑導讀\n\n1. 從目前工作目錄找到建置或路由入口。\n2. 沿著解析、驗證到畫面輸出，標出對應檔案與函式。\n\n（少寫了最上面的 --- name 與 description 區塊）`,
  },
  localPath: {
    folder: 'codebase-trace',
    en: `---\nname: codebase-trace\ndescription: Trace one feature from entry command to output before editing code.\n---\n\n# Codebase Trace\nRead C:\\Users\\jason\\Documents\\my-app\\notes.md first.`,
    zh: `---\nname: codebase-trace\ndescription: 改碼前先追蹤一個功能從入口指令到最終畫面的完整呼叫路徑。\n---\n\n# 專案路徑導讀\n開始前請先讀取 C:\\Users\\jason\\Documents\\my-app\\notes.md。`,
  },
};

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const NAME_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
const LOCAL_PATH_RE =
  /(?:[A-Za-z]:[\\/]+Users[\\/]+[A-Za-z0-9_][A-Za-z0-9._-]*[\\/]|(?<![A-Za-z0-9_.-])\/(?:Users|home)\/[A-Za-z0-9_][A-Za-z0-9._-]*\/)/;
const SECRET_RE =
  /-----BEGIN [^\n]*PRIVATE KEY-----|sk-[a-zA-Z0-9_-]{20,}|github_pat_[\w]{30,}|gh[pousr]_[\w]{30,}|AKIA[A-Z0-9]{16}|(?:password|api[_-]?key|secret|access_token)["']?\s*[:=]\s*["']?[\w/-]{12,}/i;

let currentLang = document.documentElement.getAttribute('data-lang') || 'en';
let currentMotion = document.documentElement.getAttribute('data-motion') || 'live';
let currentArchView = 'all';
let currentPreset = 'clean';
let userEditedText = false;
let targetHarness = 'antigravity';
let applyFlag = false;
let autoFixFn = null;
let toastTimer = null;

/* Clipboard & Toast */
async function copyText(text, customMsg) {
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
  toast.textContent = `✓ ${customMsg || I18N[currentLang].toastCopied}`;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}

/* Theme Switcher */
function applyTheme(pref) {
  localStorage.setItem('skillhub-theme', pref);
  const dark = pref === 'dark' || (pref === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.setAttribute('aria-checked', String(btn.dataset.themePref === pref));
  });
}

/* Archify-Style Live / Still Motion Governor */
function applyMotion(mode) {
  currentMotion = mode === 'still' ? 'still' : 'live';
  localStorage.setItem('skillhub-motion', currentMotion);
  document.documentElement.setAttribute('data-motion', currentMotion);

  const btn = document.getElementById('motion-toggle-btn');
  const label = document.getElementById('motion-toggle-label');
  const isLive = currentMotion === 'live';
  btn.setAttribute('aria-pressed', String(isLive));
  label.textContent = isLive ? I18N[currentLang].motionLive : I18N[currentLang].motionStill;

  const svg = document.getElementById('cloud-arch-svg');
  if (svg && typeof svg.pauseAnimations === 'function') {
    if (isLive) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }
}

/* Language Switcher (EN / 中文) */
function applyLang(lang) {
  currentLang = lang === 'zh' ? 'zh' : 'en';
  localStorage.setItem('skillhub-lang', currentLang);
  document.documentElement.setAttribute('data-lang', currentLang);
  document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant' : 'en';
  document.title = I18N[currentLang].pageTitle;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-checked', String(btn.dataset.langPref === currentLang));
  });

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] === undefined) return;
    if (el instanceof SVGElement) {
      el.textContent = dict[key];
    } else {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById('motion-toggle-label').textContent =
    currentMotion === 'live' ? dict.motionLive : dict.motionStill;

  if (!userEditedText && currentPreset && PRESETS[currentPreset]) {
    document.getElementById('pg-folder').value = PRESETS[currentPreset].folder;
    document.getElementById('pg-editor').value = PRESETS[currentPreset][currentLang];
  }

  renderArchView();
  evaluatePlayground();
}

/* Section 01: Render Progressive Cloud Architecture View */
function renderArchView() {
  const view = ARCH_VIEWS[currentArchView] || ARCH_VIEWS.all;
  const svg = document.getElementById('cloud-arch-svg');
  const isOverview = currentArchView === 'all';

  document.querySelectorAll('.cloud-step-btn').forEach((btn) => {
    const active = btn.dataset.step === currentArchView;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  svg.classList.toggle('has-focus', !isOverview);

  document.querySelectorAll('.arch-zone').forEach((el) => {
    el.classList.toggle('is-lit', view.litZones.includes(el.id));
  });
  document.querySelectorAll('.arch-edge').forEach((el) => {
    el.classList.toggle('is-lit', view.litEdges.includes(el.id));
  });
  document.querySelectorAll('.svg-node').forEach((el) => {
    const nodeKey = `node:${el.dataset.node}`;
    el.classList.toggle('is-lit', view.litNodes.includes(el.id));
    el.classList.toggle('is-selected', currentArchView === nodeKey);
  });

  document.getElementById('arch-story-text').innerHTML = view[currentLang];
  document.getElementById('arch-cmd-code').textContent = view.cmd;
}

/* Section 02: Live SKILL.md Sanity Check */
async function updateSha(text) {
  const shaEl = document.getElementById('pg-sha');
  try {
    const bytes = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    const hex = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    shaEl.textContent = `SHA-256: ${hex.slice(0, 8)}…${hex.slice(-4)}`;
  } catch {
    shaEl.textContent = `UTF-8 · ${text.length} chars`;
  }
}

function setBadge(id, text, tone) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `outcome-badge ${tone}`;
}

function setDiag(tone, title, desc, fixHandler = null) {
  const box = document.getElementById('diag-box');
  box.className = `diag-box ${tone}`;
  document.getElementById('diag-title').textContent = title;
  document.getElementById('diag-desc').textContent = desc;
  const btn = document.getElementById('autofix-btn');
  autoFixFn = fixHandler;
  btn.hidden = !fixHandler;
}

function evaluatePlayground() {
  const zh = currentLang === 'zh';
  const folderInput = document.getElementById('pg-folder');
  const editor = document.getElementById('pg-editor');
  const folder = folderInput.value.trim();
  const text = editor.value;
  updateSha(text);

  if (!text.trim()) {
    setBadge('out-agy', zh ? '等待輸入…' : 'Waiting…', 'warn');
    setBadge('out-claude', zh ? '等待輸入…' : 'Waiting…', 'warn');
    setBadge('out-codex', zh ? '等待輸入…' : 'Waiting…', 'warn');
    setDiag(
      'warn',
      zh ? '在左側貼上 SKILL.md 即可即時測試' : 'Paste a SKILL.md on the left to test',
      zh ? '檢查全程在瀏覽器本地執行，不會上傳任何內容。' : 'Checks run locally in your browser—nothing is uploaded.'
    );
    return;
  }

  if (!NAME_SLUG_RE.test(folder)) {
    setBadge('out-agy', zh ? '✕ 資料夾名不合規' : '✕ Invalid folder', 'err');
    setBadge('out-claude', zh ? '△ 建議小寫連字號' : '△ Prefer kebab-case', 'warn');
    setBadge('out-codex', zh ? '✕ 資料夾名不合規' : '✕ Invalid folder', 'err');
    setDiag(
      'warn',
      zh ? '資料夾名稱請用小寫英文與連字號 (-)' : 'Use lowercase letters and hyphens for the folder name',
      zh ? '避免空白或大寫在不同工具間造成讀取失敗。' : 'Keeps skill discovery consistent across tools and OSes.',
      () => {
        folderInput.value = 'codebase-trace';
        evaluatePlayground();
      }
    );
    return;
  }

  const secretHit = SECRET_RE.exec(text);
  if (secretHit) {
    setBadge('out-agy', zh ? '🛑 已攔截金鑰' : '🛑 Blocked: Secret', 'err');
    setBadge('out-claude', zh ? '🛑 已攔截金鑰' : '🛑 Blocked: Secret', 'err');
    setBadge('out-codex', zh ? '🛑 已攔截金鑰' : '🛑 Blocked: Secret', 'err');
    setDiag(
      'err',
      zh ? '偵測到疑似 API Key，腳本會中止同步' : 'Possible API key detected—sync stopped',
      zh
        ? `發現「${secretHit[0].slice(0, 22)}…」，避免金鑰被複製到共用目錄或推上 Git。`
        : `Found "${secretHit[0].slice(0, 22)}…". Blocked so secrets aren’t copied into dotfiles or Git.`,
      () => {
        editor.value = text.replace(SECRET_RE, '$API_KEY');
        evaluatePlayground();
      }
    );
    return;
  }

  const fmMatch = FRONTMATTER_RE.exec(text);
  if (!fmMatch) {
    setBadge('out-agy', zh ? '✕ 會被直接略過' : '✕ Silently ignored', 'err');
    setBadge('out-claude', zh ? '△ 勉強可讀' : '△ Works (lenient)', 'warn');
    setBadge('out-codex', zh ? '✕ 會被直接略過' : '✕ Silently ignored', 'err');
    setDiag(
      'warn',
      zh ? '少了最上面的 --- 標題區塊' : 'Missing top --- header block',
      zh
        ? '沒有 name 與 description 時，Codex 與 Antigravity 會靜默略過這份技能。補上後就能三邊通用。'
        : 'Without name and description at the top, Codex and Antigravity skip the file. Add the header so all three load it.',
      () => {
        const desc = zh
          ? '改碼前先追蹤一個功能從入口指令到畫面的呼叫路徑。'
          : 'Trace one feature from entry command to output before editing code.';
        editor.value = `---\nname: ${folder}\ndescription: ${desc}\n---\n\n` + text;
        evaluatePlayground();
      }
    );
    return;
  }

  const header = fmMatch[1];
  const nameMatch = /^name:\s*["']?([a-z0-9][a-z0-9-]{0,63})["']?\s*$/m.exec(header);
  const descMatch = /^description:\s*(?:[>|][-+]?\s*\r?\n((?:[ \t]+\S[^\r\n]*(?:\r?\n|$))+)|(\S[^\r\n]*))/m.exec(header);
  const rawDesc = ((descMatch && (descMatch[1] || descMatch[2])) || '').trim().replace(/^["']|["']$/g, '');

  if (!nameMatch || nameMatch[1] !== folder) {
    const found = nameMatch ? nameMatch[1] : null;
    setBadge('out-agy', zh ? '✕ 名稱不一致' : '✕ Name mismatch', 'err');
    setBadge('out-claude', zh ? '△ 勉強可讀' : '△ Works (lenient)', 'warn');
    setBadge('out-codex', zh ? '✕ 名稱不一致' : '✕ Name mismatch', 'err');
    setDiag(
      'warn',
      zh ? `開頭的 name 需與資料夾「${folder}」相同` : `Header name should match folder "${folder}"`,
      found
        ? zh
          ? `目前寫的是 name: ${found}，對齊資料夾名稱後即可正常同步。`
          : `Currently set to "name: ${found}". Matching the folder keeps loading reliable.`
        : zh
          ? '開頭區塊缺少 name 欄位。'
          : 'Header is missing a valid name field.',
      () => {
        if (found && NAME_SLUG_RE.test(found)) {
          folderInput.value = found;
        } else if (/^name:.*$/m.test(header)) {
          editor.value = text.replace(/^name:.*$/m, `name: ${folder}`);
        } else {
          editor.value = text.replace(/^---\r?\n/, `---\nname: ${folder}\n`);
        }
        evaluatePlayground();
      }
    );
    return;
  }

  if (!rawDesc) {
    setBadge('out-agy', zh ? '✕ 缺少 description' : '✕ No description', 'err');
    setBadge('out-claude', zh ? '△ 無自動觸發提示' : '△ No trigger hint', 'warn');
    setBadge('out-codex', zh ? '✕ 缺少 description' : '✕ No description', 'err');
    setDiag(
      'warn',
      zh ? '開頭缺少 description 說明' : 'Missing description in header',
      zh
        ? 'Agent 需要靠這行說明才知道什麼時候該啟用這份技能。'
        : 'Agents read description to know when to activate the skill.',
      () => {
        const d = zh ? '說明這份技能的用途與觸發時機。' : 'Describe when the agent should use this skill.';
        if (/^description:.*$/m.test(header)) {
          editor.value = text.replace(/^description:.*$/m, `description: ${d}`);
        } else {
          editor.value = text.replace(/^---\r?\n/, `---\ndescription: ${d}\n`);
        }
        evaluatePlayground();
      }
    );
    return;
  }

  const pathHit = LOCAL_PATH_RE.exec(text);
  if (pathHit) {
    setBadge('out-agy', zh ? '⚠ 換電腦會失效' : '⚠ Breaks on new PC', 'warn');
    setBadge('out-claude', zh ? '⚠ 換電腦會失效' : '⚠ Breaks on new PC', 'warn');
    setBadge('out-codex', zh ? '⚠ 換電腦會失效' : '⚠ Breaks on new PC', 'warn');
    setDiag(
      'warn',
      zh ? '寫死了這台電腦的個人路徑' : 'Contains a hardcoded laptop path',
      zh
        ? `發現「${pathHit[0]}」，同步到另一台電腦會找不到檔案，建議改成相對路徑 ./。`
        : `Found "${pathHit[0]}". Use a relative path (./) so the skill works on every machine.`,
      () => {
        editor.value = text.replace(new RegExp(LOCAL_PATH_RE.source, 'g'), './');
        evaluatePlayground();
      }
    );
    return;
  }

  setBadge('out-agy', zh ? '✓ 自動包好外掛同步' : '✓ Syncs + plugin.json', 'ok');
  setBadge('out-claude', zh ? '✓ 可直接同步' : '✓ Ready to sync', 'ok');
  setBadge('out-codex', zh ? '✓ 可直接同步' : '✓ Ready to sync', 'ok');
  setDiag(
    'ok',
    zh ? '格式沒問題！可直接透過腳本同步到三個地方' : 'Looks good! Ready to sync across all three tools',
    zh
      ? '複製下方指令就能預覽或一鍵寫入對應的工具目錄。'
      : 'Copy the command below to preview or sync to your chosen tool.'
  );
}

function updateCmdBar() {
  document.querySelectorAll('.mini-seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.targetH === targetHarness);
  });
  const flag = targetHarness === 'project' ? '--target ./.agents/skills' : `--harness ${targetHarness}`;
  const suffix = applyFlag ? ' --apply' : '';
  document.getElementById('pg-cmd-text').textContent = `python library.py install ${flag}${suffix}`;
}

/* Boot */
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('skillhub-theme') || 'auto';
  applyTheme(savedTheme);
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themePref));
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if ((localStorage.getItem('skillhub-theme') || 'auto') === 'auto') applyTheme('auto');
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langPref));
  });

  /* Progressive Step Pills */
  document.querySelectorAll('.cloud-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentArchView = btn.dataset.step;
      renderArchView();
    });
  });

  /* Next Step Button cycles Overview -> 1 -> 2 -> 3 -> Overview */
  document.getElementById('cloud-next-step').addEventListener('click', () => {
    const idx = STEP_ORDER.indexOf(currentArchView);
    currentArchView = STEP_ORDER[(idx + 1) % STEP_ORDER.length];
    renderArchView();
  });

  /* Clickable SVG Nodes (click to spotlight; click again to reset to Overview) */
  document.querySelectorAll('.svg-node').forEach((node) => {
    const toggleNode = () => {
      const key = `node:${node.dataset.node}`;
      currentArchView = currentArchView === key ? 'all' : key;
      renderArchView();
    };
    node.addEventListener('click', toggleNode);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleNode();
      }
    });
  });

  /* Archify Live / Still Motion Toggle */
  document.getElementById('motion-toggle-btn').addEventListener('click', () => {
    applyMotion(currentMotion === 'live' ? 'still' : 'live');
  });

  document.getElementById('arch-cmd-copy').addEventListener('click', () => {
    copyText(document.getElementById('arch-cmd-code').textContent);
  });

  /* Section 02 Playground Presets */
  document.querySelectorAll('.pg-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      currentPreset = chip.dataset.preset;
      userEditedText = false;
      document.querySelectorAll('.pg-chip').forEach((c) => {
        const act = c === chip;
        c.classList.toggle('active', act);
        c.setAttribute('aria-selected', String(act));
      });
      document.getElementById('pg-folder').value = PRESETS[currentPreset].folder;
      document.getElementById('pg-editor').value = PRESETS[currentPreset][currentLang];
      evaluatePlayground();
    });
  });

  document.getElementById('pg-clear-btn').addEventListener('click', () => {
    currentPreset = '';
    userEditedText = true;
    document.querySelectorAll('.pg-chip').forEach((c) => {
      c.classList.remove('active');
      c.setAttribute('aria-selected', 'false');
    });
    const ed = document.getElementById('pg-editor');
    ed.value = '';
    ed.focus();
    evaluatePlayground();
  });

  document.getElementById('pg-editor').addEventListener('input', () => {
    userEditedText = true;
    currentPreset = '';
    document.querySelectorAll('.pg-chip').forEach((c) => {
      c.classList.remove('active');
      c.setAttribute('aria-selected', 'false');
    });
    evaluatePlayground();
  });

  document.getElementById('pg-folder').addEventListener('input', () => {
    userEditedText = true;
    evaluatePlayground();
  });

  document.getElementById('autofix-btn').addEventListener('click', () => {
    if (autoFixFn) {
      userEditedText = true;
      autoFixFn();
    }
  });

  document.querySelectorAll('.mini-seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      targetHarness = btn.dataset.targetH;
      updateCmdBar();
    });
  });

  document.getElementById('cmd-apply-toggle').addEventListener('change', (e) => {
    applyFlag = e.target.checked;
    updateCmdBar();
  });

  document.getElementById('pg-cmd-copy').addEventListener('click', () => {
    copyText(document.getElementById('pg-cmd-text').textContent);
  });

  const copyAgent = () => copyText(I18N[currentLang].agentPrompt, I18N[currentLang].toastPrompt);
  document.getElementById('copy-agent-prompt').addEventListener('click', copyAgent);
  document.getElementById('cta-copy-agent').addEventListener('click', copyAgent);

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy));
  });

  const topbar = document.getElementById('topbar');
  window.addEventListener('scroll', () => topbar.classList.toggle('scrolled', window.scrollY > 8), { passive: true });

  applyMotion(currentMotion);
  applyLang(currentLang);
  updateCmdBar();
});
