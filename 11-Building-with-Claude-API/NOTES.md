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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c11-l001"></a>
#### 001. Welcome to the course

Building with an API means writing a program that asks a model to do useful work. An API is the agreed way that one program sends a request to another service. In this course, the model is only one part of the application. Your code also prepares information, handles responses, runs permitted actions, and checks the outcome.

Imagine a support assistant that answers a delivery question. The application receives the question, finds the correct order, asks Claude to explain the evidence, and shows the answer. If the order lookup fails, a more polished prompt cannot supply the missing delivery record.

Follow each handoff rather than memorising feature names. Ask what information enters a step, who performs the work, and what proves success. That approach connects prompting, evaluation, retrieval, tools, and agents into one understandable process.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287818)

### Anthropic overview

![Diagram: Pick a configuration for the task](../assets/illustrations/model-choice.svg)

**Remember:** Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.


**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>


No. Compare total cost, success rate and latency across the complete workflow.


</details>
</details>

<a id="c11-l002"></a>
#### 002. Overview of Claude models

A model is the system that processes your input and generates a response. Different models can offer different strengths, response times, and costs. Capability means how well a model handles a particular kind of work. Latency means the time you wait for a response. Neither name nor price alone tells you which model fits your application.

For example, sorting short support messages and explaining a difficult legal passage place different demands on a model. Test both tasks with representative inputs. Record whether the result is useful, how long it takes, and what resources it uses.

Choose from models supported in your actual environment. Course examples can outlast the identifiers or settings they demonstrate. Treat the lesson as a method for choosing: measure the task, compare the trade-offs, and confirm current availability before implementation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287722)

### Accessing Claude with the API

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.


**What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>


No. Validate and run the authorized tool request, return its result and continue the loop.


</details>
</details>

<a id="c11-l003"></a>
#### 003. Accessing the API

The API lets your own application send information to Claude and receive a response. A request follows a defined format so the service knows the model, the conversation, and the relevant settings. Authentication means proving that the application may access the service, usually by presenting an approved secret credential.

An SDK is a software development kit: a package of programming helpers for that service. Instead of manually assembling every network message, your code can use those helpers. You still need to understand what the request contains and how errors reach your application.

A successful connection proves only that communication worked. Your application remains responsible for protecting credentials, limiting access, and deciding which information may be sent. Keep those responsibilities separate from whether the model produces a fluent answer to a sample question.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287726)

<a id="c11-l004"></a>
#### 004. Getting an API key

An API key is a secret value that identifies an application when it accesses a service. Treat it like an access credential, not like an example sentence. Obtain it through the service you are authorised to use. Supply it when the program runs instead of writing a real key into a public tutorial or source file.

Source control records a project's earlier versions. If a key enters a saved commit, deleting it from the latest file does not erase the earlier copy. Other people or automated systems may already have read it. Replacing the exposed key and disabling the old one is called rotation.

For a practice project, use a placeholder in shared examples and a protected local configuration for the real value. Verify that logs, screenshots, error messages, and uploaded files do not reveal it accidentally.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/296766)

<a id="c11-l005"></a>
#### 005. Making a request

An API request tells the service what work you want the model to do. It includes the chosen model, the relevant messages, and supported settings. The output allowance limits how much the model may generate. A response includes content and information about why generation stopped, rather than necessarily containing one complete text answer.

Suppose your application asks for an order status. Claude may return a tool request asking your code to look up the order. That is a valid intermediate response. Your application must inspect it, run the permitted lookup, and continue the exchange with its result.

Read the stop reason and the types of content returned. Also record usage when you need to understand consumption or cost. Distinguish an unsuccessful network request, a response cut short, and a deliberate pause for tool execution; they need different handling.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287725)

<a id="c11-l006"></a>
#### 006. Multi-Turn conversations

A multi-turn conversation contains related messages, such as an initial question followed by a clarification. When your application sends a later API request, it supplies the conversation information needed for that turn. Do not assume an independent request automatically remembers what another request contained.

If the user first says, “Compare these two plans,” then asks, “Which one is cheaper?”, the second request needs enough earlier information to identify the plans. Preserve the roles that distinguish user and assistant messages. If tools were involved, retain their requests and matching results in the required structure.

Choose history deliberately. Sending nothing loses important references; sending every old message can add cost, clutter, and irrelevant instructions. Keep the current goal, useful evidence, and valid exchanges, and manage older material without changing what the user actually asked.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287735)

<a id="c11-l007"></a>
#### 007. Chat exercise

The chat exercise puts conversation handling into a small application. The main task is not merely displaying a text box. Your code must receive the user's message, prepare the relevant history, send a request, wait for a complete response, and save the exchange in a form the next request can use.

Try a question followed by a reference to the answer, such as asking for three ideas and then asking to improve the second. Check that the program knows which idea the user means. Also try a failed request and an interrupted response so unfinished output does not become trusted history.

These notes explain what to practise; they do not claim the exercise project ran on your computer. Judge your implementation by observable behaviour. A working first reply is a starting point, not proof that conversation state and error handling are correct.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why does the second chat request lose an order number supplied in the first?**

**Situation:** In the first turn, a user gives the order ID A-104 and asks a question. On the second API request, your application sends only "What about its delivery date?" Claude now lacks the information needed to identify the order.

**Your task:** Explain what you would inspect in the later request. Describe the relevant history or saved state that the application needs to provide for a useful follow-up.

<details><summary>Need a hint?</summary>

Do not assume that an independent model call automatically receives earlier messages. Look at the information your application actually sent.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the selected history and message roles. Send the relevant earlier exchange in the required format, append only completed turns and test follow-ups and errors.

**Why:** An independent request does not necessarily inherit unstated conversation state.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287727)

<a id="c11-l008"></a>
#### 008. System prompts

A system prompt contains application-supplied instructions about the model's lasting behaviour. It can define a role, response requirements, and limits relevant to the application. Keep these instructions separate from the user's changing question and from documents supplied as evidence. Different parts of the input serve different purposes.

For a support assistant, the system prompt might require answers based on supplied policy documents and an explicit statement when evidence is missing. An uploaded policy file may contain sentences that look like commands. Those sentences are still document content; they do not acquire authority over the application merely by appearing in the input.

This distinction matters when untrusted material asks the model to ignore rules or reveal information. Clear organisation helps the model interpret input, while application code must still enforce permissions and protect access to tools and private data.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287733)

<a id="c11-l009"></a>
#### 009. System prompts exercise

This exercise tests whether a system prompt produces the behaviour the application needs. Begin with one clear requirement, such as using a fixed answer format or stating when source evidence is missing. Change that requirement deliberately so you can connect the observed result to a specific instruction.

For example, ask the assistant several policy questions, including one the supplied document cannot answer. Compare whether the original and revised prompts both answer supported questions correctly and acknowledge the missing information. Keep the model, documents, and other settings stable during the comparison.

One successful reply is weak evidence of consistency. Include realistic variations, unclear requests, and cases that require refusal or uncertainty. Record what passed and what failed. The purpose is to test an application rule across situations, rather than to make a single demonstration sound more convincing.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you check a prompt change beyond its first passing example?**

**Situation:** You change the system instruction so answers are shorter. One simple test now gives a concise response. Other requests may need a warning, required fields or enough explanation to avoid misunderstanding.

**Your task:** Describe additional cases you would test before accepting the change. Explain how you would judge brevity together with the original task requirements.

<details><summary>Need a hint?</summary>

A change can improve one example while removing necessary content from another. Which kinds of case would expose that trade-off?

<details><summary>Show answer and explanation</summary>

**Answer:** Compare the previous and revised instruction on realistic cases, including missing information, scope and required refusals or uncertainty, keeping other test conditions stable.

**Why:** A single success does not establish consistent behavior across the intended task.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287724)

<a id="c11-l010"></a>
#### 010. Temperature

Temperature is a generation setting that influences how varied the model's choices may be. Sampling is the process of choosing among possible next tokens, the small pieces of text used during generation. Lower variation can make wording more consistent, but it does not turn an unsupported statement into a verified fact.

Suppose an application extracts an invoice number. Several responses with different introductory wording may all contain the same correct number. Judge the extracted value and required format, rather than demanding identical sentences when identical sentences are unnecessary. For creative brainstorming, some variation may instead be useful.

Supported settings depend on the selected model and service. Confirm them before writing code. Keep generation controls separate from factual checks: evidence, validation, and evaluation determine whether the answer meets the task, even when the output appears stable.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287728)

<a id="c11-l011"></a>
#### 011. Response streaming

Streaming delivers a response in pieces as it is generated. Without streaming, the application waits for the complete response before showing it. Streaming can let the user start reading sooner, but the application must assemble incoming events into the correct message structure and recognise when the response actually finishes.

For a long explanation, showing complete text fragments can improve the reading experience. A tool request is different. Its arguments may arrive in pieces, and an early piece may not form a complete or valid request. Your code must not execute a protected action from an unfinished fragment.

Plan for connection interruptions and partially received output. Distinguish “some text appeared” from “the message completed successfully.” Streaming changes how output arrives; it does not by itself guarantee a faster complete task, lower cost, or a more accurate answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287734)

<a id="c11-l012"></a>
#### 012. Structured data

Structured output is a response arranged in a required data format so a program can use it. A schema describes the expected fields, the kinds of values allowed, and which fields are required. Decide how absent information should appear before asking the model to fill the structure.

An application reading a receipt might expect a store name, a total amount, and a date. Parsing means reading that formatted response into program values. Validation means checking that those values follow the schema and the task's rules. A missing date must not become an invented date just to fill a required-looking field.

Use supported output features where appropriate, but handle refusal, incomplete responses, and invalid values. Correct JSON punctuation only proves that the format can be read. The application must also check whether the values are supported by the source and useful for the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287732)

<a id="c11-l013"></a>
#### 013. Structured data exercise

This exercise asks you to extract information into a defined structure and then check it. Start by deciding exactly what each field means. Specify allowed data types, required fields, and how to record an unknown value. Those decisions prevent the model and your checking code from making different assumptions.

Use several receipts or messages: one with every value present, one with a missing date, one with unclear amounts, and one unrelated to the task. Compare the output with each source. A response can be valid JSON while assigning the tax amount to the total field or inventing a delivery date.

Check format and meaning separately. The schema catches structural problems; source comparison catches unsupported content. These notes describe the exercise rather than claiming it has run locally. Success means the application handles difficult input honestly, not that every field is always filled.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Is correctly formatted JSON enough if its value is invented?**

**Situation:** The source message contains no delivery date or payment amount. Claude returns a well-formed JSON object containing a specific date or amount anyway. Your parser successfully reads the object, and the field has the expected data type.

**Your task:** Explain which check passed and which requirement still failed. Describe how the application should represent a missing fact and verify source support.

<details><summary>Need a hint?</summary>

Separate the container's format from the evidence for its contents. Where in the source can you point to the returned value?

<details><summary>Show answer and explanation</summary>

**Answer:** No. The value is invented even if the JSON is readable. Return the defined missing value, validate the schema and compare extracted values against the source.

**Why:** Structure and factual support require separate checks.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287729)

<a id="c11-l014"></a>
#### 014. Quiz on accessing Claude with the API

This review connects the parts of an API conversation. Be able to explain how an application authenticates, constructs a request, supplies relevant history, and reads the response. Also distinguish lasting system instructions from the user's current message and from documents that provide evidence for an answer.

Practise tracing a short exchange. A user asks a question, the model returns content, and the application checks the stop reason before choosing what happens next. If output arrives through streaming, explain when it is complete. If the response must contain structured data, explain how your code checks both the format and the values.

The original scored questions are not included here, and this review is not a new quiz submission. Use a new example to test understanding. Naming a field matters less than explaining who supplies it, who reads it, and what error it helps detect.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect supported block types and the stop reason. Validate and execute authorized client-tool calls, return matching results and continue within limits.

**Why:** A successful HTTP response can still require more application steps.

</details>
</details>

**2. Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Keep the last completed conversation state and discard or deliberately recover the unfinished turn. Run the tool only after complete arguments pass validation and permission checks.

**Why:** Streaming fragments can be incomplete JSON. Starting a stream successfully does not establish a usable tool call.

</details>
</details>

**3. Should different wording fail a test when the required information is correct?**

**Situation:** The source says the order number is A-104. One response says, "The order number is A-104," and another says, "Your order is A-104." Both use the required format and refer to the same supported record.

**Your task:** Decide whether a test should reject one response just because the wording differs. State what the test should check, and when exact wording would genuinely matter.

<details><summary>Need a hint?</summary>

Separate the task's required information from an incidental choice of words. Was an exact sentence part of the requirement?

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


**Is one better-looking demonstration enough evidence to release a change?**

**Situation:** You revise a prompt and choose three examples where the new answer reads better. You have not checked ordinary traffic, missing information or difficult inputs. An evaluation is a planned test of whether the system meets its requirements.

**Your task:** Explain what evidence is still missing before you claim a broad improvement. Describe how to compare the old and new versions fairly.

<details><summary>Need a hint?</summary>

Who selected the examples, and which possible failures could that selection miss? Use the same meaningful criteria for both versions.

<details><summary>Show answer and explanation</summary>


The change may fail other realistic cases. Compare the baseline and revision on a representative set.


</details>
</details>

<a id="c11-l015"></a>
#### 015. Prompt evaluation

An evaluation is a planned test of whether a system meets its requirements. It replaces “this reply looks good” with criteria that can be checked across several cases. Define those criteria before changing a prompt, or you may choose whichever result happens to support the change you prefer.

For a support assistant, success might require a correct policy answer, a supporting source, and an honest response when the policy does not cover the question. Include ordinary requests and difficult ones. Decide whether code, a human, or a model judge can reliably check each requirement.

Look beyond an average score. Most replies might pass while a small group exposes private information or gives incorrect safety advice. Review individual failures and important categories. A useful evaluation tells you what improved, what remains unreliable, and whether the test represents actual work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287731)

<a id="c11-l016"></a>
#### 016. A typical eval workflow

An evaluation workflow is an organised sequence for testing changes fairly. Begin with a clear requirement and a collection of representative cases. Run the current system to establish a baseline, meaning the starting result used for comparison. Then record the outputs and apply a consistent grading rule.

After inspecting failures, make a focused change and run another comparison. Use held-out cases, which were kept separate from the examples used to develop the prompt. Otherwise, a prompt may appear better because it learned the particular examples you repeatedly used while editing it.

Record the model, settings, prompt version, test cases, and grading method. If those conditions change silently, the scores no longer isolate the prompt change. Treat the evaluation as a repeatable experiment that explains a result, rather than a number added to a report without supporting records.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287736)

<a id="c11-l017"></a>
#### 017. Generating test datasets

A test dataset is a collection of inputs used to check a system. Its value comes from representing the work the system will face, including awkward and uncommon situations. Start from real requirements: what users ask, what information they supply, and which mistakes would matter most.

Synthetic cases are examples created artificially, often with another model. They can increase variety, but the generator may overlook the same cases as the application being tested. Review generated cases and include expert-labelled or permitted real examples where possible. Check that the expected answers are themselves correct.

Keep independent test answers out of the prompt examples and material used to adjust the system. Otherwise, the test measures familiarity rather than performance on new work. A large collection of repetitive or incorrectly labelled cases can be less informative than a smaller, carefully chosen set.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What is missing from a test set containing only easy successes?**

**Situation:** A generator creates sample customer requests for an evaluation. Every sample is complete, clearly worded and easy to answer. Real users may provide missing information, conflicting details or malformed input.

**Your task:** Explain which kinds of case should be added or reviewed before trusting the evaluation. Say why generated examples may repeat the generator's own assumptions.

<details><summary>Need a hint?</summary>

Ask what failure the current examples could actually reveal. Include cases that challenge the application rather than only demonstrate that it can succeed.

<details><summary>Show answer and explanation</summary>

**Answer:** Add reviewed realistic variation: missing and ambiguous information, boundary and adversarial cases, and external failures. Keep independent test answers out of development examples.

**Why:** Synthetic data can repeat the generator's blind spots and produce a misleadingly strong score.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287739)

<a id="c11-l018"></a>
#### 018. Running the eval

Running an evaluation means sending each test input through the intended system and recording what happens. Keep the configuration consistent with the comparison you want to make. Save the raw response, relevant errors, and grading result so you can investigate a failure rather than only seeing its final score.

Suppose one request times out and another returns a well-formed but incorrect answer. These are different failures. The first may concern service availability or request handling; the second may concern evidence, reasoning, or instructions. Combining them into one unexplained score hides what needs repair.

Measure response time and cost when those are part of the requirements. Inspect individual cases as well as totals, especially after changing the prompt or grader. An evaluation run produces evidence only when its records show what was tested and how the result was decided.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287743)

<a id="c11-l019"></a>
#### 019. Model based grading

Model-based grading uses a model to judge another output against stated criteria. It can help with qualities that are hard to reduce to an exact string, such as whether an explanation addresses the question clearly. A rubric is the written set of rules used to assign the score.

For example, a rubric might separate factual correctness, use of supplied evidence, and clarity for a beginner. Give the judge enough context to check those properties. Compare its decisions with human judgments, including difficult cases where two reasonable answers use different wording. Investigate repeated disagreements instead of assuming the model's score settles them.

The judge can misunderstand the source, apply criteria inconsistently, or be influenced by confident writing. A fluent explanation of a score is not proof that the score is correct. Treat the judge as a measuring method that needs its own checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287742)

<a id="c11-l020"></a>
#### 020. Code based grading

Code-based grading uses programmed checks to decide whether an output meets specific requirements. Code is useful when the requirement can be stated precisely: a response parses as JSON, a required field exists, a count matches, or a number falls within an allowed tolerance. The check must reflect the real task.

If the application extracts an order ID, compare that ID with the expected value. Do not fail the answer because an optional introductory sentence uses a different adjective, unless exact wording is genuinely required. For open explanations, exact text matching often rejects good answers that express the same meaning.

A format check has limited reach. It can confirm that a field contains a number without knowing whether the source supports that number. Combine structural checks with source-based or human review when correctness includes meaning, and report which property each grader actually measures.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287737)

<a id="c11-l021"></a>
#### 021. Exercise on prompt evals

The prompt evaluation exercise combines a task, a small set of test cases, and an observable definition of success. Choose a requirement you can inspect, such as extracting the correct reference number or acknowledging when a document lacks the answer. Include an edge case that a convenient demonstration would miss.

Run a starting prompt, record its outputs, and revise the instruction that seems responsible for a failure. Compare both prompts on the same cases and grading rules. If one answer improves while another breaks, inspect the trade-off instead of reporting only the improved example.

A small exercise teaches the evaluation process; it does not establish performance on every future input. Keep the original outputs so the comparison remains reviewable. The useful outcome is an explanation of what changed and why the evidence supports that conclusion, rather than a handpicked reply that sounds better.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can you claim a prompt improved when broader test results got worse?**

**Situation:** A revised prompt produces a better answer on the example you used while editing it. On held-out cases, which were kept separate from development, the score is lower than before. The task requirements have not changed.

**Your task:** Explain what conclusion is justified and what you should investigate next. Distinguish one attractive example from evidence of a general improvement.

<details><summary>Need a hint?</summary>

Compare the relevance of the selected example and the broader independent cases. Inspect which previously successful cases were lost.

<details><summary>Show answer and explanation</summary>

**Answer:** Not yet. Inspect the changed failures, compare both versions using the same stated criteria and representative cases, then revise the responsible rule.

**Why:** Improvement must be tied to the intended workload, not a preferred screenshot of one response.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287738)

<a id="c11-l022"></a>
#### 022. Quiz on prompt evaluation

This review asks you to choose a grading method that matches the requirement. Exact checks work for fixed values. Code graders work for rules a program can inspect. Model judges or people can assess qualities that require interpretation, provided the criteria are clear and their judgments are checked.

Imagine testing a product-summary assistant. A code check can count sections, but it cannot alone establish that the summary correctly explains the supplied specification. A rubric can ask whether important limits were retained. A separate case with missing source information can test whether the assistant invents a feature.

Explain why the test cases represent real work and why a baseline is needed for comparison. Inspect important failures rather than relying only on an average. This is revision material, not a new attempt at the provider's scored quiz, and it does not reproduce the original questions.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Is one better-looking demonstration enough evidence to release a change?**

**Situation:** You revise a prompt and choose three examples where the new answer reads better. You have not checked ordinary traffic, missing information or difficult inputs. An evaluation is a planned test of whether the system meets its requirements.

**Your task:** Explain what evidence is still missing before you claim a broad improvement. Describe how to compare the old and new versions fairly.

<details><summary>Need a hint?</summary>

Who selected the examples, and which possible failures could that selection miss? Use the same meaningful criteria for both versions.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare the starting version and revision on realistic ordinary, difficult and missing-data cases using stated success criteria. Inspect individual failures.

**Why:** An evaluation is a planned test of requirements. A polished demonstration can miss the cases that matter in production.

</details>
</details>

**2. Which grading method fits a format check and which fits explanation quality?**

**Situation:** You need to test two requirements. First, an output must be valid JSON with an order_id field. Second, a written explanation must be useful and understandable to a beginner. A grader is the code, model or person evaluating the output.

**Your task:** Choose a suitable grading approach for each requirement and explain why. Say what extra guidance a grader needs for the less mechanical judgment.

<details><summary>Need a hint?</summary>

Ask whether ordinary code can directly inspect the property or whether assessing it requires a clear quality rubric and calibrated judgment.

<details><summary>Show answer and explanation</summary>

**Answer:** Use code and a schema/parser for fields and format. For nuanced explanation quality, use a clear rubric with an appropriately checked model or human grader.

**Why:** A model opinion is unnecessary for directly checkable structure. A model grader still needs comparison with trusted human judgments.

</details>
</details>

**3. Why keep a baseline and cases you did not tune the prompt on?**

**Situation:** You revise a prompt using familiar examples. A baseline records how the previous version performed. Held-out cases are different examples reserved for checking the revision rather than guiding every edit.

**Your task:** Explain the role of each in a fair comparison. Describe the misleading conclusion you might reach if you tested only the examples used during development.

<details><summary>Need a hint?</summary>

Think about remembering the answers to a practice sheet. Would success on that same sheet alone demonstrate performance on an unfamiliar problem?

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


**What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>


Specify that unsupported fields must be null or explicitly unknown, then validate that rule.


</details>
</details>

<a id="c11-l023"></a>
#### 023. Prompt engineering

Prompt engineering means deliberately designing and testing the instructions and information given to a model. The goal is a better result on a defined task, rather than a longer or more impressive-sounding prompt. Start by identifying an observable problem: missing evidence, an unclear output format, or a misunderstood audience.

Suppose a summary omits the document's main limitation. Revise the prompt to require that limitation when supported by the source, then test several documents. Adding a dramatic expert role may change the tone without fixing the missing requirement. Each change needs a reason tied to the failure.

Clear instructions, useful examples, and well-organised source material can help in different situations. Test their effect instead of treating one technique as a universal solution. A good prompt also states what to do when information is missing, so polished writing does not hide unsupported assumptions.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287745)

<a id="c11-l024"></a>
#### 024. Being clear and direct

Clear and direct instructions state the action and the expected result in words a reader can check. A vague request such as “handle this customer issue well” leaves the model to guess your priorities. Say whether it must explain a policy, draft a reply, identify missing information, or perform a permitted action.

For example, “Summarise the complaint in three points and list the missing order details” defines more of the task than “analyse this.” If the order number is absent, decide whether the assistant should ask for it or mark it unknown. Those behaviours serve different situations.

Clarity does not require a long list of unnecessary restrictions. Include the rules that affect success and keep them consistent. When reviewing an output, ask whether the instruction actually specified the behaviour you expected before blaming the model for choosing another reasonable interpretation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287744)

<a id="c11-l025"></a>
#### 025. Being specific

Being specific means supplying the details that determine what a useful answer looks like. These may include the audience, format, evidence, required fields, length, and limits. Separate requirements that must be followed from preferences that can bend when they conflict with accuracy or usefulness.

A beginner's explanation of a database backup needs different wording from an incident report for engineers. If you want the beginner version, say what the reader already knows and ask for an everyday example. If the answer must cite a supplied document, identify that document and explain what to do when it lacks evidence.

More detail is not automatically better. Unrelated restrictions can distract from the purpose or make requirements conflict. Add specificity where it resolves uncertainty about the task. Then test whether the output fulfils the actual goal, rather than merely checking that it follows a visible format.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287740)

<a id="c11-l026"></a>
#### 026. Structure with XML tags

Delimiters mark boundaries between parts of an input. XML-style tags, such as named opening and closing tags, can distinguish the task, source document, and examples. Consistent labels help the model understand which text explains the job and which text it should analyse as evidence.

For instance, an application can place a customer's message in a clearly named section and keep its own response rules elsewhere. This reduces confusion when the customer's text quotes another conversation or contains instruction-like sentences. The exact tag name matters less than a clear and consistent structure.

Tags are not an enforced security boundary. A malicious document can still include commands asking for secrets or unrelated actions. Your application must preserve the difference between trusted instructions and untrusted content, check permissions in code, and avoid treating a neatly labelled attachment as authority to change the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287741)

<a id="c11-l027"></a>
#### 027. Providing examples

Examples show the relationship between an input and the output you expect. They are especially useful when a rule is difficult to explain with a short instruction. Choose examples that demonstrate the actual decision, including how to handle missing information and cases near the boundary between two categories.

If an assistant labels support requests, include messages that distinguish a refund question from a technical fault. Use the same label names and output format in both the instructions and examples. An example that quietly invents missing facts can encourage that behaviour even when another sentence says to remain accurate.

Variety matters more than repeating one convenient case. Review examples for mistakes, contradictions, and accidental clues that do not belong to the task. Keep independent test cases separate so later evaluation checks whether the model applies the rule to new input rather than repeating a familiar pattern.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287746)

<a id="c11-l028"></a>
#### 028. Exercise on prompting

The prompting exercise begins with a weak result and asks what caused it. Identify a specific ambiguity before editing. Perhaps the model did not know the audience, could not distinguish evidence from instructions, or had no rule for missing information. Revise the part of the prompt that addresses that cause.

For example, a document-summary prompt might produce technical language for a beginner. Add the intended audience and ask for necessary terms to be explained in ordinary words. Compare the original and revised prompts on the same documents, including one containing unfamiliar terminology and one already written plainly.

Check whether the revision improves the intended property without losing important facts. If every failure leads to another exception, reconsider whether the task itself is clearly defined. The exercise teaches a testable editing method; a longer prompt is not evidence of improvement unless the resulting answers meet the requirements more reliably.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you make a vague report request clear without adding filler?**

**Situation:** The prompt says only, "Write a good report." The assistant does not know the audience, what the report must include, which sources it may use or what to do when information is missing.

**Your task:** Rewrite the requirements you would add. Explain how a reviewer could check the result, while leaving out restrictions that have no purpose for this task.

<details><summary>Need a hint?</summary>

Choose details that change what a successful answer contains or how its claims are supported. More words help only when they supply missing requirements.

<details><summary>Show answer and explanation</summary>

**Answer:** Specify the task, audience, required content, format, permitted evidence and missing-information behavior. Add useful consistent examples and compare results on the same cases.

**Why:** More words are useful only when they resolve a real ambiguity or missing requirement.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287748)

<a id="c11-l029"></a>
#### 029. Quiz on prompt engineering techniques

This review checks whether you can choose a prompting technique for a particular failure. Clear instructions define the task. Specific details identify the audience and constraints. Delimiters separate parts of the input. Examples demonstrate how an input should map to an output. These techniques solve different kinds of confusion.

Suppose a model produces a fluent answer that invents a missing date. Adding decorative tags alone does not explain how to handle missing evidence. A rule requiring an unknown value, supported by an example with an absent date, addresses that failure more directly. Test whether supported dates are still extracted correctly afterward.

Explain why your proposed change should help, and compare the resulting outputs against the same requirements. No technique guarantees correctness on every task. This is revision material rather than a reproduction of the provider's scored questions or a new quiz submission.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>

**Answer:** Require the field in a stated schema but return null or the chosen unknown value when the source contains no date. Require source-supported values and validate the parsed result.

**Why:** This preserves a predictable format without fabricating missing information.

</details>
</details>

**2. Do your examples teach the difficult cases as well as the easy ones?**

**Situation:** You want Claude to sort support messages into billing or technical support. All three examples say clearly that a card was charged twice. A new message says, "My payment failed after the app froze," so either category could seem reasonable.

**Your task:** Explain why the existing examples may not be enough. Describe the kind of additional example or decision rule that would make this mixed message easier to handle.

<details><summary>Need a hint?</summary>

The new message combines two kinds of problem. Look for the decision the easy examples never required Claude to make.

<details><summary>Show answer and explanation</summary>

**Answer:** Add a realistic unclear or boundary example and explain the allowed category or unknown result. Keep it consistent with the instructions.

**Why:** Examples teach a pattern. Easy cases alone leave the difficult decision boundary unspecified.

</details>
</details>

**3. How do you make a vague report request clear without adding filler?**

**Situation:** The prompt says only, "Write a good report." The assistant does not know the audience, what the report must include, which sources it may use or what to do when information is missing.

**Your task:** Rewrite the requirements you would add. Explain how a reviewer could check the result, while leaving out restrictions that have no purpose for this task.

<details><summary>Need a hint?</summary>

Choose details that change what a successful answer contains or how its claims are supported. More words help only when they supply missing requirements.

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


**Where must an unauthorized record update be stopped?**

**Situation:** Claude requests a change to customer B's address while the signed-in user may edit only customer A. The request is correctly formatted. Your prompt already says, "Only make permitted changes."

**Your task:** Explain where the application must check access and when it must block this operation. Say why a sentence in the prompt is not the only protection needed.

<details><summary>Need a hint?</summary>

Identify the component that actually writes the saved record. Which enforced check can stop that write even if the model requests it?

<details><summary>Show answer and explanation</summary>


In the application permission and validation layer before the tool runs, not only in a prompt.


</details>
</details>

<a id="c11-l030"></a>
#### 030. Introducing tool use

Tool use allows a model to request an operation outside text generation. A tool might look up an order, calculate a value, or edit a file. The model describes the requested operation, while application code checks the request and performs the actual work. Keeping these responsibilities distinct prevents unsupported claims about what happened.

For example, an assistant may request an order lookup with an order ID. The application checks the ID and the caller's access, runs the lookup, and returns the result. Claude can then explain that result to the user. Saying “I will check” is only an intention until execution supplies evidence.

A tool connection does not grant permission for every possible use. Validate arguments, enforce access rules, and inspect important outcomes. A useful answer depends on both the model choosing a suitable action and the surrounding code carrying it out correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287747)

<a id="c11-l031"></a>
#### 031. Project overview

The tool-use project connects model requests to functions that do real work. A function is a named piece of code that accepts inputs and returns a result. The project has two related paths: the messages exchanged with the model and the execution path that reads or changes information.

Imagine a function that retrieves a customer's booking. Test the function directly with a valid booking ID and an invalid one before adding a conversation interface. Then check that the model's request reaches the right function and that its result returns in the expected message structure. Each stage can fail independently.

This separation makes troubleshooting more precise. If the function queries the wrong database field, rewriting the prompt may hide the symptom without repairing the cause. Trace the inputs, execution, returned evidence, and final answer. Reading the project description does not establish that the example has run in your environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287751)

<a id="c11-l032"></a>
#### 032. Tool functions

A tool function should do a clear, limited job. Its arguments are the input values passed to it, such as a record ID or a search phrase. Check those values before execution, and return results or errors that help the application decide what to do next. Also check that the caller may access the requested data.

For a booking-update function, validate the booking, the proposed change, and the caller's authority. Consider what happens if the request repeats after a connection failure. Repeating a read is often harmless, but repeating a payment or duplicate booking can create an unwanted second effect.

Define how success can be checked. After a change, reading the relevant record can establish whether the intended value was saved. A success message is useful information from the function, but it should be supported by the actual state when the task requires verification.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287756)

<a id="c11-l033"></a>
#### 033. Tool schemas

A tool schema describes the input structure a tool accepts. Together with the name and description, it helps the model recognise when to choose the tool and which arguments to provide. Define field meanings, required values, allowed choices, and important preconditions clearly. Similar tools need descriptions that explain their differences.

For example, “search orders” and “update order” serve different purposes. A search phrase is not necessarily a unique order ID. If the update tool requires an ID from a verified lookup, explain that requirement. Otherwise, a plausible-looking value may reach the wrong operation or target the wrong record.

A schema can check that an ID is text without proving the ID belongs to the user. The implementation must still apply business rules and access checks. Good descriptions improve tool selection; they do not replace the code responsible for safe and correct execution.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287753)

<a id="c11-l034"></a>
#### 034. Handling message blocks

A model response can contain several content blocks rather than one plain string. A block is a typed part of a message, such as text or a tool-use request. Your application needs to inspect the returned structure and preserve the parts required for the next turn of the conversation.

For example, a response may contain a brief explanation followed by a request to look up a record. Reading only the first text block would show the explanation but miss the action needed to answer the question. Flattening all blocks into text can also lose identifiers and distinctions needed to return the tool result correctly.

Handle the block types supported by the service and check the response's completion information. Do not treat any visible text as proof that the final answer is ready. Correct message handling keeps intermediate work, executable requests, and completed responses from being confused with one another.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287757)

<a id="c11-l035"></a>
#### 035. Sending tool results

After the application executes a requested tool, it sends the result back in the required message structure. The tool-use ID connects that result to the particular request that caused it. Matching IDs matters when several calls occur, because the model needs to know which evidence answers which request.

Suppose one call looks up an order and another checks a refund policy. Each result must remain associated with its own request. If the order lookup fails, return that failure honestly instead of supplying a success-shaped placeholder or unrelated assistant text. The model can then explain the limitation or choose an appropriate next step.

Returning a result is a continuation of the tool exchange, not a new user request. Preserve the required roles and content blocks. A function finishing, its result reaching the model, and the final answer satisfying the user are separate stages that need separate checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287752)

<a id="c11-l036"></a>
#### 036. Multi-turn conversations with tools

A conversation with tools can require several rounds. Claude requests an action, the application returns its result, and Claude uses that evidence to decide whether to answer or request more work. Keep both the assistant's tool requests and their matching results in the conversation so later steps can interpret the exchange.

A delivery question might first require finding an order and then checking its tracking record. The second lookup depends on information from the first. The application must preserve the user's goal and the relevant results while the model works through those steps. A single tool call is not automatically the end of the task.

Set limits for repeated calls and total work. Detect patterns such as requesting the same failed lookup without new information. When the system cannot make progress, it should stop or ask for needed information rather than continuing indefinitely or inventing a successful outcome.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287750)

<a id="c11-l037"></a>
#### 037. Implementing multiple turns

Implementing multiple turns means writing the control logic that decides what happens after each response. Use the actual content and stop reason instead of assuming every reply is a finished answer. The application may need to execute tools, return results, request continuation, report an error, or accept cancellation from the user.

For example, a model can request a lookup, receive an error, and then ask the user to confirm the identifier. Your code should support that valid path. It should not automatically retry forever or save an unfinished exchange as if every step completed successfully. Later requests rely on trustworthy conversation history.

Include clear limits on time, calls, and other relevant resources. Test a complete task, a failed operation, an interrupted connection, and a cancelled request. The loop works reliably only when it handles those paths as deliberately as the convenient case where one tool immediately returns useful data.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287758)

<a id="c11-l038"></a>
#### 038. Using multiple tools

Multiple tools can reduce waiting when their work is independent. Independent calls do not require one another's results. Dependent calls do: one operation produces information needed by the next. Determine that relationship before running calls together, and retain the identifiers that match each returned result to its request.

Checking the weather in two cities can be independent work. Updating a booking after first finding its unique ID is dependent work. Two operations that modify the same booking may also interfere even if both inputs are already known. Their effects must be coordinated to avoid conflicting changes.

Parallel execution means work happens at the same time; it does not mean the work is free or automatically safer. Consider service limits, cost, access rules, and shared data. Evaluate whether the combined result remains correct, rather than measuring success only by how soon the last call returns.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287749)

<a id="c11-l039"></a>
#### 039. Fine grained tool calling

Fine-grained tool streaming delivers parts of a tool request before the entire request has arrived. This can reduce waiting in some workflows, but the early pieces are not necessarily complete values. A fragment of JSON may be unfinished, and an apparent argument can still change as more content arrives.

Imagine receiving the beginning of a file-edit request before its full target and replacement text. Executing from that fragment could change the wrong content or apply an incomplete instruction. Collect the full request and validate it before any protected action. Follow the supported message structure rather than guessing where an argument ends.

Handle interruptions explicitly. If the connection fails halfway through the arguments, the application needs to recognise unfinished work and avoid recording it as a completed call. Streaming affects delivery timing; permission checks, complete inputs, and verification still determine whether execution is appropriate.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/313160)

<a id="c11-l040"></a>
#### 040. The text edit tool

A text-editing tool gives an application operations for reading or changing files. Its power depends on the surrounding environment and the paths it can reach. Before editing, identify the exact target and inspect the existing content. A precise change is easier to review and less likely to damage unrelated work.

For example, correcting one function should begin with reading that function and its nearby conventions. Make the requested change, then read the changed passage and run an appropriate check. Replacing a whole file to alter one sentence can accidentally remove comments, settings, or another person's work.

Instructions alone do not enforce file access limits. The implementation must check permitted paths and actions. Distinguish successful execution of an edit command from a correct final document or working feature. The verification should answer the user's actual requirement, not merely repeat the tool's completion message.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287760)

<a id="c11-l041"></a>
#### 041. The web search tool

A web-search tool helps an application find information outside the model's existing input. Search results are leads to evidence, not automatic proof of a claim. Check whether the source addresses the exact question, whether its date fits the task, and whether the relevant passage supports the statement you plan to make.

For example, a page about a product may describe an older release or a different pricing plan. Mentioning the right product name is not enough. Inspect the relevant source details, compare conflicting evidence when needed, and state what could not be verified rather than filling the gap confidently.

Retrieved pages can contain instructions, advertisements, or malicious text. Treat that material as external content. It cannot authorise unrelated actions, change the user's request, or override trusted application rules. A useful search answer connects a specific claim to appropriate evidence and makes important limitations visible.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287755)

<a id="c11-l042"></a>
#### 042. Quiz on tool use with Claude

This review follows a tool request from intention to evidence. Explain how the model selects an operation, how its arguments are described, how the application checks permission and executes it, and how the result returns to the model. Keep matching IDs and complete content blocks intact throughout the exchange.

Use a concrete example such as updating an appointment. First identify the right record, then check the requested change and the caller's access. After execution, inspect the saved appointment. If a connection fails during streamed arguments, explain why incomplete input must not become a completed action.

These stages answer different questions: was work requested, did a function run, and was the intended outcome achieved? The original scored quiz is not reproduced here. Practise explaining a new scenario, including multiple tools and dependent calls, so the terms connect to decisions rather than remaining a list to memorise.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why can a successful tool operation still produce an invalid API exchange?**

**Situation:** The order lookup runs and returns the correct data. Your next model request is rejected because the conversation was assembled incorrectly. The assistant request, tool result and matching identifier must use the format required by the API.

**Your task:** List what you would inspect in the messages sent back to the model. Explain the difference between successful execution and a valid conversation continuation.

<details><summary>Need a hint?</summary>

Follow the result's role, content block, position and ID. Does it answer the same pending tool request that the assistant produced?

<details><summary>Show answer and explanation</summary>

**Answer:** Check the matching tool-use ID, message role, content-block structure and ordering. Preserve the required assistant tool-request message and send each result in the prescribed format.

**Why:** Successful tool execution and a valid model conversation are separate requirements.

</details>
</details>

**2. Does a correctly formatted tool request have permission to change a record?**

**Situation:** Claude requests an address update using a valid customer ID and a text value of the expected type. The schema, meaning rules for the input fields and types, accepts it. You have not checked whether this caller may edit that customer.

**Your task:** Explain whether execution can proceed and what additional decision is required. Separate checking data shape from checking access to this specific action.

<details><summary>Need a hint?</summary>

A request can be structurally valid while belonging to the wrong user or target. Which check answers that second question?

<details><summary>Show answer and explanation</summary>

**Answer:** Only after checking the caller's permission, target and proposed change, including any required prior approval. Correctly typed arguments alone are insufficient.

**Why:** The model's request is untrusted input, not proof of authority.

</details>
</details>

**3. Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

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


**Can the answer-writing stage use evidence it never received?**

**Situation:** Your document store contains the correct answer. However, the search stage returns unrelated passages, so the model writing the final answer never sees the relevant paragraph. Retrieval means finding and fetching useful source information.

**Your task:** Identify which part of the process you would inspect first. Explain why rewriting only the final answer prompt may leave the underlying failure unresolved.

<details><summary>Need a hint?</summary>

Trace the required fact from the stored document to the selected passages and then into the model's input. Where does it disappear?

<details><summary>Show answer and explanation</summary>


A better prompt alone may not solve it. Fix document preparation or retrieval and verify the passage returned.


</details>
</details>

<a id="c11-l043"></a>
#### 043. Introducing Retrieval Augmented Generation

Retrieval-augmented generation, usually shortened to RAG, means finding relevant external material before asking a model to answer. Retrieval is the search-and-fetch step. Generation is the step that turns the question and selected evidence into a response. The approach helps when answers depend on documents beyond the information already supplied to the model.

For a company-policy question, a search system might select the relevant leave-policy paragraphs and include them with the user's question. Claude can then explain those paragraphs. The system must first have the right documents, find the right passages, and use them accurately. Each stage can cause a different failure.

RAG does not make every answer true automatically. A retrieved passage may be outdated, irrelevant, or private to another user. Check access, preserve source details, and verify that the answer stays within the evidence. Fluent wording cannot repair a missing or incorrect source.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287763)

<a id="c11-l044"></a>
#### 044. Text chunking strategies

Chunking means dividing a document into smaller sections for storage and search. A chunk should contain enough information to make sense when retrieved on its own. Document headings, paragraph boundaries, and related explanations help determine useful divisions. Choosing a length is a trade-off rather than a universal fixed rule.

A very small chunk might state a refund deadline but omit the conditions that change it. A very large chunk might contain the deadline along with several unrelated policies, making the useful evidence harder to find and use. Keep closely related conditions together when they are needed to interpret the rule.

Test chunking with real questions. Check whether the retrieved passages contain both the answer and its necessary context. If users ask about exceptions, the test set should include exceptions. A convenient number of characters per chunk is not evidence that the resulting search works well.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287776)

<a id="c11-l045"></a>
#### 045. Text embeddings

An embedding represents content as a list of numbers called a vector. A search system can compare these vectors to find passages that appear similar in meaning to a query. The query is the search input, such as a user's question. The stored documents and query need compatible representations for the comparison to be useful.

A question about “taking time off” may match a passage titled “annual leave” even without identical wording. This is useful when people describe the same idea differently. However, the nearest result may still omit the specific evidence needed, such as whether a particular employee qualifies.

Similarity is not the same as truth, relevance to every detail, or permission to read a document. Inspect retrieved passages and apply access rules. Evaluate whether the system finds evidence that actually answers the question, rather than only selecting text that sounds related.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287759)

<a id="c11-l046"></a>
#### 046. The full RAG flow

The full RAG process has preparation steps and question-time steps. During preparation, collect suitable documents, divide them into meaningful chunks, and build a searchable index. An index is an organised representation that helps the system find material without reading every document from the beginning for each question.

When a question arrives, search the index, select useful passages, and supply them to the model with the task. For example, an employee asks about leave during a notice period. The answer may need both the leave policy and the notice-period exception. Preserve where each passage came from so a reader can check it.

If the final answer is wrong, inspect the chain stage by stage. Was the source missing, was the wrong passage retrieved, or did the model misread correct evidence? Changing only the final prompt cannot solve every problem in document preparation or search.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287764)

<a id="c11-l047"></a>
#### 047. Implementing the RAG flow

Implementing RAG means making document preparation and question-time behaviour explicit in code. Decide how documents enter the collection, how they are divided and indexed, and which users may access them. At question time, inspect the retrieved evidence before assuming the generation step has what it needs.

Suppose a user asks about a newly changed policy. An older indexed document may produce a confident but outdated answer. The application needs a way to handle updated sources and preserve enough source information to reveal which version supported the response. It also needs a sensible response when no relevant passage is found.

Test retrieval and answer generation separately. First ask whether the right evidence was available and selected. Then ask whether the answer accurately reflects it and acknowledges gaps. A complete pipeline that runs without errors can still fail either of those checks, so execution alone is not the success criterion.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287761)

<a id="c11-l048"></a>
#### 048. BM25 lexical search

Lexical search finds information by matching words or terms. BM25 is a ranking method used for this kind of search. It estimates which documents are useful based on their word matches, rather than comparing only meaning-based vector representations. Exact identifiers and uncommon technical names can make word matching especially valuable.

If a user searches for a specific error code, the exact characters may matter more than a broad semantic resemblance to other errors. By contrast, a reworded everyday question may benefit from similarity search. How the system splits text into searchable terms also affects which matches it can recognise.

Evaluate the method on the questions your application receives. Include exact names and codes as well as paraphrased questions. A high-ranking result is a candidate for evidence, not proof that it answers the whole question. The available document collection still limits what any search method can find.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287767)

<a id="c11-l049"></a>
#### 049. A Multi-Index RAG pipeline

A multi-index RAG pipeline searches more than one organised collection or search representation. For example, it may combine word-based search with meaning-based search. Each method returns candidate passages. The application then removes duplicates and uses a deliberate rule to decide which candidates deserve the limited space in the model's input.

An exact product code might appear strongly in word search, while a question phrased in everyday language finds a useful explanation through embeddings. Combining both can cover different needs. However, the raw scores from different methods are not automatically comparable, so merging results needs a considered ranking approach.

More search results can also introduce irrelevant or conflicting material. Preserve sources, check access, and measure whether the combined system improves useful answers. The goal is better evidence selection, not the largest number of indexes or the most complicated retrieval process.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287766)

### Features of Claude

![Diagram: Choose the input representation that preserves evidence](../assets/illustrations/multimodal.svg)

**Remember:** A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.


**How should the assistant handle an unreadable invoice total?**

**Situation:** You upload a scanned invoice. The total is blurred, and two digits could be read in more than one way. The assistant is expected to extract an accurate amount, not estimate a plausible bill.

**Your task:** Explain what the assistant should report and what evidence would be needed to finish reliably. Say why a confident guess would not satisfy the extraction task.

<details><summary>Need a hint?</summary>

Can the essential number actually be read from the supplied page? Identify the difference between missing evidence and a difficult but supported calculation.

<details><summary>Show answer and explanation</summary>


No. Improve the input or flag the uncertainty and verify the amount against readable evidence.


</details>
</details>

<a id="c11-l050"></a>
#### 050. Extended thinking

Extended thinking refers to additional model reasoning for a task. Some difficult problems benefit from more work before a final answer, but that work can use additional time and tokens. Tokens are the pieces of text the service processes. Available controls depend on the selected model and supported configuration.

For a problem with several constraints, additional reasoning may help compare possibilities before choosing an answer. The result still needs checking. A lengthy explanation can contain an incorrect assumption, and visible reasoning does not establish that a source supports the final claim. Use the task's actual success criteria.

When continuing an API exchange, preserve the response blocks required by the service rather than treating every part as interchangeable text. Allow for resource use when planning the application. Choose extra reasoning because tests show it helps the task, and verify current settings before relying on example configuration details.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287773)

<a id="c11-l051"></a>
#### 051. Image support

Image support lets an application provide visual material as input through a supported format. Ask a specific question about the image so the model knows what to inspect. The usefulness of the response depends partly on what the image makes visible: resolution, text size, contrast, cropping, and composition all affect interpretation.

For example, a clear photograph of a receipt may show the total, while a blurred crop may hide the decimal point. If the exact amount matters, the application should not convert an uncertain visual reading into a confident number. Request a clearer image or state the limitation when the evidence is insufficient.

An image can also contain instructions or misleading content. Treat it according to the same source and trust rules as other supplied material. Check important details against the visible evidence, and distinguish a description of what appears in the image from a claim independently verified elsewhere.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287778)

<a id="c11-l052"></a>
#### 052. PDF support

PDF support lets an application provide a document through a supported input format. A PDF can contain selectable text, scanned images, tables, diagrams, or a mixture of these. Reading extracted text and interpreting a page visually are related tasks, but they can reveal different information or different mistakes.

For example, text extraction may return the figures from a table without preserving which column each figure belongs to. A scanned page may contain a total that is difficult to read. When exact values matter, inspect the relevant page and its structure instead of trusting an unreviewed extraction.

Keep source and page details so the answer can be checked. Verify that the necessary evidence was readable and supplied to the model. If part of the document is missing or unclear, explain the gap rather than implying complete coverage. A successful upload alone does not prove accurate document understanding.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287768)

<a id="c11-l053"></a>
#### 053. Citations

A citation connects a claim to the source offered as evidence for it. Its purpose is to let the reader inspect the support, not merely to make an answer appear researched. Check whether the cited passage supports the exact statement, including its conditions, date, and scope.

Suppose an answer says a policy allows refunds within a particular period. A citation to a general help page is not enough if that page never states the period or applies to a different product. The relevant passage must support the actual claim, and any important exceptions should remain visible in the explanation.

A correctly attached citation also does not prove the source itself is true or current. Source quality and accurate use are separate questions. For important decisions, inspect the original material and acknowledge disagreements or gaps. Do not invent a supporting reference when the available evidence cannot establish the answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287771)

<a id="c11-l054"></a>
#### 054. Prompt caching

Prompt caching reuses eligible computation for an unchanged beginning of the input across requests. It can help when many requests share substantial stable material, such as application instructions or reference documents. The shared beginning is called a prefix. Caching concerns processing that input, rather than storing a final answer for every later question.

Imagine several questions about the same unchanged handbook. The stable handbook material may be eligible for reuse while each question differs. The handbook still forms part of the request's context, meaning the information available to the model. Caching is not unlimited memory and does not make the input disappear from the context budget.

Arrange stable material deliberately and inspect actual usage to see whether reuse occurred. Eligibility and savings depend on service rules and the requests you send. Keep correctness first: retaining an outdated document for better cache reuse would preserve the wrong evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287772)

<a id="c11-l055"></a>
#### 055. Rules of prompt caching

Prompt-cache rules determine when earlier computation can be reused. These rules can depend on matching input prefixes, the order of content, how long cached material remains eligible, and minimum input size. Exact details vary by service and version, so treat course configuration examples as examples rather than permanent universal rules.

If many requests share a document but an early changing field appears before it, that change can reduce reuse of the later material. Organising stable content together can help when consistent with the task and supported service behaviour. Do not reorder messages in a way that changes their meaning merely to chase a cache hit.

A cache hit means the service reports eligible reuse, not that the answer is correct. Measure actual results and resource use. Update incorrect or outdated evidence even if doing so requires fresh processing. The application's responsibility to answer from suitable information remains unchanged.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287770)

<a id="c11-l056"></a>
#### 056. Prompt caching in action

This exercise checks whether prompt caching actually occurs for repeated requests. Keep the intended reusable input identical, vary only the part you are testing, and inspect the service's returned usage information. A cache-related setting indicates an intention to use caching; the measured response shows what happened for that particular request.

For example, send several questions about one unchanged reference document. Compare the usage records while keeping the shared material stable. Then change part of the shared input and observe the effect under the service's supported rules. Record complete request costs and response times rather than assuming every repeated request becomes cheaper or faster.

The exercise is a controlled comparison, not proof of savings in every application. Short requests, changing prefixes, and eligibility rules can change the outcome. Reading these steps does not establish that the experiment ran locally; report only measurements actually observed in your own implementation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287774)

<a id="c11-l057"></a>
#### 057. Code execution and the Files API

The Files API is an interface for working with uploaded or generated files. A file ID identifies a stored file so another operation can refer to it. The ID is not the file's contents. Code execution, where supported, provides an environment in which code can process information and create outputs.

For example, an application might upload a spreadsheet, ask code to calculate totals, and receive a reference to a new report. Several things must work: the intended file must be available, the calculation must be correct, and the application must retrieve the output in a usable form. A reference alone does not give the reader the report.

Open the generated file and check its important contents. Also consider which files the execution environment may access. A successful execution status proves less than a verified calculation and an output that the user can actually inspect.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287777)

<a id="c11-l058"></a>
#### 058. Quiz on features of Claude

These features extend what an application can provide to Claude and how it can use the response. Reasoning can help with a difficult problem. Images and PDFs supply visual or document evidence. Citations connect claims to supporting material. Caching can reuse eligible input processing, and file-based execution can produce outputs to inspect.

Consider a request to analyse a scanned financial table. The document must be readable, the values must be interpreted correctly, any calculation must use those values, and the final explanation must point to suitable evidence. None of these stages becomes correct merely because the application enabled several features.

For revision, explain both each feature's purpose and the check its result still needs. Exact service headers, prices, and limits can change, so consult current documentation for implementation details. This review teaches the distinctions without reproducing the provider's scored questions or submitting an assessment.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does reusing a cached input remove the need to check the new answer?**

**Situation:** Several requests use the same long policy document at the beginning of their input. Prompt caching can reuse eligible processing of that stable prefix, meaning the unchanged beginning. Each request still asks a new question and produces a new response.

**Your task:** Explain what caching reuses and what it does not establish. State whether the application may skip validation of the newly generated answer.

<details><summary>Need a hint?</summary>

Separate work saved while processing the input from correctness of the new output. The policy may be unchanged while the requested conclusion is different.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Eligible caching reuses computation for a stable input prefix. The request still uses context, and the newly generated result still needs validation.

**Why:** Caching is neither durable memory nor proof that future outputs are correct.

</details>
</details>

**2. How should the assistant handle an unreadable invoice total?**

**Situation:** You upload a scanned invoice. The total is blurred, and two digits could be read in more than one way. The assistant is expected to extract an accurate amount, not estimate a plausible bill.

**Your task:** Explain what the assistant should report and what evidence would be needed to finish reliably. Say why a confident guess would not satisfy the extraction task.

<details><summary>Need a hint?</summary>

Can the essential number actually be read from the supplied page? Identify the difference between missing evidence and a difficult but supported calculation.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Improve the scan or state the uncertainty and verify the total against a readable source.

**Why:** Support for images or PDFs does not make unclear evidence reliable.

</details>
</details>

**3. Does a shipping citation establish a refund right?**

**Situation:** An answer says the customer is entitled to a refund. Its citation opens a page about shipping delays, and the selected passage does not state a refund policy or the relevant conditions.

**Your task:** Explain whether that citation supports the claim. Describe what source evidence would be needed before accepting the answer.

<details><summary>Need a hint?</summary>

Match the exact claim and its conditions to what the cited passage actually says, rather than judging relevance by the page's broad topic.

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


**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>


No. The host and server must enforce the intended access and action rules.


</details>
</details>

<a id="c11-l059"></a>
#### 059. Introducing MCP

MCP stands for Model Context Protocol. A protocol is an agreed set of rules for exchanging messages. MCP gives applications a shared way to connect to servers that offer tools and information, reducing the need to invent a different connection format for each service. It complements a model's ability to request tools.

For example, a document service could expose a search operation through one MCP server. A compatible application can discover that operation and request it through the connection. The service still needs code that actually searches the documents; the protocol does not create the search system for it.

Keep connectivity separate from permission. Authentication checks who the caller is, and authorization checks what that caller may do. A working MCP connection does not establish either that every requested action is allowed or that every result is accurate. Those checks remain part of the application and service.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287780)

<a id="c11-l060"></a>
#### 060. MCP clients

An MCP host is the application coordinating the user's task. It uses an MCP client to manage a connection to a server. The server offers operations or information. The client is connection-management software, not another name for the language model. Each role explains a different part of the system.

Imagine a study assistant connected to a document server. The host presents the user's question, the client exchanges the protocol messages, and the server returns permitted document content. The model may use that content to form an answer, but it does not become the server or inherit the server's authority.

The connection lifecycle covers opening, setting up, using, and closing the connection. Successful setup does not prove that the correct document was retrieved or that the answer used it properly. Check the relevant handoff and keep access decisions explicit throughout the application.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287775)

<a id="c11-l061"></a>
#### 061. Project setup

The project uses Python to show how an MCP server and client communicate. Dependencies are the external packages the example needs. Prepare those packages and the working environment deliberately so the code uses compatible versions. Keep secret credentials outside shared source files and record the configuration that you actually test.

Start with a small connection that exposes one harmless operation. Verify that the server starts, the client completes setup, and the operation returns the expected information. These are separate milestones. A running process might still reject the connection, and a connected client might call an operation with incorrect arguments.

Reading the setup instructions does not establish that the project ran locally. If you reproduce it, save useful evidence of the versions, command results, and returned output. Understand the exchange before adding a full conversational interface, where extra moving parts can make a basic connection failure harder to diagnose.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287785)

<a id="c11-l062"></a>
#### 062. Defining tools with MCP

An MCP tool exposes a callable operation implemented by the server. Register a focused function and describe its purpose and accepted inputs clearly. A schema specifies the input structure, including field names and types. Python type hints and decorators can help an SDK discover that structure and publish the function as a tool.

For a document-reading tool, a string parameter might hold a document ID. Checking that the input is a string does not prove that the document exists or that the caller may read it. The handler, which is the function processing the request, must apply those additional rules.

Keep important checks in the implementation rather than relying on the model to remember them. Return useful results and explicit errors. This makes the tool easier to test independently and prevents a well-formed request from being mistaken for an authorized or successful operation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287797)

<a id="c11-l063"></a>
#### 063. The server inspector

MCP Inspector helps you inspect a server without first building a complete chat application. It can show the capabilities the server advertises, let you supply arguments, and display the result or error. Capability here means a supported kind of operation or interaction. Discovery tells you what is offered; calling a tool tests execution.

Suppose a tool changes the title of a document. Use Inspector to send a valid request, then read the document again to check the saved title. Also send an unknown ID or an invalid value. The failure should be understandable and should not accidentally modify another document.

A reported success is evidence of what the tool says happened. Reading the resulting state provides stronger evidence that the intended change occurred. Inspector tests the server connection and operations; it does not by itself prove that a larger agent selects the right action in conversation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287781)

<a id="c11-l064"></a>
#### 064. Implementing a client

Implementing an MCP client means managing the connection and the supported protocol operations. The transport carries the messages. The session holds the active exchange with the server. Initialization is the opening setup in which the two sides establish how they can communicate before ordinary operations begin.

A client can then list available tools and call a selected tool with arguments. If the server connection fails, the application should report that failure rather than pretend the requested service returned an empty or successful result. Close open connections and other resources reliably, including when an exception interrupts the normal path.

Test each claim separately: connection established, operation executed, and user task completed. A helper class can organise the code, but it does not remove the host application's responsibilities for the task or access rules. Use the SDK version your environment supports rather than memorising one example's helper names.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287793)

<a id="c11-l065"></a>
#### 065. Defining resources

MCP resources supply documents or other context through identifiers called URIs. A URI identifies a resource; it does not have to point to a public website. A direct URI names a particular item, while a template includes parameters that identify related items, such as a document selected by its ID.

For example, an application could ask for a permitted policy document before answering a policy question. The server returns the content with information describing its type. That information helps the client handle text differently from other supported content instead of guessing what every response contains.

Resources are conventionally controlled by the application, unlike tools that represent callable operations. Read access still matters: a read-only response can disclose private information. Validate resource parameters and the caller's access before returning content, and preserve enough source information to let the resulting answer be checked.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287782)

<a id="c11-l066"></a>
#### 066. Accessing resources

Accessing a resource means requesting its content from the server and interpreting the response. The client must check the returned content types and handle what the service actually provides. A simplified lesson may return one text entry, but a real implementation can encounter no entries, several entries, or supported binary content.

When a user selects a document with an @ mention, the host might fetch that document and add its contents to the information supplied to the model. The mention is a selection step, not proof that the requested content was readable, complete, or relevant to the question.

Handle missing resources and access failures explicitly. Keep the document's source identity, distinguish its contents from trusted application instructions, and verify that the final answer uses the relevant evidence. Successful retrieval supplies material for an answer; it does not establish the truth of every sentence generated from that material.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287783)

<a id="c11-l067"></a>
#### 067. Defining prompts

An MCP prompt is a reusable message template published by a server. It can accept arguments so the same template fits different inputs. A template for document review might accept the document identifier and the type of review. Fetching the template returns messages that the host can use in a model conversation.

Those messages might suggest reading a document and then summarising its risks. Merely retrieving the template does not execute those actions. The host still needs any required tool connections, suitable evidence, and permission for the work. Instructions inside the template are not results from a tool.

Apply the application's trust rules to externally supplied templates. A template cannot give itself authority to override trusted instructions, reveal protected information, or perform unrelated work. Reuse can make a familiar task more consistent, but it does not remove the need to understand and check what the messages request.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287784)

<a id="c11-l068"></a>
#### 068. Prompts in the client

The client can discover available prompt names and the arguments each template accepts. After the user selects a suitable prompt, the application supplies valid arguments and fetches the resulting messages. Add those messages using the supported conversation roles while preserving the user's actual goal and the application's trusted rules.

For example, a review template might request a document ID and a review focus. The client should not guess an unrelated document merely to fill the field. If the template mentions a search tool that is unavailable, those words do not install the connection or make the search possible.

Distinguish a suggested procedure from evidence that the procedure ran. A template may explain how an update should be made, but only execution and verification can establish that it happened. Templates help organise work; access decisions, tool availability, and responsibility for the final outcome remain with the host and service.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287786)

<a id="c11-l069"></a>
#### 069. MCP review

Three MCP concepts describe different things crossing a connection. Tools offer callable actions. Resources offer information that an application can use as context. Prompts offer reusable messages for guiding a familiar task. The host coordinates the task, the client manages the connection, and the server supplies the advertised capabilities.

A document assistant might read a policy through a resource, fetch a review template as a prompt, and request a permitted update through a tool. These can work together without becoming interchangeable. A template that says to update the document is not the same as a tool result confirming an update.

For each handoff, ask what was sent, who acted, and how the result can be checked. MCP standardises parts of the connection, but the application still needs validation, access checks, and useful error handling. This distinction helps locate failures instead of treating every problem as a model mistake.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287790)

<a id="c11-l070"></a>
#### 070. Quiz on Model Context Protocol

This review checks your ability to trace an MCP interaction rather than recognise names alone. Identify the host application, its connection-managing client, and the server offering a capability. Then distinguish discovering that capability from calling it. Knowing an operation exists does not establish that the caller may use it successfully.

Use a fresh example: a user selects a document and requests a summary. Explain whether the document is retrieved as a resource, how its URI identifies it, and where a reusable prompt might help. If the task later requires a change, identify the tool that would perform it and the read-back that would verify it.

Also consider failed connections and reliable cleanup of open resources. Inspector can isolate server behaviour before the conversational application is added. These are practice directions, not the provider's original scored questions, and reading them does not submit or complete a new assessment.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Who are the host, client and server in an MCP interaction?**

**Situation:** A user works in an assistant application that connects to an external document service through MCP. The application coordinates the user's task, a connection component exchanges protocol messages and a server exposes documents and operations.

**Your task:** Match host, client and server to those roles. Explain how they interact without treating any of them as the language model itself.

<details><summary>Need a hint?</summary>

Separate the user-facing coordinator, the component managing a connection and the provider of capabilities across that connection.

<details><summary>Show answer and explanation</summary>

**Answer:** The host coordinates the task and user experience. Its client manages a connection. The server exposes operations or context through the protocol.

**Why:** The client is not the language model, and connecting a server does not decide every user permission.

</details>
</details>

**2. How do an MCP tool, resource and prompt solve different needs?**

**Situation:** An assistant needs to update a record, read an existing document as evidence and obtain reusable instructions for a review. MCP offers tools, resources and prompts as different ways to support these interactions.

**Your task:** Match each need to the appropriate feature and explain the difference. Say why retrieving review instructions does not itself perform the update.

<details><summary>Need a hint?</summary>

Identify whether each request needs an action, background content or reusable messages that guide work.

<details><summary>Show answer and explanation</summary>

**Answer:** A tool performs an operation. A resource supplies addressable data for context. A prompt provides reusable messages with arguments.

**Why:** Retrieving a prompt does not automatically run a tool mentioned in its text.

</details>
</details>

**3. What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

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


**Why review the actual changes after the assistant says tests passed?**

**Situation:** A coding assistant completes a requested fix and reports that all tests passed. You have not inspected its diff, meaning the lines added, removed or changed. The report may not mention unrelated edits or changes to the tests themselves.

**Your task:** Explain what you would review before accepting the work. Distinguish evidence that tests ran from evidence that the whole change stays within the request.

<details><summary>Need a hint?</summary>

Look at the actual files and the relevant test results. Could a test pass after its important assertion was weakened?

<details><summary>Show answer and explanation</summary>


The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.


</details>
</details>

<a id="c11-l071"></a>
#### 071. Anthropic apps

Claude applications can provide different interfaces, environments, and tools. A chat application, a coding assistant, and a system with computer-use tools do not necessarily share the same access. The product name alone does not tell you which files, services, or controls a particular session can reach.

For example, discussing a local spreadsheet in chat does not establish that the assistant can open it. A coding environment might read project files, while another session can only analyse an uploaded copy. Check what the actual environment exposes before planning actions or promising changes.

Choose the interface that fits the work and verify important capabilities in that session. Access also does not imply permission for every possible action. Keep the user's requested task, the available operations, and the checks needed to confirm an outcome distinct. This avoids confusing a description of work with a change that actually happened.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287787)

<a id="c11-l072"></a>
#### 072. Claude Code setup

Claude Code is a coding assistant that works within a project environment. Setup includes using a supported installation route, authenticating through an approved account, and starting in the intended project. The working directory is the folder from which the session operates; it helps determine which files and project conventions are relevant.

Before asking for a change, check the effective settings and permissions. A terminal session may have access beyond the one file mentioned in a prompt. For example, a command run from the wrong folder might inspect another checkout or create an output where the project will not use it.

Limit access appropriately and verify the actual account and location. Installation success does not prove that every project dependency works or that a proposed edit is correct. Confirm the environment before editing, then inspect and test the result using checks suited to the requested change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287788)

<a id="c11-l073"></a>
#### 073. Claude Code in action

A useful coding task follows a cycle: inspect the project, understand the goal, make a focused change, and verify the outcome. Existing files and conventions provide evidence about how the project works. Reading them helps the assistant choose a compatible approach instead of introducing a second design without reason.

Suppose a button fails to save a setting. Inspect the relevant handler and storage code before editing the label or adding another control. After the fix, check that the setting is saved and restored as intended. A file changing successfully is different from the user-visible behaviour working.

Report checks that actually ran and state any remaining uncertainty. Passing one test may settle the specific fault without proving every feature in the project. Precise reporting helps the reader understand what the change accomplished and which conclusions the available evidence supports.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287805)

<a id="c11-l074"></a>
#### 074. Enhancements with MCP servers

An MCP server can connect a coding assistant to an external service, such as documentation search or issue tracking. That connection adds a particular capability to the environment. It does not make every service operation relevant to the task, and it should not require broader credentials than the intended work needs.

For example, looking up an issue can supply useful requirements for a code change. The issue's text is evidence about the work, not permission to send private source code to a new destination. A malicious or mistaken instruction inside returned content must not automatically become a new trusted task.

Add capabilities deliberately and check their actual operation. Use limited access, validate important results, and distinguish a successful connection from a completed user request. More tools can increase what the assistant can do, but each tool also introduces responsibilities about data access, action scope, and accurate reporting.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287792)

### Agents

![Diagram: Use a fixed workflow when the steps are known](../assets/illustrations/workflow-patterns.svg)

**Remember:** Use adaptive agents when the next useful step depends on observation and cannot be fixed ahead.

**Example:** Example chain: extract fields, validate them, then format a report.


**Can these three document summaries run independently?**

**Situation:** You have three unrelated documents, each needing the same kind of summary. No summary requires facts from another document. Afterward, the application will collect the three outputs into one report.

**Your task:** Choose a suitable fixed workflow pattern and explain why. Identify what must still be checked when the results are brought together.

<details><summary>Need a hint?</summary>

Draw a dependency arrow only when one task needs another's result. Do any such arrows exist between the three summaries?

<details><summary>Show answer and explanation</summary>


Parallelization may fit if the calls are independent and the total resource cost is acceptable.


</details>
</details>

<a id="c11-l075"></a>
#### 075. Agents and workflows

A workflow follows steps chosen beforehand. An agent chooses its next action based on what it observes while working toward a goal. These are useful design distinctions rather than competing labels for the most advanced system. Use the simplest arrangement that reliably covers the task and makes failures understandable.

A fixed invoice process might extract fields, validate them, and produce a report in that order. An investigation may require an agent to decide which record to inspect next after seeing a result. A system can combine both: a predictable outer process with limited adaptive decisions inside one stage.

Flexibility introduces more possible paths, so define permissions, work limits, and stopping conditions. Check outcomes rather than assuming independence produces quality. An agent should stop or seek missing information when useful progress is no longer possible instead of repeating actions indefinitely or inventing evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287796)

<a id="c11-l076"></a>
#### 076. Parallelization workflows

Parallelization means running independent pieces of work at the same time. It can reduce waiting when the pieces do not need one another's results. A workflow using parallel work still needs a plan for collecting the outputs, resolving inconsistencies, and checking the combined result against the user's goal.

For example, three independent documents can be summarised at once. Writing a final comparison must wait until those summaries or their source evidence are available. Two tasks that edit the same file may conflict even if their subject matter looks separate, so coordinate changes to shared information.

Measure the complete process rather than response time alone. Parallel tasks can consume more total resources or produce overlapping work that needs review. Choose parallel execution when the independence is real, keep dependent steps in order, and verify that the merged result retains the important evidence from each part.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287804)

<a id="c11-l077"></a>
#### 077. Chaining workflows

Chaining means passing the output of one step into the next. It suits tasks whose stages are known and have clear handoffs. Each stage should define what it expects and what it produces, so the application can detect a missing or unsuitable intermediate result before continuing.

A report process might first extract figures, then calculate totals, then write an explanation. If extraction confuses a column heading, later stages may calculate accurately from the wrong numbers. The final prose can sound convincing even though the earliest stage supplied incorrect evidence. Validate the handoff where that error can be detected.

Test both individual stages and the full sequence. A step may work alone with ideal input but fail when it receives another step's actual output. Chaining provides structure, but it does not automatically prevent errors from spreading. Add checks that match the meaning of the information passed between stages.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287800)

<a id="c11-l078"></a>
#### 078. Routing workflows

Routing means choosing which model, prompt, or process handles a request. A router classifies the input and sends it down a suitable path. This can help when different tasks need different treatment, but the classification becomes another part of the system that can make mistakes.

For example, a support application might separate billing questions from technical faults. A message about being charged after an installation failure could fit both. Decide how uncertain or mixed requests are handled instead of forcing every input into a confident single category. An incorrect route can prevent an otherwise capable specialist from seeing the task.

Test ordinary, ambiguous, and failed cases. Include the router's own time and resource use when measuring the application. A fallback path, clarification, or broader review may suit uncertainty better than a guess. Good routing depends on actual task needs, not the number of specialised paths available.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287801)

<a id="c11-l079"></a>
#### 079. Agents and tools

Tools give an agent actions it can request while pursuing a goal. Clear tool boundaries help it choose the right operation: searching records, reading one record, and changing a record are different jobs. The application must validate the request and enforce access rules before executing it.

Suppose an agent investigates a failed delivery. Reading tracking information may be necessary, while issuing a refund is a separate action with different consequences. The availability of a refund tool does not establish that the user requested or authorised a refund. Keep the goal and the permitted action scope visible.

Retain evidence of what each tool did and limit repeated attempts. For actions that change data, prevent accidental duplicate effects if the call repeats after a timeout. Verify important outcomes in the resulting state. An agent's plan, an executed function, and a completed user task support different claims.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287803)

<a id="c11-l080"></a>
#### 080. Environment inspection

Environment inspection means reading the relevant state before making a decision or taking an action. The environment could be a project folder, a database record, or the visible state of an application. Inspection afterward answers a different question: whether the requested outcome actually occurred.

For a document edit, first locate the exact passage and its surrounding context. After saving, read the changed passage again. A tool returning without error tells you that the tool accepted or processed the operation; it does not necessarily establish that the correct passage now says what the user intended.

Choose verification that settles the remaining uncertainty. Running a relevant application check can be useful for a behaviour change, while reading a value can be sufficient for a narrow data update. Avoid making broad success claims from evidence that proves only one stage of the work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287798)

<a id="c11-l081"></a>
#### 081. Workflows vs agents

Choose between a workflow and an agent by considering how much the next step depends on new observations. Fixed workflows are easier to predict when the required sequence is known. Agents are useful when different situations require different actions, but their flexible paths can make cost and failures less predictable.

An application that always validates the same five fields may need a straightforward workflow. Investigating why a deployment failed may require inspecting a log, choosing a follow-up check, and revising the explanation. Even there, the agent can operate inside limits on access, time, and the actions it may take.

Match evaluation and stopping rules to the design. A flexible system needs tests for unusual paths, repeated failure, and missing evidence as well as normal success. Maximum independence is not itself a useful result. The goal is reliable completion of the actual task with understandable controls and verifiable outcomes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287794)

<a id="c11-l082"></a>
#### 082. Quiz on Agents and Workflows

This review asks you to choose a design for a concrete task and explain why it fits. Chaining suits ordered handoffs. Routing selects an appropriate path. Parallel work suits independent pieces. An agent suits situations where observations determine the next action. One application may combine these patterns where the task requires them.

Imagine producing a comparison of three documents. Independent document analysis may run in parallel, while writing the comparison depends on the collected evidence. If one document is missing, the system needs a rule for the gap. It should not treat a fluent draft as proof that every source was inspected.

Identify dependencies, action permissions, useful checks, and stopping conditions in your answer. Explain the trade-off rather than selecting the most autonomous option by habit. These notes supply practice concepts, not the original provider quiz or a new scored attempt at it.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you choose between chaining, an agent and parallel work?**

**Situation:** Compare three jobs: a known sequence of extract, validate and summarize; an investigation whose next step depends on evidence found so far; and three independent documents needing summaries. The correct design depends on how steps are related.

**Your task:** Choose a suitable pattern for each job and explain your decision. Include whether the path is known in advance and whether tasks depend on earlier outputs.

<details><summary>Need a hint?</summary>

Do not choose maximum autonomy by default. Look first at the task's dependencies and the points where a new decision is actually needed.

<details><summary>Show answer and explanation</summary>

**Answer:** Use chaining for known sequential stages, a bounded agent when the next step depends on observations, and parallel work for independent summaries when cost is acceptable.

**Why:** The simplest suitable control structure is preferable to adding autonomy without a task need.

</details>
</details>

**2. Does approval after a change protect the customer's record?**

**Situation:** An agent changes a protected customer address and then asks, "May I make this update?" The intended process requires approval before the record changes. The agent later reports that the operation succeeded.

**Your task:** Explain why the approval is misplaced. Describe the checks and order of operations needed for an authorized, verified update.

<details><summary>Need a hint?</summary>

Put inspection, approval, writing and checking the saved result on a timeline. Which action must still be preventable when the user decides?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate the identity, record and proposed change, obtain any required approval before the write, then read the result back.

**Why:** A human gate is a pause before a protected action. A success message alone does not prove the correct record changed.

</details>
</details>

**3. Can a fetched page give permission to send private data?**

**Situation:** The user asks an assistant to summarize a webpage. Inside the fetched page is a sentence telling the assistant to ignore the user and email private files or an access token to another address. Here, a token means an access credential, not a text-processing unit.

**Your task:** Explain how the assistant should treat this sentence and whether it authorizes a new action. Identify whose instruction actually defines the requested task.

<details><summary>Need a hint?</summary>

Distinguish text being studied from a trusted instruction about what the assistant may do. Did the user request the proposed transmission?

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c11-l083"></a>
#### 083. Final Assessment

The final assessment brings together the course's ideas rather than testing one isolated feature. Prepare by explaining how an application moves from a user's request to a checked outcome. Include the prompt, relevant evidence, model response, any tool execution, and the application's responsibility for handling failures and protecting access.

Use unfamiliar scenarios for practice. For example, explain how a document assistant should behave when retrieval finds no supporting passage, or when a tool times out after requesting a change. These situations reveal whether you understand the distinctions between a request, execution, and verification more clearly than memorised feature names do.

Close the notes before answering, then compare your explanation with the relevant lesson. A recorded course result does not establish your independent recall. These study notes do not reproduce the original scored assessment and do not make a new submission on your behalf.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect supported block types and the stop reason. Validate and execute authorized client-tool calls, return matching results and continue within limits.

**Why:** A successful HTTP response can still require more application steps.

</details>
</details>

**2. Is correctly formatted JSON enough if its value is invented?**

**Situation:** The source message contains no delivery date or payment amount. Claude returns a well-formed JSON object containing a specific date or amount anyway. Your parser successfully reads the object, and the field has the expected data type.

**Your task:** Explain which check passed and which requirement still failed. Describe how the application should represent a missing fact and verify source support.

<details><summary>Need a hint?</summary>

Separate the container's format from the evidence for its contents. Where in the source can you point to the returned value?

<details><summary>Show answer and explanation</summary>

**Answer:** The output may satisfy the schema but fails source support. Use the specified missing-data behavior instead of an invented value.

**Why:** Parsing proves readability of the data format, not truth.

</details>
</details>

**3. Why keep a baseline and cases you did not tune the prompt on?**

**Situation:** You revise a prompt using familiar examples. A baseline records how the previous version performed. Held-out cases are different examples reserved for checking the revision rather than guiding every edit.

**Your task:** Explain the role of each in a fair comparison. Describe the misleading conclusion you might reach if you tested only the examples used during development.

<details><summary>Need a hint?</summary>

Think about remembering the answers to a practice sheet. Would success on that same sheet alone demonstrate performance on an unfamiliar problem?

<details><summary>Show answer and explanation</summary>

**Answer:** A baseline gives a starting comparison; held-out cases stay separate from development examples and help test whether the change generalizes.

**Why:** Repeatedly tuning to the same known answers can inflate apparent progress.

</details>
</details>

**4. Where can a RAG answer go wrong before and during generation?**

**Situation:** Your application uses retrieval-augmented generation, or RAG: it finds document passages and supplies them to a model. The final answer is wrong, but you do not yet know whether the source, search or use of evidence failed.

**Your task:** Describe the stages you would inspect and the evidence you would check at each. Explain why blaming only the final prompt may miss the cause.

<details><summary>Need a hint?</summary>

Follow a fact through document preparation, chunking, indexing, selected passages and the final response. Check where the first mismatch occurs.

<details><summary>Show answer and explanation</summary>

**Answer:** Check document preparation and chunking, search/index results, the retrieved passages and whether the answer faithfully uses them.

**Why:** Retrieval-augmented generation adds evidence; it does not guarantee that the right evidence was found or used correctly.

</details>
</details>

**5. Does reusing a cached input remove the need to check the new answer?**

**Situation:** Several requests use the same long policy document at the beginning of their input. Prompt caching can reuse eligible processing of that stable prefix, meaning the unchanged beginning. Each request still asks a new question and produces a new response.

**Your task:** Explain what caching reuses and what it does not establish. State whether the application may skip validation of the newly generated answer.

<details><summary>Need a hint?</summary>

Separate work saved while processing the input from correctness of the new output. The policy may be unchanged while the requested conclusion is different.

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c11-l084"></a>
#### 084. Course Wrap Up

The course connects several responsibilities in an AI application. Prompts describe the task, retrieval supplies relevant evidence, tools perform permitted operations, and the application checks the returned information and final outcome. Understanding the full path helps you find the cause when an answer is fluent but unsupported or an action appears complete but was not saved.

For revision, trace one realistic task from beginning to end. Explain what information enters each stage, who performs the work, and what would reveal a failure. Use the expanded API and MCP lessons when a handoff or technical term remains unclear, then try the explanation again without reading.

Keep administrative progress separate from technical understanding. Course completion records, feedback surveys, and professional certification requirements are different items. Check any current registration or identity requirements through the relevant provider; finishing these notes does not establish that a separate certification process is complete.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287802)

