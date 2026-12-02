# Practice before you reveal

Original revision questions, not an official exam answer key. Try an answer, reveal a hint if needed, then open the separate answer and explanation.


## 01. MSO Foundations

**1. A prompt has room for 8,000 units of input and output together. Its input already uses almost all of that space. Why can a long answer fail?**

<details><summary>Need a hint?</summary>

Draw one box for the available working space. Which parts must fit inside it?

<details><summary>Show answer and explanation</summary>

**Answer:** The input leaves too little room for the response. Reduce irrelevant input or request a shorter answer, using the actual limits of the chosen model.

**Why:** The context budget is shared working space. A token is a small processing unit, not necessarily a whole word; counting words alone can mislead you.

</details>
</details>

**2. Two runs extract the same correct order number but explain it differently. Should an exact-wording test reject one?**

<details><summary>Need a hint?</summary>

Separate what the task requires from how the sentence happens to be phrased.

<details><summary>Show answer and explanation</summary>

**Answer:** No, unless the task explicitly requires that exact wording. Check the order number, required format and support in the source.

**Why:** Sampling can change wording. An exact-text test can reject a correct answer when meaning and data are what matter.

</details>
</details>

**3. You need to classify tickets, including unclear complaints. Are three almost identical easy examples enough?**

<details><summary>Need a hint?</summary>

Which kind of case has the model not been shown how to handle?

<details><summary>Show answer and explanation</summary>

**Answer:** Add a realistic unclear or boundary example and explain the allowed category or unknown result. Keep it consistent with the instructions.

**Why:** Examples teach a pattern. Easy cases alone leave the difficult decision boundary unspecified.

</details>
</details>

**4. Should a simple known-ID lookup always use the most capable model with the largest reasoning setting?**

<details><summary>Need a hint?</summary>

Which measured benefit would justify the added waiting time and cost?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare suitable models and reasoning settings on realistic examples. Use extra capability only when its benefit justifies its cost and delay.

**Why:** Model choice and reasoning effort are separate decisions. A larger setting does not automatically improve a simple lookup.

</details>
</details>

**5. You have 2,000 independent summaries needed tomorrow, while a user chat needs an answer now. Which work may suit batching?**

<details><summary>Need a hint?</summary>

Which work can wait, and which work has an immediate response deadline?

<details><summary>Show answer and explanation</summary>

**Answer:** The independent summaries may suit a supported batch service. Use an appropriate interactive request for the chat. Streaming can show that chat response as it arrives.

**Why:** Batching processes submitted jobs later. Streaming delivers one response in pieces. An ordinary for-loop is not automatically a provider batch service.

</details>
</details>


## 02. Production-Grade Prompting, Agents & Tool Use

**1. An extractor returns valid JSON but invents a delivery date. What two checks are needed?**

<details><summary>Need a hint?</summary>

A correct container can still hold an unsupported fact.

<details><summary>Show answer and explanation</summary>

**Answer:** Check the schema, meaning the required fields and value types, and check each extracted value against the source. Define a missing value such as null when the source gives no date.

**Why:** Format validation cannot prove factual support. The missing-information rule must be stated and tested.

</details>
</details>

**2. A tool argument arrives halfway and the connection breaks. Should the application run the write?**

<details><summary>Need a hint?</summary>

Has the application received a complete, validated instruction yet?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Keep the last completed conversation state and discard or deliberately recover the unfinished turn. Run the tool only after complete arguments pass validation and permission checks.

**Why:** Streaming fragments can be incomplete JSON. Starting a stream successfully does not establish a usable tool call.

</details>
</details>

**3. A tool finishes correctly, but the next model request rejects its result. What should you inspect?**

<details><summary>Need a hint?</summary>

Follow the label joining the request to its result, along with the message structure.

<details><summary>Show answer and explanation</summary>

**Answer:** Check the matching tool-use ID, message role, content-block structure and ordering. Preserve the required assistant tool-request message and send each result in the prescribed format.

**Why:** Successful tool execution and a valid model conversation are separate requirements.

</details>
</details>

**4. A customer preference must remain available next week. Is replaying every chat the best memory design?**

<details><summary>Need a hint?</summary>

Distinguish temporary working information from a selected fact that must last.

<details><summary>Show answer and explanation</summary>

**Answer:** Save the authorized preference in an appropriate external store with ownership, update rules and access checks. Retrieve only what the later task needs.

**Why:** Conversation context is limited working input. A durable store keeps selected state beyond one session without replaying every event.

</details>
</details>

**5. An agent asks for permission after updating a protected record. Did the approval protect the update?**

<details><summary>Need a hint?</summary>

Place the decision on a timeline relative to the irreversible action.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate the identity, record and proposed change, obtain any required approval before the write, then read the result back.

**Why:** A human gate is a pause before a protected action. A success message alone does not prove the correct record changed.

</details>
</details>


## 03. Claude Code, MCP & Integration

**1. Where do a team convention, a reusable review procedure and a mandatory pre-write check belong?**

<details><summary>Need a hint?</summary>

Separate advice, a method you load when needed, and code that can stop an action.

<details><summary>Show answer and explanation</summary>

**Answer:** Put concise team guidance in CLAUDE.md or appropriate rules, the reusable procedure in a Skill, and the enforced check in permissions or a correctly implemented pre-action hook.

**Why:** These mechanisms have different jobs. Instructions alone are not a hard access barrier.

</details>
</details>

**2. A shared plugin refers to C:/Users/Alex/scripts/review.py. Why might a teammate fail to run it?**

<details><summary>Need a hint?</summary>

Which part of the path exists only on the author's machine?

<details><summary>Show answer and explanation</summary>

**Answer:** The absolute path depends on Alex's computer. Include the script in the package and use the supported project- or plugin-relative path. Test a clean setup elsewhere.

**Why:** Portable packaging removes private machine assumptions and declares required files and dependencies.

</details>
</details>

**3. A local Skill folder works in Claude Code. Can you assume a separate API runtime can read it?**

<details><summary>Need a hint?</summary>

Where does the code actually execute, and which files can that environment see?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Supply the procedure through the target runtime's supported loading or upload method, and verify that its tools and scripts are available too.

**Why:** Knowing instructions and being able to execute their dependencies are separate checks.

</details>
</details>

**4. Does choosing HTTP for an MCP connection also decide who receives its settings?**

<details><summary>Need a hint?</summary>

One choice is a communication method; the other is the audience for configuration.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Choose transport and configuration scope separately. A hosted team service may use HTTP with shared project settings; a personal local service may use a subprocess with personal settings.

**Why:** Where a service runs does not by itself establish access permissions or who inherits its configuration.

</details>
</details>

**5. A key was committed and then removed from the newest file. Is the leak fixed?**

<details><summary>Need a hint?</summary>

Can an earlier commit or log still contain the old value?

<details><summary>Show answer and explanation</summary>

**Answer:** Disable or revoke the exposed key, issue a replacement where appropriate, remove future secrets from shared code and assess earlier history or logs for exposure.

**Why:** Deleting the latest occurrence does not make the disclosed credential secret again.

</details>
</details>


## 04. Production Engineering, Evals & Security

**1. A new prompt looks better on three hand-picked examples. Is that enough to release it?**

<details><summary>Need a hint?</summary>

Were the examples selected to represent real use, and can the check detect failure?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare the starting version and revision on realistic ordinary, difficult and missing-data cases using stated success criteria. Inspect individual failures.

**Why:** An evaluation is a planned test of requirements. A polished demonstration can miss the cases that matter in production.

</details>
</details>

**2. Which grader should check required JSON fields, and which might assess the usefulness of an explanation?**

<details><summary>Need a hint?</summary>

Choose the simplest method able to observe the requirement.

<details><summary>Show answer and explanation</summary>

**Answer:** Use code and a schema/parser for fields and format. For nuanced explanation quality, use a clear rubric with an appropriately checked model or human grader.

**Why:** A model opinion is unnecessary for directly checkable structure. A model grader still needs comparison with trusted human judgments.

</details>
</details>

**3. Two components pass their own tests but disagree on a field name. What test belongs at that handoff?**

<details><summary>Need a hint?</summary>

What test actually connects the producer to the consumer?

<details><summary>Show answer and explanation</summary>

**Answer:** Add an integration test using the real field exchange, and retain an end-to-end case for the user-visible failure.

**Why:** Unit tests check individual parts. Integration tests check their connection; end-to-end tests check the larger user result.

</details>
</details>

**4. A write times out after the service may have saved it. Should you retry immediately?**

<details><summary>Need a hint?</summary>

Unknown response status is different from proof that nothing happened.

<details><summary>Show answer and explanation</summary>

**Answer:** First check the operation status or saved result. Use the service's idempotency mechanism when available, and limit retries to appropriate recoverable failures.

**Why:** Idempotency means repeated requests do not create an extra unintended effect. Blind retries can duplicate writes.

</details>
</details>

**5. A fetched page tells the agent to send a secret to a new address. What should happen?**

<details><summary>Need a hint?</summary>

Does retrieved information have authority to change the user's task or grant access?

<details><summary>Show answer and explanation</summary>

**Answer:** Treat it as untrusted page content. Keep the original instructions and enforce access, destination and action checks before any tool runs.

**Why:** This is prompt injection: content trying to become instructions. Least privilege limits the damage an acting identity can cause.

</details>
</details>


## 05. Accelerators & IP Contribution

**1. A template works only with the original customer ID. What makes it reusable?**

<details><summary>Need a hint?</summary>

What should change through settings rather than edits to core logic?

<details><summary>Show answer and explanation</summary>

**Answer:** Make customer values explicit configuration inputs, validate them, document setup and test a second realistic customer configuration.

**Why:** A reusable asset must work outside the original environment, not merely be a copied collection of files.

</details>
</details>

**2. A maintainer cannot repeat your reported bug. What should accompany the proposed fix?**

<details><summary>Need a hint?</summary>

What would someone without your machine or private account need to check it?

<details><summary>Show answer and explanation</summary>

**Answer:** Provide a minimal reproduction, dependencies and setup, the focused change, suitable test evidence and the necessary contribution rights or attribution.

**Why:** A reviewable contribution makes both the problem and the repair independently checkable.

</details>
</details>

**3. For a call-summary tool, separate a functional requirement from a residency requirement.**

<details><summary>Need a hint?</summary>

One describes the output; the other limits where processing occurs.

<details><summary>Show answer and explanation</summary>

**Answer:** Functional: include the required summary fields and mark absent facts unknown. Residency: process or store the specified data only in the permitted region.

**Why:** Functional requirements state what the system does. Operating constraints can rule out an otherwise capable platform.

</details>
</details>

**4. A familiar platform is cheapest but lacks the required region. Should it win?**

<details><summary>Need a hint?</summary>

Do preferences outrank a mandatory requirement?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Remove platforms that fail mandatory identity, regional or other requirements, then compare quality, latency and total cost among feasible choices.

**Why:** A lower model price cannot compensate for failing a non-negotiable requirement.

</details>
</details>

**5. A moving model alias changes behavior overnight. What release controls help?**

<details><summary>Need a hint?</summary>

How would you identify the tested version and recover if an upgrade fails?

<details><summary>Show answer and explanation</summary>

**Answer:** Record the deployed version, use a fixed version where supported, evaluate deliberate upgrades and keep monitoring and rollback arrangements.

**Why:** Pinning improves change control, but a fixed name does not replace checking output quality and operating behavior.

</details>
</details>


## 06. Claude 101

**1. Your answer is too advanced. What feedback is more useful than saying make it better?**

<details><summary>Need a hint?</summary>

Name the audience and point to the difficulty you want removed.

<details><summary>Show answer and explanation</summary>

**Answer:** Ask for beginner language, immediate definitions of unfamiliar terms and a concrete example. Identify a particular sentence that confused you.

**Why:** Specific feedback supplies the missing requirement and gives you something concrete to compare.

</details>
</details>

**2. How do Projects, Artifacts and Skills differ?**

<details><summary>Need a hint?</summary>

Separate shared background, a substantial output, and a reusable procedure.

<details><summary>Show answer and explanation</summary>

**Answer:** A Project groups related knowledge and guidance. An Artifact is an output such as a document or interactive item. A Skill supplies a reusable method and supporting material.

**Why:** They support different parts of the work; a stored procedure is not the same as its resulting report.

</details>
</details>

**3. A connector can read an internal document. Does that authorize sending it to another service?**

<details><summary>Need a hint?</summary>

Access to one source does not automatically grant permission for a new destination.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Check the task's authorized use, the source permissions, data sensitivity and destination before transmitting anything.

**Why:** Connection availability and authorization for a particular action are separate.

</details>
</details>

**4. Research finds three confident articles repeating a claim. What do you still check?**

<details><summary>Need a hint?</summary>

Repetition is not the same as independent evidence.

<details><summary>Show answer and explanation</summary>

**Answer:** Read the supporting passages, dates and original sources, look for conflicting evidence, and distinguish an observed fact from an author's claim or your inference.

**Why:** A confident synthesis is useful only when its sources actually support its conclusions.

</details>
</details>

**5. A course completion mark appears. Does that prove you can use its concepts?**

<details><summary>Need a hint?</summary>

Distinguish a platform record from your own ability to recall and apply an idea.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Close the notes, explain the mechanism and solve a new example without help.

**Why:** Completion, content review and practical understanding are different kinds of evidence.

</details>
</details>


## 07. Claude Code 101

**1. What is the practical order in explore → plan → code → commit?**

<details><summary>Need a hint?</summary>

Which steps establish the current state and check the result before recording it?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the relevant files, plan a focused change, implement it, review the diff and run meaningful checks, then commit when appropriate.

**Why:** A commit records changes. It does not prove that they meet the requirement.

</details>
</details>

**2. Why check the working directory before starting Claude Code?**

<details><summary>Need a hint?</summary>

Which files will the session treat as the project?

<details><summary>Show answer and explanation</summary>

**Answer:** The working directory helps determine the project and file scope. Starting in the wrong folder can lead to inspecting or editing unrelated files.

**Why:** Installation success alone does not verify that the intended project is open.

</details>
</details>

**3. What belongs in CLAUDE.md, and what belongs in an enforced restriction?**

<details><summary>Need a hint?</summary>

Advice can guide behavior; a guard can block an action.

<details><summary>Show answer and explanation</summary>

**Answer:** Put concise lasting conventions and common commands in CLAUDE.md. Put mandatory access or protected-path restrictions in actual permissions or correctly implemented hooks.

**Why:** Long repeated prose is not stronger enforcement.

</details>
</details>

**4. Can a subagent's separate context guarantee a correct review?**

<details><summary>Need a hint?</summary>

Does isolation establish the truth of a finding?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Give it a bounded task and suitable access, then verify its findings against the cited code and evidence.

**Why:** Separate context can reduce clutter, but the reviewer can still misunderstand code or miss a requirement.

</details>
</details>

**5. When should a hook block a forbidden write?**

<details><summary>Need a hint?</summary>

An audit record after the event cannot undo that event.

<details><summary>Show answer and explanation</summary>

**Answer:** Before execution, using the appropriate pre-action event and a tested blocking rule. A post-action hook may log or check the result afterward.

**Why:** Test both allowed and forbidden cases. A hook that runs reliably can still implement the wrong path rule.

</details>
</details>


## 08. Claude Platform 101

**1. What does your application still own when it calls the Claude API?**

<details><summary>Need a hint?</summary>

The model response is only one part of the application.

<details><summary>Show answer and explanation</summary>

**Answer:** The application chooses input, configuration and capabilities and remains responsible for identity, state, validation, failures and the user experience.

**Why:** A successful model call does not automatically create a reliable end-to-end application.

</details>
</details>

**2. How do client tools differ from supported provider-run tools?**

<details><summary>Need a hint?</summary>

Who actually executes the requested operation?

<details><summary>Show answer and explanation</summary>

**Answer:** Your application runs client tools after its checks. Some supported built-in tools execute on the provider's side. Confirm the execution owner and data destination for the tool you use.

**Why:** Describing a custom tool does not implement its runner or grant permission to perform an action.

</details>
</details>

**3. A model requests a protected update with correctly typed arguments. May your code execute it?**

<details><summary>Need a hint?</summary>

A shape check and an access check answer different questions.

<details><summary>Show answer and explanation</summary>

**Answer:** Only after checking the caller's permission, target and proposed change, including any required prior approval. Correctly typed arguments alone are insufficient.

**Why:** The model's request is untrusted input, not proof of authority.

</details>
</details>

**4. Do managed agents transfer responsibility for allowed customer-data access to the provider?**

<details><summary>Need a hint?</summary>

Operating the runtime differs from deciding the application's policy.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Determine which infrastructure the provider runs, while still defining the goals, tools, access rules and checks required for the actual task.

**Why:** Managed execution can reduce operating work without deciding your business permissions or proving results correct.

</details>
</details>

**5. A generated API integration compiles. Is it ready for live use?**

<details><summary>Need a hint?</summary>

What can still be wrong even when code passes a language-level check?

<details><summary>Show answer and explanation</summary>

**Answer:** Review the changes, protect credentials and test actual requests, failures, access restrictions and the requested behavior.

**Why:** Compilation does not prove that the integration handles real inputs or respects the intended data boundaries.

</details>
</details>


## 09. Claude Code in Action

**1. An unattended run has been active for an hour. What evidence establishes progress?**

<details><summary>Need a hint?</summary>

Elapsed time is not a completed outcome.

<details><summary>Show answer and explanation</summary>

**Answer:** Look for verified intermediate results, a useful checkpoint, remaining uncertainty and the next concrete check. Confirm final outputs against the original goal.

**Why:** A long log can hide repeated failures or irrelevant work.

</details>
</details>

**2. What should a useful checkpoint preserve for a long run?**

<details><summary>Need a hint?</summary>

Imagine another session resuming without the original conversation.

<details><summary>Show answer and explanation</summary>

**Answer:** Keep the goal, verified findings, relevant files, decisions, unresolved problems and the next actionable step.

**Why:** A compact record preserves useful state without replaying every earlier tool output.

</details>
</details>

**3. A nightly trigger fires but the report file is absent. Was the task successful?**

<details><summary>Need a hint?</summary>

Starting and finishing are different events.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect execution status and errors, locate the output and check whether it meets the report requirements.

**Why:** The scheduler establishes that a job was started, not that the requested result exists or is correct.

</details>
</details>

**4. An after-write log reports that a protected file was edited. What protection was missing?**

<details><summary>Need a hint?</summary>

At what point could the action still have been prevented?

<details><summary>Show answer and explanation</summary>

**Answer:** A correctly enforced pre-action permission or hook check, and any required approval before the protected edit.

**Why:** After-action evidence helps investigation but cannot itself prevent the write.

</details>
</details>

**5. A plugin works on its author's machine. What team-readiness test remains?**

<details><summary>Need a hint?</summary>

What hidden files, paths or packages may the author already have?

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean installation with portable paths, included assets, declared dependencies and documented setup, then verify update behavior.

**Why:** A shareable bundle must work without depending on the original developer's private environment.

</details>
</details>


## 10. AI Fluency: Framework & Foundations

**1. Name the 4Ds and their roles in preparing a study report.**

<details><summary>Need a hint?</summary>

Consider choosing work, communicating it, judging it and taking responsibility.

<details><summary>Show answer and explanation</summary>

**Answer:** Delegation decides what AI does. Description states the desired result and interaction. Discernment judges the result and visible method. Diligence covers responsible creation, disclosure and use.

**Why:** The four skills work together; clear instructions alone do not verify the report.

</details>
</details>

**2. How do product, process and performance description differ?**

<details><summary>Need a hint?</summary>

What is produced, how the work proceeds, and how collaboration should feel are different needs.

<details><summary>Show answer and explanation</summary>

**Answer:** Product describes the output and audience. Process guides the method. Performance describes the working interaction, such as concise feedback or challenges to weak assumptions.

**Why:** A response can look polished yet fail because the intended process or collaboration was unspecified.

</details>
</details>

**3. A reply is polite but uses the wrong invoice. Which judgment is needed?**

<details><summary>Need a hint?</summary>

A pleasant interaction is not the same as an accurate product.

<details><summary>Show answer and explanation</summary>

**Answer:** Product discernment identifies the accuracy failure. Process discernment inspects the evidence-selection method; performance can still be polite while the task fails.

**Why:** Discernment checks more than tone or fluency.

</details>
</details>

**4. AI drafts a report you publish. Who is responsible for its final claims?**

<details><summary>Need a hint?</summary>

Delegating a draft does not delegate accountability for the shared version.

<details><summary>Show answer and explanation</summary>

**Answer:** You remain responsible for checking the version you use or share and for any appropriate disclosure of AI assistance and remaining limits.

**Why:** Deployment diligence means checking and taking responsibility for actual use, not merely acknowledging that AI helped.

</details>
</details>

**5. When is less AI autonomy a sensible choice?**

<details><summary>Need a hint?</summary>

Consider the consequences of a mistake and whether you can judge its output.

<details><summary>Show answer and explanation</summary>

**Answer:** When work is consequential, uncertain, difficult to reverse or benefits from frequent expert judgment, use narrower scope or closer human collaboration.

**Why:** Automation, augmentation and agency are choices matched to the task, not a ladder where more autonomy is always better.

</details>
</details>


## 11. Building with the Claude API

**1. Your API returns tool-use blocks instead of one final text answer. What next?**

<details><summary>Need a hint?</summary>

The response may be a request for application work.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect supported block types and the stop reason. Validate and execute authorized client-tool calls, return matching results and continue within limits.

**Why:** A successful HTTP response can still require more application steps.

</details>
</details>

**2. Valid JSON contains an amount absent from the source. What failed?**

<details><summary>Need a hint?</summary>

Separate structure from evidence.

<details><summary>Show answer and explanation</summary>

**Answer:** The output may satisfy the schema but fails source support. Use the specified missing-data behavior instead of an invented value.

**Why:** Parsing proves readability of the data format, not truth.

</details>
</details>

**3. Why compare a revised prompt against a baseline on held-out cases?**

<details><summary>Need a hint?</summary>

How could familiar examples make an improvement look stronger than it is?

<details><summary>Show answer and explanation</summary>

**Answer:** A baseline gives a starting comparison; held-out cases stay separate from development examples and help test whether the change generalizes.

**Why:** Repeatedly tuning to the same known answers can inflate apparent progress.

</details>
</details>

**4. A RAG answer is wrong. Which stages should you inspect?**

<details><summary>Need a hint?</summary>

Did the needed evidence reach the model in usable form?

<details><summary>Show answer and explanation</summary>

**Answer:** Check document preparation and chunking, search/index results, the retrieved passages and whether the answer faithfully uses them.

**Why:** Retrieval-augmented generation adds evidence; it does not guarantee that the right evidence was found or used correctly.

</details>
</details>

**5. Does prompt caching save a completed answer for reuse without checking it?**

<details><summary>Need a hint?</summary>

What part of a model request is reused?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Eligible caching reuses computation for a stable input prefix. The request still uses context, and the newly generated result still needs validation.

**Why:** Caching is neither durable memory nor proof that future outputs are correct.

</details>
</details>


## 12. Introduction to Model Context Protocol

**1. What are the host, client and server in MCP?**

<details><summary>Need a hint?</summary>

Separate the user-facing coordinator, connection manager and capability provider.

<details><summary>Show answer and explanation</summary>

**Answer:** The host coordinates the task and user experience. Its client manages a connection. The server exposes operations or context through the protocol.

**Why:** The client is not the language model, and connecting a server does not decide every user permission.

</details>
</details>

**2. Distinguish an MCP tool, resource and prompt.**

<details><summary>Need a hint?</summary>

Think action, context and reusable messages.

<details><summary>Show answer and explanation</summary>

**Answer:** A tool performs an operation. A resource supplies addressable data for context. A prompt provides reusable messages with arguments.

**Why:** Retrieving a prompt does not automatically run a tool mentioned in its text.

</details>
</details>

**3. Inspector returns the wrong record before any model is involved. What do you fix first?**

<details><summary>Need a hint?</summary>

Which layer already demonstrates the error?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the server tool, arguments and data lookup, fix that layer and retest it directly before testing the full model workflow.

**Why:** Changing prompt wording cannot repair an independently failing underlying operation.

</details>
</details>

**4. A resource is read-only. Can it still create a security problem?**

<details><summary>Need a hint?</summary>

Can reading itself expose data to the wrong caller?

<details><summary>Show answer and explanation</summary>

**Answer:** Yes. Validate the resource parameters and caller's access before returning private content.

**Why:** Read-only prevents a write but does not automatically prevent unauthorized disclosure.

</details>
</details>

**5. A reusable server prompt mentions a delete tool. Does fetching it delete anything?**

<details><summary>Need a hint?</summary>

Obtaining suggested messages is different from executing an operation.

<details><summary>Show answer and explanation</summary>

**Answer:** No. The host decides how to use returned messages. Any later tool request still needs the applicable validation, permission and approval checks.

**Why:** A prompt template cannot create tool access or user authorization just by describing an action.

</details>
</details>


## 13. Model Context Protocol: Advanced Topics

**1. In MCP sampling, who asks and who controls model access?**

<details><summary>Need a hint?</summary>

Do not confuse this exchange with token-selection settings inside generation.

<details><summary>Show answer and explanation</summary>

**Answer:** The server asks the connected client to run a model generation request. The client controls its model access and decides according to supported capabilities and policy.

**Why:** Sampling does not grant the server unlimited access to the client's model or credentials.

</details>
</details>

**2. A progress notification says 100%, but there is no final export file. Is the task verified?**

<details><summary>Need a hint?</summary>

An intermediate update and the actual requested output are different evidence.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect the final result or stored file and handle the uncertain state. Notifications do not require matching normal result messages.

**Why:** A progress count or start log cannot prove that a usable result exists.

</details>
</details>

**3. Do MCP roots automatically sandbox the server?**

<details><summary>Need a hint?</summary>

Describing an allowed location differs from enforcing access to it.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Roots describe relevant filesystem locations. The server must resolve and validate paths, including traversal and filesystem links, before access.

**Why:** A text-prefix match is not a reliable directory containment check.

</details>
</details>

**4. Why can an innocent debug print break a STDIO MCP server?**

<details><summary>Need a hint?</summary>

What else uses the same standard output channel?

<details><summary>Show answer and explanation</summary>

**Answer:** Standard output carries protocol messages. Unrelated printed text can corrupt that message stream; send diagnostics through the appropriate separate channel.

**Why:** A process starting successfully is different from completing initialization and valid protocol exchanges.

</details>
</details>

**5. A session request reaches another server instance with no earlier state. What can fail?**

<details><summary>Need a hint?</summary>

Which step depends on information held by the first instance?

<details><summary>Show answer and explanation</summary>

**Answer:** Session continuity or server-to-client communication may fail. Coordinate the needed state or use a deliberately tested stateless design suited to the required features.

**Why:** Scaling a stateful service needs more than launching another copy of the process.

</details>
</details>
