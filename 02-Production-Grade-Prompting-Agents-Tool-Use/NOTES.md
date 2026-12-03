# 02. Production-Grade Prompting, Agents & Tool Use

28 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

## Expanded reference notes

- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)
- [claude-api-final-lessons.md](../Reference-notes/claude-api-final-lessons.md)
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

<a id="c02-l001"></a>
#### 001. What you will be able to do by the end

A production application serves real requests without a developer watching every answer. A good prompt is only one part of that application. The surrounding code also decides what information Claude receives, which tools it may request, how results are checked, and what happens when a service stops responding or a user cancels.

Imagine a support assistant that checks an order and drafts a reply. The customer might omit the order number, the order service might be unavailable, or the response might arrive only halfway. The application needs a defined response to each situation. Otherwise, the assistant may sound helpful while giving information it never verified.

The learning goal is to connect these parts into a dependable process. Start by stating what counts as success and which actions need permission. Then practise following a request from the user's message through tool execution to the final answer. Check the actual result, including failures, rather than judging the prompt in isolation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

### Prompting Craft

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

![Diagram: More reasoning is a measured trade-off](../assets/illustrations/thinking-choice.svg)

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

![Diagram: Partial output stays provisional](../assets/illustrations/streaming.svg)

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

![Diagram: Reduce irrelevant context before it accumulates](../assets/illustrations/context-management.svg)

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

![Diagram: An agent decides its next step from feedback](../assets/illustrations/agent-loop.svg)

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

![Diagram: Choose where state belongs](../assets/illustrations/memory-scope.svg)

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

![Diagram: Match the input route to the workload](../assets/illustrations/batch-input.svg)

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

