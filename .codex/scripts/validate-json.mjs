#!/usr/bin/env node
import fs from "node:fs";

function readFile(path) {
  return fs.readFileSync(path, "utf8");
}

function lineColumn(text, index) {
  const before = text.slice(0, index);
  const lines = before.split("\n");
  return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

function scanDuplicateKeys(text) {
  const duplicates = [];
  const stack = [];
  let i = 0;

  function skipWhitespace() {
    while (i < text.length && /\s/.test(text[i])) i += 1;
  }

  function parseString() {
    const start = i;
    let value = "";
    i += 1;
    while (i < text.length) {
      const ch = text[i];
      if (ch === "\"") {
        i += 1;
        return { value, start };
      }
      if (ch === "\\") {
        value += ch;
        i += 1;
        if (i < text.length) value += text[i++];
        continue;
      }
      value += ch;
      i += 1;
    }
    return { value, start };
  }

  while (i < text.length) {
    const ch = text[i];
    if (ch === "{") {
      stack.push({ type: "object", keys: new Map(), expectingKey: true });
      i += 1;
      continue;
    }
    if (ch === "}") {
      stack.pop();
      i += 1;
      continue;
    }
    if (ch === "[") {
      stack.push({ type: "array" });
      i += 1;
      continue;
    }
    if (ch === "]") {
      stack.pop();
      i += 1;
      continue;
    }
    if (ch === ",") {
      const top = stack[stack.length - 1];
      if (top && top.type === "object") top.expectingKey = true;
      i += 1;
      continue;
    }
    if (ch === "\"") {
      const parsed = parseString();
      const top = stack[stack.length - 1];
      const afterString = i;
      skipWhitespace();
      if (top && top.type === "object" && top.expectingKey && text[i] === ":") {
        if (top.keys.has(parsed.value)) {
          duplicates.push({
            key: parsed.value,
            first: top.keys.get(parsed.value),
            duplicate: lineColumn(text, parsed.start),
          });
        } else {
          top.keys.set(parsed.value, lineColumn(text, parsed.start));
        }
        top.expectingKey = false;
      }
      i = afterString;
      continue;
    }
    i += 1;
  }

  return duplicates;
}

function validateText(text, label) {
  try {
    JSON.parse(text);
  } catch (error) {
    return { ok: false, label, errors: [`syntax: ${error.message}`] };
  }

  const duplicates = scanDuplicateKeys(text);
  if (duplicates.length) {
    return {
      ok: false,
      label,
      errors: duplicates.map((dupe) => {
        return `duplicate key "${dupe.key}" first at ${dupe.first.line}:${dupe.first.column}, repeated at ${dupe.duplicate.line}:${dupe.duplicate.column}`;
      }),
    };
  }

  return { ok: true, label, errors: [] };
}

function selfTest() {
  const cases = [
    { label: "valid", text: "{\"ok\": true}", ok: true },
    { label: "trailing comma", text: "{\"ok\": true,}", ok: false },
    { label: "duplicate key", text: "{\"ok\": true, \"ok\": false}", ok: false },
    { label: "missing comma", text: "{\"a\": 1 \"b\": 2}", ok: false },
  ];
  const failures = [];
  for (const testCase of cases) {
    const result = validateText(testCase.text, testCase.label);
    if (result.ok !== testCase.ok) failures.push(`${testCase.label}: expected ok=${testCase.ok}, got ok=${result.ok}`);
  }
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
  }
  console.log("JSON validator self-test passed");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    selfTest();
    return;
  }
  if (!args.length) {
    console.error("Usage: validate-json.mjs <file...> | --self-test");
    process.exit(2);
  }

  let failed = false;
  for (const file of args) {
    const result = validateText(readFile(file), file);
    if (result.ok) {
      console.log(`${file}: valid JSON`);
      continue;
    }
    failed = true;
    console.error(`${file}: invalid JSON`);
    for (const error of result.errors) console.error(`  - ${error}`);
  }
  process.exit(failed ? 1 : 0);
}

main();
