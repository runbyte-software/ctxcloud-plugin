<p align="center">
  <img src="assets/logo.svg" width="32" height="32" alt="CtxCloud logo">
</p>

# CtxCloud for Claude Code

Connects Claude Code to [CtxCloud](https://ctxcloud.ai) over remote MCP at `https://ctxcloud.ai/mcp`.

CtxCloud (ctxcloud.ai) is the accepted book of context your MCP-connected AI agents share. Agents propose changes; a person accepts.

This folder is a Claude Code plugin (`.claude-plugin/plugin.json` plus `.mcp.json`). It does not include a local MCP server or any CtxCloud product source.

## Install

From a clone of this repository:

```bash
claude plugin install ./claude
```

Complete the browser sign-in Claude opens and choose the space this connection should see.

You can also add a named MCP connector with URL `https://ctxcloud.ai/mcp` without installing the plugin bundle.

## One space, then a wall

One plugin install is one MCP entry. That grant sees one space.

A second space is a second named connector / `mcpServers` key with the same URL.

## Support

Product and docs: [https://ctxcloud.ai](https://ctxcloud.ai)

Email: support@ctxcloud.ai

Privacy: [https://ctxcloud.ai/privacy](https://ctxcloud.ai/privacy)

Terms: [https://ctxcloud.ai/terms](https://ctxcloud.ai/terms)
