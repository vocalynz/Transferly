---
name: browser-research-assistant
description: "Use when browser-assisted research, webpage inspection, public documentation extraction, local web app testing, console/network inspection, or workflow automation would help. Avoid exposing passwords, tokens, private browser state, personal data, or authenticated pages unless explicitly required."
---

# Browser Research Assistant

Use isolated browser tools for public research and local app inspection.

## Inputs

- Research question, URL, local route, or UI behavior to inspect.
- Source preference, such as official docs, local app, or public website.
- Privacy constraints, auth requirements, and whether screenshots are needed.

## Safe Defaults

- Prefer Playwright MCP with an isolated profile.
- Use public pages, official docs, and local development URLs.
- Do not save private screenshots, cookies, tokens, local storage, or personal data.
- Summarize sensitive observations without raw values.

## Workflow

1. Define the research or inspection question.
2. Open the minimum relevant pages.
3. Extract facts, page state, console errors, network failures, or DOM details.
4. Cross-check important claims against authoritative sources.
5. Convert findings into engineering action items.
6. If a page, login, network request, or browser session fails, report the failure and use the next authoritative source rather than guessing.

## Output

- Sources or inspected pages.
- Findings separated from assumptions.
- Browser/tooling limitations.
- Recommended next action.
- Failed or blocked inspection steps.
