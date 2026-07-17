# Skill Selection Notes

Use the narrowest skill that matches the request. Prefer one skill for one workflow, and combine skills only when their responsibilities are distinct.

## Project-Specific Skills

- Use global Transferly skills for API contracts, Telegram bot work, Mini App workflows, production readiness, Git publishing, and Transferly-specific debugging or review.
- Use `.codex/skills/*` for reusable workflows that should also work in other repositories.

## Routing Matrix

- Repository orientation, module ownership, or architecture context: use global `transferly-project` first, then `legacy-code-reader` if the task is primarily explanation or migration discovery.
- Feature implementation or code generation: use global `intent-codegen`; add `regression-test-planner` when the change needs targeted tests.
- API contract, authentication, webhooks, retries, or idempotency: use global `transferly-api-contracts`; add `api-rate-limit-handler` only for retry, throttling, timeout, or provider limit design.
- Mini App UI and browser behavior: use global `transferly-miniapp-workflow`; add `browser-research-assistant` for public webpage inspection or isolated browser research.
- Telegram bot menus, callbacks, and Mini App handoff: use global `transferly-bot-workflow`.
- Production readiness, deployment gates, monitoring, or incident response: use global `transferly-production-readiness`; use `release-readiness-checker` for reusable release checklists.
- Tooling, plugin, template, or Codex environment work: use `developer-productivity-tool-manager`, `workflow-template-builder`, and `codex-environment-validator`.
- Security-focused review: use the security plugin if available, otherwise use `bug-risk-analyzer` for payment and correctness risk plus `.codex/templates/security-review.md` for structure.
- Performance investigation: use `correlated-failure-debugger` when multiple signals are involved and `.codex/templates/performance-review.md` to capture evidence.

## Avoid Duplicates

- `code-maintainability-reviewer` is for structure, clarity, boundaries, complexity, and refactoring recommendations. Use `bug-risk-analyzer` when the user asks for correctness, regression, payment safety, or behavioral risk.
- `correlated-failure-debugger` is for multi-symptom failures and timeline-based diagnosis. Use `debug-fix-runbook` for a focused Transferly reproduction and patch loop.
- `browser-research-assistant` covers safe browser-assisted research. Use Playwright or frontend-specific skills when the task is primarily UI testing.
- `api-rate-limit-handler` covers provider retry and throttling strategy. Use provider-specific docs for endpoint-specific limits.
- Do not combine frontend, browser, and Playwright skills unless the task crosses all three concerns. Pick the smallest workflow and add the next skill only when its output is needed.
- Do not create a new skill for one-off output. Use `.codex/templates/*` when the need is a repeatable report, checklist, or implementation plan.

## Template Selection

- Use `architecture-review.md` for boundary, ownership, and compatibility decisions.
- Use `feature-implementation.md`, `backend-service.md`, `frontend-page.md`, or `api-integration.md` for planned code changes.
- Use `database-migration.md` for schema changes and rollback planning.
- Use `bug-investigation.md` or `production-debugging.md` for failures; choose production debugging when live impact, monitoring, or mitigation is involved.
- Use `test-plan.md` or `playwright-test-plan.md` for regression coverage.
- Use `security-review.md`, `performance-review.md`, or `release-review.md` for focused reviews.
- Use `pull-request-summary.md`, `deployment-checklist.md`, `incident-report.md`, or `technical-documentation.md` for handoff artifacts.
- Use `development-workflows.md` when the task is broad enough that the agent needs to choose a workflow before selecting a template.

## Selection Quality

Good skill descriptions state:

- when to use the skill
- when to avoid it
- the expected inputs
- the expected outputs
- verification expectations

Do not create another skill when a template, reference, or script inside an existing skill would be enough.
