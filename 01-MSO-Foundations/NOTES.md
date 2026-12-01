# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

<a id="c01-l001"></a>
#### 001. What you will be able to do by the end

Learn to predict how tokens, context, sampling, model choice, examples and request patterns affect a Claude application. Describe the mechanism behind a result instead of memorizing a configuration name.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### How LLMs Behave

<a id="c01-l002"></a>
#### 002. How LLMs behave: tokens, context, sampling, non-determinism

Tokens are processing units, not necessarily words. Instructions, history, tool definitions/results and the response compete for a finite context budget. Sampling causes output variation; grade required behavior rather than incidental wording. Inspect whether the output stopped normally or was truncated.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Models & Reasoning

<a id="c01-l003"></a>
#### 003. Model options and reasoning modes

Model choice balances quality, latency and cost. Extra reasoning is a separate decision and may add resource use without helping a simple task. Compare candidates on representative cases. Verify current identifiers and supported reasoning settings before implementing course examples.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Prompting Modes

<a id="c01-l004"></a>
#### 004. Prompting modes: zero-shot, one-shot, multi-shot

Zero-shot gives instructions without demonstrations. One-shot gives one example; multi-shot provides several. Examples clarify format and ambiguous cases but cost tokens. Conflicting examples or examples covering only easy inputs can teach an unintended pattern.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Technical Substrate

<a id="c01-l005"></a>
#### 005. The technical substrate: SDKs, REST, streaming, async

REST sends structured HTTP requests; SDKs wrap request construction and response handling. Streaming delivers incremental events. Async overlaps waiting, while a batch facility schedules independent jobs for later results. A sequential loop of ordinary requests is not automatically batch processing.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Module Wrap-up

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

