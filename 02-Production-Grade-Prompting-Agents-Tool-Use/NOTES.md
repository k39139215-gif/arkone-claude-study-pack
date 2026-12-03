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

Build an application that handles real input, tool calls, interrupted responses, growing context (the instructions and information available to the model for its current response) and failures. This goes beyond writing a prompt and reading the answer yourself. Decide what success looks like and how the application should respond to failure before adding more tools or features.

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

State prompts clearly, use reasoning (the model working through a task before giving its answer) when it helps, distinguish tools, assemble streamed (delivering output in pieces as it becomes available) messages safely, manage context (the instructions and information available to the model for its current response), limit agent (an AI system that chooses actions and checks their results toward a goal) actions, choose memory scope and select the right input route. Test how these parts work together. A prompt that passes by itself does not prove that the whole application handles failures correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

<a id="c02-l028"></a>
#### 028. Key terms from this module

SDK means a library of ready-made code for a service. Schema means the rules for data fields and types. An agent loop (the repeated process of choosing an action, running it and inspecting the result) repeats a decision, action and observation. Context (the instructions and information available to the model for its current response) is the working information in a request. Memory is saved state. Streaming delivers pieces as they arrive. Batching (submitting independent jobs for processing later, with a result for each job) submits independent jobs for later. A human gate (a pause for human approval before a specific protected action) asks for approval before a protected action.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use)

