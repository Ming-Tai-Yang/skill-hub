---
name: release-preflight
description: >-
  Run a dry-run verification checklist and classify reversible versus one-way changes
  before publishing or deploying. Use before opening a release PR or shipping migrations.
---

# Release Preflight

Turn a candidate change into a verified, reviewable release check rather than an unverified push.

## Checklist

1. **Reproduce baseline & candidate**: Run the project's test and build suite on the exact candidate tree and record any skipped or unavailable checks explicitly.
2. **Classify reversibility (Two-Way vs. One-Way Door)**:
   - *Two-way*: Pure code or static asset updates that revert cleanly via Git.
   - *One-way*: Public repository visibility changes, schema drops, external notifications, or published secrets/URLs that a code revert cannot undo.
3. **Verify privacy & boundaries**: Confirm build outputs exclude local drafts, `.env` files, credentials, and machine-specific user paths.
4. **Pause on one-way gates**: Present the diff summary, verification results, and rollback steps for explicit human approval before executing one-way actions.
