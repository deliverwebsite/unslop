// `unslop init`: puts the playbook where the project's coding agents will read it.
// Dedicated files (Cursor rule, skill) are written whole. Shared files (AGENTS.md, CLAUDE.md, Copilot) keep the
// project's own instructions: the playbook goes in a marked block that later runs replace in place.
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { hasBlock, replaceBlock, wrapBlock } from "./markers.js";
import { readPackageFile } from "./files.js";
import { withHook } from "./hook.js";
import { BLOCK, SOURCE, TARGETS, installNotice, render } from "./targets.js";

export const AGENT_IDS = TARGETS.map((target) => target.id);

// The agents a project appears to use. With no signal at all, AGENTS.md: the file most agents read.
export function detectAgents(cwd) {
  const found = TARGETS.filter((target) => target.detect.some((path) => existsSync(join(cwd, path))));
  return found.length > 0 ? found.map((target) => target.id) : ["agents"];
}

// What a target's file should contain after init, given its current content (or null if it doesn't exist).
export function nextContent(target, current, rules, version) {
  const notice = installNotice(version);
  if (!target.shared) return `${render(target, notice, rules).trimEnd()}\n`;
  const block = `${notice}\n\n${rules.trim()}`;
  if (current === null || current.trim() === "") return `${wrapBlock(BLOCK, block)}\n`;
  if (hasBlock(current, BLOCK)) return replaceBlock(current, BLOCK, block);
  return `${current.trimEnd()}\n\n${wrapBlock(BLOCK, block)}\n`;
}

// The design direction file (DESIGN.md format). Created from the template once; never overwritten, since the
// project fills it in.
export const DESIGN_FILE = "DESIGN.md";

async function initDesign(cwd, dryRun) {
  const path = join(cwd, DESIGN_FILE);
  if (existsSync(path)) return { id: "design", path: DESIGN_FILE, action: "kept" };
  if (!dryRun) await writeFile(path, await readPackageFile(`templates/${DESIGN_FILE}`));
  return { id: "design", path: DESIGN_FILE, action: "created" };
}

// The Claude Code hook that lints each UI file the agent edits. Merged into .claude/settings.json, keeping
// everything already there; refuses to touch a settings file it can't parse.
export const HOOK_SETTINGS = ".claude/settings.json";

async function initHook(cwd, dryRun) {
  const path = join(cwd, HOOK_SETTINGS);
  const current = await readFile(path, "utf8").catch(() => null);
  let parsed = {};
  if (current !== null) {
    try {
      parsed = JSON.parse(current);
    } catch {
      throw new Error(`${HOOK_SETTINGS} isn't valid JSON, so the hook wasn't added. Fix the file and run again.`);
    }
  }
  const { settings, changed } = withHook(parsed);
  if (changed && !dryRun) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, `${JSON.stringify(settings, null, 2)}\n`);
  }
  const action = !changed ? "unchanged" : current === null ? "created" : "updated";
  return { id: "hook", path: HOOK_SETTINGS, action };
}

// Returns one entry per file: { id, path, action: "created" | "updated" | "unchanged" | "kept" }.
export async function init({ cwd = process.cwd(), agents, dryRun = false, design = false, hook = false, version }) {
  const ids = agents?.length ? agents : detectAgents(cwd);
  const unknown = ids.filter((id) => !AGENT_IDS.includes(id));
  if (unknown.length > 0) throw new Error(`Unknown agent: ${unknown.join(", ")}. Choose from ${AGENT_IDS.join(", ")}.`);

  const rules = await readPackageFile(SOURCE);
  const results = [];
  for (const target of TARGETS.filter((t) => ids.includes(t.id))) {
    const path = join(cwd, target.installPath);
    const current = await readFile(path, "utf8").catch(() => null);
    const next = nextContent(target, current, rules, version);
    const action = current === null ? "created" : current === next ? "unchanged" : "updated";
    if (!dryRun && action !== "unchanged") {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, next);
    }
    results.push({ id: target.id, path: target.installPath, action });
  }
  if (design) results.push(await initDesign(cwd, dryRun));
  if (hook) results.push(await initHook(cwd, dryRun));
  return results;
}
