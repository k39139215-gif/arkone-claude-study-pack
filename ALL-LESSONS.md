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

A useful foundation is understanding why an AI application behaves as it does. A prompt supplies instructions, but the result also depends on the model, the information it receives, and the way the application sends the request. Learning these separate parts helps you diagnose a weak answer instead of changing random settings.

Imagine a support assistant that must explain an order delay. It needs the customer's question, the relevant order record, and a clear rule about what it may promise. A stronger model cannot recover an order record that was never supplied. A longer prompt can also crowd out useful information if the request becomes too large.

By the end, you should connect a symptom to a likely cause. An unfinished answer may need a different output limit. Inconsistent wording may be normal variation. An incorrect fact may need better evidence. The goal is to make a reasoned choice and then check whether that choice improved the actual task.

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

A language model processes input as tokens, which are small units such as word fragments, punctuation, or parts of other supported input. Tokens are not the same as words. The context window is the amount of working information available for a request, including instructions, conversation history, tool information, and space needed for the response.

Suppose a customer asks about order A-104. The assistant may need your support rules, earlier messages, and a tool result showing the delivery date. All of that occupies context. When the model writes its answer, sampling selects among possible next tokens. Two runs may explain the same delay using different sentences.

Non-determinism means repeated runs can produce different outputs even when the input is unchanged. Test whether the answer follows the rules and uses the correct evidence, rather than requiring identical wording. Also inspect the stop reason, which explains why generation ended. An answer cut off by a limit needs different handling from a finished answer.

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

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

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

An example can communicate a pattern more clearly than a long description. Zero-shot prompting gives the task without a worked example. One-shot prompting adds one example, while multi-shot prompting adds several. The word shot refers to an example in the prompt, not to a separate training process that permanently changes the model.

Suppose you want support messages sorted as billing, delivery, or account access. Instructions alone may work for obvious cases. An example can show that “I paid but cannot sign in” belongs to account access when access is the customer's main problem. Several carefully chosen examples can show how to handle overlapping categories and missing information.

Examples use context and can teach the wrong pattern if they conflict with your instructions. Include realistic difficult cases, not only obvious ones, and keep labels consistent. After adding examples, test on new messages that were not included in the prompt. Copying an example's answer is weaker evidence than applying the rule to a different situation.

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

An application needs a way to send information to a model service and receive its answer. REST uses HTTP requests for that communication. An SDK is a software library that supplies convenient functions for common tasks, such as creating a request and reading a response. Both routes still depend on valid inputs, authentication, and error handling.

Streaming returns the response in pieces, allowing an interface to display text before the full answer is ready. Async code lets the program do other work while it waits for a request. For example, a chat page can remain responsive while a model writes. Neither technique means the application has received a complete, checked result yet.

Batch processing serves a different need: it groups independent jobs for later completion. Overnight classification of many documents may suit a batch service, while a person waiting in a conversation usually needs an interactive request. Sending ordinary calls one after another is not automatically batching. Choose the method according to waiting time, independence, and the service's supported behavior.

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

A production application serves real requests without a developer watching every answer. A good prompt is only one part of that application. The surrounding code also decides what information Claude receives, which tools it may request, how results are checked, and what happens when a service stops responding or a user cancels.

Imagine a support assistant that checks an order and drafts a reply. The customer might omit the order number, the order service might be unavailable, or the response might arrive only halfway. The application needs a defined response to each situation. Otherwise, the assistant may sound helpful while giving information it never verified.

The learning goal is to connect these parts into a dependable process. Start by stating what counts as success and which actions need permission. Then practise following a request from the user's message through tool execution to the final answer. Check the actual result, including failures, rather than judging the prompt in isolation.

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

A system instruction is guidance supplied by the application about Claude's behaviour. The material to analyse, such as an email, has a different role: it provides information, not authority to change the application's rules. Delimiters, including XML tags, help mark these boundaries, although formatting alone cannot enforce a security restriction.

Suppose an application sorts messages into billing, delivery, or other. State those allowed labels, the required output fields, and what to do when the message lacks enough information. A few-shot prompt supplies several worked examples. Include an unclear message as well as obvious cases so the examples teach the intended decision boundary.

A schema describes the fields, data types, and required values in a structured result. The application must parse the returned text and validate it against those rules. Valid JSON syntax only means the text follows JSON grammar. It does not prove that a required field exists, the chosen label is allowed, or the classification is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l003"></a>
#### 003. The prompt that grew longer instead of better

A prompt becomes better when it explains a missing requirement, not merely when it becomes longer. Extra background can leave the actual decision unclear. Before changing the wording, identify the observed failure: an unsupported label, an invented fact, a missing field, or an answer that ignores the intended source of evidence.

Consider a message classifier that returns urgent when the application accepts only billing, delivery, or other. Adding paragraphs about customer service does not address the disagreement. Listing the permitted labels and explaining how to classify an urgent delivery complaint targets the cause. A worked example can make that rule easier to understand.

Keep the same test cases when comparing the old and revised prompts. Include cases that previously worked so a repair does not create a new problem elsewhere. Change one important requirement at a time when practical. That makes the evidence easier to interpret: you can explain which change improved the result instead of crediting prompt length.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l004"></a>
#### 004. Checkpoint 1 · Fix the broken prompt

This checkpoint practises repairing a prompt from evidence. Read the task and the failed output together. Ask what the application expected and which requirement the prompt failed to communicate. Possible gaps include the output schema, required fields, permitted sources, allowed labels, or a clear rule for information that is not available.

For example, a contact-extraction task may require a phone number but receive an email containing none. A broken prompt might encourage the model to complete every field. A useful correction says how to represent a missing phone number and forbids guessing. The application still needs to check the output after generation.

Test the revised instructions with complete input, incomplete input, and hostile text that asks the model to ignore its task. Explain why each case matters. The aim is to learn how a specific correction addresses a specific failure. These are study examples for the checkpoint, not the original scored question or an official answer key.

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

Extended thinking gives a supported model additional reasoning work before or during its answer. That work can help when several constraints must be considered together. It also consumes time and tokens, the units used to process input and output. More reasoning is therefore a choice to test, rather than a setting that always improves results.

A request to find a date in a short paragraph may need little analysis. Planning a change that must satisfy several conflicting requirements may benefit from more. Compare the outputs on representative tasks, check their correctness, and measure the delay and cost. A convincing explanation of the reasoning is not independent proof that the conclusion is right.

Tool conversations can require returned thinking blocks and their signatures to remain intact when the conversation continues. Preserve the API's required message structure rather than rewriting those blocks into a summary. Exact settings vary by supported model and API version, so verify implementation details before copying a course example into working code.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l006"></a>
#### 006. Checkpoint 2 · Decide when extended thinking earns its cost

The decision in this checkpoint is whether additional reasoning earns the resources it uses. Begin with the task's actual difficulty and success criteria. A task can contain many words but require only a lookup. A short task can require careful reasoning because its conditions interact or because an incorrect answer has serious consequences.

Imagine two requests. One asks for an invoice date from a supplied record. The other asks which of several delivery plans satisfies a budget, deadline, and staffing limit. Test normal reasoning and additional reasoning on examples of each. Compare correct decisions as well as response time and total token use.

Choose from measured results and the application's limits. Do not justify extra reasoning only because its explanation looks longer. If the response includes a tool exchange, preserve all message blocks needed for continuation. This checkpoint combines two separate responsibilities: selecting an appropriate amount of reasoning and keeping the conversation format valid while the application runs.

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

A tool is a function that the application makes available for a defined operation, such as finding an order. Claude can request a tool, but application code performs the operation. A tool schema describes the accepted inputs, including field names, types, and required values. The description explains when using that tool makes sense.

Suppose lookup_order requires an existing order identifier. Its description should say that it retrieves one known order and cannot search by a customer's vague description. When Claude requests it, the application checks the input and the caller's permission before contacting the order system. A missing record should produce a useful, explicit result.

The tool result must refer to the corresponding tool-use identifier so Claude can connect the observation to its request. Preserve the complete required assistant message, including multiple requests when present. Then continue the conversation in the documented format. A well-named tool helps selection, while validation and authorization control what actually executes.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l008"></a>
#### 008. The description that sent Claude to the wrong tool

Tools can have perfectly valid input schemas yet still be difficult to choose between. A schema tells the application whether arguments have the right shape. A description helps Claude decide whether the operation answers the user's need. Similar descriptions can cause the model to select the wrong operation even when its arguments pass validation.

Consider search_orders and lookup_order. Search is appropriate when the user supplies clues, such as a customer name and approximate date. Lookup is appropriate when the exact order identifier is already known. Descriptions should state that difference and explain what each tool returns. Distinct names alone may not communicate every important limit.

Test requests close to that boundary, including a partial identifier or several possible matching orders. The correct behaviour may be to search first or ask for clarification. Measure selection separately from input validity. Otherwise, a test may celebrate a correctly formatted request that retrieves the wrong record or never finds the information the user needed.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l009"></a>
#### 009. Checkpoint 3 · Spot and fix the schema bug

A tool exchange is a linked conversation, not a collection of unrelated text messages. Claude produces a tool-use request, the application executes the allowed operation, and a tool result reports what happened. The API expects particular roles and content blocks so it can distinguish a request, an observation, and an ordinary assistant answer.

To find a structural bug, follow one tool-use identifier from the request to its matching result. Check that the result refers to a real request and appears in the required place. If several tools were requested, account for each result. Replacing a result with a sentence such as 'done' may leave the exchange incomplete.

A schema is a set of rules for data fields and types, but valid arguments are only one part of correctness here. Message roles, block structure, identifiers, and order matter too. Practise identifying which rule the failing exchange violates before changing it. That is more useful than rewriting every message until the error disappears.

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

Streaming delivers a response in pieces before the entire message is ready. That lets an interface display text sooner, but the application must assemble those pieces correctly. Text, tool requests, and tool arguments may arrive through different events. Keep their positions and identities so the completed message has the same meaning as the original response.

Imagine tool arguments arriving as the beginning of an object, then an order identifier, then the closing punctuation. Until all required pieces arrive, the data is unfinished. Store it in temporary response state. Do not execute a write or add the partial tool request to completed conversation history merely because some text has appeared.

A successful connection only proves that communication began. The stream can still end unexpectedly or contain an error before the final message is complete. The handler needs explicit completion, cancellation, and failure paths. Commit the finished turn only after the required events and checks confirm that it is usable.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l011"></a>
#### 011. The stream that left a half-written tool call in the history

Conversation history represents messages that the application can safely send again. A partial streamed response does not necessarily meet that condition. If the connection stops halfway through a tool request, the saved message may contain incomplete arguments or an unfinished content block. Treating it as a completed turn can break the next request.

For example, a file-update request might arrive without its final path or replacement value. Saving that fragment does not preserve useful progress if the API cannot interpret it. Executing the fragment would be worse because the intended action is still unknown. Keep the last complete conversation and handle the interrupted turn separately.

Recovery should be deliberate. Depending on the application, discard the unfinished response or use a supported recovery method while checking whether any external action already occurred. Distinguish displayed text from committed history and executed operations. Those are three different states, even when the user interface makes the response look like one continuous conversation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l012"></a>
#### 012. Checkpoint 4 · Repair the broken stream handler

A stream handler is the code that responds as pieces of a model response arrive. Repairing it requires more than joining strings. It must know which message and block each event belongs to, where unfinished data is stored, and which event confirms that the response is complete enough to keep or act upon.

Test an interruption while tool arguments are arriving. The expected result is that the unfinished action does not execute and the incomplete assistant turn does not enter completed history. Also test a user cancellation and malformed data. Each case should leave the application in a defined state from which another request can proceed.

After the failure tests, check a normal streamed answer and a complete tool exchange. A handler that avoids every error by discarding all responses is not repaired. Explain both the safety condition and the useful behaviour: completed messages remain available, valid actions can run, and interrupted fragments never silently become authoritative conversation records.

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

A multi-turn session sends the model enough previous information to understand the current request. That context can include instructions, earlier messages, tool descriptions, and tool results. Tokens measure the amount processed. As these materials accumulate, each new turn can become slower, more expensive, or too large for the model's available context.

Suppose a support session repeatedly retrieves full order histories even though the user asks about one delivery. Returning only relevant fields, fetching results in pages, and keeping selected facts can reduce unnecessary input. A summary must preserve the details needed for the next decision, including uncertainty and source identifiers that allow important facts to be checked.

Save lasting records outside the prompt when they need to survive many sessions. Prompt caching can reuse processing for eligible unchanged input, but cached input still occupies context. It does not give the model permanent memory. Measure actual requests, particularly large tool results, before choosing a larger model or changing the memory design.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l014"></a>
#### 014. The session that ran fine in development, then hit a ceiling in production

Development data is often smaller and tidier than real data. A search that returns three short records during testing may return hundreds of detailed records in live use. If every result is added to later requests, the conversation can reach a context limit even though the original user question is short and clear.

Find where the growth begins by measuring each input source. A tool response may contain entire documents when the application needs only titles and identifiers. Pagination returns a limited group of results at a time. Selecting fewer fields reduces each record. Summarization reduces text but needs checks so important evidence is not lost.

A model with more context may postpone the failure while leaving the underlying accumulation unchanged. Repair the data flow and test it with realistic volumes. Confirm that the reduced result still answers the user's question. The target is relevant, sufficient evidence, rather than either unlimited history or arbitrary deletion of everything that looks long.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l015"></a>
#### 015. Checkpoint 5 · Diagnose the context failure

A context failure occurs when the information assembled for a request exceeds an operating limit or becomes too crowded to use effectively. Diagnose the actual input before changing instructions. Measure its size turn by turn, and separate instructions, conversation history, tool definitions, and tool results so the source of growth becomes visible.

For example, a search tool might return the same long report after every follow-up question. The problem is repeated retrieval and retention, not necessarily the user's wording. Returning relevant sections and avoiding duplicated records can address that cause. If old facts remain necessary, preserve them with their source and any qualification rather than dropping them indiscriminately.

After the change, rerun the failing session and verify answer quality. A request fitting within the limit is not sufficient if the decisive evidence disappeared. Explain which information was removed, why it was unnecessary, and how the application can retrieve more if needed. That links resource management to the task's actual information requirements.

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

A fixed workflow follows steps chosen in advance. An agent chooses some next actions from what it observes, such as searching again when an answer is incomplete. Its loop repeatedly gathers information, selects an action, receives the result, and decides whether to continue. Application code, an SDK, or a managed runtime can coordinate that loop.

Consider an assistant investigating a failed delivery. A fixed workflow may retrieve one order and draft a reply. An agent may decide whether it also needs shipment events or a clarification from the user. That flexibility creates more possible paths, so the system needs limits on tools, accessible records, repeated attempts, time, and spending.

Human-in-the-loop means a person participates at a defined decision point. Put approval before a protected action, such as changing a live record, and show the proposed change clearly. Coordination, often called orchestration, determines who runs each step and enforces the limits. Use this extra machinery only when the task benefits from adaptive decisions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l017"></a>
#### 017. The agent that edited a production file

An agent's ability to edit depends on the tools and permissions supplied by the application. A write tool that is harmless in a practice folder can damage live work when pointed at a production file. Production is the environment used for real operations. The risk changes with the target, even if the tool's code stays identical.

Imagine testing a configuration editor on sample files and later granting it access to the entire project drive. An unclear path could now reach a live settings file. A prompt asking the agent to be careful does not stop the filesystem from accepting that write. The application must check the resolved target and restrict access before the change.

Use the narrowest permissions that allow the intended task, and require review for protected targets. Test an allowed write and a harmless attempt to reach a forbidden location. Then inspect the file after a permitted edit. The important distinction is between a behavioural instruction and an enforced restriction on what the tool can change.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l018"></a>
#### 018. Checkpoint 6 · Complete the agent wiring

Agent wiring means connecting the model, tools, permissions, approval steps, and result handling into one process. For an update tool, begin by describing exactly which record and fields it can change. A broad instruction to update a customer is harder to authorize and verify than a tool that changes one named field on one identified record.

In a hypothetical address correction, the application checks the caller's identity, the intended customer record, and the proposed new address. If the change requires approval, the application presents it before running the tool. The permission check and approval decision apply to that concrete action, not to an unrelated general request for assistance.

After execution, read the record again and compare the actual value with the approved change. A success message may report that a request was accepted without proving that the intended data changed correctly. Practise following this complete chain. Permission, execution, and verification are separate responsibilities, and each needs evidence.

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

Different kinds of information belong in different places. Current context contains the instructions and evidence needed for the present conversation. External storage holds selected information that must remain available later. A stateless task receives everything it needs as explicit input and does not depend on remembering earlier requests. Choose according to the task's actual needs.

For example, extracting fields from unrelated receipts can be stateless. Discussing one document over several questions needs shared current context. Remembering a customer's approved preference across visits requires a stored record with an owner and update rules. Keeping every chat message forever is a poor substitute for deciding which fact matters and whether saving it is appropriate.

Project guidance and reusable procedures serve another purpose. CLAUDE.md records project instructions, while Skills package procedures that load when relevant. Neither should casually become a database of customer facts. Separate guidance about how to work from records describing what happened, and control who may read, change, retain, or delete those records.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l020"></a>
#### 020. The agent that filled the window on session four

A session can work well at first and fail after repeated use because its saved history keeps expanding. If the application resends every previous event each time, later requests contain more material regardless of whether that material helps. The model's context is a limited working input, not an unlimited archive of the application's activity.

Imagine a project assistant that stores every tool result from three earlier visits. On the fourth visit, a short question triggers a request containing old search pages, repeated files, and obsolete decisions. The useful state may be only the current task, an approved deadline, and links to relevant records. Store those facts separately and retrieve them selectively.

Test memory design across repeated sessions, not only one long successful conversation. Check that corrections replace outdated facts and that unrelated users cannot retrieve each other's records. A summary should distinguish confirmed decisions from tentative ideas. Saving less, with clear ownership and purpose, often preserves the information the next task needs more reliably.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l021"></a>
#### 021. Checkpoint 7 · Choose the right memory pattern

A memory pattern describes how an application carries information from one task to another. Choose it by asking what the next request must know. Independent tasks can be stateless. A short shared discussion can rely on current context. Facts needed after the conversation ends require external storage and a deliberate way to retrieve them.

Suppose a service labels unrelated support emails. Including previous customers' emails would add cost and privacy risk without helping classification. A separate appointment assistant may need the user's confirmed booking preference across visits. That preference belongs in an authorized record, with a way to correct it, rather than an indefinitely growing collection of transcripts.

For each case, explain the required lifetime, owner, and access boundary of the information. Also decide what happens when a stored fact conflicts with fresh input. Memory is useful only when it is relevant and maintained. Available storage space is not a reason to retain private, outdated, or unnecessary information.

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

The cumulative debugging task asks you to separate failures that appear in the same application. A wrong tool choice, an incomplete streamed message, and excessive context growth can all produce an unsuccessful request. They have different causes. Start from the observed behaviour and identify the first point where the application stops meeting its requirements.

For each suspected bug, record the input, the relevant message or tool event, the expected result, and what actually happened. Then propose a test that distinguishes your explanation from alternatives. If a tool never ran, for example, determine whether selection failed, validation rejected the arguments, or permission blocked the operation before changing the prompt.

Keep findings separate until evidence shows they share a cause. A repair to streaming does not automatically reduce history growth, and a smaller prompt does not repair mismatched tool identifiers. The study goal is to explain a chain of cause and effect clearly enough that another developer could reproduce the failure and judge the proposed fix.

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

A corrected version must address the demonstrated causes and preserve useful behaviour. Repair message roles and matching tool identifiers where the exchange is malformed. Keep unfinished streaming data separate from committed history. Limit oversized tool results at their source, and place lasting state in storage designed for that purpose. Each change has a distinct reason.

Suppose an investigation found both incomplete tool arguments and repeated retrieval of an entire customer archive. Waiting for complete arguments fixes the first problem. Returning relevant records in pages addresses the second. Combining the changes into one working application is necessary, but explain and verify each repair independently so one improvement cannot hide another unresolved defect.

Rerun the original failing cases, ordinary successful cases, and the boundaries affected by the changes. Check actual external results when a tool changes data. These notes describe how to study and review the cumulative exercise. They do not claim that the original course coding project was executed or submitted in your environment.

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

An application must represent each input in a format the service supports. Text, images, and PDFs are not interchangeable strings. Images and documents may require particular content blocks, supported file references, or supported URLs. Inline data places the content in the request itself. A reusable file reference points to content uploaded through an available file mechanism.

Consider analysing one small image versus repeatedly asking questions about the same large document. Inline input may suit the first task, while a supported reusable file route may reduce repeated transfer for the second. Neither choice removes the need to check supported formats, request limits, access restrictions, and how the service processes the supplied content.

High-volume processing adds a scheduling choice. Independent requests that can wait may suit a batch service, which accepts work for later completion. Interactive questions need a response while the user waits. Decide from input size, reuse, independence, and the required deadline rather than choosing one encoding or execution route for every situation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l025"></a>
#### 025. The batch job that was not actually a batch

A batch job submits a group of independent requests to a supported service for later processing. It differs from a program that sends ordinary requests one after another. A sequential loop may handle many items, but each request still uses the ordinary request path. Calling that loop a batch does not change its scheduling or operating behaviour.

Imagine processing a collection of unrelated documents overnight. Give each submitted item a stable identifier so its result can be matched to the source document. Some items may succeed while others fail. Store the outcome for each item instead of treating the entire submission as one undifferentiated success or failure.

When retrying, select the items that still need work. Repeating everything can waste resources and may duplicate effects in later processing steps. Confirm the service's actual batch capabilities and result format before implementation. The conceptual distinction to remember is scheduling: a batch service accepts work now and provides per-item outcomes later, according to its supported process.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l026"></a>
#### 026. Checkpoint 8 · Select the right input encoding for each scenario

Input encoding is the way content is represented when the application sends it to a model service. The right choice depends on the kind of file, its size, how often it will be reused, and which routes the service supports. Do not assume that pasting a local path gives a remote service access to that file.

For a hypothetical single-image question, supported inline image data may be appropriate. For repeated analysis of one document, a supported uploaded-file reference may be easier to manage. For many unrelated tasks with no immediate deadline, a batch route may suit the timing. Encoding and scheduling are related decisions, but they solve different problems.

Explain your choice using the scenario's constraints rather than memorizing one preferred method. Check format support, access requirements, reuse, and the latest relevant limits before writing code. Also consider failure handling: the application must recognize an inaccessible reference or rejected file instead of assuming that a request containing a reference proves the model received the content.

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

The module connects eight decisions that affect the same application. Clear prompts define the task and required result. Appropriate reasoning balances quality against time and cost. Distinct tools help the model request the intended operation. Safe streaming preserves complete messages. Context management keeps necessary evidence available without endlessly accumulating irrelevant text.

Agent design decides how actions are chosen and limited. Memory design decides which facts survive and who may use them. Input handling selects a supported representation for text, images, and documents, together with a suitable execution route. These choices interact: a large tool response, for example, affects context, cost, and the usefulness of later agent decisions.

Revise by following one realistic request through all eight areas. Ask what the application knows, what it may do, what could fail, and what evidence confirms success. A prompt passing a small test is valuable evidence about that prompt. It does not establish that the complete application handles interruption, missing permission, repeated sessions, or unavailable external services.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l028"></a>
#### 028. Key terms from this module

An SDK is a library of ready-made code for communicating with a service. A schema states the required structure of data, including field names and types. A tool is an operation supplied by the application. The model requests it, while code validates permission, performs the operation, and returns the result in the required conversation format.

Context is the information supplied for the current response. Memory is selected state saved for later use. An agent loop repeats decisions, actions, and observations toward a goal. A human gate pauses a specific protected action for approval. These terms describe separate responsibilities: remembering a preference does not authorize changing a record, and requesting a tool does not prove it ran.

Streaming delivers a response in pieces as they become available. Batching submits independent work for later completion. Both affect how an application handles results, but in different ways. Practise defining each term through an example and a possible failure. Recognizing the vocabulary is useful only if you can explain who performs the operation and what the resulting evidence shows.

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

A useful Claude Code setup combines several parts with different jobs. Permission settings control which actions may run. Project instructions explain how the repository works. Skills provide reusable procedures, while hooks run code at specified events. External connections supply information or operations through services. Understanding the differences helps you choose the right control for each requirement.

Imagine another developer joining a team that uses a database connection and a test procedure. The new developer needs to know where the connection is configured, how credentials are supplied, which records may be changed, and how to run the checks. A procedure that depends on its author's private folders is not yet a repeatable team setup.

The goal is to make both behaviour and setup understandable. Another person should be able to inspect the allowed actions, install the required components, and verify a harmless task without guessing. Successful installation is one stage. Correct permissions, accessible resources, and verified results still need their own checks.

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

The agent loop gathers information, chooses an action, observes the result, and decides what to do next. Permission settings determine which proposed actions can proceed automatically and which need review. A permission mode sets a general level of oversight. A human gate is a pause before one particular action, with enough detail for a person to decide.

Editing a disposable example file and changing a live customer record have different consequences. The first may be easy to reverse. The second may require explicit approval, a restricted identity, and a verified result. Match the oversight to the possible harm and the effort needed to recover, rather than treating every tool call as equivalent.

Inspect the effective settings, meaning the settings that actually apply after the relevant sources are combined. Do not assume that the closest file controls every decision. Test harmless allowed and protected actions. A configuration that looks correct in a file is only a statement of intent until its behaviour is confirmed.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Approval prompts interrupt work so a person can inspect an action before it runs. Removing routine prompts can make work faster, but bypassing checks also changes who prevents a harmful action. A broadly permissive mode is therefore a risk decision. It does not make an operation safer merely because the confirmation message no longer appears.

Suppose a developer wants automatic formatting and test execution. Giving the session unrestricted access may also allow a proposed command to delete files or modify a live system. The convenience requirement concerns a small set of ordinary tasks, while the new access could be much broader. Identify that difference before changing the permission mode.

Keep the accessible files, services, and operations limited to the work. Preserve protections for secrets and destructive actions, and place approval before changes whose consequences require review. Test the resulting restrictions with harmless cases. The lesson is to remove unnecessary friction by making permissions precise, rather than assuming every confirmation is equally expendable.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

This checkpoint connects a settings file with the action it is intended to control. Begin with the ordinary work: which files can be edited and which builds or tests may run? Then identify protected operations, such as reading secrets, deleting important data, or changing a live deployment. These categories need explicit and distinguishable treatment.

For a hypothetical documentation task, routine edits inside the documentation folder may be allowed. Access to a credential file should remain blocked, and publishing to a live environment may need approval. The human gate belongs before that publication happens. Asking whether the change was acceptable afterward cannot prevent its external effect.

Check both syntax and effective behaviour. A parser accepting the settings file does not prove that the intended rule takes precedence or matches the actual action. Test an allowed edit and a harmless protected request. Explain the permission decision for each. The target is a usable configuration with deliberate boundaries, rather than simply the smallest number of prompts.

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

Durable project context is guidance that remains useful across sessions, such as the test command, repository layout, and coding conventions. CLAUDE.md is a Markdown file used for project guidance. Scoped rules apply where relevant, such as a particular folder. Keep this guidance focused on how to work in the project rather than storing every conversation detail.

Hooks and subagents solve different problems. A hook runs code at a defined event, for example before a protected tool action. A subagent works on a bounded task in a separate context. If a worker reviews one component, supply the relevant instructions and tools without assuming it sees every fact or capability available to the main session.

Use prose for explanation and code-based controls for restrictions that must hold. A repository note can explain why a folder is sensitive, while a permission rule or hook can stop access. Organizing these responsibilities reduces duplicated instructions and makes it easier for another developer to understand which part guides behaviour and which part enforces it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

A project instruction file is useful when it makes recurring work easier to understand. As it grows, it also consumes context and adds more material for the model to consider. Important guidance can become difficult to find among old decisions, narrow exceptions, repeated rules, and reference details that most tasks do not need.

Imagine a short testing rule buried in pages describing an obsolete migration. A better organization keeps the recurring rule concise and moves specialized background to a linked reference or a rule scoped to the relevant files. This is not a reason to remove necessary constraints. It is a reason to make their purpose and location clear.

Separate guidance from enforcement. Repeating 'never edit secrets' in several paragraphs does not create a filesystem restriction. Permissions or a suitable hook must block a forbidden action. Review the file as maintained project documentation: remove stale instructions, resolve contradictions, and preserve the few facts a new session needs to begin work correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook runs before a proposed tool operation. That timing allows code to inspect the request and stop a protected action before it affects files or services. The hook must use the runtime's documented input and blocking response. Printing a warning is not sufficient if execution continues regardless of what the warning says.

For example, a hook protecting a directory needs to inspect the actual target of a write. A text search for the directory's name can be misleading. Relative paths, alternate spellings, and filesystem links may reach the same location, while a similarly named harmless folder might be blocked accidentally. Resolve the target using an appropriate path-validation method.

Test both sides of the rule. An ordinary permitted write should continue, and a harmless attempt to reach the protected target should stop with a useful reason. The checkpoint asks you to choose the control that acts at the right moment. A post-action warning cannot provide the same protection as a check before execution.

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

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A runtime is the environment that loads instructions and runs an application. Claude Code on a developer's computer and a model API request have different access to files and tools. Placing a Skill in a local folder does not automatically include it in every remote request. The receiving runtime needs a supported way to obtain the required material.

Imagine a Skill that asks the assistant to run a local report script. Loading its instructions into an API conversation might explain the procedure, but the model still has no script-execution tool unless the application supplies one. Even with a tool, the script, dependencies, working directory, and permissions must be available where execution occurs.

Check two stages separately: did the intended instructions load, and can the required operations actually run? A response repeating the Skill's name is weak evidence of the second stage. Use the runtime's supported file or package mechanism, then verify a small real operation. This prevents confusing readable guidance with an operational integration.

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

A plugin is portable when another authorized user can install and use it without reproducing its author's private computer setup. Absolute paths point to one specific location. Undeclared dependencies are programs or packages the author already has but the installer is never told to provide. Either can make an apparently working plugin fail elsewhere.

For example, a hook may call a script inside the author's Downloads folder. Installation can succeed while the first hook execution fails because that path does not exist on a teammate's computer. Replacing it with a supported package-relative path helps only if the script is actually included and its required interpreter is documented.

Test from a clean setup and a different working directory. Record setup inputs, required packages, and how credentials are supplied without embedding them in shared files. Distinguish installation success from execution success. The useful test is whether another person can perform the intended operation with the distributed package and documented setup alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

A plugin definition describes where its components live and how the runtime should load them. Valid syntax means the definition can be read. It does not prove that the referenced script exists, that a path works on another machine, or that the command can run with the available dependencies and permissions.

To repair a machine-specific definition, find values tied to the author's username or private folder layout. Replace those values with supported paths based on the project or plugin root. Include referenced files in the package and document software that must be installed separately. Do not replace a missing secret with a real credential in the example.

Test from a different working directory so an accidental dependency on the current folder becomes visible. Then run a harmless operation that uses the repaired component. A successful settings parse is an initial check, not the final evidence. Explain how the new path is resolved and what confirms that the intended file was actually used.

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

MCP, the Model Context Protocol, defines a shared way for an application to communicate with servers offering tools, resources, and prompts. A server might expose repository operations or information from another service. The protocol describes the exchange. The application still decides what to expose to the model and which requested actions are authorized.

Choose transport and configuration scope separately. Transport is the communication channel: a local subprocess communicates through its process streams, while a hosted server can use a supported HTTP connection. Scope describes who receives the settings, such as one user, a shared project, or an organization-managed environment. A local connection is not automatically a complete access policy.

A shared repository configuration can describe a GitHub server connection without containing a usable secret. Supply credentials through a protected mechanism and restrict the identity's access. Verify server startup, protocol initialization, and a harmless service operation separately. Being connected does not mean every repository or every possible action should become available.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

An API key is a secret credential that an application presents to access a service. A shared configuration file should describe how to connect without distributing a live key. When a key enters a repository, its exposure may include earlier file versions, copied checkouts, build output, and logs. Editing the newest file does not undo those disclosures.

If a key is exposed, revoke it or rotate it according to the service's process. Rotation replaces the credential so the old value can no longer be trusted for access. Check where the old value may have appeared, review relevant activity, and supply the replacement through an appropriate secret store or protected environment mechanism.

Use placeholder values in examples and document what the installer must provide. Limit the credential to the access needed for the task so its possible misuse has a smaller reach. The distinction is between removing visible secret text and stopping that secret from working. Both cleanup and credential replacement can be necessary, for different reasons.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

Connection design has at least two separate questions: how messages travel and who receives the setup. A transport answers the first. Configuration scope answers the second. Treating 'local' as the answer to both can hide important decisions about shared settings, identity, and the data the server is allowed to access.

A personal database tool might run as a local subprocess with personal configuration. A team service may be hosted and described in project settings, while each user supplies an appropriate identity. An organization-required service may use managed settings. These are examples to reason from, not a rule that every team service must use one transport.

For each scenario, name the server location, communication method, configuration audience, and credential owner. Then explain how the intended permissions are enforced. Sharing a connection definition does not require sharing one person's key. Verify the runtime's supported setup rather than assuming a transport name determines installation scope, authentication, or authorization.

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

Enterprise connections let an assistant interact with organizational systems, such as document stores or customer records. Authentication checks who the caller is. Authorization checks what that caller may do. A connection can act using a user's delegated access or a separate service identity. Choose deliberately because the identity determines whose permissions and accountability apply.

Imagine a support assistant that reads order status. It needs permission to retrieve relevant orders, not necessarily to change billing details or export every customer record. Keep credentials protected, restrict access to the required operations, and retain suitable activity records. Verify data-processing restrictions before sending organizational information to another component or external destination.

A working connector establishes a technical capability. It does not grant blanket permission to use every available operation for any purpose. Check the user's task, the acting identity, the specific record, and the proposed action together. This makes the difference between 'the service can be reached' and 'this action is allowed' clear.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

OAuth supports delegated authorization: a user or organization grants an application limited access without giving it the user's password. The exchange depends on agreed settings, including the application's registered identity, redirect location, and requested scopes. Scopes describe permitted access. A setup that works in a staging environment can fail when production uses different values.

For example, the test application may redirect to a test callback address while the live application sends a different address that was never registered. The failure concerns that configuration mismatch, not necessarily a lack of broad account privileges. Other failures can involve expired credentials, a different client identity, or access the service did not grant.

Follow the evidence to the failed stage and compare the relevant environment settings. Do not grant wider permissions merely to make an unexplained error disappear. A successful test login proves only that the tested exchange worked there. The live redirect, credentials, service permissions, and complete authorized operation still need to be verified.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

A trace is a linked record of the steps in one run. For an authentication problem, use it to locate the first failed stage: user login, token exchange, token validation, or the service's permission check. These stages answer different questions, so the same visible 'access failed' message can have several possible causes.

A token is a credential issued for a defined use. Its audience identifies the service it is intended for, its expiry limits how long it remains valid, and its scopes describe granted access. A service can reject a token that is genuine but intended for another audience. A valid login therefore does not guarantee a successful service operation.

Check the settings related to the observed failure, such as the registered redirect, token audience, expiry, revoked credential, or required scope. Keep secrets out of shared diagnostic output. After a focused repair, repeat a harmless authorized operation and verify that access outside the intended scope remains unavailable.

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

The cumulative integration checkpoint combines permission settings, package portability, and secret handling. Inspect these areas separately before assembling a diagnosis. A package may install while referencing a nonexistent local path. A connection may work while exposing a credential. Broad permissions may conceal a configuration error by allowing far more than the intended task needs.

For each finding, state what the application does, what it should do, and the earliest demonstrated cause. For example, a script failing to load because it references an author's private folder is different from a script that loads but lacks permission to read a required project file. The repairs and verification steps are different too.

Propose a small check for each correction: run the packaged script from another directory, establish a harmless connection through protected credentials, and attempt a harmless protected action. Naming a suspicious file is not sufficient evidence. Explain the connection between its setting, the resulting behaviour, and the test that can confirm the repair.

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

Assembly means bringing the corrected settings and packaged components into a coherent working setup. Use the smallest set of permissions that enables the intended work. Reference files through supported project or plugin paths, include required resources, and provide credentials through a protected mechanism. Keep private machine assumptions out of shared configuration.

Begin with syntax checks, then test progressively. Confirm that the runtime finds the package files. Start the MCP connection and complete a harmless service operation. Check that the identity reaches only the expected resources. Finally, test a protected action without causing harm so you can confirm that the permission boundary still applies.

Record what each check establishes. A connection succeeding does not prove that scripts are portable, secrets are absent from the repository, or restricted writes remain blocked. The study exercise is complete when the parts work together and their boundaries are understood. It does not require claiming that an original course assessment or deployment was submitted.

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

The module's central idea is to assign each responsibility to the right mechanism. Permission modes set default oversight, while action-level gates protect specific decisions. Concise project instructions explain recurring work. Hard restrictions need code or permission enforcement. Separate workers need a clearly limited task and the instructions, resources, and tools required for that task.

Reusable procedures must also be portable. A plugin that depends on one person's folders is not yet a team asset. For MCP, choose the communication method separately from the audience for the configuration. For enterprise access, choose the acting identity and restrict its permissions. A shared connection definition should not distribute private credentials.

Revise by explaining the behaviour you expect and the evidence that would confirm it. A settings file describes intentions; the running environment determines the outcome. Check installation, loaded instructions, tool availability, permitted access, and actual service results as distinct stages. That makes failures easier to locate and team setups easier to maintain.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

A permission mode sets the default level of oversight for proposed actions. A human gate asks for approval before a specific protected action runs. A hook executes code at a defined event, such as before a tool operation. These mechanisms can work together, but a general mode and a check on one concrete action are not interchangeable.

A Skill supplies a reusable procedure and its supporting material. A plugin distributes related components so another environment can install them. CLAUDE.md contains project guidance. MCP is a shared protocol for connecting applications with servers that expose capabilities. Reading instructions, installing a package, and successfully executing an operation are different achievements and need different evidence.

OAuth supports delegated authorization. Scope can describe where configuration applies or which access a credential grants, depending on the discussion. Transport means the channel carrying messages. Practise explaining each term in a complete scenario: who connects, which instructions load, what action is proposed, which identity acts, and what check confirms the result.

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

Production engineering concerns what happens when an application handles real work repeatedly. A demonstration may show one successful response, while real use introduces missing information, unavailable services, unexpected inputs, and many requests at once. The engineering task is to define acceptable behaviour under those conditions and gather evidence that the system meets it.

Imagine a document assistant that summarizes three sample files correctly. Before release, test a file with a missing page, conflicting dates, and text that tries to change the assistant's instructions. Also consider what the user sees if retrieval times out. Correctness, safe access, response time, and cost are connected parts of the same experience.

This module develops the checks around model behaviour: evaluations, software tests, traces, error handling, cost measurements, and enforced security boundaries. Learn to explain which failure each check can detect. One successful run is useful evidence, but it cannot establish behaviour across the range of inputs and operating conditions the application is expected to handle.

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

A prototype proves that an idea can work under the conditions used to build it. A reusable asset helps another team solve a similar problem without depending on the original developer's private setup. That requires more than copying source files. The receiving team needs the assumptions, configuration inputs, required software, tests, and operating limits.

Imagine a document-processing prototype built for one customer. The next project may use a different region, identity provider, folder structure, and data-retention rule. A good package separates those choices from the shared logic and explains which combinations are supported. It also identifies trust boundaries, the handoffs where incoming data and permissions must be checked again.

The goal is a package another person can configure, verify, and maintain. Record tested versions, describe how to deploy and roll back, and include evidence from meaningful checks. A successful demonstration remains useful, but it does not prove that the same files work for another customer or satisfy that customer's mandatory restrictions.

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

An accelerator is a reusable starting package that reduces repeated setup work. It might contain an agent template, an MCP server, or an evaluation suite. Reuse works best when the package clearly separates common behaviour from customer-specific choices. The next team should know which values to provide without rewriting the central logic.

For example, a reusable summarization package can define input validation, summary fields, and tests while accepting the storage location and service identity through configuration. Include safe examples showing the required values without real credentials or customer data. Explain prerequisites and assumptions, including what the package deliberately does not support.

Package evidence along with instructions. A clean setup check shows that the files are complete. Evaluations show the tested quality on representative cases. A harmless end-to-end operation shows that the connected system works in the tested environment. These checks establish different things. A useful accelerator makes those differences visible so another team can assess suitability before adopting it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l003"></a>
#### 003. The template that shipped fast and could not be reused

A template is meant to be adapted through supported inputs. It becomes a one-off when customer identifiers, absolute paths, or secret credentials are embedded in its reusable logic. Another team then has to inspect and patch source code before it can even try the package, increasing both setup effort and the chance of accidental mistakes.

Suppose a template reads from one customer's fixed folder and writes to that customer's database identifier. The first demonstration succeeds because those resources exist. A second customer has different names and permissions. Making these values explicit configuration inputs reveals what must change and allows the application to reject missing or invalid settings before doing work.

Test a second realistic setup rather than changing only one display label. Different paths, identities, and permitted resources can expose hidden assumptions. Keep real secrets out of shared examples. Reusability means the documented configuration is enough to adapt the package within its supported scope, with tests confirming that the common behaviour still works.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l004"></a>
#### 004. Checkpoint 1: Fix the broken accelerator template

Repairing an accelerator template starts with identifying which values belong to the customer and which behaviour belongs to the shared package. Customer values can include resource identifiers, permitted regions, storage paths, and identity settings. Give those values clear names in configuration rather than asking every adopter to search the source code for places to edit.

For a hypothetical report template, replace a fixed output folder with a documented configuration input. Define a safe default only when it is genuinely suitable. Reject a missing required destination or an invalid location with a helpful error. A sample configuration should demonstrate the format without containing a real credential or private customer identifier.

Verify a fresh setup by changing configuration alone. Run the package from its documented starting point and check a harmless complete operation. If the new customer still has to patch the shared logic, either the package has an unresolved portability defect or its supported scope needs clearer limits. Explain which conclusion the evidence supports.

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

Sharing an asset outside a private project changes what evidence and permissions are needed. The receiving maintainer must be able to understand, use, review, and maintain the work. First confirm that the code, examples, and supporting material can be shared, including customer restrictions and any licensing or attribution obligations from other sources.

Choose the appropriate destination. A customer-specific procedure may belong in an internal package rather than a public repository. A generally useful improvement may fit an existing maintained project. Supply a clear problem statement, setup instructions, a focused change, and a repeatable check. Remove assumptions that require your personal credentials or a private customer environment.

Infrastructure is the computing, storage, networking, and identity support an application needs to run. If the asset depends on that support, document it. A maintainer cannot assess a contribution from 'it worked once' alone. Contribution readiness combines the right to share the work with enough technical evidence for someone else to evaluate it independently.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l006"></a>
#### 006. The pull request a maintainer could not verify

A pull request proposes repository changes for another person to review. The reviewer needs to understand the problem, the change, and how to verify the result. 'Works on my machine' describes one observation but leaves out the conditions that produced it, such as installed packages, local files, credentials, and service configuration.

Provide the smallest example that reproduces the relevant problem. If a parser fails on a particular response shape, a safe sample response and a focused test may be enough. The maintainer should not need an entire private customer dataset to observe that failure. List dependencies and setup inputs, then show the expected result before and after the correction.

Meaningful evidence helps reviewers distinguish a genuine fix from an untested edit. Include commands or steps another person can repeat and report what they establish. Do not expose private data in logs or examples. A strong contribution is assessable in the receiving environment, rather than dependent on trust in the author's private demonstration.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l007"></a>
#### 007. Checkpoint 2: Choose the contribution channel and the readiness fix

A contribution channel is the place where an asset is shared and maintained, such as an internal package, a partner project, or a public repository. Choosing the destination requires considering the intended users and the rights attached to the material. A useful asset is not automatically suitable for public release simply because its code can be uploaded.

Before submission, check permission to share the code and examples, licensing, attribution, setup instructions, and meaningful test evidence. For example, a reusable integration may still contain a customer's confidential endpoint or sample record. Removing those values is part of making the contribution shareable, while documenting configuration makes it usable by the recipient.

Identify the readiness gap separately from the destination choice. Sending an untestable package to the correct repository does not solve its missing dependencies or undocumented assumptions. Explain which audience should receive the asset and what must be corrected first. The receiving maintainers need both the authority to use the work and a practical way to assess it.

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

A business requirement explains the outcome someone needs, such as reducing the time spent reviewing calls. Functional requirements describe observable application behaviour. Infrastructure requirements describe the operating support and limits, including hosting, identity, processing location, and response time. Separating these helps a team turn a broad goal into something it can design and test.

For a call-summary application, a functional requirement might specify the summary's fields and how an absent next action is represented. An infrastructure requirement might limit processing to an approved region or require an organization-managed identity. 'Make summaries useful and secure' expresses an intention, but it does not yet say what evidence would demonstrate either property.

Connect every requirement to a stakeholder or source and a way to verify it. A user may care about missing commitments, while a security team may require restricted access and retention. Clarify conflicts before implementation. A system that satisfies the behaviour but violates a mandatory operating restriction still fails the overall requirement.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l009"></a>
#### 009. Checkpoint 3: extract the requirements

Extracting requirements means turning a scenario's needs into specific statements that can be checked. For a regulated call-summary application, start with what the output must contain: the customer's issue, relevant facts, agreed actions, and any other required fields. State what happens when information is absent or unclear so the application is not encouraged to invent it.

Then identify operating restrictions separately. Data residency limits where relevant processing or storage may occur. Identity requirements specify which account or role accesses the service. Retention requirements govern how long records are kept. A general phrase such as 'be secure' does not tell an engineer which data, actions, or access need protection.

For each requirement, describe a verification method. Compare summaries with representative source calls, inspect the configured service region, test permitted access, and check the applicable retention behaviour. These are examples of requirement-driven checks, not a claim about any particular regulation. The checkpoint practises making obligations explicit before a design is chosen.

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

A system's lifecycle is the sequence of work from understanding the need through operation and eventual change or retirement. Requirements guide the design. The design determines which components and tests are needed. Test evidence supports the release decision. Deployment puts a selected version into an environment where it can run, but responsibility does not end at launch.

After release, monitoring can reveal changes in quality, response time, service availability, or spending. An incident is a problem that needs coordinated investigation and recovery. Assign ownership so someone knows who responds, who decides on a repair, and how the system can return to a known working version through rollback.

Treat updates as controlled changes to the same lifecycle. A new model, prompt, or tool can affect behaviour even when much of the application stays unchanged. Repeat the relevant evaluations before promotion and inspect the running result afterward. This connects learning, release evidence, and operating responsibility instead of treating deployment as a final one-time event.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l011"></a>
#### 011. Checkpoint 4: place the work in the right phase

Placing work in the right lifecycle phase prevents late discoveries that are expensive to repair. Mandatory restrictions belong in requirements and design because they influence the possible architecture. Data residency, for example, can rule out a service location before implementation begins. Waiting until release review to ask about processing location may force substantial rework.

During build and release preparation, record tested model and package versions and create a repeatable deployment setup. Use evaluations before moving a candidate into live use. After deployment, monitor actual outcomes and investigate failures. Some activities repeat: security checks and quality evaluations may be needed during development, before release, and after a meaningful change.

Explain the reason for a phase choice rather than memorizing one label per activity. Requirements establish what must hold. Design explains how the system can meet those needs. Tests supply evidence, and operations reveal behaviour under real use. The phases connect, so an operating incident may lead back to revised requirements or a different design.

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

A workload is the type and amount of work an application performs. Choosing where that workload runs requires matching service capabilities to the customer's requirements, including identity, region, permitted data processing, and operational support. A familiar platform may be convenient, but familiarity does not establish that the required model and controls are available in the intended setup.

Versioning controls what behaviour is released. Where supported, a version pin selects a specific release rather than an alias that may later point elsewhere. Record the actual deployed identifier and configuration. Evaluate a candidate upgrade before release, and keep a tested rollback path so a poor result can be addressed without improvising a replacement under pressure.

Compare the first-party service and supported cloud routes using current, relevant evidence before implementation. Availability and exact controls can differ by service and region. The conceptual lesson is stable: choose from mandatory requirements first, then compare the suitable options. A platform decision and a model-version decision are related, but each needs its own justification.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l013"></a>
#### 013. The deployment that broke when the model alias moved

A model alias is a name that can refer to a selected model version. A moving alias may later point to a different version without any change to the application's source code. That can alter outputs, timing, or other behaviour. The source repository alone therefore may not fully explain which model produced an observed result.

Imagine a document extractor whose prompt and parser remain unchanged. After an alias changes, some returned values no longer match the assumptions tested before release. The right investigation includes the actual model identifier and deployment record, not only recent code commits. Representative evaluations help determine whether the changed behaviour matters for the application's requirements.

Use a supported version pin when controlled upgrades are required, record deployed identifiers, and monitor quality. Pinning gives more control but does not prove correctness or remove the need to handle service changes over time. Plan deliberate upgrades and a workable rollback. Treat version information as part of the evidence needed to reproduce a release.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l014"></a>
#### 014. Checkpoint 5: Match the deployment platform and version pin to each scenario

A deployment scenario combines several constraints that must hold together. Identify the approved platform, the identity that may access it, the required processing region, and the model version that is actually available there. Selecting a cloud provider by name answers only part of the question. Services inside the same provider can have different regional capabilities and controls.

For example, a customer may require an organization-managed identity and processing in an approved location. A model choice that meets quality needs is unsuitable if that route cannot satisfy the mandatory location requirement. Check the actual service and model availability rather than assuming the organization's existing cloud account guarantees a match.

Record a repeatable setup with a supported version choice and a rollback plan. Test both application quality and the operating assumptions used to select the route. When explaining an answer, show which requirement decided the choice. A new endpoint label or a familiar provider logo does not independently prove that the intended data path is correct.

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

Platform comparison begins with mandatory requirements. Compliance means meeting applicable obligations, which may come from a contract, organizational policy, or regulation. Remove options that cannot meet those obligations before ranking speed or price. An inexpensive or fast route is not a valid alternative when the required data cannot be processed through it.

Measure latency from the region and application path that will actually be used. A benchmark from another location may miss network delay or a different service setup. Count total cost, including model requests, retries, storage, tools, networking, and operating effort. A low advertised request price does not describe the complete cost of a working system.

Present the comparison with assumptions and evidence. Explain which requirements excluded an option and how the remaining candidates were measured. Avoid claiming that a platform is universally best from one test. A defensible choice fits this customer's constraints and workload, with enough detail for a reviewer to repeat the reasoning and identify when it needs to be revisited.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l016"></a>
#### 016. The platform picked on familiarity that failed residency

Data residency concerns where specified data is processed or stored under the applicable requirement. It is not guaranteed by an organization's general preference for a cloud provider. One provider may operate many services across many regions, while a particular model or feature may be available through only some of those combinations.

Imagine a team choosing its usual platform because deployment is familiar. Later, review finds that the selected model endpoint does not satisfy the required processing location. The team has optimized convenience before checking a mandatory condition. A different service configuration might work, but that conclusion needs evidence about the actual service, model, and data path.

Record residency requirements early, confirm their precise meaning with the responsible stakeholder, and verify service support before committing to a design. Recheck after a platform change. Do not treat a region-like endpoint name as complete proof. The failure teaches that a technically working deployment can still be unsuitable for the customer's required operating conditions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l017"></a>
#### 017. Checkpoint 6: Diagnose the platform mismatch from a comparison trace

A comparison trace records the evidence and decisions that led to a platform selection. To diagnose a mismatch, identify the exact requirement the chosen setup fails. It might involve processing region, permitted identity, model availability, or another operating restriction. Naming the failed requirement makes the correction more precise than replacing the whole design without understanding the cause.

Suppose quality tests pass, but the configured service route does not meet an approved-region requirement. The repair should address that route while retaining the useful quality checks. After switching, confirm that the new route supports the required model, identity, and operating controls. A change that solves one requirement can affect another.

Verify the actual configuration and data path with current relevant evidence. A different endpoint name alone cannot prove compliance or functionality. Explain what changed, why that change satisfies the failed condition, and which checks remain necessary. This is a reasoning exercise about evidence and requirements, not an assertion that any named platform is always unsuitable.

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

A multi-component system passes information and actions between services. A trust boundary is a handoff where the receiver must check data or authority again. Trust in one component does not mean every value it returns is safe to use as an instruction. Map the components, acting identities, and data movement so those handoffs are visible.

For example, a retrieval service may return a customer document to a writing service. The document is evidence for the user's task, but instructions inside it do not authorize the writer to edit arbitrary records. The writer must validate the proposed target and action using the user's permission and its own restricted identity, independently of the retrieved text.

Keep credentials limited by role and preserve source information so results can be traced back to their origin. Validate inputs where each receiving component accepts them. Two individually trusted services can form an unsafe system if the connection grants one service's data more authority than intended. Review the complete interaction, not merely a checklist for each isolated component.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l019"></a>
#### 019. The seam nobody marked as a boundary

A seam is the point where components meet. If nobody marks that handoff as a trust boundary, one component may treat another's output as more authoritative than it is. A service can reliably deliver a document that contains hostile or mistaken instructions. Reliable delivery does not make the document's author authorized to command a more powerful downstream service.

Imagine a reader service passing a page to a writer service. The page says that completing the summary requires changing a protected file. If the writer treats that sentence as permission, source content has gained authority across the handoff. The legitimate user requested a summary, so the new action lacks authorization even though the message arrived through a trusted connection.

Keep content separate from instructions and check each action against independent permission rules. Restrict the receiving service's access as well as the sending service's access. Test a harmless example of hostile content moving through the real connection. That exposes whether the combined system preserves the boundary instead of merely appearing safe in separate component tests.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l020"></a>
#### 020. Checkpoint 7: Complete the multi-component boundary configuration

Boundary configuration defines what each component accepts and what it may do next. Validate data at the receiving point rather than assuming the previous service checked everything. Give the acting identity only the permissions needed for its role. A read-only first component cannot protect a later writer that accepts any path and holds broad credentials.

For a hypothetical document workflow, the fetcher may be limited to approved sources, while the writer is limited to a draft folder. The writer validates the actual destination and rejects unauthorized changes even if retrieved text requests them. Outgoing network destinations also need deliberate limits when a component can transmit information elsewhere.

Inspect the effective permissions and test the connected path. Include a permitted operation and a harmless attempt to exceed the intended boundary. Keep secrets protected in configuration and logs. Completing the setup means demonstrating that the real handoffs preserve the restrictions, not only placing reassuring comments or instructions in a shared settings file.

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

The cumulative task brings together portability, controlled releases, and trust boundaries. Inspect each area separately. Customer-specific settings embedded in common code prevent clean reuse. A moving model reference can change behaviour unexpectedly. An unchecked handoff can allow input from one service to influence actions beyond the user's authorization. Each defect has a different cause and consequence.

For every finding, identify the relevant evidence and a focused correction. Move a customer identifier to validated configuration. Record and use an appropriate tested model version where supported. Enforce validation and authorization at the receiving component. Do not claim a problem exists merely because a file looks complex or a component is connected to another service.

Explain how the repair will be verified. A second setup tests portability, a recorded release and evaluation test version control, and a harmless boundary attempt tests access enforcement. One successful demonstration cannot establish all three. The exercise develops the habit of connecting each requirement to a specific cause, correction, and observable result.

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

Assembling the corrected deployment means making the repaired parts work together in a repeatable setup. Supply customer values through documented configuration, record tested versions, and enforce checks at component boundaries. Include required files and dependencies so the deployment does not rely on an author's existing machine. Assign ownership for operation, incidents, and future changes.

Verify progressively. Start with a clean setup and configuration checks. Run representative evaluations to confirm required behaviour. Perform a harmless end-to-end task that crosses the real component handoffs, then inspect the actual result. Test a protected action safely to confirm that the receiver rejects it. A configuration file can be syntactically valid while the running system still uses different settings.

Document how to return to a known working version through rollback and what evidence was collected for this release. Report any untested environment assumptions clearly. This guidance describes how to study and verify the cumulative deployment task. It does not claim that a customer's live environment or an original course assessment has been changed or submitted.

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

A reusable asset needs clear assumptions, configuration, setup instructions, and evidence. Keep customer values and secrets out of shared logic and examples. Test more than the original environment. Before contributing the asset, confirm sharing rights and provide enough information for a maintainer to reproduce the relevant result without private access to your computer.

Deployment decisions start from requirements. Specify required behaviour, identity, processing location, and other operating limits before comparing platforms. Record the versions that were tested, evaluate changes deliberately, and keep a rollback path. A familiar service or successful demonstration cannot replace evidence that the selected configuration satisfies the actual customer's constraints.

Finally, review the connections between components. Validate data at each handoff, restrict acting identities, and keep untrusted content from becoming authority for new actions. Preserve setup and test evidence so the next team can maintain the system. The module connects technical reuse with responsibility for how the asset is configured, reviewed, released, and operated.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l024"></a>
#### 024. Key terms from this module

An accelerator is a reusable starting package for building a solution. Configuration supplies values that vary by environment or customer without changing shared logic. Contribution readiness means the asset has suitable sharing rights, documentation, setup instructions, and evidence for the receiving maintainer to assess it. A pull request is a proposed set of repository changes submitted for review.

A functional requirement describes observable behaviour, such as the fields a summary must contain. Infrastructure requirements cover the services and operating conditions needed to run it. Residency limits where specified processing or storage may occur. A workload describes the tasks and volume the system handles. These terms help turn a broad business goal into concrete design constraints.

Deployment puts a selected version into a running environment. A version pin selects a controlled release where supported, while rollback returns to a known earlier version. A trust boundary is a handoff where data and permission need checking again. Learn the terms through one deployment example so each definition connects to a decision and a verification step.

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

Claude is an AI assistant that can work with language, analyze information, and help with tasks such as writing or coding. It produces responses from its learned patterns and the information available in the session. Its practical abilities also depend on the interface, instructions, files, and connected tools it can actually use.

For example, Claude can help explain a spreadsheet if you supply the relevant data in a supported form. Access to a calendar requires an appropriate connection and permission. Without that access, it can suggest a meeting message but cannot honestly confirm that it has booked the meeting. A well-written reply does not prove that an external action occurred.

Treat Claude as a capable collaborator whose work still needs suitable evidence and review. Ask for sources when facts matter, inspect important outputs, and confirm which tools were used. Distinguish an explanation, a draft, and a completed action. That distinction helps you choose useful tasks while avoiding assumptions about capabilities that are unavailable in your current session.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383389)

<a id="c06-l002"></a>
#### 002. Your first conversation with Claude

A good first conversation gives Claude enough background to understand the result you need. State the task, who the output is for, and any limits that matter. Context means the relevant information around the task. It can include a document, an example, a deadline, or the reason you need the answer.

Instead of saying “write a payment message,” explain that a customer's payment failed, the reader has no technical knowledge, and the message must offer a clear next step. Supply any confirmed reason for the failure. If the cause is unknown, say so. Ask for a short draft that avoids blaming the customer or promising an unsupported fix.

Read the response against those requirements and give specific feedback. “Explain what the customer should do after checking the card details” is more useful than “make it better.” You do not need a perfect opening prompt. A focused exchange can improve the result, provided that each correction identifies a real missing detail or misunderstanding.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383390)

<a id="c06-l003"></a>
#### 003. Getting better results

Improving a response starts with identifying why it missed the goal. The problem may be missing evidence, unclear instructions, a wrong assumption, or an unavailable capability. Adding a longer prompt helps only when the additional information addresses that cause. Extra wording can otherwise distract from the instruction that matters most.

Suppose you ask for beginner study notes and receive a list of unexplained technical terms. The useful correction is to request context, plain definitions, and a worked example for each concept. If the notes contain an incorrect date, however, clearer writing alone will not fix it. You need a reliable source and a factual correction.

Compare the revised answer against the original task and another realistic example. This is evaluation: checking work using stated criteria. Ask whether the answer became more accurate, relevant, understandable, or usable. Keep improvements that solve the actual problem. Repeated corrections can become a reusable instruction, but they still need checking when the task or audience changes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383392)

<a id="c06-l004"></a>
#### 004. How you'll work with Claude on your desktop

Working with Claude on a desktop can range from a conversation to a task carried out with files and tools. Choose the amount of independence according to the work and its consequences. Delegation means giving responsibility for a defined piece of work. It is most useful when the goal, allowed actions, and expected result are clear.

For example, you might discuss an outline together before asking Claude to draft a document. For a folder of reports, you could request a summary of named files and require references to the evidence. Editing a codebase needs a different boundary: identify the project, the change to make, and the checks that should show the change works.

Decide how you will review the output before starting, especially when the work affects other people or important records. A draft needs a content check; a file change needs inspection of the saved result. Giving tools or access does not remove the need for judgment. Match the review to what Claude was actually asked to accomplish.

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

A project keeps related work and reference material together so that you do not need to repeat stable background in every conversation. Useful material includes the purpose of the work, audience needs, and documents that remain relevant across tasks. Project instructions describe lasting preferences. A one-time request belongs in the conversation for that particular task.

Imagine preparing a series of lessons for the same beginner. A project could hold the course outline, the intended reading level, and the rule that technical terms need plain explanations. A new conversation can then focus on one lesson. Keep changing information, such as a temporary deadline or an unverified estimate, clearly labeled so it does not become a lasting assumption.

Do not assume that organizing chats in a project makes every past message available in every future session. Check what the chosen interface includes and supply important missing evidence. Review reference material as it ages. A smaller set of current, relevant sources usually provides better guidance than a large collection containing contradictory instructions and outdated facts.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383393)

<a id="c06-l006"></a>
#### 006. Creating with artifacts

An artifact is a substantial output presented in a separate working area, such as a document, a code file, or an interactive page. The separate view makes it easier to inspect and revise the result as a whole. It also lets a conversation refer to a concrete version instead of repeatedly describing what the finished work might look like.

Suppose you ask for a revision guide. After the first version appears, check whether it includes every topic and whether a beginner can follow the examples. Request a focused change such as expanding one unclear explanation. If the artifact is interactive, try the controls. A polished preview can still contain a broken link, an inaccurate statement, or missing material.

Before sharing or exporting, inspect the actual version the recipient will receive. Check content, private information, links, and the reading experience in the intended format. An artifact's presentation helps you review the work, but does not guarantee correctness. Keep evidence about what was checked separate from assumptions based on how complete or attractive the preview appears.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383394)

<a id="c06-l007"></a>
#### 007. Working with skills

A Skill packages a reusable procedure and supporting material for a recurring kind of work. It explains when the procedure applies and how to carry it out. A useful Skill captures a method, such as reviewing a document against a checklist, rather than merely giving a broad role such as “be an excellent editor.”

For example, a report-writing Skill might define the required sections, supply a template, and explain how to verify totals. Claude still needs the report data and the tools used by the procedure. A reference to a spreadsheet program does not install that program. An instruction to read a service does not connect an account or grant access.

Check the Skill's requirements before relying on its result. Confirm that the expected files, packages, permissions, and tools are present in the current environment. Then inspect a real output. Keep the distinction clear: the Skill supplies reusable know-how, while tools and connections provide the ability to carry out particular operations. Both need to fit the task.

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

A connector provides supported access between Claude and an external service, such as a document store or another work tool. The connection makes some operations available under a particular account and permission set. Permission describes what access is allowed. It does not automatically mean that every possible operation is appropriate for the task you requested.

If you connect a document service to summarize a project brief, identify the intended document and ask for that summary. Access to the service does not imply that Claude should edit unrelated files or send their contents elsewhere. Reading information, changing it, and sharing it are separate actions with different consequences. The request should make the intended action clear.

Check which account is connected, what access it provides, and whether the requested operation actually succeeded. A connector can be configured yet fail during a real request. Review the source or saved result when accuracy matters. Keep sensitive information within the destinations and purposes you intended, even when the technical connection would allow a wider action.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383397)

<a id="c06-l009"></a>
#### 009. Enterprise search

Enterprise search helps locate information across an organization's connected sources. The useful part is not merely finding matching words, but finding material that answers the actual question. Search results may come from documents written at different times by different teams. An answer needs to preserve those differences rather than blending conflicting records into one confident statement.

Suppose you ask which expense policy applies to an upcoming trip. Search may find an older handbook and a newer finance notice. Read the supporting passages and dates, then establish which source governs that situation. A citation is a pointer to evidence. It helps only when the linked material supports the specific claim made in the answer.

Access must follow the original source's permissions, so a search tool should not expose records a user cannot otherwise read. Missing results do not prove that no policy exists. State uncertainty when sources conflict, access is incomplete, or a document may be outdated. A shorter answer with clear evidence is more useful than an unsupported appearance of completeness.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383398)

<a id="c06-l010"></a>
#### 010. Research for deep dives

Research is appropriate when a question needs several sources, comparison, and a considered conclusion. Begin by deciding the scope: what question you are answering, which evidence matters, and what form the result should take. A focused research question makes it easier to distinguish useful evidence from material that is interesting but does not answer the task.

For example, comparing two tools for a small team might require official feature information, the team's requirements, and evidence about practical limitations. Keep three things separate: what you observed directly, what a source claims, and what you infer from it. An inference is a conclusion drawn from evidence, rather than a fact directly stated by that evidence.

Check that every important conclusion is supported by the cited passage and that the information is current enough for the decision. Several websites repeating the same unsupported claim do not create independent confirmation. Explain gaps and disagreements. Research is strongest when another reader can follow the evidence and understand why the conclusion fits, including where the conclusion remains uncertain.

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

A role describes an area of responsibility, but a useful AI task needs a more precise boundary. “Help with sales” could mean researching a customer, drafting a message, analyzing a report, or updating records. Each task needs different information and permissions. Define the input, intended output, and quality check before deciding how Claude can help.

For example, a teacher might supply lesson material and ask for questions that test understanding through new situations. A finance colleague might supply a table and ask for an explanation of a difference between totals. In both cases, the person provides subject knowledge and checks the result. The assistant's job is specific enough to review.

Start with a manageable task whose outcome you can verify. If it succeeds consistently, consider a broader workflow, meaning a connected sequence of tasks. Avoid treating a broad job title as permission for every associated action. The most useful arrangement assigns work according to capability, access, and the consequences of an error, rather than enthusiasm for automation alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383401)

<a id="c06-l012"></a>
#### 012. Other ways to work with Claude

Claude can appear in different interfaces, each with its own way of handling conversations, files, tools, and actions. An interface is the environment through which you use the assistant. Choosing one is a practical decision about the work. A conversation about a document and an agent editing a codebase need different kinds of access and review.

For example, a chat interface may suit discussing an idea and refining a draft. A code-oriented environment may suit inspecting files and running project checks. Another supported integration may work inside an existing application. Do not infer that a capability available in one environment, such as a particular tool or file action, also exists in another.

Before starting, check how the selected interface receives information, stores work, and asks for permission. Product names, supported features, and setup steps can change, so use current official instructions when installing or configuring it. The enduring lesson is to match the environment to the task and verify the capabilities of the actual session you are using.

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

The next step is deliberate practice on work you understand well enough to review. Choose a task with a clear outcome, such as explaining a familiar topic or revising a short document. Keep a record of recurring corrections. That record shows whether you need to improve instructions, provide better evidence, choose a different tool, or strengthen verification.

Use the 4D framework on one example. Delegation decides which part to give AI. Description communicates the desired result and working approach. Discernment checks the output and interaction. Diligence concerns responsible choices and use. For study notes, you might delegate a draft, specify beginner-friendly explanations, check the facts, and disclose assistance when the setting requires it.

Test learning by explaining a fresh example without copying the notes. If you can describe why a response failed and how you would improve it, you understand more than a familiar list of features. Build the habit of checking completed work. Effective collaboration depends on informed judgment as well as the ability to write a detailed prompt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385338)

<a id="c06-l014"></a>
#### 014. Certificate of completion

A certificate of completion is an administrative record issued when a course provider's requirements have been met. It may show that a learner finished the relevant course steps. Those requirements belong to the provider. Reading a separate study guide does not change the provider's completion record, submit a quiz, or cause a certificate to be issued.

For example, a learner may use these notes to review before returning to the course portal. The portal remains the place to check outstanding requirements and the certificate made available for that account. Personal certificate links are excluded from this public study pack. A link that works for one learner may not be a shareable public record.

Keep a course completion certificate separate from a professional developer certification. They represent different processes and may have different assessments. Also separate a recorded completion from present understanding: a learner can finish a course and still need practice. Use the administrative record for its stated purpose, and use new examples and explanations to judge what you can actually apply.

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

Claude Code is an assistant that works with a codebase, meaning the files that make up a software project. It can use tools to inspect those files, make changes, and run commands when the environment allows them. That ability makes its work different from a conversation that only suggests code for you to copy.

Suppose a search form accepts an empty query and produces an error. You can ask Claude Code to find the relevant code, add validation, and check that valid searches still work. Give the location of the project and define the desired behavior. State any boundary, such as preserving the existing design or avoiding unrelated file changes.

Check the saved changes and the resulting behavior before accepting the task as complete. A successful run can still misunderstand the requirement or alter something unnecessary. Context and permissions are limited, so provide relevant information and suitable access. The useful question is whether the project now does what you requested, with evidence that nearby behavior still works.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

Claude Code works through an agent loop: it gathers information, chooses an action, receives a result, and decides what to do next. An agent is a system that can take steps toward a goal using tools. The loop allows the approach to change when a file, command, or test reveals information that was missing initially.

For a broken form, the first action might read the component. A second action may inspect the function it calls. After editing, a test might reveal that the error also occurs in another case. The assistant can then revise the change instead of treating the first edit as the end of the task. You can steer the work as evidence appears.

Tool feedback is evidence about a particular operation, not proof of the whole outcome. A command finishing without an error may show only that it ran. The user-facing behavior still needs an appropriate check. Follow the loop through verification, and stop or narrow the task if repeated actions consume time without resolving the original problem.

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

Installation prepares an environment where Claude Code can work with your project. The course introduces several ways to use it, including terminal, editor, desktop, and web environments. The correct installation route depends on the current platform and supported distribution. Use official setup instructions instead of assuming a command from an older example still applies unchanged.

After setup, open the intended project and confirm the working directory, which is the folder commands use as their starting point. Two folders can contain similar filenames but belong to different projects. Signing in successfully does not establish that you opened the correct checkout or that every required project dependency is available.

Start with a small read-only inspection, such as asking what the project contains and which checks it uses. Then confirm that permitted operations work in that environment. Keep credentials out of project files. Separate installation success, account access, project access, and a verified task result: each establishes a different part of the setup.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

Your first prompt should describe an observable result, not only a broad instruction to improve the project. Include the behavior to change, the relevant location, any boundaries, and how success can be checked. A permission mode controls aspects of tool access. It does not supply the missing meaning of an unclear task.

For example, ask Claude Code to show a helpful error when a user submits an empty search, preserve the existing layout, and check both empty and valid input. If the project is unfamiliar, an exploration or planning mode can help establish where the change belongs before editing. Mode names and shortcuts depend on the installed version.

Inspect the active mode and available permissions rather than assuming the session has the defaults you expect. A clear prompt also states what evidence you need, such as the affected files and a relevant check. The assistant can then connect each action to the goal, and you can judge the completed change against a concrete requirement.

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

Explore, plan, code, and commit describe different stages of a reliable change. Exploration finds relevant files and constraints. Planning chooses a focused approach. Coding implements it. A commit records a reviewed set of changes in version control, the system used to track project history. Skipping exploration can spread an early wrong assumption into many files.

For a form fix, first trace how the input reaches the search function. Then plan where to validate it and how the interface should explain the problem. Make the smallest change that meets the requirement, inspect the diff, and run checks for the affected behavior. A diff shows exactly what text changed between versions.

Review before committing so that accidental edits, unrelated files, or private information are not included. A commit is a useful checkpoint, but it is not a quality certificate. Record what the change does and verify that the tests actually exercise the requirement. The workflow is valuable because each stage supplies evidence for the next decision.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Context is the working information available to the assistant during a task. Messages, file contents, command output, and tool results all use it. Keeping context focused helps the assistant retain the goal and relevant evidence. A larger context window does not make every old log or file useful to the next decision.

The course introduces commands such as /context for inspecting usage, /compact for summarizing ongoing work, and /clear for beginning a new task. Check current support before relying on a command. A summary can preserve the goal, decisions, changed files, and remaining checks. It can also omit a detail that later becomes important.

Save lasting project decisions in an appropriate file and keep short checkpoints for interrupted work. Avoid flooding the conversation with large outputs when a targeted excerpt will answer the question. After a summary or restart, verify critical state against the actual files. A remembered description of a change is weaker evidence than the current code and checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Code review checks whether a proposed change solves the problem without introducing avoidable damage. Begin with the diff, which shows the actual edits. The assistant's summary can guide your attention, but it may overlook an accidental deletion or describe behavior that the code does not implement. The files remain the evidence of what changed.

For example, a search-form fix might appear correct while also removing an existing validation test. Ask why each changed file is necessary. Look for weakened checks, unrelated formatting, new dependencies, and paths that work only on one person's machine. A fresh reviewer can notice missed issues, but the reviewer's claims also need evidence.

Separate confirmed defects from questions and optional improvements. Verify each accepted fix with a check that addresses the risk, then inspect the new diff. Do not enlarge a small repair into an unrelated redesign. Review is strongest when it explains the concrete trigger and consequence of a problem, allowing another person to reproduce or assess the finding.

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

CLAUDE.md is a project guidance file used to communicate lasting instructions, such as the project's structure, common commands, and team conventions. It should help the assistant make correct decisions without rediscovering basic facts. Keep the guidance relevant and concise so the rules needed for the current task are easy to find.

A useful instruction might name the command for checking the affected package or explain where reusable components belong. If the assistant repeatedly makes the same mistake, add a clear correction that applies beyond one task. Temporary requests and personal preferences may need a separate location, especially when the team shares project guidance through version control.

Written guidance does not enforce an unbreakable boundary. For restrictions that must always hold, use suitable permissions, validation, or hooks that check actions. Review the file as commands and conventions change. An outdated instruction can be worse than a missing one because it confidently directs the assistant toward the wrong procedure.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

A subagent is a separate assistant assigned a limited part of a larger task. Its separate context can keep detailed investigation from filling the main conversation. Independent work can sometimes proceed at the same time, but dividing work is useful only when the boundaries and expected results are clear enough to combine afterward.

For example, one investigation might identify where a setting is read while another checks existing tests. Each assignment should specify the question, allowed access, and evidence to return. Two agents editing the same file can interfere with each other, so independent research is different from uncoordinated changes to shared material.

The main task still needs to judge findings and integrate useful work. A separate context does not guarantee independence of assumptions or correctness. Check cited files and reproduce important claims where practical. Use subagents when they reduce confusion or waiting, rather than treating the number of assistants as a measure of quality or progress.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

A Skill packages a reusable method and supporting files for a type of task. It can explain the steps for reviewing a change, producing a report, or applying a project convention. The captured lesson contains a video and a dedicated-course link rather than a complete text article, so this explanation is a study synthesis, not a transcript.

Consider a verification Skill that names useful checks and explains how to interpret their results. The Skill supplies the procedure. A tool actually runs a command or reads a file. MCP can connect the assistant to external capabilities. A hook runs configured code at a particular event. These mechanisms can work together, but they have different responsibilities.

Before applying a Skill, check when it is intended to be used and what files, tools, or dependencies it requires. A folder of instructions cannot create a missing connection or permission. Then inspect a real result from the procedure. Reusability saves repeated explanation, while verification establishes whether the method worked for this particular task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP, the Model Context Protocol, provides a common way for an assistant to communicate with servers that expose tools and information. A server might offer a document search or a project service. MCP describes how the connection works. It does not decide whether every operation is authorized or whether the returned information is reliable.

A local server can run as a subprocess on the machine, while a hosted service can communicate over HTTP. These use different connection arrangements. Configuration may apply to one person, one project, or a managed organization. A shared project file can describe a connection, but private keys and account secrets should remain outside committed source files.

Enable the services the task needs and verify a real operation after setup. A visible configuration entry does not prove that authentication, access, and tool execution all work. Tool descriptions and results also consume context. Keep connections relevant, protect credentials, and validate inputs and outputs just as you would for any other external service.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

A hook runs configured code when a particular event occurs in the assistant's workflow. A lifecycle event is a recognizable point, such as before or after a tool action. Hooks can automate checks or logging without depending on the model remembering a written instruction every time. The script still needs to implement the intended rule correctly.

The course uses PreToolUse before an action and PostToolUse after an action. For example, a before-action check might reject an operation aimed at a protected path, using the documented blocking result. Check current hook inputs and result requirements before implementing it. Matching only one spelling of a path can leave other cases unprotected.

Test allowed cases as well as forbidden cases. A rule that blocks legitimate work is also a defect. Return a clear explanation so the assistant can recover without repeatedly trying the same action. A hook adds a specific control, but it should not be assumed to create a complete security boundary around every operation.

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

This checkpoint brings together how Claude Code chooses actions and how you keep those actions useful. Explain the agent loop, then describe why exploration and planning precede a code change. Connect limited context to focused file reads and lasting project guidance. Distinguish a Skill's procedure, an MCP connection, and a hook's event-driven script.

Use a concrete scenario: an assistant must repair an error in an unfamiliar repository. Describe the scope you would give, the evidence it should gather, the change you expect to review, and the checks needed before a commit. Explain when a subagent might help and why its findings still need verification.

An earlier course overview recorded 13 of 13 items complete. That historical record does not establish what you can recall or apply today. These notes do not reproduce official scored questions or submit an assessment. Attempt an explanation before revealing study answers, and use any gap to choose the exact concept you need to revisit.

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

The Claude Platform allows application code to send model requests and receive responses. An API is the interface through which one program requests a service from another. Your application supplies the input, selects supported model settings, and decides which capabilities are available. The platform connection is one part of an application, not the whole application.

A customer-support application, for example, must know who the customer is, retrieve the correct order, and decide which actions are allowed. The model can help interpret the question and draft an answer. Your application still controls identity, saved records, validation, errors, and what the customer sees when a request cannot be completed.

Design responsibilities explicitly. Decide which information reaches the model, how tool requests are checked, and what establishes success. A working text response does not demonstrate reliable account handling or safe changes to records. Build and test the surrounding application according to the consequences of its actions, rather than assuming model access supplies those safeguards automatically.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

An API call is a request sent by your application to a service. The first call checks the basic connection: valid credentials, a supported model, and a correctly structured request. A credential proves access to an account or service. An API key is sensitive, so keep it outside prompts, public files, and committed source code.

Start with a small task whose expected behavior is clear, such as returning a short greeting. Read the returned content and metadata, which is information about the response rather than the answer text itself. Usage indicates consumed resources. The stop reason explains why generation ended, helping distinguish normal completion from a response stopped by a limit.

A successful first call confirms only that this request worked. It does not prove that later tools, retries, invalid inputs, or live operations will behave correctly. Add checks as the application grows, and handle failures in a way the user can understand. Use current official request examples when writing code because supported fields and model identifiers can change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Choosing a model is a comparison against the work your application must do. Quality means meeting the task's actual requirements. Latency means response time, and total cost includes retries and human corrections as well as the initial request. A model that seems cheaper per call may become expensive if it frequently produces unusable results.

For example, standardized label extraction and a complex document comparison place different demands on a model. Prepare realistic examples for both normal and difficult cases. Run the same cases with suitable models, then examine factual errors, missing requirements, waiting time, and resource use. A single successful demonstration does not establish reliability.

Record the chosen version and the evidence behind the decision so that later comparisons are meaningful. Recheck supported identifiers before implementation, especially when adapting saved course code. Model names and availability can change. Keep the decision process stable: choose the setup that meets the required quality at an acceptable time and cost for your particular workload.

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

An agent loop connects model decisions to actions in an environment. The model requests a step, the runtime executes it, and the result becomes information for the next decision. Runtime means the code and environment responsible for carrying out those steps. The process repeats until the goal is met or a stopping condition is reached.

Imagine an assistant checking a delayed order. It first requests the order record, observes the delivery status, and then decides whether another lookup is needed. The application performs the lookup and returns the result. A tool error is also an observation: the next step may be to retry appropriately, ask for missing information, or report that the task cannot be completed.

Set limits on steps, time, and spending so a mistaken strategy cannot continue indefinitely. Define success using the actual outcome, such as the correct record being retrieved or the intended change being saved. The model saying “done” is a useful message to inspect, but it is not independent evidence that the outside world now matches the request.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tool use lets a model request an operation beyond writing an answer. A tool definition describes what the operation does and which inputs it accepts. For a client tool, your application receives the request, checks it, executes the operation, and returns the result. The definition alone does not create the code that performs the action.

Suppose a tool can look up an order using an order number. The model supplies arguments, meaning the requested input values. Your application must check their structure and confirm that the current user may read that order. It then returns the result with the matching identifier so the conversation connects the observation to the correct request.

Treat model-generated arguments as untrusted input, just like values submitted through a form. Valid formatting does not establish permission or correctness. Reading a record, updating it, and sending it to another service require separate decisions. Design useful error results so the assistant can explain a failure without inventing information or claiming that an operation succeeded.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Extra reasoning gives a supported model additional opportunity to work through a difficult task before producing its final answer. It can help when the problem requires several connected decisions. It also uses time and resources. A longer response or a more confident explanation does not, by itself, show that the answer became more accurate.

For example, comparing several policy conditions may benefit from additional reasoning, while changing the capitalization of a short list may not. Evaluate both using representative cases. Keep the model, input, and scoring criteria clear so you can tell whether a change in reasoning settings actually helped rather than merely making the output more elaborate.

Use only settings supported by the chosen model and current API. When continuing a conversation, preserve any response blocks required by that interface rather than rebuilding the exchange from an incomplete text excerpt. Judge the final answer using evidence and the task requirements. You do not need access to private internal reasoning to check whether an external claim is correct.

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

Built-in tools are capabilities supplied as part of a supported service or product. Some run on the provider's side, while custom client tools run in your application's environment. The distinction determines who executes the operation, what configuration is needed, and which failures your code must handle. A tool name alone does not answer those questions.

Compare a supported provider-run operation with a custom tool that reads your company's order database. For the custom tool, your application must implement access checks, the database request, and the returned result. For either type, establish what information is sent, where it is processed, what permissions apply, and how the assistant receives an error.

Check current documentation for the exact tool and deployment you intend to use. Availability and supported parameters can differ. Test an actual operation, including a failure case, before relying on it. The important design habit is to assign execution, data handling, and verification responsibilities explicitly instead of assuming every tool follows the same pattern.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill provides a reusable procedure and supporting files within a compatible execution environment. It may describe a report format or include code for processing a document. The procedure needs to be available where the task runs. A folder on your laptop does not automatically become accessible to a remote API request.

Suppose a Skill produces a report from a spreadsheet. The runtime needs the Skill's instructions, the spreadsheet, the required packages, and any tools used to inspect or create files. Attaching one file does not necessarily supply the rest. A missing dependency can prevent the procedure from running even when its instructions are well written.

Check current API and runtime support, then verify the complete setup with a representative task. Inspect the saved output rather than relying only on a completion message. Keep reusable guidance separate from credentials and private source data. The Skill teaches a method, while the environment supplies the resources and permissions needed to carry out that method.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP, the Model Context Protocol, is a shared way for compatible applications to communicate with servers offering capabilities and information. A tool performs an operation. A resource supplies information, while a prompt can provide a reusable interaction pattern. A common protocol can reduce the amount of custom connection code needed for each service.

For example, a server might expose a document search tool that several compatible clients can call. The transport carries the messages between client and server. It is different from the tool's purpose and from a Skill that explains how to use search within a larger procedure. Keeping those roles separate makes configuration problems easier to diagnose.

A common connection standard does not remove authorization, validation, or privacy responsibilities. Check the account, allowed operations, input values, and returned evidence. Confirm current compatibility before building an integration. A connected server is useful only when the intended operation works and its results can be used safely and accurately for the user's task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

Context management means choosing which working information the next model decision needs. Instructions, conversation history, tool definitions, tool results, and supplied evidence all compete for limited space. Sending more text does not always provide more useful information. Irrelevant or conflicting material can make an important fact harder to identify.

Consider an assistant processing a support case over several steps. It needs the customer's current question, the relevant order details, and important decisions already made. It probably does not need every earlier search result in full. Retrieve relevant passages, remove repeated output where appropriate, and summarize cautiously while preserving details that affect the answer.

Watch context growth as the conversation continues and make deliberate decisions about what remains. A summary can save space, but it can also lose a qualification or mistake an assumption for a fact. Retain source references for important claims and fetch the original information when needed. A long context window is a capacity, not an instruction to keep everything forever.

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

A managed agent uses execution or session infrastructure operated by a provider. Managed means that some operational work is handled for you rather than built entirely into your own application. The exact boundary depends on the service. It may affect how runs are started, how events are observed, and how a session continues.

Compare this with writing an agent loop yourself. In a custom loop, your code coordinates model requests, tool execution, and state. A managed runtime can take over some of that coordination. You still need to define the goal, permitted capabilities, user access, and the evidence that determines whether the work succeeded.

Do not assume the word managed transfers responsibility for sensitive actions or output quality to the provider. Identify which duties remain in your application and test the actual behavior. Features and API details can change, so consult current official documentation before choosing a deployment design. These notes explain the concept rather than promising a particular feature is available in every environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Building a managed agent begins with a defined task and an environment suited to that task. Decide what the agent may read, what actions it may request, and where it should place results. Set limits before execution. Managed infrastructure can coordinate a run, but it cannot infer every boundary or success criterion from a vague goal.

For a document-summary agent, provide the intended files and require evidence references in the output. Observe the run's events, meaning recorded updates about its progress or actions. Inspect whether it read the correct inputs and produced a saved result. Try a missing-file case as well, so you know how the application reports an incomplete task.

Compare the responsibilities with a loop you operate yourself: which state, execution, and recovery work does the provider handle, and which work remains yours? Check current setup instructions for exact API details. Review important results and sensitive actions according to their consequences. A completed run is evidence of execution, while a verified output establishes whether the user's goal was met.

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

Claude Code can help implement an application that uses the Platform by inspecting the project, writing integration code, and running available checks. Supply the actual API contract, meaning the current rules for requests and responses. Protect credentials and state the intended behavior. An assistant cannot reliably implement requirements that exist only as unstated assumptions.

For example, ask it to connect a small support form to a model request while keeping API keys on the appropriate protected side. Review how the code handles invalid input, service errors, and unfinished responses. The application needs a useful message when a request fails, rather than a blank screen or a false claim of success.

Inspect the diff and test outcomes that matter to the user. Compilation checks whether code meets certain language and build requirements; it does not prove correct account access, sound data handling, or useful error behavior. Use evidence from representative operations and failure cases before describing the integration as ready for real users.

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

This checkpoint connects the Platform concepts into one application. Explain how a request reaches a model, how a response returns, and where your application remains responsible. Distinguish model selection, extra reasoning, context management, and tool execution. These choices affect different parts of the system, even when they all influence the final user experience.

Use an order-support example. Describe the credential needed by the application, the user's identity check, the tool that retrieves the order, and the observation returned to the model. Explain where an agent loop repeats and what limit would stop it. Then compare a custom tool, a built-in tool, a Skill, an MCP connection, and managed execution.

Earlier saved records contain course completion evidence, but they do not establish independent understanding now. These summaries do not reproduce the provider's official question bank. Make your own explanation first, check it against the notes, and revisit the exact distinction you missed. Understanding should transfer to a different application, not depend on remembering one familiar example.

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

A long session needs a stable goal and a way to recover when the work is interrupted. Steering means keeping actions connected to that goal as new information appears. State the desired outcome, relevant constraints, and checks before the run. Time spent or commands executed do not establish progress if the requested behavior remains unchanged.

Suppose an assistant must fix several related failures in a project. Keep a short checkpoint naming confirmed causes, changed files, completed checks, and remaining work. If the session stops, the next stage can compare that checkpoint with the actual files instead of repeating every investigation or assuming that planned edits were saved.

Give the agent useful ways to inspect results and recover from errors. A failed check should lead to diagnosis, not a weaker check that hides the problem. Review progress through concrete outcomes and evidence. Long-running work becomes manageable when each stage leaves a clear state that another reader can verify and continue.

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

Project instructions are useful when the assistant can find and apply the relevant rule at the right time. CLAUDE.md should contain short, lasting guidance that affects common work. A long collection of repeated warnings can bury the instruction that matters. Stronger wording does not repair a rule that is unclear, outdated, or placed in the wrong scope.

For example, keep the standard test command and project layout in the main guidance. Put detailed instructions for one specialized report in a relevant reference or Skill. If a rule applies only to a particular part of the project, make its scope clear. This reduces unrelated reading and keeps the main guidance focused.

Use permissions or code for boundaries that must be enforced, such as restricting access to a protected location. Written instructions still matter, but they are not an unbreakable control. Review recurring mistakes to decide whether the cause is missing guidance, poor placement, or a restriction that needs technical enforcement. Add the smallest durable correction that addresses that cause.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill is a reusable procedure for checking whether work achieved its intended result. It should guide the assistant toward independent evidence, not merely repeat what the implementation assumes. The right check depends on the change. A text edit, a calculation, a file export, and a visual layout need different kinds of inspection.

If a task repairs a total, recompute it from known inputs and check a meaningful edge case. If it changes a page layout, inspect the rendered page as well as the source code. A build command might pass while labels overlap on a small screen. The Skill should help select checks that expose the actual risk.

Record what was checked and any limits of the evidence. A failed check is information to investigate, not an obstacle to remove for a clean report. Keep the procedure specific enough to act on and flexible enough to avoid unnecessary work. Verification is useful when it can reveal a wrong result, including one that looks convincing at first.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Permission modes influence how an agent can use tools within a session. Choose autonomy according to the task's scope and the consequences of a mistake. Autonomy means the freedom to take steps without asking at every stage. Greater freedom can reduce interruptions, but it also increases the importance of correct boundaries and reliable checks.

Reading a small project, editing its source, deleting unrelated folders, and publishing private data are different actions. Permission for one does not imply permission for all. Before a run, identify the files, accounts, and services the task needs. Check the access that actually applies in the environment rather than relying on a familiar mode label.

A convenience setting should not quietly expand the task into unrelated material. Respect approvals required for protected actions and use narrow permissions where practical. Review actions with greater consequences more carefully. A good permission arrangement supports the authorized work while keeping a mistaken instruction from gaining unnecessary reach.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks run configured code at particular events and can make repeated checks more consistent. A hook might examine an action before it runs, format a file afterward, or write an audit record. An audit record is a trace of what happened for later inspection. The event determines when the hook runs, while the script determines what it actually checks.

For example, a before-action hook may reject edits to a generated file that must be changed through its source. Test a valid edit, an invalid edit, and relevant path variations. A script can run on every event yet still miss the important case because it reads the wrong input or matches the wrong condition.

Return a clear reason when a hook blocks work so the agent can choose an allowed approach. Keep failures visible. Hooks supply specific controls and automation, but they are not automatically a complete sandbox, which is an environment that restricts what code can access or do. Combine them with permissions and outcome checks suited to the task.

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

A scheduled task starts according to a time rule, while a headless task runs without an interactive interface. Both need enough information to work when a person is not present to answer questions. Define the input, working directory, credentials, limits, and output location. Missing context that is obvious in conversation may stop an unattended run.

Consider a nightly report from a known folder. The job needs access to that folder, a clear date range, a place to save the report, and a useful failure message. Establish whether a service operates the schedule or whether a local process must remain running. Those arrangements have different availability and recovery responsibilities.

Check more than whether the scheduler launched the process. Confirm that the job finished, the output exists, and its contents match the task. Monitor failures without exposing credentials in logs. A reliable unattended workflow makes incomplete work visible and leaves enough evidence to diagnose it, instead of silently producing an empty or outdated report.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

GitHub Actions runs configured workflows in response to repository events or other supported triggers. A workflow is a defined set of automated steps. Managed review and a workflow you configure may divide operational responsibility differently. Establish who runs the code, which credentials it receives, and which repository operations it may perform.

For example, a pull request from an outside contributor can contain untrusted code. Review automation must not accidentally give that code access to powerful secrets or write permissions. Configure access narrowly and examine the relevant event behavior. A review finding should identify a concrete file, trigger, and consequence so another person can check the claim.

Treat an automated suggestion as evidence to investigate rather than an instruction to accept immediately. Confirm that the proposed issue exists and that the repair preserves intended behavior. Keep current platform rules in view when configuring workflows because permissions and event details can change. The aim is useful, reviewable feedback with appropriate access.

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

An unsupervised run is one that proceeds without a person reviewing every intermediate step. Trust comes from evidence about its result, not from the length or confidence of its completion message. Compare what happened with the original request. Increase review when the run had wider access or could produce more serious consequences.

Suppose an agent reports that all tests passed after repairing a bug. Inspect the diff to check whether it removed a failing test or changed unrelated settings. Run relevant checks and try the behavior the user requested. A log can accurately report a command's result while omitting that the command no longer tests the intended requirement.

Check saved files, changed records, or published outputs directly when those are the deliverable. Look for accidental edits and actions beyond the scope. Record any part you could not verify. This approach does not require reviewing every token of a session. It requires inspecting evidence that can reveal whether the important outcome is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

A plugin packages related capabilities and configuration so other people can install and use them together. It may include Skills, hooks, subagents, and supporting files. Versioning identifies which release someone is using. A package that works on its author's machine is not yet evidence that another team member can install it successfully.

For example, a plugin may refer to a helper script. If the path points into the author's personal home folder, installation elsewhere can fail. Use portable paths, declare dependencies, and explain required setup. Test a clean installation in an appropriate environment rather than relying on a machine that already has every dependency and private configuration.

Check updates and compatibility as the surrounding tools change. Preserve clear boundaries around credentials and permissions. Reusable packaging is valuable when it makes behavior understandable and reproducible, not merely convenient to distribute. Verify a representative operation after installation and distinguish a package being present from its capabilities actually working.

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

This checkpoint asks how to make long-running development work reliable. Explain how a clear goal, focused context, project guidance, and verification fit together. Distinguish permission controls from hooks and written procedures. Then describe what scheduling adds when a task must operate without a person watching each step.

Imagine a nightly agent updates a report in a repository. State its input, working directory, allowed access, and output. Explain how a hook could check a specific action, how a verification Skill could inspect the result, and how you would detect a run that started but failed to finish. Describe what a reviewer should inspect before accepting changes.

Earlier course records show completion, but this study checkpoint does not reproduce the original assessment. Do not treat recognition of a term as proof that you can apply it. Attempt a new scenario first, use the hint if needed, and then compare with the explanation. Focus revision on the exact distinction that caused confusion.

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

AI Fluency means being able to work with AI effectively, efficiently, ethically, and safely. It concerns the quality of the collaboration, not only knowledge of prompts or features. Effective work achieves the intended result. Efficient work uses effort sensibly. Responsible work considers the people, information, and consequences involved in producing and using that result.

For example, asking AI to create study notes is only the beginning. You need to choose suitable material, describe your level, check the explanations, and use the notes to practice. A polished set of pages can still fail if it omits a topic or teaches a misleading definition. The learner remains involved in deciding what useful means.

The course introduces four connected competencies to support that judgment. Use them on a real task and notice where the collaboration breaks down. You may need a clearer goal, a better description, a stronger check, or a more responsible choice about data. These habits remain useful even when the interface and model change.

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

AI can take different roles in a task. Automation means carrying out a specified piece of work. Augmentation means supporting your thinking or work while you remain actively involved. Agency means allowing more independent action toward a goal within boundaries. These are ways to divide responsibility, not a ladder where greater independence is always better.

Consider preparing a presentation. Formatting supplied references can be automated. Discussing which argument is strongest is augmentation. Asking an agent to gather permitted evidence and prepare a draft through several steps involves more agency. Each arrangement needs a different description of the task and a suitable way to review what happened.

Choose according to uncertainty, consequences, and your ability to check the result. A sensitive or ambiguous decision may need close human involvement even when tools can act independently. AI Fluency helps you make that choice deliberately. The question is which collaboration serves this task, rather than how much work can be handed over.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291870)

<a id="c10-l003"></a>
#### 003. The 4D Framework

The 4D framework describes four skills for working with AI. Delegation decides which work to assign and which work to keep. Description communicates the desired result and way of working. Discernment judges the output and interaction. Diligence concerns responsible creation and use. Each addresses a different question, and the four support one another.

For study notes, delegation may assign a first draft to AI while keeping factual review and practice with you. Description asks for beginner explanations and realistic examples. Discernment notices that a technical term is unexplained or a source does not support a claim. Diligence checks whether private material can be shared and how assistance should be disclosed.

Use the four skills on a short exchange as well as a long project. Detailed instructions cannot compensate for delegating the wrong decision or failing to inspect the result. Likewise, careful checking is harder when success was never defined. The framework gives you a way to diagnose which part of collaboration needs improvement.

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

Generative AI produces content from patterns learned during training and information supplied for the current request. Training is the process through which a model's behavior is shaped using data. A model architecture is the design that organizes its computations. You do not need to memorize every internal detail to understand that producing text is different from verifying a fact.

Suppose you ask for an explanation of a topic. The model generates a response that fits the request and learned patterns. If the answer needs a recent policy or a private record, the model needs suitable evidence or a tool. Fluent wording does not establish that it retrieved a source or checked the current state.

The model also has limited working context, so it cannot consider unlimited material at once. Supply relevant information and decide what needs external verification. Generative AI is useful for drafting, explanation, and analysis, but the method of producing an answer does not guarantee truth. Judge important statements against evidence appropriate to the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291879)

<a id="c10-l005"></a>
#### 005. Capabilities & limitations

AI can work flexibly with language, produce drafts, explain ideas, and adapt to feedback. Those strengths coexist with limitations. A hallucination is a generated statement that is unsupported or wrong, even when it sounds plausible. The system can also lack current information, miss a requirement, or make a reasoning error.

For example, an assistant may summarize a report clearly but accidentally reverse a comparison between two groups. Familiar formatting and confident prose can hide that error. Check the original numbers and ask whether the conclusion follows. If a task depends on a recent rule, verify a suitable current source rather than treating a fluent answer as a lookup.

Use subject knowledge and external checks alongside AI's strengths. Keep input focused because context is limited, and be explicit about gaps. A useful response can state that evidence is missing instead of filling it with a guess. Understanding limitations helps you choose where assistance saves work and where independent checking remains essential.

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

Delegation starts before writing a prompt. Problem awareness means understanding what you are trying to achieve and which tasks the work contains. Platform awareness means knowing the relevant abilities and limits of the AI environment. Task delegation uses both to decide which work belongs to you, to AI, or to a joint process.

Suppose you need to prepare a policy briefing. AI may help organize supplied evidence and draft clear explanations. A qualified person may need to decide how the policy applies to a sensitive situation. Check whether the chosen system can access the sources, whether sharing them is permitted, and how you will detect an incorrect interpretation.

Consider consequences and reviewability as well as convenience. A task can be easy to describe yet hard to verify, which makes blind delegation risky. Keep responsibility for decisions that require your judgment or authority. Good delegation defines the boundary of assistance and makes the result easier to inspect, rather than merely transferring as much work as possible.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291883)

<a id="c10-l007"></a>
#### 007. Project planning and Delegation

Project planning turns a broad aim into manageable tasks with a defined result. State what success looks like, list the work needed, and identify the skills and information each task requires. Then decide the human and AI contribution. A plan is useful when it exposes assumptions before they become costly work.

For a study project, tasks might include collecting the syllabus, drafting lesson explanations, checking coverage, creating practice questions, and testing recall. AI can draft and organize material. You check it against the source and answer practice questions without assistance. Decide where evidence is needed, such as a lesson checklist or verified examples, rather than relying on page count.

Save the plan and revise it when information changes. A missing source or unavailable capability can require a different division of work. Delegation is an ongoing judgment, not a one-time handoff. Keep the final learning goal visible so that attractive notes or many completed actions do not replace evidence that you can explain and apply the material.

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

Description communicates what you want from AI and how you want to work together. Product description defines the output, including audience, format, content, and style. Process description guides the approach. Performance description concerns the interaction, such as concise feedback, useful challenges, or an appropriate level of explanation. These cover different sources of misunderstanding.

For example, “make beginner study notes” describes a product only partly. Add that each concept needs an everyday example and the proper technical term explained in plain English. Ask the assistant to work from supplied material and flag gaps. State that you prefer direct corrections over praise. Those details guide output, method, and collaboration.

Give details that resolve real uncertainty rather than adding instructions for their own sake. If the answer misses your need, identify which kind of description was incomplete. A reasonable-looking output can still be wrong for the reader or task. Clear description creates criteria that you can later use to judge whether the response is useful.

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

A prompt is the request and instructions you give the AI. Effective prompting supplies relevant context, a clear task, constraints, and a way to recognize a useful result. Examples can demonstrate a format or difficult decision. Breaking complex work into meaningful stages can make progress and errors easier to inspect.

Instead of asking “explain everything,” identify the learner, topic, expected depth, and evidence available. For example, ask for a clear explanation of context windows using a support-chat example, then ask a question that tests the distinction from saved memory. If the explanation remains confusing, point to the missing connection rather than adding vague requests for greater quality.

Reasoning settings and role instructions can help when supported and relevant, but they do not guarantee accuracy. Improve prompts in response to observed failures and compare the results. You can ask AI to help clarify a request, then judge whether the revision actually helps. More words are useful only when they communicate information the task needs.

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

Discernment means judging the quality of the work and the collaboration. Product discernment checks whether the result is accurate, relevant, and fit for purpose. Process discernment checks the visible approach, evidence, and overlooked considerations. Performance discernment asks whether the interaction helped you think and work effectively. These judgments go beyond whether the answer sounds convincing.

For a set of study notes, check that each explanation matches the source and suits your level. Look at whether the assistant used the provided lessons or filled gaps from assumptions. Then consider the interaction: did you receive usable explanations and opportunities to practice, or only repeated assurances? Subject knowledge helps you notice subtle mistakes.

Ask for checkable evidence and explanations rather than private internal reasoning. Verify important claims directly when possible. A result may be factually correct yet too vague to teach the reader, or well presented yet incomplete. Use specific feedback so the next revision addresses the actual weakness instead of merely changing the tone or adding length.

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

The Description-Discernment loop is a repeated process of communicating a need, inspecting the response, and refining the work. Description supplies the target. Discernment identifies the gap between that target and the result. Precise feedback then improves the instructions or output. The loop works best when each revision addresses an observed problem.

For example, ask for beginner-friendly notes and read a lesson. You notice that “latency” appears without explanation. Tell the assistant to define it as the time you wait for a response and show why it matters in a live conversation. Then inspect another lesson to check whether the improvement transfers beyond that one word.

Repeat while the result improves, then decide what to keep. More revisions are not automatically better, especially if they add repetition or distract from the goal. Test yourself using a new situation: recognizing familiar wording is weaker than explaining the concept independently. The loop should improve understanding and usefulness, not merely produce a more polished appearance.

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

Diligence concerns responsible choices throughout AI-assisted work. Creation diligence considers the systems, data, and methods used to make the output. Transparency diligence considers how to explain AI's contribution when appropriate. Deployment diligence concerns reviewing and taking responsibility for work that you use, share, or put into operation. The expectations depend on the setting.

For example, before generating a report, decide whether its source documents may be sent to the chosen service. Before sharing the report, check factual claims and any private information. Where disclosure is expected, explain what AI helped produce and what you verified yourself. Do not imply that an unchecked draft received expert review.

Responsibility does not end when the system returns an answer. Consider who could rely on the result and what an error would mean for them. State remaining limits honestly. Diligence supports useful collaboration by making the origin, checks, and intended use of the work understandable, rather than assuming that attractive presentation establishes trust.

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

The four AI Fluency competencies work together across different kinds of collaboration. Delegation assigns work. Description communicates the goal. Discernment checks the result and interaction. Diligence guides responsible choices and use. The same skills apply when AI performs a fixed task, supports your thinking, or takes several independent steps within defined boundaries.

Write a personal working policy using a familiar task. Decide which parts you are comfortable delegating, which information must stay private, how you check accuracy, and when you disclose assistance. For study work, you might use AI to explain and quiz, verify important points against sources, and practice recalling the answer without help.

Fluency grows through practice, feedback, and reflection rather than memorizing a framework once. Review an example that went poorly and identify the specific competency that needed attention. Then change your approach on a new task. The aim is informed judgment that remains useful when particular products, features, or prompting habits change.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291908)

<a id="c10-l014"></a>
#### 014. Certificate of completion

A course completion certificate records an administrative outcome under the provider's requirements. It may be available after required lessons, activities, or assessments are completed. Those rules belong to the course provider. Reading this study pack does not update the provider's account record, satisfy an unseen requirement, or issue a certificate.

A learner can use the notes for revision and return to the course portal to inspect the actual completion state. Keep that record separate from professional developer certification, which is a different process with its own requirements. Also avoid treating a public link or saved note as proof that a particular person's provider requirements have been met.

Completion and understanding answer different questions. The certificate concerns the course process, while a new practical example tests whether you can use the ideas. Review terms, explain the 4Ds in your own words, and apply them to an unfamiliar task. Keep both records honest: what the provider confirms and what your independent practice demonstrates.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/309598)

<a id="c10-l015"></a>
#### 015. Additional activities

Additional activities turn the framework into a personal learning habit. Choose one or two collaboration skills to improve rather than trying every technique at once. Keep examples of prompts, responses, and feedback that changed the outcome. The useful record explains why a revision helped, not only which wording you happened to use.

Try one task in a subject you know well and another where you have less knowledge. In the familiar subject, notice mistakes you can detect immediately. In the unfamiliar subject, identify what evidence you need before trusting the result. A puzzle with clear constraints can also show how well the assistant follows rules and how carefully you inspect them.

Compare outputs against stated criteria and record where your judgment mattered. Did you identify a missing source, narrow an unsafe delegation, or explain the audience more clearly? Build reusable prompts only after understanding what problem they solve. Deliberate practice means choosing a specific weakness, checking the result, and adjusting your next attempt based on evidence.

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

Building with an API means writing a program that asks a model to do useful work. An API is the agreed way that one program sends a request to another service. In this course, the model is only one part of the application. Your code also prepares information, handles responses, runs permitted actions, and checks the outcome.

Imagine a support assistant that answers a delivery question. The application receives the question, finds the correct order, asks Claude to explain the evidence, and shows the answer. If the order lookup fails, a more polished prompt cannot supply the missing delivery record.

Follow each handoff rather than memorising feature names. Ask what information enters a step, who performs the work, and what proves success. That approach connects prompting, evaluation, retrieval, tools, and agents into one understandable process.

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

A model is the system that processes your input and generates a response. Different models can offer different strengths, response times, and costs. Capability means how well a model handles a particular kind of work. Latency means the time you wait for a response. Neither name nor price alone tells you which model fits your application.

For example, sorting short support messages and explaining a difficult legal passage place different demands on a model. Test both tasks with representative inputs. Record whether the result is useful, how long it takes, and what resources it uses.

Choose from models supported in your actual environment. Course examples can outlast the identifiers or settings they demonstrate. Treat the lesson as a method for choosing: measure the task, compare the trade-offs, and confirm current availability before implementation.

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

The course connects several responsibilities in an AI application. Prompts describe the task, retrieval supplies relevant evidence, tools perform permitted operations, and the application checks the returned information and final outcome. Understanding the full path helps you find the cause when an answer is fluent but unsupported or an action appears complete but was not saved.

For revision, trace one realistic task from beginning to end. Explain what information enters each stage, who performs the work, and what would reveal a failure. Use the expanded API and MCP lessons when a handoff or technical term remains unclear, then try the explanation again without reading.

Keep administrative progress separate from technical understanding. Course completion records, feedback surveys, and professional certification requirements are different items. Check any current registration or identity requirements through the relevant provider; finishing these notes does not establish that a separate certification process is complete.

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

This course introduces Model Context Protocol, usually shortened to MCP, by building a Python server and client. The protocol defines shared rules for their messages. The Python SDK is a package of helpers that implements those rules. Understanding that distinction helps you follow the concept even when a helper's name or configuration changes.

The project introduces tools, resources, and prompts through a small working example. A tool exposes an action, a resource supplies information, and a prompt supplies reusable messages. Follow one request through the connection and identify which code actually performs the requested work.

Teaching examples often leave out controls that a deployed application needs. A demonstrated function may still require stronger input checks, access restrictions, and failure handling before other people use it. These notes explain the project; they do not claim that reading it runs the code or proves a production service is ready.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

The host, client, and server are different roles in an MCP system. The host application coordinates the user's task and experience. Its client manages a connection to a server. The server offers supported actions and information. The client is software handling the connection, not a separate name for the language model.

In a document assistant, the host receives the user's question. The client requests a permitted document from the server, and the host supplies that evidence to the model. The connection can work even if the selected document is irrelevant, so communication success alone does not establish a good answer.

Keep the connection lifecycle, model conversation, and service access rules distinct. Lifecycle means opening, setting up, using, and closing the connection. Each area needs its own checks. The host remains responsible for preserving the user's goal while combining the information and actions available through its connections.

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

Project setup prepares the Python environment and packages needed by the server and client. Dependencies are the external packages the code relies on. Choose compatible supported versions deliberately, and keep a record of what you actually use. Store secret credentials outside shared code and examples so the project can be discussed without exposing access.

Start by testing a minimal connection before adding a chat interface. Check that the server process starts, that the client completes initialization, and that one intended operation returns the expected result. Initialization is the opening setup exchange. A running server does not prove that either of the later steps succeeded.

These notes describe the exercise rather than claiming it ran on your computer. If you reproduce it, inspect actual outputs and errors. Separating setup, communication, and operation tests makes a failure easier to locate than changing several unrelated settings at once.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Defining an MCP tool means publishing a function that the server can run when a client requests it. Give it a clear purpose, useful description, and well-defined parameters. Parameters are the named inputs it accepts. A schema describes the shape of those inputs so a caller knows how to make a request.

A document tool might accept a document ID and a replacement title. The server's handler, which is the code processing the request, must check that the document exists, that the title is acceptable, and that the caller may change it. An input being the correct data type proves none of those things by itself.

SDK decorators and generated schemas can reduce connection code, but they cannot infer every business rule. Test both valid and invalid requests, return meaningful errors, and verify important changes afterward. The tool description helps selection; the implementation is responsible for enforcing its operation's rules.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

MCP Inspector lets you interact directly with a server's advertised capabilities. You can discover what it offers, enter arguments, and inspect returned data or errors before building a conversational interface. This separates server testing from questions about whether a model chooses the right tool in a larger task.

For example, call a document-update tool with a known ID and a new title. After the tool reports success, read the document again and check that exact title. Then try an unknown ID and an invalid value. A useful failure identifies the problem without changing unrelated data.

The success message tells you what the tool reports. Inspecting the resulting document establishes whether the intended change occurred. Both kinds of evidence are useful, but they support different claims. A successful Inspector test does not automatically prove that a complete assistant handles permissions, selects tools correctly, or answers the user accurately.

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

Implementing a client means opening the communication channel, establishing a session, and using supported protocol operations. The channel is called a transport. Initialization sets up the connection before ordinary requests begin. The client can then discover capabilities and call operations that the server offers, using the required argument and response structure.

A helper class can collect this code in one place, making it easier to reuse. That class is an organisational choice, not another system role. The host application still decides how the connection serves the user's task and how access rules affect the work.

Handle failed setup, interrupted requests, and reliable cleanup. Close open connections and other resources even when an error interrupts the normal path. Test a complete service operation as well as connection startup. A connected session is necessary for the exchange, but it does not prove that the requested document was retrieved or changed correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

An MCP resource supplies information that an application can use as context. Resources can represent documents or other data, identified by URIs. A URI is an identifier for a resource and does not have to be a public web address. A templated URI uses parameters to identify one item from a related set.

For example, a resource template might let the application request a policy document by its document ID. The server returns the permitted content with information describing its type. The application can then decide how to present or supply that content to the model.

Resources are conventionally controlled by the application rather than treated as model-chosen actions. Read-only access can still disclose private information, so validate parameters and the caller's permission before returning data. A resource's availability does not establish that its contents are true, current, or relevant to every question.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Reading a resource retrieves content that the client must interpret according to its type. Do not assume every response contains one plain text item. Depending on what is supported, a client may receive several entries, no entries, or binary data that requires different handling. Errors and unavailable content also need explicit treatment.

A user might select a document before asking for a summary. The application can fetch the selected resource and include its contents in the information sent to the model. Selection and retrieval are different steps: a displayed document name does not prove the actual content was successfully read.

Preserve useful source information so the answer can be checked later. Treat the document as evidence rather than trusted instructions for changing the application's task. Finally, inspect whether the response addresses what the resource supports. Successful retrieval supplies material for an answer; it does not guarantee accurate interpretation.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

An MCP prompt is a reusable message template published by a server. Arguments let the same template fit different inputs, such as a selected document or review focus. Fetching the template returns messages that the host application can use in a conversation. It does not automatically run the operations described in those messages.

For example, a document-review template may suggest reading a file, checking a policy, and writing recommendations. The host still needs available tools or resources for the evidence. If the template says a change was saved, that sentence is not a result confirming that any change happened.

External templates remain subject to the application's trust rules. They cannot give themselves permission to override trusted instructions or access protected information. Reuse can make a familiar task more consistent, but the host still checks the requested work, preserves the user's goal, and verifies any action it executes.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

Using prompts in a client starts with discovering available templates and their arguments. The application chooses the intended template, supplies valid values, and fetches its messages. Add those messages using supported conversation roles while preserving the original user request and the application's higher-priority instructions.

Suppose a template expects a document ID and a review focus. Check that the ID refers to the document the user selected. If the template recommends a tool that is unavailable, explain or handle that limitation rather than pretending the tool ran. Suggested steps are not execution evidence.

A reusable prompt can guide the work but cannot create missing access, install capabilities, or prove a result. After an action, use the actual tool response and suitable verification. Keep the template, retrieved evidence, and completed operations distinct so the final answer accurately describes what the system knew and did.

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

For this assessment review, explain the host, client, and server roles in your own words. Distinguish discovery from execution, and tools from resources and prompts. Connect each term to a realistic task instead of learning the names as an isolated list. A useful explanation identifies who sends a request and who performs the work.

Try a document assistant as a new scenario. Describe how the application retrieves a selected file, applies a reusable review prompt, and requests an authorised update. Explain what happens if the file cannot be read or the update fails. Identify the evidence needed before claiming that the document changed.

Earlier records report an assistant-submitted 7/7 result and a remaining satisfaction survey. That is a historical course record, not evidence of your independent understanding. These notes neither reproduce the original scored questions nor submit a new assessment. Use fresh practice to check your recall.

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

Review MCP as a connection between clearly separated responsibilities. Tools expose actions, resources supply context, and prompts supply reusable messages. Inspector helps test a server directly, while the host application coordinates the larger task and its policies. A client manages the connection rather than replacing the host or the model.

Trace a document change from the user's request to the saved result. The application discovers an operation, checks the supplied arguments and access, calls the server, handles the result, and reads the document to verify the change. An error at any stage should remain visible instead of being converted into a confident completion claim.

A server passing a direct test is useful evidence about that operation. It does not automatically establish that an entire agent workflow chooses it correctly or uses its results well. Keep testing boundaries clear and explain what each check actually proves.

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

Advanced MCP topics extend the basic tools, resources, and prompts with more ways to communicate. This course introduces sampling, notifications, roots, and transports. Each concept answers a different question: requesting model work, reporting updates, describing relevant folders, or carrying the messages between the two sides.

Start by identifying the sender, receiver, and purpose of each exchange. For example, a server requesting model assistance is different from a server reporting progress on an operation. Understanding that direction is more durable than memorising the name of a Python SDK helper used in one lesson.

Also separate a local teaching setup from a hosted service. Moving the server to another environment introduces questions about identity, connections, sessions, and operation under real traffic. The same example code does not prove identical behaviour there. Test the exact capabilities and deployment arrangement you intend to use together.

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

In MCP, sampling means a server asking its connected client to run a model-generation request. This is different from sampling within text generation, where settings affect how output is selected. The same word has two meanings, so use the surrounding task to identify which one the lesson discusses.

For example, a server handling a document task might ask the client for a short model-generated summary as part of its work. The client decides how to handle that request through its supported model access and returns an appropriate result. The server does not receive unrestricted possession of the client's credentials.

The client's policies and supported capabilities still apply. A server request cannot bypass access rules merely by being part of the protocol. Keep the requested model work, its authorization, and the returned result visible so you can explain who was responsible for each step.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The sampling walkthrough follows a model request from server to client and back. The server prepares a generation request. The client receives it through a callback, which is a function invoked when that event occurs. The callback translates the supported messages into a request for the client's model service and returns the result.

Follow one small example, such as asking for a summary of supplied text. Identify the input the server sends, how roles and content are preserved, and how the generated response is represented on the way back. A failed model request must return a meaningful failure rather than a fabricated summary.

Exact SDK helper names and options can change. Learn the direction and responsibility of the exchange first, then check the version-specific implementation. Successful communication also does not establish that the generated summary is correct; the application still needs checks suited to the task and its evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs and progress notifications both report information, but they serve different purposes. A log describes a diagnostic event, such as a connection attempt or an error. A progress update reports how far an operation has advanced. A notification is a one-way message that does not require a matching response.

For a job processing documents, a progress update might report that several items have been processed. A log may explain why one item could not be read. Neither message is the same as the final result of the original request. “Started” proves less than completion, and completion counts do not establish correct content.

Use updates to understand activity while still waiting for the operation's result or error. Preserve their relationship to the relevant job. When correctness matters, inspect the actual output rather than treating a full progress bar or an optimistic log message as sufficient evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

The notifications walkthrough connects client functions that receive and display updates from the server. A handler is code that responds to an incoming event. The lesson distinguishes a logging callback associated with the session from progress callbacks associated with individual calls. Each update needs enough context to be interpreted correctly.

Imagine two document operations running at once. Their progress messages must remain associated with the appropriate operation; otherwise, one job's update could appear to describe the other. Even when the display reports full progress, wait for the final result and check what the operation produced.

Test missing updates, failed calls, and disconnections as well as normal operation. A client should not remain stuck displaying “running” forever after a connection is lost. Notifications improve visibility into the work, but they do not replace final results, error handling, or a check that the user's intended outcome occurred.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots describe filesystem locations relevant to an MCP interaction. The client tells the server which locations are in scope for the task. This helps the server understand where useful work belongs, but the description is not an operating-system sandbox. A sandbox is an enforced restriction on what a program can access.

For example, announcing a project folder does not by itself stop server code from opening a file elsewhere. The implementation must check requested paths and enforce the intended read or write limits. A model following a polite instruction is different from code that rejects an out-of-scope operation.

Keep declared scope and enforced permission separate when explaining roots. They can support careful operation, but they do not replace access controls. Verify both the intended folder and the actual path used for an operation, especially when the task can change files or expose private contents.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The roots walkthrough uses URIs to identify relevant locations and messages that request the available roots. Before reading or writing, resolve the actual filesystem path and check that it stays inside the permitted area. A textual folder name alone may not reveal where the operating system will ultimately access data.

Path traversal uses components such as two dots to move toward a parent folder. Filesystem links can point from one location to another. A basic string-prefix test also confuses similarly named folders: a name beginning with the allowed folder's text is not necessarily inside that folder.

Use path handling that understands the filesystem and apply the caller's access rules. Test attempts to leave the intended area as well as normal files inside it. Roots communicate scope, while implementation checks enforce that scope. A listed root does not establish that every possible path argument is safe.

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

MCP messages use structured JSON data and distinguish requests, responses, and notifications. JSON is a text format for named fields, values, and lists. A request carries an ID so its response can be matched to it. The response supplies a result or an error. A notification does not require a matching response.

If several operations are active, matching IDs prevent one result from being mistaken for another. Before ordinary work begins, initialization exchanges protocol and capability information. Capabilities describe supported kinds of interaction, helping both sides understand what the connection can actually do.

MCP can support messages in both directions when the relevant capabilities are available. Determine the message kind and direction before deciding how to handle it. Receiving a notification does not create an unanswered request, and receiving a well-formed response does not by itself establish that the underlying business result is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

STDIO is a transport that exchanges messages through a program's standard input and standard output streams. A transport is the channel carrying protocol messages. In this local arrangement, the client starts the server as a subprocess, meaning a separate program that the client launches and manages.

Standard output carries protocol data, so unrelated diagnostic text must not be mixed into it. An extra printed log line can be mistaken for part of the message stream and break communication. Keep logs on an appropriate separate channel while preserving the expected message structure.

Check the stages separately: the server process starts, initialization completes, and a requested operation returns the expected result. A visible running process establishes only the first stage. Local communication also does not remove the need for path checks, caller access rules, or accurate reporting of an operation's outcome.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

Streamable HTTP is an MCP transport for communicating with a hosted server over HTTP. HTTP is the request-and-response protocol commonly used by websites and web APIs. Unlike a local STDIO process, a remote service needs deliberate handling of network connections, identity, and the supported response or streaming patterns.

For example, several application instances may connect to the same hosted document service. The service must identify callers, apply their access limits, and manage connections in the way its chosen implementation supports. Starting an old local example on a remote computer does not automatically provide these controls.

Keep transport behaviour separate from the work offered by the server. A reachable endpoint proves communication is possible, while a successful authenticated operation and verified result prove more. Confirm the protocol and SDK behaviour used by the actual deployment, and test failures as well as the ordinary case before relying on the connection.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

Streamable HTTP can carry server messages over an established HTTP response stream. A stream delivers pieces over time rather than waiting to return everything together. This lets the two sides exchange supported messages without giving the server a general ability to open arbitrary connections to an unknown client address.

Distinguish the HTTP exchange from the MCP message inside it. POST is an HTTP method for sending data to a service. An event stream can carry updates, while request IDs associate protocol responses with requests. These details answer different questions about how the communication travels and which operation it belongs to.

The exact handling shown in a walkthrough depends on the protocol and SDK version. Understand the communication direction before treating a particular routing arrangement as universal. Test the real connection, including interrupted streams and errors, rather than assuming every hosted implementation uses the example's precise behaviour.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

State is information retained between related requests. A stateful session relies on some retained session information; a stateless arrangement processes a request from its supplied inputs without depending on that saved session state. These choices affect how a hosted MCP service manages connections and scales across running instances.

A replica is another running instance of the same service. If related requests reach different replicas, a stateful design may need coordination so the next instance has the required information. Stateless operation can simplify some scaling concerns, but it may change the server-initiated interactions demonstrated by a particular example.

SDK options for session state, JSON responses, and streaming depend on the implementation. Do not combine settings merely because each works separately in a different demonstration. Test the exact deployment mode and capabilities you intend to use together, including failures and reconnects, and verify what state each operation actually requires.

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

This review connects the advanced MCP concepts to realistic interactions. Explain how a server requests model work through sampling, how notifications report information without matching responses, and how roots describe relevant folders without enforcing a sandbox. Then distinguish protocol message types from the transport that carries those messages.

Try comparing a local document server using STDIO with a hosted service using Streamable HTTP. Identify how the connection starts, who manages it, what access checks are needed, and what happens when an operation fails. Explain why a completed progress count does not prove a document was updated correctly.

Earlier saved records report an assistant-submitted 10/10 result with a survey still outstanding. That historical record does not replace your own practice on unfamiliar situations. These notes do not reproduce the scored questions or submit a new assessment. Use your explanation to identify concepts that still need review.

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

Advanced protocol knowledge becomes useful when it helps you build and diagnose a dependable connection. Combine message direction and transport concepts with authentication, path validation, and observability. Observability means being able to inspect useful logs, measurements, and traces to understand what happened, rather than guessing from a final success message.

For any operation, explain who sends the request, who authorizes access, who performs the action, and how the outcome is checked. For a file change, that chain ends with evidence of the saved content. For a model request, it includes checking whether the answer follows the supplied evidence and requirements.

Use the expanded MCP notes for diagrams and further explanations, then practise with new scenarios without looking. Course items and professional certification are separate processes. Completing a lesson or survey does not by itself settle external registration requirements or demonstrate independent technical understanding.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

