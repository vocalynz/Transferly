# Tooling And Plugins

## Installed Tools

- `ripgrep` (`rg`): fast repository search for code exploration, debugging, dead-code checks, and validation. Prefer `rg` over slower recursive search tools.
- `google-chrome`: browser binary used by Playwright MCP for isolated browser research, inspection, and frontend validation.
- `bubblewrap` (`bwrap`): Linux sandboxing helper used by Codex sandbox features.
- `@bubblewrap/cli`: Google Bubblewrap CLI for Android Trusted Web Activity packaging. It is installed globally but not initialized in this workspace.

## Installed Codex Plugins

- `github@openai-curated`: repository, issue, pull request, and CI workflows.
- `build-web-apps@openai-curated`: frontend app building and browser validation workflows.
- `picsart@openai-curated`: image-generation and media workflows when visual assets are useful.
- `openai-developers@openai-curated`: OpenAI API, Agents SDK, and ChatGPT app development workflows.
- `codex-security@openai-curated`: security scanning, threat modeling, finding triage, and hardening workflows.

## Browser Capabilities

The global Codex config includes Playwright MCP with `--isolated`. This provides browser-assisted research, webpage inspection, text extraction, local app testing, and automation without reusing personal browser state. Chrome was verified with `google-chrome --version`; the command may emit a non-blocking read-only `mimeapps.list` warning in this container.

No separate credential-bearing Chrome extension was installed from the plugin marketplace. Use isolated Playwright MCP by default and follow `browser-privacy.md`.

## Not Installed By Default

- Sentry, Datadog, PostHog, Linear, Slack, Gmail, and calendar plugins require account-specific authorization or project-specific operational decisions.
- Stripe, Supabase, Vercel, Netlify, and Render plugins can be useful when the project adopts those services or needs live account operations.
- Install account-bound plugins only when the user requests the integration and confirms the relevant workspace/account.
