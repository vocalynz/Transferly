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
- Known failure modes, risk areas, or handoff requirements.

## Safe Defaults

- Prefer updating an existing template over creating an overlapping one.
- Keep templates concise enough to fill during normal engineering work.
- Include verification, risk, and ownership fields when a template affects delivery quality.
- Do not encode secrets, environment-specific values, or private workspace details in reusable templates.
- If a workflow needs active behavior or tool routing, update a skill or reference instead of forcing it into a template.

## Workflow

1. Pick the narrowest existing template from `.codex/templates/`.
2. Preserve headings that users and reviewers rely on.
3. Add only fields that drive decisions, implementation, verification, or risk tracking.
4. Keep templates concise and easy to complete during real work.
5. When adding a template, document when to use it and make it reusable across projects.
6. Run `node .codex/scripts/validate-codex-setup.mjs` after adding or renaming templates.

## Guardrails

- Do not replace a working skill with a template when the agent needs active tool routing or step-by-step behavior.
- Do not create overlapping templates with different names for the same workflow.
- If a template cannot capture the workflow without ambiguity, add a reference note or skill update instead.

## Outputs

- A completed template or a small template update.
- A short note explaining why the selected template fits.
- Verification commands or review checks when the template affects delivery.
- Failed or skipped validation checks, if any.
