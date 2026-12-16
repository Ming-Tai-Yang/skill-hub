---
name: skill-hub-sync
description: >-
  Sync, install, verify, or capture portable skills across Codex, Claude Code, and
  Antigravity using Skill Hub. Use when bootstrapping a new machine or saving skill edits.
---

# Skill Hub Sync

Keep `skills/<name>/SKILL.md` portable across **Codex**, **Claude Code**, and **Antigravity** without leaking machine-specific paths or credentials.

## Portability contract

1. **Frontmatter**: Every `SKILL.md` starts with YAML frontmatter containing `name: <folder-name>` (lowercase kebab-case) and a non-empty `description`.
2. **No hardcoded user paths**: Replace `C:\Users\<name>\...` or `/Users/<name>/...` with relative project paths, `~/`, or active workspace discovery.
3. **Tool-neutral wording**: Describe the action to take rather than locking prompts to one harness's internal tool identifier.
4. **Source grouping**: Record third-party multi-skill plugins in `sources.json` (or `sources.example.json`) instead of vendoring upstream sub-commands.

## Commands

Run from the `skill-hub` checkout (use `python3` on macOS/Linux if needed):

```sh
# 1. Inspect available skills and file counts
python library.py list

# 2. Preview, apply, and verify SHA-256 digests
python library.py install --harness antigravity
python library.py install --harness antigravity --apply
python library.py verify --harness antigravity

# 3. Capture local refinements back with conflict backup
python library.py capture codebase-trace --harness claude --backup ../skill-backup --apply
python -m unittest test_library.py
```
