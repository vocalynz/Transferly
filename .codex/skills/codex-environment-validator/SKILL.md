---
name: codex-environment-validator
description: "Use when validating Codex setup, project-local skills, plugin references, browser tooling, rg availability, template paths, scripts, and secret hygiene after configuration changes. Avoid using it as a substitute for package tests."
---

# Codex Environment Validator

Use this skill after changing Codex configuration, skills, plugins, templates, or developer tooling.

## Workflow

1. Run `rg --version` and confirm fast search is available.
2. Run `.codex/scripts/validate-codex-setup.mjs`.
3. Validate skill structure with the Codex skill validator when available.
4. Verify installed plugins with `codex plugin list`.
5. Verify browser tooling with isolated Playwright MCP when browser workflows changed.
6. Confirm no secrets, tokens, private logs, or browser credentials were added.

## Output

- Tool versions.
- Skill/template/script validation.
- Plugin status.
- Browser status.
- Security check result.
- Remaining limitations.
