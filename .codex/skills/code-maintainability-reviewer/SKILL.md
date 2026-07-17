---
name: code-maintainability-reviewer
description: "Use when reviewing code for maintainability, complexity, duplication, naming, module boundaries, side effects, dead code, unnecessary abstraction, comments, tests, and error-handling consistency. Avoid as a substitute for security review or payment correctness review."
---

# Code Maintainability Reviewer

Use this skill to produce concrete maintainability recommendations while preserving current behavior unless refactoring is approved.

## Inputs

- Files, modules, diff, or package to review.
- User goal, known risks, and behavior that must remain unchanged.
- Relevant tests, scripts, and local analogs.

## Safe Defaults

- Findings first, ordered by impact and grounded in file references.
- Prefer small refactors that preserve public behavior.
- Do not treat style preferences as bugs unless they affect clarity, safety, or maintainability.
- Do not recommend security or payment-correctness conclusions without the relevant specialized review.
- If evidence is incomplete, label the recommendation as a risk or follow-up instead of a confirmed issue.

## Review Checklist

- Large files, large functions, and deeply nested control flow.
- Duplicated logic or inconsistent helpers.
- Unclear names, overloaded modules, and weak boundaries.
- Hidden side effects, global state, and order dependencies.
- Missing context comments around non-obvious decisions.
- Dead code, unused exports, and stale tests.
- Unnecessary abstractions or premature generalization.
- Missing tests for behavior that would be risky to refactor.
- Inconsistent error handling and logging.

## Workflow

1. Inspect the owning module and at least one local analog.
2. Use `rg` for references, duplicate terms, and unused symbols.
3. Rank findings by maintainability impact and implementation risk.
4. Recommend small, reviewable refactors with verification.
5. Do not change behavior unless the user asks for implementation.
6. If a refactor cannot be verified with existing tests, call out the test gap before recommending it.

## Output

- Findings first, with file references.
- Concrete recommendation for each finding.
- Verification or test gaps.
- Refactor sequence when multiple changes are needed.
