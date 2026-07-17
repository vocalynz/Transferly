---
name: codex-environment-validator
description: "Use when validating Codex setup, project-local skills, plugin references, browser tooling, rg availability, template paths, scripts, and secret hygiene after configuration changes. Avoid using it as a substitute for package tests."
---

# Codex Environment Validator

Use this skill after changing Codex configuration, skills, plugins, templates, or developer tooling.

## Inputs

- Files or directories changed under `.codex/`, `AGENTS.md`, or global Codex configuration.
- Plugin, MCP, or tool names affected by the change.
- Any validation command output already available in the conversation.

## Safe Defaults

- Validate local project files before proposing global configuration changes.
- Treat broken references, missing scripts, and possible secrets as blocking failures.
- Do not print secret values, browser state, tokens, or private paths beyond the minimum file reference needed to fix the issue.

## Workflow

1. Run `rg --version` and confirm fast search is available.
2. Run `node .codex/scripts/validate-codex-setup.mjs`.
3. Validate skill structure with the Codex skill validator when available.
4. Verify installed plugins with `codex plugin list`.
5. Verify browser tooling with isolated Playwright MCP when browser workflows changed.
6. Confirm no secrets, tokens, private logs, or browser credentials were added.
7. If validation fails, report the exact failed check, fix the smallest relevant issue, and rerun the failed command.

## Output

- Tool versions.
- Skill/template/script validation.
- Plugin status.
- Browser status.
- Security check result.
- Failed or skipped checks with reasons.
- Remaining limitations.
