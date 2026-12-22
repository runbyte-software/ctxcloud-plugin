#!/usr/bin/env node
/**
 * Guardrails for the thin public plugin repo (CTXCLOUD-98).
 * No product server source, no binaries, remote MCP only.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const MCP_URL = "https://ctxcloud.ai/mcp";

const FORBIDDEN_SUFFIXES = [
  ".go",
  ".tf",
  ".tfvars",
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".bin",
  ".wasm",
];

const FORBIDDEN_NAMES = new Set([
  "dockerfile",
  "docker-compose.yml",
  "docker-compose.yaml",
  "go.mod",
  "go.sum",
  "cargo.toml",
  "package-lock.json",
]);

/** Brand rasters only. Product binaries and other opaque files stay forbidden. */
const ALLOWED_IMAGE_SUFFIXES = new Set([".png", ".jpg", ".jpeg", ".webp", ".ico"]);

export function repoRootFrom(here) {
  return path.resolve(here, "..");
}

export function readJson(file) {
  const text = fs.readFileSync(file, "utf8");
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`${path.relative(process.cwd(), file)} is not valid JSON: ${err.message}`);
  }
}

export function walkFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, acc);
    } else if (entry.isFile()) {
      acc.push(full);
    }
  }
  return acc;
}

function requireString(obj, key, file) {
  const value = obj[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${file}: missing string field "${key}"`);
  }
  return value;
}

function assertNoParentPath(value, file, field) {
  if (typeof value !== "string") {
    return;
  }
  if (value.includes("..") || path.isAbsolute(value)) {
    throw new Error(`${file}: ${field} must be a relative path with no parent segments`);
  }
}

function mcpUrlFrom(config, file) {
  const servers = config?.mcpServers;
  if (!servers || typeof servers !== "object") {
    throw new Error(`${file}: missing mcpServers`);
  }
  const names = Object.keys(servers);
  if (names.length !== 1) {
    throw new Error(`${file}: expected exactly one MCP server, got ${names.length}`);
  }
  const server = servers[names[0]];
  if (!server || typeof server.url !== "string") {
    throw new Error(`${file}: MCP server is missing url`);
  }
  if (server.url !== MCP_URL) {
    throw new Error(`${file}: MCP url must be ${MCP_URL}`);
  }
  if (server.type !== "http") {
    throw new Error(`${file}: MCP server must set type "http"`);
  }
  if (server.command || server.args) {
    throw new Error(`${file}: stdio / local command MCP is not allowed`);
  }
  return names[0];
}

export function validateRepo(root) {
  const errors = [];
  const push = (fn) => {
    try {
      fn();
    } catch (err) {
      errors.push(err.message);
    }
  };

  push(() => {
    const license = fs.readFileSync(path.join(root, "LICENSE"), "utf8");
    if (!license.includes("MIT License") || !license.includes("RunByte LLC")) {
      throw new Error("LICENSE must be MIT for RunByte LLC");
    }
  });

  push(() => {
    const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
    const definition =
      "CtxCloud (ctxcloud.ai) is the accepted book of context your MCP-connected AI agents share. Agents propose changes; a person accepts.";
    if (!readme.includes(definition)) {
      throw new Error("README.md must include the extractable CtxCloud definition");
    }
    if (!readme.includes("second named")) {
      throw new Error("README.md must document a second named MCP entry for a wall");
    }
    if (!readme.includes("Add Another Account")) {
      throw new Error(
        "README.md must warn that Cursor Add Another Account does not give the agent a second space",
      );
    }
    if (!readme.includes("does not give the agent a second space")) {
      throw new Error(
        "README.md must say Add Another Account does not give the agent a second space",
      );
    }
  });

  push(() => {
    const market = readJson(path.join(root, ".cursor-plugin/marketplace.json"));
    requireString(market, "name", "marketplace.json");
    const plugins = market.plugins;
    if (!Array.isArray(plugins) || plugins.length !== 1) {
      throw new Error("marketplace.json must list exactly one Cursor plugin");
    }
    const entry = plugins[0];
    if (entry.source !== "./cursor" && entry.source !== "cursor") {
      throw new Error('marketplace.json plugins[0].source must be "./cursor"');
    }
    assertNoParentPath(entry.source, "marketplace.json", "source");
    assertNoParentPath(entry.logo, "marketplace.json", "logo");
  });

  push(() => {
    const plugin = readJson(path.join(root, "cursor/.cursor-plugin/plugin.json"));
    if (plugin.name !== "ctxcloud") {
      throw new Error('cursor plugin.json name must be "ctxcloud"');
    }
    requireString(plugin, "description", "cursor/plugin.json");
    requireString(plugin, "license", "cursor/plugin.json");
    if (plugin.license !== "MIT") {
      throw new Error("cursor plugin.json license must be MIT");
    }
    assertNoParentPath(plugin.logo, "cursor/plugin.json", "logo");
    const logoPath = path.join(root, "cursor", plugin.logo);
    if (!fs.existsSync(logoPath)) {
      throw new Error(`cursor plugin logo missing: ${plugin.logo}`);
    }
  });

  push(() => {
    mcpUrlFrom(readJson(path.join(root, "cursor/mcp.json")), "cursor/mcp.json");
  });

  push(() => {
    const market = readJson(path.join(root, ".claude-plugin/marketplace.json"));
    requireString(market, "name", "claude marketplace.json");
    const plugins = market.plugins;
    if (!Array.isArray(plugins) || plugins.length !== 1) {
      throw new Error("claude marketplace.json must list exactly one plugin");
    }
    const entry = plugins[0];
    if (entry.source !== "./claude" && entry.source !== "claude") {
      throw new Error('claude marketplace.json plugins[0].source must be "./claude"');
    }
    assertNoParentPath(entry.source, "claude marketplace.json", "source");
  });

  push(() => {
    const plugin = readJson(path.join(root, "claude/.claude-plugin/plugin.json"));
    if (plugin.name !== "ctxcloud") {
      throw new Error('claude plugin.json name must be "ctxcloud"');
    }
    requireString(plugin, "description", "claude/plugin.json");
    if (plugin.license !== "MIT") {
      throw new Error("claude plugin.json license must be MIT");
    }
    assertNoParentPath(plugin.icon, "claude/plugin.json", "icon");
    const license = fs.readFileSync(path.join(root, "claude/LICENSE"), "utf8");
    if (!license.includes("MIT License") || !license.includes("RunByte LLC")) {
      throw new Error("claude/LICENSE must be MIT for RunByte LLC");
    }
  });

  push(() => {
    mcpUrlFrom(readJson(path.join(root, "claude/.mcp.json")), "claude/.mcp.json");
  });

  push(() => {
    for (const file of walkFiles(root)) {
      const rel = path.relative(root, file);
      const base = path.basename(file).toLowerCase();
      const ext = path.extname(file).toLowerCase();
      if (FORBIDDEN_NAMES.has(base) || FORBIDDEN_SUFFIXES.includes(ext)) {
        throw new Error(`forbidden product/binary file: ${rel}`);
      }
      const buf = fs.readFileSync(file);
      if (buf.includes(0) && !ALLOWED_IMAGE_SUFFIXES.has(ext)) {
        throw new Error(`binary file not allowed: ${rel}`);
      }
    }
  });

  return errors;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = repoRootFrom(path.dirname(fileURLToPath(import.meta.url)));
  const errors = validateRepo(root);
  if (errors.length > 0) {
    for (const err of errors) {
      console.error(err);
    }
    process.exit(1);
  }
  console.log("ctxcloud-plugin layout ok");
}
