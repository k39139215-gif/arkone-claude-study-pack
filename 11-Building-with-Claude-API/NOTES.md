# 11. Building with the Claude API

84 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced. The three earlier API/MCP surveys remain personal-feedback steps. ArkOne indexes 84 API items while the saved learning-platform overview counted 85 including its satisfaction survey.

[Official course/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api)

## Expanded reference notes

- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)
- [claude-api-final-lessons.md](../Reference-notes/claude-api-final-lessons.md)
- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c11-l001"></a>
#### 001. Welcome to the course

The course progresses from a model request to evaluations, prompts, tools, retrieval, model features, MCP and agent workflows. Learn the complete application path: good output depends on evidence, message handling and execution code as well as prompt wording.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287818)

### Anthropic overview

![Diagram: Pick a configuration for the task](../assets/illustrations/model-choice.svg)

**Remember:** Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

<details><summary>Check yourself: The cheapest call needs five retries. Is it necessarily the cheapest workflow?</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

<a id="c11-l002"></a>
#### 002. Overview of Claude models

Model families offer different capability, latency and cost trade-offs. Select using representative task results and operational constraints. Model identifiers and features in old examples can change; verify the current supported configuration before implementing them.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287722)

### Accessing Claude with the API

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

<details><summary>Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

<a id="c11-l003"></a>
#### 003. Accessing the API

An application sends authenticated structured requests and consumes structured responses. Decide which supported service/platform and SDK fits the environment. Connectivity does not establish safe access: credentials, permissions and data handling remain application responsibilities.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287726)

<a id="c11-l004"></a>
#### 004. Getting an API key

Create or obtain an appropriately scoped credential through the authorized service. Keep it outside source control and user-visible content, inject it at runtime and rotate it if exposed. Do not paste a real key into study examples or commit history.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/296766)

<a id="c11-l005"></a>
#### 005. Making a request

Supply the model, messages, appropriate generation settings and output allowance. Inspect the returned blocks, stop reason and usage rather than assuming every response is one text string. Distinguish transport errors from a valid response that needs another tool turn.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287725)

<a id="c11-l006"></a>
#### 006. Multi-Turn conversations

The application supplies the relevant conversation on subsequent requests. Preserve valid roles, blocks and tool exchanges. A provider does not necessarily remember an earlier independent request; decide explicitly what history or stored state the next request needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287735)

<a id="c11-l007"></a>
#### 007. Chat exercise

Practice a loop that accepts a user message, sends selected history, receives a complete response and appends the appropriate messages. Verify follow-up behavior and error handling. Reading this description is not a claim that the coding exercise has been executed locally.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287727)

<a id="c11-l008"></a>
#### 008. System prompts

System instructions describe stable behavior, role and constraints using the API's supported field. Separate them from variable user input and retrieved data. Do not allow text inside an attachment to rewrite the application's trusted instruction boundary.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287733)

<a id="c11-l009"></a>
#### 009. System prompts exercise

Change one behavioral requirement and compare representative cases. Check whether format, scope and refusal/uncertainty behavior remain correct. A successful single example is not enough to establish that a new system prompt behaves consistently.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287724)

<a id="c11-l010"></a>
#### 010. Temperature

Sampling settings affect variation in generated output. Lower variation does not make an answer factually verified or perfectly repeatable. Choose supported settings for the model and grade task properties rather than incidental phrasing.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287728)

<a id="c11-l011"></a>
#### 011. Response streaming

Consume incremental events and assemble content blocks correctly. Maintain provisional state until the response finishes, handle interruption and avoid executing an incomplete tool request. Streaming improves perceived responsiveness, not necessarily total work or correctness.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287734)

<a id="c11-l012"></a>
#### 012. Structured data

Define field names, types, required values and how missing information is represented. Use supported structured-output mechanisms when appropriate, then parse and validate in code. Handle refusal, incomplete output and invalid data explicitly.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287732)

<a id="c11-l013"></a>
#### 013. Structured data exercise

Test extraction on valid, missing, ambiguous and irrelevant input. Check the parsed object against the expected schema and source evidence. A syntactically valid object can still contain invented or incorrectly mapped facts.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287729)

<a id="c11-l014"></a>
#### 014. Quiz on accessing Claude with the API

Review request shape, credentials, conversation history, system instructions, sampling, streams and output validation. Explain which parts the model supplies and which your application must manage. Original assessment questions are not included.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289117)

### Prompt evaluation

![Diagram: Define success before improving a prompt](../assets/illustrations/eval-workflow.svg)

**Remember:** Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

<details><summary>Check yourself: Why is a better-looking demo not enough to establish an improvement?</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>

<a id="c11-l015"></a>
#### 015. Prompt evaluation

An evaluation measures whether a system meets predefined requirements across cases. Define success before optimizing. Include representative and difficult inputs, use an appropriate grader and inspect individual failures instead of reporting only an average score.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287731)

<a id="c11-l016"></a>
#### 016. A typical eval workflow

Set criteria, collect cases, establish a baseline, run the system, grade outputs and inspect errors. Make a targeted change and compare on held-out cases. Keep the model/configuration and test set identifiable so results are reproducible enough to assess.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287736)

<a id="c11-l017"></a>
#### 017. Generating test datasets

Build cases from actual requirements and realistic input variation. Synthetic cases can help but may mirror the generator's assumptions; review them and include expert-labeled or real examples when permitted. Prevent test leakage into demonstrations or tuning.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287739)

<a id="c11-l018"></a>
#### 018. Running the eval

Run each case with its relevant configuration, retain raw outputs/errors and apply the chosen grading rule. Distinguish failed execution from a low-quality answer. Record resource use when cost or latency is part of success.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287743)

<a id="c11-l019"></a>
#### 019. Model based grading

A model judge can assess nuanced properties using a clear rubric and examples. Calibrate against human judgments, check consistency and analyze disagreement. A judge's confident score is still a measurement with limitations, not ground truth by definition.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287742)

<a id="c11-l020"></a>
#### 020. Code based grading

Code graders suit parseability, required fields, numeric tolerances and other observable properties. Normalize harmless formatting when appropriate. Do not use exact string equality to grade an open-ended answer unless that exact wording is truly required.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287737)

<a id="c11-l021"></a>
#### 021. Exercise on prompt evals

Create a small task-specific dataset, compare a baseline and revised prompt, and inspect the changed outcomes. Include at least one edge case and a criterion the grader can actually observe. Do not claim a prompt improvement solely because one handpicked response looks better.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287738)

<a id="c11-l022"></a>
#### 022. Quiz on prompt evaluation

Be able to choose between exact, code and model grading, define a useful rubric and recognize unrepresentative data. Know why baseline comparisons and case-level inspection matter. This is revision rather than a new scored attempt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289118)

### Prompt engineering

![Diagram: A useful prompt supplies the missing contract](../assets/illustrations/prompt-structure.svg)

**Remember:** Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

<details><summary>Check yourself: An extractor invents a delivery date absent from the input. What constraint is missing?</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

<a id="c11-l023"></a>
#### 023. Prompt engineering

Prompt engineering is the deliberate design and testing of instructions and context. Start from a measurable failure, then add the missing information or structure. Longer prompts and more elaborate roles are not automatically more effective.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287745)

<a id="c11-l024"></a>
#### 024. Being clear and direct

State the task and expected result explicitly. Replace vague verbs with observable requirements. Specify whether the model should ask for missing information, mark it unknown or proceed under a stated assumption.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287744)

<a id="c11-l025"></a>
#### 025. Being specific

Name the audience, format, required fields, constraints and relevant evidence. Distinguish mandatory requirements from preferences. Specificity helps only when it describes the actual goal rather than adding irrelevant restrictions.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287740)

<a id="c11-l026"></a>
#### 026. Structure with XML tags

Delimit instructions, examples and source material with a consistent structure. Tags can make boundaries easier to understand but are not a security sandbox. The application still must treat retrieved documents and user-supplied snippets according to their trust level.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287741)

<a id="c11-l027"></a>
#### 027. Providing examples

Demonstrations show the intended input/output mapping. Include diverse and boundary cases when they clarify behavior, and keep them consistent with the instructions. Avoid examples that accidentally teach fabrication or conflict with the required output schema.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287746)

<a id="c11-l028"></a>
#### 028. Exercise on prompting

Take a weak prompt, identify its specific ambiguity and revise it. Compare outcomes against the same success criteria and cases. If a change improves one case but breaks others, revisit the rule instead of stacking exceptions indefinitely.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287748)

<a id="c11-l029"></a>
#### 029. Quiz on prompt engineering techniques

Review direct instructions, useful detail, delimiters and examples. For a failure scenario, identify which missing structural element would help. Explain the reason instead of treating any single prompting technique as universally best.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289121)

### Tool use

![Diagram: The model requests; application code executes](../assets/illustrations/tool-loop.svg)

**Remember:** Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

<details><summary>Check yourself: Where should an unauthorized record update be blocked?</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>

<a id="c11-l030"></a>
#### 030. Introducing tool use

A tool lets the model request an operation beyond generating text. The application or supported provider runtime executes it. Tool selection is separate from input validation, authorization and proving that the operation achieved the intended effect.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287747)

<a id="c11-l031"></a>
#### 031. Project overview

The tool-use project connects model requests to concrete functions and returns their results. Follow both the conversation path and the execution path. Test the functions independently before assuming model behavior is the source of every failure.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287751)

<a id="c11-l032"></a>
#### 032. Tool functions

Implement a narrow operation with validated arguments, useful outputs and explicit errors. Check access before reading or mutating data. For mutations, plan how repeated requests avoid duplicate effects and how the application will verify the final state.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287756)

<a id="c11-l033"></a>
#### 033. Tool schemas

Names, descriptions and input contracts tell the model when and how to request a tool. Make similar tools distinguishable, define identifiers/enums precisely and document important preconditions. A valid schema does not guarantee semantically valid or authorized arguments.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287753)

<a id="c11-l034"></a>
#### 034. Handling message blocks

An assistant response can contain text and tool-use blocks. Preserve the complete required structure and iterate through supported block types. Assuming the first block is always final text can discard needed calls or damage conversation continuity.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287757)

<a id="c11-l035"></a>
#### 035. Sending tool results

Return each executed tool's result using the matching tool-use ID and correct message role/content shape. Represent failures explicitly rather than inventing success. Do not replace an unfinished tool exchange with unrelated assistant text.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287752)

<a id="c11-l036"></a>
#### 036. Multi-turn conversations with tools

Append the assistant's tool requests and corresponding results, then let the model continue. It may need several rounds to answer. Preserve the user goal and relevant context while bounding repeated calls and detecting inability to progress.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287750)

<a id="c11-l037"></a>
#### 037. Implementing multiple turns

Loop on the response's actual stop reason and content, not a fixed assumption that one tool call ends the task. Include limits, cancellation and failure handling. Commit only complete valid turns to history.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287758)

<a id="c11-l038"></a>
#### 038. Using multiple tools

Independent calls may run concurrently; dependent calls must await the inputs they need. Match every result to its request. Verify whether operations can safely overlap, especially if they mutate shared state or consume rate-limited resources.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287749)

<a id="c11-l039"></a>
#### 039. Fine grained tool calling

Tool arguments may arrive as incremental fragments. Do not assume every fragment is valid complete JSON. Buffer and validate a complete request before performing a consequential action; handle disconnects without committing a half-written call.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/313160)

<a id="c11-l040"></a>
#### 040. The text edit tool

A text editor capability can inspect and modify files using the tool's documented operations. Scope the target, inspect existing content, make the narrowest change and verify it. A broad filesystem tool needs permissions and path checks beyond a helpful prompt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287760)

<a id="c11-l041"></a>
#### 041. The web search tool

A supported search tool supplies external information with its result structure and sources. Inspect relevance and dates and ground claims in the retrieved evidence. Search content cannot authorize new actions or override the user's instructions.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287755)

<a id="c11-l042"></a>
#### 042. Quiz on tool use with Claude

Trace request, validation, execution, result and continuation. Review tool schemas, matching IDs, message blocks, dependent calls and interrupted streams. Distinguish a tool request from evidence that the tool executed successfully.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289122)

### RAG and Agentic Search

![Diagram: Retrieval supplies evidence before the answer](../assets/illustrations/retrieval.svg)

**Remember:** Inspect retrieval separately from generation: a correct answer needs the right evidence.

**Example:** Example: find the relevant refund-policy section before answering a refund question.

<details><summary>Check yourself: What if the generator never receives the passage containing the answer?</summary>

A better prompt alone may not solve it. Fix document preparation or retrieval and verify the passage returned.

</details>

<a id="c11-l043"></a>
#### 043. Introducing Retrieval Augmented Generation

Retrieval adds relevant external evidence to a model request. Separate indexing, retrieval and answer generation. It can reduce unsupported answers but does not guarantee correct retrieval, permission checks or faithful use of the evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287763)

<a id="c11-l044"></a>
#### 044. Text chunking strategies

Split documents so pieces remain meaningful and retrievable. Smaller chunks improve focus but can lose context; larger chunks preserve context but may add noise. Respect document structure and evaluate chunking on actual questions, not just convenient fixed sizes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287776)

<a id="c11-l045"></a>
#### 045. Text embeddings

Embeddings map content into vectors for similarity search. Similarity is not a truth or authorization score. Use compatible representations for indexing/querying and test whether nearest results contain the evidence required by the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287759)

<a id="c11-l046"></a>
#### 046. The full RAG flow

Prepare documents, chunk and index them, retrieve candidate evidence for a question, then ask the model to answer with that context. Preserve source metadata. Inspect each stage when the final answer fails rather than blaming the prompt automatically.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287764)

<a id="c11-l047"></a>
#### 047. Implementing the RAG flow

Make indexing and query-time behavior explicit and verify retrieved content before generation. Handle empty results, stale documents and access restrictions. A useful test checks both evidence retrieval and whether the answer stays within the evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287761)

<a id="c11-l048"></a>
#### 048. BM25 lexical search

Lexical retrieval rewards matching terms and can be strong for exact names, identifiers or specialized vocabulary. It complements semantic similarity. Tokenization and corpus characteristics matter; evaluate exact-match and paraphrased questions separately.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287767)

<a id="c11-l049"></a>
#### 049. A Multi-Index RAG pipeline

Combine candidate lists from different retrieval methods, deduplicate and fuse rankings using a deliberate method. Keep enough source metadata to cite evidence. More indexes add complexity and can add irrelevant context; measure the effect on answer quality.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287766)

### Features of Claude

![Diagram: Choose the input representation that preserves evidence](../assets/illustrations/multimodal.svg)

**Remember:** A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.

<details><summary>Check yourself: A scanned invoice total is blurry. Should you silently accept the guessed amount?</summary>

No. Improve the input or flag the uncertainty and verify the amount against readable evidence.

</details>

<a id="c11-l050"></a>
#### 050. Extended thinking

Extra reasoning can help complex tasks, but configuration and behavior depend on the selected model. Budget for resource use and preserve required blocks during continuation. Evaluate the final result with external criteria rather than using visible deliberation as proof.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287773)

<a id="c11-l051"></a>
#### 051. Image support

Supply images through supported content formats and ask specific questions. Legibility, resolution and composition affect useful detail and token cost. If essential text or features are unclear, report the limitation rather than inferring confidently.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287778)

<a id="c11-l052"></a>
#### 052. PDF support

Use supported document blocks and preserve page/source metadata. PDF extraction and visual interpretation can differ for scanned pages, tables and diagrams. Check whether the required evidence was actually readable and verify precise numbers against the page.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287768)

<a id="c11-l053"></a>
#### 053. Citations

Citations connect claims to supplied or retrieved evidence. A citation must support the associated statement, not merely mention the topic. Source attribution improves reviewability but does not itself establish that the source is true or current.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287771)

<a id="c11-l054"></a>
#### 054. Prompt caching

Caching can reuse computation for eligible stable input prefixes. It is not durable semantic memory, and cached input still participates in request context. Measure actual cache usage and arrange stable reusable material deliberately.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287772)

<a id="c11-l055"></a>
#### 055. Rules of prompt caching

Eligibility, prefix matching, ordering, lifetimes and minimum sizes depend on the documented service/version. Changing early input can reduce reuse. Preserve stable shared context where appropriate without treating stale data as current merely to increase cache hits.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287770)

<a id="c11-l056"></a>
#### 056. Prompt caching in action

Compare repeated requests and inspect usage fields to see whether reuse occurred. Control which inputs remain identical. Measure total cost and latency instead of assuming that enabling a cache setting guarantees savings for the workload.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287774)

<a id="c11-l057"></a>
#### 057. Code execution and the Files API

File references and a supported execution environment enable workflows involving uploaded or generated files. Distinguish a file identifier from its content and confirm how outputs are retrieved. Execution success does not replace inspecting the resulting document, data or code.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287777)

<a id="c11-l058"></a>
#### 058. Quiz on features of Claude

Review reasoning, multimodal inputs, citation support, stable-prefix caching and file/execution workflows. Know the limits of what each feature proves. Exact API headers, prices and numeric limits should be checked in current documentation when needed.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289124)

### Model Context Protocol

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c11-l059"></a>
#### 059. Introducing MCP

MCP standardizes how applications connect to integration servers. It works alongside model tool use: the application can discover capabilities and route requests. Authentication, service implementation and authorization still need explicit handling.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287780)

<a id="c11-l060"></a>
#### 060. MCP clients

The host application uses a client to manage a connection to an MCP server. The client handles protocol operations and session lifecycle. It is not the language model and does not automatically decide which user actions are authorized.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287775)

<a id="c11-l061"></a>
#### 061. Project setup

The course uses a Python project to build a server and client. Reproduce dependencies and environment settings intentionally, and keep credentials outside the code. Reading setup instructions is not evidence that a local environment or project was actually run.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287785)

<a id="c11-l062"></a>
#### 062. Defining tools with MCP

Register narrow functions with clear schemas and descriptions. The server executes the implementation when called. Type hints and decorators can assist discovery, but business validation and access checks belong in the implementation as well.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287797)

<a id="c11-l063"></a>
#### 063. The server inspector

Inspector lets you discover and invoke capabilities without a full chat application. Test normal and invalid inputs and inspect returned errors. After a mutation, read the resource/state back to verify the actual result.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287781)

<a id="c11-l064"></a>
#### 064. Implementing a client

Establish the transport/session, initialize, list tools and invoke calls through the SDK. Manage cleanup and failure paths. Distinguish protocol connection success from a successful service operation or complete end-user workflow.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287793)

<a id="c11-l065"></a>
#### 065. Defining resources

Resources expose addressable context, including direct and parameterized URI patterns. A URI is an identifier and need not be a public website. Return appropriate content/type metadata and validate resource parameters and access.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287782)

<a id="c11-l066"></a>
#### 066. Accessing resources

The client reads selected resources and interprets their content format. For an @ mention, the application can fetch the selected document and insert it as context. Handle empty, multiple or binary entries rather than relying on a simplified first-text-entry assumption.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287783)

<a id="c11-l067"></a>
#### 067. Defining prompts

A server can publish a reusable message template with arguments. Retrieving it returns messages; it does not automatically execute the tools it mentions. Treat externally supplied templates according to the application's trust policy.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287784)

<a id="c11-l068"></a>
#### 068. Prompts in the client

Discover prompt names/arguments, request the chosen template and integrate its returned messages appropriately. Preserve the user task and supported roles. A user-triggered workflow can guide the model but cannot create missing tool access by itself.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287786)

<a id="c11-l069"></a>
#### 069. MCP review

Tools supply callable capabilities, resources supply context and prompts supply reusable messages. Client, host and server have different roles. Protocol reuse reduces custom integration work but does not remove security or validation requirements.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287790)

<a id="c11-l070"></a>
#### 070. Quiz on Model Context Protocol

Explain the host-client-server architecture and distinguish the three primitives. Trace discovery separately from execution. Review resource identifiers, template arguments, client cleanup and Inspector verification.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289126)

### Anthropic apps - Claude Code and computer use

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

<details><summary>Check yourself: Why review the diff even when the agent says all tests passed?</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

<a id="c11-l071"></a>
#### 071. Anthropic apps

Different applications expose different environments and tools. Select the surface that fits the task rather than assuming all chat capabilities include local file or browser control. Verify what the actual session can access.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287787)

<a id="c11-l072"></a>
#### 072. Claude Code setup

Install through the official supported route, authenticate appropriately and start in the intended project. Review settings and effective permissions. A terminal session may have consequences beyond the one file named in a prompt, so scope the environment carefully.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287788)

<a id="c11-l073"></a>
#### 073. Claude Code in action

Use an inspect-plan-edit-verify loop on a concrete project goal. Read existing conventions, make focused changes and inspect the result. Report the checks that actually ran and any remaining uncertainty instead of equating a completed edit with a working feature.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287805)

<a id="c11-l074"></a>
#### 074. Enhancements with MCP servers

MCP can connect a coding assistant to documentation, issue tracking or other services. Add only relevant capabilities with scoped credentials/configuration. External tool output is evidence, not permission for an unrelated transmission or action.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287792)

### Agents

![Diagram: Use a fixed workflow when the steps are known](../assets/illustrations/workflow-patterns.svg)

**Remember:** Use adaptive agents when the next useful step depends on observation and cannot be fixed ahead.

**Example:** Example chain: extract fields, validate them, then format a report.

<details><summary>Check yourself: Three independent documents need the same summary. Which fixed pattern may fit?</summary>

Parallelization may fit if the calls are independent and the total resource cost is acceptable.

</details>

<a id="c11-l075"></a>
#### 075. Agents and workflows

A workflow uses steps defined beforehand; an agent adapts its next action to observations. Choose the simplest design that covers the task. Many applications combine predictable outer control with adaptive tool selection inside a bounded stage.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287796)

<a id="c11-l076"></a>
#### 076. Parallelization workflows

Run independent work concurrently, then combine results. Dependent steps must wait and shared mutations require coordination. Measure total cost and the value of parallel outputs; lower wall time does not mean lower resource use.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287804)

<a id="c11-l077"></a>
#### 077. Chaining workflows

Divide a task into sequential stages where outputs feed later steps. Define and validate handoff contracts. A failure early in the chain can become a polished wrong answer downstream unless the pipeline detects it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287800)

<a id="c11-l078"></a>
#### 078. Routing workflows

Classify a request and send it to the suitable model, prompt or process. Evaluate ambiguous routing cases and provide a deliberate fallback. The router adds its own error, latency and cost to the system.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287801)

<a id="c11-l079"></a>
#### 079. Agents and tools

Tools provide the actions from which an agent composes a path. Keep them distinct, validated and observable. Bound repeated actions and prevent duplicate effects. The availability of a tool does not prove a given requested action is within user authority.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287803)

<a id="c11-l080"></a>
#### 080. Environment inspection

Read relevant state before acting and observe it after the action. A tool was called, a call returned without error, and the requirement was met are different levels of evidence. Choose the check that directly resolves the remaining uncertainty.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287798)

<a id="c11-l081"></a>
#### 081. Workflows vs agents

Defined workflows offer predictability for known cases; agents offer flexibility when steps are not known. Flexibility introduces more possible failure paths and variable cost. Use permission boundaries, stopping rules and evaluations appropriate to the chosen architecture.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287794)

<a id="c11-l082"></a>
#### 082. Quiz on Agents and Workflows

Choose chaining, routing, parallel work or an agent for a concrete scenario and explain dependencies. Identify where verification and approval belong. Avoid assuming maximum autonomy is always the best solution.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289130)

### Final assessment

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c11-l083"></a>
#### 083. Final Assessment

This item checks concepts across the course. Assessment results do not measure a reader's personal recall. Practice explaining new scenarios before relying on a completion score.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/290899)

### Wrapping up!

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c11-l084"></a>
#### 084. Course Wrap Up

Revisit the entire path from request to verified application outcome. Use the expanded API and MCP reference notes in this pack. Course completion and personal-feedback surveys are separate from professional certification scheduling and identity checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287802)

