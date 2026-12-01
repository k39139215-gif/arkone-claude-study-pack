# 04. Production Engineering, Evals & Security

22 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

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

![Diagram: Define success before improving a prompt](../assets/illustrations/eval-workflow.svg)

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

![Diagram: Different tests expose different failures](../assets/illustrations/testing-levels.svg)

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

![Diagram: Classify failures before retrying](../assets/illustrations/retry-policy.svg)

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

![Diagram: Parallel speed can increase total work](../assets/illustrations/cost-orchestration.svg)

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

![Diagram: Fetched content is evidence, not authority](../assets/illustrations/prompt-injection.svg)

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

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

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

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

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

