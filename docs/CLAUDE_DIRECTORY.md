# Claude directory publication

The hosted Claude plugin lives in `plugins/simpleagentstore-cloud`; the existing `plugins/simpleagentstore` stays loopback-only for self-hosted installations. The hosted plugin is released independently from the local core. Increment its manifest version with each published change.

## Validate and test

From the repository root:

```sh
npm run validate:distribution
claude plugin validate ./plugins/simpleagentstore-cloud --profile directory --strict
````

Use Claude Code 2.1.305 or newer for directory-profile validation. Also validate in the [Claude developer portal](https://claude.ai/directory/manage). A local pass is not directory approval. The Cloud server is a separate deployed service; validate OAuth discovery, authorization, tool annotations, account isolation, and the five tools against a dedicated test account before submission. Never put reviewer or user credentials in the plugin repository. Check explicitly that a test object saved in Claude can be retrieved by another connected client in the same test account, but not by a different test account; remove test objects when done.

## Submit

Anthropic requires the remote MCP connector and a plugin that references it to be submitted separately. First prepare the connector listing for `https://www.simpleagentstore.com/api/mcp`, with the service's privacy policy, support address, actual authentication scopes and data-handling disclosures. Then choose Plugin bundle in the developer portal, use `darkrishabh/simple-agent-store` and path `plugins/simpleagentstore-cloud`, and select the intended release branch. Validate, review the listing and disclosure answers, and submit only when authorized. The public listing is not live until review and publication are complete.

See the official [connector checklist](https://claude.com/docs/connectors/building/review-criteria), [plugin checklist](https://claude.com/docs/plugins/pre-submission-checklist), and [submission instructions](https://claude.com/docs/plugins/submit).
