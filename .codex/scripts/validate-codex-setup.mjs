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
  "architecture-review.md",
  "feature-implementation.md",
  "bug-investigation.md",
  "api-integration.md",
  "frontend-page.md",
  "backend-service.md",
  "database-migration.md",
  "refactor-plan.md",
  "test-plan.md",
  "playwright-test-plan.md",
  "security-review.md",
  "performance-review.md",
  "production-debugging.md",
  "deployment-checklist.md",
  "pull-request-summary.md",
  "release-review.md",
  "incident-report.md",
  "technical-documentation.md",
];
const requiredReferenceFiles = [
  "browser-privacy.md",
  "development-workflows.md",
  "skill-selection.md",
  "tooling-and-plugins.md",
];
const requiredPluginMentions = [
  "github@openai-curated",
  "build-web-apps@openai-curated",
  "build-web-data-visualization@openai-curated",
  "openai-developers@openai-curated",
  "codex-security@openai-curated",
  "superpowers@openai-curated",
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

function rel(file) {
  return path.relative(root, file).split(path.sep).join("/");
}

function listDirs(dir) {
  if (!exists(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => path.join(dir, entry.name));
}

function listFiles(dir, predicate = () => true) {
  if (!exists(dir)) return [];
  const files = [];
  function walk(currentDir) {
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
      const full = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.isFile() && predicate(full)) files.push(full);
    }
  }
  walk(dir);
  return files;
}

function validateSkill(skillDir, seenSkillNames) {
  const skillFile = path.join(skillDir, "SKILL.md");
  if (!exists(skillFile)) {
    fail(`missing SKILL.md: ${rel(skillDir)}`);
    return;
  }
  const text = readText(skillFile);
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!frontmatter) {
    fail(`missing YAML frontmatter: ${rel(skillFile)}`);
    return;
  }
  const yaml = frontmatter[1];
  const nameMatch = yaml.match(/^name:\s*(\S+)/m);
  const descriptionMatch = yaml.match(/^description:\s*["']?(.{40,})/m);
  if (!nameMatch) {
    fail(`missing skill name: ${rel(skillFile)}`);
  } else {
    const name = nameMatch[1].replace(/^["']|["']$/g, "");
    if (seenSkillNames.has(name)) fail(`duplicate skill name: ${name}`);
    seenSkillNames.add(name);
    if (path.basename(skillDir) !== name) fail(`skill directory/name mismatch: ${rel(skillDir)} declares ${name}`);
  }
  if (!descriptionMatch) {
    fail(`description too weak or missing: ${rel(skillFile)}`);
  } else {
    const description = descriptionMatch[1].toLowerCase();
    if (!description.includes("use when")) fail(`skill description must include "Use when": ${rel(skillFile)}`);
    if (!description.includes("avoid")) fail(`skill description must include "Avoid": ${rel(skillFile)}`);
  }
  const extraKeys = yaml.split("\n").map((line) => line.split(":")[0].trim()).filter(Boolean).filter((key) => !["name", "description"].includes(key));
  if (extraKeys.length) fail(`unsupported frontmatter keys in ${rel(skillFile)}: ${extraKeys.join(", ")}`);
  if (!/^## Inputs$/m.test(text)) fail(`missing Inputs section: ${rel(skillFile)}`);
  if (!/^## Safe Defaults$/m.test(text)) fail(`missing Safe Defaults section: ${rel(skillFile)}`);
  if (!/^## Workflow$/m.test(text)) fail(`missing Workflow section: ${rel(skillFile)}`);
  if (!/^## Outputs?$/m.test(text)) fail(`missing Output section: ${rel(skillFile)}`);
  if (!/verify|validation|test/i.test(text)) fail(`missing verification guidance: ${rel(skillFile)}`);
  if (!/error|fail|fallback|blocked/i.test(text)) fail(`missing error handling guidance: ${rel(skillFile)}`);
}

function validateTemplate(file) {
  if (!exists(file)) {
    fail(`missing template: ${rel(file)}`);
    return;
  }
  const text = readText(file);
  if (!text.startsWith("# ")) fail(`template must start with a top-level heading: ${rel(file)}`);
  const headings = text.match(/^## /gm) || [];
  if (headings.length < 3) fail(`template needs at least three second-level sections: ${rel(file)}`);
  if (!/^## (Verification|Results|Decision|Actions|Maintenance|Rollout|Risk|Safety|Report|Evidence)/m.test(text)) {
    fail(`template needs an action, risk, evidence, result, or verification section: ${rel(file)}`);
  }
}

function validateMarkdownReferences() {
  const markdownFiles = [
    path.join(root, "AGENTS.md"),
    ...listFiles(codexDir, (file) => file.endsWith(".md")),
    ...listFiles(path.join(root, "docs", "codex"), (file) => file.endsWith(".md")),
  ].filter(exists);

  for (const file of markdownFiles) {
    const text = readText(file);
    const pathRefs = text.matchAll(/`((?:\.codex|docs\/codex)\/[^`]+)`/g);
    for (const match of pathRefs) {
      const ref = match[1].trim().split(/\s+/)[0];
      if (ref.includes("*")) continue;
      const candidate = path.resolve(root, ref.replace(/[.,;:]+$/, ""));
      if (!candidate.startsWith(root)) {
        fail(`unsafe local reference in ${rel(file)}: ${ref}`);
        continue;
      }
      if (!exists(candidate)) fail(`broken local reference in ${rel(file)}: ${ref}`);
    }
  }
}

function validateToolingDocs() {
  const file = path.join(codexDir, "references", "tooling-and-plugins.md");
  if (!exists(file)) {
    fail("missing tooling reference: .codex/references/tooling-and-plugins.md");
    return;
  }
  const text = readText(file);
  for (const plugin of requiredPluginMentions) {
    if (!text.includes(`\`${plugin}\``)) fail(`tooling docs missing plugin mention: ${plugin}`);
  }
  if (!/picsart@openai-curated`[^.\n]*disabled/i.test(text)) {
    fail("tooling docs must document picsart@openai-curated as disabled when present");
  }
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
const seenSkillNames = new Set();
for (const skillDir of listDirs(skillsDir)) validateSkill(skillDir, seenSkillNames);

for (const template of requiredTemplateFiles) validateTemplate(path.join(codexDir, "templates", template));

for (const reference of requiredReferenceFiles) {
  const file = path.join(codexDir, "references", reference);
  if (!exists(file)) fail(`missing reference: .codex/references/${reference}`);
}

for (const script of ["validate-json.mjs", "validate-codex-setup.mjs"]) {
  const file = path.join(codexDir, "scripts", script);
  if (!exists(file)) fail(`missing script: .codex/scripts/${script}`);
}

validateMarkdownReferences();
validateToolingDocs();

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
console.log(`references: ${requiredReferenceFiles.length}`);
console.log(`rg: ${rg.output.split("\n")[0]}`);
