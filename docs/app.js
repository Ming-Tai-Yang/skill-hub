const REPO_URL = 'https://github.com/Ming-Tai-Yang/skill-hub';

const I18N = {
  en: {
    pageTitle: 'Skill Hub — Write a skill once. Use it in every coding agent.',
    navArch: 'How it works',
    navExample: 'Example',
    navStart: 'Quickstart',
    navCta: 'GitHub',
    heroPill: 'Works across Claude Code, OpenAI Codex &amp; Google Antigravity',
    heroTitle1: 'Write a skill once.',
    heroTitle2: 'Use it in every coding agent',
    heroSub:
      'Stop manually copying SKILL.md folders across three hidden directories. Keep one clean library in Git, distribute to every harness in one step, and never overwrite tweaks you just made locally.',
    heroBtnGh: 'Explore on GitHub',
    heroBtnAgent: 'Copy setup prompt for your AI agent',
    heroCliHint: 'Prefer terminal?',
    archEyebrow: 'HOW IT WORKS ACROSS HARNESSES',
    archHeading: 'How one skill moves safely between tools.',
    archSub:
      'Each coding agent expects skills in a different folder and format. Click the three everyday moments below to see how Skill Hub keeps them in sync.',
    flowTab1: '01 · Distribute (install)',
    flowTab2: '02 · Protect local edits',
    flowTab3: '03 · Capture back',
    rulerLeft: 'ONE GIT SOURCE',
    rulerMid: 'PYTHON STDLIB · 0 DEPENDENCIES',
    rulerRight: 'EVERY HARNESS',
    nodeRepoKicker: 'SINGLE SOURCE OF TRUTH',
    nodeRepoTitle: 'Your Skill Library',
    nodeSourcesHint: '(pins 3rd-party plugins)',
    nodeEngineKicker: 'TRANSLATOR &amp; SAFETY VALVE',
    agySpecial: '★ Auto-creates plugin.json bundle',
    exEyebrow: 'REAL-WORLD EXAMPLE',
    exHeading: 'Moving a skill from one tool to another.',
    exSub:
      'Suppose you wrote a skill in Claude Code and want to bring it to Antigravity, Codex, and your second laptop. Click a common slip below—or edit the text directly—to see what happens in each tool.',
    presetClean: '✓ Portable skill',
    presetHeader: '⚡ Forgot top --- header',
    presetPath: '⚡ Hardcoded laptop path',
    presetSecret: '⚡ Left a test API key',
    pgClearBtn: '✎ Paste your own SKILL.md',
    outcomeEyebrow: 'WHAT HAPPENS IN EACH HARNESS',
    autofixLabel: '✨ Fix it in one click',
    syncToLabel: 'Sync command for:',
    applyToggleLabel: 'Write files (<code>--apply</code>)',
    qsEyebrow: 'BEGINNER QUICKSTART',
    qsHeading: 'Start your own portable library in three steps.',
    qsSub:
      'Keep the sync engine open-source, keep your personal know-how private, and set up any new computer in under a minute.',
    step1Title: 'Create your private vault',
    step1Desc:
      'Copy or template <code>skill-hub</code> into your own <strong>Private</strong> GitHub repo (e.g. <code>my-skills-private</code>) and drop your daily <code>SKILL.md</code> folders inside <code>skills/</code>.',
    step2Title: 'Preview first, then install',
    step2Desc:
      'Run without <code>--apply</code> to inspect a safe dry-run preview. When everything looks right, add <code>--apply</code> to sync across your installed coding agents.',
    step3Title: 'Keep 3rd-party suites separate',
    step3Desc:
      'Don’t copy 80-branch community plugins into <code>skills/</code>. Record their repo URL and version once in <code>sources.json</code> so your personal library stays clutter-free.',
    faqHeading: 'Common questions.',
    faqSub: 'Have another question or idea?',
    faqIssueLink: 'Open an issue on GitHub ↗',
    faqQ1: 'Why not just use symlinks (ln -s) across folders?',
    faqA1:
      'Agent sandboxes frequently block symlinks and Windows NTFS junctions—and if an agent accidentally mangles a symlinked file during a task, your Git repository breaks immediately. Copying with digest verification isolates experiments until you intentionally run <code>capture</code>.',
    faqQ2: 'What is the difference between the public repo and my private repo?',
    faqA2:
      'The public <code>Ming-Tai-Yang/skill-hub</code> repository shares the MIT-licensed sync script (<code>library.py</code>) and three generic starter examples. Your own private fork holds your real daily prompts, editorial checklists, and team workflows so nothing confidential is ever exposed.',
    faqQ3: 'Why does Antigravity need plugin.json while Claude and Codex don’t?',
    faqA3:
      'Claude Code and Codex scan loose skill folders under <code>~/.claude/skills/</code> and <code>~/.codex/skills/</code>. Antigravity organizes global customizations as toggleable plugins under <code>~/.gemini/config/plugins/&lt;name&gt;/</code>, so <code>--harness antigravity</code> automatically creates and validates <code>plugin.json</code> for you.',
    faqQ4: 'Does it require Node.js, pip packages, or a background daemon?',
    faqA4:
      'None at all. <code>library.py</code> uses only the Python 3.10+ standard library (~210 lines of readable code) and runs only when you invoke it.',
    ctaHeading: 'Carry your best workflows to every agent',
    ctaSub:
      'Clone the zero-dependency sync engine on GitHub, or copy the prompt and let your AI agent preview it for you.',
    ctaBtnGh: 'Open Repository on GitHub',
    ctaBtnAgent: 'Copy agent setup prompt',
    footerTagline: 'Portable SKILL.md sync and protection across AI coding harnesses.',
    footerColGuide: 'Guide',
    footerColRepo: 'Open Source',
    footerColAuthor: 'Author',
    footerFieldNote: 'Design Field Note ↗',
    footerLicense: 'MIT License · Zero external runtime dependencies',
    toastCopied: 'Copied to clipboard',
    toastPrompt: 'Copied safe preview prompt for your AI agent',
    agentPrompt: `Clone ${REPO_URL} into a temporary folder, run "python library.py list" to inspect the starter skills, then run a dry-run preview ("python library.py install --harness antigravity") without --apply and show me what it would do before installing anything.`,
  },
  zh: {
    pageTitle: 'Skill Hub — 寫一次工作流，帶去每一套 AI 開發工具',
    navArch: '運作架構',
    navExample: '實例體驗',
    navStart: '新手上手',
    navCta: 'GitHub',
    heroPill: '同時支援 Claude Code、OpenAI Codex 與 Google Antigravity',
    heroTitle1: '寫一次工作流，',
    heroTitle2: '帶去每一套 AI 開發工具',
    heroSub:
      '不用再手動把 SKILL.md 複製到三個不同的隱藏資料夾。在 Git 維護唯一一份乾淨原稿，一鍵分發到各家工具，而且絕不會覆蓋你剛在本地微調好的版本。',
    heroBtnGh: '前往 GitHub 查看',
    heroBtnAgent: '複製「交給 AI Agent 安全預覽」指令',
    heroCliHint: '習慣自己開終端機？',
    archEyebrow: '跨 HARNESS 運作全貌',
    archHeading: '一份技能，在不同工具之間是怎麼流動的？',
    archSub:
      '每套 AI 工具讀取技能的資料夾與格式規定都不同。點選下方三個日常階段，看 Skill Hub 如何讓它們保持同步又不互蓋心血：',
    flowTab1: '01 · 初次分發 (install)',
    flowTab2: '02 · 本地改過防覆蓋',
    flowTab3: '03 · 改完收回原稿 (capture)',
    rulerLeft: '唯一 GIT 原稿',
    rulerMid: '純 PYTHON 標準庫 · 0 外部依賴',
    rulerRight: '自動適配三大工具',
    nodeRepoKicker: '唯一維護入口',
    nodeRepoTitle: '你的 Git 技能庫',
    nodeSourcesHint: '（記錄第三方大套件來源）',
    nodeEngineKicker: '格式轉譯與安全閥',
    agySpecial: '★ 自動補上 plugin.json 外掛設定檔',
    exEyebrow: '一個真實搬移例子',
    exHeading: '當你把寫好的技能搬去另一套工具時…',
    exSub:
      '假設你在 Claude Code 寫好一份技能，今天想搬去 Antigravity、Codex 跟新筆電。點選下方常見的三種小疏忽（或直接在左邊改字），看各家工具會發生什麼事：',
    presetClean: '✓ 標準可攜寫法',
    presetHeader: '⚡ 漏寫開頭 --- 資訊',
    presetPath: '⚡ 寫死這台電腦路徑',
    presetSecret: '⚡ 順手貼了測試金鑰',
    pgClearBtn: '✎ 清空貼上自己的 SKILL.md',
    outcomeEyebrow: '放進各家工具會發生什麼事',
    autofixLabel: '✨ 一鍵幫我修好看看',
    syncToLabel: '產生同步指令：',
    applyToggleLabel: '正式寫入檔案 (<code>--apply</code>)',
    qsEyebrow: '新手 3 步上手',
    qsHeading: '三分鐘建好你自己的跨工具技能庫。',
    qsSub:
      '把同步引擎留給開源，把真正累積個人與工作 Know-how 的提示詞鎖進私人倉庫，以後換電腦一分鐘全部歸位。',
    step1Title: '建立你的私人技能庫',
    step1Desc:
      '將 <code>skill-hub</code> 複製成你自己的 GitHub <strong>Private</strong> 私有倉庫（如 <code>my-skills-private</code>），把日常用的 <code>SKILL.md</code> 放進 <code>skills/</code>。',
    step2Title: '先跑安全預覽，確認再安裝',
    step2Desc:
      '不加 <code>--apply</code> 時只會印出預覽清單、完全不改硬碟。確認無誤後加上 <code>--apply</code> 即可一鍵掛載到各工具。',
    step3Title: '外部大套件只記來源清單',
    step3Desc:
      '別把動輒幾十個子指令的社群大外掛複製進 <code>skills/</code>。將它們的網址與版本記在 <code>sources.json</code>，讓你的技能庫永遠乾淨好讀。',
    faqHeading: '常見問題。',
    faqSub: '還有其他問題或想法？',
    faqIssueLink: '到 GitHub 開 Issue 討論 ↗',
    faqQ1: '為什麼不直接用 Symlink（捷徑連結）指過去就好？',
    faqA1:
      '一來許多 Agent 沙盒會直接阻擋 Symlink 與 Windows Junction；二來如果 Agent 在執行任務時不小心改壞檔案，你的 Git 原稿會瞬間被污染。用「檢查後複製＋明確執行 <code>capture</code> 收回」才能安全隔離日常實驗。',
    faqQ2: '公開版倉庫跟我的私人技能庫有什麼差別？',
    faqA2:
      '公開的 <code>Ming-Tai-Yang/skill-hub</code> 只提供 MIT 授權的同步引擎（<code>library.py</code>）與 3 個通用教學範例；你自己的 Private 倉庫則用來放真正日常工作用的提示詞與專案檢查表，不怕機密外洩。',
    faqQ3: '為什麼 Antigravity 多一個 plugin.json，而 Claude 跟 Codex 不用？',
    faqA3:
      'Claude Code 與 Codex 直接掃描 <code>~/.claude/skills/</code> 與 <code>~/.codex/skills/</code> 下的資料夾；Antigravity 則把全域擴充功能管理為可一鍵開關的 Plugin（<code>~/.gemini/config/plugins/&lt;name&gt;/</code>），因此 <code>--harness antigravity</code> 會自動幫你建立並校驗 <code>plugin.json</code>。',
    faqQ4: '需要裝 Node.js、pip 套件或開著背景程式嗎？',
    faqA4:
      '完全不用。<code>library.py</code> 只用 Python 3.10+ 內建標準庫（約 210 行好讀的程式碼），只有你執行指令的那一秒才會運作。',
    ctaHeading: '把打磨好的工作方法，帶去每一套工具',
    ctaSub: '到 GitHub 取得零依賴同步引擎，或複製下方指令交給你的 AI Agent 先幫你跑安全預覽。',
    ctaBtnGh: '打開 GitHub 倉庫',
    ctaBtnAgent: '複製 AI Agent 預覽指令',
    footerTagline: '跨 AI 開發工具的可攜式 SKILL.md 同步與保護引擎。',
    footerColGuide: '導覽',
    footerColRepo: '開源專案',
    footerColAuthor: '作者',
    footerFieldNote: '設計思考筆記 ↗',
    footerLicense: 'MIT 開源授權 · 零外部套件依賴',
    toastCopied: '已複製到剪貼簿',
    toastPrompt: '已複製給 AI Agent 的安全預覽指令',
    agentPrompt: `請幫我把 ${REPO_URL} clone 到暫存資料夾，先執行 "python library.py list" 查看範例技能，再執行不加 --apply 的安全預覽指令 "python library.py install --harness antigravity"，把預覽結果貼給我看，等我確認後再正式安裝。`,
  },
};

const ARCH_FLOWS = {
  install: {
    cmd: 'python library.py install --harness antigravity --apply',
    arrow1: '→',
    arrow2: '→',
    pillTone: 'ok',
    highlightClaude: '',
    en: {
      repoPill: 'Clean Source',
      repoNote: 'You maintain plain Markdown folders in one Git repository—nothing tool-specific.',
      c1Label: 'Validate',
      c2Label: 'Adapt & Copy',
      enginePill: 'Checks Passed',
      bullets: [
        '✓ Verifies top --- header (name & description) so strict tools don’t drop it',
        '✓ Blocks hardcoded laptop paths (C:\\Users\\...) and stray API keys',
        '✓ Copies via atomic temp staging and verifies SHA-256 digests',
      ],
      agy: { text: '✓ plugin.json + skills', tone: 'ok' },
      claude: { text: '✓ Synced', tone: 'ok' },
      codex: { text: '✓ Synced', tone: 'ok' },
      story:
        '<strong>01 · Distribute:</strong> One command adapts the same <code>SKILL.md</code> to each tool’s layout—loose folders for Claude &amp; Codex, and a toggleable <code>plugin.json</code> bundle for Antigravity.',
    },
    zh: {
      repoPill: '唯一原稿',
      repoNote: '你只需要在 Git 裡維護單純的 Markdown 資料夾，不用管各家工具的目錄差異。',
      c1Label: '讀檔安檢',
      c2Label: '轉譯分發',
      enginePill: '安檢通過',
      bullets: [
        '✓ 確認開頭 --- 資訊齊全，避免搬去嚴格工具時「不報錯直接消失」',
        '✓ 攔截寫死的個人電腦路徑（C:\\Users\\...）與誤貼的 API Key',
        '✓ 先寫入同磁區暫存夾、核對 SHA-256 指紋無誤才原子替換',
      ],
      agy: { text: '✓ 外掛 + 技能就緒', tone: 'ok' },
      claude: { text: '✓ 已同步', tone: 'ok' },
      codex: { text: '✓ 已同步', tone: 'ok' },
      story:
        '<strong>01 · 初次分發：</strong>一行指令就能把同一份 <code>SKILL.md</code> 送進三套工具——發給 Claude 與 Codex 是獨立技能資料夾，發給 Antigravity 則自動包好 <code>plugin.json</code> 外掛。',
    },
  },
  protect: {
    cmd: 'python library.py install --harness claude --apply',
    arrow1: '→',
    arrow2: '⏸',
    pillTone: 'warn',
    highlightClaude: 'highlight-warn',
    en: {
      repoPill: 'Last Week’s Version',
      repoNote: 'Your repo still has last week’s file, while you tweaked the prompt inside Claude Code yesterday.',
      c1Label: 'Compare SHA',
      c2Label: 'Auto-Brake',
      enginePill: 'Edit Detected',
      bullets: [
        '⚡ Detects Claude Code’s folder differs from your Git repo',
        '🛡️ Prints CONFLICT (unchanged) and leaves your local tweak untouched',
        '✓ Unmodified skills in other tools still stay verified',
      ],
      agy: { text: '✓ Up to date', tone: 'ok' },
      claude: { text: '🛡️ Local edit kept!', tone: 'warn' },
      codex: { text: '✓ Up to date', tone: 'ok' },
      story:
        '<strong>02 · Protect local edits:</strong> Naive dotfile scripts blindly overwrite yesterday’s prompt refinements. Skill Hub spots the SHA-256 mismatch and <strong>stops automatically</strong> until you decide to back up or capture.',
    },
    zh: {
      repoPill: '上週的舊原稿',
      repoNote: 'Git 裡還是上週的版本，但你昨天在 Claude Code 趕專案時順手把 Prompt 改得更好了。',
      c1Label: '比對指紋',
      c2Label: '自動煞車',
      enginePill: '偵測到本地修改',
      bullets: [
        '⚡ 比對 SHA-256 發現 Claude Code 裡的檔案已經被你微調過',
        '🛡️ 預設印出 CONFLICT (unchanged) 並自動跳過，絕不蓋掉你的心血',
        '✓ 其他沒改過的技能與工具依然保持同步',
      ],
      agy: { text: '✓ 保持最新', tone: 'ok' },
      claude: { text: '🛡️ 已保護本地修改', tone: 'warn' },
      codex: { text: '✓ 保持最新', tone: 'ok' },
      story:
        '<strong>02 · 本地防覆蓋：</strong>一般複製腳本一跑就會把你昨天剛調好的 Prompt 洗掉。Skill Hub 發現兩邊指紋不同時會<strong>自動停手保留現狀</strong>，讓你安心在任何工具裡隨時微調。',
    },
  },
  capture: {
    cmd: 'python library.py capture codebase-trace --harness claude --backup ../prev --apply',
    arrow1: '←',
    arrow2: '←',
    pillTone: 'acc',
    highlightClaude: 'highlight-acc',
    en: {
      repoPill: 'Updated + Backed Up',
      repoNote: 'Previous repo version moves safely to ../prev/ outside Git, and your new edit becomes canonical.',
      c1Label: 'Save to Git',
      c2Label: 'Capture & Clean',
      enginePill: 'Reverse Scan OK',
      bullets: [
        '🔍 Scans your edited skill for machine paths added during debugging',
        '🔍 Checks that no temporary tokens or keys slipped in',
        '📦 Backs up the old version outside the repo before updating skills/',
      ],
      agy: { text: 'Ready for next sync', tone: 'idle' },
      claude: { text: '★ Captured from here', tone: 'acc' },
      codex: { text: 'Ready for next sync', tone: 'idle' },
      story:
        '<strong>03 · Capture back:</strong> Happy with your refinement in Claude Code? Run <code>capture --backup</code> to screen out local paths, save it back to Git, and distribute the upgrade everywhere.',
    },
    zh: {
      repoPill: '原稿更新＋舊版留底',
      repoNote: '舊版會先移到倉庫外的 ../prev 資料夾安全備份，確認乾淨的新版才寫回 skills/ 準備 commit。',
      c1Label: '寫回原稿',
      c2Label: '反向擷取安檢',
      enginePill: '反向安檢通過',
      bullets: [
        '🔍 檢查你在工具裡修改時，有沒有不小心寫死這台電腦的本機路徑',
        '🔍 檢查測試時有沒有順手貼進臨時 Token 或 API Key',
        '📦 自動將舊版備份到倉庫外，再更新 Git 原稿供其他工具同步',
      ],
      agy: { text: '待命（可隨時同步新版）', tone: 'idle' },
      claude: { text: '★ 從此處收回新版', tone: 'acc' },
      codex: { text: '待命（可隨時同步新版）', tone: 'idle' },
      story:
        '<strong>03 · 改完收回原稿：</strong>確定在 Claude Code 改出的新版更好用後，執行 <code>capture --backup</code> 就能先過濾本機路徑、收回 Git 原稿，接著一鍵分享給 Antigravity、Codex 與另一台電腦。',
    },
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
    en: `# Codebase Trace\n\n1. Locate the entry script or route in the current workspace.\n2. Follow data through parsing, validation, and rendering.\n\n(Common slip: writing plain Markdown notes without the top --- metadata block.)`,
    zh: `# 專案路徑導讀\n\n1. 從目前工作目錄找到建置或路由入口。\n2. 沿著解析、驗證到畫面輸出，標出對應檔案與函式。\n\n（最常見的小疏忽：直接寫 Markdown 筆記，忘了加最上面的 --- 標題資訊區）`,
  },
  localPath: {
    folder: 'codebase-trace',
    en: `---\nname: codebase-trace\ndescription: Trace one feature from entry command to output before editing code.\n---\n\n# Codebase Trace\nAlways check C:\\Users\\jason\\Documents\\my-app\\architecture.md before tracing.`,
    zh: `---\nname: codebase-trace\ndescription: 改碼前先追蹤一個功能從入口指令到最終畫面的完整呼叫路徑。\n---\n\n# 專案路徑導讀\n開始前請先讀取 C:\\Users\\jason\\Documents\\my-app\\architecture.md 確認規範。`,
  },
  secret: {
    folder: 'codebase-trace',
    en: `---\nname: codebase-trace\ndescription: Trace one feature from entry command to output before editing code.\n---\n\n# Codebase Trace\nQuery staging metrics with api_key = "sk-live-98a7bc65d4e3f2a1b0c9d8e7"`,
    zh: `---\nname: codebase-trace\ndescription: 改碼前先追蹤一個功能從入口指令到最終畫面的完整呼叫路徑。\n---\n\n# 專案路徑導讀\n若需查詢測試機狀態，帶入 api_key = "sk-live-98a7bc65d4e3f2a1b0c9d8e7"`,
  },
};

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const NAME_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
const LOCAL_PATH_RE =
  /(?:[A-Za-z]:[\\/]+Users[\\/]+[A-Za-z0-9_][A-Za-z0-9._-]*[\\/]|(?<![A-Za-z0-9_.-])\/(?:Users|home)\/[A-Za-z0-9_][A-Za-z0-9._-]*\/)/;
const SECRET_RE =
  /-----BEGIN [^\n]*PRIVATE KEY-----|sk-[a-zA-Z0-9_-]{20,}|github_pat_[\w]{30,}|gh[pousr]_[\w]{30,}|AKIA[A-Z0-9]{16}|(?:password|api[_-]?key|secret|access_token)["']?\s*[:=]\s*["']?[\w/-]{12,}/i;

let currentLang = document.documentElement.getAttribute('data-lang') || 'en';
let currentFlow = 'install';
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
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  if (!userEditedText && currentPreset && PRESETS[currentPreset]) {
    document.getElementById('pg-folder').value = PRESETS[currentPreset].folder;
    document.getElementById('pg-editor').value = PRESETS[currentPreset][currentLang];
  }

  renderArch();
  evaluatePlayground();
}

/* Section 01: Render Cross-Harness Flow Diagram */
function renderArch() {
  const flow = ARCH_FLOWS[currentFlow];
  const copy = flow[currentLang];

  document.querySelectorAll('.flow-btn').forEach((btn) => {
    const active = btn.dataset.flow === currentFlow;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.getElementById('arch-repo-pill').textContent = copy.repoPill;
  document.getElementById('arch-repo-note').textContent = copy.repoNote;
  document.getElementById('conn-1-arrow').textContent = flow.arrow1;
  document.getElementById('conn-1-label').textContent = copy.c1Label;
  document.getElementById('conn-2-arrow').textContent = flow.arrow2;
  document.getElementById('conn-2-label').textContent = copy.c2Label;

  const enginePill = document.getElementById('arch-engine-pill');
  enginePill.textContent = copy.enginePill;
  enginePill.className = `node-pill ${flow.pillTone}`;

  document.getElementById('arch-engine-list').innerHTML = copy.bullets.map((b) => `<li>${b}</li>`).join('');

  const setDest = (id, obj) => {
    const el = document.getElementById(id);
    el.textContent = obj.text;
    el.className = `dest-status ${obj.tone}`;
  };
  setDest('status-agy', copy.agy);
  setDest('status-claude', copy.claude);
  setDest('status-codex', copy.codex);

  const claudeCard = document.getElementById('dest-claude');
  claudeCard.className = `dest-card ${flow.highlightClaude}`.trim();

  document.getElementById('arch-story-text').innerHTML = copy.story;
  document.getElementById('arch-cmd-code').textContent = flow.cmd;
}

/* Section 02: Live SKILL.md Compatibility Checker */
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
    setBadge('out-codex', zh ? '等待輸入…' : 'Waiting…', 'warn');
    setBadge('out-claude', zh ? '等待輸入…' : 'Waiting…', 'warn');
    setDiag(
      'warn',
      zh ? '在左側貼上任何 SKILL.md 即可即時檢測' : 'Paste any SKILL.md on the left to test',
      zh
        ? '所有檢查都在你的瀏覽器本地執行，不會上傳任何檔案。'
        : 'Everything runs locally in your browser—nothing is uploaded.'
    );
    return;
  }

  if (!NAME_SLUG_RE.test(folder)) {
    setBadge('out-agy', zh ? '✕ 資料夾名不合規' : '✕ Invalid folder name', 'err');
    setBadge('out-codex', zh ? '✕ 資料夾名不合規' : '✕ Invalid folder name', 'err');
    setBadge('out-claude', zh ? '△ 建議小寫連字號' : '△ Prefer kebab-case', 'warn');
    setDiag(
      'warn',
      zh ? '資料夾名稱請用小寫英文、數字與連字號 (-)' : 'Use lowercase letters, digits, and hyphens for the folder name',
      zh
        ? '避免空白或大寫在不同作業系統與工具間造成載入失敗。'
        : 'Spaces or uppercase letters cause inconsistent skill discovery across OSes.',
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
    setBadge('out-codex', zh ? '🛑 已攔截金鑰' : '🛑 Blocked: Secret', 'err');
    setBadge('out-claude', zh ? '🛑 已攔截金鑰' : '🛑 Blocked: Secret', 'err');
    setDiag(
      'err',
      zh ? '安全閥攔截：偵測到疑似 API Key 或私密金鑰' : 'Blocked before sync: possible API key or secret',
      zh
        ? `抓到「${secretHit[0].slice(0, 24)}…」。Skill Hub 會拒絕同步與回存，避免金鑰寫進共用目錄或推上 Git。`
        : `Detected "${secretHit[0].slice(0, 24)}…". Skill Hub aborts before copying so secrets never leak into dotfiles or Git.`,
      () => {
        editor.value = text.replace(
          SECRET_RE,
          zh ? '請改從環境變數讀取 $STAGING_API_KEY' : 'read $STAGING_API_KEY from environment variables'
        );
        evaluatePlayground();
      }
    );
    return;
  }

  const fmMatch = FRONTMATTER_RE.exec(text);
  if (!fmMatch) {
    setBadge('out-agy', zh ? '✕ 不報錯直接消失' : '✕ Silently ignored', 'err');
    setBadge('out-codex', zh ? '✕ 不報錯直接消失' : '✕ Silently ignored', 'err');
    setBadge('out-claude', zh ? '△ 勉強可讀 (較寬鬆)' : '△ Works (lenient)', 'warn');
    setDiag(
      'warn',
      zh
        ? '跨工具最常踩的坑：少了最開頭的 --- 資訊區'
        : 'Most common cross-tool trap: missing top --- frontmatter',
      zh
        ? 'Claude Code 沒寫開頭也能跑，但直接搬去 Codex 與 Antigravity 時會被靜默略過！補上 name 與 description 就三邊通用了。'
        : 'Claude Code loads headerless files, so everything seems fine—until Codex and Antigravity silently drop the skill. Add name and description at the top.',
      () => {
        const desc = zh
          ? '改碼前先追蹤一個功能從入口到畫面的完整呼叫路徑。'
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
    setBadge('out-agy', zh ? '✕ 名稱對不上資料夾' : '✕ Name mismatch', 'err');
    setBadge('out-codex', zh ? '✕ 名稱對不上資料夾' : '✕ Name mismatch', 'err');
    setBadge('out-claude', zh ? '△ 勉強可讀' : '△ Works (lenient)', 'warn');
    setDiag(
      'warn',
      zh ? `開頭的 name 必須與資料夾「${folder}」一致` : `Frontmatter name must match folder "${folder}"`,
      found
        ? zh
          ? `目前檔案裡寫 name: ${found}，但資料夾叫 ${folder}。對齊後才能確保每套工具都正確掛載。`
          : `File declares "name: ${found}" inside folder "${folder}". Aligning them keeps discovery reliable everywhere.`
        : zh
          ? '開頭區塊缺少合法的小寫連字號 name 欄位。'
          : 'Frontmatter is missing a valid lowercase kebab-case name field.',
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
    setBadge('out-agy', zh ? '✕ 缺少觸發說明' : '✕ Dropped (no description)', 'err');
    setBadge('out-codex', zh ? '✕ 缺少觸發說明' : '✕ Dropped (no description)', 'err');
    setBadge('out-claude', zh ? '△ 無法判斷觸發時機' : '△ No auto-trigger cue', 'warn');
    setDiag(
      'warn',
      zh ? '開頭少了 description 說明欄位' : 'Missing non-empty description in frontmatter',
      zh
        ? 'AI Agent 是靠閱讀 description 決定什麼時候該自動呼叫這份技能，留空就不會被主動啟用。'
        : 'Coding agents read description to decide when to activate a skill. Without it, the skill won’t trigger.',
      () => {
        const d = zh ? '說明此技能解決的任務與啟用時機。' : 'Describe when the agent should activate this workflow.';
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
    setBadge('out-agy', zh ? '⚠ 換電腦就找不到' : '⚠ Breaks on new machine', 'warn');
    setBadge('out-codex', zh ? '⚠ 換電腦就找不到' : '⚠ Breaks on new machine', 'warn');
    setBadge('out-claude', zh ? '⚠ 換電腦就找不到' : '⚠ Breaks on new machine', 'warn');
    setDiag(
      'warn',
      zh ? '安全閥攔截：寫死了這台電腦專屬的個人路徑' : 'Blocked: hardcoded personal machine path',
      zh
        ? `抓到「${pathHit[0]}」。搬去另一台筆電就會失效，也會暴露本機帳號名稱；建議改用專案相對路徑或 ~/。`
        : `Found "${pathHit[0]}". Hardcoded user directories break on your second machine and leak local usernames—use relative paths or ~/.`,
      () => {
        editor.value = text.replace(new RegExp(LOCAL_PATH_RE.source, 'g'), './');
        evaluatePlayground();
      }
    );
    return;
  }

  setBadge('out-agy', zh ? '✓ 自動打包外掛並載入' : '✓ Auto-bundled & loaded', 'ok');
  setBadge('out-codex', zh ? '✓ 正常載入' : '✓ Loads cleanly', 'ok');
  setBadge('out-claude', zh ? '✓ 正常載入' : '✓ Loads cleanly', 'ok');
  setDiag(
    'ok',
    zh ? '全部通過！這份技能可安全同步到所有工具與電腦' : 'All clear! Ready for every harness and machine',
    zh
      ? '開頭格式、路徑乾淨度與金鑰檢查皆通過，可直接用下方指令預覽或安裝。'
      : 'Metadata contract, path hygiene, and secret checks all pass. Copy the command below to preview or sync.'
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

  document.querySelectorAll('.flow-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFlow = btn.dataset.flow;
      renderArch();
    });
  });

  document.getElementById('arch-cmd-copy').addEventListener('click', () => {
    copyText(document.getElementById('arch-cmd-code').textContent);
  });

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

  applyLang(currentLang);
  updateCmdBar();
});
