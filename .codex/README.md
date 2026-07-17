# Transferly Codex Toolkit

This directory contains project-local Codex workflows, templates, scripts, and references. The files are intentionally small and reusable so they can be copied to other repositories without carrying Transferly secrets or local machine state.

## Layout

- `skills/`: Codex skills with a `SKILL.md` in each folder.
- `templates/`: concise task templates for common engineering workflows.
- `scripts/`: local validation and troubleshooting utilities.
- `references/`: supporting guidance for tool selection, browser privacy, and skill routing.
- `references/development-workflows.md`: compact task-to-workflow guidance for analysis, implementation, debugging, testing, browser work, security, and release readiness.

## Usage

Load the relevant skill before work when a request matches its description. Prefer `rg` for repository search, use package-scoped npm commands, and run `.codex/scripts/validate-codex-setup.mjs` after changing Codex configuration.

Project-local skills are intentionally complementary to the global Transferly skills. Use the global Transferly skills for repo-specific API, bot, miniapp, production, and Git workflows; use the skills in this directory for cross-project research, templates, maintainability, JSON repair, rate-limit design, correlated debugging, regression planning, release readiness, browser research, tool management, and Codex environment validation.

When the task is broad or spans multiple packages, skim `references/development-workflows.md` before editing so the verification path and handoff artifact are clear.

## Validation

Run these after changing Codex support files:

- `rg --version`
- `node .codex/scripts/validate-codex-setup.mjs`
- `node .codex/scripts/validate-json.mjs --self-test`
- `codex plugin list` when plugin state or plugin documentation changes.

## Template Coverage

Templates cover feature work, bug investigation, API integration, frontend and backend implementation, database migrations, refactoring, test planning, Playwright browser testing, architecture review, security review, performance review, production debugging, deployment checks, PR summaries, release review, incident reports, and technical documentation.

Use a template when the task needs a repeatable artifact. Use a skill when the task needs behavior, tool routing, or a workflow the agent should actively follow.
