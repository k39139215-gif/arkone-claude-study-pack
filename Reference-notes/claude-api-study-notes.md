# Building with the Claude API: study notes

Prepared December 1, 2026. Paraphrased from lesson content reviewed in this session, with introductory material drawn from the saved Platform and rapid-study notes. The course now shows 84/85 items complete, with its satisfaction survey remaining. The remaining instructional content has been reviewed. Read [API final lessons](claude-api-final-lessons.md) and [MCP notes](claude-mcp-study-notes.md) alongside this file.

Course: https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api

Exact model IDs, SDK (a package of ready-made programming helpers for working with a service) signatures, beta headers, tool versions, supported transports (the communication channel carrying protocol messages), numeric limits, and prices can change. Some course examples use older models and simplified helper functions. Treat those examples as explanations of a mechanism, not a current production (the live environment used for real work or real users) API (an interface that lets one program request work or data from another) reference.

## 1. Requests, messages, and context

Your application sends a model identifier, message history, an output budget (the limit on how much the model may generate for its response), and any relevant system instructions (an application-supplied instruction about the model's behavior or rules) or tool definitions. The response includes content blocks (one typed part of a message, such as text, an image or a tool request), a stop reason (the response field explaining why generation paused or ended), and usage information.

- A **system instruction** sets behavior or constraints. It is separate from the user message.
- A **user message** supplies a request or input. It can contain multiple content blocks.
- An **assistant message** contains the model's response. Preserve its complete structure when continuing the conversation.
- A **content block** can hold text, an image, a document, a tool request, or another supported type.
- The **context window (the maximum working information the model can handle in one request)** is finite. Instructions, conversation history, tool definitions, tool results, multimodal (using more than one kind of input, such as text, images and documents) input, and output all compete for the applicable budget.
- A **token (a small piece of text or other input processed by a model)** is a model processing unit. It is not always a whole word.

The Messages API (an interface that lets one program request work or data from another) does not mean that your application can omit the history and expect the model to remember it. Manage the conversation history required by the API you use.

An API key (a secret value an application presents to access a service) authenticates access. It does not supply task instructions or external data. Keep keys out of prompts, browser-visible URLs (the address used to locate a page or other reachable resource), and source control (a system that records file changes and their history).

### Temperature, structure, and streaming

Temperature (a setting that influences how varied the model's token choices are) changes sampling (choosing among possible next tokens, which can produce different wording) behavior. A lower value may reduce variation. It does not guarantee a factual answer or valid output.

For machine-readable output, define required fields, allowed values, and error behavior. Use a supported structured-output feature when appropriate, then parse (read the parts of a data format in code) and validate the result. A JSON (a common text format for data made of named fields, lists and values)-looking answer is not enough.

Streaming delivers incremental events. Accumulate blocks in their proper order and track their indices. An interrupted partial response is not a completed turn. Do not execute a mutation (an operation that changes saved data, files or another external state) from incomplete tool arguments (input values passed to a function, tool or message template).

## 2. Evaluate before optimizing

An evaluation measures whether a prompt performs the job you actually need. First define success. Then choose cases and grading methods that can detect failure.

The course's iterative sequence is:

1. Define the task and acceptance criteria.
2. Create a starting prompt.
3. Run it on a test dataset (a collection of examples used for training, testing or analysis).
4. Grade the outputs.
5. Inspect individual failures, not just the average score.
6. Make a targeted change.
7. Repeat the evaluation and compare against the baseline (the starting result used to judge whether a later change helped).

Use a small set while developing to shorten feedback time. Use a larger, representative set for validation. A few passing examples do not establish broad reliability.

| Grader (the code, model or person that scores an output) | Fits | Watch for |
|---|---|---|
| Code | Parsing (reading the parts of a data format in code), exact fields, counts, required patterns, deterministic (following a fixed rule rather than relying on a model's varying judgment) checks | A format check can pass an incorrect answer |
| Model | Rubric (a clear set of rules for assigning a quality score)-based quality, relevance, coverage, tone | Inconsistent grading, weak rubrics, position bias |
| Human | Nuance, domain judgment, ambiguous (information that can reasonably be understood in more than one way) failures | Time, cost, and disagreement |

Synthetic (created artificially rather than collected directly from real use) cases can help explore the space, but they can also miss real user behavior. Include ordinary cases, boundary cases (an unusual or boundary situation that ordinary examples may miss), malformed input, ambiguous requests, and failures of external services. Keep a held-out (kept separate from the examples used to develop or adjust the system) set so you do not optimize only for familiar examples.

When using a grading model, give it concrete criteria. “Good answer” is weak. “Includes total calories, macronutrients, meal timing, portion sizes, and dietary compliance (meeting applicable requirements, such as a contract, policy or regulation)” is checkable.

The meal-plan lesson reports higher scores as its prompt improves. Those scores demonstrate that particular exercise. They are not universal performance gains.

## 3. Clear, direct, and specific prompts

Lead with the action: “Generate a one-day meal plan for this athlete.” Then supply the information and constraints needed to do it well.

Two kinds of specificity serve different purposes:

| Kind | Example | Why it helps |
|---|---|---|
| Output requirements | Include total calories, protein, fat, carbohydrates, meal times, and portions | Defines what an acceptable answer contains |
| Process guidance | Check restrictions, assess feasible options, and verify the final plan against the requirements | Directs the work when several considerations matter |

Set a word limit or structure when length matters. State the intended audience and tone when they affect usefulness. Ask for a concise explanation or checkable rationale when useful. You do not need private internal reasoning (the model working through a task before giving its answer) to verify an answer.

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

**One-shot (giving one worked example along with the instructions)** prompting uses one example. **Multi-shot (giving several worked examples along with the instructions)** prompting uses several. Examples help with output formats, tone, ambiguous (information that can reasonably be understood in more than one way) inputs, and known failure cases.

For sentiment classification (putting inputs into categories), a sarcastic complaint may contain positive words. Include an example showing the intended interpretation rather than adding only “be careful.” Make the input and ideal output distinct, and explain relevant edge cases (an unusual or boundary situation that ordinary examples may miss).

Use accurate, representative examples. Do not assume every sarcastic sentence is negative. Do not use held-out (kept separate from the examples used to develop or adjust the system) evaluation (planned tests of whether a system meets its requirements) answers as prompt examples and then report the same cases as independent evidence.

## 4. Tool functions and schemas

A tool extends the application with an operation the model can request. The operation might read data, perform a calculation, or change external state.

Three pieces have different jobs:

| Piece | Job |
|---|---|
| Function | Executes the operation |
| Tool specification | Describes the name, purpose, and input schema (rules describing data fields, types and required values) |
| Application loop | Receives requests, checks them, dispatches functions, and returns results |

A typical specification includes `name`, `description`, and `input_schema`. Inside the schema, define properties, their types, useful descriptions, and which fields are required.

Good descriptions explain what the tool does, when it fits, the data it returns, and relevant limitations. Meaningful names are better than `tool1` or vague arguments (input values passed to a function, tool or message template) such as `data`.

Validate inputs in your code even when a schema exists. Check permissions (rules controlling which actions or data can be accessed) separately. Schema-valid input can still request an unauthorized action.

The course's reminder project uses three tools:

1. Get the current date and time.
2. Add a duration to a date and time.
3. Set a reminder.

This separates access to live time, reliable date arithmetic, and a side effect (a change outside the generated answer, such as writing a file or sending a message). A model saying “I will remind you” does not create a reminder unless the application actually performs the operation.

## 5. The tool-call loop

The assistant's response can contain both explanatory text and one or more `tool_use` blocks. Do not assume the second block is always the requested tool. Inspect block types.

A tool-use (the model requesting an operation and receiving its result) block includes an ID, a tool name, and structured input. A tool-result block includes the matching `tool_use_id`, the outcome, and an error indicator when needed.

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

Conceptual pseudocode, not a complete SDK (a package of ready-made programming helpers for working with a service) implementation:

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
- A token (a small piece of text or other input processed by a model)-limit stop can mean truncation (cutting off content before it is complete). Other supported stop reasons (the response field explaining why generation paused or ended) need their own handling.

The lesson's simplified loop stops whenever the reason is not `tool_use`. Production (the live environment used for real work or real users) code must distinguish a completed answer from truncation or other interruption.

If a tool fails, return a corresponding error result. Include a useful message without secrets (a private access value such as a password, API key or access token). Claude can then explain the failure or, where appropriate, request corrected arguments (input values passed to a function, tool or message template). Never replace a failed lookup with fabricated data.

Keep the relevant tool definitions available on follow-up calls. Preserve the API (an interface that lets one program request work or data from another)'s required message ordering and blocks.

### Several tools and several turns

Independent requests may run together. Dependent requests must run in order. “Get the current time, add one week, then set a reminder” contains dependencies.

Match results by ID, not by assumed position. Bound iterations (one repeat of a process), time, and cost. A faulty model or tool can otherwise create an endless loop.

Retry (another attempt after a failure that may be recoverable) read operations with care. For a mutation (an operation that changes saved data, files or another external state), first consider whether the previous attempt might have succeeded. Idempotency (designing a repeated request so it does not create an extra unintended effect) keys or operation-status checks help prevent duplicate side effects (a change outside the generated answer, such as writing a file or sending a message).

## 6. Tool streaming and built-in tools

### Fine-grained tool streaming

Tool arguments (input values passed to a function, tool or message template) can arrive incrementally. Partial JSON (a common text format for data made of named fields, lists and values) may be incomplete or invalid until later chunks (splitting a document into smaller meaningful pieces for search or processing) arrive. The course contrasts buffered argument streaming (delivering output in pieces as it becomes available) with finer-grained streaming that exposes chunks earlier.

The benefit is lower perceived delay. The cost is more complex buffering, validation, and interruption handling. An early chunk is not permission (rules controlling which actions or data can be accessed) to execute an incomplete call. Verify the current API (an interface that lets one program request work or data from another) and SDK (a package of ready-made programming helpers for working with a service) options rather than copying a course helper flag as a native parameter.

### Text editor

The reviewed text-editor lesson describes file and directory reads, replacements, creation, insertion, and version-dependent undo behavior. A built-in schema (rules describing data fields, types and required values) tells the model how to request operations. Your application may still need to implement the file operations.

Select the tool version supported by the model. Restrict file access to authorized (permitted after checking the caller's access) paths and check edits. A built-in schema does not automatically provide a safe filesystem implementation.

### Web search

The reviewed web-search tool runs on the provider side. Your request enables the tool; you do not implement the search engine yourself.

The response can contain server tool calls, search results, text, and citations (a pointer connecting a claim to its supporting source). Tool settings can restrict sources or limit use when supported. Render citations so users can inspect evidence.

Provider-side search and a client-implemented text editor have different execution responsibilities even though both use built-in specifications.

## 7. Retrieval augmented generation

RAG (retrieval-augmented generation: finding relevant evidence before asking the model to answer) retrieves relevant source material and supplies it to a model before generation. It helps when a document collection is too large or expensive to put into every prompt.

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

Store the source text or a reliable reference alongside each embedding (a list of numbers representing content for comparisons such as similarity search). A vector (an ordered list of numbers) by itself is not the passage you need to place in a prompt.

### Chunking strategies

| Strategy | Benefit | Trade-off |
|---|---|---|
| Fixed size | Simple and broadly applicable | Can split words, sentences, and related context (the instructions and information available to the model for its current response) |
| Fixed size with overlap | Preserves some boundary context | Duplicates content and increases index size |
| Structure-based | Keeps sections together | Depends on usable document structure |
| Sentence-based | Preserves sentence boundaries | Topic boundaries may span several sentences |
| Semantic | Groups related meaning | More computation and implementation complexity |

There is no universally best chunk (splitting a document into smaller meaningful pieces for search or processing) size. Evaluate retrieval (finding and fetching relevant information) against your documents and questions. Keep source identifiers and useful metadata (information describing content, such as its source, page or file type) so results can be traced and filtered.

### Embeddings and similarity

An embedding (a list of numbers representing content for comparisons such as similarity search) is a numeric representation useful for comparing text. Its dimensions are learned features, not a list of named human concepts. The course's tiny two-number vectors (an ordered list of numbers) are illustrations.

Use compatible query (the question or search input used to retrieve information) and document embedding configurations (settings controlling how a system runs). Do not mix arbitrary embedding models or dimensions in the same comparison.

Cosine similarity compares vector directions. Higher similarity indicates closer directions. For cosine distance defined as `1 − cosine_similarity`, a lower value indicates a closer match. Do not invert the ranking by confusing similarity with distance.

Embedding values are not universally restricted to a fixed range. Normalization and numeric properties depend on the model and representation. A similarity score also does not prove that a passage answers the question.

### BM25 lexical search

Semantic retrieval (finding and fetching relevant information) helps with related meaning. Lexical retrieval (search based on matching words or terms) helps with exact wording, rare terms, product codes, and identifiers such as `INC-2023-Q4-011`.

BM25 (a method for ranking documents using matches between query words and document words) ranks documents using term statistics with document-length normalization. It is more than a literal substring search. Tokenization (splitting input into the units used by a model or search method) affects whether a technical identifier remains intact.

### Hybrid search and reciprocal rank fusion

Run semantic and lexical retrieval (search based on matching words or terms), then merge their rankings. Raw scores from different retrieval (finding and fetching relevant information) systems may not be directly comparable.

Reciprocal rank fusion (a method that combines ranked search lists using each result's position) uses positions in each result list:

```text
RRF(d) = sum over rankings of 1 / (k + rank(d))
```

A document ranked well by several systems receives a stronger combined score. The smoothing constant controls how much rank differences matter. The course uses a small constant to illustrate the arithmetic. Do not assume that illustrative setting is optimal.

Retrieval can still miss evidence, return irrelevant text, or omit qualifying context (the instructions and information available to the model for its current response). Evaluate retrieval and answer quality separately. If evidence is insufficient, the answer must say so.

## 8. Extended thinking, images, PDFs, and citations

### Extended thinking

A reasoning (the model working through a task before giving its answer) feature can improve performance on difficult tasks at the cost of latency (the time you wait for a response) and additional tokens (small pieces of text or other input processed by a model). Compare measured results after improving the basic prompt. Do not enable it merely because a task sounds sophisticated.

Returned reasoning-related blocks and summaries depend on the model and API (an interface that lets one program request work or data from another). Preserve required signatures and opaque blocks when continuing a supported conversation. Do not edit them or assume every internal reasoning step is exposed.

Budgets, compatibility restrictions, and request field names are version-sensitive. The lesson includes simplified examples. Verify the current interface before implementation.

### Images

Send supported image blocks with the appropriate source and media type, together with clear task instructions. Useful applications include description, comparison, extraction, and visual analysis.

Vision can make mistakes with small text, counting, scale, spatial relationships, and ambiguous (information that can reasonably be understood in more than one way) images. An elaborate prompt does not guarantee an exact count. Use verification for consequential decisions.

### PDFs

The reviewed PDF (a document format that preserves page layout) example uses a `document` block with media type `application/pdf`. It asks the model to analyze text and visual material in a document. Unsupported files, unreadable scans, dense tables, or context (the instructions and information available to the model for its current response) limits can reduce accuracy.

### Citations

Enable supported citations (a pointer connecting a claim to its supporting source) on the document input. The returned citation points to supporting source content and identifies the relevant document.

Citation locations depend on the source type. PDF (a document format that preserves page layout) sources can use page-based locations. Text sources can use character positions. Respect the API (an interface that lets one program request work or data from another)'s indexing (preparing documents or data so a search method can find them) and range conventions rather than guessing inclusive or exclusive endpoints (the service address to which a program sends a request).

A citation supports traceability. It does not establish that the underlying source is true or that every conclusion follows from it. Check the cited passage and its context (the instructions and information available to the model for its current response).

## 9. Prompt caching, code execution, and files

### Prompt caching

Caching (reusing processing work for an eligible unchanged beginning of the input) reuses computation for repeated, eligible input prefixes (the beginning of a sequence, such as the first part of a model request). Put stable content before changing content. The reviewed course describes the ordering as tools, system instructions (an application-supplied instruction about the model's behavior or rules), then messages.

The distinction to remember:

- **Cache creation:** the provider processes and stores eligible input.
- **Cache read:** a later request reuses the matching prefix.
- **Changed prefix:** later content may need fresh processing.

Inspect usage fields such as cache-creation and cache-read tokens (small pieces of text or other input processed by a model) to confirm that caching happened. Repeated requests alone do not prove a hit.

The lesson presents a one-hour lifetime, a 1,024-token threshold, and explicit breakpoints. Treat these as course-version examples, not universal rules across models or current APIs (an interface that lets one program request work or data from another). Available lifetimes, minimum lengths, automatic behavior, and limits must be checked in current documentation.

Caching does not enlarge the context window (the maximum working information the model can handle in one request), remember unrelated sessions, reuse an answer as a fact store, or remove the need to send the required input.

### Files API

The Files API (a service interface for working with uploaded or generated files) allows supported files to be uploaded and referenced by an identifier instead of repeatedly embedding (a list of numbers representing content for comparisons such as similarity search) bytes in each request. Uploading a file is separate from authorizing an analysis or making it available inside a code-execution container.

### Code execution

The reviewed lesson describes provider-side execution in an isolated container. Its example environment runs Python without network access. Execution capabilities (operations or kinds of interaction a system supports) and network settings can vary by tool version, so verify them before relying on a limit.

The example workflow (an organized sequence of steps for doing a task) is: upload a CSV, reference it in the request, enable code execution, analyze the file, and retrieve (finding and fetching relevant information) generated output through the Files API (a service interface for working with uploaded or generated files).

Inspect the actual computation and outputs. Successfully executing code does not establish that the calculation, assumptions, or chart are correct.

## 10. MCP: reviewed lessons through defining resources

Model Context Protocol (Model Context Protocol, a shared way for applications to connect to tools and data) standardizes how applications connect to servers that expose capabilities (operations or kinds of interaction a system supports) and context (the instructions and information available to the model for its current response). It can reduce bespoke integration code, but the protocol (agreed rules for how systems exchange messages) does not remove authorization (checking whether a caller may perform a particular action) or validation responsibilities.

Build the architecture (the overall design and connections among a system's parts) in stages:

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

The **host** owns the user-facing application and orchestration (coordinating which tasks and tools run, in what order and with what limits). The **client** manages its protocol connection to a server. The **server** exposes capabilities and can call an underlying service such as a document store.

### Tools

The client discovers tool definitions and requests execution. The host can provide those definitions to the model, then route the model's requested calls through the client.

In the reviewed Python example, FastMCP decorators (a Python marker that adds behavior or registers a function with a framework), type hints (a code annotation describing the kind of value a function expects or returns), and parameter (input values passed to a function, tool or message template) descriptions generate tool schemas (rules describing data fields, types and required values). The developer still implements the function and its authorization (checking whether a caller may perform a particular action) checks.

Tools can retrieve (finding and fetching relevant information) information as well as make changes. “Resources read, tools act” is a useful introduction, but it is not a rule that every read must use a resource.

### Inspector and client implementation

The MCP Inspector (a tool for connecting to an MCP server and trying its capabilities directly) tests a server (software that offers operations or information to connected clients) without wiring up a complete chat application. List available tools, provide arguments (input values passed to a function, tool or message template), run a call, and inspect the result. After an edit, read the affected data again to verify the change.

The client lesson implements methods corresponding to tool discovery (asking a connected server what capabilities it offers) and invocation. It also highlights connection cleanup. The course's local example starts a server process and communicates over standard input and output.

Transport (the communication channel carrying protocol messages) support is specification- and SDK (a package of ready-made programming helpers for working with a service)-dependent. Do not assume that every network mechanism mentioned in a lesson is an interchangeable standard MCP (Model Context Protocol, a shared way for applications to connect to tools and data) transport.

### Resources

A resource (in MCP, data the application can read as context) exposes context (the instructions and information available to the model for its current response) at a URI (an identifier for a resource; it need not be a public web address). The lesson uses:

- A direct resource such as `docs://documents` for a document list.
- A template (a reusable starting structure filled with task-specific values) such as `docs://documents/{doc_id}` for one document.

The URI identifies the resource. It does not have to be a public web URL (the address used to locate a page or other reachable resource). A template parameter (input values passed to a function, tool or message template) becomes input to the resource handler (code responsible for responding to a particular event or request) in the example SDK (a package of ready-made programming helpers for working with a service).

MIME types describe the returned format. A resource can contain text or binary (file content represented as bytes rather than ordinary readable text) content. The host must still decide what data to retrieve (finding and fetching relevant information) and pass into the model context.

The remaining MCP (Model Context Protocol, a shared way for applications to connect to tools and data) lessons and assessment have since been reviewed and passed. See [MCP notes](claude-mcp-study-notes.md).

## 11. MCP prompts and agent patterns

These topics have now been reviewed. See [API final lessons](claude-api-final-lessons.md) for the expanded continuation and verified results.

### MCP prompts

An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) prompt is a reusable message template (a reusable starting structure filled with task-specific values) exposed by a server (software that offers operations or information to connected clients). A client (software that manages a connection to a server) can discover (asking a connected server what capabilities it offers) prompts, supply arguments (input values passed to a function, tool or message template), and obtain messages. Conventionally, prompts are user-controlled, resources are application-controlled, and tools are model-controlled. The host (the user-facing application coordinating an MCP-based task) decides the actual interaction and enforces permissions (rules controlling which actions or data can be accessed).

A prompt template is not a higher-priority instruction merely because a server supplied it. Treat remote content according to its trust boundary (a handoff where incoming data or authority must be checked again).

### Workflows and agents

| Pattern | Fits | Example |
|---|---|---|
| Chaining (passing the result of one step into the next step) | Stages have known dependencies | Extract facts, draft a response, validate the draft |
| Routing (choosing which model, tool or process should handle a request) | Different request types need different handling | Send billing and technical issues to different procedures |
| Parallelization (running independent pieces of work at the same time) | Parts can run independently | Analyze separate documents, then combine the findings |
| Agent loop (the repeated process of choosing an action, running it and inspecting the result) | The next useful action depends on observations | Investigate a software problem using search, edits, and tests |

Use defined workflows (an organized sequence of steps for doing a task) when they fit. Agents (an AI system that chooses actions and checks their results toward a goal) add flexibility, but also more variable cost, latency (the time you wait for a response), and failure paths. Give an agent observable goals, bounded access, stopping conditions, and verification tools.

### Environment inspection and Claude Code

Inspect the environment before acting: project instructions, files, dependencies, permissions (rules controlling which actions or data can be accessed), and existing changes. After edits, check the diff (the exact lines or content added, removed or changed) and execute the relevant tests. A model's confident completion message is not independent evidence.

For the reviewed Claude Code course, read [Claude Code in Action](claude-code-in-action-study-notes.md). For platform context (the instructions and information available to the model for its current response), read [Claude Platform 101](claude-platform-101-study-notes.md).

## 12. One-minute recall

- Define success before changing a prompt.
- Use clear instructions, specific requirements, separated context (the instructions and information available to the model for its current response), and relevant examples.
- Schemas describe tools. Application code executes tools.
- Preserve complete content blocks (one typed part of a message, such as text, an image or a tool request) and match tool results by ID.
- A non-tool stop is not always a successful answer.
- RAG (retrieval-augmented generation: finding relevant evidence before asking the model to answer) retrieves evidence. It does not guarantee evidence quality.
- Semantic search (search based on similarity of meaning rather than only exact words) handles meaning. BM25 (a method for ranking documents using matches between query words and document words) helps with lexical matches.
- RRF (a method that combines ranked search lists using each result's position) combines ranks rather than incompatible raw scores.
- Citations (a pointer connecting a claim to its supporting source) make claims traceable, not automatically true.
- Caching (reusing processing work for an eligible unchanged beginning of the input) reuses stable input computation. It is not long-term memory.
- MCP (Model Context Protocol, a shared way for applications to connect to tools and data) standardizes connections. The host (the user-facing application coordinating an MCP-based task) still controls context and permissions (rules controlling which actions or data can be accessed).
- Verify actions, outputs, tests, and course status separately.

