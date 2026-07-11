# Browser Tool Privacy

Use isolated browser automation for Codex research, page inspection, text extraction, and frontend testing whenever possible.

## Safe Defaults

- Use the configured Playwright MCP server with `--isolated` so it does not reuse a personal browser profile.
- Do not open password managers, account settings, private inboxes, admin consoles, or credential pages unless the user explicitly asks and the data is necessary.
- Do not copy passwords, tokens, cookies, authorization headers, session storage, local storage, private messages, or personal profile details into project files or final reports.
- Summarize sensitive browser findings without exposing raw private values.
- Prefer official documentation, public pages, local test apps, and disposable test accounts for browser-assisted work.

## Appropriate Uses

- Documentation lookup and source comparison.
- Webpage inspection and text extraction from public pages.
- Frontend smoke testing and accessibility checks.
- Reproducing UI bugs in local development servers.
- Capturing console and network errors without storing sensitive payloads.

## Avoid

- Persistent login sessions unless required by the user.
- Browser extensions that collect page content without a clear need.
- Saving screenshots or HTML dumps that include private data.
- Reusing a personal Chrome profile for automated browsing.
