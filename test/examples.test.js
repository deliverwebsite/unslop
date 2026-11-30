// The worked examples are a regression suite: the "before" page must keep failing and the "after" page must stay
// clean. A rule change that breaks either is a change in what unslop teaches, and should be deliberate.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { compile, lintText } from "../src/lint.js";
import { extensionOf, loadPatterns } from "../src/files.js";

const compiled = (await loadPatterns()).map(compile);
const root = new URL("../examples/", import.meta.url).pathname;
const lint = async (dir, file) => lintText(await readFile(join(root, dir, file), "utf8"), extensionOf(file), compiled);

for (const dir of await readdir(root)) {
  test(`${dir}: the before page is caught`, async () => {
    const findings = await lint(dir, "before.html");
    assert.ok(findings.filter((f) => f.severity === "error").length >= 5, "expected at least 5 errors");
  });

  test(`${dir}: the after page and its styles are clean`, async () => {
    const files = (await readdir(join(root, dir))).filter((f) => f === "after.html" || f.endsWith(".css"));
    for (const file of files) assert.deepEqual(await lint(dir, file), [], `${file} has findings`);
  });
}
