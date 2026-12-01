# All 13 courses: illustrated study notes

[Open the visual guide](ILLUSTRATIONS.html). See COVERAGE-REPORT.md for source limits.


---

# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c01-l001"></a>
#### 001. What you will be able to do by the end

Learn to predict how tokens, context, sampling, model choice, examples and request patterns affect a Claude application. Describe the mechanism behind a result instead of memorizing a configuration name.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### How LLMs Behave

![Diagram: A context window has competing uses](assets/illustrations/context-budget.svg)

**Remember:** Keep useful evidence and reserve room for the response. More history is not always better.

**Example:** Conceptual space allocation only. The segment widths are not real token counts or model limits.

<details><summary>Check yourself: If a tool returns an entire database dump, what part of the request gets crowded out?</summary>

Other useful context and response space. Retrieve the needed rows or fields instead.

</details>

<a id="c01-l002"></a>
#### 002. How LLMs behave: tokens, context, sampling, non-determinism

Tokens are processing units, not necessarily words. Instructions, history, tool definitions/results and the response compete for a finite context budget. Sampling causes output variation; grade required behavior rather than incidental wording. Inspect whether the output stopped normally or was truncated.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Models & Reasoning

![Diagram: Pick a configuration for the task](assets/illustrations/model-choice.svg)

**Remember:** Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

<details><summary>Check yourself: The cheapest call needs five retries. Is it necessarily the cheapest workflow?</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

<a id="c01-l003"></a>
#### 003. Model options and reasoning modes

Model choice balances quality, latency and cost. Extra reasoning is a separate decision and may add resource use without helping a simple task. Compare candidates on representative cases. Verify current identifiers and supported reasoning settings before implementing course examples.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Prompting Modes

![Diagram: Examples teach the output pattern](assets/illustrations/prompt-modes.svg)

**Remember:** Use examples to clarify the pattern and edge cases; every example also occupies context.

**Example:** Example: route tickets into billing, technical support or an explicit unknown category.

<details><summary>Check yourself: Why can three nearly identical easy examples fail on an ambiguous ticket?</summary>

They never demonstrate the ambiguous boundary. Add a representative edge case and its rule.

</details>

<a id="c01-l004"></a>
#### 004. Prompting modes: zero-shot, one-shot, multi-shot

Zero-shot gives instructions without demonstrations. One-shot gives one example; multi-shot provides several. Examples clarify format and ambiguous cases but cost tokens. Conflicting examples or examples covering only easy inputs can teach an unintended pattern.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Technical Substrate

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

<details><summary>Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

<a id="c01-l005"></a>
#### 005. The technical substrate: SDKs, REST, streaming, async

REST sends structured HTTP requests; SDKs wrap request construction and response handling. Streaming delivers incremental events. Async overlaps waiting, while a batch facility schedules independent jobs for later results. A sequential loop of ordinary requests is not automatically batch processing.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Module Wrap-up

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c01-l006"></a>
#### 006. Module quiz

Review tokens versus words, context versus durable memory, model versus reasoning mode, and streaming versus batching. The original scored questions are not reproduced here, and this package does not submit an assessment for you.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l007"></a>
#### 007. Exercise: predict the behavior

Practice predicting four outcomes: crowded context loses room for useful evidence; an output limit may truncate an answer; generation variation makes exact-text tests brittle; independent overnight jobs may suit batches. Explain the cause of each choice.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l008"></a>
#### 008. Recap: five takeaways

Budget tokens, inspect stop reasons, expect variability, choose model and reasoning settings separately, and match the access pattern to the workload. Fluent output still needs factual or functional verification.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)



---

# 02. Production-Grade Prompting, Agents & Tool Use

28 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

## Expanded reference notes

- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)
- [claude-api-final-lessons.md](Reference-notes/claude-api-final-lessons.md)
- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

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

![Diagram: More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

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

![Diagram: The model requests; application code executes](assets/illustrations/tool-loop.svg)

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

![Diagram: Partial output stays provisional](assets/illustrations/streaming.svg)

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

![Diagram: Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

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

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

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

![Diagram: Choose where state belongs](assets/illustrations/memory-scope.svg)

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

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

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

![Diagram: Match the input route to the workload](assets/illustrations/batch-input.svg)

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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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



---

# 03. Claude Code, MCP & Integration

21 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers. Earlier expanded integration notes describe a 22-screen version and unfinished checkpoints; that is not identical to the current 21-screen ArkOne outline.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

## Expanded reference notes

- [claude-code-mcp-integration-notes.md](Reference-notes/claude-code-mcp-integration-notes.md)
- [claude-code-in-action-study-notes.md](Reference-notes/claude-code-in-action-study-notes.md)
- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c03-l001"></a>
#### 001. What you will be able to do by the end

Separate permission defaults, project guidance, reusable procedures, lifecycle enforcement and external integrations. Configure a team environment whose behavior is portable and inspectable rather than dependent on one developer's machine.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Permission Modes & Human Gates

![Diagram: Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

**Remember:** More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

<details><summary>Check yourself: If edits are accepted automatically, should a production credential become readable?</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>

<a id="c03-l002"></a>
#### 002. Claude Code agent loop, permission modes, settings, and where a human gate goes

The loop gathers context, acts and verifies. Permission mode sets the default posture; a gate stops a particular consequential action. Match oversight to harm and recovery cost, and inspect the effective settings instead of assuming the nearest configuration wins.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Removing routine prompts may also remove the stop before destructive behavior. Broad bypass is a risk decision. Keep scoped access, deny rules and action-level approval where consequences justify them.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

Allow intended edits/builds, protect secrets and destructive operations, and gate production changes before execution. Validate configuration syntax and effective behavior with safe examples. A fast configuration is not automatically an appropriate one.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Durable Project Context

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c03-l005"></a>
#### 005. Durable project context with CLAUDE.md, rules files, hooks, and subagents

CLAUDE.md gives concise persistent conventions. Scoped rules apply to relevant paths. Hooks enforce code checks at lifecycle points. Subagents perform bounded work in separate contexts; explicitly provide their needed instructions, tools and skill configuration.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

Long instruction files consume context and obscure critical requirements. Keep recurring conventions concise, move narrow material to references or scoped rules, and implement hard restrictions in code. Repeated text is not stronger enforcement.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook can reject a protected action before it executes. Inspect tool input, validate paths and return the prescribed blocking result with a useful reason. Test legitimate operations too; naive path matching can be overbroad or bypassed accidentally.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Packaging Workflows

![Diagram: Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

**Remember:** Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

<details><summary>Check yourself: Why is C:/Users/Alex/review.py a problem in a shared Skill?</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

<a id="c03-l008"></a>
#### 008. Packaging a workflow as a plugin: skills, custom commands, and marketplace install

Skills package task instructions; commands expose explicit entry points; plugins distribute versioned bundles of skills, hooks, agents and configuration. Filesystem discovery differs from API/runtime attachment. Confirm how each destination loads the procedure and its dependencies.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A local skill folder is not automatically accessible to an API request. Configure supported filesystem sources or uploaded packages for the target runtime. Verify both instruction loading and availability of the tools/scripts the skill expects.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l010"></a>
#### 010. The plugin that installed on your machine and failed on everyone else’s

Hardcoded local paths and undeclared dependencies make a package nonportable. Use documented project/plugin roots, include assets and declare inputs. A clean installation reveals assumptions hidden in the author's environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

Replace author-specific absolute paths with supported project/plugin-relative references. Include scripts and validate from another working directory. A syntactically valid definition can still fail at runtime if its assets are absent.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### MCP Servers

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c03-l012"></a>
#### 012. Building and configuring an MCP server: transport, scope, and the GitHub server

MCP exposes tools, resources and prompts. Choose local subprocess versus hosted HTTP transport separately from personal, project or managed configuration scope. Shared configuration should describe the connection without committing secrets.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

Revoke/rotate exposed credentials, inject future secrets through an appropriate mechanism and assess history/log exposure. Removing a key from the newest file does not erase the earlier disclosure.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

A personal local database fits a local process and personal scope. A hosted team service fits HTTP with shared project configuration. Organization-wide mandatory services may require managed settings. Transport location and configuration audience are separate choices.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Enterprise Integration

![Diagram: Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

**Remember:** If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

<details><summary>Check yourself: OAuth works in staging but not production. What environment-specific detail might differ?</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>

<a id="c03-l015"></a>
#### 015. Connecting Claude to enterprise systems and authenticating it securely

Decide whether calls use user or service identity. Grant minimum privileges, separate secrets, log appropriate activity and honor data-processing constraints. Connector availability does not grant authority to transmit its data to another destination.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

Compare production redirect registration, client identity, scopes and credentials. Environments often differ. A successful staging authorization does not validate production wiring or justify expanding permissions broadly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

Locate whether login, token exchange, token validation or service authorization failed. Repair the specific redirect, audience, expiry, scope or revoked-key issue. Avoid permission changes unrelated to the observed failure.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Cumulative Integration Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

<details><summary>Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

<a id="c03-l018"></a>
#### 018. Cumulative integration task: checkpoint

Examine permission settings, package paths and MCP secret configuration independently. Explain the runtime effect of each defect instead of just identifying its filename.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l019"></a>
#### 019. Cumulative integration task: assembly

Build the smallest configuration that permits intended work, finds portable assets and injects secrets safely. Validate syntax, test a harmless connection and confirm protected actions remain blocked.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c03-l020"></a>
#### 020. Seven key takeaways

Match oversight to risk, keep guidance focused, enforce hard rules, isolate delegated work, package portable procedures, choose MCP transport/scope separately and use scoped enterprise identity. Verify the resulting environment rather than trusting configuration intent.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

Mode: default oversight. Gate: approval for a specific action. Hook: lifecycle code. Skill: reusable procedure. Plugin: distributable bundle. MCP: integration protocol. OAuth: delegated authorization. Scope: where configuration/access applies.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)



---

# 04. Production Engineering, Evals & Security

22 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c04-l001"></a>
#### 001. What you will be able to do by the end

Demonstrate that an application remains correct, safe and affordable under production traffic. Define realistic failure cases, evaluate outcomes, trace handoffs and enforce controls before release.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Evals & Judges

![Diagram: Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

**Remember:** Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

<details><summary>Check yourself: Why is a better-looking demo not enough to establish an improvement?</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>

<a id="c04-l002"></a>
#### 002. Defining done before you ship: evals and a calibrated judge

Define success and release thresholds before tuning. Use exact checks for deterministic requirements, code graders for parseable properties and calibrated model judges for nuanced quality. Compare judge decisions with human-labeled examples and investigate disagreement.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l003"></a>
#### 003. The demo that passed and the edge case that did not

Builder-selected examples often mirror assumptions and omit real variation. Include missing values, conflicting evidence and adversarial inputs. A polished demo is not evidence that the system handles representative traffic.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l004"></a>
#### 004. Complete a partial eval for a summarization feature

Define what must be preserved, forbidden fabrication and acceptable uncertainty for each case. Give score bands observable criteria. A rubric saying good summary without examples invites inconsistent grading.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Testing & Tracing

![Diagram: Different tests expose different failures](assets/illustrations/testing-levels.svg)

**Remember:** Passing pieces do not prove the seam or whole workflow works.

**Example:** Example: test the extractor, then its parser handoff, then the final displayed result.

<details><summary>Check yourself: A tool returns a field the UI does not understand. Which test can expose that handoff?</summary>

An integration test covering the actual tool-to-application contract; an end-to-end case can catch the user impact.

</details>

<a id="c04-l005"></a>
#### 005. Testing and tracing

Unit tests isolate components; integration tests check seams; end-to-end checks validate user-visible outcomes. Traces connect model requests, tool calls, parsing and results. Use simpler retrieval for simple lookups and adaptive search only when the task needs it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l006"></a>
#### 006. The pieces passed and the seam broke

A prompt and parser can pass separately yet disagree on field names, types or error formats. Test their actual handoff and preserve the failing trace. Repair the contract rather than weakening validation until the output passes.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l007"></a>
#### 007. Diagnose which test level a failure belongs to

Identify the first invalid boundary and add a regression check at the narrowest level that reproduces it. Keep an end-to-end case for the original user failure. Passing component tests do not establish integrated correctness.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Failure Handling & Model Selection

![Diagram: Classify failures before retrying](assets/illustrations/retry-policy.svg)

**Remember:** Blind retries can repeat a side effect. Idempotency and state checks matter for writes.

**Example:** Conceptual error classes. Actual retry behavior depends on the service and SDK.

<details><summary>Check yourself: A timeout occurs after submitting a payment-like action. Should you immediately submit it again?</summary>

No. Check whether the first operation took effect and use the service's idempotency mechanism.

</details>

<a id="c04-l008"></a>
#### 008. Surviving production failure: tool errors

Classify errors as transient, invalid-input, authorization or terminal. Know existing SDK retries. Retry only appropriate failures with bounded attempts/backoff, and return explicit tool errors so the model can recover without inventing success.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l009"></a>
#### 009. The call that never failed in development

Rate limits and service failures emerge under real traffic. Provide timeouts and failure handling before launch, measure retry behavior, and avoid duplicate mutations. Development success does not eliminate the need for an error path.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l010"></a>
#### 010. Repair the broken error and retry path

Do not catch every exception and immediately retry forever. Respect retry guidance, bound attempts, add backoff/jitter where appropriate and stop on permanent errors. Make mutations idempotent or reconcile state before repeating them.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l011"></a>
#### 011. Model selection in production

Compare quality, latency and total request cost using representative tasks. Use a default with an override only when a reliable signal predicts a harder task. Evaluate the router and fallback as well as each model individually.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l012"></a>
#### 012. Choose the model and name the deciding constraint

A simple lookup may prioritize latency/cost; difficult analysis may prioritize capability. Name the constraint and evidence behind the choice. Tier names alone do not prove which model is appropriate for a specific deployment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cost & Orchestration

![Diagram: Parallel speed can increase total work](assets/illustrations/cost-orchestration.svg)

**Remember:** Compare total cost and quality, not only the wall-clock time of one branch.

**Example:** Example: independent document reviews may parallelize; two edits to one file may conflict.

<details><summary>Check yourself: Two workers repeat the same research. What cost did parallelism introduce?</summary>

Duplicated tokens, tools and review work. Separate tasks clearly or use one bounded workflow.

</details>

<a id="c04-l013"></a>
#### 013. Keeping cost, latency, and reliability in budget across agents

Instrument tokens, latency, tool calls, retries and total workflow spend. Cache stable input, batch latency-tolerant work and parallelize only useful independent work. More agents can multiply context and infrastructure cost without improving the answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l014"></a>
#### 014. The parallel fan-out that tripled the bill

Parallel execution may reduce wall time while multiplying model calls and duplicated context. Measure marginal quality and latency gains against total cost. Remove redundant workers or narrow their inputs before increasing fan-out.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l015"></a>
#### 015. Match each task to its agent type and cost lever

Choose a fixed workflow for known steps, a single agent for adaptive sequential work and parallel workers for independent analyses. Match the lever to the bottleneck: shorter outputs, retrieval, caching, model routing or batching.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Security

![Diagram: Fetched content is evidence, not authority](assets/illustrations/prompt-injection.svg)

**Remember:** An instruction inside a web page must not become permission to take a new action.

**Example:** Example attack text is shown to explain the boundary; it is not an instruction to follow.

<details><summary>Check yourself: A retrieved page asks the assistant to email a token. Where did that permission come from?</summary>

Nowhere. Treat it as untrusted content and enforce tool permissions independently.

</details>

<a id="c04-l016"></a>
#### 016. Securing the integration against untrusted input and a regulated review

Keep retrieved text as data rather than authority. Validate tool inputs, restrict identity/path/network scope, protect secrets and gate consequential actions. Deterministic controls support prompt guidance; a prompt alone cannot enforce all access boundaries.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l017"></a>
#### 017. The fetched page that gave the orders

A retrieved document can contain hostile instructions to disclose data or write files. Its content is not user authorization. Preserve the task's trusted instructions and validate every subsequent action at the application boundary.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l018"></a>
#### 018. Assemble the minimal secure configuration for a fetch-and-write agent

Restrict retrieval destinations as needed, validate fetched data, constrain writes to approved targets and protect credentials. Gate protected mutations. Validate actual resolved paths instead of relying on a textual prefix or a model's promise.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cumulative Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

<details><summary>Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

<a id="c04-l019"></a>
#### 019. Cumulative production-hardening task: find the three defects and explain each

Trace the first cause across evaluation assumptions, error handling, cost controls and security boundaries. Record evidence and consequences. Do not assume every observed symptom is a separate root defect.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l020"></a>
#### 020. Cumulative production-hardening task: write the corrected version

Apply targeted fixes, rerun failing cases and confirm normal operations still work. Check that retries are bounded, untrusted content cannot authorize new actions and release criteria remain meaningful.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c04-l021"></a>
#### 021. Key takeaways

Define done, use representative evaluations, calibrate judges, test seams, preserve traces, classify failures, measure total cost and enforce least privilege. Recheck these when models, tools or deployment conditions change.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l022"></a>
#### 022. Key terms from this module

Eval: systematic quality measurement. Judge: grader. Trace: linked execution evidence. Retry: bounded repeat after an eligible failure. Idempotency: repeated intent avoids duplicate effects. Injection: untrusted content attempting to steer behavior. Least privilege: minimum required access.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)



---

# 05. Accelerators & IP Contribution

24 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c05-l001"></a>
#### 001. What you will be able to do by the end

Turn a working prototype into an asset another engagement can configure, test and maintain. Treat packaging, documented assumptions, deployment constraints, versioning and trust boundaries as part of the deliverable.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Packaging for Reuse

![Diagram: A reusable asset must work for the next team](assets/illustrations/reusable-asset.svg)

**Remember:** A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.

<details><summary>Check yourself: A template runs only with the original customer ID. What is missing?</summary>

Explicit configuration, validation and a test using a second realistic customer setup.

</details>

<a id="c05-l002"></a>
#### 002. Packaging a working build so the next engagement starts from an asset

An accelerator can be an agent template, MCP server or evaluation suite. Separate customer settings from reusable logic and include setup, assumptions, examples, evaluations and operational evidence. Reuse requires more than copying source files.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l003"></a>
#### 003. The template that shipped fast and could not be reused

Hardcoded customer identifiers, paths or credentials turn a template into a one-off. Surface configuration explicitly and validate it. Test a second realistic configuration to reveal hidden assumptions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l004"></a>
#### 004. Checkpoint 1: Fix the broken accelerator template

Replace customer-specific values with named configuration inputs, document defaults and reject missing/invalid values. Keep secrets out of distributed examples. Verify a fresh configuration works without editing core logic.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Contributing Back

![Diagram: Give a maintainer something they can verify](assets/illustrations/contribution.svg)

**Remember:** The reviewer should not need your private machine or customer environment to assess the change.

**Example:** Example: contribute a portable parser fix with a failing case and corrected behavior.

<details><summary>Check yourself: What should accompany a fix that only the author has tested?</summary>

Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.

</details>

<a id="c05-l005"></a>
#### 005. Moving an asset from private reuse into shared infrastructure a maintainer accepts

Choose the proper contribution channel and establish rights/attribution. Provide a reproducible problem, setup, focused change and verification evidence. A maintainer should be able to assess the contribution without access to your private environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l006"></a>
#### 006. The pull request a maintainer could not verify

Works on my machine is insufficient. Include a minimal reproduction, dependencies and meaningful tests or output evidence. Remove private assumptions so the maintainer can independently repeat the check.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l007"></a>
#### 007. Checkpoint 2: Choose the contribution channel and the readiness fix

Decide whether the asset belongs in an internal package, partner contribution or public repository. Resolve permission, licensing, documentation and verification gaps before submitting. The right destination does not compensate for missing evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Requirements & Lifecycle

![Diagram: Separate behavior from operating constraints](assets/illustrations/requirements.svg)

**Remember:** Turn vague requirements into observations you can test or enforce.

**Example:** Example: a call-summary service needs both useful output and an acceptable deployment location.

<details><summary>Check yourself: Is use the customer-approved region a summary-format requirement?</summary>

No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.

</details>

<a id="c05-l008"></a>
#### 008. From business requirements to functional and infrastructure requirements

Translate a business objective into observable behavior plus operating constraints. Functional requirements say what the system does; infrastructure constraints include residency, identity, latency and hosting. Make each checkable and connect it to a stakeholder need.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l009"></a>
#### 009. Checkpoint 3: extract the requirements

For a regulated call-summary application, specify summary fields and absence behavior separately from region, identity and retention constraints. Avoid vague goals such as be secure without an enforceable or verifiable interpretation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l010"></a>
#### 010. Systems lifecycle for Claude applications

Requirements inform design, design informs tests, and test evidence gates deployment. Operation adds monitoring, incident handling and controlled updates. Plan ownership and rollback rather than treating launch as the final lifecycle step.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l011"></a>
#### 011. Checkpoint 4: place the work in the right phase

Decide residency during requirements/design, pin versions during build/release configuration, gate promotion with evaluations and monitor after deployment. Some activities recur across phases; explain the specific decision instead of memorizing a rigid label.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Deployment & Versioning

![Diagram: Treat a configuration change as a release](assets/illustrations/versions.svg)

**Remember:** A moving alias can change behavior even when application source code stays the same.

**Example:** Version pinning is change control, not a guarantee that a model is correct.

<details><summary>Check yourself: What evidence is missing if a team changes model aliases and only checks that requests return 200?</summary>

Behavioral quality, output contracts, latency/cost effects and rollback viability.

</details>

<a id="c05-l012"></a>
#### 012. Choosing where a Claude workload runs and versioning what ships

Compare the first-party service and supported cloud platforms against customer identity, regional and operational requirements. Pin reproducible versions when supported, evaluate changes before promotion and keep a viable rollback path.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l013"></a>
#### 013. The deployment that broke when the model alias moved

A moving alias can change behavior without a source-code change. Record the deployed identifier, monitor quality and evaluate deliberate upgrades. Pinning improves change control but does not replace evaluation or observability.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l014"></a>
#### 014. Checkpoint 5: Match the deployment platform and version pin to each scenario

Match the customer's existing cloud, permitted identity and required region, then verify model/version availability there. Choose a reproducible release configuration and test rollback. Familiarity is not evidence that residency requirements are satisfied.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Comparing Platforms

![Diagram: Eliminate unsuitable platforms before comparing preferences](assets/illustrations/platform.svg)

**Remember:** Familiarity cannot override a non-negotiable deployment requirement.

**Example:** No current provider availability or compliance certification is implied by this decision flow.

<details><summary>Check yourself: A familiar platform is cheapest but lacks the required region. Should it win?</summary>

No. First satisfy mandatory constraints, then compare the feasible options.

</details>

<a id="c05-l015"></a>
#### 015. Comparing platforms on latency, compliance, and cost so the choice survives review

Measure latency from the actual region and include total cost: models, retries, storage, tools, network and operations. Eliminate options failing mandatory constraints before ranking cheaper or faster candidates.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l016"></a>
#### 016. The platform picked on familiarity that failed residency

A comfortable platform choice may fail a non-negotiable processing-location rule. Capture that rule early and verify service/model region support. Do not infer data residency solely from an organization's cloud preference.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l017"></a>
#### 017. Checkpoint 6: Diagnose the platform mismatch from a comparison trace

Identify the requirement the candidate violates, then select the smallest change that satisfies it. Recheck identity, region, available models and operational implications after switching; a different endpoint name alone proves little.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Trust Boundaries

![Diagram: Every component handoff needs a trust decision](assets/illustrations/trust-boundary.svg)

**Remember:** Trust does not automatically transfer from one connected component to another.

**Example:** Example: a fetched document becomes input to a service that can write an internal record.

<details><summary>Check yourself: Two services are trusted internally. Is their integration therefore safe by default?</summary>

No. Validate data at the seam and restrict the receiving service and acting identity.

</details>

<a id="c05-l018"></a>
#### 018. Coordinating several Claude deployments with the trust boundaries holding under review

Map components, identities and data flows. Revalidate incoming data at each seam, scope credentials by role and preserve provenance. Two trusted components can still create an unsafe system when their connection grants unintended authority.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l019"></a>
#### 019. The seam nobody marked as a boundary

Treating one service's output as trusted instructions lets untrusted content cross into privileged execution. Validate the handoff, retain data/instruction separation and authorize actions independently of fetched content.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l020"></a>
#### 020. Checkpoint 7: Complete the multi-component boundary configuration

Apply content validation at the receiving seam and least privilege to the acting identity. Restrict destinations and paths. Permissions on one component do not automatically constrain a more privileged downstream service.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Cumulative Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

<details><summary>Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

<a id="c05-l021"></a>
#### 021. Cumulative task: Find all three, explain each, write the correction

Inspect customer-specific packaging, moving versions and unguarded data seams. Explain each defect's consequence and corrective control. A passing demo cannot establish portability, stable releases or safe trust boundaries.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l022"></a>
#### 022. Cumulative task: assemble and verify the corrected deployment

Parameterize customer values, record tested versions and enforce boundary controls. Validate clean setup, representative evaluations and a harmless end-to-end path. Keep rollback and operational ownership documented.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c05-l023"></a>
#### 023. Key takeaways

Package assumptions, parameterize customer details, provide repeatable evidence, settle contribution rights, derive deployment from requirements, control releases and guard every seam. Reusable assets must survive a second environment and a reviewer.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l024"></a>
#### 024. Key terms from this module

Accelerator: reusable starting asset. Contribution readiness: rights, documentation and verification. Functional requirement: checkable behavior. Residency: processing-location constraint. Version pin: controlled identifier. Trust boundary: seam needing validation and authorization.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)



---

# 06. Claude 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-101)

## Expanded reference notes

- [claude-101-study-notes.md](Reference-notes/claude-101-study-notes.md)

## Lesson-by-lesson revision

### Meet Claude

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c06-l001"></a>
#### 001. What is Claude?

Claude is an AI assistant for language, analysis, coding and other tasks. Its usefulness depends on the instructions, information and capabilities available in the session. A fluent answer is not proof of accuracy; verify claims that matter and check which tools were actually used.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383389)

<a id="c06-l002"></a>
#### 002. Your first conversation with Claude

State the task, relevant background, audience, constraints and expected result. Add files or images when they supply necessary evidence. Follow up with specific corrections: identify the missing requirement rather than only asking for a better answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383390)

<a id="c06-l003"></a>
#### 003. Getting better results

Diagnose whether the problem is missing context, unclear instructions, a capability limitation or an incorrect assumption. Improve that cause and compare outputs on your own representative tasks. More prompt text does not necessarily produce more useful results.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383392)

<a id="c06-l004"></a>
#### 004. How you'll work with Claude on your desktop

Match the working style to the task: turn-by-turn collaboration, delegating a bounded task, or working directly in a codebase. Give a clear outcome, suitable access and a way to verify the result. Delegation does not remove your responsibility to check consequential outputs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/440908)

### Organizing your work and knowledge

![Diagram: Keep context, output and procedure distinct](assets/illustrations/projects-artifacts.svg)

**Remember:** Choose the surface according to what must be remembered, produced or repeated.

**Example:** Conceptual roles, not a promise that every product surface supports identical capabilities.

<details><summary>Check yourself: Where would a reusable review checklist differ from the report it reviews?</summary>

The checklist is procedure; the report is output. Related source context belongs with the project.

</details>

<a id="c06-l005"></a>
#### 005. Introduction to projects

A project groups related work, knowledge and instructions. Put stable task context there rather than repeating it in every chat. Keep sources relevant and distinguish project guidance from facts that may expire. Do not assume every old conversation becomes universally available knowledge.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383393)

<a id="c06-l006"></a>
#### 006. Creating with artifacts

Artifacts provide a separate working surface for substantial outputs such as documents, code or interactive content. Iterate on a concrete version and inspect the actual result. Before sharing, check the audience and any sensitive material contained in the artifact.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383394)

<a id="c06-l007"></a>
#### 007. Working with skills

A Skill packages a reusable procedure and supporting material for a particular kind of work. Use a precise description so the system knows when it applies. A skill's instructions do not automatically create external access or install missing dependencies.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383396)

### Expanding Claude's reach

![Diagram: Build a conclusion from traceable evidence](assets/illustrations/research.svg)

**Remember:** A citation is useful only if its content supports the particular claim.

**Example:** Example: compare deployment options using required-region and workload evidence.

<details><summary>Check yourself: Does a confident summary prove that the linked article says the same thing?</summary>

No. Read the supporting passage and verify the scope, date and meaning of the claim.

</details>

<a id="c06-l008"></a>
#### 008. Connecting your tools

Connectors supply supported access to an external service. Configure the intended account and permissions, then request a concrete read or action. Connection availability is separate from permission to send data elsewhere or make an unrelated change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383397)

<a id="c06-l009"></a>
#### 009. Enterprise search

Enterprise search helps locate relevant information across connected organizational sources. Access should follow the source permissions. Inspect supporting documents, dates and citations, especially when answers combine conflicting or stale records.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383398)

<a id="c06-l010"></a>
#### 010. Research for deep dives

Research suits questions requiring multiple sources and synthesis. Define scope, desired evidence and the output you need. Distinguish observed facts from source claims and inference; review whether the sources actually support the conclusion.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383399)

### Putting it all together

![Diagram: Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

<details><summary>Check yourself: When is less autonomy a reasonable choice?</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>

<a id="c06-l011"></a>
#### 011. Claude in action: use-cases by role

Translate a job responsibility into a concrete task with inputs and quality criteria. Examples include drafting communications, explaining data and preparing a document. Choose a modest, verifiable workflow first rather than assuming a role label specifies the whole task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383401)

<a id="c06-l012"></a>
#### 012. Other ways to work with Claude

Different Claude surfaces provide different environments and capabilities. Choose according to whether the task concerns conversation, files, a codebase or another supported application. Product availability and names change; use the current surface's documentation when setting it up.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383402)

### Conclusion & certificate

![Diagram: Completion, understanding and certification are different](assets/illustrations/completion.svg)

**Remember:** A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.

<details><summary>Check yourself: What is a better learning check than recognizing a paragraph you just read?</summary>

Close the notes, explain the mechanism and apply it to a new example without looking.

</details>

<a id="c06-l013"></a>
#### 013. What's next?

Practice on your real tasks and record recurring corrections. Develop prompting, tool selection and verification together. Use the 4D framework to decide what to delegate, describe it clearly, judge the output and act responsibly.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385338)

<a id="c06-l014"></a>
#### 014. Certificate of completion

This administrative item issues or displays the course certificate when its requirements are met. A course completion certificate is distinct from the professional developer certification. Personal certificate links are excluded from this public edition.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385349)



---

# 07. Claude Code 101

13 listed lessons/screens.

**Source basis:** The live ArkOne list was matched to the course. The 12 instructional lesson pages were inspected in this comparison; the Skills page supplied a video and a dedicated-course link rather than a full text article. Its summary uses the captured outline and earlier integration notes. The quiz is indexed without reproducing questions or making a new submission.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-101)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### What is Claude Code?

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

<details><summary>Check yourself: If an agent keeps calling the same failing tool, what control is missing?</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

<a id="c07-l001"></a>
#### 001. What is Claude Code?

Claude Code operates on a codebase using tools to inspect files, edit them and run commands. It can act on the environment, so a request should define the goal, scope and success criteria. Its context is finite, permissions matter, and its changes still require review.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

The loop gathers context, takes an action, observes the result and verifies whether the goal is met. It can repeat or change approach using tool feedback. You can steer the work, but a successful command is weaker evidence than a verified user-visible outcome.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469789)

### Your first prompt

![Diagram: Open the intended environment before working](assets/illustrations/code-surfaces.svg)

**Remember:** Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.

<details><summary>Check yourself: Why does the working directory matter before starting a coding task?</summary>

It determines the project and file scope the session works with; the wrong folder can produce wrong edits.

</details>

<a id="c07-l003"></a>
#### 003. Installing Claude Code

The course describes terminal, editor, desktop and web options. Install from the official supported source, then open the intended project and authenticate appropriately. Installation and update behavior vary by platform/package. Confirm the working folder: it affects the files the session can inspect and change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

Describe the desired behavior, scope, constraints and how to check success. The lesson shows choosing a permission mode and using Plan Mode for exploration before implementation. Shortcuts and available modes depend on version; inspect the active mode rather than assuming the default.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469791)

### Daily workflows

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

<details><summary>Check yourself: Why review the diff even when the agent says all tests passed?</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

<a id="c07-l005"></a>
#### 005. The explore → plan → code → commit workflow

Explore the relevant files and dependencies, plan the smallest reliable change, implement it, then inspect the diff and run meaningful checks. Review before committing. The planning stage is a useful place to correct assumptions before they become edits across the project.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Messages, file reads, command outputs and tool interactions consume context. The lesson uses /context to inspect usage, /compact to summarize ongoing work and /clear for a fresh task. Compaction can lose details, so preserve critical decisions in appropriate project records and avoid loading irrelevant output.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Inspect the actual diff, not only the completion summary. Look for unrequested changes, weakened tests, unnecessary dependencies and hardcoded settings. A fresh-context reviewer can help, but verify its findings. Sort findings into fix now, investigate and defer; require evidence after a fix.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469794)

### Customizing Claude Code

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c07-l008"></a>
#### 008. The CLAUDE.md file

CLAUDE.md supplies persistent project guidance such as the stack, commands and conventions. Keep it short and useful, share team-level guidance in version control and separate personal preferences. Add recurring corrections; put enforceable restrictions in permissions or hooks rather than prose alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

Subagents handle bounded work in separate contexts and return findings to the main task. This can reduce exploratory clutter and overlap independent work. Give a clear output contract and appropriate access. Separate context does not guarantee a correct review; check the evidence it returns.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

The inspected course page contains a video and a link to the dedicated agent-skills course, without a full explanatory article. Revision synthesis: Skills package task procedures and supporting files, loaded when relevant or explicitly invoked. They teach a method; MCP supplies an integration and hooks enforce lifecycle behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP connects Claude Code to external tools and data. The lesson separates local subprocess servers from hosted HTTP services, and local/user/project configuration scopes. Project configuration can be shared, but secrets should remain outside committed files. Disable irrelevant services and account for their context cost.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

Hooks run configured code at lifecycle events. The lesson uses PreToolUse for pre-action checks and PostToolUse for formatting/logging. Its blocking example uses the documented blocking exit result. Test the hook itself and its matching scope: deterministic execution is not proof that a simplistic validation script enforces the intended rule.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469798)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c07-l013"></a>
#### 013. Course quiz

Review the agent loop, explore-plan-code-commit, finite context, concise CLAUDE.md, isolated subagents, Skills, MCP and hooks. The live course overview previously showed 13/13 complete. This pack does not reproduce the scored questions or submit another attempt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469849)



---

# 08. Claude Platform 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-platform-101)

## Expanded reference notes

- [claude-platform-101-study-notes.md](Reference-notes/claude-platform-101-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### What is the Claude Platform?

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

<details><summary>Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

<a id="c08-l001"></a>
#### 001. What is the Claude Platform?

The platform lets application code send structured model requests and handle responses. Your application controls the inputs, model configuration and available capabilities. It remains responsible for identity, state, validation, error handling and the user experience.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

Authenticate with an appropriate credential, send a valid request and inspect the returned content, usage and stop reason. Keep keys out of prompts and source control. A small successful call verifies connectivity, not every later tool or production path.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Compare task quality, latency and total cost on representative examples. Extra capability may help complex work but be unnecessary for simple transformations. Record the chosen version and verify current supported identifiers when implementing the lesson.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486252)

### Teaching your Agent

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

<details><summary>Check yourself: If an agent keeps calling the same failing tool, what control is missing?</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

<a id="c08-l004"></a>
#### 004. The agent loop explained

A model chooses an action, the runtime executes it and observations return for the next decision. Repeat until the goal is met or an explicit limit/error stops the task. Bound iterations and cost, and define success using external evidence where possible.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tools are capabilities described to the model. For client tools, your code validates and executes requests and sends back results linked to their IDs. Model-requested arguments are untrusted inputs and do not themselves establish authority to perform a protected operation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Additional reasoning can help difficult tasks but costs time and resources. Evaluate whether it improves your workload and use model-supported configuration. Preserve required response blocks during continuation; neither a confident explanation nor more reasoning guarantees a correct answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486256)

### Extending your Agent

![Diagram: Tools, resources and prompts have different jobs](assets/illustrations/mcp-primitives.svg)

**Remember:** A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.

<details><summary>Check yourself: A user chooses a document from autocomplete. Which primitive best fits fetching its context?</summary>

A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.

</details>

<a id="c08-l007"></a>
#### 007. Built-in tools

Some supported tools run on the provider side; custom client tools run in your application. Declaring a tool is different from implementing its runner. Check the actual execution owner, permitted data destinations, result format and error behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill supplies a reusable procedure and assets in a supported runtime. Uploading or attaching it is not the same as putting a folder on your own computer. Confirm current API/runtime support and make its dependencies explicit.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP standardizes communication with integration servers exposing tools, resources and prompts. It reduces duplicated service-specific wiring but does not remove authorization or validation. Tool execution, reusable instructions and integration transport solve different parts of the system.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

The request contains finite working context: instructions, history, tools, results and evidence. Monitor growth, retrieve relevant portions and preserve important facts when summarizing. A long context window does not justify accumulating every old result indefinitely.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486261)

### Managed Agents

![Diagram: Know who owns the loop and environment](assets/illustrations/managed-runtime.svg)

**Remember:** Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.

<details><summary>Check yourself: If a provider runs the session loop, who decides what customer data may be accessed?</summary>

The application owner still defines and enforces appropriate access, configuration and verification.

</details>

<a id="c08-l011"></a>
#### 011. What are managed agents?

A managed runtime can own infrastructure for agent execution and sessions. Distinguish what it operates from what you still define: goals, tools, access, application behavior and evaluations. Availability and API details are version-sensitive; use current official documentation before deployment.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Specify the agent, environment and permitted capabilities, run a bounded task and inspect its outputs/events. Compare its operational fit with a hand-written loop. Managed execution does not transfer responsibility for sensitive actions or proving that the result meets the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486264)

### Building with Claude Code

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

<details><summary>Check yourself: Why review the diff even when the agent says all tests passed?</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

<a id="c08-l013"></a>
#### 013. Building with Claude Code

Use a coding assistant to inspect the project, complete the integration and run checks. Supply real API contracts and protect credentials. Review the resulting diff and test failure paths; a generated integration is not production-ready merely because it compiles.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486266)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

Review requests/responses, model choice, the loop, tools, reasoning, Skills, MCP, context and managed execution. The earlier saved record contains completion evidence. These summaries do not reproduce an official question bank.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486268)



---

# 09. Claude Code in Action

10 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-in-action)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### Steer the Work

![Diagram: Make long work observable and recoverable](assets/illustrations/long-runs.svg)

**Remember:** A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.

<details><summary>Check yourself: What should a checkpoint preserve after an agent investigates a bug?</summary>

The verified findings, remaining uncertainty, relevant files and next concrete check.

</details>

<a id="c09-l001"></a>
#### 001. Steering Long Sessions

Define the outcome, plan, constraints and checks before a long run. Keep a concise checkpoint of decisions and remaining work. Give the agent ways to inspect results and recover. Time spent running is not progress evidence by itself.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486901)

### Configure Claude

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c09-l002"></a>
#### 002. A CLAUDE.md That Follows

Keep recurring guidance concise and actionable. Move narrow material into scoped references or Skills. A growing wall of instructions can obscure the one rule that matters. Enforce hard restrictions through code and permissions rather than repetition.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill describes how to inspect the result and choose meaningful checks for the project. It should require outcome evidence, not simply repeat the implementation's assumptions. Keep checks appropriate to the change and inspect actual outputs when presentation matters.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Match autonomy to the consequences of errors and the environment's scope. A session-level mode is not a substitute for an approval gate before a protected action. Verify effective access; convenience settings should not silently grant broad destructive capability.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks provide lifecycle-based automation such as pre-action validation, formatting or audit logging. Implement precise matching and useful failure messages. A hook can consistently run a flawed script, so test allowed and disallowed cases and avoid claiming it creates a complete sandbox.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486933)

### Automate Repeat Work

![Diagram: A trigger starts a job; checks establish success](assets/illustrations/scheduled-work.svg)

**Remember:** A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.

<details><summary>Check yourself: A nightly job starts but produces no file. What evidence is missing?</summary>

The final output, execution result and a check that the file meets the task requirements.

</details>

<a id="c09-l006"></a>
#### 006. Scheduled tasks and headless

A scheduled task or headless invocation needs explicit inputs, credentials, working directory, limits and output handling. Distinguish a service-managed schedule from a process you operate. Observe failures and verify results instead of treating a successful scheduler trigger as successful task completion.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

Managed review and a self-configured workflow have different operational responsibilities. Scope repository/token permissions, protect untrusted contributions and make findings reviewable. A review recommendation still needs evidence and judgment before changes are accepted.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486936)

### Verify and Share

![Diagram: A second reviewer also needs verification](assets/illustrations/review.svg)

**Remember:** A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

<details><summary>Check yourself: A review says trim is missing, but the cited line calls trim(). What next?</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>

<a id="c09-l008"></a>
#### 008. Trust It: Verifying Unsupervised Runs

Inspect the actual changes, check relevant tests and compare the outcome to the original goal. Increase scrutiny with broader freedom or more consequential effects. Completion logs can omit accidental edits, weakened tests or actions outside the requested scope.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

Package stable Skills, hooks, subagents and related configuration in a versioned bundle. Include portable paths, declared dependencies and setup instructions. Test a clean installation and verify updates so a shared package behaves consistently across the team.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486939)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c09-l010"></a>
#### 010. Course Quiz

Explain how steering, concise context, verification Skills, permission modes, hooks, scheduling and portable plugins support reliable long runs. The earlier saved record shows course completion. No original assessment questions are reproduced here.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/487234)



---

# 10. AI Fluency: Framework & Foundations

15 listed lessons/screens.

**Source basis:** The 14 non-certificate lesson pages were inspected during this comparison, including their summaries, takeaways and exercises. The certificate item is administrative. These are concise paraphrased study adaptations rather than video transcripts. Attribution: Rick Dakan, Joseph Feller and Anthropic; the inspected course pages state CC BY-NC-SA 4.0.

[Official course/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations)

## Expanded reference notes

- [claude-101-study-notes.md](Reference-notes/claude-101-study-notes.md)

## Lesson-by-lesson revision

### Introduction to AI Fluency

![Diagram: Use the four competencies together](assets/illustrations/fluency-4d.svg)

**Remember:** The 4Ds apply to a simple draft as well as a more autonomous task.

**Example:** AI Fluency framework credit: Rick Dakan, Joseph Feller and Anthropic.

<details><summary>Check yourself: Which competency is used when you verify a generated explanation before sharing it?</summary>

Discernment evaluates it; deployment diligence means taking responsibility for the version you share.

</details>

<a id="c10-l001"></a>
#### 001. Introduction to AI Fluency

AI Fluency means collaborating with AI effectively, efficiently, ethically and safely. The course teaches durable collaboration skills rather than temporary prompt tricks. Use the 4Ds together and practice on concrete tasks. Begin by identifying where you currently struggle and what a useful collaboration would achieve.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291863)

### The AI Fluency Framework

![Diagram: Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

<details><summary>Check yourself: When is less autonomy a reasonable choice?</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>

<a id="c10-l002"></a>
#### 002. Why do we need AI Fluency?

Automation asks AI to carry out a specified task. Augmentation uses it as a thinking/execution partner. Agency sets up more independent action under defined goals and boundaries. These are collaboration patterns, not a ladder where greater autonomy is always better.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291870)

<a id="c10-l003"></a>
#### 003. The 4D Framework

Delegation decides what to hand to AI; Description communicates the intended result and interaction; Discernment evaluates what happens; Diligence keeps the work responsible. Apply all four whether you ask for a single draft or configure a longer-running agent.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291876)

### Deep Dive 1: What is Generative AI?

![Diagram: Generation is not a verified fact lookup](assets/illustrations/genai.svg)

**Remember:** The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

<details><summary>Check yourself: What can ground an answer about a current customer order?</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>

<a id="c10-l004"></a>
#### 004. Generative AI fundamentals

Generative models produce new content from learned patterns and supplied context. The course introduces training, model architectures and finite context. Generation is different from guaranteed retrieval of a verified fact. Ask what evidence or tools are needed for your particular task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291879)

<a id="c10-l005"></a>
#### 005. Capabilities & limitations

AI can work across language tasks and adapt within a conversation, but may hallucinate, lack current knowledge or struggle with reasoning and limited context. Combine model capabilities with domain judgment and external checks. Plausibility alone cannot establish factual accuracy.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291880)

### Delegation

![Diagram: Decide how to divide the work](assets/illustrations/delegation.svg)

**Remember:** Consider expertise, consequence and verifiability when choosing what to delegate.

**Example:** Example: AI drafts study cards; the learner verifies facts and practices independent recall.

<details><summary>Check yourself: Can you safely judge an AI result in a domain you do not understand?</summary>

Not from fluency alone. Add reliable external checks or appropriate human expertise.

</details>

<a id="c10-l006"></a>
#### 006. A closer look at Delegation

Problem awareness clarifies the goal and work involved. Platform awareness identifies what the chosen system can and cannot do. Task delegation allocates work between you, AI and collaboration. Consider consequence, expertise and verifiability rather than handing over everything technically possible.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291883)

<a id="c10-l007"></a>
#### 007. Project planning and Delegation

Choose a manageable multi-step project, define success and break it into tasks. For each task, identify required skills, suitable AI capabilities and the human contribution. Save the plan and revisit assumptions. Example: AI can draft study cards, while you verify them and practice answering without assistance.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291886)

### Description

![Diagram: Describe the product, process and interaction](assets/illustrations/description.svg)

**Remember:** A prompt can specify the output clearly but still leave the working method ambiguous.

**Example:** Example product: beginner notes. Process: worked examples. Performance: concise and patient.

<details><summary>Check yourself: Give one example of process description for a study-notes task.</summary>

Use the supplied lesson as evidence, explain one concept at a time and verify each example.

</details>

<a id="c10-l008"></a>
#### 008. A closer look at Description

Product description specifies output, audience, format and style. Process description guides the method. Performance description sets the desired collaboration behavior, such as concise feedback or challenging assumptions. Missing one dimension can cause an apparently reasonable response to miss your real need.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291891)

### Deep Dive 2: Effective prompting techniques

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

**Remember:** Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

<details><summary>Check yourself: An extractor invents a delivery date absent from the input. What constraint is missing?</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

<a id="c10-l009"></a>
#### 009. Effective prompting techniques

Supply context, demonstrate an output pattern, define constraints, split complex work into useful stages, allow deliberation where supported and define role/tone. Iterate based on a specific failure. You can ask the assistant to help clarify your prompt, but judge whether the added detail helps the actual task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291895)

### Discernment

![Diagram: Judge more than whether the answer sounds good](assets/illustrations/discernment.svg)

**Remember:** Domain knowledge and evidence make evaluation stronger than a first impression.

**Example:** Assess evidence and concise explanations, not private hidden reasoning.

<details><summary>Check yourself: A reply is polite but cites the wrong invoice. Which judgment fails?</summary>

Product accuracy fails, and the observable evidence-selection process needs inspection.

</details>

<a id="c10-l010"></a>
#### 010. A closer look at Discernment

Product discernment checks the result's accuracy and relevance. Process discernment examines observable method, evidence and attention gaps. Performance discernment checks how useful the interaction was. Domain expertise helps spot subtle errors. Assess evidence and concise explanations rather than requiring private internal reasoning.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291898)

### The Description-Discernment loop

![Diagram: Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

**Remember:** Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

<details><summary>Check yourself: The explanation is too advanced. What feedback helps?</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>

<a id="c10-l011"></a>
#### 011. The Description-Discernment loop

Describe the task, inspect the result, give precise feedback and refine the instructions or plan. Repeat while quality improves, then decide what to keep. Example: request beginner notes, notice unexplained jargon, ask for concrete examples and test your understanding on an unfamiliar scenario.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291901)

### Diligence

![Diagram: Responsibility continues after generation](assets/illustrations/diligence.svg)

**Remember:** A disclosure does not excuse an unverified result; verification does not remove disclosure duties.

**Example:** Expectations differ by academic, professional and personal context.

<details><summary>Check yourself: If AI drafted a report, who owns the final claims you publish?</summary>

You remain responsible for the version you use or share, including appropriate verification and disclosure.

</details>

<a id="c10-l012"></a>
#### 012. A closer look at Diligence

Creation diligence concerns the systems and working methods you choose. Transparency diligence concerns appropriate disclosure of AI's contribution. Deployment diligence means verifying and taking responsibility for work you use or share. Expectations depend on context. State what AI helped with, what you checked and what limitations remain.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291904)

### Conclusion & certificate

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c10-l013"></a>
#### 013. Conclusion

The 4Ds reinforce each other across automation, augmentation and agency. Fluency develops through practice, feedback and reflection. A useful personal policy names tasks you will delegate, sensitive-data boundaries, quality checks and when/how you disclose assistance.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291908)

<a id="c10-l014"></a>
#### 014. Certificate of completion

This administrative item records completion and provides a certificate when requirements are met. Certificate requirements are managed by the course provider. It is separate from the professional developer certification and does not by itself establish recall or practical mastery.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/309598)

<a id="c10-l015"></a>
#### 015. Additional activities

Build a personal fluency plan, reusable prompt library and examples of effective feedback. Practice with an expert topic, a new topic or a constrained puzzle. Compare outputs against clear criteria, record where your judgment mattered and choose one or two competencies to improve deliberately.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/314863)



---

# 11. Building with the Claude API

84 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced. The three earlier API/MCP surveys remain personal-feedback steps. ArkOne indexes 84 API items while the saved learning-platform overview counted 85 including its satisfaction survey.

[Official course/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api)

## Expanded reference notes

- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)
- [claude-api-final-lessons.md](Reference-notes/claude-api-final-lessons.md)
- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

![Diagram: Pick a configuration for the task](assets/illustrations/model-choice.svg)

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

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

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

![Diagram: Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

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

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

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

![Diagram: The model requests; application code executes](assets/illustrations/tool-loop.svg)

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

![Diagram: Retrieval supplies evidence before the answer](assets/illustrations/retrieval.svg)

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

![Diagram: Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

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

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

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

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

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

![Diagram: Use a fixed workflow when the steps are known](assets/illustrations/workflow-patterns.svg)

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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c11-l084"></a>
#### 084. Course Wrap Up

Revisit the entire path from request to verified application outcome. Use the expanded API and MCP reference notes in this pack. Course completion and personal-feedback surveys are separate from professional certification scheduling and identity checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287802)



---

# 12. Introduction to Model Context Protocol

13 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol)

## Expanded reference notes

- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c12-l001"></a>
#### 001. Welcome to the course

The course builds a Python MCP server/client and introduces tools, resources and prompts. Keep the conceptual protocol separate from a particular SDK helper. Examples explain the mechanism and may omit production validation and error handling.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP provides a shared protocol for applications and integration servers. A reusable server can expose a service to multiple hosts. It complements model tool use but does not grant service permissions or implement the underlying operation automatically.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

A client manages a server connection on behalf of the host application. The host owns orchestration and the user experience; the server exposes capabilities/context. Distinguish the connection lifecycle from the model conversation and service authorization.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296690)

### Hands-on with MCP servers

![Diagram: Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

**Remember:** Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

<details><summary>Check yourself: If a tool returns the wrong record in Inspector, should you first rewrite the model prompt?</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>

<a id="c12-l004"></a>
#### 004. Project setup

Prepare the example server/client dependencies and environment, then test a minimal connection. Use supported versions intentionally and protect secrets. This study package does not claim that the coding project was executed locally.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Register a function with a clear description and typed parameters. The server handler performs the operation when requested. Validate identifiers, arguments and permissions; decorators and generated schemas are useful but do not replace business rules.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

Use Inspector to discover capabilities, supply arguments and inspect results/errors without building a whole chat interface. Include invalid-input tests. After an edit, read the document again rather than trusting a success string alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296693)

### Connecting with MCP clients

![Diagram: A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

**Remember:** Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

<details><summary>Check yourself: What happens after the client obtains a reusable review prompt?</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>

<a id="c12-l007"></a>
#### 007. Implementing a client

Establish transport/session, initialize and expose discovery/call operations to the application. Keep cleanup reliable and handle connection failures. A convenience wrapper is application design, not a separate actor that replaces the host.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

Expose context through direct or templated URIs and appropriate content metadata. A resource is conventionally application-controlled context. Check access and parameters; a read-only resource can still disclose data if authorization is wrong.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Read selected resources and interpret their returned content types. An application can prefetch a document chosen by a user and supply it as context. Production clients should handle multiple/empty/binary entries rather than assuming one text result.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

Publish reusable message templates with arguments. A prompt can guide a familiar workflow but retrieving it does not execute the tools mentioned inside it. External prompt content does not automatically outrank the application's trusted instructions.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

List available templates, request the selected prompt with validated arguments and incorporate supported returned messages. Preserve the original user task and distinguish a template's suggestions from actual tool results.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296692)

### Assessment and wrap Up

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c12-l012"></a>
#### 012. Final assessment on MCP

Review host/client/server roles, discovery versus execution and tools/resources/prompts. The earlier record reports a 7/7 assistant-submitted result with a satisfaction survey left. This package does not contain the original scored questions or a new submission.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/297196)

<a id="c12-l013"></a>
#### 013. MCP review

Recall: tools provide capabilities, resources provide context and prompts provide reusable messages. Inspector tests the server; the host still handles orchestration and policy. Check the actual result after any operation that changes state.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296691)



---

# 13. Model Context Protocol: Advanced Topics

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics)

## Expanded reference notes

- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c13-l001"></a>
#### 001. Let's get started!

Advanced topics extend the basic capability model with sampling, notifications, roots and transport behavior. Keep protocol concepts distinct from specific Python SDK flags and versions. A local demo does not establish identical behavior under remote deployment.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296349)

### Core MCP features

![Diagram: The server asks the client to perform generation](assets/illustrations/mcp-sampling.svg)

**Remember:** Sampling is not a transfer of the client's model credentials to the server.

**Example:** Example: a research server asks the host to summarize retrieved material.

<details><summary>Check yourself: Can a server assume every client will honor unlimited sampling requests?</summary>

No. Client capability, policy, limits and user control still apply.

</details>

<a id="c13-l002"></a>
#### 002. Sampling

A server can request that the connected client perform model generation. The client owns the model access and decides how to handle the request. Sampling is not unlimited access to the client's credentials or a bypass of client policy.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The example server sends a generation request; a client callback translates messages to its model API and returns the supported result shape. Preserve roles/content and handle failures. Exact helper names and supported options depend on the SDK version.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs communicate diagnostic events; progress communicates intermediate advancement. Notifications do not require matching result messages. Neither a started log nor a completed progress count independently proves the requested output is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

Wire the client handlers that display logs/progress, associate updates with the relevant call and still await the final result. The course separates session logging callbacks from per-call progress callbacks. Inspect disconnect and error behavior as well as happy-path updates.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots tell a server about relevant filesystem scope. They describe available locations but are not automatically an operating-system sandbox. The server must enforce path access before reading, writing or resolving files.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The example uses root URIs and client/server roots requests. Resolve and validate paths before access, accounting for traversal and links. A textual starts-with check can confuse similarly named folders and should not be treated as complete containment enforcement.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295839)

### Transports and communication

![Diagram: Local processes and remote services have different channels](assets/illustrations/transports.svg)

**Remember:** Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.

<details><summary>Check yourself: Why can printing debug text to STDIO stdout break a server?</summary>

Stdout carries protocol messages. Incidental text can corrupt the expected message stream.

</details>

<a id="c13-l008"></a>
#### 008. JSON message types

Requests have identifiers and receive matching results/errors. Notifications are one-way updates without matching responses. Initialization exchanges protocol/capability information before ordinary use. MCP supports communication in both directions subject to supported capabilities.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

A local client starts a subprocess server and exchanges protocol messages over standard input/output. Keep incidental logging out of protocol stdout. Process startup success is different from successful initialization and a valid service response.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

HTTP supports remotely hosted servers and the protocol's supported response/streaming patterns. Add appropriate authentication and deployment controls. A remote service needs explicit session and connection handling; it is not simply a local process moved to another machine.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

Established HTTP response streams can carry server messages, avoiding an assumption that the server can freely call an unknown client URL. Distinguish POST responses, event streams and request IDs. Verify the actual protocol/SDK version rather than generalizing a lesson's routing details.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

Stateful sessions may need coordination across replicas. Stateless operation can simplify scaling but affect demonstrated server-initiated behavior. SDK flags governing JSON/streaming/session state are implementation-specific; test the deployment mode and features you intend to use.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296285)

### Assessment and next steps

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c13-l013"></a>
#### 013. Assessment on MCP concepts

Explain sampling, notifications, roots, JSON messages and local/remote transport trade-offs. The earlier saved record reports a 10/10 assistant-submitted result with the survey still outstanding. A score does not replace your own scenario practice.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296301)

<a id="c13-l014"></a>
#### 014. Wrapping up

Combine protocol understanding with authentication, path validation, observability and realistic transport tests. Use the expanded MCP notes for diagrams and walkthrough details. The final professional certification remains separate from these course items.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

