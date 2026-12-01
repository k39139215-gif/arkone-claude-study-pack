# Illustrated topic guide

74 original diagrams for the saved study notes. Every course section has a topic diagram, and every listed lesson maps to a relevant visual.

[Open the illustrated reading guide](ILLUSTRATIONS.html)

## 01. MSO Foundations

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### A context window has competing uses

![A context window has competing uses](assets/illustrations/context-budget.svg)

Keep useful evidence and reserve room for the response. More history is not always better.

**Example:** Conceptual space allocation only. The segment widths are not real token counts or model limits.

**Check yourself:** If a tool returns an entire database dump, what part of the request gets crowded out?

<details><summary>Show the answer</summary>

Other useful context and response space. Retrieve the needed rows or fields instead.

</details>

### The same prompt can produce different wording

![The same prompt can produce different wording](assets/illustrations/sampling.svg)

Grade the required meaning and behavior; use exact text only when exact text is required.

**Example:** Example: summarize the same support ticket several times.

**Check yourself:** Two answers use different words but extract the same correct order ID. Must one fail?

<details><summary>Show the answer</summary>

Not for wording alone. Grade the required ID, schema and evidence, not incidental phrasing.

</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

**Check yourself:** The cheapest call needs five retries. Is it necessarily the cheapest workflow?

<details><summary>Show the answer</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

### Examples teach the output pattern

![Examples teach the output pattern](assets/illustrations/prompt-modes.svg)

Use examples to clarify the pattern and edge cases; every example also occupies context.

**Example:** Example: route tickets into billing, technical support or an explicit unknown category.

**Check yourself:** Why can three nearly identical easy examples fail on an ambiguous ticket?

<details><summary>Show the answer</summary>

They never demonstrate the ambiguous boundary. Add a representative edge case and its rule.

</details>

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

**Check yourself:** A valid response asks to use a tool. Should the application return it as the final answer?

<details><summary>Show the answer</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

**Check yourself:** The stream ends halfway through JSON arguments. Should the write tool run?

<details><summary>Show the answer</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 02. Production-Grade Prompting, Agents & Tool Use

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

**Check yourself:** An extractor invents a delivery date absent from the input. What constraint is missing?

<details><summary>Show the answer</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

**Check yourself:** Should a known order ID lookup automatically use the largest reasoning budget?

<details><summary>Show the answer</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

**Check yourself:** Where should an unauthorized record update be blocked?

<details><summary>Show the answer</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>

### A schema is an interface, not authorization

![A schema is an interface, not authorization](assets/illustrations/tool-schema.svg)

Good tool descriptions improve selection. Server-side checks decide whether a call may execute.

**Example:** Example argument: {"order_id":"ORD-42"}. Shape and permission are separate checks.

**Check yourself:** If order_id is valid JSON, does that prove the caller may read that order?

<details><summary>Show the answer</summary>

No. Schema validation checks shape. Authorization checks access to that particular record.

</details>

### Match every tool result to the right request

![Match every tool result to the right request](assets/illustrations/tool-messages.svg)

A result for call_8 cannot satisfy a pending request identified as call_7.

**Example:** Conceptual message-block order for a custom tool exchange; preserve required blocks unchanged.

**Check yourself:** Why can a successful tool execution still lead to an API validation failure?

<details><summary>Show the answer</summary>

The application may send the wrong role, block structure, ordering or matching ID.

</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

**Check yourself:** The stream ends halfway through JSON arguments. Should the write tool run?

<details><summary>Show the answer</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

**Check yourself:** What should happen to a final approved address that must survive a new session?

<details><summary>Show the answer</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

**Check yourself:** The cheapest call needs five retries. Is it necessarily the cheapest workflow?

<details><summary>Show the answer</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

**Check yourself:** If an agent keeps calling the same failing tool, what control is missing?

<details><summary>Show the answer</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

### Put the approval gate before the consequential action

![Put the approval gate before the consequential action](assets/illustrations/human-gate.svg)

Approval is useful before the effect happens, not after the system has already written.

**Example:** Example: propose an address update; authorize the specific change before writing it.

**Check yourself:** An agent asks permission after sending an email. Did the gate protect the send?

<details><summary>Show the answer</summary>

No. The review must occur before the send, with recipient and content visible.

</details>

### Choose where state belongs

![Choose where state belongs](assets/illustrations/memory-scope.svg)

A growing transcript is not a durable database.

**Example:** Example: a shopping assistant keeps the current comparison in context and approved preferences in storage.

**Check yourself:** Which scope suits a customer preference needed next week?

<details><summary>Show the answer</summary>

An authorized durable store. Load only the relevant record into future task context.

</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

**Check yourself:** Unit tests pass but the UI fails after parsing a result. Where do you inspect first?

<details><summary>Show the answer</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

### Match the input route to the workload

![Match the input route to the workload](assets/illustrations/batch-input.svg)

Batch processing and reusable file storage solve different problems.

**Example:** Verify supported formats, limits and pricing before choosing an actual API route.

**Check yourself:** Does putting 500 synchronous calls in a for-loop make them a provider batch job?

<details><summary>Show the answer</summary>

No. Use the supported batch facility and track each job/result when delayed completion fits.

</details>

### Choose the input representation that preserves evidence

![Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.

**Check yourself:** A scanned invoice total is blurry. Should you silently accept the guessed amount?

<details><summary>Show the answer</summary>

No. Improve the input or flag the uncertainty and verify the amount against readable evidence.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 03. Claude Code, MCP & Integration

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### Permission posture, runtime checks and approval work together

![Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

**Check yourself:** If edits are accepted automatically, should a production credential become readable?

<details><summary>Show the answer</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>

### Put the approval gate before the consequential action

![Put the approval gate before the consequential action](assets/illustrations/human-gate.svg)

Approval is useful before the effect happens, not after the system has already written.

**Example:** Example: propose an address update; authorize the specific change before writing it.

**Check yourself:** An agent asks permission after sending an email. Did the gate protect the send?

<details><summary>Show the answer</summary>

No. The review must occur before the send, with recipient and content visible.

</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

**Check yourself:** Where does an always-enforced production-path restriction belong?

<details><summary>Show the answer</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

**Check yourself:** Can an after-write log prevent a forbidden write that already happened?

<details><summary>Show the answer</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

**Check yourself:** Why is C:/Users/Alex/review.py a problem in a shared Skill?

<details><summary>Show the answer</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Local processes and remote services have different channels

![Local processes and remote services have different channels](assets/illustrations/transports.svg)

Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.

**Check yourself:** Why can printing debug text to STDIO stdout break a server?

<details><summary>Show the answer</summary>

Stdout carries protocol messages. Incidental text can corrupt the expected message stream.

</details>

### Keep identity and credentials separate from shared configuration

![Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

**Check yourself:** OAuth works in staging but not production. What environment-specific detail might differ?

<details><summary>Show the answer</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

**Check yourself:** Unit tests pass but the UI fails after parsing a result. Where do you inspect first?

<details><summary>Show the answer</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 04. Production Engineering, Evals & Security

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### Define success before improving a prompt

![Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

**Check yourself:** Why is a better-looking demo not enough to establish an improvement?

<details><summary>Show the answer</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>

### Choose a grader that can observe the requirement

![Choose a grader that can observe the requirement](assets/illustrations/grading.svg)

A model judge is a measurement tool. Compare its judgments to human-labeled cases.

**Example:** Example: grade parseability with code and summary usefulness with a reviewed rubric.

**Check yourself:** Which grader can reliably check whether an output is valid JSON with a required field?

<details><summary>Show the answer</summary>

A parser/schema check. An LLM opinion is unnecessary for that directly checkable property.

</details>

### Different tests expose different failures

![Different tests expose different failures](assets/illustrations/testing-levels.svg)

Passing pieces do not prove the seam or whole workflow works.

**Example:** Example: test the extractor, then its parser handoff, then the final displayed result.

**Check yourself:** A tool returns a field the UI does not understand. Which test can expose that handoff?

<details><summary>Show the answer</summary>

An integration test covering the actual tool-to-application contract; an end-to-end case can catch the user impact.

</details>

### Classify failures before retrying

![Classify failures before retrying](assets/illustrations/retry-policy.svg)

Blind retries can repeat a side effect. Idempotency and state checks matter for writes.

**Example:** Conceptual error classes. Actual retry behavior depends on the service and SDK.

**Check yourself:** A timeout occurs after submitting a payment-like action. Should you immediately submit it again?

<details><summary>Show the answer</summary>

No. Check whether the first operation took effect and use the service's idempotency mechanism.

</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

**Check yourself:** The cheapest call needs five retries. Is it necessarily the cheapest workflow?

<details><summary>Show the answer</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

### Parallel speed can increase total work

![Parallel speed can increase total work](assets/illustrations/cost-orchestration.svg)

Compare total cost and quality, not only the wall-clock time of one branch.

**Example:** Example: independent document reviews may parallelize; two edits to one file may conflict.

**Check yourself:** Two workers repeat the same research. What cost did parallelism introduce?

<details><summary>Show the answer</summary>

Duplicated tokens, tools and review work. Separate tasks clearly or use one bounded workflow.

</details>

### Fetched content is evidence, not authority

![Fetched content is evidence, not authority](assets/illustrations/prompt-injection.svg)

An instruction inside a web page must not become permission to take a new action.

**Example:** Example attack text is shown to explain the boundary; it is not an instruction to follow.

**Check yourself:** A retrieved page asks the assistant to email a token. Where did that permission come from?

<details><summary>Show the answer</summary>

Nowhere. Treat it as untrusted content and enforce tool permissions independently.

</details>

### Restrict what the acting identity can reach

![Restrict what the acting identity can reach](assets/illustrations/least-privilege.svg)

Capability should match the task, not every operation the service could perform.

**Example:** Example: an order lookup identity does not need deployment or billing-administration privileges.

**Check yourself:** Why is a read-only credential useful even when the prompt already says do not write?

<details><summary>Show the answer</summary>

The credential enforces a boundary outside model instructions, reducing possible unintended effects.

</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

**Check yourself:** Unit tests pass but the UI fails after parsing a result. Where do you inspect first?

<details><summary>Show the answer</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 05. Accelerators & IP Contribution

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### A reusable asset must work for the next team

![A reusable asset must work for the next team](assets/illustrations/reusable-asset.svg)

A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.

**Check yourself:** A template runs only with the original customer ID. What is missing?

<details><summary>Show the answer</summary>

Explicit configuration, validation and a test using a second realistic customer setup.

</details>

### Give a maintainer something they can verify

![Give a maintainer something they can verify](assets/illustrations/contribution.svg)

The reviewer should not need your private machine or customer environment to assess the change.

**Example:** Example: contribute a portable parser fix with a failing case and corrected behavior.

**Check yourself:** What should accompany a fix that only the author has tested?

<details><summary>Show the answer</summary>

Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.

</details>

### Separate behavior from operating constraints

![Separate behavior from operating constraints](assets/illustrations/requirements.svg)

Turn vague requirements into observations you can test or enforce.

**Example:** Example: a call-summary service needs both useful output and an acceptable deployment location.

**Check yourself:** Is use the customer-approved region a summary-format requirement?

<details><summary>Show the answer</summary>

No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.

</details>

### Carry evidence through the application lifecycle

![Carry evidence through the application lifecycle](assets/illustrations/lifecycle.svg)

Deployment begins operations; it does not end responsibility for the system.

**Example:** Example: promote a tested support agent only after its quality and access controls pass.

**Check yourself:** Where should rollback and monitoring ownership be considered?

<details><summary>Show the answer</summary>

Before launch, as part of design and release preparation, then exercised during operation.

</details>

### Treat a configuration change as a release

![Treat a configuration change as a release](assets/illustrations/versions.svg)

A moving alias can change behavior even when application source code stays the same.

**Example:** Version pinning is change control, not a guarantee that a model is correct.

**Check yourself:** What evidence is missing if a team changes model aliases and only checks that requests return 200?

<details><summary>Show the answer</summary>

Behavioral quality, output contracts, latency/cost effects and rollback viability.

</details>

### Eliminate unsuitable platforms before comparing preferences

![Eliminate unsuitable platforms before comparing preferences](assets/illustrations/platform.svg)

Familiarity cannot override a non-negotiable deployment requirement.

**Example:** No current provider availability or compliance certification is implied by this decision flow.

**Check yourself:** A familiar platform is cheapest but lacks the required region. Should it win?

<details><summary>Show the answer</summary>

No. First satisfy mandatory constraints, then compare the feasible options.

</details>

### Every component handoff needs a trust decision

![Every component handoff needs a trust decision](assets/illustrations/trust-boundary.svg)

Trust does not automatically transfer from one connected component to another.

**Example:** Example: a fetched document becomes input to a service that can write an internal record.

**Check yourself:** Two services are trusted internally. Is their integration therefore safe by default?

<details><summary>Show the answer</summary>

No. Validate data at the seam and restrict the receiving service and acting identity.

</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

**Check yourself:** Unit tests pass but the UI fails after parsing a result. Where do you inspect first?

<details><summary>Show the answer</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 06. Claude 101

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### Generation is not a verified fact lookup

![Generation is not a verified fact lookup](assets/illustrations/genai.svg)

The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

**Check yourself:** What can ground an answer about a current customer order?

<details><summary>Show the answer</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

**Check yourself:** The explanation is too advanced. What feedback helps?

<details><summary>Show the answer</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>

### Keep context, output and procedure distinct

![Keep context, output and procedure distinct](assets/illustrations/projects-artifacts.svg)

Choose the surface according to what must be remembered, produced or repeated.

**Example:** Conceptual roles, not a promise that every product surface supports identical capabilities.

**Check yourself:** Where would a reusable review checklist differ from the report it reviews?

<details><summary>Show the answer</summary>

The checklist is procedure; the report is output. Related source context belongs with the project.

</details>

### Build a conclusion from traceable evidence

![Build a conclusion from traceable evidence](assets/illustrations/research.svg)

A citation is useful only if its content supports the particular claim.

**Example:** Example: compare deployment options using required-region and workload evidence.

**Check yourself:** Does a confident summary prove that the linked article says the same thing?

<details><summary>Show the answer</summary>

No. Read the supporting passage and verify the scope, date and meaning of the claim.

</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Autonomy changes the shape of collaboration

![Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

**Check yourself:** When is less autonomy a reasonable choice?

<details><summary>Show the answer</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>

### Completion, understanding and certification are different

![Completion, understanding and certification are different](assets/illustrations/completion.svg)

A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.

**Check yourself:** What is a better learning check than recognizing a paragraph you just read?

<details><summary>Show the answer</summary>

Close the notes, explain the mechanism and apply it to a new example without looking.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 07. Claude Code 101

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

**Check yourself:** If an agent keeps calling the same failing tool, what control is missing?

<details><summary>Show the answer</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

### Open the intended environment before working

![Open the intended environment before working](assets/illustrations/code-surfaces.svg)

Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.

**Check yourself:** Why does the working directory matter before starting a coding task?

<details><summary>Show the answer</summary>

It determines the project and file scope the session works with; the wrong folder can produce wrong edits.

</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

**Check yourself:** An extractor invents a delivery date absent from the input. What constraint is missing?

<details><summary>Show the answer</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

**Check yourself:** Why review the diff even when the agent says all tests passed?

<details><summary>Show the answer</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

**Check yourself:** What should happen to a final approved address that must survive a new session?

<details><summary>Show the answer</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>

### A second reviewer also needs verification

![A second reviewer also needs verification](assets/illustrations/review.svg)

A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

**Check yourself:** A review says trim is missing, but the cited line calls trim(). What next?

<details><summary>Show the answer</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

**Check yourself:** Where does an always-enforced production-path restriction belong?

<details><summary>Show the answer</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

### Isolate work, then return only the useful result

![Isolate work, then return only the useful result](assets/illustrations/subagents.svg)

Separate context helps concentration; shared files can still create conflicts.

**Example:** Do not assume a worker inherits every rule, permission or Skill; configure what it needs.

**Check yourself:** Should two workers freely edit the same configuration file at the same time?

<details><summary>Show the answer</summary>

No. Assign non-overlapping ownership or coordinate the writes and recheck the final state.

</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

**Check yourself:** Why is C:/Users/Alex/review.py a problem in a shared Skill?

<details><summary>Show the answer</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

**Check yourself:** Can an after-write log prevent a forbidden write that already happened?

<details><summary>Show the answer</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 08. Claude Platform 101

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

**Check yourself:** A valid response asks to use a tool. Should the application return it as the final answer?

<details><summary>Show the answer</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

**Check yourself:** The cheapest call needs five retries. Is it necessarily the cheapest workflow?

<details><summary>Show the answer</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

**Check yourself:** If an agent keeps calling the same failing tool, what control is missing?

<details><summary>Show the answer</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

**Check yourself:** Where should an unauthorized record update be blocked?

<details><summary>Show the answer</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

**Check yourself:** Should a known order ID lookup automatically use the largest reasoning budget?

<details><summary>Show the answer</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>

### Tools, resources and prompts have different jobs

![Tools, resources and prompts have different jobs](assets/illustrations/mcp-primitives.svg)

A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.

**Check yourself:** A user chooses a document from autocomplete. Which primitive best fits fetching its context?

<details><summary>Show the answer</summary>

A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.

</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

**Check yourself:** Why is C:/Users/Alex/review.py a problem in a shared Skill?

<details><summary>Show the answer</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

**Check yourself:** What should happen to a final approved address that must survive a new session?

<details><summary>Show the answer</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>

### Know who owns the loop and environment

![Know who owns the loop and environment](assets/illustrations/managed-runtime.svg)

Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.

**Check yourself:** If a provider runs the session loop, who decides what customer data may be accessed?

<details><summary>Show the answer</summary>

The application owner still defines and enforces appropriate access, configuration and verification.

</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

**Check yourself:** Why review the diff even when the agent says all tests passed?

<details><summary>Show the answer</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 09. Claude Code in Action

### Make long work observable and recoverable

![Make long work observable and recoverable](assets/illustrations/long-runs.svg)

A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.

**Check yourself:** What should a checkpoint preserve after an agent investigates a bug?

<details><summary>Show the answer</summary>

The verified findings, remaining uncertainty, relevant files and next concrete check.

</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

**Check yourself:** Where does an always-enforced production-path restriction belong?

<details><summary>Show the answer</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

### A second reviewer also needs verification

![A second reviewer also needs verification](assets/illustrations/review.svg)

A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

**Check yourself:** A review says trim is missing, but the cited line calls trim(). What next?

<details><summary>Show the answer</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>

### Permission posture, runtime checks and approval work together

![Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

**Check yourself:** If edits are accepted automatically, should a production credential become readable?

<details><summary>Show the answer</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

**Check yourself:** Can an after-write log prevent a forbidden write that already happened?

<details><summary>Show the answer</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>

### A trigger starts a job; checks establish success

![A trigger starts a job; checks establish success](assets/illustrations/scheduled-work.svg)

A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.

**Check yourself:** A nightly job starts but produces no file. What evidence is missing?

<details><summary>Show the answer</summary>

The final output, execution result and a check that the file meets the task requirements.

</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

**Check yourself:** Why is C:/Users/Alex/review.py a problem in a shared Skill?

<details><summary>Show the answer</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 10. AI Fluency: Framework & Foundations

### Use the four competencies together

![Use the four competencies together](assets/illustrations/fluency-4d.svg)

The 4Ds apply to a simple draft as well as a more autonomous task.

**Example:** AI Fluency framework credit: Rick Dakan, Joseph Feller and Anthropic.

**Check yourself:** Which competency is used when you verify a generated explanation before sharing it?

<details><summary>Show the answer</summary>

Discernment evaluates it; deployment diligence means taking responsibility for the version you share.

</details>

### Autonomy changes the shape of collaboration

![Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

**Check yourself:** When is less autonomy a reasonable choice?

<details><summary>Show the answer</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>

### Generation is not a verified fact lookup

![Generation is not a verified fact lookup](assets/illustrations/genai.svg)

The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

**Check yourself:** What can ground an answer about a current customer order?

<details><summary>Show the answer</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>

### Decide how to divide the work

![Decide how to divide the work](assets/illustrations/delegation.svg)

Consider expertise, consequence and verifiability when choosing what to delegate.

**Example:** Example: AI drafts study cards; the learner verifies facts and practices independent recall.

**Check yourself:** Can you safely judge an AI result in a domain you do not understand?

<details><summary>Show the answer</summary>

Not from fluency alone. Add reliable external checks or appropriate human expertise.

</details>

### Describe the product, process and interaction

![Describe the product, process and interaction](assets/illustrations/description.svg)

A prompt can specify the output clearly but still leave the working method ambiguous.

**Example:** Example product: beginner notes. Process: worked examples. Performance: concise and patient.

**Check yourself:** Give one example of process description for a study-notes task.

<details><summary>Show the answer</summary>

Use the supplied lesson as evidence, explain one concept at a time and verify each example.

</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

**Check yourself:** An extractor invents a delivery date absent from the input. What constraint is missing?

<details><summary>Show the answer</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

### Judge more than whether the answer sounds good

![Judge more than whether the answer sounds good](assets/illustrations/discernment.svg)

Domain knowledge and evidence make evaluation stronger than a first impression.

**Example:** Assess evidence and concise explanations, not private hidden reasoning.

**Check yourself:** A reply is polite but cites the wrong invoice. Which judgment fails?

<details><summary>Show the answer</summary>

Product accuracy fails, and the observable evidence-selection process needs inspection.

</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

**Check yourself:** The explanation is too advanced. What feedback helps?

<details><summary>Show the answer</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>

### Responsibility continues after generation

![Responsibility continues after generation](assets/illustrations/diligence.svg)

A disclosure does not excuse an unverified result; verification does not remove disclosure duties.

**Example:** Expectations differ by academic, professional and personal context.

**Check yourself:** If AI drafted a report, who owns the final claims you publish?

<details><summary>Show the answer</summary>

You remain responsible for the version you use or share, including appropriate verification and disclosure.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

### Completion, understanding and certification are different

![Completion, understanding and certification are different](assets/illustrations/completion.svg)

A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.

**Check yourself:** What is a better learning check than recognizing a paragraph you just read?

<details><summary>Show the answer</summary>

Close the notes, explain the mechanism and apply it to a new example without looking.

</details>

## 11. Building with the Claude API

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

**Check yourself:** A support assistant replies fluently but never checks the order. Is the task complete?

<details><summary>Show the answer</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

**Check yourself:** The cheapest call needs five retries. Is it necessarily the cheapest workflow?

<details><summary>Show the answer</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

**Check yourself:** A valid response asks to use a tool. Should the application return it as the final answer?

<details><summary>Show the answer</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

### Keep identity and credentials separate from shared configuration

![Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

**Check yourself:** OAuth works in staging but not production. What environment-specific detail might differ?

<details><summary>Show the answer</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

**Check yourself:** The explanation is too advanced. What feedback helps?

<details><summary>Show the answer</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

**Check yourself:** An extractor invents a delivery date absent from the input. What constraint is missing?

<details><summary>Show the answer</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

### The same prompt can produce different wording

![The same prompt can produce different wording](assets/illustrations/sampling.svg)

Grade the required meaning and behavior; use exact text only when exact text is required.

**Example:** Example: summarize the same support ticket several times.

**Check yourself:** Two answers use different words but extract the same correct order ID. Must one fail?

<details><summary>Show the answer</summary>

Not for wording alone. Grade the required ID, schema and evidence, not incidental phrasing.

</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

**Check yourself:** The stream ends halfway through JSON arguments. Should the write tool run?

<details><summary>Show the answer</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>

### Parseability and factual support are separate checks

![Parseability and factual support are separate checks](assets/illustrations/structured-output.svg)

Valid JSON can still contain the wrong value. Validate the content as well as the shape.

**Example:** Example output: {"order_id":"ORD-42","delivery_date":null}.

**Check yourself:** An object has a string date, but the source never gave a date. Does it pass?

<details><summary>Show the answer</summary>

It may pass a simple type check, but it fails the evidence rule. Use the specified missing-data value.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

### Define success before improving a prompt

![Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

**Check yourself:** Why is a better-looking demo not enough to establish an improvement?

<details><summary>Show the answer</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>

### Choose a grader that can observe the requirement

![Choose a grader that can observe the requirement](assets/illustrations/grading.svg)

A model judge is a measurement tool. Compare its judgments to human-labeled cases.

**Example:** Example: grade parseability with code and summary usefulness with a reviewed rubric.

**Check yourself:** Which grader can reliably check whether an output is valid JSON with a required field?

<details><summary>Show the answer</summary>

A parser/schema check. An LLM opinion is unnecessary for that directly checkable property.

</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

**Check yourself:** Where should an unauthorized record update be blocked?

<details><summary>Show the answer</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>

### A schema is an interface, not authorization

![A schema is an interface, not authorization](assets/illustrations/tool-schema.svg)

Good tool descriptions improve selection. Server-side checks decide whether a call may execute.

**Example:** Example argument: {"order_id":"ORD-42"}. Shape and permission are separate checks.

**Check yourself:** If order_id is valid JSON, does that prove the caller may read that order?

<details><summary>Show the answer</summary>

No. Schema validation checks shape. Authorization checks access to that particular record.

</details>

### Match every tool result to the right request

![Match every tool result to the right request](assets/illustrations/tool-messages.svg)

A result for call_8 cannot satisfy a pending request identified as call_7.

**Example:** Conceptual message-block order for a custom tool exchange; preserve required blocks unchanged.

**Check yourself:** Why can a successful tool execution still lead to an API validation failure?

<details><summary>Show the answer</summary>

The application may send the wrong role, block structure, ordering or matching ID.

</details>

### Retrieval supplies evidence before the answer

![Retrieval supplies evidence before the answer](assets/illustrations/retrieval.svg)

Inspect retrieval separately from generation: a correct answer needs the right evidence.

**Example:** Example: find the relevant refund-policy section before answering a refund question.

**Check yourself:** What if the generator never receives the passage containing the answer?

<details><summary>Show the answer</summary>

A better prompt alone may not solve it. Fix document preparation or retrieval and verify the passage returned.

</details>

### Chunk by useful meaning, not only length

![Chunk by useful meaning, not only length](assets/illustrations/chunking.svg)

Evaluate chunking with real questions; there is no universally perfect chunk size.

**Example:** Example: keep a refund exception with the policy condition that limits it.

**Check yourself:** Why might a sentence saying it is permitted be unsafe to retrieve alone?

<details><summary>Show the answer</summary>

The missing earlier condition may say only after manager approval. Preserve the needed context.

</details>

### Meaning and exact words retrieve different clues

![Meaning and exact words retrieve different clues](assets/illustrations/hybrid-search.svg)

Hybrid retrieval can improve coverage, but still needs relevance evaluation.

**Example:** Example: combine an exact error code match with a paraphrased troubleshooting description.

**Check yourself:** Which path is likely useful for an exact product code such as XR-42?

<details><summary>Show the answer</summary>

Lexical matching is useful for exact identifiers; semantic search may help the surrounding question.

</details>

### Choose the input representation that preserves evidence

![Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.

**Check yourself:** A scanned invoice total is blurry. Should you silently accept the guessed amount?

<details><summary>Show the answer</summary>

No. Improve the input or flag the uncertainty and verify the amount against readable evidence.

</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

**Check yourself:** Should a known order ID lookup automatically use the largest reasoning budget?

<details><summary>Show the answer</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>

### A citation connects one claim to supporting evidence

![A citation connects one claim to supporting evidence](assets/illustrations/citations.svg)

Citing a real document does not make every claim about it correct.

**Example:** Example: cite the exact refund exception rather than an unrelated policy paragraph.

**Check yourself:** The linked source discusses shipping, but the answer claims a refund right. Is the citation sufficient?

<details><summary>Show the answer</summary>

No. The cited passage must support the refund claim and its conditions.

</details>

### Reuse a stable prefix, not a saved final answer

![Reuse a stable prefix, not a saved final answer](assets/illustrations/prompt-cache.svg)

Caching and durable memory are different. Cache eligibility and lifetime are service-specific.

**Example:** Conceptual reuse only; verify the provider's current caching conditions and accounting.

**Check yourself:** Does a cached prefix mean the application can skip checking the new answer?

<details><summary>Show the answer</summary>

No. The model still produces a new result that needs the appropriate validation.

</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Test a capability before adding the full agent

![Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

**Check yourself:** If a tool returns the wrong record in Inspector, should you first rewrite the model prompt?

<details><summary>Show the answer</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>

### A resource supplies context; a prompt supplies messages

![A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

**Check yourself:** What happens after the client obtains a reusable review prompt?

<details><summary>Show the answer</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

**Check yourself:** Why review the diff even when the agent says all tests passed?

<details><summary>Show the answer</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

### Use a fixed workflow when the steps are known

![Use a fixed workflow when the steps are known](assets/illustrations/workflow-patterns.svg)

Use adaptive agents when the next useful step depends on observation and cannot be fixed ahead.

**Example:** Example chain: extract fields, validate them, then format a report.

**Check yourself:** Three independent documents need the same summary. Which fixed pattern may fit?

<details><summary>Show the answer</summary>

Parallelization may fit if the calls are independent and the total resource cost is acceptable.

</details>

## 12. Introduction to Model Context Protocol

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### Test a capability before adding the full agent

![Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

**Check yourself:** If a tool returns the wrong record in Inspector, should you first rewrite the model prompt?

<details><summary>Show the answer</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>

### A resource supplies context; a prompt supplies messages

![A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

**Check yourself:** What happens after the client obtains a reusable review prompt?

<details><summary>Show the answer</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

## 13. Model Context Protocol: Advanced Topics

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

**Check yourself:** Does connecting an MCP server automatically authorize every exposed write tool?

<details><summary>Show the answer</summary>

No. The host and server must enforce the intended access and action rules.

</details>

### The server asks the client to perform generation

![The server asks the client to perform generation](assets/illustrations/mcp-sampling.svg)

Sampling is not a transfer of the client's model credentials to the server.

**Example:** Example: a research server asks the host to summarize retrieved material.

**Check yourself:** Can a server assume every client will honor unlimited sampling requests?

<details><summary>Show the answer</summary>

No. Client capability, policy, limits and user control still apply.

</details>

### Intermediate updates are not the final result

![Intermediate updates are not the final result](assets/illustrations/notifications.svg)

A progress count reaching its total is weaker evidence than a verified final output.

**Example:** Example: document conversion emits updates while the client waits for the completed file.

**Check yourself:** A log says export started, but the connection ends. Is the export verified?

<details><summary>Show the answer</summary>

No. Inspect the actual final result or saved file and handle the uncertain state.

</details>

### Scope description needs actual path enforcement

![Scope description needs actual path enforcement](assets/illustrations/roots.svg)

Roots alone are not an operating-system sandbox.

**Example:** Account for traversal and links in the real filesystem and deployment environment.

**Check yourself:** Why can a text-prefix check confuse /work/data with /work/database-private?

<details><summary>Show the answer</summary>

Similar text is not directory containment. Resolve paths and check the actual allowed boundary.

</details>

### Local processes and remote services have different channels

![Local processes and remote services have different channels](assets/illustrations/transports.svg)

Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.

**Check yourself:** Why can printing debug text to STDIO stdout break a server?

<details><summary>Show the answer</summary>

Stdout carries protocol messages. Incidental text can corrupt the expected message stream.

</details>

### Requests expect a result; notifications do not

![Requests expect a result; notifications do not](assets/illustrations/json-rpc.svg)

Initialize and negotiate supported capabilities before ordinary protocol operations.

**Example:** Conceptual MCP message roles. Use the supported protocol version for exact structures.

**Check yourself:** Should every progress notification receive its own normal result message?

<details><summary>Show the answer</summary>

No. Notifications differ from requests and do not require a matching result.

</details>

### Session state must survive the deployment design

![Session state must survive the deployment design](assets/illustrations/http-state.svg)

Session flags, streaming responses and supported features depend on the implementation.

**Example:** Example: a load balancer routes consecutive requests to two server instances.

**Check yourself:** A follow-up request reaches a different instance that lacks prior state. What can fail?

<details><summary>Show the answer</summary>

Session continuity or server-to-client communication. Coordinate state or design/test stateless operation.

</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

**Check yourself:** You remember the phrase tool loop. What practical question tests the concept?

<details><summary>Show the answer</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
