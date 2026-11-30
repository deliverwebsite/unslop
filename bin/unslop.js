#!/usr/bin/env node
// The unslop command line: `unslop init` installs the playbook for your agents, `unslop lint` checks your UI code.
import { parseArgs } from "node:util";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { AGENT_IDS, init } from "../src/init.js";
import { collectFiles, extensionOf, loadPatterns, readPackageFile } from "../src/files.js";
import { compile, lintText } from "../src/lint.js";
import { formatGithub, formatJson, formatText, summarise } from "../src/report.js";
import { runHook } from "../src/hook.js";

const HELP = `unslop: stop your coding agent from shipping interfaces that look AI-generated.

Usage
  unslop init [--agent <id>]... [--design] [--hook] [--dry-run]
      Put the playbook where your agents read it. Detects agents from the files in this folder;
      with none found it writes AGENTS.md. Run again to update. Agents: ${AGENT_IDS.join(", ")}.
      --design also creates DESIGN.md, a design direction to fill in before the first screen (never overwritten).
      --hook adds a Claude Code hook to .claude/settings.json that lints every UI file the agent edits.

  unslop lint [paths...] [--json | --github] [--strict]
      Check HTML, JSX, TSX, Vue, Svelte, Astro and CSS files for the tells of generated UI.
      Exits 1 on errors (or on warnings too, with --strict).
      --github prints annotations for GitHub Actions. --hook reads an agent's edit from stdin (used by init --hook).
      Waive a finding on purpose with a comment on the line, or on the line above with -next-line:
      unslop-ignore gradient-text: brand headline       unslop-ignore-next-line neon-glow: product photo

  unslop --version | --help
`;

async function runInit(values) {
  const { version } = JSON.parse(await readPackageFile("package.json"));
  const results = await init({
    agents: values.agent,
    design: values.design,
    hook: values.hook,
    dryRun: values["dry-run"],
    version,
  });
  const prefix = values["dry-run"] ? "would be " : "";
  for (const { path, action } of results) console.log(`${prefix}${action.padEnd(9)} ${path}`);
  const changed = results.some(({ action }) => action !== "unchanged");
  if (results.some((r) => r.id === "design" && r.action === "created") && !values["dry-run"]) {
    console.log("\nFill in DESIGN.md before the first screen: it sets the direction every page follows.");
  }
  if (results.some((r) => r.id === "hook" && r.action !== "unchanged") && !values["dry-run"]) {
    console.log("\nClaude Code now lints each UI file it edits. Review hooks in /hooks; they run without asking.");
  }
  if (changed && !values["dry-run"]) console.log("\nYour agent picks up the playbook on its next prompt.");
}

async function runLint(paths, values) {
  const compiled = (await loadPatterns()).map(compile);
  if (values.hook) return runHook(compiled);
  const files = await collectFiles(paths.length > 0 ? paths : ["."]);
  const results = [];
  for (const file of files) {
    const text = await readFile(join(process.cwd(), file), "utf8");
    results.push({ file, findings: lintText(text, extensionOf(file), compiled) });
  }
  const format = values.json ? formatJson : values.github ? formatGithub : formatText;
  const output = format(results);
  if (output) console.log(output);
  const { errors, warnings } = summarise(results);
  return errors > 0 || (values.strict && warnings > 0) ? 1 : 0;
}

async function main(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      agent: { type: "string", multiple: true },
      "dry-run": { type: "boolean" },
      design: { type: "boolean" },
      json: { type: "boolean" },
      github: { type: "boolean" },
      hook: { type: "boolean" },
      strict: { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  const [command, ...rest] = positionals;
  if (values.version) return (console.log(JSON.parse(await readPackageFile("package.json")).version), 0);
  if (values.help || !command) return (console.log(HELP), 0);
  if (command === "init") return (await runInit(values), 0);
  if (command === "lint") return runLint(rest, values);
  console.error(`Unknown command: ${command}\n\n${HELP}`);
  return 2;
}

main(process.argv.slice(2)).then(
  (code) => (process.exitCode = code),
  (error) => {
    console.error(`unslop: ${error.message}`);
    process.exitCode = 2;
  },
);
