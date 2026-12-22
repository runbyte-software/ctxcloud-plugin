<p align="center">
  <img src="assets/ctxcloud-lockup.png" width="128" height="32" alt="CtxCloud">
</p>
<p align="center">
  <img src="assets/ctxcloud-headline.png" width="401" alt="One context. Every agent.">
</p>
<p align="center">
  <a href="https://ctxcloud.ai">ctxcloud.ai</a>
  &nbsp;·&nbsp;
  <a href="https://cursor.com/marketplace/ctxcloud">Cursor Marketplace</a>
</p>

# CtxCloud plugins

CtxCloud (ctxcloud.ai) is the accepted book of context your MCP-connected AI agents share. Agents propose changes; a person accepts.

This repository is the thin host plugins that connect Cursor and Claude Code to the hosted product at [https://ctxcloud.ai](https://ctxcloud.ai).

<p align="center">
  <img src="assets/github-social.png" alt="CtxCloud — Give your AI agents context you control.">
</p>

## Install

You need a CtxCloud book. Sign up at [https://ctxcloud.ai/signup](https://ctxcloud.ai/signup) if you do not have one.

### Cursor

Install **CtxCloud** from the [Cursor Marketplace](https://cursor.com/marketplace/ctxcloud) (Customize), then complete the browser sign-in and pick the space this connection should see.

Or load the plugin from a clone of this repository:

1. Copy `cursor/` to `~/.cursor/plugins/local/ctxcloud`.
2. Reload the window (Developer: Reload Window).
3. Open Customize and confirm the CtxCloud MCP server.
4. Complete OAuth and choose one space.

### Claude Code

From Claude Code 2.1.275 or later:

```bash
claude plugin install ctxcloud --marketplace runbyte-software/ctxcloud-plugin
```

Or, for one session, from a clone of this repository:

```bash
claude --plugin-dir ./claude
```

Or add a remote MCP connector with URL `https://ctxcloud.ai/mcp` and complete browser sign-in.

### Other hosts (Grok, Cursor Cloud Agents)

Use a named MCP entry pointing at `https://ctxcloud.ai/mcp`. CtxCloud still binds one OAuth grant to one space.

## OAuth and one space

The plugin talks only to `https://ctxcloud.ai/mcp`. There is no local MCP binary and no API token in this repo.

One OAuth grant is one space. A wrong space is an error, not an empty book. Agents propose; a person accepts in Review on ctxcloud.ai.

## A second space (a wall)

The plugin installs once. CtxCloud binds one OAuth grant to one space. A second space needs a second grant — not a second install of this plugin, and not every space on one token.

For a wall the agent can query, add a **second named** MCP entry with the same URL `https://ctxcloud.ai/mcp`, sign in, and choose the other space.

Cursor desktop may show **Add Another Account** under the same CtxCloud plugin. That does not give the agent a second space. The agent still uses one bound space. Do not use Add Another Account as the wall.

| Host | Second space |
| --- | --- |
| Cursor desktop | A second named MCP entry with the same URL |
| Cursor Cloud Agents | A second **named** MCP entry (for example `CtxCloud-Wall`) with the same URL |
| Claude | A second named connector / `mcpServers` key with the same URL |
| Grok | A second `[mcp_servers.…]` block with the same URL; authenticate each in `/mcps` |

## Layout

```
.
  README.md
  LICENSE
  assets/logo.svg                 # plugin / Marketplace mark
  assets/ctxcloud-lockup.png      # README: logo + wordmark, same as the site header
  assets/ctxcloud-headline.png
  assets/github-social.png        # GitHub social preview (upload in repo settings)
  .cursor-plugin/marketplace.json # Cursor Marketplace: plugins[].source -> cursor/
  .claude-plugin/marketplace.json # Claude Code: plugins[].source -> claude/
  cursor/                         # Cursor plugin
  claude/                         # Claude Code plugin
```

## Privacy and terms

The hosted product's privacy policy is [https://ctxcloud.ai/privacy](https://ctxcloud.ai/privacy). Terms are [https://ctxcloud.ai/terms](https://ctxcloud.ai/terms).

## License

MIT. Monetization is the hosted service at ctxcloud.ai, not this plugin package.
