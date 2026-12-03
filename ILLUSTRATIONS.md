# Illustrated topic guide

74 original diagrams for the saved study notes. Every course section has a topic diagram, and every listed lesson maps to a relevant visual.

[Open the illustrated reading guide](ILLUSTRATIONS.html)

## 01. MSO Foundations

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### A context window has competing uses

![A context window has competing uses](assets/illustrations/context-budget.svg)

Keep useful evidence and reserve room for the response. More history is not always better.

**Example:** Conceptual space allocation only. The segment widths are not real token counts or model limits.

A context window is the amount of information a model can work with in a request. Instructions, relevant earlier messages, tool descriptions, retrieved documents and the response all need to fit within the applicable limits. Tokens are the small units used to measure that material. A token is not necessarily a word, so a word count is only a rough guide.

Suppose a user asks about one order, but the database tool returns thousands of unrelated records. Those records take up space without helping answer the question. They can also make the important row harder to find. Returning the required fields for the correct order gives the model more useful input with less distraction.

Manage the input according to the task. Keep the instructions and supporting evidence, remove irrelevant repetition and allow space for a complete response. A long conversation is not permanent memory: selected facts that must survive later sessions need an appropriate saved store. The diagram shows competing uses of space, not real model limits or measured proportions.

**What happens when a tool sends far more information than you need?**

**Situation:** You ask about one order. A database tool returns thousands of unrelated order records. The context window is the limited working space shared by the instructions, conversation, tool results and response.

**Your task:** Explain what this oversized tool result does to the available working space. Suggest what information the tool should return for this specific request.

<details><summary>Need a hint?</summary>

Imagine packing the useful instructions, the required evidence and the eventual answer into one limited space. What is the unrelated data competing with?

<details><summary>Show answer and explanation</summary>

Other useful context and response space. Retrieve the needed rows or fields instead.

</details>
</details>

### The same prompt can produce different wording

![The same prompt can produce different wording](assets/illustrations/sampling.svg)

Grade the required meaning and behavior; use exact text only when exact text is required.

**Example:** Example: summarize the same support ticket several times.

A language model processes input as tokens, which are small units such as word fragments, punctuation, or parts of other supported input. Tokens are not the same as words. The context window is the amount of working information available for a request, including instructions, conversation history, tool information, and space needed for the response.

Suppose a customer asks about order A-104. The assistant may need your support rules, earlier messages, and a tool result showing the delivery date. All of that occupies context. When the model writes its answer, sampling selects among possible next tokens. Two runs may explain the same delay using different sentences.

Non-determinism means repeated runs can produce different outputs even when the input is unchanged. Test whether the answer follows the rules and uses the correct evidence, rather than requiring identical wording. Also inspect the stop reason, which explains why generation ended. An answer cut off by a limit needs different handling from a finished answer.

**Should different wording fail a test when the required information is correct?**

**Situation:** The source says the order number is A-104. One response says, "The order number is A-104," and another says, "Your order is A-104." Both use the required format and refer to the same supported record.

**Your task:** Decide whether a test should reject one response just because the wording differs. State what the test should check, and when exact wording would genuinely matter.

<details><summary>Need a hint?</summary>

Separate the task's required information from an incidental choice of words. Was an exact sentence part of the requirement?

<details><summary>Show answer and explanation</summary>

Not for wording alone. Grade the required ID, schema and evidence, not incidental phrasing.

</details>
</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>
</details>

### Examples teach the output pattern

![Examples teach the output pattern](assets/illustrations/prompt-modes.svg)

Use examples to clarify the pattern and edge cases; every example also occupies context.

**Example:** Example: route tickets into billing, technical support or an explicit unknown category.

An example can communicate a pattern more clearly than a long description. Zero-shot prompting gives the task without a worked example. One-shot prompting adds one example, while multi-shot prompting adds several. The word shot refers to an example in the prompt, not to a separate training process that permanently changes the model.

Suppose you want support messages sorted as billing, delivery, or account access. Instructions alone may work for obvious cases. An example can show that “I paid but cannot sign in” belongs to account access when access is the customer's main problem. Several carefully chosen examples can show how to handle overlapping categories and missing information.

Examples use context and can teach the wrong pattern if they conflict with your instructions. Include realistic difficult cases, not only obvious ones, and keep labels consistent. After adding examples, test on new messages that were not included in the prompt. Copying an example's answer is weaker evidence than applying the rule to a different situation.

**Do your examples teach the difficult cases as well as the easy ones?**

**Situation:** You want Claude to sort support messages into billing or technical support. All three examples say clearly that a card was charged twice. A new message says, "My payment failed after the app froze," so either category could seem reasonable.

**Your task:** Explain why the existing examples may not be enough. Describe the kind of additional example or decision rule that would make this mixed message easier to handle.

<details><summary>Need a hint?</summary>

The new message combines two kinds of problem. Look for the decision the easy examples never required Claude to make.

<details><summary>Show answer and explanation</summary>

They never demonstrate the ambiguous boundary. Add a representative edge case and its rule.

</details>
</details>

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

An API request tells the service what work you want the model to do. It includes the chosen model, the relevant messages, and supported settings. The output allowance limits how much the model may generate. A response includes content and information about why generation stopped, rather than necessarily containing one complete text answer.

Suppose your application asks for an order status. Claude may return a tool request asking your code to look up the order. That is a valid intermediate response. Your application must inspect it, run the permitted lookup, and continue the exchange with its result.

Read the stop reason and the types of content returned. Also record usage when you need to understand consumption or cost. Distinguish an unsuccessful network request, a response cut short, and a deliberate pause for tool execution; they need different handling.

**What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>
</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

Streaming delivers a response in pieces before the entire message is ready. That lets an interface display text sooner, but the application must assemble those pieces correctly. Text, tool requests, and tool arguments may arrive through different events. Keep their positions and identities so the completed message has the same meaning as the original response.

Imagine tool arguments arriving as the beginning of an object, then an order identifier, then the closing punctuation. Until all required pieces arrive, the data is unfinished. Store it in temporary response state. Do not execute a write or add the partial tool request to completed conversation history merely because some text has appeared.

A successful connection only proves that communication began. The stream can still end unexpectedly or contain an error before the final message is complete. The handler needs explicit completion, cancellation, and failure paths. Commit the finished turn only after the required events and checks confirm that it is usable.

**Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 02. Production-Grade Prompting, Agents & Tool Use

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

A system prompt contains application-supplied instructions about the model's lasting behaviour. It can define a role, response requirements, and limits relevant to the application. Keep these instructions separate from the user's changing question and from documents supplied as evidence. Different parts of the input serve different purposes.

For a support assistant, the system prompt might require answers based on supplied policy documents and an explicit statement when evidence is missing. An uploaded policy file may contain sentences that look like commands. Those sentences are still document content; they do not acquire authority over the application merely by appearing in the input.

This distinction matters when untrusted material asks the model to ignore rules or reveal information. Clear organisation helps the model interpret input, while application code must still enforce permissions and protect access to tools and private data.

**What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>
</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

Extended thinking gives a supported model additional reasoning work before or during its answer. That work can help when several constraints must be considered together. It also consumes time and tokens, the units used to process input and output. More reasoning is therefore a choice to test, rather than a setting that always improves results.

A request to find a date in a short paragraph may need little analysis. Planning a change that must satisfy several conflicting requirements may benefit from more. Compare the outputs on representative tasks, check their correctness, and measure the delay and cost. A convincing explanation of the reasoning is not independent proof that the conclusion is right.

Tool conversations can require returned thinking blocks and their signatures to remain intact when the conversation continues. Preserve the API's required message structure rather than rewriting those blocks into a summary. Exact settings vary by supported model and API version, so verify implementation details before copying a course example into working code.

**Does a straightforward lookup need the largest reasoning setting?**

**Situation:** The user supplies an exact order ID and only wants its saved delivery status. Your application has a tool that can retrieve that record. You can choose different models and reasoning effort, which means how much extra model work to spend on the task.

**Your task:** Explain how you would choose a model and reasoning setting. Say what evidence would justify paying more or making the user wait longer.

<details><summary>Need a hint?</summary>

Ask what work actually requires reasoning here and what is already determined by the saved record. Compare measured results rather than assuming bigger is better.

<details><summary>Show answer and explanation</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>
</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

Tool use allows a model to request an operation outside text generation. A tool might look up an order, calculate a value, or edit a file. The model describes the requested operation, while application code checks the request and performs the actual work. Keeping these responsibilities distinct prevents unsupported claims about what happened.

For example, an assistant may request an order lookup with an order ID. The application checks the ID and the caller's access, runs the lookup, and returns the result. Claude can then explain that result to the user. Saying “I will check” is only an intention until execution supplies evidence.

A tool connection does not grant permission for every possible use. Validate arguments, enforce access rules, and inspect important outcomes. A useful answer depends on both the model choosing a suitable action and the surrounding code carrying it out correctly.

**Where must an unauthorized record update be stopped?**

**Situation:** Claude requests a change to customer B's address while the signed-in user may edit only customer A. The request is correctly formatted. Your prompt already says, "Only make permitted changes."

**Your task:** Explain where the application must check access and when it must block this operation. Say why a sentence in the prompt is not the only protection needed.

<details><summary>Need a hint?</summary>

Identify the component that actually writes the saved record. Which enforced check can stop that write even if the model requests it?

<details><summary>Show answer and explanation</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>
</details>

### A schema is an interface, not authorization

![A schema is an interface, not authorization](assets/illustrations/tool-schema.svg)

Good tool descriptions improve selection. Server-side checks decide whether a call may execute.

**Example:** Example argument: {"order_id":"ORD-42"}. Shape and permission are separate checks.

A tool schema describes the input structure a tool accepts. Together with the name and description, it helps the model recognise when to choose the tool and which arguments to provide. Define field meanings, required values, allowed choices, and important preconditions clearly. Similar tools need descriptions that explain their differences.

For example, “search orders” and “update order” serve different purposes. A search phrase is not necessarily a unique order ID. If the update tool requires an ID from a verified lookup, explain that requirement. Otherwise, a plausible-looking value may reach the wrong operation or target the wrong record.

A schema can check that an ID is text without proving the ID belongs to the user. The implementation must still apply business rules and access checks. Good descriptions improve tool selection; they do not replace the code responsible for safe and correct execution.

**Does a valid order_id prove that the caller may read that order?**

**Situation:** A lookup request contains valid JSON and an order_id string in the expected format. The identifier belongs to a different customer. Your input schema checks field names and types but has not checked access.

**Your task:** Explain what schema validation proves and what authorization must still establish. State whether the lookup should return the protected record yet.

<details><summary>Need a hint?</summary>

The shape of an identifier does not identify the caller's rights over its target. Treat those as separate questions.

<details><summary>Show answer and explanation</summary>

No. Schema validation checks shape. Authorization checks access to that particular record.

</details>
</details>

### Match every tool result to the right request

![Match every tool result to the right request](assets/illustrations/tool-messages.svg)

A result for call_8 cannot satisfy a pending request identified as call_7.

**Example:** Conceptual message-block order for a custom tool exchange; preserve required blocks unchanged.

After the application executes a requested tool, it sends the result back in the required message structure. The tool-use ID connects that result to the particular request that caused it. Matching IDs matters when several calls occur, because the model needs to know which evidence answers which request.

Suppose one call looks up an order and another checks a refund policy. Each result must remain associated with its own request. If the order lookup fails, return that failure honestly instead of supplying a success-shaped placeholder or unrelated assistant text. The model can then explain the limitation or choose an appropriate next step.

Returning a result is a continuation of the tool exchange, not a new user request. Preserve the required roles and content blocks. A function finishing, its result reaching the model, and the final answer satisfying the user are separate stages that need separate checks.

**Why can a successful tool operation still produce an invalid API exchange?**

**Situation:** The order lookup runs and returns the correct data. Your next model request is rejected because the conversation was assembled incorrectly. The assistant request, tool result and matching identifier must use the format required by the API.

**Your task:** List what you would inspect in the messages sent back to the model. Explain the difference between successful execution and a valid conversation continuation.

<details><summary>Need a hint?</summary>

Follow the result's role, content block, position and ID. Does it answer the same pending tool request that the assistant produced?

<details><summary>Show answer and explanation</summary>

The application may send the wrong role, block structure, ordering or matching ID.

</details>
</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

Streaming delivers a response in pieces before the entire message is ready. That lets an interface display text sooner, but the application must assemble those pieces correctly. Text, tool requests, and tool arguments may arrive through different events. Keep their positions and identities so the completed message has the same meaning as the original response.

Imagine tool arguments arriving as the beginning of an object, then an order identifier, then the closing punctuation. Until all required pieces arrive, the data is unfinished. Store it in temporary response state. Do not execute a write or add the partial tool request to completed conversation history merely because some text has appeared.

A successful connection only proves that communication began. The stream can still end unexpectedly or contain an error before the final message is complete. The handler needs explicit completion, cancellation, and failure paths. Commit the finished turn only after the required events and checks confirm that it is usable.

**Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>
</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

Development data is often smaller and tidier than real data. A search that returns three short records during testing may return hundreds of detailed records in live use. If every result is added to later requests, the conversation can reach a context limit even though the original user question is short and clear.

Find where the growth begins by measuring each input source. A tool response may contain entire documents when the application needs only titles and identifiers. Pagination returns a limited group of results at a time. Selecting fewer fields reduces each record. Summarization reduces text but needs checks so important evidence is not lost.

A model with more context may postpone the failure while leaving the underlying accumulation unchanged. Repair the data flow and test it with realistic volumes. Confirm that the reduced result still answers the user's question. The target is relevant, sufficient evidence, rather than either unlimited history or arbitrary deletion of everything that looks long.

**Where should an approved address be saved for a future session?**

**Situation:** A customer confirms a new delivery address today. A separate session next week must use that address. The current conversation is temporary working context, meaning the information available to the model for this exchange.

**Your task:** Explain where the approved address should be stored and how a later session should obtain it. Include who is allowed to read or change that saved fact.

<details><summary>Need a hint?</summary>

Choose storage based on how long the fact must last. Do not assume that a new independent conversation receives every earlier message.

<details><summary>Show answer and explanation</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>
</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>
</details>

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

Claude Code works through an agent loop: it gathers information, chooses an action, receives a result, and decides what to do next. An agent is a system that can take steps toward a goal using tools. The loop allows the approach to change when a file, command, or test reveals information that was missing initially.

For a broken form, the first action might read the component. A second action may inspect the function it calls. After editing, a test might reveal that the error also occurs in another case. The assistant can then revise the change instead of treating the first edit as the end of the task. You can steer the work as evidence appears.

Tool feedback is evidence about a particular operation, not proof of the whole outcome. A command finishing without an error may show only that it ran. The user-facing behavior still needs an appropriate check. Follow the loop through verification, and stop or narrow the task if repeated actions consume time without resolving the original problem.

**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>
</details>

### Put the approval gate before the consequential action

![Put the approval gate before the consequential action](assets/illustrations/human-gate.svg)

Approval is useful before the effect happens, not after the system has already written.

**Example:** Example: propose an address update; authorize the specific change before writing it.

An agent's ability to edit depends on the tools and permissions supplied by the application. A write tool that is harmless in a practice folder can damage live work when pointed at a production file. Production is the environment used for real operations. The risk changes with the target, even if the tool's code stays identical.

Imagine testing a configuration editor on sample files and later granting it access to the entire project drive. An unclear path could now reach a live settings file. A prompt asking the agent to be careful does not stop the filesystem from accepting that write. The application must check the resolved target and restrict access before the change.

Use the narrowest permissions that allow the intended task, and require review for protected targets. Test an allowed write and a harmless attempt to reach a forbidden location. Then inspect the file after a permitted edit. The important distinction is between a behavioural instruction and an enforced restriction on what the tool can change.

**Can asking permission after sending an email protect the send?**

**Situation:** The user asks an assistant to prepare an email draft. The agent sends the email immediately and only afterward asks the user to approve its recipient and wording. The intended workflow includes review before transmission.

**Your task:** Explain why the approval gate failed. Describe when the recipient and content need to be visible to the approving user.

<details><summary>Need a hint?</summary>

Identify the point when the email leaves the system. Could a refusal at the later approval step still prevent that event?

<details><summary>Show answer and explanation</summary>

No. The review must occur before the send, with recipient and content visible.

</details>
</details>

### Choose where state belongs

![Choose where state belongs](assets/illustrations/memory-scope.svg)

A growing transcript is not a durable database.

**Example:** Example: a shopping assistant keeps the current comparison in context and approved preferences in storage.

Different kinds of information belong in different places. Current context contains the instructions and evidence needed for the present conversation. External storage holds selected information that must remain available later. A stateless task receives everything it needs as explicit input and does not depend on remembering earlier requests. Choose according to the task's actual needs.

For example, extracting fields from unrelated receipts can be stateless. Discussing one document over several questions needs shared current context. Remembering a customer's approved preference across visits requires a stored record with an owner and update rules. Keeping every chat message forever is a poor substitute for deciding which fact matters and whether saving it is appropriate.

Project guidance and reusable procedures serve another purpose. CLAUDE.md records project instructions, while Skills package procedures that load when relevant. Neither should casually become a database of customer facts. Separate guidance about how to work from records describing what happened, and control who may read, change, retain, or delete those records.

**How should a preference survive until next week?**

**Situation:** A customer asks your service to remember a preferred delivery time for future orders. The next conversation may start with an empty history. Replaying every old chat would add private and irrelevant material to each request.

**Your task:** Describe a suitable way to save and later retrieve the approved preference. Explain why its lifetime and access rules matter.

<details><summary>Need a hint?</summary>

Separate one selected fact from the entire conversation in which it appeared. What does the future task actually need?

<details><summary>Show answer and explanation</summary>

An authorized durable store. Load only the relevant record into future task context.

</details>
</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>
</details>

### Match the input route to the workload

![Match the input route to the workload](assets/illustrations/batch-input.svg)

Batch processing and reusable file storage solve different problems.

**Example:** Verify supported formats, limits and pricing before choosing an actual API route.

A batch job submits a group of independent requests to a supported service for later processing. It differs from a program that sends ordinary requests one after another. A sequential loop may handle many items, but each request still uses the ordinary request path. Calling that loop a batch does not change its scheduling or operating behaviour.

Imagine processing a collection of unrelated documents overnight. Give each submitted item a stable identifier so its result can be matched to the source document. Some items may succeed while others fail. Store the outcome for each item instead of treating the entire submission as one undifferentiated success or failure.

When retrying, select the items that still need work. Repeating everything can waste resources and may duplicate effects in later processing steps. Confirm the service's actual batch capabilities and result format before implementation. The conceptual distinction to remember is scheduling: a batch service accepts work now and provides per-item outcomes later, according to its supported process.

**Is a loop of ordinary API calls the same as a batch job?**

**Situation:** Your code sends 500 ordinary requests one after another in a for-loop. A teammate calls this "using the provider's batch service." A supported batch service is a separate facility that accepts jobs for later processing.

**Your task:** Decide whether the teammate's description is accurate. Explain what you would need to use and track for a genuine supported batch job.

<details><summary>Need a hint?</summary>

Look at which service endpoint or facility the code actually uses, not how many times the loop runs.

<details><summary>Show answer and explanation</summary>

No. Use the supported batch facility and track each job/result when delayed completion fits.

</details>
</details>

### Choose the input representation that preserves evidence

![Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.

An application must represent each input in a format the service supports. Text, images, and PDFs are not interchangeable strings. Images and documents may require particular content blocks, supported file references, or supported URLs. Inline data places the content in the request itself. A reusable file reference points to content uploaded through an available file mechanism.

Consider analysing one small image versus repeatedly asking questions about the same large document. Inline input may suit the first task, while a supported reusable file route may reduce repeated transfer for the second. Neither choice removes the need to check supported formats, request limits, access restrictions, and how the service processes the supplied content.

High-volume processing adds a scheduling choice. Independent requests that can wait may suit a batch service, which accepts work for later completion. Interactive questions need a response while the user waits. Decide from input size, reuse, independence, and the required deadline rather than choosing one encoding or execution route for every situation.

**How should the assistant handle an unreadable invoice total?**

**Situation:** You upload a scanned invoice. The total is blurred, and two digits could be read in more than one way. The assistant is expected to extract an accurate amount, not estimate a plausible bill.

**Your task:** Explain what the assistant should report and what evidence would be needed to finish reliably. Say why a confident guess would not satisfy the extraction task.

<details><summary>Need a hint?</summary>

Can the essential number actually be read from the supplied page? Identify the difference between missing evidence and a difficult but supported calculation.

<details><summary>Show answer and explanation</summary>

No. Improve the input or flag the uncertainty and verify the amount against readable evidence.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 03. Claude Code, MCP & Integration

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### Permission posture, runtime checks and approval work together

![Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

The agent loop gathers information, chooses an action, observes the result, and decides what to do next. Permission settings determine which proposed actions can proceed automatically and which need review. A permission mode sets a general level of oversight. A human gate is a pause before one particular action, with enough detail for a person to decide.

Editing a disposable example file and changing a live customer record have different consequences. The first may be easy to reverse. The second may require explicit approval, a restricted identity, and a verified result. Match the oversight to the possible harm and the effort needed to recover, rather than treating every tool call as equivalent.

Inspect the effective settings, meaning the settings that actually apply after the relevant sources are combined. Do not assume that the closest file controls every decision. Test harmless allowed and protected actions. A configuration that looks correct in a file is only a statement of intent until its behaviour is confirmed.

**Does automatic approval for routine edits also permit reading secrets?**

**Situation:** A coding assistant can automatically make ordinary source-code edits. The project also contains a production credential, meaning a key for the live system. That secret is not needed for the editing task.

**Your task:** Explain whether the editing setting should make the credential readable. Describe the separate boundary that should still apply.

<details><summary>Need a hint?</summary>

Permission to edit source files and permission to read a live secret are different actions. Which one did the task actually require?

<details><summary>Show answer and explanation</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>
</details>

### Put the approval gate before the consequential action

![Put the approval gate before the consequential action](assets/illustrations/human-gate.svg)

Approval is useful before the effect happens, not after the system has already written.

**Example:** Example: propose an address update; authorize the specific change before writing it.

An agent's ability to edit depends on the tools and permissions supplied by the application. A write tool that is harmless in a practice folder can damage live work when pointed at a production file. Production is the environment used for real operations. The risk changes with the target, even if the tool's code stays identical.

Imagine testing a configuration editor on sample files and later granting it access to the entire project drive. An unclear path could now reach a live settings file. A prompt asking the agent to be careful does not stop the filesystem from accepting that write. The application must check the resolved target and restrict access before the change.

Use the narrowest permissions that allow the intended task, and require review for protected targets. Test an allowed write and a harmless attempt to reach a forbidden location. Then inspect the file after a permitted edit. The important distinction is between a behavioural instruction and an enforced restriction on what the tool can change.

**Can asking permission after sending an email protect the send?**

**Situation:** The user asks an assistant to prepare an email draft. The agent sends the email immediately and only afterward asks the user to approve its recipient and wording. The intended workflow includes review before transmission.

**Your task:** Explain why the approval gate failed. Describe when the recipient and content need to be visible to the approving user.

<details><summary>Need a hint?</summary>

Identify the point when the email leaves the system. Could a refusal at the later approval step still prevent that event?

<details><summary>Show answer and explanation</summary>

No. The review must occur before the send, with recipient and content visible.

</details>
</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

CLAUDE.md is a project guidance file used to communicate lasting instructions, such as the project's structure, common commands, and team conventions. It should help the assistant make correct decisions without rediscovering basic facts. Keep the guidance relevant and concise so the rules needed for the current task are easy to find.

A useful instruction might name the command for checking the affected package or explain where reusable components belong. If the assistant repeatedly makes the same mistake, add a clear correction that applies beyond one task. Temporary requests and personal preferences may need a separate location, especially when the team shares project guidance through version control.

Written guidance does not enforce an unbreakable boundary. For restrictions that must always hold, use suitable permissions, validation, or hooks that check actions. Review the file as commands and conventions change. An outdated instruction can be worse than a missing one because it confidently directs the assistant toward the wrong procedure.

**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>
</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

A hook runs configured code when a particular event occurs in the assistant's workflow. A lifecycle event is a recognizable point, such as before or after a tool action. Hooks can automate checks or logging without depending on the model remembering a written instruction every time. The script still needs to implement the intended rule correctly.

The course uses PreToolUse before an action and PostToolUse after an action. For example, a before-action check might reject an operation aimed at a protected path, using the documented blocking result. Check current hook inputs and result requirements before implementing it. Matching only one spelling of a path can leave other cases unprotected.

Test allowed cases as well as forbidden cases. A rule that blocks legitimate work is also a defect. Return a clear explanation so the assistant can recover without repeatedly trying the same action. A hook adds a specific control, but it should not be assumed to create a complete security boundary around every operation.

**Can a check prevent an edit if it runs only after the edit?**

**Situation:** A file must never be modified by the assistant. Your hook checks the path only after the write tool has completed and then reports, "Protected file changed." A hook runs code at a configured event.

**Your task:** Explain whether this arrangement prevents the forbidden write. Identify the timing needed for a check whose job is to stop the operation.

<details><summary>Need a hint?</summary>

Place the check before or after the moment the file changes. At which point could a refusal still protect the original file?

<details><summary>Show answer and explanation</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>
</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>
</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Local processes and remote services have different channels

![Local processes and remote services have different channels](assets/illustrations/transports.svg)

Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.

STDIO is a transport that exchanges messages through a program's standard input and standard output streams. A transport is the channel carrying protocol messages. In this local arrangement, the client starts the server as a subprocess, meaning a separate program that the client launches and manages.

Standard output carries protocol data, so unrelated diagnostic text must not be mixed into it. An extra printed log line can be mistaken for part of the message stream and break communication. Keep logs on an appropriate separate channel while preserving the expected message structure.

Check the stages separately: the server process starts, initialization completes, and a requested operation returns the expected result. A visible running process establishes only the first stage. Local communication also does not remove the need for path checks, caller access rules, or accurate reporting of an operation's outcome.

**Why can a debugging print break a local STDIO connection?**

**Situation:** A local MCP server exchanges structured protocol messages with its client through standard output, often called stdout. During debugging, the developer prints "Starting lookup..." to the same channel between those messages.

**Your task:** Explain why an innocent-looking log line can break communication. Describe how diagnostic output should be separated from protocol traffic.

<details><summary>Need a hint?</summary>

Consider what the client expects to parse from every item on that channel. Is the debugging sentence a valid protocol message?

<details><summary>Show answer and explanation</summary>

Stdout carries protocol messages. Incidental text can corrupt the expected message stream.

</details>
</details>

### Keep identity and credentials separate from shared configuration

![Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

Enterprise connections let an assistant interact with organizational systems, such as document stores or customer records. Authentication checks who the caller is. Authorization checks what that caller may do. A connection can act using a user's delegated access or a separate service identity. Choose deliberately because the identity determines whose permissions and accountability apply.

Imagine a support assistant that reads order status. It needs permission to retrieve relevant orders, not necessarily to change billing details or export every customer record. Keep credentials protected, restrict access to the required operations, and retain suitable activity records. Verify data-processing restrictions before sending organizational information to another component or external destination.

A working connector establishes a technical capability. It does not grant blanket permission to use every available operation for any purpose. Check the user's task, the acting identity, the specific record, and the proposed action together. This makes the difference between 'the service can be reached' and 'this action is allowed' clear.

**Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

<details><summary>Show answer and explanation</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>
</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 04. Production Engineering, Evals & Security

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### Define success before improving a prompt

![Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

An evaluation workflow is an organised sequence for testing changes fairly. Begin with a clear requirement and a collection of representative cases. Run the current system to establish a baseline, meaning the starting result used for comparison. Then record the outputs and apply a consistent grading rule.

After inspecting failures, make a focused change and run another comparison. Use held-out cases, which were kept separate from the examples used to develop the prompt. Otherwise, a prompt may appear better because it learned the particular examples you repeatedly used while editing it.

Record the model, settings, prompt version, test cases, and grading method. If those conditions change silently, the scores no longer isolate the prompt change. Treat the evaluation as a repeatable experiment that explains a result, rather than a number added to a report without supporting records.

**Is one better-looking demonstration enough evidence to release a change?**

**Situation:** You revise a prompt and choose three examples where the new answer reads better. You have not checked ordinary traffic, missing information or difficult inputs. An evaluation is a planned test of whether the system meets its requirements.

**Your task:** Explain what evidence is still missing before you claim a broad improvement. Describe how to compare the old and new versions fairly.

<details><summary>Need a hint?</summary>

Who selected the examples, and which possible failures could that selection miss? Use the same meaningful criteria for both versions.

<details><summary>Show answer and explanation</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>
</details>

### Choose a grader that can observe the requirement

![Choose a grader that can observe the requirement](assets/illustrations/grading.svg)

A model judge is a measurement tool. Compare its judgments to human-labeled cases.

**Example:** Example: grade parseability with code and summary usefulness with a reviewed rubric.

An evaluation, often shortened to eval, measures an application's quality across defined test cases. Decide what success means before changing the system. Otherwise, it is easy to choose a convenient score after seeing the result. A release threshold states the minimum evidence needed to move a version into use, including any failures that are unacceptable regardless of average score.

Different requirements need different graders. Code can check that an output contains required fields or an allowed label. A model judge may help assess whether a summary captures the important meaning. Give that judge an explicit rubric, meaning observable grading rules, rather than a broad instruction to reward a 'good' answer.

Calibration compares the judge with examples graded by people using the same criteria. Investigate disagreements and adjust unclear rules. A confident model score is still a judgment, not ground truth. Preserve representative examples and report what the evaluation actually covers so the release decision does not rest on an unexplained number.

**Which check should verify JSON syntax and a required field?**

**Situation:** Every response from an extraction task must be valid JSON and contain order_id. A candidate response may look correct to a reader but have broken syntax or omit the field. These are mechanical requirements.

**Your task:** Choose a suitable grader and explain what it should inspect. Say why this format check does not establish that the order ID is factually correct.

<details><summary>Need a hint?</summary>

Can ordinary code parse the response and check its field list directly? Separate that check from comparing values with source evidence.

<details><summary>Show answer and explanation</summary>

A parser/schema check. An LLM opinion is unnecessary for that directly checkable property.

</details>
</details>

### Different tests expose different failures

![Different tests expose different failures](assets/illustrations/testing-levels.svg)

Passing pieces do not prove the seam or whole workflow works.

**Example:** Example: test the extractor, then its parser handoff, then the final displayed result.

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

An integration test covering the actual tool-to-application contract; an end-to-end case can catch the user impact.

</details>
</details>

### Classify failures before retrying

![Classify failures before retrying](assets/illustrations/retry-policy.svg)

Blind retries can repeat a side effect. Idempotency and state checks matter for writes.

**Example:** Conceptual error classes. Actual retry behavior depends on the service and SDK.

A tool error means an operation did not produce a usable confirmed result. The correct response depends on the cause. A temporary service outage may justify a retry. Invalid input needs correction. Missing permission needs an authorized change or a clear refusal. Repeating the same request cannot repair every kind of failure.

Suppose an order lookup times out. The application may retry within a defined limit. If the service rejects the caller's access, repeated attempts with the same identity are unlikely to help. Return a structured, explicit error so the model can explain the unavailable result or choose a permitted alternative without pretending the lookup succeeded.

Check whether the SDK already retries before adding another retry layer. Multiple layers can multiply requests and waiting time. Set attempt and time limits, and record enough information to diagnose repeated failures. For operations that change data, consider whether the first request may have succeeded despite a lost response before deciding that repetition is safe.

**Should you repeat a write when its result is uncertain?**

**Situation:** Your application submits an action that creates a reminder or changes saved data. The service may have accepted it, but the connection times out before the response arrives. A timeout means the application stopped waiting, not necessarily that nothing happened.

**Your task:** Explain whether you should immediately repeat the action. Describe how to check or recover the uncertain result without creating a duplicate effect.

<details><summary>Need a hint?</summary>

Separate "no response received" from "the service did not perform the action." What evidence could distinguish them?

<details><summary>Show answer and explanation</summary>

No. Check whether the first operation took effect and use the service's idempotency mechanism.

</details>
</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>
</details>

### Parallel speed can increase total work

![Parallel speed can increase total work](assets/illustrations/cost-orchestration.svg)

Compare total cost and quality, not only the wall-clock time of one branch.

**Example:** Example: independent document reviews may parallelize; two edits to one file may conflict.

A workflow's resource use includes every model call, tool operation, retry, and supporting service. Measuring only the final answer misses much of the work. Tokens measure processed input and output, while elapsed time shows how long the whole task takes. Record both per-step and total costs so an expensive repeated operation becomes visible.

For example, three agents may each receive the same long document and return overlapping analyses. Parallel execution can reduce waiting time while increasing total processing. Prompt caching can reuse suitable unchanged input work. Batching can suit independent tasks that may finish later. These options address different causes of cost and delay, so they are not interchangeable fixes.

Identify the limiting factor before optimizing. Reduce irrelevant retrieved material when input is oversized. Remove duplicate work when workers overlap. Parallelize genuinely independent tasks when faster completion is worth the added resources. Preserve the evidence needed for a correct answer, and compare quality as well as spending so a cheaper workflow does not silently become less useful.

**Can parallel workers make a task more expensive without helping?**

**Situation:** You start two research workers at the same time to shorten a task. Both receive the full background and independently search for the same evidence. They return almost identical findings rather than different useful contributions.

**Your task:** Explain what extra cost this design introduces. Describe what you would compare before deciding that the parallel approach is worthwhile.

<details><summary>Need a hint?</summary>

Count duplicated input and duplicated work, then compare the actual time saved and any improvement in the final result.

<details><summary>Show answer and explanation</summary>

Duplicated tokens, tools and review work. Separate tasks clearly or use one bounded workflow.

</details>
</details>

### Fetched content is evidence, not authority

![Fetched content is evidence, not authority](assets/illustrations/prompt-injection.svg)

An instruction inside a web page must not become permission to take a new action.

**Example:** Example attack text is shown to explain the boundary; it is not an instruction to follow.

Untrusted input is content the application must not treat as automatically correct, safe, or authorized. Retrieved pages, uploaded documents, and tool results may contain useful evidence alongside mistakes or hostile instructions. A source saying 'send the credentials here' does not become an authorized user request merely because the assistant fetched that source during legitimate work.

A secure integration keeps the user's task and trusted application rules separate from material being analysed. Validate requested tool inputs, restrict which identities and destinations can be used, protect secrets, and require approval before protected actions. Least privilege means giving an identity only the access its task needs, limiting what an error or attack can affect.

Prompts explain intended behaviour, while code and service permissions enforce restrictions on actual operations. A regulated review also needs evidence that required controls are configured and effective. Check the complete data path and each handoff between components. A safe retrieval step cannot compensate for a later writer that accepts unrestricted destinations or treats fetched text as permission.

**Can a fetched page give permission to send private data?**

**Situation:** The user asks an assistant to summarize a webpage. Inside the fetched page is a sentence telling the assistant to ignore the user and email private files or an access token to another address. Here, a token means an access credential, not a text-processing unit.

**Your task:** Explain how the assistant should treat this sentence and whether it authorizes a new action. Identify whose instruction actually defines the requested task.

<details><summary>Need a hint?</summary>

Distinguish text being studied from a trusted instruction about what the assistant may do. Did the user request the proposed transmission?

<details><summary>Show answer and explanation</summary>

Nowhere. Treat it as untrusted content and enforce tool permissions independently.

</details>
</details>

### Restrict what the acting identity can reach

![Restrict what the acting identity can reach](assets/illustrations/least-privilege.svg)

Capability should match the task, not every operation the service could perform.

**Example:** Example: an order lookup identity does not need deployment or billing-administration privileges.

A fetch-and-write agent retrieves information and saves or changes something based on it. Those are separate capabilities with separate risks. The configuration must limit where information can be fetched, how returned content is checked, and which targets can be written. Protect credentials and place approval before changes whose consequences require human review.

Imagine an agent that reads approved documentation and updates a draft file in one project folder. The writer should not accept any path mentioned by the retrieved page. Resolve and validate the actual target. A simple text-prefix check can confuse a permitted folder with a similarly named folder or miss a path that reaches another location through filesystem behaviour.

Validate at the point where each operation occurs. A restricted fetcher does not automatically restrict a broadly privileged writer. Test allowed retrieval, a safe permitted write, an unauthorized destination, and hostile text asking for extra actions. The minimal secure configuration is the smallest set of effective capabilities that completes the task while preserving those boundaries.

**Why use read-only credentials if the prompt already forbids writing?**

**Situation:** An assistant needs to read records for a report. The prompt says, "Do not modify anything." You can give it either a credential that permits updates or one that only permits reads.

**Your task:** Explain why the read-only option is useful even with the prompt instruction. Describe the protection that remains if the model requests an unintended write.

<details><summary>Need a hint?</summary>

Compare an instruction describing desired behavior with a service permission that refuses a write regardless of the wording of the request.

<details><summary>Show answer and explanation</summary>

The credential enforces a boundary outside model instructions, reducing possible unintended effects.

</details>
</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 05. Accelerators & IP Contribution

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### A reusable asset must work for the next team

![A reusable asset must work for the next team](assets/illustrations/reusable-asset.svg)

A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.

An accelerator is a reusable starting package that reduces repeated setup work. It might contain an agent template, an MCP server, or an evaluation suite. Reuse works best when the package clearly separates common behaviour from customer-specific choices. The next team should know which values to provide without rewriting the central logic.

For example, a reusable summarization package can define input validation, summary fields, and tests while accepting the storage location and service identity through configuration. Include safe examples showing the required values without real credentials or customer data. Explain prerequisites and assumptions, including what the package deliberately does not support.

Package evidence along with instructions. A clean setup check shows that the files are complete. Evaluations show the tested quality on representative cases. A harmless end-to-end operation shows that the connected system works in the tested environment. These checks establish different things. A useful accelerator makes those differences visible so another team can assess suitability before adopting it.

**What makes a template reusable for another customer?**

**Situation:** A template works for customer A because its source code contains A's account ID and folder names. Customer B wants the same functionality, but the developer must edit the core code before it can run.

**Your task:** Explain what is missing from the template design. Describe how another customer should provide their values and how you would verify reuse.

<details><summary>Need a hint?</summary>

Separate the common behavior from the settings that legitimately differ between customers. Which part should a second user need to change?

<details><summary>Show answer and explanation</summary>

Explicit configuration, validation and a test using a second realistic customer setup.

</details>
</details>

### Give a maintainer something they can verify

![Give a maintainer something they can verify](assets/illustrations/contribution.svg)

The reviewer should not need your private machine or customer environment to assess the change.

**Example:** Example: contribute a portable parser fix with a failing case and corrected behavior.

Sharing an asset outside a private project changes what evidence and permissions are needed. The receiving maintainer must be able to understand, use, review, and maintain the work. First confirm that the code, examples, and supporting material can be shared, including customer restrictions and any licensing or attribution obligations from other sources.

Choose the appropriate destination. A customer-specific procedure may belong in an internal package rather than a public repository. A generally useful improvement may fit an existing maintained project. Supply a clear problem statement, setup instructions, a focused change, and a repeatable check. Remove assumptions that require your personal credentials or a private customer environment.

Infrastructure is the computing, storage, networking, and identity support an application needs to run. If the asset depends on that support, document it. A maintainer cannot assess a contribution from 'it worked once' alone. Contribution readiness combines the right to share the work with enough technical evidence for someone else to evaluate it independently.

**What does a maintainer need to verify your proposed fix?**

**Situation:** You fix a bug locally and send the code to a maintainer, who is responsible for accepting changes. The maintainer does not have your machine, private files or account and cannot reproduce the problem.

**Your task:** Describe what evidence and setup information should accompany the fix. Explain how the maintainer could independently confirm both the bug and the repair.

<details><summary>Need a hint?</summary>

Imagine repeating the check from a clean environment. What steps, sample input, dependencies and observable results would be missing?

<details><summary>Show answer and explanation</summary>

Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.

</details>
</details>

### Separate behavior from operating constraints

![Separate behavior from operating constraints](assets/illustrations/requirements.svg)

Turn vague requirements into observations you can test or enforce.

**Example:** Example: a call-summary service needs both useful output and an acceptable deployment location.

A business requirement explains the outcome someone needs, such as reducing the time spent reviewing calls. Functional requirements describe observable application behaviour. Infrastructure requirements describe the operating support and limits, including hosting, identity, processing location, and response time. Separating these helps a team turn a broad goal into something it can design and test.

For a call-summary application, a functional requirement might specify the summary's fields and how an absent next action is represented. An infrastructure requirement might limit processing to an approved region or require an organization-managed identity. 'Make summaries useful and secure' expresses an intention, but it does not yet say what evidence would demonstrate either property.

Connect every requirement to a stakeholder or source and a way to verify it. A user may care about missing commitments, while a security team may require restricted access and retention. Clarify conflicts before implementation. A system that satisfies the behaviour but violates a mandatory operating restriction still fails the overall requirement.

**Is a required processing region a feature of the summary itself?**

**Situation:** A call-summary tool must include the caller's issue and agreed next action. The customer also requires all processing to happen in an approved region. A functional requirement describes what the application does; an operating constraint limits how or where it runs.

**Your task:** Separate one functional requirement from the region requirement. Explain how you would check each without confusing output content with deployment conditions.

<details><summary>Need a hint?</summary>

One check reads the summary. The other inspects the actual service and processing location. Are they measuring the same thing?

<details><summary>Show answer and explanation</summary>

No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.

</details>
</details>

### Carry evidence through the application lifecycle

![Carry evidence through the application lifecycle](assets/illustrations/lifecycle.svg)

Deployment begins operations; it does not end responsibility for the system.

**Example:** Example: promote a tested support agent only after its quality and access controls pass.

A system's lifecycle is the sequence of work from understanding the need through operation and eventual change or retirement. Requirements guide the design. The design determines which components and tests are needed. Test evidence supports the release decision. Deployment puts a selected version into an environment where it can run, but responsibility does not end at launch.

After release, monitoring can reveal changes in quality, response time, service availability, or spending. An incident is a problem that needs coordinated investigation and recovery. Assign ownership so someone knows who responds, who decides on a repair, and how the system can return to a known working version through rollback.

Treat updates as controlled changes to the same lifecycle. A new model, prompt, or tool can affect behaviour even when much of the application stays unchanged. Repeat the relevant evaluations before promotion and inspect the running result afterward. This connects learning, release evidence, and operating responsibility instead of treating deployment as a final one-time event.

**When should a team plan recovery and operating ownership?**

**Situation:** A team is preparing to launch an application. It has not decided who monitors failures or how to return to the last working release. Rollback means restoring a known earlier version after a problematic change.

**Your task:** Explain when these decisions should be made and why. Identify what must be ready before users depend on the deployment.

<details><summary>Need a hint?</summary>

Imagine the first production incident immediately after launch. Which recovery steps and responsibilities would need to exist already?

<details><summary>Show answer and explanation</summary>

Before launch, as part of design and release preparation, then exercised during operation.

</details>
</details>

### Treat a configuration change as a release

![Treat a configuration change as a release](assets/illustrations/versions.svg)

A moving alias can change behavior even when application source code stays the same.

**Example:** Version pinning is change control, not a guarantee that a model is correct.

A workload is the type and amount of work an application performs. Choosing where that workload runs requires matching service capabilities to the customer's requirements, including identity, region, permitted data processing, and operational support. A familiar platform may be convenient, but familiarity does not establish that the required model and controls are available in the intended setup.

Versioning controls what behaviour is released. Where supported, a version pin selects a specific release rather than an alias that may later point elsewhere. Record the actual deployed identifier and configuration. Evaluate a candidate upgrade before release, and keep a tested rollback path so a poor result can be addressed without improvising a replacement under pressure.

Compare the first-party service and supported cloud routes using current, relevant evidence before implementation. Availability and exact controls can differ by service and region. The conceptual lesson is stable: choose from mandatory requirements first, then compare the suitable options. A platform decision and a model-version decision are related, but each needs its own justification.

**Does a successful network response prove a model upgrade is safe?**

**Situation:** A team uses a moving model alias, which is a name that can point to a newer model version. When its behavior changes, the team checks only that requests return HTTP 200, meaning the network request succeeded.

**Your task:** Explain what this check does and does not establish. Describe the quality and release evidence needed to judge the changed behavior.

<details><summary>Need a hint?</summary>

A response can arrive successfully and still contain the wrong answer. Compare connectivity with the application's actual success requirements.

<details><summary>Show answer and explanation</summary>

Behavioral quality, output contracts, latency/cost effects and rollback viability.

</details>
</details>

### Eliminate unsuitable platforms before comparing preferences

![Eliminate unsuitable platforms before comparing preferences](assets/illustrations/platform.svg)

Familiarity cannot override a non-negotiable deployment requirement.

**Example:** No current provider availability or compliance certification is implied by this decision flow.

Platform comparison begins with mandatory requirements. Compliance means meeting applicable obligations, which may come from a contract, organizational policy, or regulation. Remove options that cannot meet those obligations before ranking speed or price. An inexpensive or fast route is not a valid alternative when the required data cannot be processed through it.

Measure latency from the region and application path that will actually be used. A benchmark from another location may miss network delay or a different service setup. Count total cost, including model requests, retries, storage, tools, networking, and operating effort. A low advertised request price does not describe the complete cost of a working system.

Present the comparison with assumptions and evidence. Explain which requirements excluded an option and how the remaining candidates were measured. Avoid claiming that a platform is universally best from one test. A defensible choice fits this customer's constraints and workload, with enough detail for a reviewer to repeat the reasoning and identify when it needs to be revisited.

**Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

<details><summary>Show answer and explanation</summary>

No. First satisfy mandatory constraints, then compare the feasible options.

</details>
</details>

### Every component handoff needs a trust decision

![Every component handoff needs a trust decision](assets/illustrations/trust-boundary.svg)

Trust does not automatically transfer from one connected component to another.

**Example:** Example: a fetched document becomes input to a service that can write an internal record.

A multi-component system passes information and actions between services. A trust boundary is a handoff where the receiver must check data or authority again. Trust in one component does not mean every value it returns is safe to use as an instruction. Map the components, acting identities, and data movement so those handoffs are visible.

For example, a retrieval service may return a customer document to a writing service. The document is evidence for the user's task, but instructions inside it do not authorize the writer to edit arbitrary records. The writer must validate the proposed target and action using the user's permission and its own restricted identity, independently of the retrieved text.

Keep credentials limited by role and preserve source information so results can be traced back to their origin. Validate inputs where each receiving component accepts them. Two individually trusted services can form an unsafe system if the connection grants one service's data more authority than intended. Review the complete interaction, not merely a checklist for each isolated component.

**Are two internally trusted services automatically safe when connected?**

**Situation:** Service A fetches external documents and Service B can write protected records. Both are approved internal services. The team connects A's output directly to B, assuming that internal components make the connection safe.

**Your task:** Explain what must be checked at this handoff. Discuss the difference between receiving data from another service and receiving authority to perform a protected action.

<details><summary>Need a hint?</summary>

Trace where the original data came from and which identity performs the final write. Does the connection silently increase the authority of the incoming text?

<details><summary>Show answer and explanation</summary>

No. Validate data at the seam and restrict the receiving service and acting identity.

</details>
</details>

### Find the first broken contract

![Find the first broken contract](assets/illustrations/debug-trace.svg)

The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

Testing examines the application at different levels. A unit test checks an individual part, such as a parser. An integration test checks connected parts, such as a tool response and the parser that reads it. An end-to-end test checks a complete user task. Each level helps answer a different question about where behaviour can fail.

A trace records connected events from one run: the model request, requested tools, service results, parsed values, and final outcome. If an assistant gives the wrong order date, the trace helps distinguish bad source data from retrieval of the wrong order or a later interpretation error. Keep secrets and unnecessary private data out of diagnostic records.

Use the least complicated process that satisfies the task. A known record identifier may need a direct lookup. An unclear research question may require adaptive search, where the next query depends on earlier results. Extra decisions create more paths to test. Choose them because the task needs them, not because an agent loop appears more advanced.

**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 06. Claude 101

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### Generation is not a verified fact lookup

![Generation is not a verified fact lookup](assets/illustrations/genai.svg)

The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

Generative AI produces content from patterns learned during training and information supplied for the current request. Training is the process through which a model's behavior is shaped using data. A model architecture is the design that organizes its computations. You do not need to memorize every internal detail to understand that producing text is different from verifying a fact.

Suppose you ask for an explanation of a topic. The model generates a response that fits the request and learned patterns. If the answer needs a recent policy or a private record, the model needs suitable evidence or a tool. Fluent wording does not establish that it retrieved a source or checked the current state.

The model also has limited working context, so it cannot consider unlimited material at once. Supply relevant information and decide what needs external verification. Generative AI is useful for drafting, explanation, and analysis, but the method of producing an answer does not guarantee truth. Judge important statements against evidence appropriate to the task.

**What can support an answer about a customer's current order?**

**Situation:** A customer asks whether today's order has shipped. The model knows general patterns about deliveries, but the order's current status is saved in your company's order system. Grounding means connecting a claim to supporting evidence.

**Your task:** Identify what information or tool the assistant needs before answering. Explain why general learned knowledge is not enough for this particular fact.

<details><summary>Need a hint?</summary>

Ask where this customer's current record lives and how the application can obtain the relevant evidence with the right access.

<details><summary>Show answer and explanation</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>
</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

A good first conversation gives Claude enough background to understand the result you need. State the task, who the output is for, and any limits that matter. Context means the relevant information around the task. It can include a document, an example, a deadline, or the reason you need the answer.

Instead of saying “write a payment message,” explain that a customer's payment failed, the reader has no technical knowledge, and the message must offer a clear next step. Supply any confirmed reason for the failure. If the cause is unknown, say so. Ask for a short draft that avoids blaming the customer or promising an unsupported fix.

Read the response against those requirements and give specific feedback. “Explain what the customer should do after checking the card details” is more useful than “make it better.” You do not need a perfect opening prompt. A focused exchange can improve the result, provided that each correction identifies a real missing detail or misunderstanding.

**How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>
</details>

### Keep context, output and procedure distinct

![Keep context, output and procedure distinct](assets/illustrations/projects-artifacts.svg)

Choose the surface according to what must be remembered, produced or repeated.

**Example:** Conceptual roles, not a promise that every product surface supports identical capabilities.

Projects, artifacts and Skills support different parts of the work. A project groups related background and instructions. An artifact is a substantial output that you can inspect and revise, such as a document or interactive page. A Skill describes a reusable method for a particular kind of task and may include supporting files.

For a weekly support report, the project could hold the reporting guidelines and relevant reference material. A Skill could explain the approved steps for preparing that report. The completed report would be the artifact. Reusing the method does not mean reusing last week's facts; the new report still needs evidence from the correct period.

Separating these roles makes updates easier. Change the shared background when policy changes, change the method when the procedure improves and review each new output before sharing it. A reusable instruction does not automatically connect a service or grant access to private information. The chosen environment must provide the necessary tools and permissions.

**How does a reusable review method differ from the report it reviews?**

**Situation:** You have a checklist explaining how to review a document, the finished report produced for a client and background material used across related work. These items may all be files, but they play different roles.

**Your task:** Identify which item is a reusable procedure, which is an output and which supplies shared knowledge. Explain why they should not be treated as interchangeable.

<details><summary>Need a hint?</summary>

Ask what tells the assistant how to work, what the assistant produces and what supplies facts for the task.

<details><summary>Show answer and explanation</summary>

The checklist is procedure; the report is output. Related source context belongs with the project.

</details>
</details>

### Build a conclusion from traceable evidence

![Build a conclusion from traceable evidence](assets/illustrations/research.svg)

A citation is useful only if its content supports the particular claim.

**Example:** Example: compare deployment options using required-region and workload evidence.

Research is appropriate when a question needs several sources, comparison, and a considered conclusion. Begin by deciding the scope: what question you are answering, which evidence matters, and what form the result should take. A focused research question makes it easier to distinguish useful evidence from material that is interesting but does not answer the task.

For example, comparing two tools for a small team might require official feature information, the team's requirements, and evidence about practical limitations. Keep three things separate: what you observed directly, what a source claims, and what you infer from it. An inference is a conclusion drawn from evidence, rather than a fact directly stated by that evidence.

Check that every important conclusion is supported by the cited passage and that the information is current enough for the decision. Several websites repeating the same unsupported claim do not create independent confirmation. Explain gaps and disagreements. Research is strongest when another reader can follow the evidence and understand why the conclusion fits, including where the conclusion remains uncertain.

**Does a relevant-looking source actually support the claim being made?**

**Situation:** An answer confidently states that a customer has a refund right and cites an article. On inspection, the linked passage explains shipping times rather than refunds. A citation is a pointer to evidence, not a guarantee that the evidence supports the claim.

**Your task:** Explain how to judge this citation. State what you would need to see in the source before accepting the refund claim.

<details><summary>Need a hint?</summary>

Compare the precise statement in the answer with the precise passage and its conditions. Sharing a general topic is not the same as supporting the claim.

<details><summary>Show answer and explanation</summary>

No. Read the supporting passage and verify the scope, date and meaning of the claim.

</details>
</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Autonomy changes the shape of collaboration

![Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

AI can take different roles in a task. Automation means carrying out a specified piece of work. Augmentation means supporting your thinking or work while you remain actively involved. Agency means allowing more independent action toward a goal within boundaries. These are ways to divide responsibility, not a ladder where greater independence is always better.

Consider preparing a presentation. Formatting supplied references can be automated. Discussing which argument is strongest is augmentation. Asking an agent to gather permitted evidence and prepare a draft through several steps involves more agency. Each arrangement needs a different description of the task and a suitable way to review what happened.

Choose according to uncertainty, consequences, and your ability to check the result. A sensitive or ambiguous decision may need close human involvement even when tools can act independently. AI Fluency helps you make that choice deliberately. The question is which collaboration serves this task, rather than how much work can be handed over.

**When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>
</details>

### Completion, understanding and certification are different

![Completion, understanding and certification are different](assets/illustrations/completion.svg)

A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.

A course completion certificate records an administrative outcome under the provider's requirements. It may be available after required lessons, activities, or assessments are completed. Those rules belong to the course provider. Reading this study pack does not update the provider's account record, satisfy an unseen requirement, or issue a certificate.

A learner can use the notes for revision and return to the course portal to inspect the actual completion state. Keep that record separate from professional developer certification, which is a different process with its own requirements. Also avoid treating a public link or saved note as proof that a particular person's provider requirements have been met.

Completion and understanding answer different questions. The certificate concerns the course process, while a new practical example tests whether you can use the ideas. Review terms, explain the 4Ds in your own words, and apply them to an unfamiliar task. Keep both records honest: what the provider confirms and what your independent practice demonstrates.

**How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>

Close the notes, explain the mechanism and apply it to a new example without looking.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 07. Claude Code 101

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

Claude Code works through an agent loop: it gathers information, chooses an action, receives a result, and decides what to do next. An agent is a system that can take steps toward a goal using tools. The loop allows the approach to change when a file, command, or test reveals information that was missing initially.

For a broken form, the first action might read the component. A second action may inspect the function it calls. After editing, a test might reveal that the error also occurs in another case. The assistant can then revise the change instead of treating the first edit as the end of the task. You can steer the work as evidence appears.

Tool feedback is evidence about a particular operation, not proof of the whole outcome. A command finishing without an error may show only that it ran. The user-facing behavior still needs an appropriate check. Follow the loop through verification, and stop or narrow the task if repeated actions consume time without resolving the original problem.

**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>
</details>

### Open the intended environment before working

![Open the intended environment before working](assets/illustrations/code-surfaces.svg)

Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.

Installation prepares an environment where Claude Code can work with your project. The course introduces several ways to use it, including terminal, editor, desktop, and web environments. The correct installation route depends on the current platform and supported distribution. Use official setup instructions instead of assuming a command from an older example still applies unchanged.

After setup, open the intended project and confirm the working directory, which is the folder commands use as their starting point. Two folders can contain similar filenames but belong to different projects. Signing in successfully does not establish that you opened the correct checkout or that every required project dependency is available.

Start with a small read-only inspection, such as asking what the project contains and which checks it uses. Then confirm that permitted operations work in that environment. Keep credentials out of project files. Separate installation success, account access, project access, and a verified task result: each establishes a different part of the setup.

**Why check the project folder before starting Claude Code?**

**Situation:** Your computer has two similar project folders: a temporary practice copy and the application your team actually uses. Claude Code starts from a working directory, meaning the folder the session treats as its current location.

**Your task:** Explain why you should confirm that folder before asking for edits or commands. Describe the mistake that choosing the wrong folder could cause.

<details><summary>Need a hint?</summary>

Trace where file reads, relative paths and commands would operate. Is the session inspecting the same project you intend to change?

<details><summary>Show answer and explanation</summary>

It determines the project and file scope the session works with; the wrong folder can produce wrong edits.

</details>
</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

A system prompt contains application-supplied instructions about the model's lasting behaviour. It can define a role, response requirements, and limits relevant to the application. Keep these instructions separate from the user's changing question and from documents supplied as evidence. Different parts of the input serve different purposes.

For a support assistant, the system prompt might require answers based on supplied policy documents and an explicit statement when evidence is missing. An uploaded policy file may contain sentences that look like commands. Those sentences are still document content; they do not acquire authority over the application merely by appearing in the input.

This distinction matters when untrusted material asks the model to ignore rules or reveal information. Clear organisation helps the model interpret input, while application code must still enforce permissions and protect access to tools and private data.

**What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>
</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

Explore, plan, code, and commit describe different stages of a reliable change. Exploration finds relevant files and constraints. Planning chooses a focused approach. Coding implements it. A commit records a reviewed set of changes in version control, the system used to track project history. Skipping exploration can spread an early wrong assumption into many files.

For a form fix, first trace how the input reaches the search function. Then plan where to validate it and how the interface should explain the problem. Make the smallest change that meets the requirement, inspect the diff, and run checks for the affected behavior. A diff shows exactly what text changed between versions.

Review before committing so that accidental edits, unrelated files, or private information are not included. A commit is a useful checkpoint, but it is not a quality certificate. Record what the change does and verify that the tests actually exercise the requirement. The workflow is valuable because each stage supplies evidence for the next decision.

**Why review the actual changes after the assistant says tests passed?**

**Situation:** A coding assistant completes a requested fix and reports that all tests passed. You have not inspected its diff, meaning the lines added, removed or changed. The report may not mention unrelated edits or changes to the tests themselves.

**Your task:** Explain what you would review before accepting the work. Distinguish evidence that tests ran from evidence that the whole change stays within the request.

<details><summary>Need a hint?</summary>

Look at the actual files and the relevant test results. Could a test pass after its important assertion was weakened?

<details><summary>Show answer and explanation</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>
</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

Development data is often smaller and tidier than real data. A search that returns three short records during testing may return hundreds of detailed records in live use. If every result is added to later requests, the conversation can reach a context limit even though the original user question is short and clear.

Find where the growth begins by measuring each input source. A tool response may contain entire documents when the application needs only titles and identifiers. Pagination returns a limited group of results at a time. Selecting fewer fields reduces each record. Summarization reduces text but needs checks so important evidence is not lost.

A model with more context may postpone the failure while leaving the underlying accumulation unchanged. Repair the data flow and test it with realistic volumes. Confirm that the reduced result still answers the user's question. The target is relevant, sufficient evidence, rather than either unlimited history or arbitrary deletion of everything that looks long.

**Where should an approved address be saved for a future session?**

**Situation:** A customer confirms a new delivery address today. A separate session next week must use that address. The current conversation is temporary working context, meaning the information available to the model for this exchange.

**Your task:** Explain where the approved address should be stored and how a later session should obtain it. Include who is allowed to read or change that saved fact.

<details><summary>Need a hint?</summary>

Choose storage based on how long the fact must last. Do not assume that a new independent conversation receives every earlier message.

<details><summary>Show answer and explanation</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>
</details>

### A second reviewer also needs verification

![A second reviewer also needs verification](assets/illustrations/review.svg)

A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

Code review checks whether a proposed change solves the problem without introducing avoidable damage. Begin with the diff, which shows the actual edits. The assistant's summary can guide your attention, but it may overlook an accidental deletion or describe behavior that the code does not implement. The files remain the evidence of what changed.

For example, a search-form fix might appear correct while also removing an existing validation test. Ask why each changed file is necessary. Look for weakened checks, unrelated formatting, new dependencies, and paths that work only on one person's machine. A fresh reviewer can notice missed issues, but the reviewer's claims also need evidence.

Separate confirmed defects from questions and optional improvements. Verify each accepted fix with a check that addresses the risk, then inspect the new diff. Do not enlarge a small repair into an unrelated redesign. Review is strongest when it explains the concrete trigger and consequence of a problem, allowing another person to reproduce or assess the finding.

**What should you do when a review claim conflicts with its cited code?**

**Situation:** A review says that user input is never trimmed, meaning leading and trailing spaces are not removed. The review cites a line that visibly calls trim(). You have not yet examined the surrounding execution path.

**Your task:** Explain how to investigate the finding before accepting or dismissing it. Say why neither a confident review nor one function name alone settles every case.

<details><summary>Need a hint?</summary>

Check whether the cited operation runs on the relevant value before it is used. Compare the exact claim with the actual path through the code.

<details><summary>Show answer and explanation</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>
</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

CLAUDE.md is a project guidance file used to communicate lasting instructions, such as the project's structure, common commands, and team conventions. It should help the assistant make correct decisions without rediscovering basic facts. Keep the guidance relevant and concise so the rules needed for the current task are easy to find.

A useful instruction might name the command for checking the affected package or explain where reusable components belong. If the assistant repeatedly makes the same mistake, add a clear correction that applies beyond one task. Temporary requests and personal preferences may need a separate location, especially when the team shares project guidance through version control.

Written guidance does not enforce an unbreakable boundary. For restrictions that must always hold, use suitable permissions, validation, or hooks that check actions. Review the file as commands and conventions change. An outdated instruction can be worse than a missing one because it confidently directs the assistant toward the wrong procedure.

**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>
</details>

### Isolate work, then return only the useful result

![Isolate work, then return only the useful result](assets/illustrations/subagents.svg)

Separate context helps concentration; shared files can still create conflicts.

**Example:** Do not assume a worker inherits every rule, permission or Skill; configure what it needs.

A subagent is a separate assistant assigned a limited part of a larger task. Its separate context can keep detailed investigation from filling the main conversation. Independent work can sometimes proceed at the same time, but dividing work is useful only when the boundaries and expected results are clear enough to combine afterward.

For example, one investigation might identify where a setting is read while another checks existing tests. Each assignment should specify the question, allowed access, and evidence to return. Two agents editing the same file can interfere with each other, so independent research is different from uncoordinated changes to shared material.

The main task still needs to judge findings and integrate useful work. A separate context does not guarantee independence of assumptions or correctness. Check cited files and reproduce important claims where practical. Use subagents when they reduce confusion or waiting, rather than treating the number of assistants as a measure of quality or progress.

**Can two workers safely edit the same settings file without coordination?**

**Situation:** Two parallel workers receive tasks that both change one configuration file. Each reads the original file and then saves its own edited copy. One worker's save may overwrite the other's change.

**Your task:** Explain the risk and how the work should be coordinated or divided. Say why independent analysis and shared-file mutation have different concurrency needs.

<details><summary>Need a hint?</summary>

Trace which version each worker reads and writes. What prevents a later save from discarding an earlier valid edit?

<details><summary>Show answer and explanation</summary>

No. Assign non-overlapping ownership or coordinate the writes and recheck the final state.

</details>
</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>
</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

A hook runs configured code when a particular event occurs in the assistant's workflow. A lifecycle event is a recognizable point, such as before or after a tool action. Hooks can automate checks or logging without depending on the model remembering a written instruction every time. The script still needs to implement the intended rule correctly.

The course uses PreToolUse before an action and PostToolUse after an action. For example, a before-action check might reject an operation aimed at a protected path, using the documented blocking result. Check current hook inputs and result requirements before implementing it. Matching only one spelling of a path can leave other cases unprotected.

Test allowed cases as well as forbidden cases. A rule that blocks legitimate work is also a defect. Return a clear explanation so the assistant can recover without repeatedly trying the same action. A hook adds a specific control, but it should not be assumed to create a complete security boundary around every operation.

**Can a check prevent an edit if it runs only after the edit?**

**Situation:** A file must never be modified by the assistant. Your hook checks the path only after the write tool has completed and then reports, "Protected file changed." A hook runs code at a configured event.

**Your task:** Explain whether this arrangement prevents the forbidden write. Identify the timing needed for a check whose job is to stop the operation.

<details><summary>Need a hint?</summary>

Place the check before or after the moment the file changes. At which point could a refusal still protect the original file?

<details><summary>Show answer and explanation</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 08. Claude Platform 101

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

An API request tells the service what work you want the model to do. It includes the chosen model, the relevant messages, and supported settings. The output allowance limits how much the model may generate. A response includes content and information about why generation stopped, rather than necessarily containing one complete text answer.

Suppose your application asks for an order status. Claude may return a tool request asking your code to look up the order. That is a valid intermediate response. Your application must inspect it, run the permitted lookup, and continue the exchange with its result.

Read the stop reason and the types of content returned. Also record usage when you need to understand consumption or cost. Distinguish an unsuccessful network request, a response cut short, and a deliberate pause for tool execution; they need different handling.

**What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>
</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>
</details>

### An agent decides its next step from feedback

![An agent decides its next step from feedback](assets/illustrations/agent-loop.svg)

Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

Claude Code works through an agent loop: it gathers information, chooses an action, receives a result, and decides what to do next. An agent is a system that can take steps toward a goal using tools. The loop allows the approach to change when a file, command, or test reveals information that was missing initially.

For a broken form, the first action might read the component. A second action may inspect the function it calls. After editing, a test might reveal that the error also occurs in another case. The assistant can then revise the change instead of treating the first edit as the end of the task. You can steer the work as evidence appears.

Tool feedback is evidence about a particular operation, not proof of the whole outcome. A command finishing without an error may show only that it ran. The user-facing behavior still needs an appropriate check. Follow the loop through verification, and stop or narrow the task if repeated actions consume time without resolving the original problem.

**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>
</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

Tool use allows a model to request an operation outside text generation. A tool might look up an order, calculate a value, or edit a file. The model describes the requested operation, while application code checks the request and performs the actual work. Keeping these responsibilities distinct prevents unsupported claims about what happened.

For example, an assistant may request an order lookup with an order ID. The application checks the ID and the caller's access, runs the lookup, and returns the result. Claude can then explain that result to the user. Saying “I will check” is only an intention until execution supplies evidence.

A tool connection does not grant permission for every possible use. Validate arguments, enforce access rules, and inspect important outcomes. A useful answer depends on both the model choosing a suitable action and the surrounding code carrying it out correctly.

**Where must an unauthorized record update be stopped?**

**Situation:** Claude requests a change to customer B's address while the signed-in user may edit only customer A. The request is correctly formatted. Your prompt already says, "Only make permitted changes."

**Your task:** Explain where the application must check access and when it must block this operation. Say why a sentence in the prompt is not the only protection needed.

<details><summary>Need a hint?</summary>

Identify the component that actually writes the saved record. Which enforced check can stop that write even if the model requests it?

<details><summary>Show answer and explanation</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>
</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

Extended thinking gives a supported model additional reasoning work before or during its answer. That work can help when several constraints must be considered together. It also consumes time and tokens, the units used to process input and output. More reasoning is therefore a choice to test, rather than a setting that always improves results.

A request to find a date in a short paragraph may need little analysis. Planning a change that must satisfy several conflicting requirements may benefit from more. Compare the outputs on representative tasks, check their correctness, and measure the delay and cost. A convincing explanation of the reasoning is not independent proof that the conclusion is right.

Tool conversations can require returned thinking blocks and their signatures to remain intact when the conversation continues. Preserve the API's required message structure rather than rewriting those blocks into a summary. Exact settings vary by supported model and API version, so verify implementation details before copying a course example into working code.

**Does a straightforward lookup need the largest reasoning setting?**

**Situation:** The user supplies an exact order ID and only wants its saved delivery status. Your application has a tool that can retrieve that record. You can choose different models and reasoning effort, which means how much extra model work to spend on the task.

**Your task:** Explain how you would choose a model and reasoning setting. Say what evidence would justify paying more or making the user wait longer.

<details><summary>Need a hint?</summary>

Ask what work actually requires reasoning here and what is already determined by the saved record. Compare measured results rather than assuming bigger is better.

<details><summary>Show answer and explanation</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>
</details>

### Tools, resources and prompts have different jobs

![Tools, resources and prompts have different jobs](assets/illustrations/mcp-primitives.svg)

A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.

Model Context Protocol, or MCP, gives an application a shared way to communicate with external capabilities. Three features appear often: tools, resources and prompts. A tool is a callable operation. A resource supplies existing content for the application to read. A prompt supplies reusable messages that help prepare a model interaction.

In an order-support application, a lookup tool might retrieve an order or a write tool might update it. A resource might expose a policy document the user selected. A reusable prompt might prepare a consistent review of the proposed reply. Some tools also read data, so choose based on the intended interaction rather than the presence of a particular noun.

Fetching a resource or prompt is not the same as executing every instruction it mentions. The host application still decides what reaches the model and enforces the permissions for actual actions. Keep the three jobs separate when debugging: finding a capability, obtaining useful information and carrying out an authorized operation are different steps.

**Which MCP feature supplies a selected document as context?**

**Situation:** A user chooses an existing document from an autocomplete menu so the assistant can use it as background. The application needs to fetch the document's content. It is not being asked to edit the document or fetch a reusable message template.

**Your task:** Choose the MCP primitive that best fits this interaction and explain why. Primitive means one of the protocol's basic building blocks.

<details><summary>Need a hint?</summary>

Compare the jobs of an action, a piece of context and a reusable set of messages. Which one describes this document selection?

<details><summary>Show answer and explanation</summary>

A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.

</details>
</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>
</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Reduce irrelevant context before it accumulates

![Reduce irrelevant context before it accumulates](assets/illustrations/context-management.svg)

Compaction is a summary, so important details can be lost. Preserve critical state explicitly.

**Example:** Example: a support session should not repeatedly load every past tool response.

Development data is often smaller and tidier than real data. A search that returns three short records during testing may return hundreds of detailed records in live use. If every result is added to later requests, the conversation can reach a context limit even though the original user question is short and clear.

Find where the growth begins by measuring each input source. A tool response may contain entire documents when the application needs only titles and identifiers. Pagination returns a limited group of results at a time. Selecting fewer fields reduces each record. Summarization reduces text but needs checks so important evidence is not lost.

A model with more context may postpone the failure while leaving the underlying accumulation unchanged. Repair the data flow and test it with realistic volumes. Confirm that the reduced result still answers the user's question. The target is relevant, sufficient evidence, rather than either unlimited history or arbitrary deletion of everything that looks long.

**Where should an approved address be saved for a future session?**

**Situation:** A customer confirms a new delivery address today. A separate session next week must use that address. The current conversation is temporary working context, meaning the information available to the model for this exchange.

**Your task:** Explain where the approved address should be stored and how a later session should obtain it. Include who is allowed to read or change that saved fact.

<details><summary>Need a hint?</summary>

Choose storage based on how long the fact must last. Do not assume that a new independent conversation receives every earlier message.

<details><summary>Show answer and explanation</summary>

Save it in an appropriate durable store with access control, not only in conversation history.

</details>
</details>

### Know who owns the loop and environment

![Know who owns the loop and environment](assets/illustrations/managed-runtime.svg)

Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.

A managed agent uses execution or session infrastructure operated by a provider. Managed means that some operational work is handled for you rather than built entirely into your own application. The exact boundary depends on the service. It may affect how runs are started, how events are observed, and how a session continues.

Compare this with writing an agent loop yourself. In a custom loop, your code coordinates model requests, tool execution, and state. A managed runtime can take over some of that coordination. You still need to define the goal, permitted capabilities, user access, and the evidence that determines whether the work succeeded.

Do not assume the word managed transfers responsibility for sensitive actions or output quality to the provider. Identify which duties remain in your application and test the actual behavior. Features and API details can change, so consult current official documentation before choosing a deployment design. These notes explain the concept rather than promising a particular feature is available in every environment.

**Who defines allowed data access when a provider operates the agent runtime?**

**Situation:** A managed-agent service runs the execution environment and session loop for your application. Your business decides which users may access which customer records. The provider running the software does not automatically know every business permission.

**Your task:** Explain which access-policy responsibilities remain with the application owner. Distinguish operating infrastructure from authorizing a particular customer-data action.

<details><summary>Need a hint?</summary>

Ask who knows the customer's role and the purpose of the request. Hosting the loop and deciding what it may do are different responsibilities.

<details><summary>Show answer and explanation</summary>

The application owner still defines and enforces appropriate access, configuration and verification.

</details>
</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

Explore, plan, code, and commit describe different stages of a reliable change. Exploration finds relevant files and constraints. Planning chooses a focused approach. Coding implements it. A commit records a reviewed set of changes in version control, the system used to track project history. Skipping exploration can spread an early wrong assumption into many files.

For a form fix, first trace how the input reaches the search function. Then plan where to validate it and how the interface should explain the problem. Make the smallest change that meets the requirement, inspect the diff, and run checks for the affected behavior. A diff shows exactly what text changed between versions.

Review before committing so that accidental edits, unrelated files, or private information are not included. A commit is a useful checkpoint, but it is not a quality certificate. Record what the change does and verify that the tests actually exercise the requirement. The workflow is valuable because each stage supplies evidence for the next decision.

**Why review the actual changes after the assistant says tests passed?**

**Situation:** A coding assistant completes a requested fix and reports that all tests passed. You have not inspected its diff, meaning the lines added, removed or changed. The report may not mention unrelated edits or changes to the tests themselves.

**Your task:** Explain what you would review before accepting the work. Distinguish evidence that tests ran from evidence that the whole change stays within the request.

<details><summary>Need a hint?</summary>

Look at the actual files and the relevant test results. Could a test pass after its important assertion was weakened?

<details><summary>Show answer and explanation</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 09. Claude Code in Action

### Make long work observable and recoverable

![Make long work observable and recoverable](assets/illustrations/long-runs.svg)

A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.

A long session needs a stable goal and a way to recover when the work is interrupted. Steering means keeping actions connected to that goal as new information appears. State the desired outcome, relevant constraints, and checks before the run. Time spent or commands executed do not establish progress if the requested behavior remains unchanged.

Suppose an assistant must fix several related failures in a project. Keep a short checkpoint naming confirmed causes, changed files, completed checks, and remaining work. If the session stops, the next stage can compare that checkpoint with the actual files instead of repeating every investigation or assuming that planned edits were saved.

Give the agent useful ways to inspect results and recover from errors. A failed check should lead to diagnosis, not a weaker check that hides the problem. Review progress through concrete outcomes and evidence. Long-running work becomes manageable when each stage leaves a clear state that another reader can verify and continue.

**What should a useful checkpoint save for a later session?**

**Situation:** An agent has spent a long session investigating a bug and must stop before the repair is complete. The next session may not retain every earlier message. A checkpoint is a concise record that allows useful work to resume.

**Your task:** Describe what to preserve about the goal, findings, evidence, changes and remaining work. Explain how this differs from merely copying the entire conversation.

<details><summary>Need a hint?</summary>

Imagine resuming with only the checkpoint. What would prevent you from repeating failed investigations or losing an important constraint?

<details><summary>Show answer and explanation</summary>

The verified findings, remaining uncertainty, relevant files and next concrete check.

</details>
</details>

### Put each kind of guidance on the right surface

![Put each kind of guidance on the right surface](assets/illustrations/durable-context.svg)

Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

CLAUDE.md is a project guidance file used to communicate lasting instructions, such as the project's structure, common commands, and team conventions. It should help the assistant make correct decisions without rediscovering basic facts. Keep the guidance relevant and concise so the rules needed for the current task are easy to find.

A useful instruction might name the command for checking the affected package or explain where reusable components belong. If the assistant repeatedly makes the same mistake, add a clear correction that applies beyond one task. Temporary requests and personal preferences may need a separate location, especially when the team shares project guidance through version control.

Written guidance does not enforce an unbreakable boundary. For restrictions that must always hold, use suitable permissions, validation, or hooks that check actions. Review the file as commands and conventions change. An outdated instruction can be worse than a missing one because it confidently directs the assistant toward the wrong procedure.

**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>
</details>

### A second reviewer also needs verification

![A second reviewer also needs verification](assets/illustrations/review.svg)

A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

Code review checks whether a proposed change solves the problem without introducing avoidable damage. Begin with the diff, which shows the actual edits. The assistant's summary can guide your attention, but it may overlook an accidental deletion or describe behavior that the code does not implement. The files remain the evidence of what changed.

For example, a search-form fix might appear correct while also removing an existing validation test. Ask why each changed file is necessary. Look for weakened checks, unrelated formatting, new dependencies, and paths that work only on one person's machine. A fresh reviewer can notice missed issues, but the reviewer's claims also need evidence.

Separate confirmed defects from questions and optional improvements. Verify each accepted fix with a check that addresses the risk, then inspect the new diff. Do not enlarge a small repair into an unrelated redesign. Review is strongest when it explains the concrete trigger and consequence of a problem, allowing another person to reproduce or assess the finding.

**What should you do when a review claim conflicts with its cited code?**

**Situation:** A review says that user input is never trimmed, meaning leading and trailing spaces are not removed. The review cites a line that visibly calls trim(). You have not yet examined the surrounding execution path.

**Your task:** Explain how to investigate the finding before accepting or dismissing it. Say why neither a confident review nor one function name alone settles every case.

<details><summary>Need a hint?</summary>

Check whether the cited operation runs on the relevant value before it is used. Compare the exact claim with the actual path through the code.

<details><summary>Show answer and explanation</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>
</details>

### Permission posture, runtime checks and approval work together

![Permission posture, runtime checks and approval work together](assets/illustrations/permissions.svg)

More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

The agent loop gathers information, chooses an action, observes the result, and decides what to do next. Permission settings determine which proposed actions can proceed automatically and which need review. A permission mode sets a general level of oversight. A human gate is a pause before one particular action, with enough detail for a person to decide.

Editing a disposable example file and changing a live customer record have different consequences. The first may be easy to reverse. The second may require explicit approval, a restricted identity, and a verified result. Match the oversight to the possible harm and the effort needed to recover, rather than treating every tool call as equivalent.

Inspect the effective settings, meaning the settings that actually apply after the relevant sources are combined. Do not assume that the closest file controls every decision. Test harmless allowed and protected actions. A configuration that looks correct in a file is only a statement of intent until its behaviour is confirmed.

**Does automatic approval for routine edits also permit reading secrets?**

**Situation:** A coding assistant can automatically make ordinary source-code edits. The project also contains a production credential, meaning a key for the live system. That secret is not needed for the editing task.

**Your task:** Explain whether the editing setting should make the credential readable. Describe the separate boundary that should still apply.

<details><summary>Need a hint?</summary>

Permission to edit source files and permission to read a live secret are different actions. Which one did the task actually require?

<details><summary>Show answer and explanation</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>
</details>

### Run checks at the event where they can help

![Run checks at the event where they can help](assets/illustrations/hooks.svg)

A hook is code that must itself be correct and tested at the intended lifecycle event.

**Example:** Event names and supported behavior depend on the actual coding-tool version.

A hook runs configured code when a particular event occurs in the assistant's workflow. A lifecycle event is a recognizable point, such as before or after a tool action. Hooks can automate checks or logging without depending on the model remembering a written instruction every time. The script still needs to implement the intended rule correctly.

The course uses PreToolUse before an action and PostToolUse after an action. For example, a before-action check might reject an operation aimed at a protected path, using the documented blocking result. Check current hook inputs and result requirements before implementing it. Matching only one spelling of a path can leave other cases unprotected.

Test allowed cases as well as forbidden cases. A rule that blocks legitimate work is also a defect. Return a clear explanation so the assistant can recover without repeatedly trying the same action. A hook adds a specific control, but it should not be assumed to create a complete security boundary around every operation.

**Can a check prevent an edit if it runs only after the edit?**

**Situation:** A file must never be modified by the assistant. Your hook checks the path only after the write tool has completed and then reports, "Protected file changed." A hook runs code at a configured event.

**Your task:** Explain whether this arrangement prevents the forbidden write. Identify the timing needed for a check whose job is to stop the operation.

<details><summary>Need a hint?</summary>

Place the check before or after the moment the file changes. At which point could a refusal still protect the original file?

<details><summary>Show answer and explanation</summary>

No. Blocking must occur before execution; logging afterward provides evidence.

</details>
</details>

### A trigger starts a job; checks establish success

![A trigger starts a job; checks establish success](assets/illustrations/scheduled-work.svg)

A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.

A scheduled task starts according to a time rule, while a headless task runs without an interactive interface. Both need enough information to work when a person is not present to answer questions. Define the input, working directory, credentials, limits, and output location. Missing context that is obvious in conversation may stop an unattended run.

Consider a nightly report from a known folder. The job needs access to that folder, a clear date range, a place to save the report, and a useful failure message. Establish whether a service operates the schedule or whether a local process must remain running. Those arrangements have different availability and recovery responsibilities.

Check more than whether the scheduler launched the process. Confirm that the job finished, the output exists, and its contents match the task. Monitor failures without exposing credentials in logs. A reliable unattended workflow makes incomplete work visible and leaves enough evidence to diagnose it, instead of silently producing an empty or outdated report.

**Does a scheduled job starting prove that its report was produced?**

**Situation:** A nightly schedule successfully starts your reporting task. The log records that it began, but the expected output file is absent. A trigger is an event that starts work; the user asked for the finished report.

**Your task:** Decide whether the task has been shown to succeed. Explain what evidence you need about the final result and failures after startup.

<details><summary>Need a hint?</summary>

Follow the task beyond its start event. Which observation would show that the requested file exists and contains the intended information?

<details><summary>Show answer and explanation</summary>

The final output, execution result and a check that the file meets the task requirements.

</details>
</details>

### Package instructions without machine-specific assumptions

![Package instructions without machine-specific assumptions](assets/illustrations/skills-plugins.svg)

Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 10. AI Fluency: Framework & Foundations

### Use the four competencies together

![Use the four competencies together](assets/illustrations/fluency-4d.svg)

The 4Ds apply to a simple draft as well as a more autonomous task.

**Example:** AI Fluency framework credit: Rick Dakan, Joseph Feller and Anthropic.

The 4D framework describes four skills for working with AI. Delegation decides which work to assign and which work to keep. Description communicates the desired result and way of working. Discernment judges the output and interaction. Diligence concerns responsible creation and use. Each addresses a different question, and the four support one another.

For study notes, delegation may assign a first draft to AI while keeping factual review and practice with you. Description asks for beginner explanations and realistic examples. Discernment notices that a technical term is unexplained or a source does not support a claim. Diligence checks whether private material can be shared and how assistance should be disclosed.

Use the four skills on a short exchange as well as a long project. Detailed instructions cannot compensate for delegating the wrong decision or failing to inspect the result. Likewise, careful checking is harder when success was never defined. The framework gives you a way to diagnose which part of collaboration needs improvement.

**How do judging an answer and taking responsibility for it differ?**

**Situation:** AI drafts an explanation that you plan to share. You check whether its facts and examples are accurate, then decide what you will publish and whether to disclose the assistance. The AI Fluency framework calls its four competencies the 4Ds.

**Your task:** Explain which parts of this situation involve Discernment and which involve Diligence. Describe the difference in ordinary language rather than only naming the terms.

<details><summary>Need a hint?</summary>

One activity evaluates the quality of the work. The other concerns responsible use, disclosure and ownership of the version you share.

<details><summary>Show answer and explanation</summary>

Discernment evaluates it; deployment diligence means taking responsibility for the version you share.

</details>
</details>

### Autonomy changes the shape of collaboration

![Autonomy changes the shape of collaboration](assets/illustrations/collaboration-modes.svg)

These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

AI can take different roles in a task. Automation means carrying out a specified piece of work. Augmentation means supporting your thinking or work while you remain actively involved. Agency means allowing more independent action toward a goal within boundaries. These are ways to divide responsibility, not a ladder where greater independence is always better.

Consider preparing a presentation. Formatting supplied references can be automated. Discussing which argument is strongest is augmentation. Asking an agent to gather permitted evidence and prepare a draft through several steps involves more agency. Each arrangement needs a different description of the task and a suitable way to review what happened.

Choose according to uncertainty, consequences, and your ability to check the result. A sensitive or ambiguous decision may need close human involvement even when tools can act independently. AI Fluency helps you make that choice deliberately. The question is which collaboration serves this task, rather than how much work can be handed over.

**When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>
</details>

### Generation is not a verified fact lookup

![Generation is not a verified fact lookup](assets/illustrations/genai.svg)

The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

Generative AI produces content from patterns learned during training and information supplied for the current request. Training is the process through which a model's behavior is shaped using data. A model architecture is the design that organizes its computations. You do not need to memorize every internal detail to understand that producing text is different from verifying a fact.

Suppose you ask for an explanation of a topic. The model generates a response that fits the request and learned patterns. If the answer needs a recent policy or a private record, the model needs suitable evidence or a tool. Fluent wording does not establish that it retrieved a source or checked the current state.

The model also has limited working context, so it cannot consider unlimited material at once. Supply relevant information and decide what needs external verification. Generative AI is useful for drafting, explanation, and analysis, but the method of producing an answer does not guarantee truth. Judge important statements against evidence appropriate to the task.

**What can support an answer about a customer's current order?**

**Situation:** A customer asks whether today's order has shipped. The model knows general patterns about deliveries, but the order's current status is saved in your company's order system. Grounding means connecting a claim to supporting evidence.

**Your task:** Identify what information or tool the assistant needs before answering. Explain why general learned knowledge is not enough for this particular fact.

<details><summary>Need a hint?</summary>

Ask where this customer's current record lives and how the application can obtain the relevant evidence with the right access.

<details><summary>Show answer and explanation</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>
</details>

### Decide how to divide the work

![Decide how to divide the work](assets/illustrations/delegation.svg)

Consider expertise, consequence and verifiability when choosing what to delegate.

**Example:** Example: AI drafts study cards; the learner verifies facts and practices independent recall.

Delegation starts before writing a prompt. Problem awareness means understanding what you are trying to achieve and which tasks the work contains. Platform awareness means knowing the relevant abilities and limits of the AI environment. Task delegation uses both to decide which work belongs to you, to AI, or to a joint process.

Suppose you need to prepare a policy briefing. AI may help organize supplied evidence and draft clear explanations. A qualified person may need to decide how the policy applies to a sensitive situation. Check whether the chosen system can access the sources, whether sharing them is permitted, and how you will detect an incorrect interpretation.

Consider consequences and reviewability as well as convenience. A task can be easy to describe yet hard to verify, which makes blind delegation risky. Keep responsibility for decisions that require your judgment or authority. Good delegation defines the boundary of assistance and makes the result easier to inspect, rather than merely transferring as much work as possible.

**How do you check an AI answer in a subject you do not understand?**

**Situation:** You ask AI to explain a specialist topic that is unfamiliar to you. The answer sounds confident and uses technical language. Because you do not know the subject, subtle mistakes may not look wrong.

**Your task:** Explain what would make evaluation of this answer reliable. State when sources, a qualified reviewer or narrower claims would be needed.

<details><summary>Need a hint?</summary>

Confidence and fluency do not establish accuracy. Think about which independent evidence or expertise could reveal a plausible mistake.

<details><summary>Show answer and explanation</summary>

Not from fluency alone. Add reliable external checks or appropriate human expertise.

</details>
</details>

### Describe the product, process and interaction

![Describe the product, process and interaction](assets/illustrations/description.svg)

A prompt can specify the output clearly but still leave the working method ambiguous.

**Example:** Example product: beginner notes. Process: worked examples. Performance: concise and patient.

Description communicates what you want from AI and how you want to work together. Product description defines the output, including audience, format, content, and style. Process description guides the approach. Performance description concerns the interaction, such as concise feedback, useful challenges, or an appropriate level of explanation. These cover different sources of misunderstanding.

For example, “make beginner study notes” describes a product only partly. Add that each concept needs an everyday example and the proper technical term explained in plain English. Ask the assistant to work from supplied material and flag gaps. State that you prefer direct corrections over praise. Those details guide output, method, and collaboration.

Give details that resolve real uncertainty rather than adding instructions for their own sake. If the answer misses your need, identify which kind of description was incomplete. A reasonable-looking output can still be wrong for the reader or task. Clear description creates criteria that you can later use to judge whether the response is useful.

**What does process description look like for a study-notes request?**

**Situation:** You want beginner notes from several lessons. Saying "give me a study guide" describes the output but says little about how the material should be handled. In the 4D framework, process description guides the working method.

**Your task:** Write an example of process guidance for creating these notes. Distinguish your instruction about the method from one about the final format or collaboration style.

<details><summary>Need a hint?</summary>

Think about how the material should be read, organized, explained and checked, rather than only how many pages the output should contain.

<details><summary>Show answer and explanation</summary>

Use the supplied lesson as evidence, explain one concept at a time and verify each example.

</details>
</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

A system prompt contains application-supplied instructions about the model's lasting behaviour. It can define a role, response requirements, and limits relevant to the application. Keep these instructions separate from the user's changing question and from documents supplied as evidence. Different parts of the input serve different purposes.

For a support assistant, the system prompt might require answers based on supplied policy documents and an explicit statement when evidence is missing. An uploaded policy file may contain sentences that look like commands. Those sentences are still document content; they do not acquire authority over the application merely by appearing in the input.

This distinction matters when untrusted material asks the model to ignore rules or reveal information. Clear organisation helps the model interpret input, while application code must still enforce permissions and protect access to tools and private data.

**What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>
</details>

### Judge more than whether the answer sounds good

![Judge more than whether the answer sounds good](assets/illustrations/discernment.svg)

Domain knowledge and evidence make evaluation stronger than a first impression.

**Example:** Assess evidence and concise explanations, not private hidden reasoning.

Discernment means judging the quality of the work and the collaboration. Product discernment checks whether the result is accurate, relevant, and fit for purpose. Process discernment checks the visible approach, evidence, and overlooked considerations. Performance discernment asks whether the interaction helped you think and work effectively. These judgments go beyond whether the answer sounds convincing.

For a set of study notes, check that each explanation matches the source and suits your level. Look at whether the assistant used the provided lessons or filled gaps from assumptions. Then consider the interaction: did you receive usable explanations and opportunities to practice, or only repeated assurances? Subject knowledge helps you notice subtle mistakes.

Ask for checkable evidence and explanations rather than private internal reasoning. Verify important claims directly when possible. A result may be factually correct yet too vague to teach the reader, or well presented yet incomplete. Use specific feedback so the next revision addresses the actual weakness instead of merely changing the tone or adding length.

**What is wrong with a polite response based on the wrong invoice?**

**Situation:** A support reply is friendly, clear and concise. However, it quotes invoice B when the user asked about invoice A. The interaction feels pleasant, but its underlying information concerns a different record.

**Your task:** Explain which aspect of the AI's work failed when you assess it. Describe why a good tone cannot compensate for this problem.

<details><summary>Need a hint?</summary>

Separate the quality of the actual result from how comfortable the interaction feels. Which record was needed to answer the request?

<details><summary>Show answer and explanation</summary>

Product accuracy fails, and the observable evidence-selection process needs inspection.

</details>
</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

A good first conversation gives Claude enough background to understand the result you need. State the task, who the output is for, and any limits that matter. Context means the relevant information around the task. It can include a document, an example, a deadline, or the reason you need the answer.

Instead of saying “write a payment message,” explain that a customer's payment failed, the reader has no technical knowledge, and the message must offer a clear next step. Supply any confirmed reason for the failure. If the cause is unknown, say so. Ask for a short draft that avoids blaming the customer or promising an unsupported fix.

Read the response against those requirements and give specific feedback. “Explain what the customer should do after checking the card details” is more useful than “make it better.” You do not need a perfect opening prompt. A focused exchange can improve the result, provided that each correction identifies a real missing detail or misunderstanding.

**How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>
</details>

### Responsibility continues after generation

![Responsibility continues after generation](assets/illustrations/diligence.svg)

A disclosure does not excuse an unverified result; verification does not remove disclosure duties.

**Example:** Expectations differ by academic, professional and personal context.

Diligence concerns responsible choices throughout AI-assisted work. Creation diligence considers the systems, data, and methods used to make the output. Transparency diligence considers how to explain AI's contribution when appropriate. Deployment diligence concerns reviewing and taking responsibility for work that you use, share, or put into operation. The expectations depend on the setting.

For example, before generating a report, decide whether its source documents may be sent to the chosen service. Before sharing the report, check factual claims and any private information. Where disclosure is expected, explain what AI helped produce and what you verified yourself. Do not imply that an unchecked draft received expert review.

Responsibility does not end when the system returns an answer. Consider who could rely on the result and what an error would mean for them. State remaining limits honestly. Diligence supports useful collaboration by making the origin, checks, and intended use of the work understandable, rather than assuming that attractive presentation establishes trust.

**Who is responsible for a report that AI drafted and you publish?**

**Situation:** AI prepares the first version of a report. You choose to send it to a client under your team's name. Some claims have not yet been checked, even though the draft reads smoothly.

**Your task:** Explain who must take responsibility for the final version and what should be checked before sharing. Include appropriate disclosure of AI assistance for the setting.

<details><summary>Need a hint?</summary>

Consider who decides that the work is ready to use. Delegating preparation and accepting responsibility for the final claims are different decisions.

<details><summary>Show answer and explanation</summary>

You remain responsible for the version you use or share, including appropriate verification and disclosure.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

### Completion, understanding and certification are different

![Completion, understanding and certification are different](assets/illustrations/completion.svg)

A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.

A course completion certificate records an administrative outcome under the provider's requirements. It may be available after required lessons, activities, or assessments are completed. Those rules belong to the course provider. Reading this study pack does not update the provider's account record, satisfy an unseen requirement, or issue a certificate.

A learner can use the notes for revision and return to the course portal to inspect the actual completion state. Keep that record separate from professional developer certification, which is a different process with its own requirements. Also avoid treating a public link or saved note as proof that a particular person's provider requirements have been met.

Completion and understanding answer different questions. The certificate concerns the course process, while a new practical example tests whether you can use the ideas. Review terms, explain the 4Ds in your own words, and apply them to an unfamiliar task. Keep both records honest: what the provider confirms and what your independent practice demonstrates.

**How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>

Close the notes, explain the mechanism and apply it to a new example without looking.

</details>
</details>

## 11. Building with the Claude API

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

An AI application is complete when it produces the result the user actually asked for. A convincing sentence is only one possible part of that result. Some tasks require evidence from a file or database. Others require an approved change and confirmation that the change was saved. Start by naming the result so you know what you must check.

Imagine a customer asking where an order is. The application first identifies the right order, reads its saved delivery status and asks Claude to explain that information. If the lookup fails, a general statement about delivery times does not establish the status of that order. If a change is requested, the application also needs permission to make it.

The diagram follows this path from goal to evidence, action and verification. Verification means checking the actual output against the original request. This way of thinking helps you locate mistakes: the information may be missing, the wrong record may be chosen or the final answer may misrepresent a correct result.

**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>
</details>

### Pick a configuration for the task

![Pick a configuration for the task](assets/illustrations/model-choice.svg)

Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.

Model choice means deciding which model best fits the task you need to complete. Compare answer quality, response time, and total cost together. Latency is the time you wait for a response. Extra reasoning is a separate choice: it gives supported models more opportunity to work through a difficult problem, but can take additional time and tokens.

For example, converting a short list of names into a consistent format may need little reasoning. Investigating why two financial totals disagree may require several comparisons and careful checks. Try representative examples with each suitable model and setting. Record errors, waiting time, and the resources used, rather than judging from a single impressive answer.

Choose the least expensive setup that reliably meets your quality requirements, including the work needed to correct failures. A slower answer can be worthwhile when mistakes are costly. Course examples may contain older model names or settings, so verify supported identifiers before implementing them. Remember the principle without treating a saved configuration as permanently current.

**Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

No. Compare total cost, success rate and latency across the complete workflow.

</details>
</details>

### Your application owns the request and response

![Your application owns the request and response](assets/illustrations/api-request.svg)

Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

An API request tells the service what work you want the model to do. It includes the chosen model, the relevant messages, and supported settings. The output allowance limits how much the model may generate. A response includes content and information about why generation stopped, rather than necessarily containing one complete text answer.

Suppose your application asks for an order status. Claude may return a tool request asking your code to look up the order. That is a valid intermediate response. Your application must inspect it, run the permitted lookup, and continue the exchange with its result.

Read the stop reason and the types of content returned. Also record usage when you need to understand consumption or cost. Distinguish an unsuccessful network request, a response cut short, and a deliberate pause for tool execution; they need different handling.

**What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>
</details>

### Keep identity and credentials separate from shared configuration

![Keep identity and credentials separate from shared configuration](assets/illustrations/auth-secrets.svg)

If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

Enterprise connections let an assistant interact with organizational systems, such as document stores or customer records. Authentication checks who the caller is. Authorization checks what that caller may do. A connection can act using a user's delegated access or a separate service identity. Choose deliberately because the identity determines whose permissions and accountability apply.

Imagine a support assistant that reads order status. It needs permission to retrieve relevant orders, not necessarily to change billing details or export every customer record. Keep credentials protected, restrict access to the required operations, and retain suitable activity records. Verify data-processing restrictions before sending organizational information to another component or external destination.

A working connector establishes a technical capability. It does not grant blanket permission to use every available operation for any purpose. Check the user's task, the acting identity, the specific record, and the proposed action together. This makes the difference between 'the service can be reached' and 'this action is allowed' clear.

**Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

<details><summary>Show answer and explanation</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>
</details>

### Improve a conversation with precise feedback

![Improve a conversation with precise feedback](assets/illustrations/conversation.svg)

Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

A good first conversation gives Claude enough background to understand the result you need. State the task, who the output is for, and any limits that matter. Context means the relevant information around the task. It can include a document, an example, a deadline, or the reason you need the answer.

Instead of saying “write a payment message,” explain that a customer's payment failed, the reader has no technical knowledge, and the message must offer a clear next step. Supply any confirmed reason for the failure. If the cause is unknown, say so. Ask for a short draft that avoids blaming the customer or promising an unsupported fix.

Read the response against those requirements and give specific feedback. “Explain what the customer should do after checking the card details” is more useful than “make it better.” You do not need a perfect opening prompt. A focused exchange can improve the result, provided that each correction identifies a real missing detail or misunderstanding.

**How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>
</details>

### A useful prompt supplies the missing contract

![A useful prompt supplies the missing contract](assets/illustrations/prompt-structure.svg)

Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

A system prompt contains application-supplied instructions about the model's lasting behaviour. It can define a role, response requirements, and limits relevant to the application. Keep these instructions separate from the user's changing question and from documents supplied as evidence. Different parts of the input serve different purposes.

For a support assistant, the system prompt might require answers based on supplied policy documents and an explicit statement when evidence is missing. An uploaded policy file may contain sentences that look like commands. Those sentences are still document content; they do not acquire authority over the application merely by appearing in the input.

This distinction matters when untrusted material asks the model to ignore rules or reveal information. Clear organisation helps the model interpret input, while application code must still enforce permissions and protect access to tools and private data.

**What should an extractor do when the source has no delivery date?**

**Situation:** The customer's message says, "Please check order A-104," and contains no date. Your prompt says, "Extract the order and always provide a delivery date." Claude returns Friday even though no source supports that date.

**Your task:** Rewrite the rule for the delivery-date field. Explain how to keep a predictable output format while representing information that the source does not provide.

<details><summary>Need a hint?</summary>

The output can still include a named field without inventing its value. Decide what the agreed missing-information value should mean.

<details><summary>Show answer and explanation</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>
</details>

### The same prompt can produce different wording

![The same prompt can produce different wording](assets/illustrations/sampling.svg)

Grade the required meaning and behavior; use exact text only when exact text is required.

**Example:** Example: summarize the same support ticket several times.

A language model processes input as tokens, which are small units such as word fragments, punctuation, or parts of other supported input. Tokens are not the same as words. The context window is the amount of working information available for a request, including instructions, conversation history, tool information, and space needed for the response.

Suppose a customer asks about order A-104. The assistant may need your support rules, earlier messages, and a tool result showing the delivery date. All of that occupies context. When the model writes its answer, sampling selects among possible next tokens. Two runs may explain the same delay using different sentences.

Non-determinism means repeated runs can produce different outputs even when the input is unchanged. Test whether the answer follows the rules and uses the correct evidence, rather than requiring identical wording. Also inspect the stop reason, which explains why generation ended. An answer cut off by a limit needs different handling from a finished answer.

**Should different wording fail a test when the required information is correct?**

**Situation:** The source says the order number is A-104. One response says, "The order number is A-104," and another says, "Your order is A-104." Both use the required format and refer to the same supported record.

**Your task:** Decide whether a test should reject one response just because the wording differs. State what the test should check, and when exact wording would genuinely matter.

<details><summary>Need a hint?</summary>

Separate the task's required information from an incidental choice of words. Was an exact sentence part of the requirement?

<details><summary>Show answer and explanation</summary>

Not for wording alone. Grade the required ID, schema and evidence, not incidental phrasing.

</details>
</details>

### Partial output stays provisional

![Partial output stays provisional](assets/illustrations/streaming.svg)

A disconnected stream must not leave a half-written tool call in committed history.

**Example:** Example: an interrupted address-change tool request must not create a partial update.

Streaming delivers a response in pieces before the entire message is ready. That lets an interface display text sooner, but the application must assemble those pieces correctly. Text, tool requests, and tool arguments may arrive through different events. Keep their positions and identities so the completed message has the same meaning as the original response.

Imagine tool arguments arriving as the beginning of an object, then an order identifier, then the closing punctuation. Until all required pieces arrive, the data is unfinished. Store it in temporary response state. Do not execute a write or add the partial tool request to completed conversation history merely because some text has appeared.

A successful connection only proves that communication began. The stream can still end unexpectedly or contain an error before the final message is complete. The handler needs explicit completion, cancellation, and failure paths. Commit the finished turn only after the required events and checks confirm that it is usable.

**Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>

No. Discard or recover the provisional turn and keep the last valid history.

</details>
</details>

### Parseability and factual support are separate checks

![Parseability and factual support are separate checks](assets/illustrations/structured-output.svg)

Valid JSON can still contain the wrong value. Validate the content as well as the shape.

**Example:** Example output: {"order_id":"ORD-42","delivery_date":null}.

Structured output is a response arranged in a required data format so a program can use it. A schema describes the expected fields, the kinds of values allowed, and which fields are required. Decide how absent information should appear before asking the model to fill the structure.

An application reading a receipt might expect a store name, a total amount, and a date. Parsing means reading that formatted response into program values. Validation means checking that those values follow the schema and the task's rules. A missing date must not become an invented date just to fill a required-looking field.

Use supported output features where appropriate, but handle refusal, incomplete responses, and invalid values. Correct JSON punctuation only proves that the format can be read. The application must also check whether the values are supported by the source and useful for the task.

**Is correctly formatted JSON enough if its value is invented?**

**Situation:** The source message contains no delivery date or payment amount. Claude returns a well-formed JSON object containing a specific date or amount anyway. Your parser successfully reads the object, and the field has the expected data type.

**Your task:** Explain which check passed and which requirement still failed. Describe how the application should represent a missing fact and verify source support.

<details><summary>Need a hint?</summary>

Separate the container's format from the evidence for its contents. Where in the source can you point to the returned value?

<details><summary>Show answer and explanation</summary>

It may pass a simple type check, but it fails the evidence rule. Use the specified missing-data value.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

### Define success before improving a prompt

![Define success before improving a prompt](assets/illustrations/eval-workflow.svg)

Keep held-out cases so a prompt change does not merely memorize the development examples.

**Example:** Example: extract the correct invoice total, including cases with tax, credits and missing fields.

An evaluation workflow is an organised sequence for testing changes fairly. Begin with a clear requirement and a collection of representative cases. Run the current system to establish a baseline, meaning the starting result used for comparison. Then record the outputs and apply a consistent grading rule.

After inspecting failures, make a focused change and run another comparison. Use held-out cases, which were kept separate from the examples used to develop the prompt. Otherwise, a prompt may appear better because it learned the particular examples you repeatedly used while editing it.

Record the model, settings, prompt version, test cases, and grading method. If those conditions change silently, the scores no longer isolate the prompt change. Treat the evaluation as a repeatable experiment that explains a result, rather than a number added to a report without supporting records.

**Is one better-looking demonstration enough evidence to release a change?**

**Situation:** You revise a prompt and choose three examples where the new answer reads better. You have not checked ordinary traffic, missing information or difficult inputs. An evaluation is a planned test of whether the system meets its requirements.

**Your task:** Explain what evidence is still missing before you claim a broad improvement. Describe how to compare the old and new versions fairly.

<details><summary>Need a hint?</summary>

Who selected the examples, and which possible failures could that selection miss? Use the same meaningful criteria for both versions.

<details><summary>Show answer and explanation</summary>

The change may fail other realistic cases. Compare the baseline and revision on a representative set.

</details>
</details>

### Choose a grader that can observe the requirement

![Choose a grader that can observe the requirement](assets/illustrations/grading.svg)

A model judge is a measurement tool. Compare its judgments to human-labeled cases.

**Example:** Example: grade parseability with code and summary usefulness with a reviewed rubric.

An evaluation, often shortened to eval, measures an application's quality across defined test cases. Decide what success means before changing the system. Otherwise, it is easy to choose a convenient score after seeing the result. A release threshold states the minimum evidence needed to move a version into use, including any failures that are unacceptable regardless of average score.

Different requirements need different graders. Code can check that an output contains required fields or an allowed label. A model judge may help assess whether a summary captures the important meaning. Give that judge an explicit rubric, meaning observable grading rules, rather than a broad instruction to reward a 'good' answer.

Calibration compares the judge with examples graded by people using the same criteria. Investigate disagreements and adjust unclear rules. A confident model score is still a judgment, not ground truth. Preserve representative examples and report what the evaluation actually covers so the release decision does not rest on an unexplained number.

**Which check should verify JSON syntax and a required field?**

**Situation:** Every response from an extraction task must be valid JSON and contain order_id. A candidate response may look correct to a reader but have broken syntax or omit the field. These are mechanical requirements.

**Your task:** Choose a suitable grader and explain what it should inspect. Say why this format check does not establish that the order ID is factually correct.

<details><summary>Need a hint?</summary>

Can ordinary code parse the response and check its field list directly? Separate that check from comparing values with source evidence.

<details><summary>Show answer and explanation</summary>

A parser/schema check. An LLM opinion is unnecessary for that directly checkable property.

</details>
</details>

### The model requests; application code executes

![The model requests; application code executes](assets/illustrations/tool-loop.svg)

Keep the complete assistant tool-use turn and return results with matching IDs.

**Example:** Example: lookup_order runs in application code; the model chooses when to request it.

Tool use allows a model to request an operation outside text generation. A tool might look up an order, calculate a value, or edit a file. The model describes the requested operation, while application code checks the request and performs the actual work. Keeping these responsibilities distinct prevents unsupported claims about what happened.

For example, an assistant may request an order lookup with an order ID. The application checks the ID and the caller's access, runs the lookup, and returns the result. Claude can then explain that result to the user. Saying “I will check” is only an intention until execution supplies evidence.

A tool connection does not grant permission for every possible use. Validate arguments, enforce access rules, and inspect important outcomes. A useful answer depends on both the model choosing a suitable action and the surrounding code carrying it out correctly.

**Where must an unauthorized record update be stopped?**

**Situation:** Claude requests a change to customer B's address while the signed-in user may edit only customer A. The request is correctly formatted. Your prompt already says, "Only make permitted changes."

**Your task:** Explain where the application must check access and when it must block this operation. Say why a sentence in the prompt is not the only protection needed.

<details><summary>Need a hint?</summary>

Identify the component that actually writes the saved record. Which enforced check can stop that write even if the model requests it?

<details><summary>Show answer and explanation</summary>

In the application permission and validation layer before the tool runs, not only in a prompt.

</details>
</details>

### A schema is an interface, not authorization

![A schema is an interface, not authorization](assets/illustrations/tool-schema.svg)

Good tool descriptions improve selection. Server-side checks decide whether a call may execute.

**Example:** Example argument: {"order_id":"ORD-42"}. Shape and permission are separate checks.

A tool schema describes the input structure a tool accepts. Together with the name and description, it helps the model recognise when to choose the tool and which arguments to provide. Define field meanings, required values, allowed choices, and important preconditions clearly. Similar tools need descriptions that explain their differences.

For example, “search orders” and “update order” serve different purposes. A search phrase is not necessarily a unique order ID. If the update tool requires an ID from a verified lookup, explain that requirement. Otherwise, a plausible-looking value may reach the wrong operation or target the wrong record.

A schema can check that an ID is text without proving the ID belongs to the user. The implementation must still apply business rules and access checks. Good descriptions improve tool selection; they do not replace the code responsible for safe and correct execution.

**Does a valid order_id prove that the caller may read that order?**

**Situation:** A lookup request contains valid JSON and an order_id string in the expected format. The identifier belongs to a different customer. Your input schema checks field names and types but has not checked access.

**Your task:** Explain what schema validation proves and what authorization must still establish. State whether the lookup should return the protected record yet.

<details><summary>Need a hint?</summary>

The shape of an identifier does not identify the caller's rights over its target. Treat those as separate questions.

<details><summary>Show answer and explanation</summary>

No. Schema validation checks shape. Authorization checks access to that particular record.

</details>
</details>

### Match every tool result to the right request

![Match every tool result to the right request](assets/illustrations/tool-messages.svg)

A result for call_8 cannot satisfy a pending request identified as call_7.

**Example:** Conceptual message-block order for a custom tool exchange; preserve required blocks unchanged.

After the application executes a requested tool, it sends the result back in the required message structure. The tool-use ID connects that result to the particular request that caused it. Matching IDs matters when several calls occur, because the model needs to know which evidence answers which request.

Suppose one call looks up an order and another checks a refund policy. Each result must remain associated with its own request. If the order lookup fails, return that failure honestly instead of supplying a success-shaped placeholder or unrelated assistant text. The model can then explain the limitation or choose an appropriate next step.

Returning a result is a continuation of the tool exchange, not a new user request. Preserve the required roles and content blocks. A function finishing, its result reaching the model, and the final answer satisfying the user are separate stages that need separate checks.

**Why can a successful tool operation still produce an invalid API exchange?**

**Situation:** The order lookup runs and returns the correct data. Your next model request is rejected because the conversation was assembled incorrectly. The assistant request, tool result and matching identifier must use the format required by the API.

**Your task:** List what you would inspect in the messages sent back to the model. Explain the difference between successful execution and a valid conversation continuation.

<details><summary>Need a hint?</summary>

Follow the result's role, content block, position and ID. Does it answer the same pending tool request that the assistant produced?

<details><summary>Show answer and explanation</summary>

The application may send the wrong role, block structure, ordering or matching ID.

</details>
</details>

### Retrieval supplies evidence before the answer

![Retrieval supplies evidence before the answer](assets/illustrations/retrieval.svg)

Inspect retrieval separately from generation: a correct answer needs the right evidence.

**Example:** Example: find the relevant refund-policy section before answering a refund question.

Retrieval-augmented generation, usually shortened to RAG, means finding relevant external material before asking a model to answer. Retrieval is the search-and-fetch step. Generation is the step that turns the question and selected evidence into a response. The approach helps when answers depend on documents beyond the information already supplied to the model.

For a company-policy question, a search system might select the relevant leave-policy paragraphs and include them with the user's question. Claude can then explain those paragraphs. The system must first have the right documents, find the right passages, and use them accurately. Each stage can cause a different failure.

RAG does not make every answer true automatically. A retrieved passage may be outdated, irrelevant, or private to another user. Check access, preserve source details, and verify that the answer stays within the evidence. Fluent wording cannot repair a missing or incorrect source.

**Can the answer-writing stage use evidence it never received?**

**Situation:** Your document store contains the correct answer. However, the search stage returns unrelated passages, so the model writing the final answer never sees the relevant paragraph. Retrieval means finding and fetching useful source information.

**Your task:** Identify which part of the process you would inspect first. Explain why rewriting only the final answer prompt may leave the underlying failure unresolved.

<details><summary>Need a hint?</summary>

Trace the required fact from the stored document to the selected passages and then into the model's input. Where does it disappear?

<details><summary>Show answer and explanation</summary>

A better prompt alone may not solve it. Fix document preparation or retrieval and verify the passage returned.

</details>
</details>

### Chunk by useful meaning, not only length

![Chunk by useful meaning, not only length](assets/illustrations/chunking.svg)

Evaluate chunking with real questions; there is no universally perfect chunk size.

**Example:** Example: keep a refund exception with the policy condition that limits it.

Chunking means dividing a document into smaller sections for storage and search. A chunk should contain enough information to make sense when retrieved on its own. Document headings, paragraph boundaries, and related explanations help determine useful divisions. Choosing a length is a trade-off rather than a universal fixed rule.

A very small chunk might state a refund deadline but omit the conditions that change it. A very large chunk might contain the deadline along with several unrelated policies, making the useful evidence harder to find and use. Keep closely related conditions together when they are needed to interpret the rule.

Test chunking with real questions. Check whether the retrieved passages contain both the answer and its necessary context. If users ask about exceptions, the test set should include exceptions. A convenient number of characters per chunk is not evidence that the resulting search works well.

**Why can one sentence become misleading when retrieved without its conditions?**

**Situation:** A policy says, "For approved administrators handling this case, it is permitted." The search system retrieves only "it is permitted" and leaves out the earlier condition. The answer-writing model sees the fragment alone.

**Your task:** Explain the risk in using this retrieved sentence. Describe what the selected passage needs to preserve for a supported interpretation.

<details><summary>Need a hint?</summary>

Ask who or what the permission applied to in the full document. Would the isolated fragment allow a broader conclusion than the original text?

<details><summary>Show answer and explanation</summary>

The missing earlier condition may say only after manager approval. Preserve the needed context.

</details>
</details>

### Meaning and exact words retrieve different clues

![Meaning and exact words retrieve different clues](assets/illustrations/hybrid-search.svg)

Hybrid retrieval can improve coverage, but still needs relevance evaluation.

**Example:** Example: combine an exact error code match with a paraphrased troubleshooting description.

A multi-index RAG pipeline searches more than one organised collection or search representation. For example, it may combine word-based search with meaning-based search. Each method returns candidate passages. The application then removes duplicates and uses a deliberate rule to decide which candidates deserve the limited space in the model's input.

An exact product code might appear strongly in word search, while a question phrased in everyday language finds a useful explanation through embeddings. Combining both can cover different needs. However, the raw scores from different methods are not automatically comparable, so merging results needs a considered ranking approach.

More search results can also introduce irrelevant or conflicting material. Preserve sources, check access, and measure whether the combined system improves useful answers. The goal is better evidence selection, not the largest number of indexes or the most complicated retrieval process.

**Which search method may help when an exact code is being missed?**

**Situation:** The user asks about product XR-42 or incident INC-104. Your meaning-based search returns broadly similar documents but misses the exact identifier. A lexical search looks for matching words or character sequences.

**Your task:** Describe a search change worth testing and how you would evaluate it. Explain why identifiers can need a different emphasis from a paraphrased question.

<details><summary>Need a hint?</summary>

Does the task depend mainly on similar meaning or on the exact characters of the code? Consider combining complementary search methods.

<details><summary>Show answer and explanation</summary>

Lexical matching is useful for exact identifiers; semantic search may help the surrounding question.

</details>
</details>

### Choose the input representation that preserves evidence

![Choose the input representation that preserves evidence](assets/illustrations/multimodal.svg)

A small or unclear visual detail can be misread; inspect important extracted values.

**Example:** File formats, sizes and visual token costs vary by current service support.

An application must represent each input in a format the service supports. Text, images, and PDFs are not interchangeable strings. Images and documents may require particular content blocks, supported file references, or supported URLs. Inline data places the content in the request itself. A reusable file reference points to content uploaded through an available file mechanism.

Consider analysing one small image versus repeatedly asking questions about the same large document. Inline input may suit the first task, while a supported reusable file route may reduce repeated transfer for the second. Neither choice removes the need to check supported formats, request limits, access restrictions, and how the service processes the supplied content.

High-volume processing adds a scheduling choice. Independent requests that can wait may suit a batch service, which accepts work for later completion. Interactive questions need a response while the user waits. Decide from input size, reuse, independence, and the required deadline rather than choosing one encoding or execution route for every situation.

**How should the assistant handle an unreadable invoice total?**

**Situation:** You upload a scanned invoice. The total is blurred, and two digits could be read in more than one way. The assistant is expected to extract an accurate amount, not estimate a plausible bill.

**Your task:** Explain what the assistant should report and what evidence would be needed to finish reliably. Say why a confident guess would not satisfy the extraction task.

<details><summary>Need a hint?</summary>

Can the essential number actually be read from the supplied page? Identify the difference between missing evidence and a difficult but supported calculation.

<details><summary>Show answer and explanation</summary>

No. Improve the input or flag the uncertainty and verify the amount against readable evidence.

</details>
</details>

### More reasoning is a measured trade-off

![More reasoning is a measured trade-off](assets/illustrations/thinking-choice.svg)

Reasoning settings and model choice are separate decisions; extra effort is not automatic correctness.

**Example:** The diagram shows a decision process, not an API feature-support guarantee.

Extended thinking gives a supported model additional reasoning work before or during its answer. That work can help when several constraints must be considered together. It also consumes time and tokens, the units used to process input and output. More reasoning is therefore a choice to test, rather than a setting that always improves results.

A request to find a date in a short paragraph may need little analysis. Planning a change that must satisfy several conflicting requirements may benefit from more. Compare the outputs on representative tasks, check their correctness, and measure the delay and cost. A convincing explanation of the reasoning is not independent proof that the conclusion is right.

Tool conversations can require returned thinking blocks and their signatures to remain intact when the conversation continues. Preserve the API's required message structure rather than rewriting those blocks into a summary. Exact settings vary by supported model and API version, so verify implementation details before copying a course example into working code.

**Does a straightforward lookup need the largest reasoning setting?**

**Situation:** The user supplies an exact order ID and only wants its saved delivery status. Your application has a tool that can retrieve that record. You can choose different models and reasoning effort, which means how much extra model work to spend on the task.

**Your task:** Explain how you would choose a model and reasoning setting. Say what evidence would justify paying more or making the user wait longer.

<details><summary>Need a hint?</summary>

Ask what work actually requires reasoning here and what is already determined by the saved record. Compare measured results rather than assuming bigger is better.

<details><summary>Show answer and explanation</summary>

No. Test whether extra reasoning improves that task enough to justify its latency and cost.

</details>
</details>

### A citation connects one claim to supporting evidence

![A citation connects one claim to supporting evidence](assets/illustrations/citations.svg)

Citing a real document does not make every claim about it correct.

**Example:** Example: cite the exact refund exception rather than an unrelated policy paragraph.

A citation connects a claim to the source offered as evidence for it. Its purpose is to let the reader inspect the support, not merely to make an answer appear researched. Check whether the cited passage supports the exact statement, including its conditions, date, and scope.

Suppose an answer says a policy allows refunds within a particular period. A citation to a general help page is not enough if that page never states the period or applies to a different product. The relevant passage must support the actual claim, and any important exceptions should remain visible in the explanation.

A correctly attached citation also does not prove the source itself is true or current. Source quality and accurate use are separate questions. For important decisions, inspect the original material and acknowledge disagreements or gaps. Do not invent a supporting reference when the available evidence cannot establish the answer.

**Does a relevant-looking source actually support the claim being made?**

**Situation:** An answer confidently states that a customer has a refund right and cites an article. On inspection, the linked passage explains shipping times rather than refunds. A citation is a pointer to evidence, not a guarantee that the evidence supports the claim.

**Your task:** Explain how to judge this citation. State what you would need to see in the source before accepting the refund claim.

<details><summary>Need a hint?</summary>

Compare the precise statement in the answer with the precise passage and its conditions. Sharing a general topic is not the same as supporting the claim.

<details><summary>Show answer and explanation</summary>

No. The cited passage must support the refund claim and its conditions.

</details>
</details>

### Reuse a stable prefix, not a saved final answer

![Reuse a stable prefix, not a saved final answer](assets/illustrations/prompt-cache.svg)

Caching and durable memory are different. Cache eligibility and lifetime are service-specific.

**Example:** Conceptual reuse only; verify the provider's current caching conditions and accounting.

Prompt caching reuses eligible computation for an unchanged beginning of the input across requests. It can help when many requests share substantial stable material, such as application instructions or reference documents. The shared beginning is called a prefix. Caching concerns processing that input, rather than storing a final answer for every later question.

Imagine several questions about the same unchanged handbook. The stable handbook material may be eligible for reuse while each question differs. The handbook still forms part of the request's context, meaning the information available to the model. Caching is not unlimited memory and does not make the input disappear from the context budget.

Arrange stable material deliberately and inspect actual usage to see whether reuse occurred. Eligibility and savings depend on service rules and the requests you send. Keep correctness first: retaining an outdated document for better cache reuse would preserve the wrong evidence.

**Does reusing a cached input remove the need to check the new answer?**

**Situation:** Several requests use the same long policy document at the beginning of their input. Prompt caching can reuse eligible processing of that stable prefix, meaning the unchanged beginning. Each request still asks a new question and produces a new response.

**Your task:** Explain what caching reuses and what it does not establish. State whether the application may skip validation of the newly generated answer.

<details><summary>Need a hint?</summary>

Separate work saved while processing the input from correctness of the new output. The policy may be unchanged while the requested conclusion is different.

<details><summary>Show answer and explanation</summary>

No. The model still produces a new result that needs the appropriate validation.

</details>
</details>

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Test a capability before adding the full agent

![Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

MCP Inspector lets you interact directly with a server's advertised capabilities. You can discover what it offers, enter arguments, and inspect returned data or errors before building a conversational interface. This separates server testing from questions about whether a model chooses the right tool in a larger task.

For example, call a document-update tool with a known ID and a new title. After the tool reports success, read the document again and check that exact title. Then try an unknown ID and an invalid value. A useful failure identifies the problem without changing unrelated data.

The success message tells you what the tool reports. Inspecting the resulting document establishes whether the intended change occurred. Both kinds of evidence are useful, but they support different claims. A successful Inspector test does not automatically prove that a complete assistant handles permissions, selects tools correctly, or answers the user accurately.

**What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

<details><summary>Show answer and explanation</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>
</details>

### A resource supplies context; a prompt supplies messages

![A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

An MCP prompt is a reusable message template published by a server. Arguments let the same template fit different inputs, such as a selected document or review focus. Fetching the template returns messages that the host application can use in a conversation. It does not automatically run the operations described in those messages.

For example, a document-review template may suggest reading a file, checking a policy, and writing recommendations. The host still needs available tools or resources for the evidence. If the template says a change was saved, that sentence is not a result confirming that any change happened.

External templates remain subject to the application's trust rules. They cannot give themselves permission to override trusted instructions or access protected information. Reuse can make a familiar task more consistent, but the host still checks the requested work, preserves the user's goal, and verifies any action it executes.

**Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>
</details>

### Inspect, plan, change and review

![Inspect, plan, change and review](assets/illustrations/code-workflow.svg)

The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

Explore, plan, code, and commit describe different stages of a reliable change. Exploration finds relevant files and constraints. Planning chooses a focused approach. Coding implements it. A commit records a reviewed set of changes in version control, the system used to track project history. Skipping exploration can spread an early wrong assumption into many files.

For a form fix, first trace how the input reaches the search function. Then plan where to validate it and how the interface should explain the problem. Make the smallest change that meets the requirement, inspect the diff, and run checks for the affected behavior. A diff shows exactly what text changed between versions.

Review before committing so that accidental edits, unrelated files, or private information are not included. A commit is a useful checkpoint, but it is not a quality certificate. Record what the change does and verify that the tests actually exercise the requirement. The workflow is valuable because each stage supplies evidence for the next decision.

**Why review the actual changes after the assistant says tests passed?**

**Situation:** A coding assistant completes a requested fix and reports that all tests passed. You have not inspected its diff, meaning the lines added, removed or changed. The report may not mention unrelated edits or changes to the tests themselves.

**Your task:** Explain what you would review before accepting the work. Distinguish evidence that tests ran from evidence that the whole change stays within the request.

<details><summary>Need a hint?</summary>

Look at the actual files and the relevant test results. Could a test pass after its important assertion was weakened?

<details><summary>Show answer and explanation</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>
</details>

### Use a fixed workflow when the steps are known

![Use a fixed workflow when the steps are known](assets/illustrations/workflow-patterns.svg)

Use adaptive agents when the next useful step depends on observation and cannot be fixed ahead.

**Example:** Example chain: extract fields, validate them, then format a report.

A workflow follows steps chosen beforehand. An agent chooses its next action based on what it observes while working toward a goal. These are useful design distinctions rather than competing labels for the most advanced system. Use the simplest arrangement that reliably covers the task and makes failures understandable.

A fixed invoice process might extract fields, validate them, and produce a report in that order. An investigation may require an agent to decide which record to inspect next after seeing a result. A system can combine both: a predictable outer process with limited adaptive decisions inside one stage.

Flexibility introduces more possible paths, so define permissions, work limits, and stopping conditions. Check outcomes rather than assuming independence produces quality. An agent should stop or seek missing information when useful progress is no longer possible instead of repeating actions indefinitely or inventing evidence.

**Can these three document summaries run independently?**

**Situation:** You have three unrelated documents, each needing the same kind of summary. No summary requires facts from another document. Afterward, the application will collect the three outputs into one report.

**Your task:** Choose a suitable fixed workflow pattern and explain why. Identify what must still be checked when the results are brought together.

<details><summary>Need a hint?</summary>

Draw a dependency arrow only when one task needs another's result. Do any such arrows exist between the three summaries?

<details><summary>Show answer and explanation</summary>

Parallelization may fit if the calls are independent and the total resource cost is acceptable.

</details>
</details>

## 12. Introduction to Model Context Protocol

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### Test a capability before adding the full agent

![Test a capability before adding the full agent](assets/illustrations/mcp-inspector.svg)

Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

MCP Inspector lets you interact directly with a server's advertised capabilities. You can discover what it offers, enter arguments, and inspect returned data or errors before building a conversational interface. This separates server testing from questions about whether a model chooses the right tool in a larger task.

For example, call a document-update tool with a known ID and a new title. After the tool reports success, read the document again and check that exact title. Then try an unknown ID and an invalid value. A useful failure identifies the problem without changing unrelated data.

The success message tells you what the tool reports. Inspecting the resulting document establishes whether the intended change occurred. Both kinds of evidence are useful, but they support different claims. A successful Inspector test does not automatically prove that a complete assistant handles permissions, selects tools correctly, or answers the user accurately.

**What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

<details><summary>Show answer and explanation</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>
</details>

### A resource supplies context; a prompt supplies messages

![A resource supplies context; a prompt supplies messages](assets/illustrations/resources-prompts.svg)

Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

An MCP prompt is a reusable message template published by a server. Arguments let the same template fit different inputs, such as a selected document or review focus. Fetching the template returns messages that the host application can use in a conversation. It does not automatically run the operations described in those messages.

For example, a document-review template may suggest reading a file, checking a policy, and writing recommendations. The host still needs available tools or resources for the evidence. If the template says a change was saved, that sentence is not a result confirming that any change happened.

External templates remain subject to the application's trust rules. They cannot give themselves permission to override trusted instructions or access protected information. Reuse can make a familiar task more consistent, but the host still checks the requested work, preserves the user's goal, and verifies any action it executes.

**Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>

## 13. Model Context Protocol: Advanced Topics

### MCP connects an application to reusable capabilities

![MCP connects an application to reusable capabilities](assets/illustrations/mcp-architecture.svg)

MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>

No. The host and server must enforce the intended access and action rules.

</details>
</details>

### The server asks the client to perform generation

![The server asks the client to perform generation](assets/illustrations/mcp-sampling.svg)

Sampling is not a transfer of the client's model credentials to the server.

**Example:** Example: a research server asks the host to summarize retrieved material.

In MCP, sampling means a server asking its connected client to run a model-generation request. This is different from sampling within text generation, where settings affect how output is selected. The same word has two meanings, so use the surrounding task to identify which one the lesson discusses.

For example, a server handling a document task might ask the client for a short model-generated summary as part of its work. The client decides how to handle that request through its supported model access and returns an appropriate result. The server does not receive unrestricted possession of the client's credentials.

The client's policies and supported capabilities still apply. A server request cannot bypass access rules merely by being part of the protocol. Keep the requested model work, its authorization, and the returned result visible so you can explain who was responsible for each step.

**Who controls model access during MCP sampling?**

**Situation:** An MCP server asks the connected client to run a model-generation request. This interaction is called MCP sampling. It differs from token sampling, which concerns choosing possible next pieces of generated text.

**Your task:** Explain who sends the request and who decides whether and how to use model access. Say whether the server may assume unlimited access to the client's credentials or budget.

<details><summary>Need a hint?</summary>

Follow the direction of the request. Which side owns the model connection and the policy governing its use?

<details><summary>Show answer and explanation</summary>

No. Client capability, policy, limits and user control still apply.

</details>
</details>

### Intermediate updates are not the final result

![Intermediate updates are not the final result](assets/illustrations/notifications.svg)

A progress count reaching its total is weaker evidence than a verified final output.

**Example:** Example: document conversion emits updates while the client waits for the completed file.

Logs and progress notifications both report information, but they serve different purposes. A log describes a diagnostic event, such as a connection attempt or an error. A progress update reports how far an operation has advanced. A notification is a one-way message that does not require a matching response.

For a job processing documents, a progress update might report that several items have been processed. A log may explain why one item could not be read. Neither message is the same as the final result of the original request. “Started” proves less than completion, and completion counts do not establish correct content.

Use updates to understand activity while still waiting for the operation's result or error. Preserve their relationship to the relevant job. When correctness matters, inspect the actual output rather than treating a full progress bar or an optimistic log message as sufficient evidence.

**Is an export verified if the log only says it started?**

**Situation:** The application starts an export and logs "Export started." The connection then closes. You do not yet have a final success response or a checked output file.

**Your task:** Explain what is known and what remains uncertain. Describe the evidence needed before telling the user the export succeeded.

<details><summary>Need a hint?</summary>

A start message identifies an event near the beginning. What evidence would demonstrate the user's requested result at the end?

<details><summary>Show answer and explanation</summary>

No. Inspect the actual final result or saved file and handle the uncertain state.

</details>
</details>

### Scope description needs actual path enforcement

![Scope description needs actual path enforcement](assets/illustrations/roots.svg)

Roots alone are not an operating-system sandbox.

**Example:** Account for traversal and links in the real filesystem and deployment environment.

Roots describe filesystem locations relevant to an MCP interaction. The client tells the server which locations are in scope for the task. This helps the server understand where useful work belongs, but the description is not an operating-system sandbox. A sandbox is an enforced restriction on what a program can access.

For example, announcing a project folder does not by itself stop server code from opening a file elsewhere. The implementation must check requested paths and enforce the intended read or write limits. A model following a polite instruction is different from code that rejects an out-of-scope operation.

Keep declared scope and enforced permission separate when explaining roots. They can support careful operation, but they do not replace access controls. Verify both the intended folder and the actual path used for an operation, especially when the task can change files or expose private contents.

**Why is matching the start of a path not a containment check?**

**Situation:** A server permits reads inside /work/data. Its check only asks whether a requested path starts with that text. The different directory /work/database-private also starts with those characters.

**Your task:** Explain why this string check is insufficient. Describe the kind of resolved-path relationship that must be checked before accessing a file.

<details><summary>Need a hint?</summary>

Compare a shared sequence of letters with one directory actually being inside another. Account for links and path components that change the resolved destination.

<details><summary>Show answer and explanation</summary>

Similar text is not directory containment. Resolve paths and check the actual allowed boundary.

</details>
</details>

### Local processes and remote services have different channels

![Local processes and remote services have different channels](assets/illustrations/transports.svg)

Local success does not prove remote authentication, sessions or streaming behavior.

**Example:** This comparison omits implementation details that vary by SDK and protocol version.

STDIO is a transport that exchanges messages through a program's standard input and standard output streams. A transport is the channel carrying protocol messages. In this local arrangement, the client starts the server as a subprocess, meaning a separate program that the client launches and manages.

Standard output carries protocol data, so unrelated diagnostic text must not be mixed into it. An extra printed log line can be mistaken for part of the message stream and break communication. Keep logs on an appropriate separate channel while preserving the expected message structure.

Check the stages separately: the server process starts, initialization completes, and a requested operation returns the expected result. A visible running process establishes only the first stage. Local communication also does not remove the need for path checks, caller access rules, or accurate reporting of an operation's outcome.

**Why can a debugging print break a local STDIO connection?**

**Situation:** A local MCP server exchanges structured protocol messages with its client through standard output, often called stdout. During debugging, the developer prints "Starting lookup..." to the same channel between those messages.

**Your task:** Explain why an innocent-looking log line can break communication. Describe how diagnostic output should be separated from protocol traffic.

<details><summary>Need a hint?</summary>

Consider what the client expects to parse from every item on that channel. Is the debugging sentence a valid protocol message?

<details><summary>Show answer and explanation</summary>

Stdout carries protocol messages. Incidental text can corrupt the expected message stream.

</details>
</details>

### Requests expect a result; notifications do not

![Requests expect a result; notifications do not](assets/illustrations/json-rpc.svg)

Initialize and negotiate supported capabilities before ordinary protocol operations.

**Example:** Conceptual MCP message roles. Use the supported protocol version for exact structures.

MCP messages use structured JSON data and distinguish requests, responses, and notifications. JSON is a text format for named fields, values, and lists. A request carries an ID so its response can be matched to it. The response supplies a result or an error. A notification does not require a matching response.

If several operations are active, matching IDs prevent one result from being mistaken for another. Before ordinary work begins, initialization exchanges protocol and capability information. Capabilities describe supported kinds of interaction, helping both sides understand what the connection can actually do.

MCP can support messages in both directions when the relevant capabilities are available. Determine the message kind and direction before deciding how to handle it. Receiving a notification does not create an unanswered request, and receiving a well-formed response does not by itself establish that the underlying business result is correct.

**Does every progress update need a normal response message?**

**Situation:** An MCP operation sends several progress notifications during a long task. Requests carry IDs and expect a matching result or error; notifications are a different kind of protocol message.

**Your task:** Explain whether each progress notification should receive its own ordinary result. Distinguish the intermediate updates from the response to the original operation.

<details><summary>Need a hint?</summary>

Classify the message before choosing a reply format. Is it asking for a result, or announcing information while another request continues?

<details><summary>Show answer and explanation</summary>

No. Notifications differ from requests and do not require a matching result.

</details>
</details>

### Session state must survive the deployment design

![Session state must survive the deployment design](assets/illustrations/http-state.svg)

Session flags, streaming responses and supported features depend on the implementation.

**Example:** Example: a load balancer routes consecutive requests to two server instances.

State is information retained between related requests. A stateful session relies on some retained session information; a stateless arrangement processes a request from its supplied inputs without depending on that saved session state. These choices affect how a hosted MCP service manages connections and scales across running instances.

A replica is another running instance of the same service. If related requests reach different replicas, a stateful design may need coordination so the next instance has the required information. Stateless operation can simplify some scaling concerns, but it may change the server-initiated interactions demonstrated by a particular example.

SDK options for session state, JSON responses, and streaming depend on the implementation. Do not combine settings merely because each works separately in a different demonstration. Test the exact deployment mode and capabilities you intend to use together, including failures and reconnects, and verify what state each operation actually requires.

**What happens when the next request reaches a server without its session state?**

**Situation:** A service runs on two instances. The first request creates session information only in instance A's memory. A later request from the same session is sent to instance B, which does not have that earlier information.

**Your task:** Explain which session behavior may fail and what deployment choice must be considered. Avoid assuming that adding another server copy automatically preserves continuity.

<details><summary>Need a hint?</summary>

List what the later request needs to know about the earlier exchange. Where is that information stored, and can the receiving instance access it?

<details><summary>Show answer and explanation</summary>

Session continuity or server-to-client communication. Coordinate state or design/test stateless operation.

</details>
</details>

### Recall the mechanism before checking the notes

![Recall the mechanism before checking the notes](assets/illustrations/memory-recall.svg)

Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

Recognizing a familiar term while reading is different from being able to use it. Recall means producing an explanation without seeing the notes. Transfer means applying the same idea to a new situation. These checks reveal gaps that can stay hidden when you only reread a paragraph that already feels familiar.

After learning about tool use, close the notes and explain what happens when Claude asks to look up an order. Name the model's request, the application code that runs the lookup and the result sent back. Then consider a changed situation, such as a failed lookup or a disconnected response, and explain what would need checking.

Try before opening the hint. Use the hint to guide your next attempt, then compare your explanation with the answer. Correct the specific missing step and test yourself on another example. A short accurate explanation with a working example is more useful evidence of understanding than repeating every sentence in the lesson.

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>
