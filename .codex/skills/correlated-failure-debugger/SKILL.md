---
name: correlated-failure-debugger
description: "Use when debugging multiple related failures across logs, stack traces, tests, frontend, backend, API, database, queues, deployment, environment config, dependencies, or recent changes. Avoid isolated symptom patches that do not test the root cause."
---

# Correlated Failure Debugger

Use this skill to find root causes rather than fixing symptoms one at a time.

## Inputs

- Failure logs, stack traces, test output, routes, jobs, recent changes, or deployment events.
- Affected package, environment, and reproduction constraints.
- Any already attempted fixes or commands.

## Safe Defaults

- Reproduce before patching when practical.
- Keep the first fix focused on the proven root cause.
- Preserve failing evidence in the report without exposing secrets or private payloads.
- Do not disable checks, swallow exceptions, or broaden retries to hide the symptom.
- If reproduction is blocked, state what evidence remains and what command or environment is missing.

## Workflow

1. Group related symptoms by time, component, request path, job, test, or dependency.
2. Build a timeline from logs, stack traces, failing tests, recent changes, and environment differences.
3. Identify likely root causes and separate secondary failures.
4. Reproduce the smallest representative failure.
5. Make a small, reviewable fix that addresses the root cause.
6. Add or update regression tests.
7. Re-run the failing check and the next most relevant adjacent check.
8. Report unresolved symptoms instead of hiding errors.

## Guardrails

- Do not remove checks, weaken validation, suppress exceptions, or disable tests to pass builds.
- Do not broaden the fix until the first root cause is proven.
- Treat configuration drift and dependency changes as first-class suspects.

## Output

- Symptom groups.
- Timeline.
- Root cause and secondary errors.
- Patch summary.
- Before/after verification.
