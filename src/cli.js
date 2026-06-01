#!/usr/bin/env node

"use strict";

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const fsPromises = fs.promises;
const PACKAGE_JSON_PATH = path.join(__dirname, "..", "package.json");
const VAULT_TEMPLATE_DIR = path.join(__dirname, "..", "assets", "vault-template");
const SKILL_REGISTRY_PATH = path.join(__dirname, "..", "assets", "skills", "registry.json");
const SKILL_LIBRARY_DIR = path.join(__dirname, "..", "assets", "skills", "library");
const PACKAGE = require(PACKAGE_JSON_PATH);

const DEFAULT_TARGET = "obs";
const MANIFEST_FILE = ".obs-pm/manifest.json";
const CONTEXT_FILE = ".obs-pm/project-context.json";

function parseArgs(argv) {
  const command = argv[0] || "help";
  const rest = argv.slice(1);
  const args = {
    _raw: [],
    path: null,
    all: false,
    noInteractive: false,
    overwrite: false,
    maker: false,
  };

  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (token === "--path" || token === "-p") {
      args.path = rest[i + 1];
      i += 1;
      continue;
    }
    if (token === "--skills") {
      args.skills = rest[i + 1] || "";
      i += 1;
      continue;
    }
    if (token === "--all") {
      args.all = true;
      continue;
    }
    if (token === "--no-interactive" || token === "--non-interactive" || token === "-y") {
      args.noInteractive = true;
      continue;
    }
    if (token === "--overwrite") {
      args.overwrite = true;
      continue;
    }
    if (token === "--maker") {
      args.maker = true;
      continue;
    }
    if (token === "--help" || token === "-h") {
      args.help = true;
      continue;
    }
    args._raw.push(token);
  }

  return { command, args };
}

async function exists(filePath) {
  try {
    await fsPromises.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dirPath) {
  await fsPromises.mkdir(dirPath, { recursive: true });
}

async function copyDir(srcDir, destDir, opts = {}) {
  const { skipExisting = false } = opts;
  const entries = await fsPromises.readdir(srcDir, { withFileTypes: true });
  await ensureDir(destDir);
  for (const entry of entries) {
    const from = path.join(srcDir, entry.name);
    const to = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      await copyDir(from, to, opts);
      continue;
    }
    if (skipExisting && await exists(to)) {
      continue;
    }
    await ensureDir(path.dirname(to));
    await fsPromises.copyFile(from, to);
  }
}

function printUsage() {
  console.log(`obs-pm CLI

Usage:
  npx obs-pm@latest init [--path <dir>] [--skills <list>] [--all] [--no-interactive] [--overwrite] [--maker]
  npx obs-pm@latest skill add [--path <dir>] [--skills <list>] [--all] [--no-interactive] [--overwrite]
  npx obs-pm@latest maker [--path <dir>]
  npx obs-pm@latest skill list
  npx obs-pm@latest --help

Options:
  --path, -p         Target directory (default: obs)
  --skills            Comma separated skill ids or number ranges for selection
  --all               Select all available skills
  --no-interactive    Do not ask questions (defaults to all for init/skill add)
  --overwrite         Overwrite existing skill files
  --maker             Run maker flow right after init
`);
}

async function readJson(filePath) {
  const raw = await fsPromises.readFile(filePath, "utf8");
  return JSON.parse(raw);
}

function formatChoiceLine(i, skill) {
  const mark = skill.default ? "[default]" : "        ";
  return `${String(i).padStart(2, " ")}. ${skill.id} ${mark} - ${skill.name} (${skill.description})`;
}

function parseSelectionInput(input, available) {
  const trimmed = (input || "").trim();
  if (!trimmed) return available.map((s) => s.id);
  if (trimmed.toLowerCase() === "all") return available.map((s) => s.id);

  const chosen = new Set();
  const normalized = trimmed
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const token of normalized) {
    if (/^\d+(-\d+)?$/.test(token)) {
      const [startRaw, endRaw] = token.split("-");
      const start = Number(startRaw);
      const end = endRaw ? Number(endRaw) : start;
      if (Number.isNaN(start) || Number.isNaN(end) || start < 1 || end > available.length || start > end) {
        throw new Error(`Invalid range: "${token}". Valid range: 1-${available.length}.`);
      }
      for (let i = start; i <= end; i += 1) chosen.add(available[i - 1].id);
      continue;
    }
    const byId = available.find((s) => s.id === token);
    if (!byId) throw new Error(`Unknown skill id: ${token}`);
    chosen.add(byId.id);
  }
  return [...chosen];
}

async function ask(rl, text) {
  return new Promise((resolve) => {
    rl.question(text, (answer) => resolve((answer || "").trim()));
  });
}

function normalizeLines(value) {
  return (value || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).join("\n");
}

async function loadRegistry() {
  return readJson(SKILL_REGISTRY_PATH);
}

async function chooseSkills(registry, argvSkills, interactive, commandHint, forceAll) {
  const skills = registry.skills;

  if (argvSkills) {
    return parseSelectionInput(argvSkills, skills);
  }
  if (forceAll) return skills.map((s) => s.id);
  if (interactive && commandHint === "init") {
    console.log("선택 안 함은 전부 설치로 처리합니다.");
  }

  if (!interactive || argvSkills === "") {
    return skills.map((s) => s.id);
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  console.log("Selectable skills:");
  skills.forEach((skill, i) => {
    console.log(formatChoiceLine(i + 1, skill));
  });
  console.log("기본 동작: 엔터 입력 시 기본 스킬(체크된 항목) 전체 또는 모든 스킬 주입입니다.");

  const answer = await ask(rl, `선택 (예: 1,3 또는 1-3 또는 all, 기본=all): `);
  rl.close();
  const effective = normalizeLines(answer) ? answer : "";
  return parseSelectionInput(effective, skills);
}

async function writeManifest(targetDir, payload) {
  const manifestPath = path.join(targetDir, MANIFEST_FILE);
  await ensureDir(path.dirname(manifestPath));
  const base = {
    package: PACKAGE.name,
    createdAt: new Date().toISOString(),
    installerVersion: PACKAGE.version,
    ...payload,
  };
  await fsPromises.writeFile(manifestPath, `${JSON.stringify(base, null, 2)}\n`, "utf8");
}

async function appendIfMissing(targetDir, relativePath, lines) {
  const filePath = path.join(targetDir, relativePath);
  const existsTarget = await exists(filePath);
  const existing = existsTarget ? await fsPromises.readFile(filePath, "utf8") : "";
  const merged = [];
  for (const line of lines) {
    if (!existing.includes(line)) merged.push(line);
  }
  if (merged.length > 0) {
    const add = (existing.endsWith("\n") || existing.length === 0 ? "" : "\n") + merged.join("\n") + "\n";
    await fsPromises.writeFile(filePath, existing + add, "utf8");
  }
}

async function injectSkills(targetDir, registry, selectedSkillIds, overwriteExisting) {
  const skillRoot = path.join(targetDir, "skills");
  const readmeSource = path.join(VAULT_TEMPLATE_DIR, "skills", "README.md");
  const readmeDest = path.join(skillRoot, "README.md");
  await ensureDir(skillRoot);
  if (!(await exists(readmeDest))) {
    await ensureDir(path.dirname(readmeDest));
    await fsPromises.copyFile(readmeSource, readmeDest);
  }

  const registryMap = new Map(registry.skills.map((s) => [s.id, s]));
  for (const skillId of selectedSkillIds) {
    const entry = registryMap.get(skillId);
    if (!entry) continue;
    const sourceDir = path.join(SKILL_LIBRARY_DIR, entry.path);
    const destDir = path.join(skillRoot, entry.path);
    const existsDest = await exists(destDir);
    if (existsDest && !overwriteExisting) {
      console.log(`[skip] ${skillId} (already exists, use --overwrite)`);
      continue;
    }
    await copyDir(sourceDir, destDir, { skipExisting: !overwriteExisting });
  }
  return selectedSkillIds;
}

function nowDate() {
  return new Date().toISOString().slice(0, 10);
}

async function runInit(targetPath, argv) {
  const registry = await loadRegistry();
  await ensureDir(targetPath);
  await copyDir(VAULT_TEMPLATE_DIR, targetPath, { skipExisting: true });

  await appendIfMissing(
    targetPath,
    ".gitignore",
    [".DS_Store", ".obsidian/workspace.json", ".obsidian/workspace-mobile.json", ".trash/"]
  );

  const selected = await chooseSkills(registry, argv.skills, !argv.noInteractive, "init", argv.all);
  await injectSkills(targetPath, registry, selected, argv.overwrite);

  await writeManifest(targetPath, {
    target: path.relative(process.cwd(), targetPath),
    selectedSkills: selected,
  });

  console.log(`obs init complete: ${path.relative(process.cwd(), targetPath) || targetPath}`);
  console.log(`- selected skills: ${selected.join(", ") || "(none)"}`);
  console.log("다음: node의 npm 설치로 실행 가능합니다. `obs maker`로 프로젝트 목표/품질 단계 설정하세요.");

  if (argv.maker) {
    await runMaker(targetPath, { interactive: true });
  }
}

async function runSkillAdd(targetPath, argv) {
  const registry = await loadRegistry();
  const selected = await chooseSkills(registry, argv.skills, !argv.noInteractive, "skill add", argv.all);
  await ensureDir(targetPath);
  await injectSkills(targetPath, registry, selected, argv.overwrite);
  await writeManifest(targetPath, {
    selectedSkills: Array.from(new Set([...(await getCurrentManifest(targetPath).then((m) => m.selectedSkills || [])), ...selected])),
  });
  console.log(`skill add complete: ${selected.join(", ") || "(none)"}`);
}

async function getCurrentManifest(targetPath) {
  const manifestPath = path.join(targetPath, MANIFEST_FILE);
  if (!(await exists(manifestPath))) return {};
  try {
    return readJson(manifestPath);
  } catch {
    return {};
  }
}

async function runSkillList() {
  const registry = await loadRegistry();
  console.log("Available skills:");
  registry.skills.forEach((skill) => {
    const mark = skill.default ? "[default]" : "         ";
    console.log(`${skill.id.padEnd(16)} ${mark} ${skill.description}`);
  });
}

async function runMaker(targetPath, commandArgs = {}) {
  const interactive = commandArgs.interactive ?? true;
  const manifest = await getCurrentManifest(targetPath);
  const rl = interactive ? readline.createInterface({ input: process.stdin, output: process.stdout }) : null;
  const q = async (prompt, fallback) => {
    if (!interactive) return fallback;
    return await ask(rl, `${prompt}${fallback ? ` [${fallback}]` : ""}: `) || fallback || "";
  };

  const projectGoal = await q("프로젝트 Goal", manifest.projectGoal || "");
  const phasePlan = await q(
    "단계별 설정 (예: 1단계:기획@2026-06-05, 2단계:구현@2026-06-20)",
    manifest.phasePlan || ""
  );
  const roadmap = await q(
    "앞으로 할일 + 대략 기한 (한 줄씩, ; 구분)",
    manifest.roadmap || ""
  );
  const qualityPolicyText = await q("품질관리 방식 (주기/조건)", manifest.qualityPolicy || "");
  const qualityLevels = await q("품질 단계별 설정 (예: L0:초기검증, L1:QA통과)", manifest.qualityLevels || "");

  if (interactive && rl) rl.close();

  const context = {
    updatedAt: new Date().toISOString(),
    projectGoal,
    phasePlan,
    roadmap,
    qualityPolicy: qualityPolicyText,
    qualityLevels,
  };
  await writeContext(targetPath, context);
  await writeMakerDocs(targetPath, context);
  await writeManifest(targetPath, { ...manifest, projectGoal, phasePlan, roadmap, qualityPolicy: qualityPolicyText, qualityLevels });

  console.log(`maker complete: .obs-pm/project-context.json, 05-setup/project-goals.md, 05-setup/quality-policy.md`);
}

async function writeContext(targetPath, context) {
  const contextPath = path.join(targetPath, CONTEXT_FILE);
  await ensureDir(path.dirname(contextPath));
  const payload = {
    id: "obs-project-context",
    generatedAt: nowDate(),
    ...context,
  };
  await fsPromises.writeFile(contextPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

async function writeMakerDocs(targetPath, context) {
  const goalsPath = path.join(targetPath, "05-setup", "project-goals.md");
  const qualityPath = path.join(targetPath, "05-setup", "quality-policy.md");
  await ensureDir(path.join(targetPath, "05-setup"));

  const goalsDoc = `---
type: setup
id: PROJECT-GOALS
created: ${nowDate()}
updated: ${nowDate()}
status: active
---

# Project Goals

- Goal: ${context.projectGoal || "-"}
- Phase Plan: ${context.phasePlan || "-"}
- Roadmap (estimated): ${context.roadmap || "-"}

## Next target

- Please keep this note as the project intent source for session start.
`;

  const qualityDoc = `---
type: setup
id: QUALITY-POLICY
created: ${nowDate()}
updated: ${nowDate()}
status: active
---

# Quality Management Policy

- Policy: ${context.qualityPolicy || "-"}
- Quality levels: ${context.qualityLevels || "-"}

## Suggested cadence

1. 매 단계 진입 전 `l-maker`가 산출한 기준 점검
2. 실행 후 evidence + task/result 연결
3. 품질 단계 미달 시 해당 단계로 rollback
`;

  await fsPromises.writeFile(goalsPath, `${goalsDoc}\n`, "utf8");
  await fsPromises.writeFile(qualityPath, `${qualityDoc}\n`, "utf8");
}

async function run(argvInput) {
  const { command, args } = parseArgs(argvInput);
  if (args.help) {
    printUsage();
    return;
  }

  if (command === "help") {
    printUsage();
    return;
  }

  if (command === "init") {
    const targetDir = path.resolve(process.cwd(), args.path || DEFAULT_TARGET);
    await runInit(targetDir, args);
    return;
  }

  if (command === "skill") {
    const sub = args._raw[0];
    if (sub === "add") {
      const targetDir = path.resolve(process.cwd(), args.path || DEFAULT_TARGET);
      await runSkillAdd(targetDir, args);
      return;
    }
    if (sub === "list") {
      await runSkillList();
      return;
    }
    printUsage();
    return;
  }

  if (command === "maker" || command === "l-maker") {
    const targetDir = path.resolve(process.cwd(), args.path || DEFAULT_TARGET);
    await runMaker(targetDir, { interactive: !args.noInteractive });
    return;
  }

  printUsage();
}

module.exports = { run };
