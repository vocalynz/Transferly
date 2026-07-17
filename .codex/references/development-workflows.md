# Development Workflows

Use this reference to choose a short, repeatable workflow before editing code or Codex support files.

## Repository Analysis

- Read `AGENTS.md`, the relevant package scripts, and one local analog before changing structure.
- Use `rg --files`, `rg`, and package-scoped commands instead of broad shell scans.
- Capture ownership boundaries before proposing new modules.
- Use `.codex/templates/architecture-review.md` when the result needs a written decision record.

## Feature Implementation

- Start from the package that owns the behavior.
- Keep transport, business logic, persistence, and side effects in their existing layers.
- Add migrations, repositories, services, routes, jobs, and UI code in dependency order.
- Add focused tests for each externally meaningful behavior change.
- Verify with the nearest package command before wider checks.

## Bug Investigation

- Reproduce the smallest failing behavior first.
- Group related failures by request path, job, test, timestamp, dependency, or recent change.
- Patch the root cause rather than suppressing validation or weakening tests.
- Add a regression test before considering the fix complete.
- Use `.codex/templates/bug-investigation.md` or `.codex/templates/production-debugging.md` for handoff.

## Refactoring

- Preserve current behavior unless the user explicitly asks for behavior change.
- Keep refactors small enough to review and verify independently.
- Prefer moving duplicated logic behind existing helpers before adding new abstractions.
- Use `.codex/templates/refactor-plan.md` when the change spans more than one module.

## Testing

- Use the cheapest test layer that fails for the right reason.
- Add integration or e2e tests only when the risk crosses process, persistence, provider, or UI boundaries.
- Include negative cases for auth, validation, retries, idempotency, state transitions, and migrations.
- Record skipped checks with the exact missing prerequisite or scope reason.

## Browser And Playwright

- Use isolated browser sessions and avoid credential-bearing profiles.
- Validate responsive layouts with stable dimensions and no overlapping text.
- Capture console errors, network failures, and visible state, then map them to code changes.
- Use `.codex/templates/playwright-test-plan.md` for non-trivial browser test coverage.

## Security And Privacy

- Do not log or commit tokens, headers, raw webhook payloads, private browser state, production databases, or real `.env` files.
- Prefer allowlists, explicit schemas, idempotency keys, and audit records for sensitive flows.
- Use `.codex/templates/security-review.md` for authentication, authorization, webhook, payment, ledger, or secret-handling changes.

## Release And Production

- Treat unknown migrations, failed production gates, missing rollback steps, and secret exposure as blockers.
- Verify health checks, logs, monitoring expectations, rollback triggers, and smoke tests.
- Use `.codex/templates/release-review.md` or `.codex/templates/deployment-checklist.md` for release handoff.
