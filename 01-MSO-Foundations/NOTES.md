# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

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

![Diagram: A context window has competing uses](../assets/illustrations/context-budget.svg)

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

![Diagram: Pick a configuration for the task](../assets/illustrations/model-choice.svg)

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

![Diagram: Examples teach the output pattern](../assets/illustrations/prompt-modes.svg)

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

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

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

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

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

