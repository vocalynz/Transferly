# Transferly Codex Toolkit

This directory contains project-local Codex workflows, templates, scripts, and references. The files are intentionally small and reusable so they can be copied to other repositories without carrying Transferly secrets or local machine state.

## Layout

- `skills/`: Codex skills with a `SKILL.md` in each folder.
- `templates/`: concise task templates for common engineering workflows.
- `scripts/`: local validation and troubleshooting utilities.
- `references/`: supporting guidance for tool selection, browser privacy, and skill routing.

## Usage

Load the relevant skill before work when a request matches its description. Prefer `rg` for repository search, use package-scoped npm commands, and run `.codex/scripts/validate-codex-setup.mjs` after changing Codex configuration.

Project-local skills are intentionally complementary to the global Transferly skills. Use the global Transferly skills for repo-specific API, bot, miniapp, production, and Git workflows; use the skills in this directory for cross-project research, templates, maintainability, JSON repair, rate-limit design, correlated debugging, regression planning, release readiness, browser research, tool management, and Codex environment validation.
