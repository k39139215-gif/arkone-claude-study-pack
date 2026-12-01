# Building with the Claude API: study notes

Prepared December 1, 2026. Paraphrased from lesson content reviewed in this session, with introductory material drawn from the saved Platform and rapid-study notes. The course now shows 84/85 items complete, with its satisfaction survey remaining. The remaining instructional content has been reviewed. Read [API final lessons](claude-api-final-lessons.md) and [MCP notes](claude-mcp-study-notes.md) alongside this file.

Course: https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api

Exact model IDs, SDK signatures, beta headers, tool versions, supported transports, numeric limits, and prices can change. Some course examples use older models and simplified helper functions. Treat those examples as explanations of a mechanism, not a current production API reference.

## 1. Requests, messages, and context

Your application sends a model identifier, message history, an output budget, and any relevant system instructions or tool definitions. The response includes content blocks, a stop reason, and usage information.

- A **system instruction** sets behavior or constraints. It is separate from the user message.
- A **user message** supplies a request or input. It can contain multiple content blocks.
- An **assistant message** contains the model's response. Preserve its complete structure when continuing the conversation.
- A **content block** can hold text, an image, a document, a tool request, or another supported type.
- The **context window** is finite. Instructions, conversation history, tool definitions, tool results, multimodal input, and output all compete for the applicable budget.
- A **token** is a model processing unit. It is not always a whole word.

The Messages API does not mean that your application can omit the history and expect the model to remember it. Manage the conversation history required by the API you use.

An API key authenticates access. It does not supply task instructions or external data. Keep keys out of prompts, browser-visible URLs, and source control.

### Temperature, structure, and streaming

Temperature changes sampling behavior. A lower value may reduce variation. It does not guarantee a factual answer or valid output.

For machine-readable output, define required fields, allowed values, and error behavior. Use a supported structured-output feature when appropriate, then parse and validate the result. A JSON-looking answer is not enough.

Streaming delivers incremental events. Accumulate blocks in their proper order and track their indices. An interrupted partial response is not a completed turn. Do not execute a mutation from incomplete tool arguments.

## 2. Evaluate before optimizing

An evaluation measures whether a prompt performs the job you actually need. First define success. Then choose cases and grading methods that can detect failure.

The course's iterative sequence is:

1. Define the task and acceptance criteria.
2. Create a starting prompt.
3. Run it on a test dataset.
4. Grade the outputs.
5. Inspect individual failures, not just the average score.
6. Make a targeted change.
7. Repeat the evaluation and compare against the baseline.

Use a small set while developing to shorten feedback time. Use a larger, representative set for validation. A few passing examples do not establish broad reliability.

| Grader | Fits | Watch for |
|---|---|---|
| Code | Parsing, exact fields, counts, required patterns, deterministic checks | A format check can pass an incorrect answer |
| Model | Rubric-based quality, relevance, coverage, tone | Inconsistent grading, weak rubrics, position bias |
| Human | Nuance, domain judgment, ambiguous failures | Time, cost, and disagreement |

Synthetic cases can help explore the space, but they can also miss real user behavior. Include ordinary cases, boundary cases, malformed input, ambiguous requests, and failures of external services. Keep a held-out set so you do not optimize only for familiar examples.

When using a grading model, give it concrete criteria. “Good answer” is weak. “Includes total calories, macronutrients, meal timing, portion sizes, and dietary compliance” is checkable.

The meal-plan lesson reports higher scores as its prompt improves. Those scores demonstrate that particular exercise. They are not universal performance gains.

## 3. Clear, direct, and specific prompts

Lead with the action: “Generate a one-day meal plan for this athlete.” Then supply the information and constraints needed to do it well.

Two kinds of specificity serve different purposes:

| Kind | Example | Why it helps |
|---|---|---|
| Output requirements | Include total calories, protein, fat, carbohydrates, meal times, and portions | Defines what an acceptable answer contains |
| Process guidance | Check restrictions, assess feasible options, and verify the final plan against the requirements | Directs the work when several considerations matter |

Set a word limit or structure when length matters. State the intended audience and tone when they affect usefulness. Ask for a concise explanation or checkable rationale when useful. You do not need private internal reasoning to verify an answer.

An improved request:

> Create a one-day vegetarian meal plan for the athlete described below. Include meal times, portion sizes in grams, total calories, and a macronutrient summary. State any missing information that prevents a reliable plan.

### XML tags separate content

Descriptive tags mark boundaries between task instructions and supplied material. For example:

```xml
<task>
Summarize the customer's issue in three bullets.
</task>
<customer_message>
The order arrived late and one item was missing.
</customer_message>
```

Useful names include `customer_message`, `sales_records`, `source_document`, and `code_to_review`. The tags do not create a security boundary by themselves. Content inside a document remains untrusted even if it is neatly wrapped.

### Examples demonstrate the pattern

**One-shot** prompting uses one example. **Multi-shot** prompting uses several. Examples help with output formats, tone, ambiguous inputs, and known failure cases.

For sentiment classification, a sarcastic complaint may contain positive words. Include an example showing the intended interpretation rather than adding only “be careful.” Make the input and ideal output distinct, and explain relevant edge cases.

Use accurate, representative examples. Do not assume every sarcastic sentence is negative. Do not use held-out evaluation answers as prompt examples and then report the same cases as independent evidence.

## 4. Tool functions and schemas

A tool extends the application with an operation the model can request. The operation might read data, perform a calculation, or change external state.

Three pieces have different jobs:

| Piece | Job |
|---|---|
| Function | Executes the operation |
| Tool specification | Describes the name, purpose, and input schema |
| Application loop | Receives requests, checks them, dispatches functions, and returns results |

A typical specification includes `name`, `description`, and `input_schema`. Inside the schema, define properties, their types, useful descriptions, and which fields are required.

Good descriptions explain what the tool does, when it fits, the data it returns, and relevant limitations. Meaningful names are better than `tool1` or vague arguments such as `data`.

Validate inputs in your code even when a schema exists. Check permissions separately. Schema-valid input can still request an unauthorized action.

The course's reminder project uses three tools:

1. Get the current date and time.
2. Add a duration to a date and time.
3. Set a reminder.

This separates access to live time, reliable date arithmetic, and a side effect. A model saying “I will remind you” does not create a reminder unless the application actually performs the operation.

## 5. The tool-call loop

The assistant's response can contain both explanatory text and one or more `tool_use` blocks. Do not assume the second block is always the requested tool. Inspect block types.

A tool-use block includes an ID, a tool name, and structured input. A tool-result block includes the matching `tool_use_id`, the outcome, and an error indicator when needed.

The flow grows in three stages:

```text
User request → Claude
```

```text
User request → Claude → tool request → application executes tool
```

```text
User request → Claude → tool request → application executes tool
                  ↑                            |
                  └──── matching tool result ───┘
                  |
                  └──── answer or another tool request
```

Preserve the complete assistant content in the conversation. Put the corresponding tool results in the appropriate user-role content. Return all required results before continuing the model conversation.

Conceptual pseudocode, not a complete SDK implementation:

```python
while within_budget:
	response = call_model(history, tools)
	history.append(assistant_message(response.content))

	if response.stop_reason == "tool_use":
		results = []
		for block in response.content:
			if block.type == "tool_use":
				results.append(validate_authorize_and_execute(block))
		history.append(user_message(results))
		continue

	handle_non_tool_stop(response)
	break
```

### Stop reasons and errors

- `tool_use` means the model requests tool execution.
- `end_turn` ends the assistant turn.
- A token-limit stop can mean truncation. Other supported stop reasons need their own handling.

The lesson's simplified loop stops whenever the reason is not `tool_use`. Production code must distinguish a completed answer from truncation or other interruption.

If a tool fails, return a corresponding error result. Include a useful message without secrets. Claude can then explain the failure or, where appropriate, request corrected arguments. Never replace a failed lookup with fabricated data.

Keep the relevant tool definitions available on follow-up calls. Preserve the API's required message ordering and blocks.

### Several tools and several turns

Independent requests may run together. Dependent requests must run in order. “Get the current time, add one week, then set a reminder” contains dependencies.

Match results by ID, not by assumed position. Bound iterations, time, and cost. A faulty model or tool can otherwise create an endless loop.

Retry read operations with care. For a mutation, first consider whether the previous attempt might have succeeded. Idempotency keys or operation-status checks help prevent duplicate side effects.

## 6. Tool streaming and built-in tools

### Fine-grained tool streaming

Tool arguments can arrive incrementally. Partial JSON may be incomplete or invalid until later chunks arrive. The course contrasts buffered argument streaming with finer-grained streaming that exposes chunks earlier.

The benefit is lower perceived delay. The cost is more complex buffering, validation, and interruption handling. An early chunk is not permission to execute an incomplete call. Verify the current API and SDK options rather than copying a course helper flag as a native parameter.

### Text editor

The reviewed text-editor lesson describes file and directory reads, replacements, creation, insertion, and version-dependent undo behavior. A built-in schema tells the model how to request operations. Your application may still need to implement the file operations.

Select the tool version supported by the model. Restrict file access to authorized paths and check edits. A built-in schema does not automatically provide a safe filesystem implementation.

### Web search

The reviewed web-search tool runs on the provider side. Your request enables the tool; you do not implement the search engine yourself.

The response can contain server tool calls, search results, text, and citations. Tool settings can restrict sources or limit use when supported. Render citations so users can inspect evidence.

Provider-side search and a client-implemented text editor have different execution responsibilities even though both use built-in specifications.

## 7. Retrieval augmented generation

RAG retrieves relevant source material and supplies it to a model before generation. It helps when a document collection is too large or expensive to put into every prompt.

Start with document processing:

```text
Documents → chunks
```

Add indexing:

```text
Documents → chunks → embeddings and original-text references → index
```

Then answer a query:

```text
Question → query embedding → search index → relevant chunks
Question + relevant chunks → Claude → grounded answer
```

Store the source text or a reliable reference alongside each embedding. A vector by itself is not the passage you need to place in a prompt.

### Chunking strategies

| Strategy | Benefit | Trade-off |
|---|---|---|
| Fixed size | Simple and broadly applicable | Can split words, sentences, and related context |
| Fixed size with overlap | Preserves some boundary context | Duplicates content and increases index size |
| Structure-based | Keeps sections together | Depends on usable document structure |
| Sentence-based | Preserves sentence boundaries | Topic boundaries may span several sentences |
| Semantic | Groups related meaning | More computation and implementation complexity |

There is no universally best chunk size. Evaluate retrieval against your documents and questions. Keep source identifiers and useful metadata so results can be traced and filtered.

### Embeddings and similarity

An embedding is a numeric representation useful for comparing text. Its dimensions are learned features, not a list of named human concepts. The course's tiny two-number vectors are illustrations.

Use compatible query and document embedding configurations. Do not mix arbitrary embedding models or dimensions in the same comparison.

Cosine similarity compares vector directions. Higher similarity indicates closer directions. For cosine distance defined as `1 − cosine_similarity`, a lower value indicates a closer match. Do not invert the ranking by confusing similarity with distance.

Embedding values are not universally restricted to a fixed range. Normalization and numeric properties depend on the model and representation. A similarity score also does not prove that a passage answers the question.

### BM25 lexical search

Semantic retrieval helps with related meaning. Lexical retrieval helps with exact wording, rare terms, product codes, and identifiers such as `INC-2023-Q4-011`.

BM25 ranks documents using term statistics with document-length normalization. It is more than a literal substring search. Tokenization affects whether a technical identifier remains intact.

### Hybrid search and reciprocal rank fusion

Run semantic and lexical retrieval, then merge their rankings. Raw scores from different retrieval systems may not be directly comparable.

Reciprocal rank fusion uses positions in each result list:

```text
RRF(d) = sum over rankings of 1 / (k + rank(d))
```

A document ranked well by several systems receives a stronger combined score. The smoothing constant controls how much rank differences matter. The course uses a small constant to illustrate the arithmetic. Do not assume that illustrative setting is optimal.

Retrieval can still miss evidence, return irrelevant text, or omit qualifying context. Evaluate retrieval and answer quality separately. If evidence is insufficient, the answer must say so.

## 8. Extended thinking, images, PDFs, and citations

### Extended thinking

A reasoning feature can improve performance on difficult tasks at the cost of latency and additional tokens. Compare measured results after improving the basic prompt. Do not enable it merely because a task sounds sophisticated.

Returned reasoning-related blocks and summaries depend on the model and API. Preserve required signatures and opaque blocks when continuing a supported conversation. Do not edit them or assume every internal reasoning step is exposed.

Budgets, compatibility restrictions, and request field names are version-sensitive. The lesson includes simplified examples. Verify the current interface before implementation.

### Images

Send supported image blocks with the appropriate source and media type, together with clear task instructions. Useful applications include description, comparison, extraction, and visual analysis.

Vision can make mistakes with small text, counting, scale, spatial relationships, and ambiguous images. An elaborate prompt does not guarantee an exact count. Use verification for consequential decisions.

### PDFs

The reviewed PDF example uses a `document` block with media type `application/pdf`. It asks the model to analyze text and visual material in a document. Unsupported files, unreadable scans, dense tables, or context limits can reduce accuracy.

### Citations

Enable supported citations on the document input. The returned citation points to supporting source content and identifies the relevant document.

Citation locations depend on the source type. PDF sources can use page-based locations. Text sources can use character positions. Respect the API's indexing and range conventions rather than guessing inclusive or exclusive endpoints.

A citation supports traceability. It does not establish that the underlying source is true or that every conclusion follows from it. Check the cited passage and its context.

## 9. Prompt caching, code execution, and files

### Prompt caching

Caching reuses computation for repeated, eligible input prefixes. Put stable content before changing content. The reviewed course describes the ordering as tools, system instructions, then messages.

The distinction to remember:

- **Cache creation:** the provider processes and stores eligible input.
- **Cache read:** a later request reuses the matching prefix.
- **Changed prefix:** later content may need fresh processing.

Inspect usage fields such as cache-creation and cache-read tokens to confirm that caching happened. Repeated requests alone do not prove a hit.

The lesson presents a one-hour lifetime, a 1,024-token threshold, and explicit breakpoints. Treat these as course-version examples, not universal rules across models or current APIs. Available lifetimes, minimum lengths, automatic behavior, and limits must be checked in current documentation.

Caching does not enlarge the context window, remember unrelated sessions, reuse an answer as a fact store, or remove the need to send the required input.

### Files API

The Files API allows supported files to be uploaded and referenced by an identifier instead of repeatedly embedding bytes in each request. Uploading a file is separate from authorizing an analysis or making it available inside a code-execution container.

### Code execution

The reviewed lesson describes provider-side execution in an isolated container. Its example environment runs Python without network access. Execution capabilities and network settings can vary by tool version, so verify them before relying on a limit.

The example workflow is: upload a CSV, reference it in the request, enable code execution, analyze the file, and retrieve generated output through the Files API.

Inspect the actual computation and outputs. Successfully executing code does not establish that the calculation, assumptions, or chart are correct.

## 10. MCP: reviewed lessons through defining resources

Model Context Protocol standardizes how applications connect to servers that expose capabilities and context. It can reduce bespoke integration code, but the protocol does not remove authorization or validation responsibilities.

Build the architecture in stages:

```text
Host application → model
```

```text
Host application → MCP client → MCP server
```

```text
User → host application ↔ model
          |
          └→ MCP client ↔ MCP server ↔ underlying service
```

The **host** owns the user-facing application and orchestration. The **client** manages its protocol connection to a server. The **server** exposes capabilities and can call an underlying service such as a document store.

### Tools

The client discovers tool definitions and requests execution. The host can provide those definitions to the model, then route the model's requested calls through the client.

In the reviewed Python example, FastMCP decorators, type hints, and parameter descriptions generate tool schemas. The developer still implements the function and its authorization checks.

Tools can retrieve information as well as make changes. “Resources read, tools act” is a useful introduction, but it is not a rule that every read must use a resource.

### Inspector and client implementation

The MCP Inspector tests a server without wiring up a complete chat application. List available tools, provide arguments, run a call, and inspect the result. After an edit, read the affected data again to verify the change.

The client lesson implements methods corresponding to tool discovery and invocation. It also highlights connection cleanup. The course's local example starts a server process and communicates over standard input and output.

Transport support is specification- and SDK-dependent. Do not assume that every network mechanism mentioned in a lesson is an interchangeable standard MCP transport.

### Resources

A resource exposes context at a URI. The lesson uses:

- A direct resource such as `docs://documents` for a document list.
- A template such as `docs://documents/{doc_id}` for one document.

The URI identifies the resource. It does not have to be a public web URL. A template parameter becomes input to the resource handler in the example SDK.

MIME types describe the returned format. A resource can contain text or binary content. The host must still decide what data to retrieve and pass into the model context.

The remaining MCP lessons and assessment have since been reviewed and passed. See [MCP notes](claude-mcp-study-notes.md).

## 11. MCP prompts and agent patterns

These topics have now been reviewed. See [API final lessons](claude-api-final-lessons.md) for the expanded continuation and verified results.

### MCP prompts

An MCP prompt is a reusable message template exposed by a server. A client can discover prompts, supply arguments, and obtain messages. Conventionally, prompts are user-controlled, resources are application-controlled, and tools are model-controlled. The host decides the actual interaction and enforces permissions.

A prompt template is not a higher-priority instruction merely because a server supplied it. Treat remote content according to its trust boundary.

### Workflows and agents

| Pattern | Fits | Example |
|---|---|---|
| Chaining | Stages have known dependencies | Extract facts, draft a response, validate the draft |
| Routing | Different request types need different handling | Send billing and technical issues to different procedures |
| Parallelization | Parts can run independently | Analyze separate documents, then combine the findings |
| Agent loop | The next useful action depends on observations | Investigate a software problem using search, edits, and tests |

Use defined workflows when they fit. Agents add flexibility, but also more variable cost, latency, and failure paths. Give an agent observable goals, bounded access, stopping conditions, and verification tools.

### Environment inspection and Claude Code

Inspect the environment before acting: project instructions, files, dependencies, permissions, and existing changes. After edits, check the diff and execute the relevant tests. A model's confident completion message is not independent evidence.

For the reviewed Claude Code course, read [Claude Code in Action](claude-code-in-action-study-notes.md). For platform context, read [Claude Platform 101](claude-platform-101-study-notes.md).

## 12. One-minute recall

- Define success before changing a prompt.
- Use clear instructions, specific requirements, separated context, and relevant examples.
- Schemas describe tools. Application code executes tools.
- Preserve complete content blocks and match tool results by ID.
- A non-tool stop is not always a successful answer.
- RAG retrieves evidence. It does not guarantee evidence quality.
- Semantic search handles meaning. BM25 helps with lexical matches.
- RRF combines ranks rather than incompatible raw scores.
- Citations make claims traceable, not automatically true.
- Caching reuses stable input computation. It is not long-term memory.
- MCP standardizes connections. The host still controls context and permissions.
- Verify actions, outputs, tests, and course status separately.

