// A plain-script MCP client for SimpleAgentStore: store one note, search for
// it, and print what comes back. Requires Node.js 22+ (`npm ci` first).
//
//   npm run mcp:http                # terminal 1, from the repository root
//   node examples/node-client.mjs   # terminal 2
//
// Point AGENTSTORE_MCP_URL at another endpoint (Docker, a tunnel) if needed.
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const url = process.env.AGENTSTORE_MCP_URL ?? "http://127.0.0.1:4311/mcp";

const client = new Client({ name: "node-client-example", version: "0.1.0" });
await client.connect(new StreamableHTTPClientTransport(new URL(url)));

try {
  await client.callTool({
    name: "store_object",
    arguments: {
      key: "example-note",
      kind: "note",
      value: { text: "Stored from examples/node-client.mjs." },
      searchable_text: "stored from examples node-client mjs example note",
      source_client: "node-client-example",
    },
  });

  const found = await client.callTool({
    name: "search_objects",
    arguments: { query: "example note", kind: ["note"], limit: 5 },
  });
  console.log("Search results:", JSON.stringify(found.structuredContent, null, 2));

  const got = await client.callTool({
    name: "get_object",
    arguments: { key: "example-note" },
  });
  console.log("Stored object:", JSON.stringify(got.structuredContent, null, 2));
} finally {
  await client.close();
}
