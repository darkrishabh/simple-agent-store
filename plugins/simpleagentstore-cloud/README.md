# Simple Agent Store

Save here. Find it anywhere.

Simple Agent Store connects Claude to a private, user-owned cloud store for explicit notes, todos, references and structured objects. Save something in Claude and retrieve it later in another connected assistant using the same Simple Agent Store account. The plugin includes the remote MCP connection and a routing skill that guides explicit save, search, list, retrieval and deletion requests. It is not an automatic memory system or a reminder scheduler.

## Connect

The plugin uses the production MCP server at https://www.simpleagentstore.com/api/mcp. Sign in to your own Simple Agent Store account through the client OAuth flow and approve access. No API key, local server, shell command, hook, or package installation is required. Do not install the local self-hosted plugin and the cloud plugin together unless you deliberately want two different stores. Do not use a review/demo account for personal data.

If the directory listing is not yet available, you can add the production endpoint as a custom remote connector in Claude. See the [connection guide](https://www.simpleagentstore.com/integrations/claude). Use one connection, not both.

## Examples

- “Save a note: the launch is on Friday.”
- “Add a todo to review the draft.”
- “Show all my pending todos.”
- “Find the launch note I saved.”
- “Hand this launch checklist to ChatGPT.”
- “Check my handoffs.”

Handoffs are stored briefs or todos, not messages to a running agent. The recipient retrieves them using the same account.

The skill requires successful tool calls before claiming persistence. Listing is paginated, search retrieves candidates, and exact-key retrieval returns the stored value. Updating an existing key replaces the object; deletion is permanent and only performed at the user's explicit request.

## Data and privacy

The plugin sends user-requested content and storage/retrieval parameters to the Simple Agent Store cloud service. It does not automatically archive chat history and does not send content to a separate connector. Saved objects persist in the user's account until removed or expired under service rules. The cloud service is distinct from the open-source, local SQLite deployment. Review the [privacy policy](https://www.simpleagentstore.com/privacy), [terms](https://www.simpleagentstore.com/terms), and [pricing](https://www.simpleagentstore.com/pricing) before using it. Disconnect or revoke access in your account settings when you no longer want the connection.

Source: [SimpleAgentStore](https://github.com/darkrishabh/simple-agent-store). Licensed under Apache-2.0. Support: [hello@simpleagentstore.com](mailto:hello@simpleagentstore.com).
