# Skill Selection Notes

Use the narrowest skill that matches the request. Prefer one skill for one workflow, and combine skills only when their responsibilities are distinct.

## Project-Specific Skills

- Use global Transferly skills for API contracts, Telegram bot work, Mini App workflows, production readiness, Git publishing, and Transferly-specific debugging or review.
- Use `.codex/skills/*` for reusable workflows that should also work in other repositories.

## Avoid Duplicates

- `code-maintainability-reviewer` is for structure, clarity, boundaries, complexity, and refactoring recommendations. Use `bug-risk-analyzer` when the user asks for correctness, regression, payment safety, or behavioral risk.
- `correlated-failure-debugger` is for multi-symptom failures and timeline-based diagnosis. Use `debug-fix-runbook` for a focused Transferly reproduction and patch loop.
- `browser-research-assistant` covers safe browser-assisted research. Use Playwright or frontend-specific skills when the task is primarily UI testing.
- `api-rate-limit-handler` covers provider retry and throttling strategy. Use provider-specific docs for endpoint-specific limits.

## Selection Quality

Good skill descriptions state:

- when to use the skill
- when to avoid it
- the expected inputs
- the expected outputs
- verification expectations

Do not create another skill when a template, reference, or script inside an existing skill would be enough.
