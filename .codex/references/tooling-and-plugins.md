# Tooling And Plugins

## Installed Tools

- `ripgrep` (`rg`): fast repository search for code exploration, debugging, dead-code checks, and validation. Prefer `rg` over slower recursive search tools.
- `google-chrome`: browser binary used by Playwright MCP for isolated browser research, inspection, and frontend validation.
- `bubblewrap` (`bwrap`): Linux sandboxing helper used by Codex sandbox features.
- `@bubblewrap/cli`: Google Bubblewrap CLI for Android Trusted Web Activity packaging. It is installed globally but not initialized in this workspace.

## Installed Codex Plugins

- `github@openai-curated`: repository, issue, pull request, and CI workflows.
- `build-web-apps@openai-curated`: frontend app building and browser validation workflows.
- `build-web-data-visualization@openai-curated`: chart, dashboard, and data-visualization workflows when the project needs interactive data views.
- `openai-developers@openai-curated`: OpenAI API, Agents SDK, and ChatGPT app development workflows.
- `codex-security@openai-curated`: security scanning, threat modeling, finding triage, and hardening workflows.
- `superpowers@openai-curated`: general productivity helpers exposed by the official curated plugin bundle.

## Disabled Or Intentionally Skipped Plugins

- `picsart@openai-curated`: installed but disabled. Prefer project-native assets, existing SVG/icon systems, or the built-in image generation workflow unless a task explicitly needs Picsart-specific editing.
- Sentry, Datadog, PostHog, Linear, Slack, Gmail, and calendar plugins require account-specific authorization or project-specific operational decisions.
- Stripe, Supabase, Vercel, Netlify, and Render plugins can be useful when the project adopts those services or needs live account operations.
- Install account-bound plugins only when the user requests the integration and confirms the relevant workspace/account.

## Browser Capabilities

The global Codex config includes Playwright MCP with `--isolated`. This provides browser-assisted research, webpage inspection, text extraction, local app testing, and automation without reusing personal browser state. Chrome was verified with `google-chrome --version`; the command may emit a non-blocking read-only `mimeapps.list` warning in this container.

No separate credential-bearing Chrome extension was installed from the plugin marketplace. Use isolated Playwright MCP by default and follow `browser-privacy.md`.

## Maintenance

- Run `codex plugin list` after plugin changes and update this file if enabled or disabled plugin state changes.
- Run `node .codex/scripts/validate-codex-setup.mjs` after changing local skills, templates, references, scripts, or plugin documentation.
- Do not document tools as available until the command, plugin, or MCP server is verified locally.
