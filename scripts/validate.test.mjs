import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import { MCP_URL, repoRootFrom, validateRepo } from "./validate.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = repoRootFrom(here);

test("live plugin repo passes", () => {
  const errors = validateRepo(root);
  assert.deepEqual(errors, []);
});

test("MCP URL is production only", () => {
  assert.equal(MCP_URL, "https://ctxcloud.ai/mcp");
});

test("stdio MCP and product source fail", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ctxcloud-plugin-"));
  copyLiveRepo(root, tmp);
  fs.writeFileSync(
    path.join(tmp, "cursor/mcp.json"),
    JSON.stringify({
      mcpServers: {
        CtxCloud: { type: "http", command: "node", args: ["server.js"], url: MCP_URL },
      },
    }),
  );
  fs.writeFileSync(path.join(tmp, "main.go"), "package main\n");
  const errors = validateRepo(tmp);
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.ok(errors.some((e) => e.includes("stdio")));
  assert.ok(errors.some((e) => e.includes("forbidden product/binary file")));
});

test("README that treats Add Another Account as the wall fails", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ctxcloud-plugin-"));
  copyLiveRepo(root, tmp);
  const readme = path.join(tmp, "README.md");
  fs.writeFileSync(
    readme,
    fs
      .readFileSync(readme, "utf8")
      .replace("does not give the agent a second space", "is how you add a wall"),
  );
  const errors = validateRepo(tmp);
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.ok(errors.some((e) => e.includes("does not give the agent a second space")));
});

test("branding PNGs in assets are allowed", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ctxcloud-plugin-"));
  copyLiveRepo(root, tmp);
  fs.mkdirSync(path.join(tmp, "assets"), { recursive: true });
  fs.writeFileSync(
    path.join(tmp, "assets/github-social.png"),
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]),
  );
  const errors = validateRepo(tmp);
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.equal(
    errors.filter((e) => e.includes("binary file not allowed")).length,
    0,
  );
});

test("wrong MCP host fails", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ctxcloud-plugin-"));
  copyLiveRepo(root, tmp);
  fs.writeFileSync(
    path.join(tmp, "claude/.mcp.json"),
    JSON.stringify({
      mcpServers: { CtxCloud: { type: "http", url: "https://example.com/mcp" } },
    }),
  );
  const errors = validateRepo(tmp);
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.ok(errors.some((e) => e.includes(MCP_URL)));
});

test("claude MCP without type http fails", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ctxcloud-plugin-"));
  copyLiveRepo(root, tmp);
  fs.writeFileSync(
    path.join(tmp, "claude/.mcp.json"),
    JSON.stringify({
      mcpServers: { CtxCloud: { url: MCP_URL } },
    }),
  );
  const errors = validateRepo(tmp);
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.ok(errors.some((e) => e.includes('type "http"')));
});

function copyLiveRepo(from, to) {
  for (const rel of [
    "LICENSE",
    "README.md",
    ".cursor-plugin/marketplace.json",
    ".claude-plugin/marketplace.json",
    "cursor/.cursor-plugin/plugin.json",
    "cursor/mcp.json",
    "cursor/assets/logo.svg",
    "claude/.claude-plugin/plugin.json",
    "claude/.mcp.json",
    "claude/LICENSE",
    "claude/assets/logo.svg",
    "assets/logo.svg",
  ]) {
    const dest = path.join(to, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(from, rel), dest);
  }
}
