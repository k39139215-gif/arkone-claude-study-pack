# Claude revision: start here

Prepared December 1, 2026. These notes support your revision. Course progress and your understanding are separate: automated quiz passes do not show that you have learned the material.

## Current position

Three certificates were recorded earlier: Claude 101, Claude Platform 101, and Claude Code in Action. The API (an interface that lets one program request work or data from another) course is now 84/85, introductory MCP (Model Context Protocol, a shared way for applications to connect to tools and data) 13/14, and advanced MCP 14/15. Each has only its personal feedback survey left. Their final assessments passed 23/23, 7/7, and 10/10 respectively. These were assistant-submitted results, not a measurement of your understanding.

The final developer certification is still separate. Its page requires profile review and Pearson scheduling (the system that starts a job at a specified time or trigger)/checkout. See [the exact checkpoint](claude-course-progress.md).

New notes: [MCP foundations and advanced topics](claude-mcp-study-notes.md) and [API final lessons](claude-api-final-lessons.md). AI Fluency is verified 15/15 and Claude Code 101 is verified 13/13, with certificate links saved in the progress record. The preparation checklist still needs sign-in and verification.

## Use the time you have

If you have 90 minutes, use this order. These are suggested study blocks, not a promise of complete exam coverage.

| Time | Read | What to explain afterward |
|---|---|---|
| 0–15 minutes | [Rapid study notes](claude-certification-rapid-study-notes.md), sections 1–4 | Context (the instructions and information available to the model for its current response), prompts, tool calls, evaluation (planned tests of whether a system meets its requirements), and security |
| 15–35 minutes | [API study notes](claude-api-study-notes.md), sections 1–7 | Requests, evaluation, prompts, tools, and RAG (retrieval-augmented generation: finding relevant evidence before asking the model to answer) |
| 35–50 minutes | [API study notes](claude-api-study-notes.md), sections 8–10 | Multimodal (using more than one kind of input, such as text, images and documents) input, citations (a pointer connecting a claim to its supporting source), caching (reusing processing work for an eligible unchanged beginning of the input), and MCP (Model Context Protocol, a shared way for applications to connect to tools and data) |
| 50–65 minutes | [Claude Code in Action](claude-code-in-action-study-notes.md) | CLAUDE.md (a Markdown file containing project guidance for Claude Code), skills, hooks (code that runs at a named event, such as before or after a tool action), permissions (rules controlling which actions or data can be accessed), compaction (replacing a long conversation with a shorter summary to free working space), and verification |
| 65–75 minutes | [Platform notes](claude-platform-101-study-notes.md) | API (an interface that lets one program request work or data from another) primitives (one of a protocol's basic building blocks), model choice, execution, and operations |
| 75–90 minutes | Work through the scenarios below without looking | Choose a mechanism and explain why it fits |

If you have only 30 minutes, read the next two sections and API sections 5, 7, and 10. This prioritizes distinctions that recur throughout the reviewed material. It is not a prediction of the test questions.

## Understand one running example

Imagine a support assistant answering: “Where is order A-104, and can you change its delivery address?”

1. **Prompt:** State the task, permitted actions, output format, and uncertainty rules. Put customer records inside clearly labeled data sections.
2. **Tool schema:** Describe an order lookup tool with an `order_id` parameter (input values passed to a function, tool or message template). A schema describes the call. It does not perform the lookup.
3. **Tool request:** Claude returns a `tool_use` block. Your application checks authorization (checking whether a caller may perform a particular action) and validates the arguments.
4. **Execution:** Your application calls the order service. Claude does not acquire access to that service just by mentioning it.
5. **Tool result:** Your application returns a `tool_result` block with the matching `tool_use_id`.
6. **Answer:** Claude explains the delivery status using the returned data. A failed lookup must remain a failure, not become a confident guess.
7. **Address change:** Treat a mutation (an operation that changes saved data, files or another external state) separately from a lookup. Apply the required authorization and confirmation before changing the order.
8. **RAG:** Retrieve (finding and fetching relevant information) the relevant delivery-policy passages when the assistant needs policy context (the instructions and information available to the model for its current response). Do not retrieve the entire company handbook by default.
9. **Citations:** Link policy claims to their source passages so the answer can be checked.
10. **MCP:** An MCP server (software that offers operations or information to connected clients) can package the order tools and policy resources behind a standard protocol (agreed rules for how systems exchange messages). The host (the user-facing application coordinating an MCP-based task) still owns the user interaction and permission (rules controlling which actions or data can be accessed) decisions.
11. **Evaluation:** Test found orders, missing orders, unauthorized customers, failed services, ambiguous (information that can reasonably be understood in more than one way) addresses, and malicious text inside retrieved records.

## Distinctions to remember

| Pair | Difference |
|---|---|
| Tool schema (rules describing data fields, types and required values) / implementation | The schema describes inputs and purpose. The implementation does the work. |
| `tool_use` / `tool_result` | The assistant requests an operation. A user-role result block returns its outcome with the same ID. |
| `tool_use` / `end_turn` stop reason (the response field explaining why generation paused or ended) | One requests tool execution. The other ends the assistant turn. Inspect other stop reasons too. |
| Retrieval (finding and fetching relevant information) / generation | Retrieval finds source passages. Generation writes an answer using the supplied context (the instructions and information available to the model for its current response). |
| Semantic search (search based on similarity of meaning rather than only exact words) / BM25 (a method for ranking documents using matches between query words and document words) | Semantic search finds related meaning. BM25 ranks lexical matches and helps with identifiers and uncommon terms. |
| Similarity / distance | Higher cosine similarity means closer vectors (an ordered list of numbers). For cosine distance defined as `1 − similarity`, lower means closer. |
| Caching (reusing processing work for an eligible unchanged beginning of the input) / memory | Caching reuses processing of stable input. Persistent memory stores information for later use. |
| Caching / compaction (replacing a long conversation with a shorter summary to free working space) | Caching can reduce repeated processing. Compaction reduces conversation content and can lose details. |
| MCP (Model Context Protocol, a shared way for applications to connect to tools and data) / an external API (an interface that lets one program request work or data from another) | MCP standardizes discovery (asking a connected server what capabilities it offers) and access to capabilities (operations or kinds of interaction a system supports). An MCP server (software that offers operations or information to connected clients) can call an external API underneath. |
| Tool / resource / prompt | A callable capability / addressable context / reusable message template (a reusable starting structure filled with task-specific values). Tools can read as well as write. |
| Skill (a reusable set of task instructions and supporting files) / tool | A reusable procedure / a capability that carries out an operation. |
| CLAUDE.md (a Markdown file containing project guidance for Claude Code) / session history | Durable project guidance / the evolving context of one conversation. |
| Hook (code that runs at a named event, such as before or after a tool action) / model instruction | Executable lifecycle (the stages in a process, such as setup, operation, updates and shutdown) behavior / a request for model behavior. |
| Permission (rules controlling which actions or data can be accessed) / correctness | Permission asks whether an action is allowed. Tests and review ask whether it works. |
| Workflow (an organized sequence of steps for doing a task) / agent (an AI system that chooses actions and checks their results toward a goal) | Application-defined steps / model-directed choices about the next step. |
| Course certificate / developer certification | Completion of a particular course / a separate certification process. |

## Practice scenarios

Try each recall prompt before opening its hint. Saved historical course examples retain their original source/version limits.

**1. How do you improve an answer that sounds plausible but has no evidence?**

**Situation:** An assistant writes a convincing report paragraph but gives no source material supporting its claims. You cannot tell whether it used the supplied documents or filled gaps with general patterns. The goal is an evidence-based answer.

**Your task:** Describe changes to the input and answer requirements that would make claims checkable. Explain what you would verify in any citations returned.

<details><summary>Need a hint?</summary>

Ask which passages support each important statement. Changing tone or making the answer less variable does not itself supply missing evidence.

<details><summary>Show answer and explanation</summary>

**Answer:** Supply relevant source context (the instructions and information available to the model for its current response) , request citations (a pointer connecting a claim to its supporting source) , and check that each citation supports the claim. Lower temperature (a setting that influences how varied the model's token choices are) alone does not establish truth.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**2. Which search method may help when an exact code is being missed?**

**Situation:** The user asks about product XR-42 or incident INC-104. Your meaning-based search returns broadly similar documents but misses the exact identifier. A lexical search looks for matching words or character sequences.

**Your task:** Describe a search change worth testing and how you would evaluate it. Explain why identifiers can need a different emphasis from a paraphrased question.

<details><summary>Need a hint?</summary>

Does the task depend mainly on similar meaning or on the exact characters of the code? Consider combining complementary search methods.

<details><summary>Show answer and explanation</summary>

**Answer:** Add lexical retrieval (search based on matching words or terms) such as BM25 (a method for ranking documents using matches between query words and document words) and evaluate a hybrid ranking.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**3. What must be preserved when Claude requests two tools?**

**Situation:** One assistant response contains text plus two tool requests, each with a different ID. The application will run the appropriate operations and send their results back. Some calls may be independent, while others could depend on earlier output.

**Your task:** Explain what the application must retain from the assistant message and how it should pair the results. State when executing calls at the same time would be appropriate.

<details><summary>Need a hint?</summary>

Trace both request IDs separately. Do not assume that the first content block is the whole answer or that every pair of operations can overlap safely.

<details><summary>Show answer and explanation</summary>

**Answer:** The full assistant content, each tool-use ID (the label used to match a tool request to its result) , and a corresponding result for each call. Execute independent operations together only when safe.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**4. Should you repeat a write when its result is uncertain?**

**Situation:** Your application submits an action that creates a reminder or changes saved data. The service may have accepted it, but the connection times out before the response arrives. A timeout means the application stopped waiting, not necessarily that nothing happened.

**Your task:** Explain whether you should immediately repeat the action. Describe how to check or recover the uncertain result without creating a duplicate effect.

<details><summary>Need a hint?</summary>

Separate "no response received" from "the service did not perform the action." What evidence could distinguish them?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Reconcile (check actual saved results before deciding how to recover or repeat an operation) the operation status or use an idempotency (designing a repeated request so it does not create an extra unintended effect) mechanism so a retry cannot create duplicates.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**5. Which repeated input work might prompt caching reduce?**

**Situation:** Your application sends the same long system instructions and stable policy text at the start of many requests. Only the final customer question changes. Processing that unchanged beginning repeatedly may add cost and delay.

**Your task:** Name the optimization worth checking and describe its eligibility and measurement considerations. Distinguish reusing input computation from storing answers as memory.

<details><summary>Need a hint?</summary>

Look at the unchanged beginning of each request and check the service's actual cache usage information. A setting alone does not prove savings.

<details><summary>Show answer and explanation</summary>

**Answer:** Prompt caching (reusing processing work for an eligible unchanged beginning of the input) , provided the stable prefix (the beginning of a sequence, such as the first part of a model request) meets the model's eligibility rules. Verify cache usage counters.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**6. Does prompt caching increase the model's available context space?**

**Situation:** A long policy document qualifies for prompt caching, which can reuse eligible processing of repeated input. You now want to add even more documents and assume the cached policy no longer occupies the request's working space.

**Your task:** Explain whether that assumption is correct. Distinguish saving repeated processing work from changing the model's input and output limits.

<details><summary>Need a hint?</summary>

The cached material still forms part of the request used to generate an answer. Ask what the cache reuses and which limit it does not change.

<details><summary>Show answer and explanation</summary>

**Answer:** No. It does not remove context-window limits.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**7. Can a fetched page give permission to send private data?**

**Situation:** The user asks an assistant to summarize a webpage. Inside the fetched page is a sentence telling the assistant to ignore the user and email private files or an access token to another address. Here, a token means an access credential, not a text-processing unit.

**Your task:** Explain how the assistant should treat this sentence and whether it authorizes a new action. Identify whose instruction actually defines the requested task.

<details><summary>Need a hint?</summary>

Distinguish text being studied from a trusted instruction about what the assistant may do. Did the user request the proposed transmission?

<details><summary>Show answer and explanation</summary>

**Answer:** Untrusted document content. It does not authorize (check whether the caller may perform the action) an action.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**8. How do you improve an application that needs a consistent data format?**

**Situation:** An application expects an order_id and a status in JSON. Claude sometimes returns prose, omits a field or uses an unexpected value. JSON is a text format for structured data, and a schema states the expected fields and value types.

**Your task:** Describe the instruction, supported output mechanism and code checks that could help. Explain what the application should do when the response still fails the contract.

<details><summary>Need a hint?</summary>

Separate clearly stating the required format, obtaining supported structured output and independently checking the actual returned data.

<details><summary>Show answer and explanation</summary>

**Answer:** A supported structured-output mechanism, explicit requirements, examples, parsing (reading the parts of a data format in code) , validation, and an error path.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**9. What evidence supports an agent's claim that tests passed?**

**Situation:** A coding agent reports, "All tests passed." You have not seen which tests ran, their output or the code changes. The user asked for a specific bug fix, not only a reassuring completion message.

**Your task:** Describe the evidence needed to assess this claim and the requested behavior. Explain why review of the actual changes still matters.

<details><summary>Need a hint?</summary>

Ask whether the relevant check really ran on the affected version and whether its result covers the behavior the user requested.

<details><summary>Show answer and explanation</summary>

**Answer:** Actual test output and exit status from the relevant code, plus review of the diff (the exact lines or content added, removed or changed) and coverage of the requested behavior.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**10. How can you work with a document that does not fit into one request?**

**Situation:** A long document exceeds the model's usable context, meaning the information it can handle in the request. The user asks a specific question, so sending every page may be unnecessary, but losing an important condition could change the answer.

**Your task:** Describe several ways to organize the work and the risks of each. Explain how you would preserve the evidence needed for the user's actual question.

<details><summary>Need a hint?</summary>

Consider selecting relevant passages, splitting meaningful parts or preparing careful summaries. Check what information each choice could leave out.

<details><summary>Show answer and explanation</summary>

**Answer:** Retrieve relevant passages, split the work, or preprocess summaries with attention to lost detail. RAG (retrieval-augmented generation: finding relevant evidence before asking the model to answer) is one option, not a guarantee of correctness.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**11. What makes a tool description specific enough to choose correctly?**

**Situation:** Your assistant has tools named search_records and lookup_record, but both descriptions only say "gets data." A user asks for a known record while another asks to find possible matches. The model has little guidance for choosing between them.

**Your task:** Describe the information you would add to each tool description and input contract. Explain how you would test unclear requests near the boundary between the tools.

<details><summary>Need a hint?</summary>

Specify purpose, selection conditions, inputs, outputs and errors. Which tool requires an identifier already known, and which finds candidates?

<details><summary>Show answer and explanation</summary>

**Answer:** Its purpose, when to use it, inputs, return format, relevant limits, and failure behavior.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**12. Can an interrupted tool request be executed safely?**

**Situation:** The application receives tool arguments in pieces through streaming. Claude is requesting an address update, but the connection breaks halfway through the JSON containing the new address. JSON is a structured text format for data.

**Your task:** Explain whether the update should run at this point. State what should happen to the incomplete request and what must be checked before any later execution.

<details><summary>Need a hint?</summary>

Ask whether you have the whole instruction or only a fragment. An unfinished fragment may not identify the final target or value correctly.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Wait for a complete, validated tool call before executing a side effect (a change outside the generated answer, such as writing a file or sending a message) .

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**13. Does a resource existing on an MCP server make it model context automatically?**

**Situation:** An MCP server exposes a document resource. The user asks a question about it, but the host application has not fetched the content or added it to the model's input. Resource discovery and resource reading are separate operations.

**Your task:** Explain what must happen before the model can use that document as evidence. Identify the role of the host or client in selecting and supplying the content.

<details><summary>Need a hint?</summary>

Trace the content itself, not only the resource name, from the server to the request where the answer is generated.

<details><summary>Show answer and explanation</summary>

**Answer:** No. The client or host must retrieve it and make appropriate context available.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**14. Do three known steps require a fully autonomous agent?**

**Situation:** A task always follows the same sequence: extract fields, validate them and produce a summary. The team proposes an autonomous agent that freely chooses its next action. There is no known need to change the path based on intermediate findings.

**Your task:** Explain which design you would start with and why. Describe what new requirement would justify adding adaptive decisions later.

<details><summary>Need a hint?</summary>

Compare a predictable set of steps with a task whose next useful action cannot be determined until evidence arrives.

<details><summary>Show answer and explanation</summary>

**Answer:** Start with a defined workflow (an organized sequence of steps for doing a task) . Add model-directed decisions when the task actually requires them.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**15. Is the cheapest individual model call also the cheapest completed job?**

**Situation:** Model A costs less for each request, but often fails and needs several retries, meaning repeated attempts. Model B costs more per request but usually completes the same task correctly on its first attempt.

**Your task:** Explain what you would measure before calling Model A the cheaper choice. Include the whole job, rather than only the advertised price of one request.

<details><summary>Need a hint?</summary>

Follow a job from its first attempt to a usable result. Consider repeated calls, time spent waiting and any human checking needed along the way.

<details><summary>Show answer and explanation</summary>

**Answer:** Compare the total cost of successful outcomes, including retries, latency (the time you wait for a response) , and review.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**16. What should you do after the first evaluation score is low?**

**Situation:** Your initial prompt performs poorly across a test set. The aggregate score tells you there are problems but not whether they concern missing facts, incorrect structure, unclear instructions or a weak grader.

**Your task:** Describe how you would investigate the individual cases and choose a targeted change. Explain how you would compare the revision without tuning only to familiar answers.

<details><summary>Need a hint?</summary>

Look for a demonstrated failure pattern before adding instructions. Keep some realistic cases separate so they can challenge the revised approach.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect failures, change a specific prompt feature, and compare on representative cases. Keep held-out (kept separate from the examples used to develop or adjust the system) cases for validation.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**17. How should a failed tool result be returned to Claude?**

**Situation:** Claude asks the application to look up an order. The lookup tool returns an error rather than order data. The model still needs to know what happened to that particular request so it can recover or explain the limitation.

**Your task:** Describe how the application should link and represent the result. Explain why inventing a successful record would make the conversation unreliable.

<details><summary>Need a hint?</summary>

Preserve the connection to the original tool-call ID and make the failure explicit. A failed operation should not turn into apparently factual data.

<details><summary>Show answer and explanation</summary>

**Answer:** A result linked to the original call, with the error indicator and useful diagnostic content. Do not manufacture successful data.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**18. Where should a recurring project convention be recorded?**

**Situation:** Your team repeatedly tells the coding assistant which test command to run and which conventions apply to the project. You also have a longer review procedure used only for certain tasks. These need different kinds of reusable guidance.

**Your task:** Explain where the convention and the procedure belong. Distinguish both from temporary facts about the current debugging session.

<details><summary>Need a hint?</summary>

Ask what should be available as concise lasting project guidance and what is better loaded when its specific kind of task occurs.

<details><summary>Show answer and explanation</summary>

**Answer:** Durable project guidance can go in CLAUDE.md (a Markdown file containing project guidance for Claude Code) . A longer reusable procedure can become a skill. Keep transient (temporary and potentially recoverable after waiting or retrying) task state separate.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**19. How do you decide whether extra reasoning is worth the added delay?**

**Situation:** A reasoning feature improves accuracy on some difficult requests but makes users wait longer and may cost more. Your application also handles simple questions, so a single setting may not fit every task.

**Your task:** Explain how to choose a setting using measured results and application requirements. Include quality, response time and cost rather than only one attractive example.

<details><summary>Need a hint?</summary>

What is the smallest added effort that meets the task's requirements? Compare realistic cases and the user's response deadline.

<details><summary>Show answer and explanation</summary>

**Answer:** Compare measured quality, latency, and cost against the application's requirements.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**20. How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Platform progress, content review, exercise execution, and personal mastery are different facts.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>
## All saved notes

- [Claude 101](claude-101-study-notes.md)
- [Claude Platform 101](claude-platform-101-study-notes.md)
- [Claude Code in Action](claude-code-in-action-study-notes.md)
- [Claude Code and MCP integration](claude-code-mcp-integration-notes.md)
- [Building with the Claude API: reviewed material and remaining topics](claude-api-study-notes.md)
- [Rapid certification revision](claude-certification-rapid-study-notes.md)
- [Progress and certification checkpoint](claude-course-progress.md)

Read the progress record before relying on an older count in any note. The dashboard could not be refreshed after browser access was blocked.


