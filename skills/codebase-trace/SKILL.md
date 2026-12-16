---
name: codebase-trace
description: >-
  Trace one end-to-end feature or data path through an unfamiliar codebase before
  proposing edits. Use when onboarding onto a repository or estimating blast radius.
---

# Codebase Trace

Follow one concrete input to its observable output instead of summarizing every directory.

## Procedure

1. **Pin the entry point**: Locate the build script, CLI command, or HTTP handler triggered by the user's scenario and note the current Git revision.
2. **Trace one path end-to-end**: Follow the data through parsing, validation, transformation, and output rendering, citing exact file paths and function names at each hop.
3. **Separate evidence from assumptions**: Flag external services, environment flags, or runtime hooks that could not be verified statically.
4. **Map the blast radius**: Before editing any file, list the downstream callers, tests, and verification commands affected by the proposed change.
