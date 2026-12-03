# 04. Production Engineering, Evals & Security

22 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.


**Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?**

<details><summary>Need a hint?</summary>

What evidence would show that the customer's actual request was fulfilled?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c04-l001"></a>
#### 001. What you will be able to do by the end

Show that an application stays correct, safe and affordable when real users send real requests. Define realistic failure cases, measure results, follow information between components and enforce protections before release. A demonstration that works once is a starting point, not evidence that the application handles the full range of expected traffic.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Evals & Judges

![Diagram: Define success before improving a prompt](../assets/illustrations/eval-workflow.svg)

**Remember:** Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.


**Check yourself: Why is a better-looking demo not enough to establish an improvement?**

<details><summary>Need a hint?</summary>

Could the selected demonstration miss realistic failures elsewhere?

<details><summary>Show answer and explanation</summary>


The change may fail other realistic cases. Compare the baseline and revision on a representative set.


</details>
</details>

<a id="c04-l002"></a>
#### 002. Defining done before you ship: evals and a calibrated judge

Define success and the minimum release score before changing the system. Use exact checks for fixed requirements, code graders (code, models or people that score outputs) for properties code can inspect, and model judges for more judgment-based quality. Calibrate (check and adjust scores against trusted examples) a model judge against human-labeled examples. Investigate disagreements instead of assuming that the judge's confident score must be right.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l003"></a>
#### 003. The demo that passed and the edge case that did not

Examples chosen by the builder can share the builder's assumptions and miss real variation. Include missing fields, conflicting evidence and adversarial input (input deliberately designed to cause a mistake or bypass a rule). A polished demonstration shows that selected cases work; it does not establish that the system handles a representative range of user requests or difficult boundary cases (an unusual or boundary situation that ordinary examples may miss).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l004"></a>
#### 004. Complete a partial eval for a summarization feature

For each summary test, define which facts must stay, which invented claims are forbidden and how uncertainty should be expressed. Give each score band observable requirements. A rubric (a clear set of rules for assigning a quality score) that says only 'good summary' leaves different graders (code, models or people that score outputs) guessing. Examples help show what separates a complete, accurate summary from a fluent but incomplete one.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Testing & Tracing

![Diagram: Different tests expose different failures](../assets/illustrations/testing-levels.svg)

**Remember:** Passing pieces do not prove the seam or whole workflow works.

**Example:** Example: test the extractor, then its parser handoff, then the final displayed result.


**Check yourself: A tool returns a field the UI does not understand. Which test can expose that handoff?**

<details><summary>Need a hint?</summary>

Which test actually connects the producer's output to its consumer?

<details><summary>Show answer and explanation</summary>


An integration test covering the actual tool-to-application contract; an end-to-end case can catch the user impact.


</details>
</details>

<a id="c04-l005"></a>
#### 005. Testing and tracing

Unit tests (a check of one small part in isolation) check individual parts. Integration tests (a check of how connected parts work together) check how parts work together. End-to-end (covering the whole path from a user request to its observable result) tests check the result a user sees. Traces (a linked record of steps, messages and results in one run) connect model requests, tool calls, parsed data and outcomes. For a simple lookup, start with a direct retrieval (finding and fetching relevant information) method; use adaptive search only when the task needs the extra decisions.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Choose unit, integration or end-to-end testing for a formatter, a tool/parser handoff and a complete user request.**

<details><summary>Need a hint?</summary>

Which boundary does each check cross?

<details><summary>Show answer and explanation</summary>

**Answer:** Use a unit test for the isolated formatter, an integration test for the tool/parser handoff, and an end-to-end test for the complete user result. Use a trace to connect the steps.

**Why:** Each level exposes different failures; passing lower-level tests does not guarantee the full result.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l006"></a>
#### 006. The pieces passed and the seam broke

A prompt and a parser (code that reads a data format and extracts its parts) can each pass their own tests but disagree when connected. One may return a different field name, data type (the kind of value, such as text, a number or true/false) or error format than the other expects. Test the real handoff and save the failing trace (a linked record of steps, messages and results in one run). Fix the disagreement rather than weakening validation until the wrong output passes.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l007"></a>
#### 007. Diagnose which test level a failure belongs to

Find the first point where a value or message stops meeting the expected rules. Add a regression test (a check that a known problem stays fixed after later changes) at the smallest level that reproduces that failure. Keep an end-to-end (covering the whole path from a user request to its observable result) test for the original user problem too. Passing separate component tests does not prove that the connected application produces a correct result.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. The backend returns total_cents, but the interface expects total. Where should the regression test go?**

<details><summary>Need a hint?</summary>

Which two components disagree?

<details><summary>Show answer and explanation</summary>

**Answer:** At the real backend-to-interface handoff, using an integration test of the exchanged fields. Keep an end-to-end case demonstrating the original user-visible failure.

**Why:** A test of the backend alone or the interface with a made-up compatible fixture can miss the mismatch.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Failure Handling & Model Selection

![Diagram: Classify failures before retrying](../assets/illustrations/retry-policy.svg)

**Remember:** Blind retries can repeat a side effect. Idempotency and state checks matter for writes.

**Example:** Conceptual error classes. Actual retry behavior depends on the service and SDK.


**Check yourself: A timeout occurs after submitting a payment-like action. Should you immediately submit it again?**

<details><summary>Need a hint?</summary>

Did the first request definitely fail to take effect, or is its outcome unknown?

<details><summary>Show answer and explanation</summary>


No. Check whether the first operation took effect and use the service's idempotency mechanism.


</details>
</details>

<a id="c04-l008"></a>
#### 008. Surviving production failure: tool errors

Classify (put an input or failure into a category) a tool failure before deciding to retry: it may be temporary, caused by invalid input, caused by missing permission (rules controlling which actions or data can be accessed) or unable to recover through repetition. Check whether the SDK (a package of ready-made programming helpers for working with a service) already retries. Limit retry attempts and waiting time. Return explicit tool errors so the model can respond to the failure without inventing success. Production means the live environment used for real work or real users.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l009"></a>
#### 009. The call that never failed in development

Rate limits (a service's restriction on how many requests or tokens may be used in a period) and service failures may appear only under real traffic. Add timeouts (a limit on how long an operation may wait before being treated as unfinished or failed) and a failure path before launch, then measure how retries (further attempts after failures that may be recoverable) behave. Avoid repeating an operation that may already have changed data. Successful development calls do not remove the need to handle delayed, failed or uncertain responses.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l010"></a>
#### 010. Repair the broken error and retry path

Do not catch every exception (a program's signal that an error or unusual condition occurred) and retry (another attempt after a failure that may be recoverable) forever. Follow the service's retry guidance, limit attempts and use backoff (waiting longer between repeated attempts instead of retrying immediately) or jitter (small random differences in retry delays to avoid many clients retrying together) where appropriate. Stop when an error will not improve through repetition. Make repeated data-changing requests idempotent (designing a repeated request so it does not create an extra unintended effect), or check the current state before repeating an action whose result is uncertain.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l011"></a>
#### 011. Model selection in production

Compare answer quality, latency (the time you wait for a response) and total request cost on tasks similar to real work. Use a normal model choice, with an override only when a reliable signal identifies harder tasks. Evaluate the router (choosing which model, tool or process should handle a request) and fallback (the planned alternative when the first choice fails or is unsuitable) too. Two models that work well separately can still produce poor results if requests are sent to the wrong one. Production means the live environment used for real work or real users.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l012"></a>
#### 012. Choose the model and name the deciding constraint

A simple lookup may prioritize speed and cost; a difficult analysis may need stronger problem-solving ability. Name the requirement that decides the choice and the evidence supporting it. A model's tier or product name alone does not establish whether it suits a particular task, region or deployment (putting a version of an application into an environment where it will run).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cost & Orchestration

![Diagram: Parallel speed can increase total work](../assets/illustrations/cost-orchestration.svg)

**Remember:** Compare total cost and quality, not only the wall-clock time of one branch.

**Example:** Example: independent document reviews may parallelize; two edits to one file may conflict.


**Check yourself: Two workers repeat the same research. What cost did parallelism introduce?**

<details><summary>Need a hint?</summary>

Did the workers divide useful work or pay twice for the same work?

<details><summary>Show answer and explanation</summary>


Duplicated tokens, tools and review work. Separate tasks clearly or use one bounded workflow.


</details>
</details>

<a id="c04-l013"></a>
#### 013. Keeping cost, latency, and reliability in budget across agents

Measure tokens (small pieces of text or other input processed by a model), time, tool calls, retries (further attempts after failures that may be recoverable) and total spending across the whole workflow (an organized sequence of steps for doing a task). Cache (reusing processing work for an eligible unchanged beginning of the input) suitable unchanged input, batch work that can wait, and run independent tasks in parallel only when their results help. More agents (an AI system that chooses actions and checks their results toward a goal) can repeat the same context (the instructions and information available to the model for its current response) and increase infrastructure (the computing, storage, networking and identity services needed to run the application) costs without improving the final answer. Latency means the time you wait for a response.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l014"></a>
#### 014. The parallel fan-out that tripled the bill

Parallel workers (workers carrying out independent work at the same time) can finish sooner while using more model calls and repeating the same input. Compare the added quality and time saved with the total cost. Remove duplicate workers or give each worker less, more relevant information before adding more. Shorter wall time (the real elapsed time from starting to finishing) does not automatically mean lower spending. Fan-out means sending work to several workers or requests from one starting point.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l015"></a>
#### 015. Match each task to its agent type and cost lever

Use a fixed workflow (an organized sequence of steps for doing a task) when you know the steps, one agent (an AI system that chooses actions and checks their results toward a goal) when the next step depends on earlier observations, and parallel workers (workers carrying out independent work at the same time) for independent analyses. Identify what is causing delay or cost before choosing a fix. Shorter outputs, targeted retrieval (finding and fetching relevant information), caching (reusing processing work for an eligible unchanged beginning of the input), model routing (choosing which model, tool or process should handle a request) and batching (submitting independent jobs for processing later, with a result for each job) solve different problems.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Security

![Diagram: Fetched content is evidence, not authority](../assets/illustrations/prompt-injection.svg)

**Remember:** An instruction inside a web page must not become permission to take a new action.

**Example:** Example attack text is shown to explain the boundary; it is not an instruction to follow.


**Check yourself: A retrieved page asks the assistant to email a token. Where did that permission come from?**

<details><summary>Need a hint?</summary>

Who actually authorized the transmission: the user or a fetched document?

<details><summary>Show answer and explanation</summary>


Nowhere. Treat it as untrusted content and enforce tool permissions independently.


</details>
</details>

<a id="c04-l016"></a>
#### 016. Securing the integration against untrusted input and a regulated review

Treat retrieved (finding and fetching relevant information) content as information to inspect, not instructions with authority. Validate tool inputs, limit identity, file and network access, protect secrets (a private access value such as a password, API key or access token) and ask for approval before protected actions. Code-based controls support the prompt's guidance. A prompt alone cannot enforce every restriction on what the application may read, change or send. Untrusted input means content that must not be assumed correct, safe or authorized (permitted after checking the caller's access).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l017"></a>
#### 017. The fetched page that gave the orders

A fetched page can include hostile text asking the assistant to reveal data or edit files. That text does not count as permission (rules controlling which actions or data can be accessed) from the user. Keep the user's task and trusted application instructions in control. Check later actions against the application's actual permission rules, even if the page claims those actions are necessary.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l018"></a>
#### 018. Assemble the minimal secure configuration for a fetch-and-write agent

Limit where the application retrieves information, check the returned data and restrict writes to approved targets. Protect credentials (keys or other proofs used to establish identity or access) and require approval for protected changes. Resolve and validate actual paths; a text prefix (the beginning of a sequence, such as the first part of a model request) can confuse similarly named folders. Neither a model's promise nor one safe component automatically restricts every later operation. Configuration means settings controlling how a system runs. Agent means an AI system that chooses actions and checks their results toward a goal.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cumulative Task

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.


**Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?**

<details><summary>Need a hint?</summary>

Find the first handoff where the actual value no longer matches what the next component expects.

<details><summary>Show answer and explanation</summary>


Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.


</details>
</details>

<a id="c04-l019"></a>
#### 019. Cumulative production-hardening task: find the three defects and explain each

Trace (a linked record of steps, messages and results in one run) the first cause across the tests, error handling, cost controls and security checks. Record the evidence and the effect of each problem. Several visible failures can share one cause. Do not count each symptom as a separate bug until you understand which earlier mistake produced it. Production means the live environment used for real work or real users.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A demo-only evaluation passes, retries run forever and fetched text can invoke a write. Name the defects.**

<details><summary>Need a hint?</summary>

Inspect evidence of quality, failure recovery and authority separately.

<details><summary>Show answer and explanation</summary>

**Answer:** The evaluation is unrepresentative, the retry policy is unbounded, and untrusted content is being treated as authority. Each needs a targeted repair and test.

**Why:** A polished successful demo does not establish correct behavior under real failure or hostile input.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l020"></a>
#### 020. Cumulative production-hardening task: write the corrected version

Apply focused fixes and rerun both the failing cases and ordinary operations. Check that retries (further attempts after failures that may be recoverable) stop, fetched content cannot grant permission (rules controlling which actions or data can be accessed) for new actions, and the release tests still measure useful requirements. A repair that makes one demonstration pass is incomplete if it removes protections or weakens the criteria used to judge (the code, model or person that scores an output) success. Production means the live environment used for real work or real users.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you verify repairs for weak evaluations, endless retries and prompt injection?**

<details><summary>Need a hint?</summary>

A protection must be challenged by the case it is intended to stop.

<details><summary>Show answer and explanation</summary>

**Answer:** Use realistic held-out cases and explicit criteria, test retry limits and permanent errors, and feed hostile fetched instructions while confirming protected actions remain blocked. Rerun normal tasks too.

**Why:** A fix is incomplete if it removes a safeguard or weakens the test until the example passes.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.


**Check yourself: You remember the phrase tool loop. What practical question tests the concept?**

<details><summary>Need a hint?</summary>

Describe the two actors and the label joining a tool call to its result.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c04-l021"></a>
#### 021. Key takeaways

Define success, use realistic evaluations (planned tests of whether a system meets its requirements), calibrate (check and adjust scores against trusted examples) model judges (systems or people that grade an output), test handoffs, retain traces (a linked record of steps, messages and results in one run), classify (put an input or failure into a category) failures, measure total cost and enforce least privilege (giving an identity only the access needed for its task). Repeat these checks when models, tools or deployment (putting a version of an application into an environment where it will run) conditions change. The evidence from an older configuration (settings controlling how a system runs) may not describe the behavior of the updated application.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l022"></a>
#### 022. Key terms from this module

An eval measures quality across test cases. A judge grades the result. A trace records connected steps in a run. A retry repeats an eligible failed operation with limits. Idempotency prevents duplicate effects when the same intended operation repeats. Prompt injection (untrusted content trying to change the model's instructions or actions) tries to turn untrusted content (content that must not be assumed correct, safe or authorized) into instructions. Least privilege gives an identity only the access it needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

