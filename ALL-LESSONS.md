# All 13 courses: illustrated study notes

280 lesson explanations in plain English, with original practice and separate hints and answers. Source limits remain in COVERAGE-REPORT.md.


---

# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

<a id="c01-l001"></a>
#### 001. What you will be able to do by the end

Learn how tokens (small pieces of text or other input processed by a model), context (the instructions and information available to the model for its current response), sampling (choosing among possible next tokens, which can produce different wording), model choice, examples and request patterns affect a Claude application. Explain why a result happened, rather than remembering only the name of a setting. For example, a request can fail because it contains too much text, even when the instructions are clear.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### How LLMs Behave

![Diagram: A context window has competing uses](assets/illustrations/context-budget.svg)

**Remember:** Keep useful evidence and reserve room for the response. More history is not always better.

**Example:** Conceptual space allocation only. The segment widths are not real token counts or model limits.


**What happens when a tool sends far more information than you need?**

**Situation:** You ask about one order. A database tool returns thousands of unrelated order records. The context window is the limited working space shared by the instructions, conversation, tool results and response.

**Your task:** Explain what this oversized tool result does to the available working space. Suggest what information the tool should return for this specific request.

<details><summary>Need a hint?</summary>

Imagine packing the useful instructions, the required evidence and the eventual answer into one limited space. What is the unrelated data competing with?

<details><summary>Show answer and explanation</summary>


Other useful context and response space. Retrieve the needed rows or fields instead.


</details>
</details>

<a id="c01-l002"></a>
#### 002. How LLMs behave: tokens, context, sampling, non-determinism

Tokens are small pieces of text or other input that a model processes; a token is not always a whole word. Instructions, earlier messages, tool descriptions, tool results and the response all use the available context budget (the amount of working space available for the input and response). Sampling chooses among possible next tokens, so repeated runs can use different wording. Check the required behavior and the stop reason (the response field explaining why generation paused or ended), including whether the answer was cut short. Non-determinism means the possibility of different outputs from repeated runs with the same input.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Models & Reasoning

![Diagram: Pick a configuration for the task](assets/illustrations/model-choice.svg)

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

<a id="c01-l003"></a>
#### 003. Model options and reasoning modes

Choose a model by comparing answer quality, latency (the time you wait for a response) and total cost. Choosing extra reasoning (the model working through a task before giving its answer) is a separate decision: it can use more time and tokens (small pieces of text or other input processed by a model) without improving a simple task. Compare models on examples similar to your real work. Before copying a course example into code, check the current model identifiers and supported reasoning settings.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Prompting Modes

![Diagram: Examples teach the output pattern](assets/illustrations/prompt-modes.svg)

**Remember:** Use examples to clarify the pattern and edge cases; every example also occupies context.

**Example:** Example: route tickets into billing, technical support or an explicit unknown category.


**Do your examples teach the difficult cases as well as the easy ones?**

**Situation:** You want Claude to sort support messages into billing or technical support. All three examples say clearly that a card was charged twice. A new message says, "My payment failed after the app froze," so either category could seem reasonable.

**Your task:** Explain why the existing examples may not be enough. Describe the kind of additional example or decision rule that would make this mixed message easier to handle.

<details><summary>Need a hint?</summary>

The new message combines two kinds of problem. Look for the decision the easy examples never required Claude to make.

<details><summary>Show answer and explanation</summary>


They never demonstrate the ambiguous boundary. Add a representative edge case and its rule.


</details>
</details>

<a id="c01-l004"></a>
#### 004. Prompting modes: zero-shot, one-shot, multi-shot

Zero-shot (giving instructions without a worked example) prompting gives instructions without an example. One-shot (giving one worked example along with the instructions) adds one example; multi-shot (giving several worked examples along with the instructions) adds several. Examples show the required format and how to handle unclear cases, but they also use tokens (small pieces of text or other input processed by a model). Keep examples consistent with the instructions. If every example is easy, the model may not learn what to do with a difficult case.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Technical Substrate

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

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

<a id="c01-l005"></a>
#### 005. The technical substrate: SDKs, REST, streaming, async

REST (an approach to web APIs that commonly uses HTTP to access or change resources) is a way for an application to communicate with a service through HTTP (the communication protocol commonly used by websites and web APIs) requests. SDKs (a package of ready-made programming helpers for working with a service) provide ready-made code for sending requests and reading responses. Streaming delivers a response in pieces. Async (letting a program do other work while an operation waits) code can do other work while a request waits. A batch service accepts independent jobs for later processing; sending ordinary requests one after another is different.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Module Wrap-up

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c01-l006"></a>
#### 006. Module quiz

Review tokens (small pieces of text or other input processed by a model) versus words, current context (the instructions and information available to the model for its current response) versus saved memory, and model choice versus reasoning (the model working through a task before giving its answer) settings. Explain the difference between streaming (delivering output in pieces as it becomes available) and batching (submitting independent jobs for processing later, with a result for each job) in your own words. The original scored quiz questions are not included here. These notes help you revise; they do not submit an assessment for you.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why might a long answer not fit after a very large input?**

**Situation:** For this made-up exercise, imagine a model has space for 8,000 tokens of input and output together. Tokens are small processing units, not necessarily whole words. Your instructions and documents already occupy almost all that space. This number is an example, not a current model limit.

**Your task:** Explain why asking for a very long answer could fail. Describe two changes you could consider without discarding the evidence the answer needs.

<details><summary>Need a hint?</summary>

Draw one box for the total available space. Put the input inside it first, then ask how much room remains for the response.

<details><summary>Show answer and explanation</summary>

**Answer:** The input leaves too little room for the response. Reduce irrelevant input or request a shorter answer, using the actual limits of the chosen model.

**Why:** The context budget is shared working space. A token is a small processing unit, not necessarily a whole word; counting words alone can mislead you.

</details>
</details>

**2. Should different wording fail a test when the required information is correct?**

**Situation:** The source says the order number is A-104. One response says, "The order number is A-104," and another says, "Your order is A-104." Both use the required format and refer to the same supported record.

**Your task:** Decide whether a test should reject one response just because the wording differs. State what the test should check, and when exact wording would genuinely matter.

<details><summary>Need a hint?</summary>

Separate the task's required information from an incidental choice of words. Was an exact sentence part of the requirement?

<details><summary>Show answer and explanation</summary>

**Answer:** No, unless the task explicitly requires that exact wording. Check the order number, required format and support in the source.

**Why:** Sampling can change wording. An exact-text test can reject a correct answer when meaning and data are what matter.

</details>
</details>

**3. Do your examples teach the difficult cases as well as the easy ones?**

**Situation:** You want Claude to sort support messages into billing or technical support. All three examples say clearly that a card was charged twice. A new message says, "My payment failed after the app froze," so either category could seem reasonable.

**Your task:** Explain why the existing examples may not be enough. Describe the kind of additional example or decision rule that would make this mixed message easier to handle.

<details><summary>Need a hint?</summary>

The new message combines two kinds of problem. Look for the decision the easy examples never required Claude to make.

<details><summary>Show answer and explanation</summary>

**Answer:** Add a realistic unclear or boundary example and explain the allowed category or unknown result. Keep it consistent with the instructions.

**Why:** Examples teach a pattern. Easy cases alone leave the difficult decision boundary unspecified.

</details>
</details>

**4. Does a straightforward lookup need the largest reasoning setting?**

**Situation:** The user supplies an exact order ID and only wants its saved delivery status. Your application has a tool that can retrieve that record. You can choose different models and reasoning effort, which means how much extra model work to spend on the task.

**Your task:** Explain how you would choose a model and reasoning setting. Say what evidence would justify paying more or making the user wait longer.

<details><summary>Need a hint?</summary>

Ask what work actually requires reasoning here and what is already determined by the saved record. Compare measured results rather than assuming bigger is better.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare suitable models and reasoning settings on realistic examples. Use extra capability only when its benefit justifies its cost and delay.

**Why:** Model choice and reasoning effort are separate decisions. A larger setting does not automatically improve a simple lookup.

</details>
</details>

**5. Which tasks can wait for a batch service?**

**Situation:** You have two jobs. One is a chat where a customer is waiting for a reply now. The other is 2,000 unrelated documents that need summaries by tomorrow. A batch service accepts independent jobs and returns their results later.

**Your task:** Choose which job may suit batching and which needs an interactive request. Explain how the deadline and dependence between jobs affect your choice.

<details><summary>Need a hint?</summary>

Ask whether delaying the result would harm the user. Also check whether any one summary needs another summary's result before it can start.

<details><summary>Show answer and explanation</summary>

**Answer:** The independent summaries may suit a supported batch service. Use an appropriate interactive request for the chat. Streaming can show that chat response as it arrives.

**Why:** Batching processes submitted jobs later. Streaming delivers one response in pieces. An ordinary for-loop is not automatically a provider batch service.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l007"></a>
#### 007. Exercise: predict the behavior

Predict what happens in four situations: too much context (the instructions and information available to the model for its current response) leaves less room for useful evidence; an output limit cuts off an answer; changing wording makes exact-text tests unreliable; and independent jobs that can wait may suit batching (submitting independent jobs for processing later, with a result for each job). Explain the cause of each result rather than remembering only the preferred setting.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can you distinguish three different causes of bad output?**

**Situation:** Three failures appear during testing: an answer stops halfway through a sentence; each follow-up request becomes much larger; and a test rejects two answers that contain the same correct value but use different wording.

**Your task:** For each failure, name the first setting, input or test rule you would inspect. Explain why you would not treat all three failures as one prompt-writing problem.

<details><summary>Need a hint?</summary>

Compare the output allowance, the amount of information carried into later requests and the rule used to grade the final text.

<details><summary>Show answer and explanation</summary>

**Answer:** Check the output limit or stop reason for the short answer; inspect repeated or oversized context for growth; grade the required behavior instead of incidental wording for equivalent answers.

**Why:** The same visible complaint—bad output—can come from different layers. Use evidence that distinguishes the cause.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l008"></a>
#### 008. Recap: five takeaways

Keep track of tokens (small pieces of text or other input processed by a model), read stop reasons (the response field explaining why generation paused or ended), expect some variation, choose the model and reasoning (the model working through a task before giving its answer) settings separately, and match the request method to the task. A fluent answer can still be wrong. Check important facts against evidence and check that an action actually produced the requested result.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)



---

# 02. Production-Grade Prompting, Agents & Tool Use

28 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c02-l001"></a>
#### 001. What you will be able to do by the end

Build an application that handles real input, tool calls, interrupted responses, growing context (the instructions and information available to the model for its current response) and failures. This goes beyond writing a prompt and reading the answer yourself. Decide what success looks like and how the application should respond to failure before adding more tools or features.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Prompting Craft

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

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

<a id="c02-l002"></a>
#### 002. System prompts, XML, few-shot, and output constraints

Separate instructions from the information to process. State the required fields, allowed values and what to return when information is missing. XML (a markup format that uses named tags to label sections of content) tags or other delimiters (a marker showing where one part of the input starts or ends) can mark these parts. Examples show the desired pattern. Your code must parse (read the parts of a data format in code) and validate structured output: text that looks like JSON (a common text format for data made of named fields, lists and values) can still break the required format or contain wrong values. System instruction means an application-supplied instruction about the model's behavior or rules. Multi-shot means giving several worked examples along with the instructions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l003"></a>
#### 003. The prompt that grew longer instead of better

A longer prompt does not fix a missing requirement. Find the exact mistake, add the missing rule and run the same realistic test cases again. For a classifier (a system that puts an input into an allowed category), a list of allowed labels and a rule for unclear input may help more than another paragraph of background. Change the cause of the error, not just the prompt length.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l004"></a>
#### 004. Checkpoint 1 · Fix the broken prompt

Check whether the prompt is missing a schema (rules describing data fields, types and required values), a rule about which sources to use, a required field or a missing-information rule. Add a precise instruction that addresses the observed mistake. Test normal input, missing information and adversarial input (input deliberately designed to cause a mistake or bypass a rule). This is guidance for studying the checkpoint, not an official answer to its scored question.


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

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Extended Thinking

![Diagram: More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

**Remember:** Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.


**Does a straightforward lookup need the largest reasoning setting?**

**Situation:** The user supplies an exact order ID and only wants its saved delivery status. Your application has a tool that can retrieve that record. You can choose different models and reasoning effort, which means how much extra model work to spend on the task.

**Your task:** Explain how you would choose a model and reasoning setting. Say what evidence would justify paying more or making the user wait longer.

<details><summary>Need a hint?</summary>

Ask what work actually requires reasoning here and what is already determined by the saved record. Compare measured results rather than assuming bigger is better.

<details><summary>Show answer and explanation</summary>


No. Test whether extra reasoning improves that task enough to justify its latency and cost.


</details>
</details>

<a id="c02-l005"></a>
#### 005. Extended Thinking: Turning reasoning on, calibrating effort, and reading it back correctly

Use extra reasoning (the model working through a task before giving its answer) when tests show that better results justify the added latency (the time you wait for a response) and token (a small piece of text or other input processed by a model) cost. Supported settings depend on the model and API (an interface that lets one program request work or data from another) version. When continuing a tool exchange, keep the required returned thinking blocks and signatures unchanged. A summary of the model's reasoning does not prove that its answer is correct. Extended thinking means additional model reasoning for a task, which can use more time and tokens.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l006"></a>
#### 006. Checkpoint 2 · Decide when extended thinking earns its cost

A simple lookup may not need extra reasoning (the model working through a task before giving its answer), while an analysis with several competing requirements might benefit. Decide using evaluations (planned tests of whether a system meets its requirements) and the task's time and cost limits. When sending the next message in a tool exchange, preserve the structure required by the API (an interface that lets one program request work or data from another). Do not edit or remove returned blocks that the next turn requires. Extended thinking means additional model reasoning for a task, which can use more time and tokens (small pieces of text or other input processed by a model).


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How would you choose reasoning effort for two very different tasks?**

**Situation:** Task A retrieves a delivery status using an exact order ID. Task B compares two conflicting policies and must satisfy several conditions at once. Reasoning effort is the extra work the model spends considering a problem before answering.

**Your task:** Describe a sensible starting choice for each task and how you would test that choice. Include accuracy, waiting time and cost in your explanation.

<details><summary>Need a hint?</summary>

One task mainly needs a known record. The other needs a comparison under competing requirements. What measurements would show whether extra reasoning is useful?

<details><summary>Show answer and explanation</summary>

**Answer:** Start with suitable lower effort for the simple lookup and test whether more reasoning improves the difficult comparison enough to justify its extra latency and tokens. Use measured task results.

**Why:** Complexity can suggest a candidate setting, but an evaluation should establish its usefulness.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Tool-use and Schema Design

![Diagram: The model requests; application code executes](assets/illustrations/tool-loop.svg)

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

<a id="c02-l007"></a>
#### 007. Tool Schemas Claude Selects Correctly: Definition, Loop, and Calling Patterns

Your application code runs the tools. Give each tool a clear purpose, explain when to choose it, and define input types and useful error messages. Preserve the complete required assistant tool-use (the model requesting an operation and receiving its result) message. Run only authorized (permitted after checking the caller's access) requests, then return each result with the matching tool-use ID (the label used to match a tool request to its result) so the model can continue. Schema means rules describing data fields, types and required values.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l008"></a>
#### 008. The description that sent Claude to the wrong tool

Two tools can both have valid schemas (rules describing data fields, types and required values) but descriptions that sound too similar. Explain the difference: search finds possible matches, while lookup needs an identifier you already know. Test unclear requests and requests near the boundary between tools. Passing a normal input check does not prove that the model selects the right tool.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l009"></a>
#### 009. Checkpoint 3 · Spot and fix the schema bug

Check message roles (the label indicating who a message comes from, such as user or assistant), content blocks (one typed part of a message, such as text, an image or a tool request), matching IDs and their order. A tool result must use the structure required by the API (an interface that lets one program request work or data from another) and refer to a tool request that actually exists. Sending unrelated assistant text does not complete the exchange. Follow the request and its matching result together when finding the bug. Schema means rules describing data fields, types and required values.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why must a tool result use the same ID as its request?**

**Situation:** Claude requests a lookup with the tool-call ID abc. The lookup succeeds, but your application sends the result back under ID xyz. The ID is the label that connects one tool request to its corresponding result.

**Your task:** Identify what is wrong with this conversation exchange. Explain what must be preserved or corrected before Claude can reliably continue.

<details><summary>Need a hint?</summary>

The lookup code and the conversation format are separate parts of the system. Which pending request would a result labelled xyz appear to answer?

<details><summary>Show answer and explanation</summary>

**Answer:** The result is not correctly linked to the pending call. Return the actual result using the matching ID abc and the required role and block format, preserving the assistant request.

**Why:** The model protocol needs a valid request/result pair, independently of whether the tool ran correctly.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Streaming Responses

![Diagram: Partial output stays provisional](assets/illustrations/streaming.svg)

**Remember:** A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.


**Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>


No. Discard or recover the provisional turn and keep the last valid history.


</details>
</details>

<a id="c02-l010"></a>
#### 010. Streaming responses and handling partial output without corrupting state

As a response streams in, put content blocks (one typed part of a message, such as text, an image or a tool request) in the correct positions and collect the pieces of each tool argument (input values passed to a function, tool or message template). Keep unfinished data separate from completed conversation history. Act only after the arguments are complete and valid. A connection can start successfully and still break before the application receives a usable message. Streaming means delivering output in pieces as it becomes available.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l011"></a>
#### 011. The stream that left a half-written tool call in the history

An unfinished tool-use (the model requesting an operation and receiving its result) block can make the next request invalid if you save it as completed history. After an interruption, keep the last complete conversation and discard or deliberately recover the unfinished turn. Do not change data or files using incomplete JSON (a common text format for data made of named fields, lists and values). Receiving part of a request is not enough to execute it. Streaming means delivering output in pieces as it becomes available.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l012"></a>
#### 012. Checkpoint 4 · Repair the broken stream handler

Save a conversation turn only when the message has finished successfully. Handle a lost connection, user cancellation and malformed data. To test the repair, disconnect while tool arguments (input values passed to a function, tool or message template) are arriving. Confirm that the application neither runs the unfinished action nor saves the unfinished message as completed history. Streaming means delivering output in pieces as it becomes available. Handler means code responsible for responding to a particular event or request.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How would you test a broken connection during a tool call?**

**Situation:** You are testing an application that saves conversation history and can update customer records. Deliberately disconnect the response stream while the update tool's arguments are still arriving. The arguments are not yet complete.

**Your task:** Describe what the test should observe in the saved conversation and in the customer database. Explain what would count as an unsafe result.

<details><summary>Need a hint?</summary>

Check two independent outcomes: whether unfinished content entered completed history, and whether a change happened before a complete request was available.

<details><summary>Show answer and explanation</summary>

**Answer:** Keep the last completed history, run no write from the incomplete arguments, and either discard or explicitly recover the partial turn. Test disconnect and cancellation as well as success.

**Why:** Prematurely committing the partial turn can corrupt later requests and trigger unintended operations.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Context Engineering

![Diagram: Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

**Remember:** Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.


**Where should an approved address be saved for a future session?**

**Situation:** A customer confirms a new delivery address today. A separate session next week must use that address. The current conversation is temporary working context, meaning the information available to the model for this exchange.

**Your task:** Explain where the approved address should be stored and how a later session should obtain it. Include who is allowed to read or change that saved fact.

<details><summary>Need a hint?</summary>

Choose storage based on how long the fact must last. Do not assume that a new independent conversation receives every earlier message.

<details><summary>Show answer and explanation</summary>


Save it in an appropriate durable store with access control, not only in conversation history.


</details>
</details>

<a id="c02-l013"></a>
#### 013. Model selection and keeping multi-turn sessions in budget

Measure actual token (a small piece of text or other input processed by a model) use, especially the size of tool results. Keep useful conversation history, retrieve (finding and fetching relevant information) only the evidence you need and preserve important facts when summarizing. Save long-lived state outside the prompt when appropriate. Prompt caching (reusing processing work for an eligible unchanged beginning of the input) can reuse work on unchanged input, but it does not create memory or remove that input from the context budget (the amount of working space available for the input and response).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l014"></a>
#### 014. The session that ran fine in development, then hit a ceiling in production

Tool results from real use can be much larger than the sample data used during development. Find where the unexpected growth starts. Return results in pages, select fewer fields or summarize while preserving evidence. A larger context window (the maximum working information the model can handle in one request) may delay the failure without fixing the accumulation of unnecessary material. Production means the live environment used for real work or real users.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l015"></a>
#### 015. Checkpoint 5 · Diagnose the context failure

Measure input size at each turn and identify its source. Check for oversized tool results, repeated information and irrelevant old messages. Fix the cause, then confirm that the model still has the evidence needed to answer. Cutting text at an arbitrary length can remove the one fact the task depends on. Context means the instructions and information available to the model for its current response.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why does a session fail when real search results are much larger?**

**Situation:** During development, a search tool returns five short records and the application works. With real data, the same tool returns thousands of full records. The next request exceeds the model's usable working space.

**Your task:** Say what you would measure to find the source of growth. Describe changes to the tool result or information-selection process that preserve the evidence actually needed.

<details><summary>Need a hint?</summary>

Compare the input size from each source and each turn. Is the task asking about every record, or only a small selection?

<details><summary>Show answer and explanation</summary>

**Answer:** Measure token/input size by turn and source. Limit returned rows or fields, paginate or retrieve targeted records, and preserve the evidence needed for the task.

**Why:** A larger context window only delays failure when input grows without bounds.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Agent Construction

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.


**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>


A bounded stopping/recovery policy and a way to recognize repeated failure.


</details>
</details>

<a id="c02-l016"></a>
#### 016. Building a production agent: the loop, wiring paths, orchestration, and human-in-the-loop

Use fixed steps when they are enough. An agent (an AI system that chooses actions and checks their results toward a goal) instead chooses its next action from what it observes. Decide whether your application, an SDK (a package of ready-made programming helpers for working with a service) or a managed runtime (an execution environment operated by a service provider) runs that loop. Set limits on access, repeated steps and cost. Require approval before a protected action, rather than checking only after it has happened. Production means the live environment used for real work or real users. Orchestration means coordinating which tasks and tools run, in what order and with what limits.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l017"></a>
#### 017. The agent that edited a production file

A tool that is safe in a practice folder can damage live files if you give it wider write access. Enforce the folders and records it may change, and review protected changes before they run. A prompt saying 'be careful' is not the same as code that blocks a forbidden write. Agent means an AI system that chooses actions and checks their results toward a goal. Production means the live environment used for real work or real users.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l018"></a>
#### 018. Checkpoint 6 · Complete the agent wiring

Describe exactly what the update tool changes. Check the caller's identity, the target record and the proposed change. Put approval before a protected write. Read the record again after the action. A function reporting success is weaker evidence than checking that the intended record now contains the correct value. Agent means an AI system that chooses actions and checks their results toward a goal.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. In what order should a protected update happen?**

**Situation:** Your application can change a sensitive customer record. Four steps are available: inspect the caller and target, obtain approval for the proposed change, perform the write and read the saved result again. A protected write must not happen before it is authorized.

**Your task:** Put the four steps in order. Explain what each step establishes and why a success message alone is not the last check.

<details><summary>Need a hint?</summary>

Place the action that changes data on a timeline. Which checks must happen before it, and which observation can happen only after it?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect caller, target and proposed change; obtain the required approval; perform the update; then read back and verify the intended record.

**Why:** An approval after execution cannot protect the action, and a success message alone does not establish the final state.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Agent Memory

![Diagram: Choose where state belongs](assets/illustrations/memory-scope.svg)

**Remember:** A growing transcript is not a durable database.

**Example:** Example: a shopping assistant keeps the current comparison in context and approved preferences in storage.


**How should a preference survive until next week?**

**Situation:** A customer asks your service to remember a preferred delivery time for future orders. The next conversation may start with an empty history. Replaying every old chat would add private and irrelevant material to each request.

**Your task:** Describe a suitable way to save and later retrieve the approved preference. Explain why its lifetime and access rules matter.

<details><summary>Need a hint?</summary>

Separate one selected fact from the entire conversation in which it appeared. What does the future task actually need?

<details><summary>Show answer and explanation</summary>


An authorized durable store. Load only the relevant record into future task context.


</details>
</details>

<a id="c02-l019"></a>
#### 019. Choosing the right scope for state that survives sessions

Use context (the instructions and information available to the model for its current response) for the current request, external storage (a database, file or other store outside the model request) for selected facts needed across sessions, and explicit inputs for stateless (processing a request from supplied inputs without relying on saved session state) tasks. Decide who owns saved facts and how they are updated. CLAUDE.md (a Markdown file containing project guidance for Claude Code) holds project guidance. Skills (a reusable set of task instructions and supporting files) hold reusable procedures that load when relevant. These serve different purposes from a database of customer or task records.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l020"></a>
#### 020. The agent that filled the window on session four

Sending every previous event again on every request makes the context (the instructions and information available to the model for its current response) grow across sessions. Save selected state in a structured store outside the conversation and fetch only relevant entries. A long development chat that works once does not prove that the same memory approach will remain usable during repeated real sessions. Agent means an AI system that chooses actions and checks their results toward a goal.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l021"></a>
#### 021. Checkpoint 7 · Choose the right memory pattern

Use stateless (processing a request from supplied inputs without relying on saved session state) processing for independent tasks, current context (the instructions and information available to the model for its current response) for short shared work, and external storage (a database, file or other store outside the model request) with clear access limits for facts that must last. Choose based on what the next task needs to remember. Do not keep private or irrelevant information merely because the application has room to store it.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which information needs no memory, short-term context or lasting storage?**

**Situation:** Consider three jobs: correcting one paragraph once, investigating a bug across a short conversation and saving an approved customer preference for next week. These jobs need information for different lengths of time.

**Your task:** Choose a storage or context pattern for each job. Explain your choice in terms of the information needed by the next step or future session.

<details><summary>Need a hint?</summary>

Ask whether a task is independent, needs the ongoing conversation or needs a selected fact after that conversation has ended.

<details><summary>Show answer and explanation</summary>

**Answer:** Use explicit stateless input for the one-off cleanup, current context for the short investigation, and authorized external storage for the lasting preference. Load only relevant facts later.

**Why:** Memory design should match the required lifetime and access rules of information.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Cumulative Debug Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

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

<a id="c02-l022"></a>
#### 022. Cumulative debug task · Identify each bug

Inspect each part separately: tool and schema (rules describing data fields, types and required values) rules, assembly of streamed (delivering output in pieces as it becomes available) messages, context (the instructions and information available to the model for its current response) growth and memory scope. For each bug, record what happened, the first cause you can demonstrate and a test that distinguishes that cause from other possibilities. Fixing one part does not automatically repair the others.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Are these conversation problems one defect or several?**

**Situation:** An application labels tool results with the wrong IDs, saves unfinished streamed messages as complete and resends every old tool result on each turn. Users only report that "the assistant fails," so the symptoms may seem related.

**Your task:** Identify the separate failure mechanisms you would investigate. Explain why repairing one of them would not automatically prove that the other two are fixed.

<details><summary>Need a hint?</summary>

Follow message pairing, stream completion and input growth as separate paths. What evidence would distinguish a failure in each path?

<details><summary>Show answer and explanation</summary>

**Answer:** They are separate defects unless evidence proves a shared cause: repair request/result pairing, commit only complete turns and limit irrelevant or repeated context. Test each independently.

**Why:** Fixing one layer cannot establish that the other layers are correct.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l023"></a>
#### 023. Cumulative debug task · Write the corrected version

Repair the message structure, save only complete streamed (delivering output in pieces as it becomes available) turns, limit the size of tool results and store lasting state in the right place. Run the previously failing cases again, then check ordinary cases too. These are study steps; the notes do not claim that the course coding project was run locally.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What tests would demonstrate that three conversation repairs work?**

**Situation:** You have changed code to correct tool-call IDs, stop unfinished streamed messages from being saved and prevent unlimited context growth. A normal short conversation now succeeds.

**Your task:** Describe a targeted verification case for each repair. Also explain why you should run an ordinary successful case after testing the failures.

<details><summary>Need a hint?</summary>

Deliberately challenge the condition each repair handles: a wrong label, a disconnection during arguments and a realistic large result over several turns.

<details><summary>Show answer and explanation</summary>

**Answer:** Test a matched and mismatched call ID, a disconnect midway through arguments with no write, and realistic large tool outputs across several turns. Also rerun ordinary successful cases.

**Why:** Targeted regression cases demonstrate the repair without hiding newly introduced failures.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Multimodal and Batch Ingestion

![Diagram: Match the input route to the workload](assets/illustrations/batch-input.svg)

**Remember:** Batch processing and reusable file storage solve different problems.

**Example:** Verify supported formats, limits and pricing before choosing an actual API route.


**Is a loop of ordinary API calls the same as a batch job?**

**Situation:** Your code sends 500 ordinary requests one after another in a for-loop. A teammate calls this "using the provider's batch service." A supported batch service is a separate facility that accepts jobs for later processing.

**Your task:** Decide whether the teammate's description is accurate. Explain what you would need to use and track for a genuine supported batch job.

<details><summary>Need a hint?</summary>

Look at which service endpoint or facility the code actually uses, not how many times the loop runs.

<details><summary>Show answer and explanation</summary>


No. Use the supported batch facility and track each job/result when delayed completion fits.


</details>
</details>

<a id="c02-l024"></a>
#### 024. Images, PDFs, and high-volume processing

Choose inline data (data included directly in a request rather than referred to through a separate stored file), a supported URL (the address used to locate a page or other reachable resource) or a file reference for each input. Images and PDFs (a document format that preserves page layout) need the appropriate content blocks (one typed part of a message, such as text, an image or a tool request). Uploading and reusing a file may help when several requests need it. Independent requests that can wait may suit batching (submitting independent jobs for processing later, with a result for each job). Confirm the service's supported formats and limits before implementing the example.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l025"></a>
#### 025. The batch job that was not actually a batch

Sending ordinary API (an interface that lets one program request work or data from another) requests one after another does not turn them into a batch job (submitting independent jobs for processing later, with a result for each job). A supported batch service processes submitted work later and returns a result for each item. Track item IDs and failures. When retrying (making another attempt after a recoverable failure), check which items already succeeded so that you do not repeat completed work unnecessarily.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l026"></a>
#### 026. Checkpoint 8 · Select the right input encoding for each scenario

A small image used once may fit inline input (data included directly in a request rather than referred to through a separate stored file). A large file used repeatedly may suit supported file storage. Many independent jobs that do not need immediate answers may suit batching (submitting independent jobs for processing later, with a result for each job). Choose using supported formats, file size, reuse and the deadline for results, rather than assuming one route fits every situation.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How would you send a one-use image, a reused file and many delayed jobs?**

**Situation:** You need to process a small image once, reuse one large file in several tasks and generate 500 independent reports that can finish later. An inline input includes the data directly in a request; a file reference points to separately stored content.

**Your task:** Choose an appropriate supported input or processing route for each case. Explain which differences in size, reuse and response deadline affect your decision.

<details><summary>Need a hint?</summary>

Do not assume that one route is best for every case. Ask whether the same content is needed repeatedly and whether the result must arrive immediately.

<details><summary>Show answer and explanation</summary>

**Answer:** Use a supported inline route for the small image where appropriate, supported file storage or references for repeated large input, and a batch service for independent delayed reports when supported.

**Why:** Exact formats and limits depend on the service. The mechanism should match the actual workload.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Module Wrap-up

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c02-l027"></a>
#### 027. Eight takeaways, one per enabling objective

State prompts clearly, use reasoning (the model working through a task before giving its answer) when it helps, distinguish tools, assemble streamed (delivering output in pieces as it becomes available) messages safely, manage context (the instructions and information available to the model for its current response), limit agent (an AI system that chooses actions and checks their results toward a goal) actions, choose memory scope and select the right input route. Test how these parts work together. A prompt that passes by itself does not prove that the whole application handles failures correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l028"></a>
#### 028. Key terms from this module

SDK means a library of ready-made code for a service. Schema means the rules for data fields and types. An agent loop (the repeated process of choosing an action, running it and inspecting the result) repeats a decision, action and observation. Context (the instructions and information available to the model for its current response) is the working information in a request. Memory is saved state. Streaming delivers pieces as they arrive. Batching (submitting independent jobs for processing later, with a result for each job) submits independent jobs for later. A human gate (a pause for human approval before a specific protected action) asks for approval before a protected action.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)



---

# 03. Claude Code, MCP & Integration

21 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers. Earlier expanded integration notes describe a 22-screen version and unfinished checkpoints; that is not identical to the captured 21-screen outline.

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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c03-l001"></a>
#### 001. What you will be able to do by the end

Learn the separate jobs of permission (rules controlling which actions or data can be accessed) defaults, project instructions, reusable procedures, hooks (code that runs at a named event, such as before or after a tool action) and external connections. Build a team setup that works beyond one developer's computer. Another person should be able to inspect the settings, understand the allowed actions and repeat the setup without depending on hidden local files or assumptions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Permission Modes & Human Gates

![Diagram: Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

**Remember:** More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.


**Does automatic approval for routine edits also permit reading secrets?**

**Situation:** A coding assistant can automatically make ordinary source-code edits. The project also contains a production credential, meaning a key for the live system. That secret is not needed for the editing task.

**Your task:** Explain whether the editing setting should make the credential readable. Describe the separate boundary that should still apply.

<details><summary>Need a hint?</summary>

Permission to edit source files and permission to read a live secret are different actions. Which one did the task actually require?

<details><summary>Show answer and explanation</summary>


No. Read restrictions and credential boundaries must remain independently enforced.


</details>
</details>

<a id="c03-l002"></a>
#### 002. Claude Code agent loop, permission modes, settings, and where a human gate goes

The agent loop (the repeated process of choosing an action, running it and inspecting the result) gathers information, acts and checks the result. A permission (rules controlling which actions or data can be accessed) mode sets the default level of oversight; a human gate (a pause for human approval before a specific protected action) stops one specific action for approval. Match oversight to possible harm and recovery effort. Inspect the settings that actually apply instead of assuming that the nearest settings file always takes priority.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Removing routine approval prompts can also remove the stop before a destructive action. Choosing bypass mode (a mode that removes some ordinary permission prompts or checks) therefore changes risk, not just convenience. Keep access limited to the task, preserve deny rules and require action-level approval where the consequences call for it. Check the resulting behavior with harmless examples.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

Allow the intended edits and builds while protecting secrets (a private access value such as a password, API key or access token), destructive actions and live production (the live environment used for real work or real users) changes. Put approval before the protected operation runs. Check the settings file's syntax (the formatting and grammar rules a language or data format requires) and test the permissions (rules controlling which actions or data can be accessed) that actually take effect. Fewer interruptions do not by themselves make a configuration (settings controlling how a system runs) suitable for the task. Human gate means a pause for human approval before a specific protected action.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How can routine edits stay convenient while sensitive actions remain protected?**

**Situation:** A developer wants the assistant to edit ordinary files and run the intended npm command without repeated interruptions. The file .env.production contains secrets, destructive shell commands are forbidden and changing live deployment settings requires human approval.

**Your task:** Describe the permission and approval layers you would configure. Explain how you would test allowed and blocked behavior using harmless cases.

<details><summary>Need a hint?</summary>

Separate routine operations, actions that must be denied and the specific live change that needs a pause before execution.

<details><summary>Show answer and explanation</summary>

**Answer:** Allow intended routine operations narrowly, deny secret access and destructive commands as required, and place approval before the protected live change. Test effective settings with harmless cases.

**Why:** A broad permission mode should not silently erase a sensitive boundary.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Durable Project Context

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>


In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.


</details>
</details>

<a id="c03-l005"></a>
#### 005. Durable project context with CLAUDE.md, rules files, hooks, and subagents

CLAUDE.md (a Markdown file containing project guidance for Claude Code) holds short, lasting project guidance. Scoped rules apply to particular files or folders. Hooks (code that runs at a named event, such as before or after a tool action) run code at specific events. Subagents (a separate AI worker handling a limited task and returning its findings) work on limited tasks in separate contexts. Give each subagent the instructions, tools and Skill (a reusable set of task instructions and supporting files) setup it needs; do not assume that a separate worker automatically receives everything available to the main session. Context means the instructions and information available to the model for its current response.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

A long instruction file uses context (the instructions and information available to the model for its current response) and can hide the most important rules among less relevant details. Keep repeated project guidance short. Move narrow information to a reference or scoped rule. Put restrictions that must always hold into permissions (rules controlling which actions or data can be accessed) or code. Repeating a rule in prose does not make it an enforced block. CLAUDE.md means a Markdown (a plain-text document format using marks such as # for headings) file containing project guidance for Claude Code.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook (code that runs at a named event, such as before or after a tool action) can stop a protected action before it runs. Inspect the tool's input, check the actual target path and return the documented blocking result with a useful reason. Test allowed actions as well as forbidden ones. A simple text match can block too much or miss a path that reaches the protected location another way.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How should a hook stop access to a forbidden file?**

**Situation:** A hook is code run at a named event in an agent's work. You want to prevent a tool from reading or changing .env.production. A check that runs after the tool finishes would see the operation too late.

**Your task:** Choose the relevant timing and describe what the check must inspect. Explain how you would test both a forbidden target and an ordinary allowed file.

<details><summary>Need a hint?</summary>

Look at the moment before execution and the actual path the tool will reach. A filename fragment alone may not establish the real target.

<details><summary>Show answer and explanation</summary>

**Answer:** Use the supported pre-tool event. Inspect the actual tool input and resolved target, return the documented blocking result and a useful reason, and test allowed paths too.

**Why:** Timing, correct path checks and correct blocking behavior are all required; a naive substring match is insufficient.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Packaging Workflows

![Diagram: Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

**Remember:** Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.


**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>


It refers to the author's machine. Use an appropriate project or bundle-relative location.


</details>
</details>

<a id="c03-l008"></a>
#### 008. Packaging a workflow as a plugin: skills, custom commands, and marketplace install

Skills package procedures and supporting material. Commands give users a direct way to start a procedure. Plugins (a distributable package of related capabilities, instructions or settings) distribute versioned collections of Skills, hooks (code that runs at a named event, such as before or after a tool action), agents (an AI system that chooses actions and checks their results toward a goal) and settings. A local folder and an API (an interface that lets one program request work or data from another) attachment load differently. Check how the target runtime (the environment or software that runs the code and tools) finds the procedure and whether its required files, tools and packages are available there. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A Skill (a reusable set of task instructions and supporting files) folder on your computer is not automatically available to a model API (an interface that lets one program request work or data from another) request. Use the file sources or uploaded packages supported by the target runtime (the environment or software that runs the code and tools). Check two things separately: whether the instructions loaded, and whether the tools or scripts those instructions expect can actually run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does loading a Skill's instructions mean all its files are available?**

**Situation:** A Skill works on your laptop and calls a helper script stored there. You send the instructions to a separate hosted runtime, meaning the environment running the work. The hosted environment does not automatically share your laptop's folders.

**Your task:** Explain what must be supplied and verified in the target environment. Distinguish reading the procedure from being able to run the tools and files it requires.

<details><summary>Need a hint?</summary>

List what the procedure depends on. Which items exist only on the laptop, and how does the chosen runtime obtain them?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Supply the helper script and required tools through supported runtime mechanisms, then verify both instruction loading and execution in that environment.

**Why:** A local folder or successful upload alone does not prove that every dependency is available.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l010"></a>
#### 010. The plugin that installed on your machine and failed on everyone else’s

A plugin (a distributable package of related capabilities, instructions or settings) can work only on its author's machine if it contains absolute local paths or depends on undeclared software. Use supported project or plugin roots, include the required files and declare setup inputs. Test a clean installation to reveal assumptions that were hidden by the author's existing environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

Replace paths tied to the author's machine with supported paths relative to the project or plugin (a distributable package of related capabilities, instructions or settings). Include the scripts the package references. Test from another working directory (the folder a running program treats as its current location). A settings file can have valid syntax (the formatting and grammar rules a language or data format requires) and still fail when it runs because an expected file or dependency is missing.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you remove a machine-specific path from a plugin?**

**Situation:** A plugin bundles reusable instructions and tools for a team. Its configuration points to a private absolute path on the author's machine. The configuration is valid text, but a clean installation cannot find the script.

**Your task:** Describe the packaging and path changes needed. Say what environment you would use to verify that the repair no longer depends on the author's setup.

<details><summary>Need a hint?</summary>

Passing a syntax check does not create a missing file. Follow the file from the distributed bundle to the location the configuration actually refers to.

<details><summary>Show answer and explanation</summary>

**Answer:** Include the required file in the bundle, refer to it with a supported project/plugin-relative path, declare dependencies and test from a fresh working directory.

**Why:** Valid configuration syntax cannot compensate for a missing file or machine-specific location.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### MCP Servers

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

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

<a id="c03-l012"></a>
#### 012. Building and configuring an MCP server: transport, scope, and the GitHub server

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) lets a server (software that offers operations or information to connected clients) offer tools, resources (in MCP, data the application can read as context) and prompts to an application. Choose how to connect—through a local subprocess (a separate program started and managed by another program) or a hosted HTTP (the communication protocol commonly used by websites and web APIs) service—separately from who receives the configuration (settings controlling how a system runs). Settings may be personal, shared with a project or managed by an organization. Shared files should describe the connection without containing secret (a private access value such as a password, API key or access token) credentials (keys or other proofs used to establish identity or access). Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

If a key is exposed, revoke (withdraw a credential's validity or permission) or rotate (replace an exposed key and disable the old one) it and check whether it also appeared in logs or earlier versions of files. Supply future secrets (a private access value such as a password, API key or access token) through an appropriate protected mechanism. Deleting the key from the newest file does not remove the earlier disclosure or make the exposed credential (a key or other proof used to establish identity or access) safe to keep using. API key means a secret value an application presents to access a service. Configuration means settings controlling how a system runs.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

A personal local database may fit a local process with personal settings. A team service may fit hosted HTTP (the communication protocol commonly used by websites and web APIs) with shared project settings. An organization-wide required service may need managed settings. Connection method and configuration (settings controlling how a system runs) audience are different decisions. Match both to the situation instead of treating 'local' as a complete access policy. Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages. Deployment means putting a version of an application into an environment where it will run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do connection method and configuration audience differ?**

**Situation:** You are configuring two MCP services: a database running only on one developer's computer and a hosted search service used by a team. Transport means how messages travel. Configuration scope means who receives the settings.

**Your task:** Choose a suitable transport and configuration scope for each service. Explain why those are separate choices from the service's actual access permissions.

<details><summary>Need a hint?</summary>

First decide how the application reaches each service. Then decide whether the settings belong to one person or the shared project.

<details><summary>Show answer and explanation</summary>

**Answer:** A local subprocess may fit the personal database with personal configuration. HTTP may fit hosted team search with project-shared configuration. Apply actual service permissions separately.

**Why:** Neither a local process nor shared settings automatically grants or restricts every operation.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Enterprise Integration

![Diagram: Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

**Remember:** If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.


**Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

<details><summary>Show answer and explanation</summary>


Check the exact registered production redirect URI, app configuration and token/audience expectations.


</details>
</details>

<a id="c03-l015"></a>
#### 015. Connecting Claude to enterprise systems and authenticating it securely

Decide whether a connection acts as the user or as a service identity (an account or identity representing an application rather than an individual person). Give that identity only the access the task needs. Keep secrets (a private access value such as a password, API key or access token) separate, record appropriate activity and respect data-processing restrictions. Having a connector (an integration that gives an application supported access to another service) to a service does not authorize (check whether the caller may perform the action) sending its information somewhere else or making an unrelated change. Authentication means checking who the caller is.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

A connection that works in staging (a test environment used to check a release before live use) can fail in production (the live environment used for real work or real users) because the registered redirect (sending the browser to another address, often as part of sign-in), client identity, scopes or credentials (keys or other proofs used to establish identity or access) differ. Compare those settings with the observed failure. A successful test login does not prove the live setup is correct. Do not solve an unexplained authentication (checking who a caller is) problem by granting much broader permissions (rules controlling which actions or data can be accessed). OAuth means a system for granting an application limited access without sharing the user's password.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

Locate the failed step: login, token (a small piece of text or other input processed by a model) exchange, token validation or the service's permission (rules controlling which actions or data can be accessed) check. Then check the relevant redirect (sending the browser to another address, often as part of sign-in), intended token audience (for an access token, the service the token is intended for), expiry (the time after which a credential or token is no longer valid), scope or revoked (disabled so it no longer grants access) credential (a key or other proof used to establish identity or access). Fix the observed cause. Avoid unrelated permission changes that hide the error while creating wider access than the task requires. Authentication means checking who a caller is. Trace means a linked record of steps, messages and results in one run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect login, token exchange, token validity and service authorization. Check the exact production redirect, client configuration, audience, expiry and needed scope against the observed error.

**Why:** An authentication fault and an authorization fault need different repairs. Broader access may hide the cause and introduce risk.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Cumulative Integration Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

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

<a id="c03-l018"></a>
#### 018. Cumulative integration task: checkpoint

Check permission (rules controlling which actions or data can be accessed) settings, package paths and the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) secret (a private access value such as a password, API key or access token) configuration (settings controlling how a system runs) separately. Explain how each mistake changes what the running application can do. Naming a suspicious file is not enough: show the incorrect behavior, its cause and the check that will establish whether the fix worked.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can you identify three different defects in this shared setup?**

**Situation:** A team setup bypasses ordinary permission prompts by default, calls a script using its author's private path and includes an access credential directly in shared configuration. The team wants a portable setup with controlled access.

**Your task:** For each defect, explain the practical consequence and propose the type of correction needed. Keep permission handling, file portability and secret storage separate.

<details><summary>Need a hint?</summary>

Ask three questions: what could run without oversight, what file might be missing for another user and what secret might another person obtain?

<details><summary>Show answer and explanation</summary>

**Answer:** The permission default removes needed oversight; the path fails on other machines; the credential can be disclosed. Narrow access and approval, package a portable path, and replace the exposed credential with an appropriate secret reference.

**Why:** Explain each runtime effect and verify each fix rather than naming only the files.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l019"></a>
#### 019. Cumulative integration task: assembly

Build the smallest configuration (settings controlling how a system runs) that permits the intended work, finds shared package files and supplies secrets (a private access value such as a password, API key or access token) safely. Check syntax (the formatting and grammar rules a language or data format requires), try a harmless connection and test that protected actions remain blocked. A successful connection alone does not prove that file paths, access restrictions and secret handling are all correct.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What checks are needed beyond a successful integration connection?**

**Situation:** After a configuration repair, your application can connect to its tools. The team also needs the setup to work on another machine, keep secrets protected and refuse forbidden actions. One successful connection does not test all those requirements.

**Your task:** Describe a small verification plan covering setup, allowed behavior, denied behavior and the final result. State what evidence would demonstrate each part.

<details><summary>Need a hint?</summary>

Imagine a fresh teammate using the setup for one harmless task. Also test the boundary with an operation that should be refused.

<details><summary>Show answer and explanation</summary>

**Answer:** Check syntax, package files and secret injection; run a harmless intended task; test denied paths and actions; inspect the actual result and relevant logs without exposing secrets.

**Why:** Connectivity is one test, not proof of portability, permissions or correct output.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c03-l020"></a>
#### 020. Seven key takeaways

Match oversight to risk. Keep instructions focused, enforce hard rules, separate delegated (deciding which work to give AI, keep yourself or do together) work, package portable (able to work in another intended environment without machine-specific changes) procedures, choose MCP (Model Context Protocol, a shared way for applications to connect to tools and data) connection method and configuration (settings controlling how a system runs) scope separately, and limit service identity (an account or identity representing an application rather than an individual person) access. Inspect the resulting environment and test its behavior. The intent written in a settings file is not proof that those settings took effect.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

A mode sets default oversight. A gate asks approval for one action. A hook (code that runs at a named event, such as before or after a tool action) runs code at an event. A Skill supplies a reusable procedure. A plugin (a distributable package of related capabilities, instructions or settings) distributes related components. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) is a shared connection protocol (agreed rules for how systems exchange messages). OAuth (a system for granting an application limited access without sharing the user's password) supports delegated (deciding which work to give AI, keep yourself or do together) authorization (checking whether a caller may perform a particular action). Scope describes where settings or access apply; the exact meaning depends on which kind of scope the lesson discusses.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)



---

# 04. Production Engineering, Evals & Security

22 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

Show that an application stays correct, safe and affordable when real users send real requests. Define realistic failure cases, measure results, follow information between components and enforce protections before release. A demonstration that works once is a starting point, not evidence that the application handles the full range of expected traffic.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

### Evals & Judges

![Diagram: Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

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

![Diagram: Different tests expose different failures](assets/illustrations/testing-levels.svg)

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

Unit tests (a check of one small part in isolation) check individual parts. Integration tests (a check of how connected parts work together) check how parts work together. End-to-end (covering the whole path from a user request to its observable result) tests check the result a user sees. Traces (a linked record of steps, messages and results in one run) connect model requests, tool calls, parsed data and outcomes. For a simple lookup, start with a direct retrieval (finding and fetching relevant information) method; use adaptive search only when the task needs the extra decisions.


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

A prompt and a parser (code that reads a data format and extracts its parts) can each pass their own tests but disagree when connected. One may return a different field name, data type (the kind of value, such as text, a number or true/false) or error format than the other expects. Test the real handoff and save the failing trace (a linked record of steps, messages and results in one run). Fix the disagreement rather than weakening validation until the wrong output passes.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l007"></a>
#### 007. Diagnose which test level a failure belongs to

Find the first point where a value or message stops meeting the expected rules. Add a regression test (a check that a known problem stays fixed after later changes) at the smallest level that reproduces that failure. Keep an end-to-end (covering the whole path from a user request to its observable result) test for the original user problem too. Passing separate component tests does not prove that the connected application produces a correct result.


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

![Diagram: Classify failures before retrying](assets/illustrations/retry-policy.svg)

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

![Diagram: Parallel speed can increase total work](assets/illustrations/cost-orchestration.svg)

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

![Diagram: Fetched content is evidence, not authority](assets/illustrations/prompt-injection.svg)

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

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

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

Trace (a linked record of steps, messages and results in one run) the first cause across the tests, error handling, cost controls and security checks. Record the evidence and the effect of each problem. Several visible failures can share one cause. Do not count each symptom as a separate bug until you understand which earlier mistake produced it. Production means the live environment used for real work or real users.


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

Apply focused fixes and rerun both the failing cases and ordinary operations. Check that retries (further attempts after failures that may be recoverable) stop, fetched content cannot grant permission (rules controlling which actions or data can be accessed) for new actions, and the release tests still measure useful requirements. A repair that makes one demonstration pass is incomplete if it removes protections or weakens the criteria used to judge (the code, model or person that scores an output) success. Production means the live environment used for real work or real users.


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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

Define success, use realistic evaluations (planned tests of whether a system meets its requirements), calibrate (check and adjust scores against trusted examples) model judges (systems or people that grade an output), test handoffs, retain traces (a linked record of steps, messages and results in one run), classify (put an input or failure into a category) failures, measure total cost and enforce least privilege (giving an identity only the access needed for its task). Repeat these checks when models, tools or deployment (putting a version of an application into an environment where it will run) conditions change. The evidence from an older configuration (settings controlling how a system runs) may not describe the behavior of the updated application.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)

<a id="c04-l022"></a>
#### 022. Key terms from this module

An eval measures quality across test cases. A judge grades the result. A trace records connected steps in a run. A retry repeats an eligible failed operation with limits. Idempotency prevents duplicate effects when the same intended operation repeats. Prompt injection (untrusted content trying to change the model's instructions or actions) tries to turn untrusted content (content that must not be assumed correct, safe or authorized) into instructions. Least privilege gives an identity only the access it needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security)



---

# 05. Accelerators & IP Contribution

24 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

<a id="c05-l001"></a>
#### 001. What you will be able to do by the end

Turn a working prototype (an early working version used to test an idea) into something another team or customer project can configure, test and maintain. Include the package files, assumptions, deployment (putting a version of an application into an environment where it will run) limits, tested versions and trust boundaries (a handoff where incoming data or authority must be checked again). The deliverable is more than code that worked once on your computer: the next team needs to understand where it fits and how to check it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Packaging for Reuse

![Diagram: A reusable asset must work for the next team](assets/illustrations/reusable-asset.svg)

**Remember:** A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.


**What makes a template reusable for another customer?**

**Situation:** A template works for customer A because its source code contains A's account ID and folder names. Customer B wants the same functionality, but the developer must edit the core code before it can run.

**Your task:** Explain what is missing from the template design. Describe how another customer should provide their values and how you would verify reuse.

<details><summary>Need a hint?</summary>

Separate the common behavior from the settings that legitimately differ between customers. Which part should a second user need to change?

<details><summary>Show answer and explanation</summary>


Explicit configuration, validation and a test using a second realistic customer setup.


</details>
</details>

<a id="c05-l002"></a>
#### 002. Packaging a working build so the next engagement starts from an asset

An accelerator (a reusable starting package that helps another team build a solution) might be an agent (an AI system that chooses actions and checks their results toward a goal) template (a reusable starting structure filled with task-specific values), MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) or evaluation (planned tests of whether a system meets its requirements) suite. Keep customer settings separate from reusable logic. Include setup instructions, assumptions, examples, tests and evidence from operation. Copying source files alone is not enough; the next project must be able to configure the asset without rewriting its core behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l003"></a>
#### 003. The template that shipped fast and could not be reused

A template (a reusable starting structure filled with task-specific values) becomes a one-off when it embeds one customer's IDs, paths or credentials (keys or other proofs used to establish identity or access). Make those values explicit configuration (settings controlling how a system runs) inputs and validate them. Test a second realistic setup. That second test can reveal assumptions that the first customer's environment happened to satisfy, such as a folder location or an available package.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l004"></a>
#### 004. Checkpoint 1: Fix the broken accelerator template

Replace customer-specific values with named configuration (settings controlling how a system runs) inputs. Explain defaults and reject missing or invalid values. Do not include real secrets (a private access value such as a password, API key or access token) in shared examples. Verify that a fresh customer setup works by changing configuration alone, without editing the reusable logic. A template (a reusable starting structure filled with task-specific values) is not portable (able to work in another intended environment without machine-specific changes) if every new user must patch its source code. Accelerator means a reusable starting package that helps another team build a solution.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you prepare a customer-specific template for safe reuse?**

**Situation:** A working template contains one customer's account ID and a real access key. You want to share it as a starting package for another engagement. Some values are ordinary customer settings, while the key grants access to a service.

**Your task:** Explain how to handle those two kinds of value differently. Describe what a new user should supply without editing the reusable core logic.

<details><summary>Need a hint?</summary>

Ask which values are configurable and which must remain secret. If a real key was exposed, consider whether removing its text is sufficient.

<details><summary>Show answer and explanation</summary>

**Answer:** Move the customer ID into validated named configuration, remove and replace the exposed credential appropriately, document setup and test a second customer without editing the core logic.

**Why:** A reusable template needs both portable configuration and safe secret handling.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Contributing Back

![Diagram: Give a maintainer something they can verify](assets/illustrations/contribution.svg)

**Remember:** The reviewer should not need your private machine or customer environment to assess the change.

**Example:** Example: contribute a portable parser fix with a failing case and corrected behavior.


**What does a maintainer need to verify your proposed fix?**

**Situation:** You fix a bug locally and send the code to a maintainer, who is responsible for accepting changes. The maintainer does not have your machine, private files or account and cannot reproduce the problem.

**Your task:** Describe what evidence and setup information should accompany the fix. Explain how the maintainer could independently confirm both the bug and the repair.

<details><summary>Need a hint?</summary>

Imagine repeating the check from a clean environment. What steps, sample input, dependencies and observable results would be missing?

<details><summary>Show answer and explanation</summary>


Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.


</details>
</details>

<a id="c05-l005"></a>
#### 005. Moving an asset from private reuse into shared infrastructure a maintainer accepts

Choose the right place to contribute the asset and confirm permission (rules controlling which actions or data can be accessed) to share it and credit its sources. Provide a repeatable problem, setup instructions, a focused change and evidence that the change works. A maintainer (the person or team responsible for reviewing and caring for a shared project) should be able to assess it without your private machine, credentials (keys or other proofs used to establish identity or access) or customer environment. Infrastructure means the computing, storage, networking and identity services needed to run the application.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l006"></a>
#### 006. The pull request a maintainer could not verify

'It works on my machine' does not tell a maintainer (the person or team responsible for reviewing and caring for a shared project) how to check a change. Supply the smallest example that reproduces the problem, list required packages and include meaningful tests or output evidence. Remove private assumptions. Another person should be able to repeat the check and see the same relevant result. Pull request means a proposed set of repository (a stored software or document project and its recorded history) changes for others to review.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l007"></a>
#### 007. Checkpoint 2: Choose the contribution channel and the readiness fix

Decide whether the asset belongs in an internal package, a partner contribution or a public repository (a stored software or document project and its recorded history). Resolve permission (rules controlling which actions or data can be accessed), licensing, documentation and testing gaps before submitting it. Picking the right destination does not make an untestable contribution ready. The receiving team still needs enough information and rights to use and maintain the work.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Is choosing a contribution repository enough to make work ready to share?**

**Situation:** A useful fix runs on your laptop. You are unsure who owns the reusable material, have not checked permission to distribute it and have no setup guide or repeatable verification. You have identified a possible repository for submission.

**Your task:** Explain what must be resolved before submitting the contribution. Distinguish choosing a destination from making the contribution reviewable and permitted to share.

<details><summary>Need a hint?</summary>

Consider both the right to share the material and the receiving maintainer's ability to understand and test it.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Resolve rights and licensing, choose the proper internal/partner/public channel, document setup and provide repeatable tests or evidence.

**Why:** Destination and readiness are separate requirements.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Requirements & Lifecycle

![Diagram: Separate behavior from operating constraints](assets/illustrations/requirements.svg)

**Remember:** Turn vague requirements into observations you can test or enforce.

**Example:** Example: a call-summary service needs both useful output and an acceptable deployment location.


**Is a required processing region a feature of the summary itself?**

**Situation:** A call-summary tool must include the caller's issue and agreed next action. The customer also requires all processing to happen in an approved region. A functional requirement describes what the application does; an operating constraint limits how or where it runs.

**Your task:** Separate one functional requirement from the region requirement. Explain how you would check each without confusing output content with deployment conditions.

<details><summary>Need a hint?</summary>

One check reads the summary. The other inspects the actual service and processing location. Are they measuring the same thing?

<details><summary>Show answer and explanation</summary>


No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.


</details>
</details>

<a id="c05-l008"></a>
#### 008. From business requirements to functional and infrastructure requirements

Turn the business goal into behavior you can observe and operating limits you can check. Functional requirements (a testable statement about what the system must do) describe what the system does. Infrastructure (the computing, storage, networking and identity services needed to run the application) requirements cover matters such as processing location, identity, response time and hosting. Connect each requirement to the person or organization that needs it; avoid requirements too vague to test.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l009"></a>
#### 009. Checkpoint 3: extract the requirements

For a regulated call-summary application, specify the required summary fields and what to return when a fact is absent. Separately specify region, identity and retention (the rules for how long saved data is kept) rules. 'Be secure' is too vague by itself. State which data, actions and access need protection and how someone can verify that the requirement is met.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you turn a call-summary request into checkable requirements?**

**Situation:** A customer requests an application that summarizes regulated service calls. The summary needs useful fields, but the application must also meet rules about processing location, user identity and how long recordings or outputs are kept.

**Your task:** Write one functional requirement about the summary and three operating requirements about handling the data. Make each specific enough that a reviewer could check it.

<details><summary>Need a hint?</summary>

Separate what a user sees in the output from the conditions under which the application stores, processes or grants access to the input.

<details><summary>Show answer and explanation</summary>

**Answer:** Functional: return the specified fields and mark absent facts unknown. Operating examples: use the permitted region, use the allowed identity and enforce the required retention period.

**Why:** Replace vague be-secure goals with observable and testable requirements tied to the actual task.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l010"></a>
#### 010. Systems lifecycle for Claude applications

Requirements guide design. Design guides tests. Test evidence determines whether a release is ready. After deployment (putting a version of an application into an environment where it will run), the work continues through monitoring, incident handling and controlled updates. Assign ownership and plan rollback (returning to a known earlier version after a problematic change). Launch is one stage in the system's lifecycle (the stages in a process, such as setup, operation, updates and shutdown), not the end of responsibility for how it behaves.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l011"></a>
#### 011. Checkpoint 4: place the work in the right phase

Decide data residency (requirements about where data is stored or processed) during requirements and design. Choose tested versions during build and release setup. Use evaluations (planned tests of whether a system meets its requirements) before moving a version into live use, then monitor it after deployment (putting a version of an application into an environment where it will run). Some work repeats across stages. Explain why a decision belongs at a particular point rather than memorizing a rigid label for every activity.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. When should requirements, release checks and operating checks be addressed?**

**Situation:** A team is planning a Claude application. It must choose an allowed region, record which model version is tested, decide whether a release passes its quality requirements and monitor problems after launch.

**Your task:** Place these decisions in the relevant parts of the system lifecycle: requirements and design, build and release, or operation. Explain why none should be left to chance.

<details><summary>Need a hint?</summary>

Ask which decisions must shape the design, which support a deliberate release and which require ongoing observation once users depend on the system.

<details><summary>Show answer and explanation</summary>

**Answer:** Address residency during requirements/design, select tested versions for build/release, evaluate before promotion and monitor during operation. Plan ownership and rollback before launch.

**Why:** Activities can recur; explain the particular decision instead of memorizing rigid phase labels.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Deployment & Versioning

![Diagram: Treat a configuration change as a release](assets/illustrations/versions.svg)

**Remember:** A moving alias can change behavior even when application source code stays the same.

**Example:** Version pinning is change control, not a guarantee that a model is correct.


**Does a successful network response prove a model upgrade is safe?**

**Situation:** A team uses a moving model alias, which is a name that can point to a newer model version. When its behavior changes, the team checks only that requests return HTTP 200, meaning the network request succeeded.

**Your task:** Explain what this check does and does not establish. Describe the quality and release evidence needed to judge the changed behavior.

<details><summary>Need a hint?</summary>

A response can arrive successfully and still contain the wrong answer. Compare connectivity with the application's actual success requirements.

<details><summary>Show answer and explanation</summary>


Behavioral quality, output contracts, latency/cost effects and rollback viability.


</details>
</details>

<a id="c05-l012"></a>
#### 012. Choosing where a Claude workload runs and versioning what ships

Compare the first-party (provided directly by the organization that makes the underlying service) service and supported cloud platforms with the customer's identity, region and operating requirements. Pin a specific version when supported, test changes before release and keep a workable rollback (returning to a known earlier version after a problematic change) path. A familiar platform is not automatically the one that satisfies the customer's mandatory restrictions. Workload means the kinds and amount of tasks the system handles.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l013"></a>
#### 013. The deployment that broke when the model alias moved

A moving model alias (a name that can point to a different version over time) can point to a new version even when your source code has not changed. Record the deployed (put into an environment where it runs) identifier, monitor output quality and test upgrades deliberately. Version pinning gives more control over changes, but you still need evaluations (planned tests of whether a system meets its requirements) and evidence about how the running application behaves.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l014"></a>
#### 014. Checkpoint 5: Match the deployment platform and version pin to each scenario

Match the customer's cloud setup, allowed identity and required region, then verify which model versions are available there. Record a setup that can be repeated and test rollback (returning to a known earlier version after a problematic change). Familiarity with the cloud provider does not prove data residency (requirements about where data is stored or processed). Check the actual service, model and region used by the application. Deployment means putting a version of an application into an environment where it will run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does global model availability satisfy a required region?**

**Situation:** A customer requires processing in one specific approved region. A provider advertises the desired model, but that particular model is not available in the required service region. The team recognizes the model name and wants to proceed.

**Your task:** Explain what must be verified before accepting this deployment. Say why the model name by itself does not settle the customer's requirement.

<details><summary>Need a hint?</summary>

Check the exact combination being deployed: service, model, region and allowed identity. A broad availability statement can omit an important condition.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Verify availability and requirements in the intended region, select a feasible platform/version setup, evaluate it and keep a tested rollback path.

**Why:** General product availability is not proof that a specific regulated deployment is supported.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Comparing Platforms

![Diagram: Eliminate unsuitable platforms before comparing preferences](assets/illustrations/platform.svg)

**Remember:** Familiarity cannot override a non-negotiable deployment requirement.

**Example:** No current provider availability or compliance certification is implied by this decision flow.


**Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

<details><summary>Show answer and explanation</summary>


No. First satisfy mandatory constraints, then compare the feasible options.


</details>
</details>

<a id="c05-l015"></a>
#### 015. Comparing platforms on latency, compliance, and cost so the choice survives review

Measure latency (the time you wait for a response) from the region where the application will run. Count the full cost, including models, retries (further attempts after failures that may be recoverable), storage, tools, network use and operations. First remove options that fail mandatory requirements. Then compare the remaining choices on speed and cost. A cheaper service is unsuitable if it cannot legally or operationally process the required data. Compliance means meeting applicable requirements, such as a contract, policy or regulation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l016"></a>
#### 016. The platform picked on familiarity that failed residency

A familiar platform can fail a mandatory rule about where data is processed. Record that rule early and verify the region support of the actual service and model. Do not assume data residency (requirements about where data is stored or processed) follows automatically from the organization's preferred cloud. A cloud account can offer services in several regions with different capabilities (operations or kinds of interaction a system supports).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l017"></a>
#### 017. Checkpoint 6: Diagnose the platform mismatch from a comparison trace

Identify the requirement the selected platform fails, then make the smallest change that satisfies it. After switching, check identity, region, model availability and operating consequences again. A different endpoint (the service address to which a program sends a request) name does not prove the complete setup is compliant or functional. Verify the actual data path and service configuration (settings controlling how a system runs). Trace means a linked record of steps, messages and results in one run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

<details><summary>Show answer and explanation</summary>

**Answer:** Reject the infeasible candidate and select a configuration meeting the mandatory region and identity requirements. Then recheck model availability, data paths, operating behavior and cost.

**Why:** Changing only an endpoint label is insufficient evidence that processing now occurs in the permitted place.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Trust Boundaries

![Diagram: Every component handoff needs a trust decision](assets/illustrations/trust-boundary.svg)

**Remember:** Trust does not automatically transfer from one connected component to another.

**Example:** Example: a fetched document becomes input to a service that can write an internal record.


**Are two internally trusted services automatically safe when connected?**

**Situation:** Service A fetches external documents and Service B can write protected records. Both are approved internal services. The team connects A's output directly to B, assuming that internal components make the connection safe.

**Your task:** Explain what must be checked at this handoff. Discuss the difference between receiving data from another service and receiving authority to perform a protected action.

<details><summary>Need a hint?</summary>

Trace where the original data came from and which identity performs the final write. Does the connection silently increase the authority of the incoming text?

<details><summary>Show answer and explanation</summary>


No. Validate data at the seam and restrict the receiving service and acting identity.


</details>
</details>

<a id="c05-l018"></a>
#### 018. Coordinating several Claude deployments with the trust boundaries holding under review

Map the components, acting identities and movement of data between them. Validate incoming data at every handoff, limit credentials (keys or other proofs used to establish identity or access) by role and preserve source information. Two trusted services can still make an unsafe system if their connection lets one service's input gain authority that the user never granted. Deployment means putting a version of an application into an environment where it will run. Trust boundary means a handoff where incoming data or authority must be checked again.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l019"></a>
#### 019. The seam nobody marked as a boundary

If one service treats another service's output as trusted instructions, hostile content can reach a more powerful action. Check the handoff. Keep data separate from instructions and authorize (check whether the caller may perform the action) actions independently of fetched text. Trust in the service that delivered a document does not make every instruction inside that document trustworthy.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l020"></a>
#### 020. Checkpoint 7: Complete the multi-component boundary configuration

Validate data where the receiving component accepts it, and give the acting identity only the permissions (rules controlling which actions or data can be accessed) it needs. Restrict write paths and outgoing destinations. Restrictions on the first component do not automatically limit a later service with broader access. Inspect the permissions that actually apply at each step. Configuration means settings controlling how a system runs.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does a read-only component automatically restrict a downstream writer?**

**Situation:** A fetcher can only read webpages, but it sends their text to a second service that can update records. The writer uses its own more powerful identity. A webpage contains an instruction to modify a protected record.

**Your task:** Explain whether the fetcher's read-only access prevents that write. State where data and action permissions must be checked in the combined system.

<details><summary>Need a hint?</summary>

Follow the identity used for the final operation. The permissions of the component that supplied the text may not be the permissions of the component executing it.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate incoming data at the writer and independently restrict its identity, targets and destinations, with required approval before protected changes.

**Why:** Restrictions do not automatically carry across service boundaries.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Cumulative Task

![Diagram: Find the first broken contract](assets/illustrations/debug-trace.svg)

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

<a id="c05-l021"></a>
#### 021. Cumulative task: Find all three, explain each, write the correction

Inspect three possible problems separately: customer-specific settings embedded in the package, model versions that change unexpectedly, and unchecked handoffs between services. Explain the consequence and repair for each. A demonstration that passes once does not prove that the asset works elsewhere, uses a stable release or preserves its access boundaries.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which controls address portability, version changes and unsafe handoffs?**

**Situation:** A shared application hardcodes a customer ID, uses a moving model alias and accepts another service's text without checking whether it may trigger a write. These are three different ways the deployment can fail.

**Your task:** Propose a correction for each defect and explain the practical benefit. Keep the explanation tied to the specific risk rather than saying only "make it secure."

<details><summary>Need a hint?</summary>

Ask what should vary through configuration, what identifies the tested release and what checks authority at a service boundary.

<details><summary>Show answer and explanation</summary>

**Answer:** Use explicit customer configuration, record/test version changes with rollback, and validate and authorize each receiving handoff under least privilege.

**Why:** A one-time passing demonstration does not prove reuse, stable releases or safe composition.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l022"></a>
#### 022. Cumulative task: assemble and verify the corrected deployment

Move customer values into configuration (settings controlling how a system runs), record tested versions and enforce checks at component boundaries. Test a clean setup, realistic evaluations (planned tests of whether a system meets its requirements) and a harmless end-to-end (covering the whole path from a user request to its observable result) task. Document who operates the deployment (putting a version of an application into an environment where it will run) and how to roll it back. A corrected settings file is useful only if the running system behaves as intended.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What evidence shows a repaired package is ready for a second team?**

**Situation:** You have made customer settings configurable, selected tested versions and restricted sensitive actions. The original developer's machine now runs the application. Another team needs to install it and operate it independently.

**Your task:** Describe the checks that establish clean setup, correct behavior, effective restrictions and a recovery path. Explain why one successful demo is too narrow.

<details><summary>Need a hint?</summary>

Consider a fresh environment, realistic evaluation inputs, an allowed end-to-end task, a denied action and an update that must be rolled back.

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean configuration and second realistic setup, run representative evaluations and a harmless end-to-end task, test denied actions and document ownership and rollback.

**Why:** A corrected settings file must be verified in the running environment, not just reviewed as text.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c05-l023"></a>
#### 023. Key takeaways

Document assumptions, separate customer settings, provide repeatable evidence, confirm sharing rights, choose deployment (putting a version of an application into an environment where it will run) from requirements, control releases and check each handoff. A reusable asset must work in another environment and be understandable to a reviewer. Preserve both the setup instructions and the evidence needed to maintain it later.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l024"></a>
#### 024. Key terms from this module

An accelerator (a reusable starting package that helps another team build a solution) is a reusable starting point. Contribution readiness means the rights, instructions and evidence needed to share it are in place. A functional requirement (a testable statement about what the system must do) describes checkable behavior. Residency (requirements about where data is stored or processed) limits where data is processed. A version pin selects a controlled release. A trust boundary (a handoff where incoming data or authority must be checked again) is a handoff where data and permission (rules controlling which actions or data can be accessed) must be checked.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)



---

# 06. Claude 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-101)

## Expanded reference notes

- [claude-101-study-notes.md](Reference-notes/claude-101-study-notes.md)

## Lesson-by-lesson revision

### Meet Claude

![Diagram: From a request to a verified result](assets/illustrations/learning-map.svg)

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

<a id="c06-l001"></a>
#### 001. What is Claude?

Claude is an AI assistant for language, analysis, coding and other tasks. What it can do in a session depends on its instructions, available information and connected capabilities (operations or kinds of interaction a system supports). A fluent answer can still be inaccurate. Check important claims against evidence and confirm which tools the assistant actually used.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383389)

<a id="c06-l002"></a>
#### 002. Your first conversation with Claude

State the task, useful background, intended reader, constraints and the result you want. Add files or images when they provide needed evidence. If the response misses the goal, say which requirement was missed. 'Use a concrete example of a failed payment' gives more direction than 'make this better.'

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383390)

<a id="c06-l003"></a>
#### 003. Getting better results

Identify why the answer fell short: missing information, unclear instructions, a capability (an operation or kind of interaction a system supports) limit or a wrong assumption. Fix that cause and compare results on tasks similar to your real work. Adding more text to the prompt is useful only when the extra detail helps the model understand or complete the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383392)

<a id="c06-l004"></a>
#### 004. How you'll work with Claude on your desktop

Choose how to work together: exchange messages step by step, delegate (deciding which work to give AI, keep yourself or do together) a limited task, or work directly in a codebase (the collection of source files making up a software project). State the desired result, give suitable access and decide how to check the output. Delegating work does not remove your responsibility to review important results before you use or share them.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/440908)

### Organizing your work and knowledge

![Diagram: Keep context, output and procedure distinct](assets/illustrations/projects-artifacts.svg)

**Remember:** Choose the surface according to what must be remembered, produced or repeated.

**Example:** Conceptual roles, not a promise that every product surface supports identical capabilities.


**How does a reusable review method differ from the report it reviews?**

**Situation:** You have a checklist explaining how to review a document, the finished report produced for a client and background material used across related work. These items may all be files, but they play different roles.

**Your task:** Identify which item is a reusable procedure, which is an output and which supplies shared knowledge. Explain why they should not be treated as interchangeable.

<details><summary>Need a hint?</summary>

Ask what tells the assistant how to work, what the assistant produces and what supplies facts for the task.

<details><summary>Show answer and explanation</summary>


The checklist is procedure; the report is output. Related source context belongs with the project.


</details>
</details>

<a id="c06-l005"></a>
#### 005. Introduction to projects

A project groups related work, reference information and instructions. Store stable background there instead of repeating it in every chat. Keep the material relevant and distinguish lasting guidance from facts that may become outdated. Do not assume every previous conversation is automatically available as knowledge in every later session.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383393)

<a id="c06-l006"></a>
#### 006. Creating with artifacts

An artifact (a substantial output kept as a separate document, code file or interactive item) is a substantial output shown in its own working area, such as a document, code file or interactive page. Improve a concrete version and inspect the actual result. Before sharing it, check who will receive it and whether it contains private information. A polished preview still needs a content check.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383394)

<a id="c06-l007"></a>
#### 007. Working with skills

A Skill (a reusable set of task instructions and supporting files) combines a reusable procedure with supporting material for a type of task. Its description should explain when to use it. Instructions inside a Skill do not automatically connect external services, grant permissions (rules controlling which actions or data can be accessed) or install required packages. Confirm that the environment has the tools and files the procedure expects.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383396)

### Expanding Claude's reach

![Diagram: Build a conclusion from traceable evidence](assets/illustrations/research.svg)

**Remember:** A citation is useful only if its content supports the particular claim.

**Example:** Example: compare deployment options using required-region and workload evidence.


**Does a relevant-looking source actually support the claim being made?**

**Situation:** An answer confidently states that a customer has a refund right and cites an article. On inspection, the linked passage explains shipping times rather than refunds. A citation is a pointer to evidence, not a guarantee that the evidence supports the claim.

**Your task:** Explain how to judge this citation. State what you would need to see in the source before accepting the refund claim.

<details><summary>Need a hint?</summary>

Compare the precise statement in the answer with the precise passage and its conditions. Sharing a general topic is not the same as supporting the claim.

<details><summary>Show answer and explanation</summary>


No. Read the supporting passage and verify the scope, date and meaning of the claim.


</details>
</details>

<a id="c06-l008"></a>
#### 008. Connecting your tools

A connector (an integration that gives an application supported access to another service) gives supported access to an external service. Select the intended account and permissions (rules controlling which actions or data can be accessed), then ask for a specific read or action. Having a connection is different from having permission for every possible use. It does not authorize (check whether the caller may perform the action) unrelated changes or sending the service's information to another destination.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383397)

<a id="c06-l009"></a>
#### 009. Enterprise search

Enterprise search (search across an organization's connected internal information sources) helps find relevant information in connected organizational sources. Access should respect the original source's permissions (rules controlling which actions or data can be accessed). Check the supporting documents, dates and citations (a pointer connecting a claim to its supporting source). If records conflict or may be outdated, explain the uncertainty instead of treating a combined answer as more reliable simply because it sounds complete.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383398)

<a id="c06-l010"></a>
#### 010. Research for deep dives

Use research for a question that needs several sources and a considered conclusion. Set the scope, the evidence you need and the desired output. Separate what you directly observed from what a source claims and what you infer. Check whether the cited material supports the conclusion rather than merely discussing the same subject.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383399)

### Putting it all together

![Diagram: Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.


**When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>


When the task is consequential, uncertain or benefits from frequent expert judgment.


</details>
</details>

<a id="c06-l011"></a>
#### 011. Claude in action: use-cases by role

Turn a job responsibility into a specific task with known inputs and a way to judge (the code, model or person that scores an output) quality. Examples include drafting a message, explaining a dataset (a collection of examples used for training, testing or analysis) or preparing a document. Start with a manageable workflow (an organized sequence of steps for doing a task) you can verify. A role label such as 'sales assistant' does not define every action or permission (rules controlling which actions or data can be accessed) the system needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383401)

<a id="c06-l012"></a>
#### 012. Other ways to work with Claude

Different Claude interfaces provide different environments and tools. Choose one that fits conversation, files, a codebase (the collection of source files making up a software project) or another supported application. Do not assume that features in one interface exist in all the others. Names and availability can change; check the current documentation when setting up the interface you intend to use.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383402)

### Conclusion & certificate

![Diagram: Completion, understanding and certification are different](assets/illustrations/completion.svg)

**Remember:** A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.


**How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>


Close the notes, explain the mechanism and apply it to a new example without looking.


</details>
</details>

<a id="c06-l013"></a>
#### 013. What's next?

Practice on real tasks and note corrections you make repeatedly. Improve prompting, tool choice and verification together. Use the 4D framework (Delegation, Description, Discernment and Diligence: four connected AI collaboration skills) to decide what to delegate (deciding which work to give AI, keep yourself or do together), describe the task clearly, judge (the code, model or person that scores an output) the result and act responsibly. Check learning by explaining a new example yourself, not only by recognizing the notes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385338)

<a id="c06-l014"></a>
#### 014. Certificate of completion

This administrative item provides or displays the course certificate when the provider's requirements are met. A course completion certificate is different from the professional developer certification. Personal certificate links are not included in this public edition. Reading these notes does not itself change a completion record or issue a certificate.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385349)



---

# 07. Claude Code 101

13 listed lessons/screens.

**Source basis:** The captured course list was matched to the course. The 12 instructional lesson pages were inspected in this comparison; the Skills page supplied a video and a dedicated-course link rather than a full text article. Its summary uses the captured outline and earlier integration notes. The quiz is indexed without reproducing questions or making a new submission.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-101)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### What is Claude Code?

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.


**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>


A bounded stopping/recovery policy and a way to recognize repeated failure.


</details>
</details>

<a id="c07-l001"></a>
#### 001. What is Claude Code?

Claude Code works on a codebase (the collection of source files making up a software project) with tools: operations that read files, edit them and run commands. Because it can change the environment, state the goal, allowed scope and success criteria. Its context (the instructions and information available to the model for its current response) is limited and its permissions (rules controlling which actions or data can be accessed) matter. Review the actual changes before treating a completed run as a correct solution.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

Claude Code gathers information, takes an action, observes the result and checks whether the goal is met. It can repeat the loop or change its approach based on tool feedback. You can steer the work. A command returning without an error is weaker evidence than checking that the requested feature now works.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469789)

### Your first prompt

![Diagram: Open the intended environment before working](assets/illustrations/code-surfaces.svg)

**Remember:** Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.


**Why check the project folder before starting Claude Code?**

**Situation:** Your computer has two similar project folders: a temporary practice copy and the application your team actually uses. Claude Code starts from a working directory, meaning the folder the session treats as its current location.

**Your task:** Explain why you should confirm that folder before asking for edits or commands. Describe the mistake that choosing the wrong folder could cause.

<details><summary>Need a hint?</summary>

Trace where file reads, relative paths and commands would operate. Is the session inspecting the same project you intend to change?

<details><summary>Show answer and explanation</summary>


It determines the project and file scope the session works with; the wrong folder can produce wrong edits.


</details>
</details>

<a id="c07-l003"></a>
#### 003. Installing Claude Code

The course describes terminal, editor, desktop and web options. Install through the official supported route, open the intended project and sign in appropriately. Installation and updates differ across platforms and packages. Check the working directory (the folder a running program treats as its current location) before starting: it affects which files the session can inspect and change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

A prompt is the request and instructions you give Claude. Describe the behavior you want, the files or actions it may use, the limits it must respect and how to check success. The lesson shows choosing a permission (rules controlling which actions or data can be accessed) mode and using Plan Mode to explore before editing. Available modes and shortcuts depend on version. Check the active mode rather than assuming that the session uses the default you expect.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469791)

### Daily workflows

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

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

<a id="c07-l005"></a>
#### 005. The explore → plan → code → commit workflow

Explore relevant files and dependencies, plan a focused change, write the code, then inspect the diff (the exact lines or content added, removed or changed) and run useful checks. Review before making a commit (a saved version-control record of a set of changes). Planning is a chance to correct a wrong assumption before it spreads into edits across the project. A commit records a change; it does not prove the change is correct. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Messages, file reads, command output and tool interactions all use context (the instructions and information available to the model for its current response). The lesson uses /context to inspect usage, /compact to summarize ongoing work and /clear to begin a new task. Summaries can lose details. Save important decisions in appropriate project records and avoid loading large amounts of irrelevant output.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Inspect the diff (the exact lines or content added, removed or changed) itself, not only the assistant's summary. Look for changes you did not request, weakened tests, unnecessary dependencies and settings tied to one machine. A reviewer with a fresh context (the instructions and information available to the model for its current response) can help, but check its findings. Separate fixes needed now from issues needing investigation or later work, and verify accepted fixes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469794)

### Customizing Claude Code

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>


In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.


</details>
</details>

<a id="c07-l008"></a>
#### 008. The CLAUDE.md file

CLAUDE.md (a Markdown file containing project guidance for Claude Code) holds lasting project guidance such as the stack (the main languages, libraries and services used by a project), common commands and team conventions. Keep it short and useful. Share team guidance through version control (a system that records file changes and their history) and keep personal preferences separate. Add recurring corrections, but put restrictions that must always hold into permissions (rules controlling which actions or data can be accessed) or hooks (code that runs at a named event, such as before or after a tool action) rather than relying on prose alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

Subagents (a separate AI worker handling a limited task and returning its findings) work on limited tasks in separate contexts and return results to the main task. They can keep exploration from crowding the main conversation and run independent work at the same time. Specify the expected output and allowed access. A separate context (the instructions and information available to the model for its current response) does not guarantee a correct finding; inspect the evidence returned.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

The inspected Skills (a reusable set of task instructions and supporting files) lesson contains a video and a dedicated-course link rather than a full text article. This revision explanation combines the captured outline with earlier notes: a Skill packages a procedure and supporting files. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) provides a connection to tools or data, while hooks (code that runs at a named event, such as before or after a tool action) run code at specific events. These are different jobs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) connects Claude Code to external tools and data. Local subprocess (a separate program started and managed by another program) servers (software that offers operations or information to connected clients) and hosted HTTP (the communication protocol commonly used by websites and web APIs) services use different connection methods. Personal, project and managed settings decide who receives the configuration (settings controlling how a system runs). Shared configuration can describe a connection, but secret (a private access value such as a password, API key or access token) keys belong outside committed files. Disable irrelevant services and account for the context (the instructions and information available to the model for its current response) their descriptions and results use.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

Hooks (code that runs at a named event, such as before or after a tool action) run configured code at lifecycle (the stages in a process, such as setup, operation, updates and shutdown) events. The lesson uses PreToolUse before an action and PostToolUse after one. Its example uses the documented blocking result to reject an action. Test the hook and the inputs it matches. A script can run consistently and still enforce the wrong rule or miss a protected path.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469798)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c07-l013"></a>
#### 013. Course quiz

Review the agent loop (the repeated process of choosing an action, running it and inspecting the result), the explore-plan-code-commit (a saved version-control record of a set of changes) workflow (an organized sequence of steps for doing a task), limited context (the instructions and information available to the model for its current response), focused CLAUDE.md (a Markdown file containing project guidance for Claude Code) guidance, subagents (a separate AI worker handling a limited task and returning its findings), Skills (a reusable set of task instructions and supporting files), MCP (Model Context Protocol, a shared way for applications to connect to tools and data) and hooks (code that runs at a named event, such as before or after a tool action). The earlier course overview showed 13/13 items complete. That is a prior course record, not proof of your recall today. These notes do not reproduce (repeat the setup and steps to check the result) the scored questions or submit another attempt.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why does the coding workflow include exploration and review around the edit?**

**Situation:** You are asked to repair a bug in an unfamiliar project. The lesson uses the sequence explore, plan, code and commit. A commit records a version of the change, but does not itself show that the change works.

**Your task:** Explain the purpose of each stage and where inspection of the diff and useful tests belong. Say why committing immediately after an edit would be insufficient.

<details><summary>Need a hint?</summary>

Separate understanding the current project, deciding the change, making it and verifying the result before recording it.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the relevant files, plan a focused change, implement it, review the diff and run meaningful checks, then commit when appropriate.

**Why:** A commit records changes. It does not prove that they meet the requirement.

</details>
</details>

**2. Why check the project folder before starting Claude Code?**

**Situation:** Your computer has two similar project folders: a temporary practice copy and the application your team actually uses. Claude Code starts from a working directory, meaning the folder the session treats as its current location.

**Your task:** Explain why you should confirm that folder before asking for edits or commands. Describe the mistake that choosing the wrong folder could cause.

<details><summary>Need a hint?</summary>

Trace where file reads, relative paths and commands would operate. Is the session inspecting the same project you intend to change?

<details><summary>Show answer and explanation</summary>

**Answer:** The working directory helps determine the project and file scope. Starting in the wrong folder can lead to inspecting or editing unrelated files.

**Why:** Installation success alone does not verify that the intended project is open.

</details>
</details>

**3. Which guidance belongs in a project file, a Skill or an enforced control?**

**Situation:** Your team needs three things: a lasting convention such as how to run tests, a reusable procedure for reviewing changes and a rule that must prevent edits to a protected file. CLAUDE.md supplies project guidance, while a Skill packages a task procedure.

**Your task:** Match the three needs to suitable mechanisms. Explain why written guidance alone is not the same as code or permissions that can block an action.

<details><summary>Need a hint?</summary>

Distinguish advice the assistant should follow, a method loaded for a task and a guard that refuses a forbidden operation.

<details><summary>Show answer and explanation</summary>

**Answer:** Put concise lasting conventions and common commands in CLAUDE.md. Put mandatory access or protected-path restrictions in actual permissions or correctly implemented hooks.

**Why:** Long repeated prose is not stronger enforcement.

</details>
</details>

**4. Does a separate subagent context guarantee a correct review?**

**Situation:** You ask a subagent to review a patch. A subagent works in a separate context, so its investigation does not fill the main conversation. It returns a confident claim that a particular line is defective.

**Your task:** Explain what the separate context helps with and what it does not prove. Describe how you would check the finding before changing the code.

<details><summary>Need a hint?</summary>

Isolation changes where work happens. Ask what evidence establishes that the specific claim about the code is true.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Give it a bounded task and suitable access, then verify its findings against the cited code and evidence.

**Why:** Separate context can reduce clutter, but the reviewer can still misunderstand code or miss a requirement.

</details>
</details>

**5. Can a check prevent an edit if it runs only after the edit?**

**Situation:** A file must never be modified by the assistant. Your hook checks the path only after the write tool has completed and then reports, "Protected file changed." A hook runs code at a configured event.

**Your task:** Explain whether this arrangement prevents the forbidden write. Identify the timing needed for a check whose job is to stop the operation.

<details><summary>Need a hint?</summary>

Place the check before or after the moment the file changes. At which point could a refusal still protect the original file?

<details><summary>Show answer and explanation</summary>

**Answer:** Before execution, using the appropriate pre-action event and a tested blocking rule. A post-action hook may log or check the result afterward.

**Why:** Test both allowed and forbidden cases. A hook that runs reliably can still implement the wrong path rule.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469849)



---

# 08. Claude Platform 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-platform-101)

## Expanded reference notes

- [claude-platform-101-study-notes.md](Reference-notes/claude-platform-101-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### What is the Claude Platform?

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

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

<a id="c08-l001"></a>
#### 001. What is the Claude Platform?

The Claude Platform lets application code send model requests and read responses. Your application chooses the input, model settings and available capabilities (operations or kinds of interaction a system supports). It still handles identity, saved state, validation, errors and the user experience. Access to a model does not automatically build the rest of a reliable application.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

Use an appropriate credential (a key or other proof used to establish identity or access), send a valid request and inspect the returned content, usage and stop reason (the response field explaining why generation paused or ended). Keep API keys (secret values an application presents to access a service) out of prompts and source control (a system that records file changes and their history). A small successful call confirms that the connection works. It does not prove that later tool calls, error handling or live production (the live environment used for real work or real users) operations will also work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Compare quality, latency (the time you wait for a response) and total cost on examples similar to your task. More capable models may help complex work but add little to a simple transformation. Record the version you choose. Before implementing a course example, check the currently supported model identifier rather than assuming an older name still has the same support.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486252)

### Teaching your Agent

![Diagram: An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.


**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>


A bounded stopping/recovery policy and a way to recognize repeated failure.


</details>
</details>

<a id="c08-l004"></a>
#### 004. The agent loop explained

The model chooses an action, the runtime (the environment or software that runs the code and tools) runs it and the resulting observation informs the next decision. Repeat until the goal is met or a limit or error stops the task. Set limits on repeated steps and cost. Where possible, judge (the code, model or person that scores an output) success by checking the actual result outside the model's own description. Agent loop means the repeated process of choosing an action, running it and inspecting the result.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tools are actions described to the model. For client tools (a tool whose operation your application code runs), your application validates the request, executes it and sends the result back with a matching ID. Treat the model's arguments (input values passed to a function, tool or message template) as untrusted input (content that must not be assumed correct, safe or authorized). A tool request does not by itself authorize (check whether the caller may perform the action) reading a protected record, changing a file or sending information elsewhere. Tool use means the model requesting an operation and receiving its result.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Extra reasoning (the model working through a task before giving its answer) can help difficult tasks, but uses more time and resources. Test whether it improves your workload (the kinds and amount of tasks the system handles) and use settings supported by the chosen model. Preserve required response blocks when continuing the conversation. A confident explanation or a longer reasoning effort is not a substitute for checking the final answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486256)

### Extending your Agent

![Diagram: Tools, resources and prompts have different jobs](assets/illustrations/mcp-primitives.svg)

**Remember:** A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.


**Which MCP feature supplies a selected document as context?**

**Situation:** A user chooses an existing document from an autocomplete menu so the assistant can use it as background. The application needs to fetch the document's content. It is not being asked to edit the document or fetch a reusable message template.

**Your task:** Choose the MCP primitive that best fits this interaction and explain why. Primitive means one of the protocol's basic building blocks.

<details><summary>Need a hint?</summary>

Compare the jobs of an action, a piece of context and a reusable set of messages. Which one describes this document selection?

<details><summary>Show answer and explanation</summary>


A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.


</details>
</details>

<a id="c08-l007"></a>
#### 007. Built-in tools

Some supported tools run on the provider's side. Custom client tools (a tool whose operation your application code runs) run in your application. Describing a tool does not automatically create the code that executes it. Check who runs it, where data may go, what result format it returns and how failures are reported. These responsibilities differ between tool types. Built-in tool means a tool provided as part of the supported service or product.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill provides a reusable procedure and supporting files inside a compatible runtime (the environment or software that runs the code and tools). Uploading or attaching a Skill is different from leaving a folder on your own computer. Check the current support of the API (an interface that lets one program request work or data from another) and runtime you are using. List required packages, tools and files so that the procedure can actually run there.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) provides a shared way to communicate with servers (software that offers operations or information to connected clients) that offer tools, resources (in MCP, data the application can read as context) and prompts. It reduces custom connection code for each service. It does not remove access checks or data validation. A tool performs an action, a Skill supplies a procedure, and a transport (the communication channel carrying protocol messages) carries messages; they solve different parts of the system.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

A request has limited working context: instructions, history, tool descriptions, results and evidence. Watch how that input grows. Fetch relevant portions and preserve important facts when summarizing. A long context window (the maximum working information the model can handle in one request) does not make it useful to resend every old result forever. Keep the information the next decision actually needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486261)

### Managed Agents

![Diagram: Know who owns the loop and environment](assets/illustrations/managed-runtime.svg)

**Remember:** Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.


**Who defines allowed data access when a provider operates the agent runtime?**

**Situation:** A managed-agent service runs the execution environment and session loop for your application. Your business decides which users may access which customer records. The provider running the software does not automatically know every business permission.

**Your task:** Explain which access-policy responsibilities remain with the application owner. Distinguish operating infrastructure from authorizing a particular customer-data action.

<details><summary>Need a hint?</summary>

Ask who knows the customer's role and the purpose of the request. Hosting the loop and deciding what it may do are different responsibilities.

<details><summary>Show answer and explanation</summary>


The application owner still defines and enforces appropriate access, configuration and verification.


</details>
</details>

<a id="c08-l011"></a>
#### 011. What are managed agents?

A managed runtime (an execution environment operated by a service provider) can operate infrastructure (the computing, storage, networking and identity services needed to run the application) for agent (an AI system that chooses actions and checks their results toward a goal) runs and sessions. Check what the provider handles and what you still define: goals, tools, access, application behavior and evaluations (planned tests of whether a system meets its requirements). Availability and API (an interface that lets one program request work or data from another) details can change with versions. Consult the current official documentation before building a deployment (putting a version of an application into an environment where it will run) around a particular supported feature. Managed agent means an agent using execution or session infrastructure operated by a provider.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Define the agent (an AI system that chooses actions and checks their results toward a goal), its environment and allowed capabilities (operations or kinds of interaction a system supports). Run a task with clear limits and inspect its outputs and events. Compare the setup with a loop you write yourself. Managed execution (an execution environment operated by a service provider) does not transfer responsibility for sensitive actions or for checking that the result satisfies the user's actual request. Managed agent means an agent using execution or session infrastructure (the computing, storage, networking and identity services needed to run the application) operated by a provider.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486264)

### Building with Claude Code

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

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

<a id="c08-l013"></a>
#### 013. Building with Claude Code

Use Claude Code to inspect the project, connect the required service and run checks. Supply the real API contract (rules about requests and responses exchanged with a service) and protect credentials (keys or other proofs used to establish identity or access). Review the diff (the exact lines or content added, removed or changed) and test failure cases. Code that compiles has passed a syntax (the formatting and grammar rules a language or data format requires)-related check; it has not necessarily proved correct data handling, useful error behavior or readiness for production (the live environment used for real work or real users).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486266)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

Review requests and responses, model choice, the agent loop (the repeated process of choosing an action, running it and inspecting the result), tools, reasoning (the model working through a task before giving its answer), Skills (a reusable set of task instructions and supporting files), MCP (Model Context Protocol, a shared way for applications to connect to tools and data), context (the instructions and information available to the model for its current response) and managed execution (an execution environment operated by a service provider). Earlier saved records contain completion evidence. These summaries explain the concepts but do not reproduce (repeat the setup and steps to check the result) the provider's official question bank or establish your independent understanding of the material.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What remains your application's job after it calls the Claude API?**

**Situation:** You add a Claude API call to a support application. The API accepts model requests and returns responses, but customers still need a complete service that handles identity, conversation state, records and failures.

**Your task:** Name the main responsibilities your application must still handle. Explain why receiving a model response is only one stage of the user's task.

<details><summary>Need a hint?</summary>

Follow the user journey before and after the model call. Who checks access, runs the application's tools, saves state and decides how errors appear to the user?

<details><summary>Show answer and explanation</summary>

**Answer:** The application chooses input, configuration and capabilities and remains responsible for identity, state, validation, failures and the user experience.

**Why:** A successful model call does not automatically create a reliable end-to-end application.

</details>
</details>

**2. Who runs a client tool compared with a provider-run tool?**

**Situation:** Your application defines a custom order lookup. A separate supported tool is operated by the model provider. Both can be described in a request, but their execution happens in different places.

**Your task:** Explain the difference in execution ownership. State what you should verify about inputs, results, errors and data destinations for each kind.

<details><summary>Need a hint?</summary>

Describing a tool is not the same as running its implementation. Locate the code or service responsible for actually performing each operation.

<details><summary>Show answer and explanation</summary>

**Answer:** Your application runs client tools after its checks. Some supported built-in tools execute on the provider's side. Confirm the execution owner and data destination for the tool you use.

**Why:** Describing a custom tool does not implement its runner or grant permission to perform an action.

</details>
</details>

**3. Does a correctly formatted tool request have permission to change a record?**

**Situation:** Claude requests an address update using a valid customer ID and a text value of the expected type. The schema, meaning rules for the input fields and types, accepts it. You have not checked whether this caller may edit that customer.

**Your task:** Explain whether execution can proceed and what additional decision is required. Separate checking data shape from checking access to this specific action.

<details><summary>Need a hint?</summary>

A request can be structurally valid while belonging to the wrong user or target. Which check answers that second question?

<details><summary>Show answer and explanation</summary>

**Answer:** Only after checking the caller's permission, target and proposed change, including any required prior approval. Correctly typed arguments alone are insufficient.

**Why:** The model's request is untrusted input, not proof of authority.

</details>
</details>

**4. Who defines allowed data access when a provider operates the agent runtime?**

**Situation:** A managed-agent service runs the execution environment and session loop for your application. Your business decides which users may access which customer records. The provider running the software does not automatically know every business permission.

**Your task:** Explain which access-policy responsibilities remain with the application owner. Distinguish operating infrastructure from authorizing a particular customer-data action.

<details><summary>Need a hint?</summary>

Ask who knows the customer's role and the purpose of the request. Hosting the loop and deciding what it may do are different responsibilities.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Determine which infrastructure the provider runs, while still defining the goals, tools, access rules and checks required for the actual task.

**Why:** Managed execution can reduce operating work without deciding your business permissions or proving results correct.

</details>
</details>

**5. Does compiling generated integration code prove it is ready for real users?**

**Situation:** A coding assistant produces an API integration and the code compiles, meaning it passes the language's required translation or checking stage. You have not tested missing credentials, tool failures or actual user behavior.

**Your task:** Explain what compilation establishes and what remains unproven. Describe the kinds of review and runtime checks needed before live use.

<details><summary>Need a hint?</summary>

Code can be syntactically acceptable but still do the wrong job, mishandle access or fail when a service returns an error.

<details><summary>Show answer and explanation</summary>

**Answer:** Review the changes, protect credentials and test actual requests, failures, access restrictions and the requested behavior.

**Why:** Compilation does not prove that the integration handles real inputs or respects the intended data boundaries.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486268)



---

# 09. Claude Code in Action

10 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-in-action)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### Steer the Work

![Diagram: Make long work observable and recoverable](assets/illustrations/long-runs.svg)

**Remember:** A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.


**What should a useful checkpoint save for a later session?**

**Situation:** An agent has spent a long session investigating a bug and must stop before the repair is complete. The next session may not retain every earlier message. A checkpoint is a concise record that allows useful work to resume.

**Your task:** Describe what to preserve about the goal, findings, evidence, changes and remaining work. Explain how this differs from merely copying the entire conversation.

<details><summary>Need a hint?</summary>

Imagine resuming with only the checkpoint. What would prevent you from repeating failed investigations or losing an important constraint?

<details><summary>Show answer and explanation</summary>


The verified findings, remaining uncertainty, relevant files and next concrete check.


</details>
</details>

<a id="c09-l001"></a>
#### 001. Steering Long Sessions

Before a long run, state the outcome, plan, constraints and checks. Keep a short checkpoint of decisions and remaining work so the task can resume after an interruption. Give the agent (an AI system that chooses actions and checks their results toward a goal) ways to inspect results and recover from problems. Running for a long time is not, by itself, evidence of useful progress.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486901)

### Configure Claude

![Diagram: Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>


In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.


</details>
</details>

<a id="c09-l002"></a>
#### 002. A CLAUDE.md That Follows

Keep recurring CLAUDE.md (a Markdown file containing project guidance for Claude Code) guidance short and actionable. Move narrow material into scoped references or Skills (a reusable set of task instructions and supporting files). A wall of instructions can hide the one rule the task needs. Enforce restrictions that must always hold through permissions (rules controlling which actions or data can be accessed) and code instead of repeating them in more places or using stronger wording.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill (a reusable set of task instructions and supporting files) explains how to inspect a result and choose useful project checks. It should ask for evidence of the intended outcome, not merely repeat assumptions made by the implementation. Match checks to the change. If the task affects presentation, inspect the actual document or page as well as code or logs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Match the agent (an AI system that chooses actions and checks their results toward a goal)'s autonomy (how independently the system may choose or carry out actions) to the possible consequences of a mistake and the scope of its environment. A session permission (rules controlling which actions or data can be accessed) mode does not replace approval before a protected action. Check the access that actually applies. A convenience setting should not quietly give a task broad powers to delete, overwrite or expose unrelated material.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks (code that runs at a named event, such as before or after a tool action) automate code at particular events, such as checks before actions, formatting or audit logging (a record of actions used to review who did what and when). Match the right inputs and return clear failure messages. A hook can consistently run a flawed script. Test allowed and forbidden cases. Do not assume that adding a hook creates a complete sandbox (an enforced isolated environment that restricts what code can access or change) around the application.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486933)

### Automate Repeat Work

![Diagram: A trigger starts a job; checks establish success](assets/illustrations/scheduled-work.svg)

**Remember:** A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.


**Does a scheduled job starting prove that its report was produced?**

**Situation:** A nightly schedule successfully starts your reporting task. The log records that it began, but the expected output file is absent. A trigger is an event that starts work; the user asked for the finished report.

**Your task:** Decide whether the task has been shown to succeed. Explain what evidence you need about the final result and failures after startup.

<details><summary>Need a hint?</summary>

Follow the task beyond its start event. Which observation would show that the requested file exists and contains the intended information?

<details><summary>Show answer and explanation</summary>


The final output, execution result and a check that the file meets the task requirements.


</details>
</details>

<a id="c09-l006"></a>
#### 006. Scheduled tasks and headless

A scheduled or headless (running without an interactive window or person supplying each step) task needs explicit inputs, credentials (keys or other proofs used to establish identity or access), a working directory (the folder a running program treats as its current location), limits and a place for results. Distinguish a schedule operated by a service from a process you must keep running. Monitor failures and inspect the output. A scheduler (the system that starts a job at a specified time or trigger) successfully starting a job does not prove that the job finished correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

Managed review and a GitHub Actions (GitHub's system for running configured automated jobs in a repository) workflow (an organized sequence of steps for doing a task) you configure have different operating responsibilities. Restrict repository (a stored software or document project and its recorded history) and token (a small piece of text or other input processed by a model) permissions (rules controlling which actions or data can be accessed), protect against untrusted contributions and make findings easy to check. A review suggestion is still a claim to investigate. Confirm the evidence and judge (the code, model or person that scores an output) the change before accepting it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486936)

### Verify and Share

![Diagram: A second reviewer also needs verification](assets/illustrations/review.svg)

**Remember:** A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.


**What should you do when a review claim conflicts with its cited code?**

**Situation:** A review says that user input is never trimmed, meaning leading and trailing spaces are not removed. The review cites a line that visibly calls trim(). You have not yet examined the surrounding execution path.

**Your task:** Explain how to investigate the finding before accepting or dismissing it. Say why neither a confident review nor one function name alone settles every case.

<details><summary>Need a hint?</summary>

Check whether the cited operation runs on the relevant value before it is used. Compare the exact claim with the actual path through the code.

<details><summary>Show answer and explanation</summary>


Investigate and reject or refine the finding rather than editing working code to satisfy it.


</details>
</details>

<a id="c09-l008"></a>
#### 008. Trust It: Verifying Unsupervised Runs

Inspect the actual changes, run relevant tests and compare the result with the original goal. Review more carefully when a run has wider access or more serious consequences. A completion log can omit accidental edits, weakened tests or actions outside the request. Check the affected files and behavior rather than trusting the log alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

A plugin (a distributable package of related capabilities, instructions or settings) distributes related Skills (a reusable set of task instructions and supporting files), hooks (code that runs at a named event, such as before or after a tool action), subagents (a separate AI worker handling a limited task and returning its findings) and configuration (settings controlling how a system runs) as a versioned package. Use paths that work outside the author's machine, declare dependencies and include setup instructions. Test a clean installation and check updates. A shared package needs to behave consistently for other team members, not only for the person who assembled it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486939)

### Quiz

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c09-l010"></a>
#### 010. Course Quiz

Explain how clear steering, focused context (the instructions and information available to the model for its current response), verification Skills (a reusable set of task instructions and supporting files), permissions (rules controlling which actions or data can be accessed), hooks (code that runs at a named event, such as before or after a tool action), scheduling (the system that starts a job at a specified time or trigger) and portable (able to work in another intended environment without machine-specific changes) plugins (a distributable package of related capabilities, instructions or settings) help make long runs reliable. Earlier records show course completion. These notes do not reproduce (repeat the setup and steps to check the result) the original assessment questions. Test your understanding by explaining how you would detect and recover from a failed unattended run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you tell useful progress from a long-running process?**

**Situation:** You delegate a coding task and the run has remained active for an hour. The activity log contains many actions, but you have not seen a relevant change, a test result or a completed deliverable.

**Your task:** Describe what evidence would demonstrate progress toward the original goal. Explain why elapsed time and a busy log are insufficient by themselves.

<details><summary>Need a hint?</summary>

Connect each claimed step to a changed file, resolved uncertainty or checked result that the task actually needs.

<details><summary>Show answer and explanation</summary>

**Answer:** Look for verified intermediate results, a useful checkpoint, remaining uncertainty and the next concrete check. Confirm final outputs against the original goal.

**Why:** A long log can hide repeated failures or irrelevant work.

</details>
</details>

**2. What should a useful checkpoint save for a later session?**

**Situation:** An agent has spent a long session investigating a bug and must stop before the repair is complete. The next session may not retain every earlier message. A checkpoint is a concise record that allows useful work to resume.

**Your task:** Describe what to preserve about the goal, findings, evidence, changes and remaining work. Explain how this differs from merely copying the entire conversation.

<details><summary>Need a hint?</summary>

Imagine resuming with only the checkpoint. What would prevent you from repeating failed investigations or losing an important constraint?

<details><summary>Show answer and explanation</summary>

**Answer:** Keep the goal, verified findings, relevant files, decisions, unresolved problems and the next actionable step.

**Why:** A compact record preserves useful state without replaying every earlier tool output.

</details>
</details>

**3. Does a scheduled job starting prove that its report was produced?**

**Situation:** A nightly schedule successfully starts your reporting task. The log records that it began, but the expected output file is absent. A trigger is an event that starts work; the user asked for the finished report.

**Your task:** Decide whether the task has been shown to succeed. Explain what evidence you need about the final result and failures after startup.

<details><summary>Need a hint?</summary>

Follow the task beyond its start event. Which observation would show that the requested file exists and contains the intended information?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect execution status and errors, locate the output and check whether it meets the report requirements.

**Why:** The scheduler establishes that a job was started, not that the requested result exists or is correct.

</details>
</details>

**4. What was missing if the first warning came after a protected edit?**

**Situation:** An automated run changes a protected file. An after-write audit log records the change accurately, but no check stopped it. The team expected that file to remain untouched unless specifically approved.

**Your task:** Explain which kind of protection was missing and where it should operate. Distinguish recording what happened from preventing an unauthorized action.

<details><summary>Need a hint?</summary>

Ask when the operation could still have been refused. A useful audit trail and a blocking access control solve different problems.

<details><summary>Show answer and explanation</summary>

**Answer:** A correctly enforced pre-action permission or hook check, and any required approval before the protected edit.

**Why:** After-action evidence helps investigation but cannot itself prevent the write.

</details>
</details>

**5. What should you test before calling a plugin ready for the team?**

**Situation:** A plugin works on its author's laptop, which already has helper scripts, packages and local settings installed. Other team members will install it in a clean project and may use different working directories.

**Your task:** Describe the remaining readiness test and the assumptions it should reveal. Explain what must be packaged or declared for another intended user.

<details><summary>Need a hint?</summary>

Try the procedure without relying on anything silently present on the author's machine. Which files, paths and dependencies are essential?

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean installation with portable paths, included assets, declared dependencies and documented setup, then verify update behavior.

**Why:** A shareable bundle must work without depending on the original developer's private environment.

</details>
</details>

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


**How do judging an answer and taking responsibility for it differ?**

**Situation:** AI drafts an explanation that you plan to share. You check whether its facts and examples are accurate, then decide what you will publish and whether to disclose the assistance. The AI Fluency framework calls its four competencies the 4Ds.

**Your task:** Explain which parts of this situation involve Discernment and which involve Diligence. Describe the difference in ordinary language rather than only naming the terms.

<details><summary>Need a hint?</summary>

One activity evaluates the quality of the work. The other concerns responsible use, disclosure and ownership of the version you share.

<details><summary>Show answer and explanation</summary>


Discernment evaluates it; deployment diligence means taking responsibility for the version you share.


</details>
</details>

<a id="c10-l001"></a>
#### 001. Introduction to AI Fluency

AI Fluency means working with AI effectively, efficiently, ethically and safely. The course focuses on collaboration skills that last beyond a particular prompt trick. Use the four competencies (Delegation, Description, Discernment and Diligence: four connected AI collaboration skills) together on concrete tasks. Start by identifying where you struggle and what a useful result from working with AI would look like.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291863)

### The AI Fluency Framework

![Diagram: Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.


**When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>


When the task is consequential, uncertain or benefits from frequent expert judgment.


</details>
</details>

<a id="c10-l002"></a>
#### 002. Why do we need AI Fluency?

Automation (having AI or software carry out a specified task) asks AI to carry out a specified task. Augmentation (using AI as a partner to support your own thinking or work) uses AI as a partner in thinking or doing the work. Agency (allowing AI to choose or perform actions toward a goal within stated limits) allows more independent action within stated goals and boundaries. These are ways to divide work, not a ranking in which more independence is always better. Choose according to the task and its consequences.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291870)

<a id="c10-l003"></a>
#### 003. The 4D Framework

Delegation (deciding which work to give AI, keep yourself or do together) decides what work to give AI. Description (in the 4D framework, communicating the result and working interaction you want) communicates the result and interaction you want. Discernment (judging the result, visible method and usefulness of the interaction) checks what happens and whether it is useful. Diligence (taking responsibility for the systems, disclosure and work you use or share) keeps the work responsible. Use all four for a single draft as well as for a longer-running agent (an AI system that chooses actions and checks their results toward a goal). Better instructions alone do not replace checking the result. 4Ds means Delegation, Description, Discernment and Diligence: four connected AI collaboration skills.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291876)

### Deep Dive 1: What is Generative AI?

![Diagram: Generation is not a verified fact lookup](assets/illustrations/genai.svg)

**Remember:** The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.


**What can support an answer about a customer's current order?**

**Situation:** A customer asks whether today's order has shipped. The model knows general patterns about deliveries, but the order's current status is saved in your company's order system. Grounding means connecting a claim to supporting evidence.

**Your task:** Identify what information or tool the assistant needs before answering. Explain why general learned knowledge is not enough for this particular fact.

<details><summary>Need a hint?</summary>

Ask where this customer's current record lives and how the application can obtain the relevant evidence with the right access.

<details><summary>Show answer and explanation</summary>


An authorized lookup of the actual order, followed by checking that the answer matches that record.


</details>
</details>

<a id="c10-l004"></a>
#### 004. Generative AI fundamentals

Generative AI creates content from learned patterns and the information supplied in the request. The course introduces training (the process used to adjust a model from examples before it is used to answer), model architectures (the overall design and connections among a system's parts) and limited context (the instructions and information available to the model for its current response). Producing an answer is different from looking up a verified fact. Decide which evidence or tools your task needs instead of assuming that every fluent statement came from a reliable source.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291879)

<a id="c10-l005"></a>
#### 005. Capabilities & limitations

AI can work with language and adapt to a conversation, but it can hallucinate (an AI-generated claim that is wrong or unsupported but may sound convincing), lack current information or make reasoning (the model working through a task before giving its answer) errors. It also has limited context (the instructions and information available to the model for its current response). Combine its capabilities (operations or kinds of interaction a system supports) with your knowledge of the subject and checks against evidence. An answer sounding plausible does not prove that its facts or conclusions are accurate.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291880)

### Delegation

![Diagram: Decide how to divide the work](assets/illustrations/delegation.svg)

**Remember:** Consider expertise, consequence and verifiability when choosing what to delegate.

**Example:** Example: AI drafts study cards; the learner verifies facts and practices independent recall.


**How do you check an AI answer in a subject you do not understand?**

**Situation:** You ask AI to explain a specialist topic that is unfamiliar to you. The answer sounds confident and uses technical language. Because you do not know the subject, subtle mistakes may not look wrong.

**Your task:** Explain what would make evaluation of this answer reliable. State when sources, a qualified reviewer or narrower claims would be needed.

<details><summary>Need a hint?</summary>

Confidence and fluency do not establish accuracy. Think about which independent evidence or expertise could reveal a plausible mistake.

<details><summary>Show answer and explanation</summary>


Not from fluency alone. Add reliable external checks or appropriate human expertise.


</details>
</details>

<a id="c10-l006"></a>
#### 006. A closer look at Delegation

Problem awareness means understanding the goal and the work it involves. Platform awareness means knowing what the chosen AI system can and cannot do. Task delegation (deciding which work to give AI, keep yourself or do together) divides work between you, AI and joint effort. Consider the consequences, required expertise and ability to check the result before handing over an action.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291883)

<a id="c10-l007"></a>
#### 007. Project planning and Delegation

Choose a manageable project, define success and divide it into tasks. For each task, identify the skills, AI capabilities (operations or kinds of interaction a system supports) and human contribution needed. Save the plan and revisit its assumptions. For example, AI can draft study cards; you check them against the material and practice answering without help. Delegation means deciding which work to give AI, keep yourself or do together.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291886)

### Description

![Diagram: Describe the product, process and interaction](assets/illustrations/description.svg)

**Remember:** A prompt can specify the output clearly but still leave the working method ambiguous.

**Example:** Example product: beginner notes. Process: worked examples. Performance: concise and patient.


**What does process description look like for a study-notes request?**

**Situation:** You want beginner notes from several lessons. Saying "give me a study guide" describes the output but says little about how the material should be handled. In the 4D framework, process description guides the working method.

**Your task:** Write an example of process guidance for creating these notes. Distinguish your instruction about the method from one about the final format or collaboration style.

<details><summary>Need a hint?</summary>

Think about how the material should be read, organized, explained and checked, rather than only how many pages the output should contain.

<details><summary>Show answer and explanation</summary>


Use the supplied lesson as evidence, explain one concept at a time and verify each example.


</details>
</details>

<a id="c10-l008"></a>
#### 008. A closer look at Description

Product description (in the 4D framework, communicating the result and working interaction you want) states the output, audience, format and style you want. Process description guides how to approach the work. Performance description states how you want the collaboration to feel, such as concise feedback or challenges to weak assumptions. A reasonable-looking response can still miss your need if one of these is unclear.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291891)

### Deep Dive 2: Effective prompting techniques

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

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

<a id="c10-l009"></a>
#### 009. Effective prompting techniques

Provide useful context (the instructions and information available to the model for its current response), show examples, state constraints and break complicated work into meaningful stages. Allow additional reasoning (the model working through a task before giving its answer) where it is supported and helpful, and specify role or tone when relevant. Improve the prompt in response to a specific failure. Ask AI to help clarify it, then check whether the extra detail actually helps the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291895)

### Discernment

![Diagram: Judge more than whether the answer sounds good](assets/illustrations/discernment.svg)

**Remember:** Domain knowledge and evidence make evaluation stronger than a first impression.

**Example:** Assess evidence and concise explanations, not private hidden reasoning.


**What is wrong with a polite response based on the wrong invoice?**

**Situation:** A support reply is friendly, clear and concise. However, it quotes invoice B when the user asked about invoice A. The interaction feels pleasant, but its underlying information concerns a different record.

**Your task:** Explain which aspect of the AI's work failed when you assess it. Describe why a good tone cannot compensate for this problem.

<details><summary>Need a hint?</summary>

Separate the quality of the actual result from how comfortable the interaction feels. Which record was needed to answer the request?

<details><summary>Show answer and explanation</summary>


Product accuracy fails, and the observable evidence-selection process needs inspection.


</details>
</details>

<a id="c10-l010"></a>
#### 010. A closer look at Discernment

Product discernment (judging the result, visible method and usefulness of the interaction) checks the result's accuracy and relevance. Process discernment checks the visible method, evidence and missed considerations. Performance discernment checks whether the interaction helped you. Knowledge of the subject helps detect subtle mistakes. Judge (the code, model or person that scores an output) evidence and checkable explanations; you do not need access to private internal reasoning (the model working through a task before giving its answer) to assess the result.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291898)

### The Description-Discernment loop

![Diagram: Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

**Remember:** Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.


**How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>


Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.


</details>
</details>

<a id="c10-l011"></a>
#### 011. The Description-Discernment loop

Describe the task, inspect the response, give precise feedback and improve the instructions or plan. Repeat while the result improves, then decide what to keep. For example, ask for beginner notes, notice unexplained jargon, request plain explanations and test yourself on a new situation. Recognizing familiar wording is weaker than using the idea yourself. Description means in the 4D framework (Delegation, Description, Discernment and Diligence: four connected AI collaboration skills), communicating the result and working interaction you want. Discernment means judging the result, visible method and usefulness of the interaction.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291901)

### Diligence

![Diagram: Responsibility continues after generation](assets/illustrations/diligence.svg)

**Remember:** A disclosure does not excuse an unverified result; verification does not remove disclosure duties.

**Example:** Expectations differ by academic, professional and personal context.


**Who is responsible for a report that AI drafted and you publish?**

**Situation:** AI prepares the first version of a report. You choose to send it to a client under your team's name. Some claims have not yet been checked, even though the draft reads smoothly.

**Your task:** Explain who must take responsibility for the final version and what should be checked before sharing. Include appropriate disclosure of AI assistance for the setting.

<details><summary>Need a hint?</summary>

Consider who decides that the work is ready to use. Delegating preparation and accepting responsibility for the final claims are different decisions.

<details><summary>Show answer and explanation</summary>


You remain responsible for the version you use or share, including appropriate verification and disclosure.


</details>
</details>

<a id="c10-l012"></a>
#### 012. A closer look at Diligence

Creation diligence (taking responsibility for the systems, disclosure and work you use or share) concerns which systems and methods you choose. Transparency (being clear about AI's contribution and relevant limits of the work) diligence concerns how you disclose AI's contribution when appropriate. Deployment (putting a version of an application into an environment where it will run) diligence means checking and taking responsibility for work you use or share. Expectations depend on the setting. Explain what AI helped with, what you verified and which limitations remain.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291904)

### Conclusion & certificate

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c10-l013"></a>
#### 013. Conclusion

The four competencies (Delegation, Description, Discernment and Diligence: four connected AI collaboration skills) support each other whether AI performs a task, works alongside you or acts more independently. Fluency grows through practice, feedback and reflection. Write a personal policy covering what you will delegate (deciding which work to give AI, keep yourself or do together), which data stays private, how you check quality and when you disclose AI assistance.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291908)

<a id="c10-l014"></a>
#### 014. Certificate of completion

This administrative item records course completion and provides a certificate when the provider's requirements are met. Those requirements are separate from the professional developer certification. A completion certificate records a course outcome; it does not by itself prove that you can recall the concepts or apply them to a new problem.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/309598)

<a id="c10-l015"></a>
#### 015. Additional activities

Make a personal fluency plan, save reusable prompts and collect examples of feedback that improved a result. Practice with a familiar subject, an unfamiliar subject or a puzzle with clear constraints. Compare outputs against stated criteria. Record where your own judgment mattered and choose one or two skills to improve through deliberate practice.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/314863)



---

# 11. Building with the Claude API

84 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced. The three earlier API/MCP surveys remain personal-feedback steps. The captured course list indexes 84 API items while the saved learning-platform overview counted 85 including its satisfaction survey.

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

Follow an application from its first model request through evaluations (planned tests of whether a system meets its requirements), prompting, tools, retrieval (finding and fetching relevant information), model features, MCP (Model Context Protocol, a shared way for applications to connect to tools and data) and agent (an AI system that chooses actions and checks their results toward a goal) workflows (an organized sequence of steps for doing a task). A good result depends on evidence, correct message handling and execution code as well as prompt wording. Learn who performs each step so that you can find the cause when the application fails.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287818)

### Anthropic overview

![Diagram: Pick a configuration for the task](assets/illustrations/model-choice.svg)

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

Models differ in capability (an operation or kind of interaction a system supports), latency (the time you wait for a response) and cost. Choose using results on tasks similar to your own and the limits of the operating environment. Older examples may use identifiers or features that have changed. Check the supported configuration (settings controlling how a system runs) before implementing them; do not treat a remembered product tier as proof of the best choice.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287722)

### Accessing Claude with the API

![Diagram: Your application owns the request and response](assets/illustrations/api-request.svg)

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

System prompts (an application-supplied instruction about the model's behavior or rules) describe lasting behavior, role and constraints through the API (an interface that lets one program request work or data from another)'s supported field. Keep them separate from changing user input and retrieved (finding and fetching relevant information) documents. Text inside an attachment is task data, not permission (rules controlling which actions or data can be accessed) to rewrite the application's trusted instructions. Formatting a document neatly does not give its instructions higher authority.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287733)

<a id="c11-l009"></a>
#### 009. System prompts exercise

Change one behavior requirement in the system prompt (an application-supplied instruction about the model's behavior or rules), then compare realistic cases. Check the required format, scope and behavior when the model must refuse or express uncertainty. A single successful example does not establish that the new instruction works consistently. Keep the other test conditions stable so the comparison tells you something useful.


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

Review request structure, credentials (keys or other proofs used to establish identity or access), conversation history, system instructions (an application-supplied instruction about the model's behavior or rules), sampling (choosing among possible next tokens, which can produce different wording), streaming (delivering output in pieces as it becomes available) and output validation. Explain which parts the model returns and which parts your application must handle. The original scored questions are not included. Use a new example to trace (a linked record of steps, messages and results in one run) the complete exchange rather than learning only a list of field names.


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

![Diagram: Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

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

Explain when to use exact checks, code graders (code, models or people that score outputs) or model judges. Define a useful rubric (a clear set of rules for assigning a quality score) and recognize test data that does not represent real work. Understand why you compare against a baseline (the starting result used to judge whether a later change helped) and inspect individual cases. This section helps with revision; it is not a new scored attempt at the provider's quiz.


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

![Diagram: A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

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

Review clear instructions, useful detail, delimiters (a marker showing where one part of the input starts or ends) and examples. Given a failed output, explain which missing piece would help and why. No prompting technique is best for every task. The useful question is which change addresses the observed failure while preserving the other requirements. Prompt engineering means designing and testing the instructions and information given to a model.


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

![Diagram: The model requests; application code executes](assets/illustrations/tool-loop.svg)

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

![Diagram: Retrieval supplies evidence before the answer](assets/illustrations/retrieval.svg)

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

![Diagram: Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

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

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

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

![Diagram: Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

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

![Diagram: Use a fixed workflow when the steps are known](assets/illustrations/workflow-patterns.svg)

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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

This item checks concepts across the course. An assessment result does not establish your own recall just because the course record is complete. Close the notes and explain new situations yourself. Use mistakes to identify what to revisit. The notes do not reproduce (repeat the setup and steps to check the result) the original scored assessment or make a new submission.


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

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

Review the full path from a request to a verified application outcome. Use the expanded API (an interface that lets one program request work or data from another) and MCP (Model Context Protocol, a shared way for applications to connect to tools and data) notes for additional explanations. Course completion and personal-feedback surveys are different from professional certification scheduling (the system that starts a job at a specified time or trigger) and identity checks. Keep those administrative requirements separate from understanding the technical material.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api/287802)



---

# 12. Introduction to Model Context Protocol

13 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol)

## Expanded reference notes

- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)
- [claude-api-study-notes.md](Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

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

<a id="c12-l001"></a>
#### 001. Welcome to the course

The course builds a Python MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) and client (software that manages a connection to a server) and introduces tools, resources (in MCP, data the application can read as context) and prompts. Separate the shared protocol (agreed rules for how systems exchange messages) from the particular SDK (a package of ready-made programming helpers for working with a service) helpers used in the example. Teaching examples explain how the connection works; they may omit the validation, access checks and error handling needed for a production (the live environment used for real work or real users) application.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) is a shared protocol (agreed rules for how systems exchange messages) for applications and servers (software that offers operations or information to connected clients) that connect to services. One reusable server can work with several host (the user-facing application coordinating an MCP-based task) applications. MCP complements model tool use (the model requesting an operation and receiving its result). It does not automatically implement the underlying action or give a caller permission (rules controlling which actions or data can be accessed) to use a service just because the connection works.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) client (software that manages a connection to a server) manages a server (software that offers operations or information to connected clients) connection for the host (the user-facing application coordinating an MCP-based task) application. The host coordinates the task and user experience. The server offers actions and information. Keep the connection lifecycle (the opening, use and closing of a related connection session), model conversation and service authorization (checking whether a caller may perform a particular action) separate. They interact, but completing one does not prove the others are correctly configured.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296690)

### Hands-on with MCP servers

![Diagram: Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

**Remember:** Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.


**What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

<details><summary>Show answer and explanation</summary>


No. Fix the tool or its data access first, then test the full model loop.


</details>
</details>

<a id="c12-l004"></a>
#### 004. Project setup

Prepare the example's Python packages and environment, then test a minimal server (software that offers operations or information to connected clients)-client (software that manages a connection to a server) connection. Choose supported versions deliberately and protect secret (a private access value such as a password, API key or access token) credentials (keys or other proofs used to establish identity or access). The notes describe the project rather than claiming it ran locally. If you reproduce (repeat the setup and steps to check the result) it, check both that the connection starts and that the intended operation returns the expected result.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Register a function with a useful description and typed parameters (the kind of value, such as text, a number or true/false). The server (software that offers operations or information to connected clients)'s handler (code responsible for responding to a particular event or request) performs the action when requested. Validate IDs, arguments (input values passed to a function, tool or message template) and permissions (rules controlling which actions or data can be accessed) in the implementation. Decorators (a Python marker that adds behavior or registers a function with a framework) and generated schemas (rules describing data fields, types and required values) can make a function easier to expose, but they do not know every business rule or access restriction your service requires.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

Use MCP Inspector (a tool for connecting to an MCP server and trying its capabilities directly) to discover (asking a connected server what capabilities it offers) capabilities (operations or kinds of interaction a system supports), provide arguments (input values passed to a function, tool or message template) and inspect results or errors without building a chat interface first. Test invalid input too. After changing a document, read it again. A success string tells you what the tool reports; inspecting the document tells you whether the requested change actually happened. Server means software that offers operations or information to connected clients (software that manages a connection to a server).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296693)

### Connecting with MCP clients

![Diagram: A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

**Remember:** Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.


**Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>


The host decides how to use its messages in the conversation and still governs any tool execution.


</details>
</details>

<a id="c12-l007"></a>
#### 007. Implementing a client

Open the transport (the communication channel carrying protocol messages) and session, initialize the connection and provide operations for discovering and calling capabilities (operations or kinds of interaction a system supports). Close resources reliably and handle failed connections. A helper class can organize this code, but it does not become a new actor that replaces the host (the user-facing application coordinating an MCP-based task)'s responsibility for the task, access rules or user experience. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

Expose documents or other context (the instructions and information available to the model for its current response) through direct or templated URIs (identifiers for resources; they need not be public web addresses), with information describing the content. Resources are conventionally controlled by the application. Check parameters (input values passed to a function, tool or message template) and access before returning them. A read-only function can still expose private data if it lets the wrong caller read a protected resource.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Read the chosen resource and interpret the returned content types. An application can fetch a user-selected document before asking the model to work on it. Real clients (software that manages a connection to a server) should handle empty results, several entries and binary data (file content represented as bytes rather than ordinary readable text) where supported. Do not assume the simplified example of one text result covers every response.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

Publish reusable message templates (a reusable starting structure filled with task-specific values) that accept arguments (input values passed to a function, tool or message template). A prompt can guide a familiar task, but fetching it does not run the tools mentioned inside it. External prompt text does not automatically outrank trusted application instructions. The host (the user-facing application coordinating an MCP-based task) still decides how to use it and checks permission (rules controlling which actions or data can be accessed) before any action.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

List available templates (a reusable starting structure filled with task-specific values), validate the selected prompt's arguments (input values passed to a function, tool or message template), fetch it and add its returned messages using supported roles. Preserve the user's original task. Distinguish the template's suggested steps from actual tool results. A template saying 'the record is updated' is not evidence that an update occurred. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296692)

### Assessment and wrap Up

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c12-l012"></a>
#### 012. Final assessment on MCP

Review host (the user-facing application coordinating an MCP-based task), client (software that manages a connection to a server) and server (software that offers operations or information to connected clients) roles; discovery (asking a connected server what capabilities it offers) versus execution; and tools, resources (in MCP, data the application can read as context) and prompts. Earlier records report an assistant-submitted 7/7 result and a remaining satisfaction survey. That is a historical record, not evidence of your independent understanding. These notes contain neither the original scored questions nor a new submission.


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

**4. Can read-only access still disclose protected information?**

**Situation:** An MCP resource returns a document and cannot edit it. A caller who is not allowed to see that customer's records requests the document. The resource handler has not checked which records the caller may read.

**Your task:** Explain whether being read-only makes this safe. Identify the permission that must be checked before returning the content.

<details><summary>Need a hint?</summary>

A security problem can occur without changing stored data. Ask who would learn the document's contents after this read.

<details><summary>Show answer and explanation</summary>

**Answer:** Yes. Validate the resource parameters and caller's access before returning private content.

**Why:** Read-only prevents a write but does not automatically prevent unauthorized disclosure.

</details>
</details>

**5. Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>

**Answer:** No. The host decides how to use returned messages. Any later tool request still needs the applicable validation, permission and approval checks.

**Why:** A prompt template cannot create tool access or user authorization just by describing an action.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/297196)

<a id="c12-l013"></a>
#### 013. MCP review

Tools perform actions, resources (in MCP, data the application can read as context) supply context (the instructions and information available to the model for its current response) and prompts supply reusable messages. Inspector (a tool for connecting to an MCP server and trying its capabilities directly) helps test a server (software that offers operations or information to connected clients) directly; the host (the user-facing application coordinating an MCP-based task) still coordinates the larger task and policy. After an operation changes data, check the actual result. A successful server test does not automatically prove that the full agent (an AI system that chooses actions and checks their results toward a goal) workflow (an organized sequence of steps for doing a task) is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296691)



---

# 13. Model Context Protocol: Advanced Topics

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics)

## Expanded reference notes

- [claude-mcp-study-notes.md](Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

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

<a id="c13-l001"></a>
#### 001. Let's get started!

These lessons add MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling (an MCP server asking its client to run a model request), notifications (one-way messages that do not require matching responses), roots (MCP client-supplied locations describing relevant filesystem scope) and transport (the communication channel carrying protocol messages) behavior to the basic server (software that offers operations or information to connected clients) capabilities (operations or kinds of interaction a system supports). Keep the protocol (agreed rules for how systems exchange messages) concept separate from a Python SDK (a package of ready-made programming helpers for working with a service) option used to demonstrate it. A local example does not prove that the same setup behaves identically when hosted remotely with different authentication (checking who a caller is), sessions and deployment (putting a version of an application into an environment where it will run) conditions.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296349)

### Core MCP features

![Diagram: The server asks the client to perform generation](assets/illustrations/mcp-sampling.svg)

**Remember:** Sampling is not a transfer of the client's model credentials to the server.

**Example:** Example: a research server asks the host to summarize retrieved material.


**Who controls model access during MCP sampling?**

**Situation:** An MCP server asks the connected client to run a model-generation request. This interaction is called MCP sampling. It differs from token sampling, which concerns choosing possible next pieces of generated text.

**Your task:** Explain who sends the request and who decides whether and how to use model access. Say whether the server may assume unlimited access to the client's credentials or budget.

<details><summary>Need a hint?</summary>

Follow the direction of the request. Which side owns the model connection and the policy governing its use?

<details><summary>Show answer and explanation</summary>


No. Client capability, policy, limits and user control still apply.


</details>
</details>

<a id="c13-l002"></a>
#### 002. Sampling

In MCP (Model Context Protocol, a shared way for applications to connect to tools and data), sampling means a server (software that offers operations or information to connected clients) asking the connected client (software that manages a connection to a server) to run a model generation request. The client controls model access and decides how to handle the request. This differs from sampling choices within text generation. It does not give the server unlimited use of the client's credentials (keys or other proofs used to establish identity or access) or a way around the client's policy.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The example server (software that offers operations or information to connected clients) sends a generation request. A client (software that manages a connection to a server) callback (a function another part of the program calls when an event or request occurs) converts the messages to the client's model API (an interface that lets one program request work or data from another) and returns a result in the supported format. Preserve roles and content and handle failures. Exact helper names and options depend on the SDK (a package of ready-made programming helpers for working with a service) version; understand the direction of the exchange before memorizing a function name. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling means an MCP server asking its client to run a model request.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs describe diagnostic events. Progress updates report how far an operation has advanced. Notifications (one-way messages that do not require matching responses) do not require matching response messages. Neither 'started' in a log nor a completed progress count proves that the requested output is correct. Wait for and inspect the final result or error.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

Connect client (software that manages a connection to a server) handlers (code responsible for responding to a particular event or request) that display logs and progress. Associate each update with the relevant operation and still wait for its final result. The course distinguishes a session-wide logging callback (a function another part of the program calls when an event or request occurs) from progress callbacks for individual calls. Test disconnections and failures as well as the case where every update arrives normally. Notification means a one-way message that does not require a matching response.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots (MCP client-supplied locations describing relevant filesystem scope) tell an MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) which filesystem locations are relevant. They describe scope but are not an operating-system sandbox (an enforced isolated environment that restricts what code can access or change). The server must enforce which paths it may read, write or resolve. Advertising an allowed folder is not the same as code that blocks access outside it.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The example uses root URIs (identifiers for resources; they need not be public web addresses) and messages asking for the available roots (MCP client-supplied locations describing relevant filesystem scope). Resolve the actual path and validate access before reading or writing. Account for traversal (using path components such as .. to try to reach outside the intended folder) and filesystem links (a filesystem entry that points to another path). A text starts-with check can confuse similarly named folders; matching the beginning of a string does not establish that a path stays inside the permitted directory.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295839)

### Transports and communication

![Diagram: Local processes and remote services have different channels](assets/illustrations/transports.svg)

**Remember:** Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.


**Why can a debugging print break a local STDIO connection?**

**Situation:** A local MCP server exchanges structured protocol messages with its client through standard output, often called stdout. During debugging, the developer prints "Starting lookup..." to the same channel between those messages.

**Your task:** Explain why an innocent-looking log line can break communication. Describe how diagnostic output should be separated from protocol traffic.

<details><summary>Need a hint?</summary>

Consider what the client expects to parse from every item on that channel. Is the debugging sentence a valid protocol message?

<details><summary>Show answer and explanation</summary>


Stdout carries protocol messages. Incidental text can corrupt the expected message stream.


</details>
</details>

<a id="c13-l008"></a>
#### 008. JSON message types

Requests have IDs and receive a matching result or error. Notifications (one-way messages that do not require matching responses) are one-way updates without a matching response. Initialization (the opening setup exchange that prepares a connection for ordinary operations) exchanges protocol (agreed rules for how systems exchange messages) and capability (an operation or kind of interaction a system supports) information before ordinary operations begin. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) supports messages in both directions when the relevant capabilities are supported. Distinguish the kind of message before deciding how to handle it.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

With STDIO (communication through a program's standard input and standard output streams), a local client (software that manages a connection to a server) starts a server (software that offers operations or information to connected clients) as a subprocess (a separate program started and managed by another program) and exchanges protocol (agreed rules for how systems exchange messages) messages through standard input and standard output (the standard output channel a program writes to). Keep unrelated logs off protocol stdout. A process starting successfully does not prove that initialization (the opening setup exchange that prepares a connection for ordinary operations) completed or that a service operation returned a valid result. Check each stage separately. Transport means the communication channel carrying protocol messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

Streamable HTTP (the MCP transport for exchanging messages with a hosted server over HTTP) supports connections to remotely hosted MCP (Model Context Protocol, a shared way for applications to connect to tools and data) servers (software that offers operations or information to connected clients) through the protocol (agreed rules for how systems exchange messages)'s supported response and streaming (delivering output in pieces as it becomes available) patterns. Add suitable authentication (checking who a caller is) and deployment (putting a version of an application into an environment where it will run) controls. A remote service needs deliberate connection and session handling. Moving local process code to a server does not automatically supply those operating requirements. Transport means the communication channel carrying protocol messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

An established HTTP (the communication protocol commonly used by websites and web APIs) response stream (delivering output in pieces as it becomes available) can carry server (software that offers operations or information to connected clients) messages. The server does not need a general ability to call an unknown URL (the address used to locate a page or other reachable resource) on the client (software that manages a connection to a server). Distinguish POST (an HTTP request method used to send data to a service) responses, event streams and request IDs. Verify the protocol (agreed rules for how systems exchange messages) and SDK (a package of ready-made programming helpers for working with a service) version before treating the example's exact routing (choosing which model, tool or process should handle a request) behavior as a rule for every implementation. Streamable HTTP means the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) transport (the communication channel carrying protocol messages) for exchanging messages with a hosted server over HTTP.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

Stateful (keeping session information that later requests rely on) sessions may require coordination when requests reach different server (software that offers operations or information to connected clients) replicas (another running instance of the same service). Stateless (processing a request from supplied inputs without relying on saved session state) operation can simplify scaling but may change the server-initiated behavior shown in an example. SDK (a package of ready-made programming helpers for working with a service) options for JSON (a common text format for data made of named fields, lists and values) responses, streaming (delivering output in pieces as it becomes available) and session state depend on implementation. Test the actual deployment (putting a version of an application into an environment where it will run) mode and features you intend to use together. Streamable HTTP means the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) transport (the communication channel carrying protocol messages) for exchanging messages with a hosted server over HTTP (the communication protocol commonly used by websites and web APIs). Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296285)

### Assessment and next steps

![Diagram: Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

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

<a id="c13-l013"></a>
#### 013. Assessment on MCP concepts

Explain MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling (an MCP server asking its client to run a model request), notifications (one-way messages that do not require matching responses), roots (MCP client-supplied locations describing relevant filesystem scope), JSON (a common text format for data made of named fields, lists and values) messages and the trade-offs between local and remote transports (the communication channel carrying protocol messages). Earlier saved records report an assistant-submitted 10/10 result with the survey still outstanding. A recorded score does not replace your own practice on new situations. No new assessment is submitted by reading these notes.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Who controls model access during MCP sampling?**

**Situation:** An MCP server asks the connected client to run a model-generation request. This interaction is called MCP sampling. It differs from token sampling, which concerns choosing possible next pieces of generated text.

**Your task:** Explain who sends the request and who decides whether and how to use model access. Say whether the server may assume unlimited access to the client's credentials or budget.

<details><summary>Need a hint?</summary>

Follow the direction of the request. Which side owns the model connection and the policy governing its use?

<details><summary>Show answer and explanation</summary>

**Answer:** The server asks the connected client to run a model generation request. The client controls its model access and decides according to supported capabilities and policy.

**Why:** Sampling does not grant the server unlimited access to the client's model or credentials.

</details>
</details>

**2. Does a progress count of 100% prove the export exists?**

**Situation:** An export operation sends progress notifications, which are intermediate one-way updates. The final update says 100%, but the expected file is missing and the application has no verified final result.

**Your task:** Explain whether the requested export has been demonstrated to succeed. State what you would inspect next and how to treat the uncertain result.

<details><summary>Need a hint?</summary>

Separate a progress message from the file the user asked for. Which evidence directly shows that a usable export was created?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect the final result or stored file and handle the uncertain state. Notifications do not require matching normal result messages.

**Why:** A progress count or start log cannot prove that a usable result exists.

</details>
</details>

**3. Do MCP roots enforce filesystem restrictions automatically?**

**Situation:** An MCP client tells a server that /work/data is a relevant filesystem location. These advertised locations are called roots. The server still has code that opens requested paths and may be able to access other folders.

**Your task:** Explain what roots describe and what must enforce permitted access. Include how resolved paths, traversal and filesystem links affect the check.

<details><summary>Need a hint?</summary>

A declared location and an operating-system sandbox are different mechanisms. Where does the code actually refuse an out-of-scope read or write?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Roots describe relevant filesystem locations. The server must resolve and validate paths, including traversal and filesystem links, before access.

**Why:** A text-prefix match is not a reliable directory containment check.

</details>
</details>

**4. Why can a debugging print break a local STDIO connection?**

**Situation:** A local MCP server exchanges structured protocol messages with its client through standard output, often called stdout. During debugging, the developer prints "Starting lookup..." to the same channel between those messages.

**Your task:** Explain why an innocent-looking log line can break communication. Describe how diagnostic output should be separated from protocol traffic.

<details><summary>Need a hint?</summary>

Consider what the client expects to parse from every item on that channel. Is the debugging sentence a valid protocol message?

<details><summary>Show answer and explanation</summary>

**Answer:** Standard output carries protocol messages. Unrelated printed text can corrupt that message stream; send diagnostics through the appropriate separate channel.

**Why:** A process starting successfully is different from completing initialization and valid protocol exchanges.

</details>
</details>

**5. What happens when the next request reaches a server without its session state?**

**Situation:** A service runs on two instances. The first request creates session information only in instance A's memory. A later request from the same session is sent to instance B, which does not have that earlier information.

**Your task:** Explain which session behavior may fail and what deployment choice must be considered. Avoid assuming that adding another server copy automatically preserves continuity.

<details><summary>Need a hint?</summary>

List what the later request needs to know about the earlier exchange. Where is that information stored, and can the receiving instance access it?

<details><summary>Show answer and explanation</summary>

**Answer:** Session continuity or server-to-client communication may fail. Coordinate the needed state or use a deliberately tested stateless design suited to the required features.

**Why:** Scaling a stateful service needs more than launching another copy of the process.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296301)

<a id="c13-l014"></a>
#### 014. Wrapping up

Combine protocol (agreed rules for how systems exchange messages) knowledge with authentication (checking who a caller is), path validation, observability (being able to inspect behavior through useful logs, measurements and traces) and realistic transport (the communication channel carrying protocol messages) tests. Use the expanded MCP (Model Context Protocol, a shared way for applications to connect to tools and data) notes for further diagrams and explanations. The professional certification remains a separate process from these course items. Check understanding by explaining who sends each message, who authorizes the action and how the result is verified.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

