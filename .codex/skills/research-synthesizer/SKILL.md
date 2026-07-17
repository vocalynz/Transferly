---
name: research-synthesizer
description: "Use when gathering technical, product, provider, regulatory, or implementation information from sources and turning it into engineering recommendations. Avoid when the answer is already fully available in local code or when the user requested no external research."
---

# Research Synthesizer

Use this skill for evidence-backed research that separates facts from assumptions.

## Inputs

- Research question, decision, or implementation uncertainty.
- Relevant local docs, code, and references.
- Source constraints, such as official docs only or no external browsing.

## Safe Defaults

- Prefer current primary sources and local project evidence.
- Browse when the information is likely to have changed or the user asks for current verification.
- Cite links for external claims and distinguish facts from assumptions.
- Do not use private, credentialed, or personal sources unless explicitly requested and safe.
- If source dates, versions, or authority are unclear, downgrade confidence and recommend verification.

## Source Priority

1. Official documentation, standards, specifications, source repositories, changelogs, and vendor status pages.
2. Primary project artifacts, local references, and tests.
3. Reputable secondary sources when primary sources are missing or conflict.

## Workflow

1. Define the decision the research must support.
2. Gather sources with dates, versions, and links where available.
3. Compare conflicting findings and prefer the most authoritative current source.
4. Separate verified facts, reasonable assumptions, and unresolved gaps.
5. Convert findings into concrete engineering recommendations.
6. Call out uncertainty instead of overstating conclusions.
7. If sources conflict, are stale, or fail to load, report the uncertainty and avoid presenting the recommendation as fully verified.

## Output

- Short summary.
- Findings grouped by source reliability.
- Conflicts or gaps.
- Engineering recommendation and next verification step.
- Failed, blocked, or skipped research steps.
