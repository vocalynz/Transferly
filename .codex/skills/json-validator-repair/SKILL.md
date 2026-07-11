---
name: json-validator-repair
description: "Use when validating, diagnosing, or repairing JSON files, manifests, package files, API payloads, config files, schemas, or structured data. Avoid modifying unrelated data or changing semantics beyond the minimal JSON repair."
---

# JSON Validator Repair

Use this skill to safely validate and repair malformed JSON.

## Workflow

1. Preserve the original file before editing by reading the exact failure context.
2. Run `.codex/scripts/validate-json.mjs <file>` when available.
3. Identify syntax errors, trailing commas, missing commas, missing braces/brackets, quote issues, escaping problems, and duplicate keys.
4. Repair the smallest malformed region only.
5. Re-run validation and any schema or package-manager checks relevant to the file.
6. Explain the repaired syntax and confirm no unrelated keys changed.

## Duplicate Keys

Duplicate keys are valid to many parsers but unsafe for configs. Treat duplicates as errors unless the format explicitly permits them.

## Output

- Error location and cause.
- Minimal repair summary.
- Validation command and result.
- Remaining schema or semantic risks.
