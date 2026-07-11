---
name: release-readiness-checker
description: "Use when preparing or reviewing a release, deployment, production change, migration, feature flag rollout, operational checklist, or rollback plan. Avoid replacing project-specific production readiness rules."
---

# Release Readiness Checker

Use this skill to verify that a change is ready to ship and can be operated safely.

## Workflow

1. Identify release scope, user impact, data impact, and dependencies.
2. Check required builds, tests, migrations, config, feature flags, and secrets.
3. Verify monitoring, logs, health checks, and alert expectations.
4. Confirm rollback triggers and rollback steps.
5. Use `.codex/templates/deployment-checklist.md` or `.codex/templates/release-review.md` when a written checklist is useful.
6. Report blockers separately from follow-ups.

## Output

- Ship/hold recommendation.
- Completed checks and commands.
- Blockers.
- Residual risks and owners.
