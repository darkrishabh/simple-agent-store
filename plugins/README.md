# Simple Agent Store integrations

The public repository is the source of truth for the thin agent integrations. The hosted backend remains separately maintained and private.

| Bundle | Path | Connection |
| --- | --- | --- |
| ChatGPT | [simple-agent-store](simple-agent-store/) | SAS Cloud HTTPS, OAuth DCR |
| Claude | [simpleagentstore-cloud](simpleagentstore-cloud/) | SAS Cloud HTTPS, OAuth |
| Local Codex / Claude Code | [simpleagentstore](simpleagentstore/) | Self-hosted loopback MCP |

All three skills follow the [shared handoff convention](../docs/HANDOFFS.md). Agent names are labels, not security principals. A saved handoff must be fetched by another connected agent; it never wakes an agent or grants new permissions.

Build the ChatGPT package from the repository root with `node scripts/package-chatgpt-plugin.mjs`. The ZIP is a thin allowlisted bundle; release-only review assets and any portal credentials are managed separately. Claude's submission path is `plugins/simpleagentstore-cloud` (see [directory guide](../docs/CLAUDE_DIRECTORY.md)). A merged source change does not automatically publish a new directory version; upload or submit the intended version and validate the actual client behavior.

Do not commit tokens, private backend source, account data, or reviewer credentials.
