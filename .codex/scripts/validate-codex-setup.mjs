#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..", "..");
const codexDir = path.join(root, ".codex");
const requiredTemplateFiles = [
  "feature-implementation.md",
  "bug-investigation.md",
  "api-integration.md",
  "frontend-page.md",
  "backend-service.md",
  "database-migration.md",
  "test-plan.md",
  "deployment-checklist.md",
  "pull-request-summary.md",
  "release-review.md",
  "incident-report.md",
  "technical-documentation.md",
];

function fail(message) {
  errors.push(message);
}

function exists(file) {
  return fs.existsSync(file);
}

function commandOk(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  return {
    ok: result.status === 0,
    output: `${result.stdout || ""}${result.stderr || ""}`.trim(),
  };
}

function readText(file) {
  return fs.readFileSync(file, "utf8");
}

function listDirs(dir) {
  if (!exists(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => path.join(dir, entry.name));
}

function validateSkill(skillDir) {
  const skillFile = path.join(skillDir, "SKILL.md");
  if (!exists(skillFile)) {
    fail(`missing SKILL.md: ${path.relative(root, skillDir)}`);
    return;
  }
  const text = readText(skillFile);
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!frontmatter) {
    fail(`missing YAML frontmatter: ${path.relative(root, skillFile)}`);
    return;
  }
  const yaml = frontmatter[1];
  if (!/^name:\s*\S+/m.test(yaml)) fail(`missing skill name: ${path.relative(root, skillFile)}`);
  if (!/^description:\s*["']?.{40,}/m.test(yaml)) fail(`description too weak or missing: ${path.relative(root, skillFile)}`);
  const extraKeys = yaml.split("\n").map((line) => line.split(":")[0].trim()).filter(Boolean).filter((key) => !["name", "description"].includes(key));
  if (extraKeys.length) fail(`unsupported frontmatter keys in ${path.relative(root, skillFile)}: ${extraKeys.join(", ")}`);
}

function scanSecrets(startDir) {
  const suspicious = [
    { name: "api key assignment", pattern: /\b(api[_-]?key|secret|token|password)\b\s*[:=]\s*['"][A-Za-z0-9_\-./+=]{20,}/i },
    { name: "bearer token", pattern: /bearer\s+[A-Za-z0-9_\-./+=]{20,}/i },
    { name: "private key", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  ];
  const hits = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.isFile()) continue;
      const text = readText(full);
      for (const check of suspicious) {
        if (check.pattern.test(text)) hits.push(`${path.relative(root, full)} (${check.name})`);
      }
    }
  }

  walk(startDir);
  return hits;
}

const errors = [];
const rg = commandOk("rg", ["--version"]);
if (!rg.ok) fail("rg is not installed or not on PATH");

const skillsDir = path.join(codexDir, "skills");
for (const skillDir of listDirs(skillsDir)) validateSkill(skillDir);

for (const template of requiredTemplateFiles) {
  const file = path.join(codexDir, "templates", template);
  if (!exists(file)) fail(`missing template: .codex/templates/${template}`);
}

for (const script of ["validate-json.mjs", "validate-codex-setup.mjs"]) {
  const file = path.join(codexDir, "scripts", script);
  if (!exists(file)) fail(`missing script: .codex/scripts/${script}`);
}

const secretHits = scanSecrets(codexDir);
for (const hit of secretHits) fail(`possible secret in ${hit}`);

if (errors.length) {
  console.error("Codex setup validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Codex setup validation passed");
console.log(`skills: ${listDirs(skillsDir).length}`);
console.log(`templates: ${requiredTemplateFiles.length}`);
console.log(`rg: ${rg.output.split("\n")[0]}`);
