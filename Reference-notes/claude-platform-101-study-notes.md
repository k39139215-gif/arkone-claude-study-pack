# Claude Platform 101 — revision notes

Source: https://anthropic-partners.skilljar.com/claude-platform-101


These are paraphrased study notes from the course pages, not a substitute for practicing. Model names, feature availability, beta headers, and SDK (a package of ready-made programming helpers for working with a service) details are version-sensitive; use the course's current documentation for implementation.

## 1. What the platform provides

The platform connects application code to Claude through structured requests and responses. Its parts include a REST (an approach to web APIs that commonly uses HTTP to access or change resources) API (an interface that lets one program request work or data from another), language SDKs (a package of ready-made programming helpers for working with a service), CLIs, and a Console for API keys (secret values an application presents to access a service), usage, prompt testing, and agents (an AI system that chooses actions and checks their results toward a goal).

Remember three layers:

| Layer | Purpose | Examples |
|---|---|---|
| Primitives (one of a protocol's basic building blocks) | Build features | Messages API, tools, files, search, skills, MCP (Model Context Protocol, a shared way for applications to connect to tools and data) |
| Infrastructure (the computing, storage, networking and identity services needed to run the application) | Run and scale agents | Queues, retries (further attempts after failures that may be recoverable), observability (being able to inspect behavior through useful logs, measurements and traces), managed execution (an execution environment operated by a service provider) |
| Controls | Operate the system | Evaluations (planned tests of whether a system meets its requirements), dashboards, spend controls, workspaces |

A drafting button in an existing app can call the API; an AI feature does not have to be a chatbot.

## 2. Anatomy of a request and response

The basic `messages.create` call requires a model, `max_tokens`, and `messages`. The API key (a secret value an application presents to access a service) authenticates the client; it is not one of those three request-body fields. `system` is a separate optional field for application instructions.

`messages` contains user and assistant turns. Response `content` is an array of typed blocks, not necessarily a plain string. Iterate through it and handle text, tool calls, thinking summaries, and other supported block types appropriately.

Store credentials (keys or other proofs used to establish identity or access) in environment variables or ignored environment files. An environment filename alone does not prevent a leak: ensure it is excluded from version control (a system that records file changes and their history), and keep secret (a private access value such as a password, API key or access token) API keys on the server.

`max_tokens` caps output length. `response.usage` reports token (a small piece of text or other input processed by a model) usage. A response stopped by an output limit is different from a completed assistant turn.

## 3. Choosing models

Choose using a representative evaluation (planned tests of whether a system meets its requirements), not prestige. Start with approximately 20–30 examples of the real workload (the kinds and amount of tasks the system handles) and a definition of acceptable output. Compare quality, cost, and latency (the time you wait for a response) under equivalent conditions. Move upward in capability (an operation or kind of interaction a system supports) only when the lower-cost option fails your quality bar.

The course contrasts Haiku for simple high-volume tasks, Sonnet for balanced work, and Opus for demanding reasoning (the model working through a task before giving its answer). It also mentions additional tiers in its current material; exact lineup and IDs are date-sensitive. Learn the selection principle rather than memorizing a potentially outdated model ID.

Different tasks in one application can use different models: cheap classification (putting inputs into categories) first, stronger drafting next, demanding analysis only when needed.

## 4. The agent loop

An agent (an AI system that chooses actions and checks their results toward a goal) combines model reasoning (the model working through a task before giving its answer) with tools in a repeated loop:

1. Send the current messages and available tools.
2. Inspect the response and its stop reason (the response field explaining why generation paused or ended).
3. If Claude requests tools, execute the permitted calls in your application.
4. Preserve the assistant response in history.
5. Send the matching tool results back in a user message.
6. Repeat; `end_turn` indicates Claude completed its turn.

A `tool_result` uses `tool_use_id` to identify the request it answers. Preserve the full assistant response and correct call/result pairing. Handle errors, limits, and other stop reasons explicitly in real applications; a two-case demonstration is not a complete production (the live environment used for real work or real users) loop.

Core distinction: Claude chooses a custom tool; your application executes it. The model itself does not run your database function.

## 5. Tool definitions and runners

A custom tool has a name, a specific description, and an input JSON (a common text format for data made of named fields, lists and values) schema (rules describing data fields, types and required values). Describe when it should be used, when it should not be used, and what the parameters mean. Overlapping or vague descriptions lead to selection errors.

For multiple tools, dispatch by tool name. Validate inputs and enforce authorization (checking whether a caller may perform a particular action) in application code. Schemas improve structure; they do not grant permission (rules controlling which actions or data can be accessed) or guarantee sensible arguments.

SDK (a package of ready-made programming helpers for working with a service) tool runners automate the request → tool execution → result → next request loop. In the TypeScript course examples, a Zod helper defines and validates tool inputs. A runner reduces boilerplate; it does not remove the need for access controls or error handling.

## 6. Thinking

Additional reasoning (the model working through a task before giving its answer) can help multi-step logic, debugging, trade-offs, and cross-document analysis. It often adds cost and latency (the time you wait for a response) without benefit for simple extraction, routing (choosing which model, tool or process should handle a request), or boilerplate.

Thinking controls depend on the model and API (an interface that lets one program request work or data from another) version. In this course's adaptive-thinking example, effort is configured inside `output_config`, and an optional summarized display returns a reasoning summary. Do not confuse a summary with access to the model's complete internal reasoning.

## 7. Server tools versus client tools

| Category | Who executes? | Examples in course |
|---|---|---|
| Custom/client tools | Your application or environment | Internal lookup, shell, memory storage |
| Server tools | Anthropic infrastructure (the computing, storage, networking and identity services needed to run the application) | Web search, web fetch, sandboxed code execution |

Server tools can perform their work within the API (an interface that lets one program request work or data from another) request, so the simple examples need no application-managed loop for those server calls. Parse (read the parts of a data format in code) the server tool and result blocks as well as text. Built-in does not always mean server-hosted: some built-in tools (a tool provided as part of the supported service or product) still need client-side execution.

Search retrieves evidence; it does not make every retrieved (finding and fetching relevant information) claim true. Inspect sources.

## 8. Skills

A skill packages a procedure in a folder with `SKILL.md`, optional scripts, and reference resources. Tools supply capabilities (operations or kinds of interaction a system supports); skills explain how to perform a task using those capabilities.

Skills (a reusable set of task instructions and supporting files) use progressive loading: metadata (information describing content, such as its source, page or file type) first, detailed instructions when relevant, supporting resources when needed. This avoids loading every procedure in full at startup.

The API (an interface that lets one program request work or data from another) lesson uploads a skill once, references its ID/version through `container.skills`, and enables code execution for the skill container. Consult the current API docs for exact endpoint (the service address to which a program sends a request) and feature headers. A list permits more than one skill per request.

## 9. MCP

Model Context Protocol (Model Context Protocol, a shared way for applications to connect to tools and data) standardizes connections between AI applications and capabilities (operations or kinds of interaction a system supports) exposed by servers. It can reduce the need to build a separate integration for every client/service pair. A provider-maintained server can shift integration maintenance to that provider.

The course's shorthand is tools for internal systems, skills for procedures, and MCP for third-party integrations. This is a teaching shortcut: MCP can expose your own internal tools too, and servers (software that offers operations or information to connected clients) can be maintained by vendors or third parties.

In the API (an interface that lets one program request work or data from another) connector (an integration that gives an application supported access to another service) example, `mcp_servers` declares a server and an `mcp_toolset` configures tool access. Prefer deny-by-default with explicitly enabled tools for a restricted workflow (an organized sequence of steps for doing a task). Discovery (asking a connected server what capabilities it offers) does not imply authorization (checking whether a caller may perform a particular action).

## 10. Context management

Context (the instructions and information available to the model for its current response) is what the model receives: system instructions (an application-supplied instruction about the model's behavior or rules), conversation history, tool definitions/results, attached material, and relevant thinking content. It is finite and affects cost.

| Pattern | What it solves | How |
|---|---|---|
| Just-in-time retrieval (finding and fetching relevant information) | Irrelevant bulk | Fetch the specific information needed now |
| Compaction (replacing a long conversation with a shorter summary to free working space) | Growing history | Summarize older turns while retaining critical facts |
| Prompt caching (reusing processing work for an eligible unchanged beginning of the input) | Repeated input cost/latency | Reuse stable request prefixes (the beginning of a sequence, such as the first part of a model request) |
| Memory | Cross-session continuity | Persist selected facts in storage outside the live context |

Caching does not enlarge the context window (the maximum working information the model can handle in one request). Compaction may lose detail. Persistent memory is not automatically all loaded into the next request. These patterns complement one another.

## 11. Managed agents

Managed execution (an execution environment operated by a service provider) delegates the agent loop (the repeated process of choosing an action, running it and inspecting the result) and runtime (the environment or software that runs the code and tools) to infrastructure (the computing, storage, networking and identity services needed to run the application) operated by Anthropic. It suits long-running work, sandboxed file operations, background tasks, and jobs that need durable session state. A short one-call feature may not need it.

Four primitives:

1. Agent: reusable definition of model, instructions, and capabilities (operations or kinds of interaction a system supports).
2. Environment: runtime and network configuration (settings controlling how a system runs).
3. Session: one unit of work using an agent in an environment.
4. Events: messages, tool requests, results, and state changes.

The course flow is create agent → create environment → create session → open event stream (delivering output in pieces as it becomes available) → send kickoff → consume events. Open the stream before kickoff to avoid missing live events. On reconnect, reconcile (check actual saved results before deciding how to recover or repeat an operation) persisted history with live events and deduplicate (remove repeated copies of the same item).

`agent.message` contains output, `agent.tool_use` reports selected tools, and `session.status_idle` means waiting. Idle alone is not proof that the task succeeded: inspect the stop reason (the response field explaining why generation paused or ended) and outcomes; it may require external action.

Use least-privilege networking and tools. Rubrics (a clear set of rules for assigning a quality score) and independent graders (code, models or people that score outputs) make success criteria explicit; permissions (rules controlling which actions or data can be accessed) and approval policies control consequential actions.

## 12. Building integrations with Claude Code

Name the file, implementation pattern, and expected end state in your request. The API (an interface that lets one program request work or data from another) lesson uses a stubbed file, a tool definition, and an SDK (a package of ready-made programming helpers for working with a service) runner, then executes the script and checks the output. The built-in API skill is invoked with `/claude-api` in the course version.

Review the diff (the exact lines or content added, removed or changed) and observed execution result. Generated code still needs verification.

## Rapid recall

- Request essentials: model + max tokens (small pieces of text or other input processed by a model) + messages.
- Response: typed content blocks (one typed part of a message, such as text, an image or a tool request), not just a string.
- Custom tool execution: your code.
- `tool_use`: act and return paired results; `end_turn`: assistant turn ends.
- Model selection: cheapest option that passes representative evaluation (planned tests of whether a system meets its requirements).
- Tools = capabilities (operations or kinds of interaction a system supports); skills = procedures; MCP (Model Context Protocol, a shared way for applications to connect to tools and data) = standardized connection.
- Caching (reusing processing work for an eligible unchanged beginning of the input) ≠ compaction (replacing a long conversation with a shorter summary to free working space) ≠ retrieval (finding and fetching relevant information) ≠ persistent memory.
- Agent (an AI system that chooses actions and checks their results toward a goal) definition is reusable; session is one run; environment is where it runs.
- Open stream (delivering output in pieces as it becomes available) before kickoff; idle can require action.

## Self-test

1. Why is an API key (a secret value an application presents to access a service) not a replacement for `messages`? It authenticates the client, while messages are task input.
2. What connects a tool result to its request? The matching tool-use ID (the label used to match a tool request to its result).
3. Does caching (reusing processing work for an eligible unchanged beginning of the input) create a larger window? No; it reuses stable input.
4. Is a skill an external integration? Not necessarily; it is a procedure package.
5. Does idle guarantee a completed job? No; inspect stop reason (the response field explaining why generation paused or ended) and evidence.
