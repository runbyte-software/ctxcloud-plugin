<p align="center">
  <img src="assets/logo.svg" width="32" height="32" alt="CtxCloud logo">
</p>

# CtxCloud for Claude Code

Connects Claude Code to [CtxCloud](https://ctxcloud.ai) over remote MCP at `https://ctxcloud.ai/mcp`.

CtxCloud (ctxcloud.ai) is the accepted book of context your MCP-connected AI agents share. Agents propose changes; a person accepts.

This folder is a Claude Code plugin (`.claude-plugin/plugin.json` plus `.mcp.json`). It does not include a local MCP server or any CtxCloud product source.

## Install

From Claude Code 2.1.275 or later:

```bash
claude plugin install ctxcloud --marketplace runbyte-software/ctxcloud-plugin
```

Or in a session: `/plugin install ctxcloud --marketplace runbyte-software/ctxcloud-plugin`.

To try it from a clone of this repository, for one session:

```bash
claude --plugin-dir ./claude
```

You need a CtxCloud book. Sign up at [https://ctxcloud.ai/signup](https://ctxcloud.ai/signup) if you do not have one.

Run `/mcp`, pick the CtxCloud server, complete the browser sign-in, and choose the space this connection should see.

You can also add a named MCP connector with URL `https://ctxcloud.ai/mcp` without installing the plugin bundle.

## Set up first

Before you give Claude its first task on this machine, say "Set up CtxCloud" (or "on this computer", "on Claude", "for me"). That adds one file, `~/.claude/rules/ctxcloud-first.md`, so later chats load the book on this machine before they start work. You can decline.

Without it, Claude can start a task before it has read your rules.

## Examples

Once set up, talk the way you already talk in chat. You do not type MCP tool names.

- "The deploy failed, can you look?" Claude loads what's current (Agent guide, project status, the rules that apply) and then does the work.
- "What did we decide about the GitHub repo?" Named lookup: search, then read that decision. It does not start with a full recall.
- "That's live on production." Claude proposes an event and updates the project's current status in the same pass. You do not have to ask it to "write a decision."
- "Keep the product repo private. Don't ask me to open it." That's a standing decision. Claude proposes it. Decision and rule stay in Review on [ctxcloud.ai](https://ctxcloud.ai) until a person accepts. Agents cannot accept.
- "Anything in Review?" Pending cards plus recent events and decisions.
- "Who's the client contact?" Search and read the person record.
- "Commit this and open a PR." If your book has rules such as "run the tests before every commit" or "never push straight to main", Claude reads them before it starts, so you do not repeat them in every chat.

## What it runs, sends, and changes

- **Runs:** nothing on your machine. There are no hooks, scripts, or local servers, only the remote MCP server at `https://ctxcloud.ai/mcp`.
- **Sends:** what Claude passes to a CtxCloud tool, such as search phrases and proposed text. If you ask to import an Obsidian vault, Claude can also upload a zip of that vault to CtxCloud. You confirm the import in Settings on ctxcloud.ai.
- **Fetches:** records from the one space you chose at sign-in.
- **Changes in your book:** Claude can propose records and edits, and withdraw its own pending proposals. Decision and rule always wait for a person. On a Personal book, organization, project, person, event, and knowledge accept immediately; there is no way to require approval for those types. On Team or Business they wait unless the owner sets an accept policy for that type.
- **Changes on this machine:** on first use, CtxCloud's setup guidance may have Claude add one file, `~/.claude/rules/ctxcloud-first.md`, that tells new chats to load your book. It does not edit your `CLAUDE.md`. You can decline, or delete the file later to undo it.

Sign-in is OAuth in your browser. The plugin contains no credentials.

## One space, then a wall

One plugin install is one MCP entry. That grant sees one space.

A second space is a second named connector / `mcpServers` key with the same URL.

## Troubleshooting

- **The server says it needs authentication:** run `/mcp`, pick CtxCloud, and sign in again.
- **Claude sees the wrong space:** a sign-in covers one space. Clear the server's authentication in `/mcp`, then sign in and choose the other space.

## Support

Product and docs: [https://ctxcloud.ai](https://ctxcloud.ai)

Email: support@ctxcloud.ai

Privacy: [https://ctxcloud.ai/privacy](https://ctxcloud.ai/privacy)

Terms: [https://ctxcloud.ai/terms](https://ctxcloud.ai/terms)
