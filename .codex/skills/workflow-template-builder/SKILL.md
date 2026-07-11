---
name: workflow-template-builder
description: "Use when creating, updating, or applying concise engineering templates for features, bugs, APIs, frontend pages, backend services, migrations, test plans, deployments, PR summaries, releases, incidents, or technical docs. Avoid for one-off prose that does not need a reusable workflow."
---

# Workflow Template Builder

Use this skill to select or improve reusable workflow templates without adding process noise.

## Inputs

- The task type, audience, and repository/package context.
- Existing templates in `.codex/templates/`.
- Any required verification or release constraints.

## Workflow

1. Pick the narrowest existing template from `.codex/templates/`.
2. Preserve headings that users and reviewers rely on.
3. Add only fields that drive decisions, implementation, verification, or risk tracking.
4. Keep templates concise and easy to complete during real work.
5. When adding a template, document when to use it and make it reusable across projects.

## Outputs

- A completed template or a small template update.
- A short note explaining why the selected template fits.
- Verification commands or review checks when the template affects delivery.
