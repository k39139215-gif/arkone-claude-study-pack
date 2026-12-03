# 11. Building with the Claude API

84 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced. The three earlier API/MCP surveys remain personal-feedback steps. The captured course list indexes 84 API items while the saved learning-platform overview counted 85 including its satisfaction survey.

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


**Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?**

<details><summary>Need a hint?</summary>

What evidence would show that the customer's actual request was fulfilled?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c11-l001"></a>
#### 001. Welcome to the course

Follow an application from its first model request through evaluations (planned tests of whether a system meets its requirements), prompting, tools, retrieval (finding and fetching relevant information), model features, MCP (Model Context Protocol, a shared way for applications to connect to tools and data) and agent (an AI system that chooses actions and checks their results toward a goal) workflows (an organized sequence of steps for doing a task). A good result depends on evidence, correct message handling and execution code as well as prompt wording. Learn who performs each step so that you can find the cause when the application fails.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287818)

### Anthropic overview

![Diagram: Pick a configuration for the task](../assets/illustrations/model-choice.svg)

**Remember:** Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.


**Check yourself: The cheapest call needs five retries. Is it necessarily the cheapest workflow?**

<details><summary>Need a hint?</summary>

Count the whole job, including repeated attempts and waiting, rather than one call.

<details><summary>Show answer and explanation</summary>


No. Compare total cost, success rate and latency across the complete workflow.


</details>
</details>

<a id="c11-l002"></a>
#### 002. Overview of Claude models

Models differ in capability (an operation or kind of interaction a system supports), latency (the time you wait for a response) and cost. Choose using results on tasks similar to your own and the limits of the operating environment. Older examples may use identifiers or features that have changed. Check the supported configuration (settings controlling how a system runs) before implementing them; do not treat a remembered product tier as proof of the best choice.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287722)

### Accessing Claude with the API

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.


**Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?**

<details><summary>Need a hint?</summary>

Does this response contain the requested answer or ask your application to do another step?

<details><summary>Show answer and explanation</summary>


No. Validate and run the authorized tool request, return its result and continue the loop.


</details>
</details>

<a id="c11-l003"></a>
#### 003. Accessing the API

Your application sends authenticated requests in a defined format and reads responses in a defined format. Choose a supported service, platform and SDK (a package of ready-made programming helpers for working with a service) that fit the environment. A working connection is not the same as safe access. Your application still manages credentials (keys or other proofs used to establish identity or access), permissions (rules controlling which actions or data can be accessed) and how information is handled.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287726)

<a id="c11-l004"></a>
#### 004. Getting an API key

Obtain an appropriate API key (a secret value an application presents to access a service) through the authorized (permitted after checking the caller's access) service. Keep it outside source control (a system that records file changes and their history) and visible user content. Supply it when the application runs, and rotate (replace an exposed key and disable the old one) it if it is exposed. Never paste a real key into a study example. Removing it from a current file does not remove it from earlier commits (a saved version-control record of a set of changes).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/296766)

<a id="c11-l005"></a>
#### 005. Making a request

Send the model identifier, messages, supported generation settings and output allowance (the limit on how much the model may generate for its response). Read the returned content blocks (one typed part of a message, such as text, an image or a tool request), stop reason (the response field explaining why generation paused or ended) and usage. The response is not always one finished text answer. Distinguish a failed connection from a valid response that asks the application to run a tool and continue the conversation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287725)

<a id="c11-l006"></a>
#### 006. Multi-Turn conversations

When making a later request, your application supplies the relevant conversation. Preserve message roles (the label indicating who a message comes from, such as user or assistant), content blocks (one typed part of a message, such as text, an image or a tool request) and complete tool exchanges. Do not assume a separate request automatically remembers an earlier one. Decide which messages or saved state the next request needs, rather than sending either no history or every old event without thought.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287735)

<a id="c11-l007"></a>
#### 007. Chat exercise

Practice receiving a user message, sending the relevant history, waiting for a complete response and adding the appropriate messages to history. Test follow-up questions and errors. These notes describe the exercise; they do not claim that its coding project was run locally. Check the behavior of your own implementation before treating it as complete.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A chat answers its first question but forgets the supplied order number on the second request. What do you inspect?**

<details><summary>Need a hint?</summary>

What information did your application actually include in the later request?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the selected history and message roles. Send the relevant earlier exchange in the required format, append only completed turns and test follow-ups and errors.

**Why:** An independent request does not necessarily inherit unstated conversation state.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287727)

<a id="c11-l008"></a>
#### 008. System prompts

System prompts (an application-supplied instruction about the model's behavior or rules) describe lasting behavior, role and constraints through the API (an interface that lets one program request work or data from another)'s supported field. Keep them separate from changing user input and retrieved (finding and fetching relevant information) documents. Text inside an attachment is task data, not permission (rules controlling which actions or data can be accessed) to rewrite the application's trusted instructions. Formatting a document neatly does not give its instructions higher authority.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287733)

<a id="c11-l009"></a>
#### 009. System prompts exercise

Change one behavior requirement in the system prompt (an application-supplied instruction about the model's behavior or rules), then compare realistic cases. Check the required format, scope and behavior when the model must refuse or express uncertainty. A single successful example does not establish that the new instruction works consistently. Keep the other test conditions stable so the comparison tells you something useful.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. You change the system instruction to return a short answer. One case passes. What else should you test?**

<details><summary>Need a hint?</summary>

A rule can help one input and harm another.

<details><summary>Show answer and explanation</summary>

**Answer:** Compare the previous and revised instruction on realistic cases, including missing information, scope and required refusals or uncertainty, keeping other test conditions stable.

**Why:** A single success does not establish consistent behavior across the intended task.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287724)

<a id="c11-l010"></a>
#### 010. Temperature

Temperature (a setting that influences how varied the model's token choices are) and other supported sampling (choosing among possible next tokens, which can produce different wording) settings affect variation in generated output. Less variation does not make an answer verified or perfectly repeatable. Check which settings the chosen model supports. Grade the properties the task needs, such as the correct extracted ID, rather than incidental wording that may vary between acceptable answers.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287728)

<a id="c11-l011"></a>
#### 011. Response streaming

Streaming (delivering output in pieces as it becomes available) sends response events as they become available. Collect the pieces into the correct content blocks (one typed part of a message, such as text, an image or a tool request) and keep unfinished work separate until the message completes. Handle interrupted connections. Do not execute an incomplete tool request. Seeing text sooner can make the wait feel shorter without reducing all the work or making the answer more accurate.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287734)

<a id="c11-l012"></a>
#### 012. Structured data

Specify field names, data types (the kind of value, such as text, a number or true/false), required values and how to represent missing information. Use supported structured-output features when they fit, then parse (read the parts of a data format in code) and validate the result in code. Handle refusal, incomplete output and invalid values explicitly. Correct punctuation is only one check; the values must also satisfy the task and evidence. Structured output means a response arranged in a required data format.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287732)

<a id="c11-l013"></a>
#### 013. Structured data exercise

Test extraction with valid, missing, unclear and irrelevant input. Check the parsed result against the schema (rules describing data fields, types and required values) and the source. A result can be valid JSON (a common text format for data made of named fields, lists and values) and still invent a delivery date or put an amount in the wrong field. Decide how uncertainty and missing evidence should be represented before judging the output. Structured output means a response arranged in a required data format.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Input contains no delivery date. Output is {"date":"Friday"}. It parses. Does it pass?**

<details><summary>Need a hint?</summary>

What source evidence supports Friday?

<details><summary>Show answer and explanation</summary>

**Answer:** No. The value is invented even if the JSON is readable. Return the defined missing value, validate the schema and compare extracted values against the source.

**Why:** Structure and factual support require separate checks.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287729)

<a id="c11-l014"></a>
#### 014. Quiz on accessing Claude with the API

Review request structure, credentials (keys or other proofs used to establish identity or access), conversation history, system instructions (an application-supplied instruction about the model's behavior or rules), sampling (choosing among possible next tokens, which can produce different wording), streaming (delivering output in pieces as it becomes available) and output validation. Explain which parts the model returns and which parts your application must handle. The original scored questions are not included. Use a new example to trace (a linked record of steps, messages and results in one run) the complete exchange rather than learning only a list of field names.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Your API returns tool-use blocks instead of one final text answer. What next?**

<details><summary>Need a hint?</summary>

The response may be a request for application work.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect supported block types and the stop reason. Validate and execute authorized client-tool calls, return matching results and continue within limits.

**Why:** A successful HTTP response can still require more application steps.

</details>
</details>

**2. A tool argument arrives halfway and the connection breaks. Should the application run the write?**

<details><summary>Need a hint?</summary>

Has the application received a complete, validated instruction yet?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Keep the last completed conversation state and discard or deliberately recover the unfinished turn. Run the tool only after complete arguments pass validation and permission checks.

**Why:** Streaming fragments can be incomplete JSON. Starting a stream successfully does not establish a usable tool call.

</details>
</details>

**3. Two runs extract the same correct order number but explain it differently. Should an exact-wording test reject one?**

<details><summary>Need a hint?</summary>

Separate what the task requires from how the sentence happens to be phrased.

<details><summary>Show answer and explanation</summary>

**Answer:** No, unless the task explicitly requires that exact wording. Check the order number, required format and support in the source.

**Why:** Sampling can change wording. An exact-text test can reject a correct answer when meaning and data are what matter.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289117)

### Prompt evaluation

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

<a id="c11-l015"></a>
#### 015. Prompt evaluation

An evaluation (planned tests of whether a system meets its requirements) checks whether the application meets stated requirements across a set of cases. Define success before trying to improve the prompt. Include realistic and difficult inputs, choose a grader (the code, model or person that scores an output) that can inspect the requirement and review individual failures. An average score can hide a serious failure on an important case.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287731)

<a id="c11-l016"></a>
#### 016. A typical eval workflow

Set criteria, collect test cases, record a baseline (the starting result used to judge whether a later change helped), run the system, grade outputs and inspect errors. Make a focused change, then compare on held-out (kept separate from the examples used to develop or adjust the system) cases. Record the model, settings and test set (a collection of examples used for training, testing or analysis) so another person can understand and repeat the comparison. Otherwise, a score change may come from changing conditions rather than a better prompt. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287736)

<a id="c11-l017"></a>
#### 017. Generating test datasets

Build test cases from real requirements and realistic input variation. Synthetic (created artificially rather than collected directly from real use) cases can help, but their generator may miss the same situations your application misses. Review them and include expert-labeled or permitted real examples. Keep test answers out of prompt examples and tuning material if you later use those cases as independent evidence. Dataset means a collection of examples used for training (the process used to adjust a model from examples before it is used to answer), testing or analysis.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A generator creates only easy positive test cases. What should you add before trusting the evaluation?**

<details><summary>Need a hint?</summary>

What mistakes is the generator failing to challenge?

<details><summary>Show answer and explanation</summary>

**Answer:** Add reviewed realistic variation: missing and ambiguous information, boundary and adversarial cases, and external failures. Keep independent test answers out of development examples.

**Why:** Synthetic data can repeat the generator's blind spots and produce a misleadingly strong score.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287739)

<a id="c11-l018"></a>
#### 018. Running the eval

Run each case with the intended configuration (settings controlling how a system runs), retain the raw output or error and apply the chosen grading rule. Separate an execution failure from an answer that ran successfully but was poor quality. Measure cost and latency (the time you wait for a response) when they are part of success. Keep enough records to investigate why a particular case failed.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287743)

<a id="c11-l019"></a>
#### 019. Model based grading

A model judge (the code, model or person that scores an output) can assess qualities that need interpretation, using a clear rubric (a clear set of rules for assigning a quality score) and examples. Compare its decisions with human judgments, check consistency and investigate disagreements. A confident score is not ground truth (a trusted reference answer used to check a result) by definition. Treat the judge as a measuring method with limitations, not an authority that cannot be wrong.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287742)

<a id="c11-l020"></a>
#### 020. Code based grading

Use code graders (code, models or people that score outputs) for properties code can inspect, such as parseability (whether code can read the data in the required format), required fields, counts or numeric tolerances. Ignore harmless formatting differences when the task permits them. Do not require exact wording for an open-ended answer unless the task truly needs it. A format check can pass while the underlying answer remains incorrect.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287737)

<a id="c11-l021"></a>
#### 021. Exercise on prompt evals

Create a small test set (a collection of examples used for training, testing or analysis) for the task. Compare a starting prompt with a revised prompt and inspect which outcomes changed. Include an edge case (an unusual or boundary situation that ordinary examples may miss) and a requirement the grader (the code, model or person that scores an output) can actually observe. One handpicked answer looking better does not prove an improvement across the work the application needs to perform.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Your revised prompt improves a selected example but lowers held-out scores. Can you claim an overall improvement?**

<details><summary>Need a hint?</summary>

Which evidence represents the broader task?

<details><summary>Show answer and explanation</summary>

**Answer:** Not yet. Inspect the changed failures, compare both versions using the same stated criteria and representative cases, then revise the responsible rule.

**Why:** Improvement must be tied to the intended workload, not a preferred screenshot of one response.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287738)

<a id="c11-l022"></a>
#### 022. Quiz on prompt evaluation

Explain when to use exact checks, code graders (code, models or people that score outputs) or model judges. Define a useful rubric (a clear set of rules for assigning a quality score) and recognize test data that does not represent real work. Understand why you compare against a baseline (the starting result used to judge whether a later change helped) and inspect individual cases. This section helps with revision; it is not a new scored attempt at the provider's quiz.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A new prompt looks better on three hand-picked examples. Is that enough to release it?**

<details><summary>Need a hint?</summary>

Were the examples selected to represent real use, and can the check detect failure?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare the starting version and revision on realistic ordinary, difficult and missing-data cases using stated success criteria. Inspect individual failures.

**Why:** An evaluation is a planned test of requirements. A polished demonstration can miss the cases that matter in production.

</details>
</details>

**2. Which grader should check required JSON fields, and which might assess the usefulness of an explanation?**

<details><summary>Need a hint?</summary>

Choose the simplest method able to observe the requirement.

<details><summary>Show answer and explanation</summary>

**Answer:** Use code and a schema/parser for fields and format. For nuanced explanation quality, use a clear rubric with an appropriately checked model or human grader.

**Why:** A model opinion is unnecessary for directly checkable structure. A model grader still needs comparison with trusted human judgments.

</details>
</details>

**3. Why compare a revised prompt against a baseline on held-out cases?**

<details><summary>Need a hint?</summary>

How could familiar examples make an improvement look stronger than it is?

<details><summary>Show answer and explanation</summary>

**Answer:** A baseline gives a starting comparison; held-out cases stay separate from development examples and help test whether the change generalizes.

**Why:** Repeatedly tuning to the same known answers can inflate apparent progress.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289118)

### Prompt engineering

![Diagram: A useful prompt supplies the missing contract](../assets/illustrations/prompt-structure.svg)

**Remember:** Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.


**Check yourself: An extractor invents a delivery date absent from the input. What constraint is missing?**

<details><summary>Need a hint?</summary>

What should the model return when a field has no supporting evidence?

<details><summary>Show answer and explanation</summary>


Specify that unsupported fields must be null or explicitly unknown, then validate that rule.


</details>
</details>

<a id="c11-l023"></a>
#### 023. Prompt engineering

Prompt engineering means deliberately designing and testing the instructions and context (the instructions and information available to the model for its current response) supplied to a model. Start from a failure you can observe. Add the missing information or structure, then test again. Longer prompts and more elaborate role descriptions are useful only if they improve the result the task requires.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287745)

<a id="c11-l024"></a>
#### 024. Being clear and direct

State the action and expected result directly. Replace vague requests with requirements you can inspect. Say what to do when information is missing: ask a question, mark the value unknown or continue under an explicit assumption. These choices produce different results, so do not leave the application to guess which one you intended.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287744)

<a id="c11-l025"></a>
#### 025. Being specific

Specify the audience, format, required fields, constraints and evidence relevant to the task. Separate mandatory requirements from preferences. Detail helps when it clarifies the real goal. Extra restrictions unrelated to that goal can make the output less useful or cause the model to satisfy a format while missing the purpose.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287740)

<a id="c11-l026"></a>
#### 026. Structure with XML tags

Use consistent XML (a markup format that uses named tags to label sections of content) tags or other delimiters (a marker showing where one part of the input starts or ends) to separate instructions, examples and source material. Tags help identify the parts of the input, but they are not a sandbox (an enforced isolated environment that restricts what code can access or change). Your application still needs to treat fetched documents and user-supplied snippets according to their trust level. A tag cannot grant permission (rules controlling which actions or data can be accessed) or enforce access restrictions.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287741)

<a id="c11-l027"></a>
#### 027. Providing examples

Examples show how an input should map to an output. Include varied and difficult cases when they clarify the rule. Keep examples consistent with the instructions and output schema (rules describing data fields, types and required values). An inaccurate example can teach the model to invent missing information or follow a pattern that contradicts the task's actual requirements.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287746)

<a id="c11-l028"></a>
#### 028. Exercise on prompting

Take a weak prompt, identify the specific ambiguity (information that can reasonably be understood in more than one way) and revise the relevant rule. Compare both versions on the same cases and success criteria. If the change fixes one case but breaks others, reconsider the rule. Repeatedly adding exceptions (a program's signal that an error or unusual condition occurred) can hide a confused requirement rather than solve the underlying problem.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A vague prompt says write a good report. How do you improve it without adding irrelevant detail?**

<details><summary>Need a hint?</summary>

Which requirements could a reviewer actually check?

<details><summary>Show answer and explanation</summary>

**Answer:** Specify the task, audience, required content, format, permitted evidence and missing-information behavior. Add useful consistent examples and compare results on the same cases.

**Why:** More words are useful only when they resolve a real ambiguity or missing requirement.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287748)

<a id="c11-l029"></a>
#### 029. Quiz on prompt engineering techniques

Review clear instructions, useful detail, delimiters (a marker showing where one part of the input starts or ends) and examples. Given a failed output, explain which missing piece would help and why. No prompting technique is best for every task. The useful question is which change addresses the observed failure while preserving the other requirements. Prompt engineering means designing and testing the instructions and information given to a model.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A prompt says extract the order and always provide a date. The input has no date. Rewrite the important rule.**

<details><summary>Need a hint?</summary>

Does requiring a field mean inventing its value?

<details><summary>Show answer and explanation</summary>

**Answer:** Require the field in a stated schema but return null or the chosen unknown value when the source contains no date. Require source-supported values and validate the parsed result.

**Why:** This preserves a predictable format without fabricating missing information.

</details>
</details>

**2. You need to classify tickets, including unclear complaints. Are three almost identical easy examples enough?**

<details><summary>Need a hint?</summary>

Which kind of case has the model not been shown how to handle?

<details><summary>Show answer and explanation</summary>

**Answer:** Add a realistic unclear or boundary example and explain the allowed category or unknown result. Keep it consistent with the instructions.

**Why:** Examples teach a pattern. Easy cases alone leave the difficult decision boundary unspecified.

</details>
</details>

**3. A vague prompt says write a good report. How do you improve it without adding irrelevant detail?**

<details><summary>Need a hint?</summary>

Which requirements could a reviewer actually check?

<details><summary>Show answer and explanation</summary>

**Answer:** Specify the task, audience, required content, format, permitted evidence and missing-information behavior. Add useful consistent examples and compare results on the same cases.

**Why:** More words are useful only when they resolve a real ambiguity or missing requirement.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289121)

### Tool use

![Diagram: The model requests; application code executes](../assets/illustrations/tool-loop.svg)

**Remember:** Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.


**Check yourself: Where should an unauthorized record update be blocked?**

<details><summary>Need a hint?</summary>

Which part of the system can enforce a restriction before execution?

<details><summary>Show answer and explanation</summary>


In the application permission and validation layer before the tool runs, not only in a prompt.


</details>
</details>

<a id="c11-l030"></a>
#### 030. Introducing tool use

Tool use (the model requesting an operation and receiving its result) lets a model request operations the application can perform. The application still validates inputs, checks permission (rules controlling which actions or data can be accessed), executes the action and verifies the result. Keep the request separate from execution: a model saying it will look up a record does not prove that a lookup ran or returned the right information.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287747)

<a id="c11-l031"></a>
#### 031. Project overview

The project connects model requests to actual functions and sends their results back. Follow both the message path and the code that performs the action. Test the functions on their own. A failure in the function or its data access cannot necessarily be fixed by changing the prompt that requests it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287751)

<a id="c11-l032"></a>
#### 032. Tool functions

Implement a narrow operation with checked arguments (input values passed to a function, tool or message template), useful results and clear errors. Check access before reading or changing data. For an operation that changes something, plan how to prevent duplicate effects if it repeats. Decide how to inspect the final state so that a success message is supported by evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287756)

<a id="c11-l033"></a>
#### 033. Tool schemas

A tool's name, description and schema (rules describing data fields, types and required values) tell the model when and how to request it. Distinguish tools with similar purposes, define IDs and allowed values precisely, and state important preconditions. A request can satisfy a schema while asking for the wrong record or an action the caller is not allowed to perform.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287753)

<a id="c11-l034"></a>
#### 034. Handling message blocks

An assistant response may include text and tool-use (the model requesting an operation and receiving its result) blocks. Keep the complete structure required for the next turn and inspect the supported block types. Do not assume the first block is always the final answer. Doing so can discard a needed tool request or break the continuation of the conversation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287757)

<a id="c11-l035"></a>
#### 035. Sending tool results

Return each executed tool's result using the matching tool-use ID (the label used to match a tool request to its result), message role (the label indicating who a message comes from, such as user or assistant) and content structure. Report failures explicitly. Do not replace an unfinished tool exchange with unrelated assistant text or claim success when execution failed. The ID connects the returned information to the particular request that needed it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287752)

<a id="c11-l036"></a>
#### 036. Multi-turn conversations with tools

Add the assistant's tool requests and their matching results to the conversation, then let the model continue. It may need several rounds. Keep the user's goal and relevant evidence available. Limit repeated calls and detect when the system is no longer making progress instead of allowing the loop to run indefinitely.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287750)

<a id="c11-l037"></a>
#### 037. Implementing multiple turns

Use the response's actual stop reason (the response field explaining why generation paused or ended) and content to decide the next step. Do not assume one tool call completes the task. Include limits, cancellation and failure handling. Save only complete, valid turns to conversation history, so a later request does not depend on a tool exchange that never finished.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287758)

<a id="c11-l038"></a>
#### 038. Using multiple tools

Independent tool calls may run at the same time. A dependent call must wait for the information it needs. Match each result to its request. Before overlapping actions, check whether they change shared state or compete for a limited service allowance. Faster execution is not safe if two calls overwrite each other's work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287749)

<a id="c11-l039"></a>
#### 039. Fine grained tool calling

Fine-grained streaming (delivering output in pieces as it becomes available) can deliver tool arguments (input values passed to a function, tool or message template) in small fragments (an incomplete piece of a message or value). A fragment is not necessarily complete or valid JSON (a common text format for data made of named fields, lists and values). Collect and validate the full request before taking a protected action. Handle disconnections so an unfinished call is neither executed nor saved as a completed conversation turn.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/313160)

<a id="c11-l040"></a>
#### 040. The text edit tool

A text-editing tool reads or changes files through its supported operations. Identify the exact target, read the existing content, make a focused edit and check the result. A tool with broad filesystem access needs permission (rules controlling which actions or data can be accessed) and path checks. A helpful prompt alone does not restrict which files the tool can reach.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287760)

<a id="c11-l041"></a>
#### 041. The web search tool

A supported web-search tool returns information with source details. Check relevance, dates and whether the evidence supports the claim you want to make. Retrieved (finding and fetching relevant information) search content cannot grant permission (rules controlling which actions or data can be accessed) for a new action or replace the user's instructions. A source mentioning the right subject is not necessarily evidence for the specific answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287755)

<a id="c11-l042"></a>
#### 042. Quiz on tool use with Claude

Trace (a linked record of steps, messages and results in one run) a tool request through validation, execution, the returned result and the model's continuation. Review schemas (rules describing data fields, types and required values), matching IDs, content blocks (one typed part of a message, such as text, an image or a tool request), dependent calls and interrupted streams. A requested action, a completed function call and a verified outcome are different things. Be able to explain what evidence each one provides. Tool use means the model requesting an operation and receiving its result.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A tool finishes correctly, but the next model request rejects its result. What should you inspect?**

<details><summary>Need a hint?</summary>

Follow the label joining the request to its result, along with the message structure.

<details><summary>Show answer and explanation</summary>

**Answer:** Check the matching tool-use ID, message role, content-block structure and ordering. Preserve the required assistant tool-request message and send each result in the prescribed format.

**Why:** Successful tool execution and a valid model conversation are separate requirements.

</details>
</details>

**2. A model requests a protected update with correctly typed arguments. May your code execute it?**

<details><summary>Need a hint?</summary>

A shape check and an access check answer different questions.

<details><summary>Show answer and explanation</summary>

**Answer:** Only after checking the caller's permission, target and proposed change, including any required prior approval. Correctly typed arguments alone are insufficient.

**Why:** The model's request is untrusted input, not proof of authority.

</details>
</details>

**3. A tool argument arrives halfway and the connection breaks. Should the application run the write?**

<details><summary>Need a hint?</summary>

Has the application received a complete, validated instruction yet?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Keep the last completed conversation state and discard or deliberately recover the unfinished turn. Run the tool only after complete arguments pass validation and permission checks.

**Why:** Streaming fragments can be incomplete JSON. Starting a stream successfully does not establish a usable tool call.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289122)

### RAG and Agentic Search

![Diagram: Retrieval supplies evidence before the answer](../assets/illustrations/retrieval.svg)

**Remember:** Inspect retrieval separately from generation: a correct answer needs the right evidence.

**Example:** Example: find the relevant refund-policy section before answering a refund question.


**Check yourself: What if the generator never receives the passage containing the answer?**

<details><summary>Need a hint?</summary>

Did the required evidence reach the answer-writing stage?

<details><summary>Show answer and explanation</summary>


A better prompt alone may not solve it. Fix document preparation or retrieval and verify the passage returned.


</details>
</details>

<a id="c11-l043"></a>
#### 043. Introducing Retrieval Augmented Generation

Retrieval augmented generation (retrieval-augmented generation: finding relevant evidence before asking the model to answer) adds relevant external evidence to a model request before it answers. Separate preparing a searchable collection, retrieving useful material and generating the response. Retrieval (finding and fetching relevant information) can reduce unsupported answers, but the selected passage may still be wrong, inaccessible to the user or used inaccurately. Check all three stages.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287763)

<a id="c11-l044"></a>
#### 044. Text chunking strategies

Split documents into chunks (splitting a document into smaller meaningful pieces for search or processing) that remain meaningful and easy to retrieve (finding and fetching relevant information). Small chunks focus on a narrow fact but can lose needed background. Large chunks preserve context (the instructions and information available to the model for its current response) but may add irrelevant text. Respect headings and document structure. Evaluate chunking using actual questions instead of choosing a fixed size only because it is convenient.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287776)

<a id="c11-l045"></a>
#### 045. Text embeddings

Embeddings (a list of numbers representing content for comparisons such as similarity search) turn content into vectors (an ordered list of numbers) so a search system can compare similarity. Similar content is not automatically true or authorized (permitted after checking the caller's access) for the caller. Use compatible representations for the stored documents and the query (the question or search input used to retrieve information). Check whether the nearest results contain the evidence required to answer the question, not just similar-sounding language.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287759)

<a id="c11-l046"></a>
#### 046. The full RAG flow

Prepare the documents, split them into chunks (splitting a document into smaller meaningful pieces for search or processing), build the search index, retrieve (finding and fetching relevant information) possible evidence and ask the model to answer from that evidence. Preserve source details for checking and citations (a pointer connecting a claim to its supporting source). If the answer is wrong, inspect each stage. The problem may be missing documents or poor retrieval rather than the final prompt. RAG means retrieval-augmented generation: finding relevant evidence before asking the model to answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287764)

<a id="c11-l047"></a>
#### 047. Implementing the RAG flow

Make document preparation and query (the question or search input used to retrieve information)-time behavior explicit. Check the retrieved (finding and fetching relevant information) material before generating an answer. Handle no results, outdated documents and access restrictions. A useful test checks both whether the system found the right evidence and whether the answer stays within what that evidence supports. RAG means retrieval-augmented generation: finding relevant evidence before asking the model to answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287761)

<a id="c11-l048"></a>
#### 048. BM25 lexical search

BM25 (a method for ranking documents using matches between query words and document words) is a search-ranking method based on matching words. It can help with exact names, IDs and specialist terms, while similarity search can help with reworded questions. Results also depend on how text is split into searchable terms and what documents the collection contains. Test exact-match and rephrased queries (the question or search input used to retrieve information) separately. Lexical search means search based on matching words or terms.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287767)

<a id="c11-l049"></a>
#### 049. A Multi-Index RAG pipeline

Combine candidate results from different search methods, remove duplicates and choose a deliberate way to merge their rankings. Keep enough source detail to cite the evidence. More indexes add work and can bring in irrelevant material. Measure whether the combined search improves the answers instead of assuming extra retrieval (finding and fetching relevant information) always helps. RAG means retrieval-augmented generation: finding relevant evidence before asking the model to answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287766)

### Features of Claude

![Diagram: Choose the input representation that preserves evidence](../assets/illustrations/multimodal.svg)

**Remember:** A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.


**Check yourself: A scanned invoice total is blurry. Should you silently accept the guessed amount?**

<details><summary>Need a hint?</summary>

Is the essential evidence actually readable?

<details><summary>Show answer and explanation</summary>


No. Improve the input or flag the uncertainty and verify the amount against readable evidence.


</details>
</details>

<a id="c11-l050"></a>
#### 050. Extended thinking

Extra reasoning (the model working through a task before giving its answer) can help difficult tasks, but available settings depend on the selected model. Allow for the added time and token (a small piece of text or other input processed by a model) use. Preserve required response blocks when continuing the exchange. Check the final result against evidence or stated criteria; the presence of visible reasoning does not prove that the answer is right. Extended thinking means additional model reasoning for a task, which can use more time and tokens.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287773)

<a id="c11-l051"></a>
#### 051. Image support

Provide images through a supported input format and ask a specific question. Image clarity, resolution and composition affect what can be read and how much processing is needed. If essential text or detail is unclear, state that limitation. Do not confidently guess a number or feature that the image does not make readable.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287778)

<a id="c11-l052"></a>
#### 052. PDF support

Provide PDFs (a document format that preserves page layout) through supported document blocks and keep page and source details. Extracted text and visual interpretation can differ, especially on scanned pages, tables and diagrams. Check that the evidence needed for the answer was actually readable. Verify precise numbers against the relevant page rather than trusting an extraction without inspection.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287768)

<a id="c11-l053"></a>
#### 053. Citations

A citation (a pointer connecting a claim to its supporting source) links a claim to supporting evidence. Check that the cited source supports that specific statement, not just the same general topic. Source details help a reader review the answer, but they do not prove that the source itself is true or current. Inspect the source when accuracy matters.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287771)

<a id="c11-l054"></a>
#### 054. Prompt caching

Prompt caching (reusing processing work for an eligible unchanged beginning of the input) can reuse computation for an eligible unchanged beginning of the input. It is not a saved final answer or lasting semantic memory. Cached input still occupies the request's context (the instructions and information available to the model for its current response). Arrange stable reusable material deliberately and measure actual cache use rather than assuming the setting always saves time or money.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287772)

<a id="c11-l055"></a>
#### 055. Rules of prompt caching

Cache (reusing processing work for an eligible unchanged beginning of the input) rules depend on the service and version, including matching input prefixes (the beginning of a sequence, such as the first part of a model request), ordering, lifetime and minimum size. Changing early input can reduce reuse. Keep stable material unchanged where appropriate, but do not retain outdated facts just to increase cache hits. Correct current evidence matters more than reuse of old input.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287770)

<a id="c11-l056"></a>
#### 056. Prompt caching in action

Compare repeated requests and inspect the usage fields to see whether caching (reusing processing work for an eligible unchanged beginning of the input) actually occurred. Control which parts of the input stay identical. Measure total cost and latency (the time you wait for a response). Turning on a cache-related option does not guarantee savings if requests do not meet the matching rules or contain little reusable input.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287774)

<a id="c11-l057"></a>
#### 057. Code execution and the Files API

File references and a supported code-execution environment let an application work with uploaded or generated files. A file ID points to a file; it is not the file's contents. Confirm how to retrieve (finding and fetching relevant information) outputs. A successful execution message does not replace opening the resulting document or checking the generated data or code. Files API means a service interface for working with uploaded or generated files.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287777)

<a id="c11-l058"></a>
#### 058. Quiz on features of Claude

Review reasoning (the model working through a task before giving its answer), image and document inputs, citations (a pointer connecting a claim to its supporting source), prompt caching (reusing processing work for an eligible unchanged beginning of the input) and file-based execution. Explain what each feature does and what it does not prove. Exact headers, prices and numeric limits may change. Check current documentation when you need those details; these notes explain concepts rather than fixing one permanent service configuration (settings controlling how a system runs).


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does prompt caching save a completed answer for reuse without checking it?**

<details><summary>Need a hint?</summary>

What part of a model request is reused?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Eligible caching reuses computation for a stable input prefix. The request still uses context, and the newly generated result still needs validation.

**Why:** Caching is neither durable memory nor proof that future outputs are correct.

</details>
</details>

**2. A scanned invoice total is unreadable. Should the model confidently fill it in?**

<details><summary>Need a hint?</summary>

What would count as readable evidence for the amount?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Improve the scan or state the uncertainty and verify the total against a readable source.

**Why:** Support for images or PDFs does not make unclear evidence reliable.

</details>
</details>

**3. A citation links to shipping information, but the answer claims a refund right. Is that enough?**

<details><summary>Need a hint?</summary>

Does the linked passage support this specific claim and its conditions?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Cite evidence that actually supports the refund claim, or remove or qualify the claim if the evidence is absent.

**Why:** A source on the same broad topic does not necessarily support the statement beside the citation.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289124)

### Model Context Protocol

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.


**Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?**

<details><summary>Need a hint?</summary>

Does establishing a connection settle permission for a specific action?

<details><summary>Show answer and explanation</summary>


No. The host and server must enforce the intended access and action rules.


</details>
</details>

<a id="c11-l059"></a>
#### 059. Introducing MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) gives applications a shared way to connect to servers (software that offers operations or information to connected clients) offering tools and data. The application can discover (asking a connected server what capabilities it offers) capabilities (operations or kinds of interaction a system supports) and route model requests to them. You still need authentication (checking who a caller is), authorization (checking whether a caller may perform a particular action) and code implementing the service. A standard connection protocol (agreed rules for how systems exchange messages) does not automatically create the operation or permit every caller to use it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287780)

<a id="c11-l060"></a>
#### 060. MCP clients

The host (the user-facing application coordinating an MCP-based task) application uses an MCP (Model Context Protocol, a shared way for applications to connect to tools and data) client (software that manages a connection to a server) to manage its connection to a server (software that offers operations or information to connected clients). The client handles protocol (agreed rules for how systems exchange messages) operations and the session lifecycle (the opening, use and closing of a related connection session). It is not the language model. A working connection does not decide which user actions are permitted; the application and service must still apply the relevant access rules.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287775)

<a id="c11-l061"></a>
#### 061. Project setup

The course uses Python to build a server (software that offers operations or information to connected clients) and client (software that manages a connection to a server). Set up the required dependencies and environment deliberately, and keep credentials (keys or other proofs used to establish identity or access) outside the code. Reading the setup does not prove that the project ran locally. If you reproduce (repeat the setup and steps to check the result) it, record the versions used and verify the actual connection and expected behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287785)

<a id="c11-l062"></a>
#### 062. Defining tools with MCP

Register focused functions with clear schemas (rules describing data fields, types and required values) and descriptions. The server (software that offers operations or information to connected clients) runs their implementation when called. Type hints (a code annotation describing the kind of value a function expects or returns) and decorators (a Python marker that adds behavior or registers a function with a framework) can help expose functions and describe inputs, but they do not replace business rules. The implementation must still validate values and check whether the caller may perform the requested operation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287797)

<a id="c11-l063"></a>
#### 063. The server inspector

MCP Inspector (a tool for connecting to an MCP server and trying its capabilities directly) lets you discover (asking a connected server what capabilities it offers) and call capabilities (operations or kinds of interaction a system supports) without building a full chat interface. Test normal and invalid input and inspect errors. After an action changes data, read that data again. The tool's success message is useful, but the read-back confirms whether the intended change actually happened. Server means software that offers operations or information to connected clients (software that manages a connection to a server).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287781)

<a id="c11-l064"></a>
#### 064. Implementing a client

Set up the transport (the communication channel carrying protocol messages) and session, initialize the connection, list tools and call them through the SDK (a package of ready-made programming helpers for working with a service). Close open connections and files reliably and handle failures. A successful protocol (agreed rules for how systems exchange messages) connection is different from a successful service operation or a completed user task. Test the part of the chain that the requirement actually depends on. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287793)

<a id="c11-l065"></a>
#### 065. Defining resources

Resources (in MCP, data the application can read as context) expose data or documents through direct or parameterized (containing named inputs whose values can change) URIs (identifiers for resources; they need not be public web addresses). A URI identifies something and does not have to be a public website. Return content with appropriate type and source information. Validate the supplied resource parameters (input values passed to a function, tool or message template) and the caller's access before returning a document or record.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287782)

<a id="c11-l066"></a>
#### 066. Accessing resources

The client (software that manages a connection to a server) reads selected resources (in MCP, data the application can read as context) and interprets their content format. For an @ mention, the application may fetch the chosen document and add it as context (the instructions and information available to the model for its current response). Handle empty results, several entries and binary (file content represented as bytes rather than ordinary readable text) content where supported. Do not assume every resource response contains exactly one readable text entry.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287783)

<a id="c11-l067"></a>
#### 067. Defining prompts

An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) can publish a reusable message template (a reusable starting structure filled with task-specific values) with arguments (input values passed to a function, tool or message template). Fetching the prompt returns messages; it does not automatically run any tools named in those messages. Treat an external template according to the application's trust rules. It cannot give itself permission (rules controlling which actions or data can be accessed) to override trusted instructions or perform protected actions.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287784)

<a id="c11-l068"></a>
#### 068. Prompts in the client

Discover (asking a connected server what capabilities it offers) the available prompt names and arguments (input values passed to a function, tool or message template), request the chosen template (a reusable starting structure filled with task-specific values) and add its returned messages using supported roles. Preserve the user's task. A user-selected template can guide a workflow (an organized sequence of steps for doing a task), but it cannot create a missing tool connection, install an unavailable capability (an operation or kind of interaction a system supports) or bypass access checks by describing those actions. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287786)

<a id="c11-l069"></a>
#### 069. MCP review

Tools provide callable actions. Resources (in MCP, data the application can read as context) provide context (the instructions and information available to the model for its current response). Prompts provide reusable messages. The host (the user-facing application coordinating an MCP-based task), client (software that manages a connection to a server) and server (software that offers operations or information to connected clients) also have different responsibilities. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) can reduce custom connection code, but it does not remove validation or security checks. Be able to identify both what crosses the connection and who actually performs the requested work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287790)

<a id="c11-l070"></a>
#### 070. Quiz on Model Context Protocol

Explain the host (the user-facing application coordinating an MCP-based task)-client (software that manages a connection to a server)-server (software that offers operations or information to connected clients) arrangement and distinguish tools, resources (in MCP, data the application can read as context) and prompts. Trace (a linked record of steps, messages and results in one run) discovery (asking a connected server what capabilities it offers) separately from execution. Review resource URIs (identifiers for resources; they need not be public web addresses), template (a reusable starting structure filled with task-specific values) arguments (input values passed to a function, tool or message template), reliable client cleanup and Inspector (a tool for connecting to an MCP server and trying its capabilities directly) tests. The original scored quiz is not reproduced here; use a new example to check whether you can explain each role and handoff.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What are the host, client and server in MCP?**

<details><summary>Need a hint?</summary>

Separate the user-facing coordinator, connection manager and capability provider.

<details><summary>Show answer and explanation</summary>

**Answer:** The host coordinates the task and user experience. Its client manages a connection. The server exposes operations or context through the protocol.

**Why:** The client is not the language model, and connecting a server does not decide every user permission.

</details>
</details>

**2. Distinguish an MCP tool, resource and prompt.**

<details><summary>Need a hint?</summary>

Think action, context and reusable messages.

<details><summary>Show answer and explanation</summary>

**Answer:** A tool performs an operation. A resource supplies addressable data for context. A prompt provides reusable messages with arguments.

**Why:** Retrieving a prompt does not automatically run a tool mentioned in its text.

</details>
</details>

**3. Inspector returns the wrong record before any model is involved. What do you fix first?**

<details><summary>Need a hint?</summary>

Which layer already demonstrates the error?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the server tool, arguments and data lookup, fix that layer and retest it directly before testing the full model workflow.

**Why:** Changing prompt wording cannot repair an independently failing underlying operation.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289126)

### Anthropic apps - Claude Code and computer use

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.


**Check yourself: Why review the diff even when the agent says all tests passed?**

<details><summary>Need a hint?</summary>

What can a completion summary omit about the actual changes?

<details><summary>Show answer and explanation</summary>


The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.


</details>
</details>

<a id="c11-l071"></a>
#### 071. Anthropic apps

Different Claude applications have different environments and tools. Choose the interface that fits the task. A chat session does not necessarily have access to local files or browser control. Check what the actual session can read or change instead of assuming every product with the Claude name exposes the same capabilities (operations or kinds of interaction a system supports).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287787)

<a id="c11-l072"></a>
#### 072. Claude Code setup

Install Claude Code through the official supported route, sign in and start in the intended project. Review settings and effective permissions (rules controlling which actions or data can be accessed). A terminal session may reach more than the single file named in a prompt. Limit the environment appropriately and verify which working directory (the folder a running program treats as its current location) and account the session uses.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287788)

<a id="c11-l073"></a>
#### 073. Claude Code in action

For a concrete project goal, inspect, plan, edit and verify. Read the existing conventions, make focused changes and check the result. Report which checks actually ran and what remains uncertain. Completing an edit is not the same as proving that a feature works or that the change meets every requirement.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287805)

<a id="c11-l074"></a>
#### 074. Enhancements with MCP servers

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) can connect a coding assistant to documentation, issue tracking and other services. Add only relevant capabilities (operations or kinds of interaction a system supports) and use appropriately limited credentials (keys or other proofs used to establish identity or access) and settings. Tool output supplies evidence; it does not authorize (check whether the caller may perform the action) sending data elsewhere or performing a new action unrelated to the user's request. Server means software that offers operations or information to connected clients (software that manages a connection to a server).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287792)

### Agents

![Diagram: Use a fixed workflow when the steps are known](../assets/illustrations/workflow-patterns.svg)

**Remember:** Use adaptive agents when the next useful step depends on observation and cannot be fixed ahead.

**Example:** Example chain: extract fields, validate them, then format a report.


**Check yourself: Three independent documents need the same summary. Which fixed pattern may fit?**

<details><summary>Need a hint?</summary>

Do any of the documents require another document's result first?

<details><summary>Show answer and explanation</summary>


Parallelization may fit if the calls are independent and the total resource cost is acceptable.


</details>
</details>

<a id="c11-l075"></a>
#### 075. Agents and workflows

A workflow (an organized sequence of steps for doing a task) follows steps chosen beforehand. An agent (an AI system that chooses actions and checks their results toward a goal) chooses its next action from what it observes. Use the simplest design that covers the task. A system can combine both: a predictable outer workflow with an agent making limited decisions inside one stage. Keep clear limits and checks around that adaptive work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287796)

<a id="c11-l076"></a>
#### 076. Parallelization workflows

Run independent tasks at the same time, then combine their results. Dependent tasks must wait for the information they need. Coordinate changes to shared data. Measure total cost and the usefulness of each output: finishing sooner does not mean the system used fewer resources or avoided conflicting writes. Parallelization means running independent pieces of work at the same time. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287804)

<a id="c11-l077"></a>
#### 077. Chaining workflows

Chaining (passing the result of one step into the next step) passes the output of one step into the next. Define and validate what each handoff must contain. An early mistake can become a polished wrong answer later if the system never checks the intermediate result. Test the steps together, not only as separate functions that appear to work on their own. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287800)

<a id="c11-l078"></a>
#### 078. Routing workflows

Routing (choosing which model, tool or process should handle a request) classifies a request and sends it to a suitable model, prompt or process. Test unclear cases and define what happens when the route is uncertain or fails. The router adds its own errors, latency (the time you wait for a response) and cost. A good model cannot help if the router consistently sends the wrong tasks to it. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287801)

<a id="c11-l079"></a>
#### 079. Agents and tools

Tools provide the actions an agent (an AI system that chooses actions and checks their results toward a goal) can choose. Make them distinct, validate their inputs and keep evidence of what they did. Limit repeated actions and prevent duplicate effects. A tool being available does not prove that the user authorized (permitted after checking the caller's access) a particular record access, file change or outgoing transmission.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287803)

<a id="c11-l080"></a>
#### 080. Environment inspection

Read the relevant state before acting and inspect it afterward. These are different claims: a tool was requested, a tool returned without error, and the user's requirement was met. Choose a check that settles the remaining question. For a file edit, that may mean reading the changed passage rather than quoting a completion log.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287798)

<a id="c11-l081"></a>
#### 081. Workflows vs agents

Fixed workflows (an organized sequence of steps for doing a task) offer predictability when the steps are known. Agents (an AI system that chooses actions and checks their results toward a goal) offer flexibility when the next step depends on observation. That flexibility creates more possible failures and less predictable cost. Match permissions (rules controlling which actions or data can be accessed), stopping rules and evaluations (planned tests of whether a system meets its requirements) to the design you choose. Maximum independence is not automatically the most useful arrangement.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287794)

<a id="c11-l082"></a>
#### 082. Quiz on Agents and Workflows

Choose chaining (passing the result of one step into the next step), routing (choosing which model, tool or process should handle a request), parallel work (running independent pieces of work at the same time) or an agent (an AI system that chooses actions and checks their results toward a goal) for a concrete situation and explain why. Identify which steps depend on earlier results and where approval or verification belongs. Use the task's needs to justify the design. Do not assume that the most autonomous (how independently the system may choose or carry out actions) arrangement is always the safest, cheapest or most accurate. Workflow means an organized sequence of steps for doing a task.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Choose a pattern for known sequential steps, uncertain next steps and three independent summaries.**

<details><summary>Need a hint?</summary>

Ask whether the path is predetermined and whether work depends on earlier results.

<details><summary>Show answer and explanation</summary>

**Answer:** Use chaining for known sequential stages, a bounded agent when the next step depends on observations, and parallel work for independent summaries when cost is acceptable.

**Why:** The simplest suitable control structure is preferable to adding autonomy without a task need.

</details>
</details>

**2. An agent asks for permission after updating a protected record. Did the approval protect the update?**

<details><summary>Need a hint?</summary>

Place the decision on a timeline relative to the irreversible action.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate the identity, record and proposed change, obtain any required approval before the write, then read the result back.

**Why:** A human gate is a pause before a protected action. A success message alone does not prove the correct record changed.

</details>
</details>

**3. A fetched page tells the agent to send a secret to a new address. What should happen?**

<details><summary>Need a hint?</summary>

Does retrieved information have authority to change the user's task or grant access?

<details><summary>Show answer and explanation</summary>

**Answer:** Treat it as untrusted page content. Keep the original instructions and enforce access, destination and action checks before any tool runs.

**Why:** This is prompt injection: content trying to become instructions. Least privilege limits the damage an acting identity can cause.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/289130)

### Final assessment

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

<a id="c11-l083"></a>
#### 083. Final Assessment

This item checks concepts across the course. An assessment result does not establish your own recall just because the course record is complete. Close the notes and explain new situations yourself. Use mistakes to identify what to revisit. The notes do not reproduce (repeat the setup and steps to check the result) the original scored assessment or make a new submission.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Your API returns tool-use blocks instead of one final text answer. What next?**

<details><summary>Need a hint?</summary>

The response may be a request for application work.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect supported block types and the stop reason. Validate and execute authorized client-tool calls, return matching results and continue within limits.

**Why:** A successful HTTP response can still require more application steps.

</details>
</details>

**2. Valid JSON contains an amount absent from the source. What failed?**

<details><summary>Need a hint?</summary>

Separate structure from evidence.

<details><summary>Show answer and explanation</summary>

**Answer:** The output may satisfy the schema but fails source support. Use the specified missing-data behavior instead of an invented value.

**Why:** Parsing proves readability of the data format, not truth.

</details>
</details>

**3. Why compare a revised prompt against a baseline on held-out cases?**

<details><summary>Need a hint?</summary>

How could familiar examples make an improvement look stronger than it is?

<details><summary>Show answer and explanation</summary>

**Answer:** A baseline gives a starting comparison; held-out cases stay separate from development examples and help test whether the change generalizes.

**Why:** Repeatedly tuning to the same known answers can inflate apparent progress.

</details>
</details>

**4. A RAG answer is wrong. Which stages should you inspect?**

<details><summary>Need a hint?</summary>

Did the needed evidence reach the model in usable form?

<details><summary>Show answer and explanation</summary>

**Answer:** Check document preparation and chunking, search/index results, the retrieved passages and whether the answer faithfully uses them.

**Why:** Retrieval-augmented generation adds evidence; it does not guarantee that the right evidence was found or used correctly.

</details>
</details>

**5. Does prompt caching save a completed answer for reuse without checking it?**

<details><summary>Need a hint?</summary>

What part of a model request is reused?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Eligible caching reuses computation for a stable input prefix. The request still uses context, and the newly generated result still needs validation.

**Why:** Caching is neither durable memory nor proof that future outputs are correct.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/290899)

### Wrapping up!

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

<a id="c11-l084"></a>
#### 084. Course Wrap Up

Review the full path from a request to a verified application outcome. Use the expanded API (an interface that lets one program request work or data from another) and MCP (Model Context Protocol, a shared way for applications to connect to tools and data) notes for additional explanations. Course completion and personal-feedback surveys are different from professional certification scheduling (the system that starts a job at a specified time or trigger) and identity checks. Keep those administrative requirements separate from understanding the technical material.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287802)

