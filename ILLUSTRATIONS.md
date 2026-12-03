# Illustrated topic guide

74 original diagrams for the saved study notes. Every course section has a topic diagram, and every listed lesson maps to a relevant visual.

[Open the illustrated reading guide](ILLUSTRATIONS.html)

## 01. MSO Foundations

### From a request to a verified result

![From a request to a verified result](assets/illustrations/learning-map.svg)

The task is complete when the result meets the goal, not when a model stops writing.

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

### A context window has competing uses

![A context window has competing uses](assets/illustrations/context-budget.svg)

Keep useful evidence and reserve room for the response. More history is not always better.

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

### The same prompt can produce different wording

![The same prompt can produce different wording](assets/illustrations/sampling.svg)

Grade the required meaning and behavior; use exact text only when exact text is required.

**Example:** Example: summarize the same support ticket several times.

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

**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>
</details>
