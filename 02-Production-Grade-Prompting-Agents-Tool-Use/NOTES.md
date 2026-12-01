# 02. Production-Grade Prompting, Agents & Tool Use

28 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

## Expanded reference notes

- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)
- [claude-api-final-lessons.md](../Reference-notes/claude-api-final-lessons.md)
- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c02-l001"></a>
#### 001. What you will be able to do by the end

Move from interactive prompting to an application that handles real input, tool calls, interrupted streams, growing context and failures. Define success and failure behavior before adding more capabilities.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Prompting Craft

![Diagram: A useful prompt supplies the missing contract](../assets/illustrations/prompt-structure.svg)

**Remember:** Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

<details><summary>Check yourself: An extractor invents a delivery date absent from the input. What constraint is missing?</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

<a id="c02-l002"></a>
#### 002. System prompts, XML, few-shot, and output constraints

Separate instructions from task data. Specify required fields, permitted values and behavior when information is absent. Delimiters clarify boundaries; examples demonstrate patterns. Parse and validate structured output in code: JSON-looking text alone does not establish that the contract was met.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l003"></a>
#### 003. The prompt that grew longer instead of better

More prose does not fix an unspecified requirement. Diagnose the exact failure, add the missing constraint and rerun representative cases. For a classifier, explicit allowed labels and an ambiguous-case rule may matter more than another paragraph of background.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l004"></a>
#### 004. Checkpoint 1 · Fix the broken prompt

Look for a missing schema, source restriction, required field or absence rule. Add the smallest precise instruction that fixes the observed defect. Test missing and adversarial inputs as well as a valid example. This is revision guidance, not the official checkpoint answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Extended Thinking

![Diagram: More reasoning is a measured trade-off](../assets/illustrations/thinking-choice.svg)

**Remember:** Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

<details><summary>Check yourself: Should a known order ID lookup automatically use the largest reasoning budget?</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>

<a id="c02-l005"></a>
#### 005. Extended Thinking: Turning reasoning on, calibrating effort, and reading it back correctly

Use additional reasoning when measured quality gains justify latency and token cost. Settings depend on the model/API version. Preserve required returned thinking blocks and signatures unchanged across continued tool-use turns; a reasoning summary is not independent evidence of correctness.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l006"></a>
#### 006. Checkpoint 2 · Decide when extended thinking earns its cost

A simple lookup may not need more reasoning; a difficult multi-constraint analysis might. Decide using evaluations and workload constraints. When continuing a tool exchange, preserve the API-required message structure rather than editing or stripping returned blocks.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Tool-use and Schema Design

![Diagram: The model requests; application code executes](../assets/illustrations/tool-loop.svg)

**Remember:** Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

<details><summary>Check yourself: Where should an unauthorized record update be blocked?</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>

<a id="c02-l007"></a>
#### 007. Tool Schemas Claude Selects Correctly: Definition, Loop, and Calling Patterns

Application code executes tools. Give each tool a distinct purpose, selection criteria, typed inputs and useful errors. Keep the complete assistant tool-use message, execute authorized requests, and return results with matching tool-use IDs before asking the model to continue.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l008"></a>
#### 008. The description that sent Claude to the wrong tool

Valid schemas can still overlap semantically. Explain the boundary: search finds candidates, while lookup requires a known identifier. Test ambiguous and boundary requests instead of assuming happy-path validation proves correct tool selection.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l009"></a>
#### 009. Checkpoint 3 · Spot and fix the schema bug

Inspect roles, content-block shapes, matching IDs and ordering. A tool result must use the API's prescribed result structure and refer to an existing tool request. An unrelated assistant text reply does not complete the tool exchange.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Streaming Responses

![Diagram: Partial output stays provisional](../assets/illustrations/streaming.svg)

**Remember:** A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

<details><summary>Check yourself: The stream ends halfway through JSON arguments. Should the write tool run?</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>

<a id="c02-l010"></a>
#### 010. Streaming responses and handling partial output without corrupting state

Assemble blocks by their indices and accumulate argument fragments. Keep provisional buffers separate from committed history. Only act on complete valid arguments; a stream that started successfully can still disconnect before producing a usable message.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l011"></a>
#### 011. The stream that left a half-written tool call in the history

Saving an unfinished tool-use block corrupts the following request. On interruption, retain the last complete history and discard or explicitly recover the partial turn. Do not execute a mutation using incomplete JSON.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l012"></a>
#### 012. Checkpoint 4 · Repair the broken stream handler

Commit conversation history only after successful message completion. Handle disconnects, cancellation and malformed fragments. A useful verification case disconnects midway through tool arguments and confirms that neither execution nor history commitment occurs.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Context Engineering

![Diagram: Reduce irrelevant context before it accumulates](../assets/illustrations/context-management.svg)

**Remember:** Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

<details><summary>Check yourself: What should happen to a final approved address that must survive a new session?</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>

<a id="c02-l013"></a>
#### 013. Model selection and keeping multi-turn sessions in budget

Measure real token usage, especially tool results. Keep relevant history, retrieve targeted evidence and summarize carefully. Persist durable state outside the prompt when appropriate. Caching reuses computation on stable input; it neither creates memory nor removes context consumption.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l014"></a>
#### 014. The session that ran fine in development, then hit a ceiling in production

Production tool outputs may dwarf development fixtures. Find the first source of unexpected growth, then paginate, filter fields or summarize with evidence preserved. A larger context window can postpone rather than repair unbounded accumulation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l015"></a>
#### 015. Checkpoint 5 · Diagnose the context failure

Trace input size by turn and source. Distinguish oversized results, repeated context and irrelevant history. Repair the cause and verify that required evidence remains available; indiscriminate truncation can hide the very fact needed for a correct decision.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Agent Construction

![Diagram: An agent decides its next step from feedback](../assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

<details><summary>Check yourself: If an agent keeps calling the same failing tool, what control is missing?</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

<a id="c02-l016"></a>
#### 016. Building a production agent: the loop, wiring paths, orchestration, and human-in-the-loop

Prefer defined steps when they suffice. An agent chooses subsequent actions from observations. Decide whether your application, an SDK or a managed runtime owns the loop. Bound permissions, iterations and cost, and gate consequential operations before execution.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l017"></a>
#### 017. The agent that edited a production file

A tool safe in a scratch folder can damage a live folder when granted broader write scope. Enforce allowed targets and review protected changes. A prompt saying to be careful is not equivalent to an enforced boundary.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l018"></a>
#### 018. Checkpoint 6 · Complete the agent wiring

Describe the update tool precisely, validate identity/record/change, and place approval before the protected write. Read back the resulting state. A successful function return proves less than confirmation that the intended record was changed correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Agent Memory

![Diagram: Choose where state belongs](../assets/illustrations/memory-scope.svg)

**Remember:** A growing transcript is not a durable database.

**Example:** Example: a shopping assistant keeps the current comparison in context and approved preferences in storage.

<details><summary>Check yourself: Which scope suits a customer preference needed next week?</summary>

An authorized durable store. Load only the relevant record into future task context.

</details>

<a id="c02-l019"></a>
#### 019. Choosing the right scope for state that survives sessions

Context supports the current request; external storage retains selected state across sessions; stateless tasks use explicit inputs. Give durable facts ownership and update rules. CLAUDE.md stores project guidance, while Skills provide task procedures loaded when relevant.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l020"></a>
#### 020. The agent that filled the window on session four

Replaying every event on every request creates cumulative growth. Persist structured state outside the conversation and retrieve relevant entries. A long successful development chat does not prove sustainable memory management across production sessions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l021"></a>
#### 021. Checkpoint 7 · Choose the right memory pattern

Use stateless processing for independent transformations, current context for short collaborative work, and scoped external storage for durable facts. Do not retain sensitive or irrelevant material just because storage is available.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Cumulative Debug Task

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

<details><summary>Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

<a id="c02-l022"></a>
#### 022. Cumulative debug task · Identify each bug

Inspect tool/schema contracts, stream assembly, context growth and memory scope separately. For each defect, identify observed behavior, first cause and a discriminating verification case. Do not infer that fixing one layer repairs the others.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l023"></a>
#### 023. Cumulative debug task · Write the corrected version

Repair message structure, commit only complete streams, bound tool-output growth and persist durable state at the right scope. Rerun failing and normal cases. These are study steps, not a claim that the course coding project was executed.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Multimodal and Batch Ingestion

![Diagram: Match the input route to the workload](../assets/illustrations/batch-input.svg)

**Remember:** Batch processing and reusable file storage solve different problems.

**Example:** Verify supported formats, limits and pricing before choosing an actual API route.

<details><summary>Check yourself: Does putting 500 synchronous calls in a for-loop make them a provider batch job?</summary>

No. Use the supported batch facility and track each job/result when delayed completion fits.

</details>

<a id="c02-l024"></a>
#### 024. Images, PDFs, and high-volume processing

Select inline data, a supported URL or a file reference for the input. Images and PDFs use appropriate content blocks. Repeated files may benefit from upload/reuse. Independent requests with relaxed latency can suit batches; confirm supported formats and limits.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l025"></a>
#### 025. The batch job that was not actually a batch

A sequential loop against the ordinary API remains ordinary request traffic. A supported batch service provides deferred execution and per-item results. Track item identifiers and failures, and avoid retrying already successful work blindly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l026"></a>
#### 026. Checkpoint 8 · Select the right input encoding for each scenario

A small one-off image can fit an inline route. A reusable large file may suit supported file storage. Many independent, latency-tolerant jobs may fit batches. Choose according to documented support, reuse, size and turnaround requirements.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Module Wrap-up

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c02-l027"></a>
#### 027. Eight takeaways, one per enabling objective

Specify prompts, use reasoning deliberately, distinguish tools, assemble streams safely, manage context, bound agents, scope memory and select ingestion patterns. Evaluate the application across these boundaries rather than testing the prompt alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l028"></a>
#### 028. Key terms from this module

SDK: client library. Schema: input contract. Agent loop: repeated choice, action and observation. Context: request working input. Memory: retained state. Stream: incremental delivery. Batch: deferred independent jobs. Human gate: approval before a protected action.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

