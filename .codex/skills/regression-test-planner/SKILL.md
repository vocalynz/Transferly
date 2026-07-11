---
name: regression-test-planner
description: "Use when planning or adding tests for bug fixes, refactors, API changes, payment flows, UI interactions, migrations, or release risk. Avoid writing broad low-signal tests that do not protect behavior."
---

# Regression Test Planner

Use this skill to choose focused tests that prove a bug stays fixed or a behavior remains stable.

## Workflow

1. Identify the behavior contract and the failure mode.
2. Choose the cheapest test layer that can fail for the right reason.
3. Add higher-level tests only when integration boundaries are part of the risk.
4. Include negative and edge cases for validation, auth, timeouts, retries, and state transitions.
5. Keep fixtures explicit and minimal.
6. Run the new failing/passing test plus the nearest package check.

## Output

- Test scope and layer.
- Covered behavior and omitted behavior.
- Fixtures or mocks used.
- Commands and results.
