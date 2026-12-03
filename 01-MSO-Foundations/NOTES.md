# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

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

<a id="c01-l001"></a>
#### 001. What you will be able to do by the end

Learn how tokens (small pieces of text or other input processed by a model), context (the instructions and information available to the model for its current response), sampling (choosing among possible next tokens, which can produce different wording), model choice, examples and request patterns affect a Claude application. Explain why a result happened, rather than remembering only the name of a setting. For example, a request can fail because it contains too much text, even when the instructions are clear.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### How LLMs Behave

![Diagram: A context window has competing uses](../assets/illustrations/context-budget.svg)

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

<a id="c01-l003"></a>
#### 003. Model options and reasoning modes

Choose a model by comparing answer quality, latency (the time you wait for a response) and total cost. Choosing extra reasoning (the model working through a task before giving its answer) is a separate decision: it can use more time and tokens (small pieces of text or other input processed by a model) without improving a simple task. Compare models on examples similar to your real work. Before copying a course example into code, check the current model identifiers and supported reasoning settings.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Prompting Modes

![Diagram: Examples teach the output pattern](../assets/illustrations/prompt-modes.svg)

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

<a id="c01-l005"></a>
#### 005. The technical substrate: SDKs, REST, streaming, async

REST (an approach to web APIs that commonly uses HTTP to access or change resources) is a way for an application to communicate with a service through HTTP (the communication protocol commonly used by websites and web APIs) requests. SDKs (a package of ready-made programming helpers for working with a service) provide ready-made code for sending requests and reading responses. Streaming delivers a response in pieces. Async (letting a program do other work while an operation waits) code can do other work while a request waits. A batch service accepts independent jobs for later processing; sending ordinary requests one after another is different.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Module Wrap-up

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

