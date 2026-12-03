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

A useful foundation is understanding why an AI application behaves as it does. A prompt supplies instructions, but the result also depends on the model, the information it receives, and the way the application sends the request. Learning these separate parts helps you diagnose a weak answer instead of changing random settings.

Imagine a support assistant that must explain an order delay. It needs the customer's question, the relevant order record, and a clear rule about what it may promise. A stronger model cannot recover an order record that was never supplied. A longer prompt can also crowd out useful information if the request becomes too large.

By the end, you should connect a symptom to a likely cause. An unfinished answer may need a different output limit. Inconsistent wording may be normal variation. An incorrect fact may need better evidence. The goal is to make a reasoned choice and then check whether that choice improved the actual task.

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

A language model processes input as tokens, which are small units such as word fragments, punctuation, or parts of other supported input. Tokens are not the same as words. The context window is the amount of working information available for a request, including instructions, conversation history, tool information, and space needed for the response.

Suppose a customer asks about order A-104. The assistant may need your support rules, earlier messages, and a tool result showing the delivery date. All of that occupies context. When the model writes its answer, sampling selects among possible next tokens. Two runs may explain the same delay using different sentences.

Non-determinism means repeated runs can produce different outputs even when the input is unchanged. Test whether the answer follows the rules and uses the correct evidence, rather than requiring identical wording. Also inspect the stop reason, which explains why generation ended. An answer cut off by a limit needs different handling from a finished answer.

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

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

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

An example can communicate a pattern more clearly than a long description. Zero-shot prompting gives the task without a worked example. One-shot prompting adds one example, while multi-shot prompting adds several. The word shot refers to an example in the prompt, not to a separate training process that permanently changes the model.

Suppose you want support messages sorted as billing, delivery, or account access. Instructions alone may work for obvious cases. An example can show that “I paid but cannot sign in” belongs to account access when access is the customer's main problem. Several carefully chosen examples can show how to handle overlapping categories and missing information.

Examples use context and can teach the wrong pattern if they conflict with your instructions. Include realistic difficult cases, not only obvious ones, and keep labels consistent. After adding examples, test on new messages that were not included in the prompt. Copying an example's answer is weaker evidence than applying the rule to a different situation.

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

An application needs a way to send information to a model service and receive its answer. REST uses HTTP requests for that communication. An SDK is a software library that supplies convenient functions for common tasks, such as creating a request and reading a response. Both routes still depend on valid inputs, authentication, and error handling.

Streaming returns the response in pieces, allowing an interface to display text before the full answer is ready. Async code lets the program do other work while it waits for a request. For example, a chat page can remain responsive while a model writes. Neither technique means the application has received a complete, checked result yet.

Batch processing serves a different need: it groups independent jobs for later completion. Overnight classification of many documents may suit a batch service, while a person waiting in a conversation usually needs an interactive request. Sending ordinary calls one after another is not automatically batching. Choose the method according to waiting time, independence, and the service's supported behavior.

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

This quiz checkpoint asks you to distinguish concepts that are easy to confuse. A token is a unit the model processes, while a word is a unit of ordinary language. Context is information available for the current request. Saved memory, where a product supports it, has separate rules and does not mean every past detail is present.

Test yourself with a support application that must answer now and classify a large archive overnight. Explain why the live conversation might use streaming, while the archive might use a batch service. Then explain why selecting a different model and enabling more reasoning are two separate choices, even if both can affect quality and waiting time.

Use these notes to check your explanation after making your own attempt. The provider's original scored questions are not reproduced here, and reading a study checkpoint does not submit an assessment. You understand the material when you can explain the differences in a new example and identify which evidence would confirm that your application worked.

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

Predicting behavior means using a concept to explain what is likely to happen before you run the application. This exercise concerns four different causes: too much context, a limited response length, normal variation in wording, and work that can wait. Keep the causes separate so that one familiar setting does not become your answer to every problem.

Imagine an assistant receives an entire customer archive but needs only one invoice. Irrelevant material uses space and can obscure useful evidence. Now imagine a correct explanation ends halfway through a sentence: inspect the output limit and stop reason. If the same facts appear in different wording across runs, an exact-text comparison may reject valid answers.

Finally, consider thousands of independent documents that are not needed until tomorrow. A supported batch service may fit that workload better than interactive handling. For each situation, state the symptom, your likely explanation, and the check that could prove you wrong. That last step prevents a plausible guess from being treated as a confirmed diagnosis.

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

The main ideas fit together as a practical way to evaluate a model request. Count the information you send as tokens, allow for limited context, and inspect why the response stopped. Expect some variation in language. Choose the model and any extra reasoning according to the task, rather than assuming the largest setting is always best.

For a customer-support answer, first provide the relevant order evidence and the rules the assistant must follow. If the response is incomplete, check the stop reason. If it uses the wrong fact, inspect the evidence and instructions. If it takes too long, compare suitable models and request methods using the same realistic cases.

Match the check to the promise you intend to make. Readable text does not establish factual accuracy, and a claim that an action succeeded does not establish that the action happened. Confirm important information against a source and verify external results directly. These habits are more useful than memorizing settings without understanding what those settings change.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

