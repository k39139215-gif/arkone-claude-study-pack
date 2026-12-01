# Claude Platform 101 — revision notes

Source: https://anthropic-partners.skilljar.com/claude-platform-101


These are paraphrased study notes from the course pages, not a substitute for practicing. Model names, feature availability, beta headers, and SDK details are version-sensitive; use the course's current documentation for implementation.

## 1. What the platform provides

The platform connects application code to Claude through structured requests and responses. Its parts include a REST API, language SDKs, CLIs, and a Console for API keys, usage, prompt testing, and agents.

Remember three layers:

| Layer | Purpose | Examples |
|---|---|---|
| Primitives | Build features | Messages API, tools, files, search, skills, MCP |
| Infrastructure | Run and scale agents | Queues, retries, observability, managed execution |
| Controls | Operate the system | Evaluations, dashboards, spend controls, workspaces |

A drafting button in an existing app can call the API; an AI feature does not have to be a chatbot.

## 2. Anatomy of a request and response

The basic `messages.create` call requires a model, `max_tokens`, and `messages`. The API key authenticates the client; it is not one of those three request-body fields. `system` is a separate optional field for application instructions.

`messages` contains user and assistant turns. Response `content` is an array of typed blocks, not necessarily a plain string. Iterate through it and handle text, tool calls, thinking summaries, and other supported block types appropriately.

Store credentials in environment variables or ignored environment files. An environment filename alone does not prevent a leak: ensure it is excluded from version control, and keep secret API keys on the server.

`max_tokens` caps output length. `response.usage` reports token usage. A response stopped by an output limit is different from a completed assistant turn.

## 3. Choosing models

Choose using a representative evaluation, not prestige. Start with approximately 20–30 examples of the real workload and a definition of acceptable output. Compare quality, cost, and latency under equivalent conditions. Move upward in capability only when the lower-cost option fails your quality bar.

The course contrasts Haiku for simple high-volume tasks, Sonnet for balanced work, and Opus for demanding reasoning. It also mentions additional tiers in its current material; exact lineup and IDs are date-sensitive. Learn the selection principle rather than memorizing a potentially outdated model ID.

Different tasks in one application can use different models: cheap classification first, stronger drafting next, demanding analysis only when needed.

## 4. The agent loop

An agent combines model reasoning with tools in a repeated loop:

1. Send the current messages and available tools.
2. Inspect the response and its stop reason.
3. If Claude requests tools, execute the permitted calls in your application.
4. Preserve the assistant response in history.
5. Send the matching tool results back in a user message.
6. Repeat; `end_turn` indicates Claude completed its turn.

A `tool_result` uses `tool_use_id` to identify the request it answers. Preserve the full assistant response and correct call/result pairing. Handle errors, limits, and other stop reasons explicitly in real applications; a two-case demonstration is not a complete production loop.

Core distinction: Claude chooses a custom tool; your application executes it. The model itself does not run your database function.

## 5. Tool definitions and runners

A custom tool has a name, a specific description, and an input JSON schema. Describe when it should be used, when it should not be used, and what the parameters mean. Overlapping or vague descriptions lead to selection errors.

For multiple tools, dispatch by tool name. Validate inputs and enforce authorization in application code. Schemas improve structure; they do not grant permission or guarantee sensible arguments.

SDK tool runners automate the request → tool execution → result → next request loop. In the TypeScript course examples, a Zod helper defines and validates tool inputs. A runner reduces boilerplate; it does not remove the need for access controls or error handling.

## 6. Thinking

Additional reasoning can help multi-step logic, debugging, trade-offs, and cross-document analysis. It often adds cost and latency without benefit for simple extraction, routing, or boilerplate.

Thinking controls depend on the model and API version. In this course's adaptive-thinking example, effort is configured inside `output_config`, and an optional summarized display returns a reasoning summary. Do not confuse a summary with access to the model's complete internal reasoning.

## 7. Server tools versus client tools

| Category | Who executes? | Examples in course |
|---|---|---|
| Custom/client tools | Your application or environment | Internal lookup, shell, memory storage |
| Server tools | Anthropic infrastructure | Web search, web fetch, sandboxed code execution |

Server tools can perform their work within the API request, so the simple examples need no application-managed loop for those server calls. Parse the server tool and result blocks as well as text. Built-in does not always mean server-hosted: some built-in tools still need client-side execution.

Search retrieves evidence; it does not make every retrieved claim true. Inspect sources.

## 8. Skills

A skill packages a procedure in a folder with `SKILL.md`, optional scripts, and reference resources. Tools supply capabilities; skills explain how to perform a task using those capabilities.

Skills use progressive loading: metadata first, detailed instructions when relevant, supporting resources when needed. This avoids loading every procedure in full at startup.

The API lesson uploads a skill once, references its ID/version through `container.skills`, and enables code execution for the skill container. Consult the current API docs for exact endpoint and feature headers. A list permits more than one skill per request.

## 9. MCP

Model Context Protocol standardizes connections between AI applications and capabilities exposed by servers. It can reduce the need to build a separate integration for every client/service pair. A provider-maintained server can shift integration maintenance to that provider.

The course's shorthand is tools for internal systems, skills for procedures, and MCP for third-party integrations. This is a teaching shortcut: MCP can expose your own internal tools too, and servers can be maintained by vendors or third parties.

In the API connector example, `mcp_servers` declares a server and an `mcp_toolset` configures tool access. Prefer deny-by-default with explicitly enabled tools for a restricted workflow. Discovery does not imply authorization.

## 10. Context management

Context is what the model receives: system instructions, conversation history, tool definitions/results, attached material, and relevant thinking content. It is finite and affects cost.

| Pattern | What it solves | How |
|---|---|---|
| Just-in-time retrieval | Irrelevant bulk | Fetch the specific information needed now |
| Compaction | Growing history | Summarize older turns while retaining critical facts |
| Prompt caching | Repeated input cost/latency | Reuse stable request prefixes |
| Memory | Cross-session continuity | Persist selected facts in storage outside the live context |

Caching does not enlarge the context window. Compaction may lose detail. Persistent memory is not automatically all loaded into the next request. These patterns complement one another.

## 11. Managed agents

Managed execution delegates the agent loop and runtime to infrastructure operated by Anthropic. It suits long-running work, sandboxed file operations, background tasks, and jobs that need durable session state. A short one-call feature may not need it.

Four primitives:

1. Agent: reusable definition of model, instructions, and capabilities.
2. Environment: runtime and network configuration.
3. Session: one unit of work using an agent in an environment.
4. Events: messages, tool requests, results, and state changes.

The course flow is create agent → create environment → create session → open event stream → send kickoff → consume events. Open the stream before kickoff to avoid missing live events. On reconnect, reconcile persisted history with live events and deduplicate.

`agent.message` contains output, `agent.tool_use` reports selected tools, and `session.status_idle` means waiting. Idle alone is not proof that the task succeeded: inspect the stop reason and outcomes; it may require external action.

Use least-privilege networking and tools. Rubrics and independent graders make success criteria explicit; permissions and approval policies control consequential actions.

## 12. Building integrations with Claude Code

Name the file, implementation pattern, and expected end state in your request. The API lesson uses a stubbed file, a tool definition, and an SDK runner, then executes the script and checks the output. The built-in API skill is invoked with `/claude-api` in the course version.

Review the diff and observed execution result. Generated code still needs verification.

## Rapid recall

- Request essentials: model + max tokens + messages.
- Response: typed content blocks, not just a string.
- Custom tool execution: your code.
- `tool_use`: act and return paired results; `end_turn`: assistant turn ends.
- Model selection: cheapest option that passes representative evaluation.
- Tools = capabilities; skills = procedures; MCP = standardized connection.
- Caching ≠ compaction ≠ retrieval ≠ persistent memory.
- Agent definition is reusable; session is one run; environment is where it runs.
- Open stream before kickoff; idle can require action.

## Self-test

1. Why is an API key not a replacement for `messages`? It authenticates the client, while messages are task input.
2. What connects a tool result to its request? The matching tool-use ID.
3. Does caching create a larger window? No; it reuses stable input.
4. Is a skill an external integration? Not necessarily; it is a procedure package.
5. Does idle guarantee a completed job? No; inspect stop reason and evidence.
