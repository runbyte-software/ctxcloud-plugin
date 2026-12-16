<p align="center">
  <img src="assets/logo.svg" width="32" height="32" alt="CtxCloud logo">
</p>

# CtxCloud for Cursor

Connects Cursor to [CtxCloud](https://ctxcloud.ai) over remote MCP at `https://ctxcloud.ai/mcp`.

Install from the [Cursor Marketplace](https://cursor.com/marketplace/ctxcloud).

CtxCloud (ctxcloud.ai) is the accepted book of context your MCP-connected AI agents share. Agents propose changes; a person accepts.

This folder is a Cursor plugin (`.cursor-plugin/plugin.json` plus `mcp.json`). It does not include a local MCP server or any CtxCloud product source.

## Install

1. Install **CtxCloud** from the Cursor Marketplace (or copy this folder to `~/.cursor/plugins/local/ctxcloud` and reload).
2. Complete the browser sign-in Cursor opens.
3. Choose the space this connection should see.

## One space, then a wall

One plugin install is one MCP entry. CtxCloud binds that OAuth grant to one space.

For a second space the agent can query, add a second named MCP entry with URL `https://ctxcloud.ai/mcp`, sign in, and choose that space. That is the wall on desktop and on Cloud Agents.

Cursor desktop may show **Add Another Account** on this plugin. That does not give the agent a second space.

## Support

Product and docs: [https://ctxcloud.ai](https://ctxcloud.ai)

Email: support@ctxcloud.ai

Privacy: [https://ctxcloud.ai/privacy](https://ctxcloud.ai/privacy)

Terms: [https://ctxcloud.ai/terms](https://ctxcloud.ai/terms)
