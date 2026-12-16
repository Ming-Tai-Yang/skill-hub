# Skill Hub

**The portable `SKILL.md` sync engine for coding agents.**  
Write a workflow once. Validate frontmatter, screen out machine-specific paths and credentials, and sync across **OpenAI Codex**, **Claude Code**, and **Google Antigravity** with byte-exact SHA-256 verification.

[**Live Interactive Demo →**](https://ming-tai-yang.github.io/skill-hub/) · [**Field Note by Jason Yang →**](https://jason-yang-portfolio.vercel.app/)

---

## Why Skill Hub?

Most `SKILL.md` collections start as scattered folders in `~/.codex/skills` or `~/.claude/skills`. Moving to a new machine—or switching between Codex, Claude Code, and Antigravity—exposes three recurring friction points:

1. **Silent metadata drops**: Claude Code tolerates missing YAML frontmatter, whereas Codex and Antigravity ignore skills without matching `name` and `description` fields.
2. **Leaked machine paths & secrets**: Hardcoded `C:/Users/...` or `/Users/...` paths and stray tokens break portability and risk accidental disclosure.
3. **Destructive overwrites**: Blindly copying dotfile folders clobbers refinements you made locally yesterday.

`library.py` solves all three in **~200 lines of zero-dependency Python 3.10+ standard library code**.

---

## Supported Harnesses

| Harness | Default Destination | Override Env Var | Packaging |
| :--- | :--- | :--- | :--- |
| **Codex** | `~/.codex/skills/<skill>/` | `CODEX_HOME` | Native skill folders |
| **Claude Code** | `~/.claude/skills/<skill>/` | `CLAUDE_CONFIG_DIR` | Native skill folders |
| **Antigravity** | `~/.gemini/config/plugins/skill-hub/skills/<skill>/` | `GEMINI_CONFIG_DIR` | Auto-generates `plugin.json` bundle |
| **Custom** | `--target <path>` | — | Any `SKILL.md`-compatible workspace (e.g. `.agents/skills`) |

---

## Quickstart

```sh
git clone https://github.com/Ming-Tai-Yang/skill-hub.git
cd skill-hub

# Inspect starter skills & validate portability contract
python library.py list

# 1. Dry-run preview (writes nothing)
python library.py install --harness antigravity

# 2. Apply atomic install & verify SHA-256 digests
python library.py install --harness antigravity --apply
python library.py verify --harness antigravity
```

*(Use `python3` on macOS/Linux if `python` is not aliased.)*

---

## Conflict-Safe Updates & Two-Way Capture

If a destination skill already exists and differs from the repository, `install --apply` prints `CONFLICT (unchanged)` and **preserves your local edits**.

To intentionally upgrade a modified destination—or capture a refined skill from an agent back into your repository—pass explicit skill names and a fresh `--backup` folder outside both trees:

```sh
# Capture an edited skill back from Claude Code into skills/
python library.py capture codebase-trace --harness claude --backup ../prev-version
python library.py capture codebase-trace --harness claude --backup ../prev-version --apply
python library.py verify codebase-trace --harness claude
```

---

## Recommended Pattern: Public Engine, Private Vault

Keep this tool open while keeping your proprietary workflows private:

1. Fork or template this repository into a **Private** GitHub repository (e.g. `skill-hub-private`).
2. Put your personal `skills/<name>/SKILL.md` workflows inside `skills/`.
3. Record third-party multi-skill plugins (such as `pstack` or `archify`) once by source and pinned version in `sources.json` (see [`sources.example.json`](./sources.example.json)) instead of vendoring dozens of upstream sub-commands.

---

## Built-in Safety Gates (`digest()`)

Every `list`, `install`, `verify`, and `capture` pass enforces five checks:

- **Symlink & Windows Junction block**: Rejects reparse points anywhere in source, destination, or backup ancestors.
- **Strict YAML frontmatter**: Requires `name` matching the folder name (`[a-z0-9][a-z0-9-]{0,63}`) and a non-empty `description`.
- **Machine-path screening**: Flags hardcoded `C:\Users\<user>\`, `/Users/<user>/`, and `/home/<user>/` paths while allowing `~/` and `<user>` placeholders.
- **Credential pattern scan**: Blocks private keys, GitHub PATs, OpenAI/AWS key prefixes, and inline secret assignments, plus `.env`, `.pem`, `.key`, and `.zip` files.
- **Atomic stage-and-swap**: Copies into a sibling temporary directory, re-verifies SHA-256 digests, and rolls back automatically on OS rename failure.

Run the test suite:

```sh
python -m unittest discover -p "test_*.py" -v
```

---

## License

[MIT](./LICENSE) © Jason Yang
