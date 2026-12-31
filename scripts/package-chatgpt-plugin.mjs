import assert from "node:assert/strict";
import { readFile, mkdir, mkdtemp, rename, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve, join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const plugin = join(root, "plugins/simple-agent-store");
const manifest = JSON.parse(await readFile(join(plugin, "plugin.json"), "utf8"));
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
const files = ["plugin.json", "mcp.json", "assets/icon.svg", "skills/simple-agent-store/SKILL.md", "skills/simple-agent-store/agents/openai.yaml"];
for (const file of files) await readFile(join(plugin, file));
const output = resolve(root, "artifacts/plugins");
await mkdir(output, { recursive: true });
const archive = join(output, `simple-agent-store-${manifest.version}.zip`);
const staging = await mkdtemp(join(tmpdir(), "agentstore-plugin-"));
try {
  // Always start fresh so a previous archive cannot retain unlisted files.
  const freshArchive = join(staging, "release.zip");
  execFileSync("zip", ["-X", freshArchive, ...files], { cwd: plugin, stdio: "inherit" });
  execFileSync("unzip", ["-t", freshArchive], { stdio: "inherit" });
  await rename(freshArchive, archive);
} finally {
  await rm(staging, { recursive: true, force: true });
}
console.log(`Plugin submission ZIP: ${archive}`);
