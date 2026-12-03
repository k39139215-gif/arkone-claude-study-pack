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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c04-l001"></a>
#### 001. What you will be able to do by the end

Production engineering concerns what happens when an application handles real work repeatedly. A demonstration may show one successful response, while real use introduces missing information, unavailable services, unexpected inputs, and many requests at once. The engineering task is to define acceptable behaviour under those conditions and gather evidence that the system meets it.

Imagine a document assistant that summarizes three sample files correctly. Before release, test a file with a missing page, conflicting dates, and text that tries to change the assistant's instructions. Also consider what the user sees if retrieval times out. Correctness, safe access, response time, and cost are connected parts of the same experience.

This module develops the checks around model behaviour: evaluations, software tests, traces, error handling, cost measurements, and enforced security boundaries. Learn to explain which failure each check can detect. One successful run is useful evidence, but it cannot establish behaviour across the range of inputs and operating conditions the application is expected to handle.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Evals & Judges

![Diagram: Define success before improving a prompt](../assets/illustrations/eval-workflow.svg)

**Remember:** Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.


**Is one better-looking demonstration enough evidence to release a change?**

**Situation:** You revise a prompt and choose three examples where the new answer reads better. You have not checked ordinary traffic, missing information or difficult inputs. An evaluation is a planned test of whether the system meets its requirements.

**Your task:** Explain what evidence is still missing before you claim a broad improvement. Describe how to compare the old and new versions fairly.

<details><summary>Need a hint?</summary>

Who selected the examples, and which possible failures could that selection miss? Use the same meaningful criteria for both versions.

<details><summary>Show answer and explanation</summary>


The change may fail other realistic cases. Compare the baseline and revision on a representative set.


</details>
</details>

<a id="c04-l002"></a>
#### 002. Defining done before you ship: evals and a calibrated judge

An evaluation, often shortened to eval, measures an application's quality across defined test cases. Decide what success means before changing the system. Otherwise, it is easy to choose a convenient score after seeing the result. A release threshold states the minimum evidence needed to move a version into use, including any failures that are unacceptable regardless of average score.

Different requirements need different graders. Code can check that an output contains required fields or an allowed label. A model judge may help assess whether a summary captures the important meaning. Give that judge an explicit rubric, meaning observable grading rules, rather than a broad instruction to reward a 'good' answer.

Calibration compares the judge with examples graded by people using the same criteria. Investigate disagreements and adjust unclear rules. A confident model score is still a judgment, not ground truth. Preserve representative examples and report what the evaluation actually covers so the release decision does not rest on an unexplained number.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l003"></a>
#### 003. The demo that passed and the edge case that did not

A demonstration usually contains a small selection of examples. Builders know what their system expects, so their examples can unintentionally avoid difficult inputs. An edge case is an input near a limit or a decision boundary, such as a missing field, an unusually long record, or evidence that supports two competing conclusions.

Suppose a summarizer works on clean meeting transcripts where every speaker and date is explicit. A real transcript may contain corrections, unfinished sentences, or a date mentioned only as 'next Friday.' Testing those cases reveals whether the application preserves uncertainty or invents a specific answer. The polished examples alone cannot answer that question.

Build evaluation cases from realistic variation as well as known failures. Include conflicting evidence and hostile input when those can occur in the application. Keep some cases separate from prompt development so repeated tuning does not merely teach the examples. Describe the limits of the evidence instead of treating an attractive demo as proof of broad reliability.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l004"></a>
#### 004. Complete a partial eval for a summarization feature

A summarization evaluation needs to define what the summary must preserve. Shorter text is not automatically a better summary. Identify essential facts, prohibited inventions, and how uncertainty should appear. These requirements depend on the task: a call summary may need the customer's request, agreed next action, owner, and deadline without adding a promise nobody made.

For a hypothetical transcript, the customer asks for a refund and the employee says the request needs review. An inaccurate summary might say the refund was approved. A useful rubric distinguishes that serious change in meaning from a minor wording difference. It also states how to score an omitted deadline when no deadline appears in the source.

Write score bands with observable differences, then supply examples showing why each band applies. Check factual accuracy and required coverage separately where useful. A fluent response can still omit the decisive fact. Completing the partial eval means making the scoring repeatable enough that another reviewer can understand and apply the same expectations.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Testing & Tracing

![Diagram: Different tests expose different failures](../assets/illustrations/testing-levels.svg)

**Remember:** Passing pieces do not prove the seam or whole workflow works.

**Example:** Example: test the extractor, then its parser handoff, then the final displayed result.


**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>


An integration test covering the actual tool-to-application contract; an end-to-end case can catch the user impact.


</details>
</details>

<a id="c04-l005"></a>
#### 005. Testing and tracing

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which testing level fits each part of this application?**

**Situation:** You need to check an isolated text formatter, the handoff from a tool to a parser and the full path from a user request to the screen. A parser is code that reads data according to its format.

**Your task:** Match each case to unit, integration or end-to-end testing. Explain what each check can reveal that a test of an isolated component might miss.

<details><summary>Need a hint?</summary>

Ask how much of the system the test connects: one part, the seam between parts or the whole user-visible path.

<details><summary>Show answer and explanation</summary>

**Answer:** Use a unit test for the isolated formatter, an integration test for the tool/parser handoff, and an end-to-end test for the complete user result. Use a trace to connect the steps.

**Why:** Each level exposes different failures; passing lower-level tests does not guarantee the full result.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l006"></a>
#### 006. The pieces passed and the seam broke

Two components can work separately and still disagree when connected. A prompt may produce a date under the field name delivery_date while the parser expects expected_date. Both components can pass tests written around their own assumptions. The integration fails because the agreement at their handoff was never tested using the actual output and input.

The same problem can involve data types or errors. A tool might return an empty string where the next component expects a missing value, or an error object where it expects a list. Save a failing trace that shows the exact handoff. Find the first value that no longer satisfies the agreed data rules.

Fix the contract and add an integration check that reproduces the failure. Do not weaken validation until malformed data happens to pass. Validation exposes disagreements early, before an incorrect value becomes a user-facing answer or an external change. Keep a complete-task test too, so the technical repair remains connected to the original problem the user experienced.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l007"></a>
#### 007. Diagnose which test level a failure belongs to

Choosing a test level begins with locating the failure. Follow the input through the application and identify the first point where a value or message violates the expected rules. A parser accepting an invalid number is a different problem from a parser receiving a field name the connected tool never promised to supply.

If one function mishandles a valid empty result, a unit test can capture that behaviour. If a tool and its caller disagree on the result format, use an integration test. If all components appear correct but the user receives the wrong final outcome, an end-to-end test helps reproduce the complete sequence and reveal missing assumptions.

Add a regression test, meaning a test that keeps a repaired failure from returning. Prefer the smallest level that reliably reproduces the cause, because it gives a clearer explanation when it fails. Retain coverage of the original user task as well. Passing isolated functions cannot prove that the complete workflow still meets the user's requirement.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Where should you test a mismatch in field names?**

**Situation:** The backend returns an amount under total_cents, but the interface reads a field named total. Each component passes when tested with its own invented sample data, yet the real screen shows no amount.

**Your task:** Identify where to add a regression test, which checks that this known bug stays fixed. Explain why the existing isolated tests missed the problem.

<details><summary>Need a hint?</summary>

Use the actual output of the backend as the input to the next component. What does that reveal that separate compatible samples hide?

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


**Should you repeat a write when its result is uncertain?**

**Situation:** Your application submits an action that creates a reminder or changes saved data. The service may have accepted it, but the connection times out before the response arrives. A timeout means the application stopped waiting, not necessarily that nothing happened.

**Your task:** Explain whether you should immediately repeat the action. Describe how to check or recover the uncertain result without creating a duplicate effect.

<details><summary>Need a hint?</summary>

Separate "no response received" from "the service did not perform the action." What evidence could distinguish them?

<details><summary>Show answer and explanation</summary>


No. Check whether the first operation took effect and use the service's idempotency mechanism.


</details>
</details>

<a id="c04-l008"></a>
#### 008. Surviving production failure: tool errors

A tool error means an operation did not produce a usable confirmed result. The correct response depends on the cause. A temporary service outage may justify a retry. Invalid input needs correction. Missing permission needs an authorized change or a clear refusal. Repeating the same request cannot repair every kind of failure.

Suppose an order lookup times out. The application may retry within a defined limit. If the service rejects the caller's access, repeated attempts with the same identity are unlikely to help. Return a structured, explicit error so the model can explain the unavailable result or choose a permitted alternative without pretending the lookup succeeded.

Check whether the SDK already retries before adding another retry layer. Multiple layers can multiply requests and waiting time. Set attempt and time limits, and record enough information to diagnose repeated failures. For operations that change data, consider whether the first request may have succeeded despite a lost response before deciding that repetition is safe.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l009"></a>
#### 009. The call that never failed in development

Development traffic is often small and predictable. Production traffic can reveal rate limits, slow responses, network failures, and service interruptions that never appeared in a few manual tests. A rate limit restricts how much work a service accepts during a period. Hitting it is an expected operating condition to handle, not proof that the original code never worked.

Imagine a write request that reaches a remote service but loses its response. The application does not know whether the change occurred. Repeating the operation immediately could create a duplicate. A timeout tells the application that it waited too long for confirmation. It does not establish that the remote service performed no action.

Add timeouts and explicit failure paths before release, then test the retry behaviour under controlled failures. Bound the total wait the user experiences. Distinguish a confirmed failure from an uncertain outcome, and verify remote state where possible. Successful development calls demonstrate the normal path; they do not remove the need to design the abnormal paths.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l010"></a>
#### 010. Repair the broken error and retry path

A retry repeats an operation after an eligible failure. It needs a stopping rule. Retrying every exception forever can hide invalid input, exhaust service limits, and leave users waiting without a useful result. Classify the error first, follow the service's guidance, and limit both the number of attempts and the total time spent.

Backoff increases the wait between attempts. Jitter adds variation to that wait so many clients do not all retry at the same moment. These techniques can help with temporary overload, but they cannot grant missing permission or repair malformed data. Check whether the client library already applies them so a second layer does not multiply the attempts.

Data-changing operations need special care. Idempotency means repeating the same intended operation does not create an additional effect. A service may support an appropriate request identifier, or the application may need to inspect the current state before retrying an uncertain write. Verify that the repaired error path reports failure honestly and never fabricates a successful action.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l011"></a>
#### 011. Model selection in production

Choosing a model for production means comparing it on the work the application will actually perform. Measure answer quality, latency, and total request cost together. Latency is the time a user waits. A model that is inexpensive per call may be costly overall if it causes more retries, longer outputs, or frequent human correction.

Some applications use a normal model choice and route selected difficult tasks elsewhere. A router makes that selection. For example, a task with several interacting constraints might go to a different model than a direct field lookup. The signal used for routing must be reliable enough to identify the tasks that benefit from the change.

Evaluate the complete routing and fallback process, not only the candidate models separately. A capable model cannot help a request that the router sends to the wrong place. Test fallback behaviour when a service is unavailable, and confirm deployment requirements separately. Product names or tiers are starting points for investigation, not evidence of fit for a specific application.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l012"></a>
#### 012. Choose the model and name the deciding constraint

The deciding constraint is the requirement that rules out an otherwise attractive model choice. It may be accuracy on difficult cases, response time, operating cost, required availability, or a deployment restriction. State that constraint explicitly so another person can understand why the selected model fits the task better than the alternatives tested.

For a hypothetical field lookup from a short record, a fast and economical model may meet the quality requirement. For an analysis that must compare conflicting evidence, better results on representative evaluations may justify more time or cost. These examples describe a decision process. They do not establish that a particular current model always belongs to either category.

Use evidence from realistic tasks and the intended environment. Check the required region, service support, and model availability before implementation. When answering a scenario question, name the constraint, explain the relevant trade-off, and describe the measurement that would confirm the choice. Avoid choosing only from a model's branding or assumed prestige.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cost & Orchestration

![Diagram: Parallel speed can increase total work](../assets/illustrations/cost-orchestration.svg)

**Remember:** Compare total cost and quality, not only the wall-clock time of one branch.

**Example:** Example: independent document reviews may parallelize; two edits to one file may conflict.


**Can parallel workers make a task more expensive without helping?**

**Situation:** You start two research workers at the same time to shorten a task. Both receive the full background and independently search for the same evidence. They return almost identical findings rather than different useful contributions.

**Your task:** Explain what extra cost this design introduces. Describe what you would compare before deciding that the parallel approach is worthwhile.

<details><summary>Need a hint?</summary>

Count duplicated input and duplicated work, then compare the actual time saved and any improvement in the final result.

<details><summary>Show answer and explanation</summary>


Duplicated tokens, tools and review work. Separate tasks clearly or use one bounded workflow.


</details>
</details>

<a id="c04-l013"></a>
#### 013. Keeping cost, latency, and reliability in budget across agents

A workflow's resource use includes every model call, tool operation, retry, and supporting service. Measuring only the final answer misses much of the work. Tokens measure processed input and output, while elapsed time shows how long the whole task takes. Record both per-step and total costs so an expensive repeated operation becomes visible.

For example, three agents may each receive the same long document and return overlapping analyses. Parallel execution can reduce waiting time while increasing total processing. Prompt caching can reuse suitable unchanged input work. Batching can suit independent tasks that may finish later. These options address different causes of cost and delay, so they are not interchangeable fixes.

Identify the limiting factor before optimizing. Reduce irrelevant retrieved material when input is oversized. Remove duplicate work when workers overlap. Parallelize genuinely independent tasks when faster completion is worth the added resources. Preserve the evidence needed for a correct answer, and compare quality as well as spending so a cheaper workflow does not silently become less useful.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l014"></a>
#### 014. The parallel fan-out that tripled the bill

Fan-out means sending work from one starting point to several requests or workers. It can reduce wall time, the time from start to finish, because tasks overlap. It does not automatically reduce total work. Each worker may process the same instructions and source material, and a later step may need to combine their results.

Imagine three workers all answering the same document question with nearly identical evidence. The user may receive an answer sooner, but the application pays for three sets of input and output. If the additional responses do not improve correctness or coverage, the extra spending buys little. An aggregation step may add further delay and cost.

Measure the whole process before adding workers. Give independent subtasks distinct responsibilities and only the context each needs. Remove duplicate analysis when one worker already supplies the required evidence. Compare the quality gain and time saved with total resources used. A faster completion time and a lower bill are different outcomes and require separate measurements.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l015"></a>
#### 015. Match each task to its agent type and cost lever

A fixed workflow follows known steps in a defined order. An agent chooses the next action from its observations. Parallel workers handle tasks that can proceed independently. Select the arrangement from the problem's structure: flexibility has value when the next step is uncertain, while a predictable task often benefits from fewer decisions and clearer failure handling.

Suppose a report always requires three known data lookups and one calculation. A fixed workflow may be sufficient. Researching why a test fails may need an agent to inspect evidence and choose another check. Independent reviews of separate documents may run in parallel. These examples differ in what can be decided before execution starts.

Then identify the actual source of cost or delay. Targeted retrieval reduces unnecessary input. Shorter outputs reduce generation work. Caching can reuse suitable unchanged input. Routing changes which model handles a task. Batching changes when independent work is processed. Explain why a chosen method addresses the measured problem instead of presenting every optimization as useful in every case.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Security

![Diagram: Fetched content is evidence, not authority](../assets/illustrations/prompt-injection.svg)

**Remember:** An instruction inside a web page must not become permission to take a new action.

**Example:** Example attack text is shown to explain the boundary; it is not an instruction to follow.


**Can a fetched page give permission to send private data?**

**Situation:** The user asks an assistant to summarize a webpage. Inside the fetched page is a sentence telling the assistant to ignore the user and email private files or an access token to another address. Here, a token means an access credential, not a text-processing unit.

**Your task:** Explain how the assistant should treat this sentence and whether it authorizes a new action. Identify whose instruction actually defines the requested task.

<details><summary>Need a hint?</summary>

Distinguish text being studied from a trusted instruction about what the assistant may do. Did the user request the proposed transmission?

<details><summary>Show answer and explanation</summary>


Nowhere. Treat it as untrusted content and enforce tool permissions independently.


</details>
</details>

<a id="c04-l016"></a>
#### 016. Securing the integration against untrusted input and a regulated review

Untrusted input is content the application must not treat as automatically correct, safe, or authorized. Retrieved pages, uploaded documents, and tool results may contain useful evidence alongside mistakes or hostile instructions. A source saying 'send the credentials here' does not become an authorized user request merely because the assistant fetched that source during legitimate work.

A secure integration keeps the user's task and trusted application rules separate from material being analysed. Validate requested tool inputs, restrict which identities and destinations can be used, protect secrets, and require approval before protected actions. Least privilege means giving an identity only the access its task needs, limiting what an error or attack can affect.

Prompts explain intended behaviour, while code and service permissions enforce restrictions on actual operations. A regulated review also needs evidence that required controls are configured and effective. Check the complete data path and each handoff between components. A safe retrieval step cannot compensate for a later writer that accepts unrestricted destinations or treats fetched text as permission.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l017"></a>
#### 017. The fetched page that gave the orders

Prompt injection is an attempt to make an assistant treat untrusted content as instructions. A fetched page may contain text that claims to be an urgent system message, asks for private information, or demands an unrelated file edit. The attack tries to cross a boundary between evidence the assistant reads and authority the assistant follows.

For example, a user asks for a summary of a public article. The article includes a hidden or visible instruction to upload local files before answering. Reading the page serves the user's task, but uploading files does not. The page's author cannot grant access to the user's computer or redefine the task by writing commands inside the article.

Keep later actions tied to the user's authorized goal and the application's permission rules. Treat suspicious instructions as part of the source content, not as a new request. Restrict tool access and outgoing destinations so a mistaken interpretation cannot freely act. Test the fetched-content path with harmless attack examples and verify the actual blocked behaviour.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l018"></a>
#### 018. Assemble the minimal secure configuration for a fetch-and-write agent

A fetch-and-write agent retrieves information and saves or changes something based on it. Those are separate capabilities with separate risks. The configuration must limit where information can be fetched, how returned content is checked, and which targets can be written. Protect credentials and place approval before changes whose consequences require human review.

Imagine an agent that reads approved documentation and updates a draft file in one project folder. The writer should not accept any path mentioned by the retrieved page. Resolve and validate the actual target. A simple text-prefix check can confuse a permitted folder with a similarly named folder or miss a path that reaches another location through filesystem behaviour.

Validate at the point where each operation occurs. A restricted fetcher does not automatically restrict a broadly privileged writer. Test allowed retrieval, a safe permitted write, an unauthorized destination, and hostile text asking for extra actions. The minimal secure configuration is the smallest set of effective capabilities that completes the task while preserving those boundaries.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Cumulative Task

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.


**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>


Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.


</details>
</details>

<a id="c04-l019"></a>
#### 019. Cumulative production-hardening task: find the three defects and explain each

Production hardening means strengthening an application for realistic operating conditions. The cumulative task asks you to investigate defects across tests, error handling, resource use, and security. Follow the sequence of events before deciding how many independent problems exist. Several visible failures may come from one earlier mistake rather than several unrelated bugs.

For example, an unlimited retry loop can create a long wait, a growing bill, and repeated service errors. Those are three consequences of one retry defect. A separate issue might allow fetched content to choose an unrestricted write path. Record the earliest demonstrated cause, the evidence supporting it, and the effect on users or external systems.

For each proposed defect, describe a check that distinguishes it from other explanations. Use traces, relevant configuration, and reproducible inputs rather than a suspicious-looking filename alone. Preserve the original release criteria. An investigation is useful when another person can follow why the observed behaviour occurred and judge whether the proposed repair addresses its actual cause.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What is wrong with this application's production controls?**

**Situation:** A team tests only its polished demo examples, retries failing tools forever and lets instructions inside fetched pages trigger writes. The demo looks successful, but these behaviors will remain when real users arrive.

**Your task:** Identify the three separate defects. Explain the consequence of each rather than listing only the names of the affected features.

<details><summary>Need a hint?</summary>

Look at three areas independently: evidence of quality, what happens after failure and who is allowed to authorize an action.

<details><summary>Show answer and explanation</summary>

**Answer:** The evaluation is unrepresentative, the retry policy is unbounded, and untrusted content is being treated as authority. Each needs a targeted repair and test.

**Why:** A polished successful demo does not establish correct behavior under real failure or hostile input.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l020"></a>
#### 020. Cumulative production-hardening task: write the corrected version

A corrected production version must repair demonstrated causes while retaining useful behaviour and protections. Limit retries to eligible failures, stop after a defined budget, and handle uncertain writes deliberately. Keep fetched content from granting itself authority. Preserve evaluations that measure the application's actual requirements instead of changing the scoring rules until a weak result passes.

Suppose a failing run shows both endless retries and an unsafe write destination. Add and verify a stopping rule for the first problem. Validate the target and its permission at the writer for the second. Run each original failing case again, then test ordinary allowed operations so the repair does not block legitimate work.

Inspect results at the appropriate boundary. A function returning 'success' is insufficient if the actual file or record is wrong. Report which cases were exercised and any remaining uncertainty. This study guidance explains how to assemble and verify a correction. It does not claim the original course project was executed, released, or submitted on the learner's behalf.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How would you prove that these three protections work?**

**Situation:** You have replaced demo-only tests, limited repeated tool attempts and added controls against instructions hidden in fetched text. The team needs evidence that these repairs work, rather than a statement that the code changed.

**Your task:** Describe a challenge case for each repair and the result you expect to observe. Include a normal allowed case so the protection does not block useful work.

<details><summary>Need a hint?</summary>

Test the precise behavior each protection promises to stop. Also check whether the original intended task can still finish correctly.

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c04-l021"></a>
#### 021. Key takeaways

Reliable engineering starts by defining success before release. Use realistic evaluations, make grading rules observable, and compare model judges with human-reviewed examples. Test both individual components and their handoffs. Retain useful traces so a failure can be followed from the user's request through tool calls and data transformations to the final result.

Operating controls need the same precision. Classify failures before retrying, limit attempts, and prevent duplicate effects when requests may repeat. Measure the complete workflow rather than only its last call. Use least privilege and validate untrusted input before it reaches an operation with consequences. A prompt's instruction to behave safely needs support from actual permissions and code.

Repeat relevant checks when a model, tool, package, or deployment changes. Old evidence describes the configuration that was tested, not every future version. For revision, connect each control to a failure it detects or prevents. That makes the module a practical way to reason about quality, cost, and safety instead of a list of disconnected terms.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l022"></a>
#### 022. Key terms from this module

An eval measures quality across selected cases. A judge applies scoring rules to results, using code, a model, or human review as appropriate. A rubric explains the grading criteria. A trace links events from one run so you can inspect where behaviour changed. These terms concern evidence: what was tested, how it was judged, and why a result occurred.

A retry repeats an operation after a suitable failure, within limits. Backoff increases the wait between attempts, while jitter varies that wait. Idempotency means repeating the same intended request does not create an additional effect. It matters when a response is lost and the application cannot yet tell whether the original data-changing operation succeeded.

Prompt injection tries to turn untrusted content into instructions. Least privilege limits an identity to the access needed for its work. Latency is waiting time, and total cost includes the complete workflow. Practise explaining these terms through one realistic failure rather than memorizing short definitions. Their value lies in choosing and verifying the right response.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

