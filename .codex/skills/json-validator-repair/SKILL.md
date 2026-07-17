---
name: json-validator-repair
description: "Use when validating, diagnosing, or repairing JSON files, manifests, package files, API payloads, config files, schemas, or structured data. Avoid modifying unrelated data or changing semantics beyond the minimal JSON repair."
---

# JSON Validator Repair

Use this skill to safely validate and repair malformed JSON.

## Inputs

- JSON file, payload, manifest, package file, or schema to validate.
- Parser or command failure output, if available.
- Any semantic constraints that must not change.

## Safe Defaults

- Read the failing context before editing.
- Repair only syntax or duplicate-key issues needed for valid parsing.
- Preserve key order and values unless the user asks for semantic changes.
- Do not print secrets discovered inside JSON files.
- If the JSON is generated or vendored, recommend fixing the source generator instead of hand-editing.

## Workflow

1. Preserve the original file before editing by reading the exact failure context.
2. Run `.codex/scripts/validate-json.mjs <file>` when available.
3. Identify syntax errors, trailing commas, missing commas, missing braces/brackets, quote issues, escaping problems, and duplicate keys.
4. Repair the smallest malformed region only.
5. Re-run validation and any schema or package-manager checks relevant to the file.
6. Explain the repaired syntax and confirm no unrelated keys changed.
7. If validation still fails because of schema semantics, report that separately from JSON syntax validity.

## Duplicate Keys

Duplicate keys are valid to many parsers but unsafe for configs. Treat duplicates as errors unless the format explicitly permits them.

## Output

- Error location and cause.
- Minimal repair summary.
- Validation command and result.
- Remaining schema or semantic risks.
