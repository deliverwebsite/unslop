// Agent hook: lints each UI file a coding agent edits, right after the edit, so the agent sees what it shipped and
// fixes it before it reports the work done. Claude Code runs `unslop lint --hook` after Edit and Write, passing the
// tool call as JSON on stdin; exit code 2 shows our stderr to the agent.
import { readFile } from "node:fs/promises";
import { relative } from "node:path";
import { extensionOf } from "./files.js";
import { EXTENSIONS, lintText } from "./lint.js";

export const HOOK_COMMAND = "npx -y @deliverwebsite/unslop lint --hook";

// The settings entry `unslop init --hook` adds to .claude/settings.json.
export const HOOK_ENTRY = {
  matcher: "Edit|Write|MultiEdit",
  hooks: [{ type: "command", command: HOOK_COMMAND, timeout: 60 }],
};

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

// Returns the message to show the agent, or null when there is nothing to say.
export async function hookMessage(input, compiled) {
  const path = input?.tool_input?.file_path;
  if (!path || !EXTENSIONS.includes(extensionOf(path))) return null;
  const text = await readFile(path, "utf8").catch(() => null);
  if (text === null) return null;
  const findings = lintText(text, extensionOf(path), compiled);
  if (findings.length === 0) return null;
  const name = input.cwd ? relative(input.cwd, path) : path;
  const lines = findings.map(
    (f) => `- ${name}:${f.line}:${f.column} ${f.severity} ${f.id}: ${f.message} Fix: ${f.fix}`,
  );
  return [
    `unslop found ${findings.length} sign${findings.length === 1 ? "" : "s"} of generated UI in ${name}.`,
    ...lines,
    "Fix these, or waive one on purpose with a comment: unslop-ignore <rule>: <reason>.",
  ].join("\n");
}

// Exit 2 with the findings on stderr when the edited file has any; exit 0 otherwise. Never fails the agent's edit.
export async function runHook(compiled) {
  try {
    const message = await hookMessage(JSON.parse(await readStdin()), compiled);
    if (!message) return 0;
    process.stderr.write(`${message}\n`);
    return 2;
  } catch {
    return 0;
  }
}

// Adds the hook to a settings object (parsed .claude/settings.json) unless an unslop hook is already there.
export function withHook(settings) {
  const next = structuredClone(settings ?? {});
  next.hooks ??= {};
  next.hooks.PostToolUse ??= [];
  const present = next.hooks.PostToolUse.some((group) =>
    group.hooks?.some((hook) => hook.command?.includes("unslop lint --hook")),
  );
  if (!present) next.hooks.PostToolUse.push(HOOK_ENTRY);
  return { settings: next, changed: !present };
}
