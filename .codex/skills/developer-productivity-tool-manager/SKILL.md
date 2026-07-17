---
name: developer-productivity-tool-manager
description: "Use when evaluating, installing, documenting, or pruning Codex plugins, MCP servers, CLIs, linters, formatters, test helpers, docs tools, code search tools, security scanners, or developer utilities. Avoid installing account-bound tools without user approval."
---

# Developer Productivity Tool Manager

Use this skill to keep tooling useful, secure, and maintainable.

## Inputs

- Requested tool, plugin, integration, or workflow improvement.
- Existing project configuration, scripts, and references.
- Security, account, network, or approval constraints.

## Selection Criteria

- Solves a real workflow problem.
- Has a clear owner, source, and maintenance path.
- Does not require unnecessary credentials or private data.
- Can be validated with a small command or smoke test.
- Is documented where future agents will find it.

## Safe Defaults

- Prefer official or project-local tools over unsupported integrations.
- Do not install account-bound plugins, browser extensions, or privileged global tools without explicit user approval.
- Do not add tools that require secrets unless the project already has a documented safe configuration path.
- If install, plugin load, or smoke validation fails, leave the setup in a documented recoverable state and report the blocker.

## Workflow

1. Inventory existing tools and plugins first.
2. Prefer already configured tools before adding new ones.
3. Install only tools with clear value and acceptable security tradeoffs.
4. Document what was installed, why, how to use it, and limitations.
5. Verify commands, plugin listing, or MCP availability.
6. Leave account-bound integrations uninstalled until the user confirms the target account.
7. Remove or de-emphasize obsolete tooling only when it is clearly unused and the change is low risk.

## Output

- Installed or skipped tools.
- Rationale.
- Verification result.
- Configuration and privacy notes.
- Any failed, blocked, or intentionally skipped integrations.
