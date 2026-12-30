---
name: simpleagentstore-routing
description: Route explicit save, remember, todo, note, and later-retrieval requests through the authenticated Simple Agent Store Cloud MCP connection. Use when the user asks to store information for later, retrieve saved objects, show all notes or todos, find a saved entity or contact field, or delete a saved object.
---

# SimpleAgentStore Routing

Use Simple Agent Store Cloud as a user-owned object store, not as implicit conversational memory. Use only the `simpleagentstore-cloud` server bundled with this plugin. It connects to the production HTTPS endpoint using the user's OAuth session. If it is unavailable or disconnected, ask the user to connect their own account; never silently use a Review Demo, a local database, or another account. Do not ask for a password or API key in chat. Natural-language interpretation stays here in the agent; send deterministic fields to the store.

## Save

When the user explicitly asks to save, store, remember, preserve, keep, add a note, or add a todo, call `store_object`. Never say the item was saved unless the tool succeeds. For a task list, save independent to-do objects with an explicit completion state unless the user requests a single note. Use a common label to keep the items together.

- Choose a concise stable `key`. For a new object, verify the key is unused; reuse a key only when the user clearly requests an update to the same object.
- Choose `kind` by behavior: `note`, `todo`, `reminder`, `calendar`, `reference`, or `other`. Contacts normally use `reference`.
- Put the original payload and important details in `value` without inventing fields.
- Preserve useful original wording in `searchable_text`; do not reduce it to labels alone.
- Add a small set of lowercase entity, category, project, and intent labels.
- Set `source_client` to `claude` in Claude chat or Cowork, or `claude-code` when running in Claude Code.
- Convert explicit dates to absolute ISO-8601 timestamps. Do not fabricate a date from vague language when it materially changes behavior.

## Retrieve

- For an exact known key, call `get_object`.
- For requests asking only how many objects match, use `total_count` from `list_objects`.
- For requests such as "all my notes", "all todos", kinds, completion state, or due dates, call `list_objects` with structured filters. If `next_cursor` is not null, copy its exact value into the next call's `cursor`. Never repeat the same call without a cursor because that repeats page one. Continue until `next_cursor` is null, then summarize or present every returned item.
- For topics, people, projects, contacts, or remembered wording, call `search_objects`, inspect the lightweight candidates, then call `get_object` for the selected keys.
- When the user names an entity plus a field shape, include both in the query. Prefer `Mike phone` over only `phone`.
- If a topical search is empty or clearly thin, retry with a shorter entity/category query or close synonyms inferred from the user's language. Remove overly restrictive filters one at a time. Do not invent matches or move interpretation into the store.
- Do not present search snippets as the complete saved value; retrieve the object first.

## Delete

Resolve an ambiguous description with `search_objects`, identify the exact key, and call `delete_object` only when deletion is the user's intent. Report the tool's actual result.

If SimpleAgentStore tools are unavailable, say that the SimpleAgentStore MCP connection must be enabled. Do not claim persistence through workspace memory or another storage system.
