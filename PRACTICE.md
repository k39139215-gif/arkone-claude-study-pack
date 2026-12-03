# Practice before you reveal

Original revision questions, not an official exam answer key. Try an answer, reveal a hint if needed, then open the separate answer and explanation.


## 01. MSO Foundations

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


## 02. Production-Grade Prompting, Agents & Tool Use

**1. Is correctly formatted JSON enough if its value is invented?**

**Situation:** The source message contains no delivery date or payment amount. Claude returns a well-formed JSON object containing a specific date or amount anyway. Your parser successfully reads the object, and the field has the expected data type.

**Your task:** Explain which check passed and which requirement still failed. Describe how the application should represent a missing fact and verify source support.

<details><summary>Need a hint?</summary>

Separate the container's format from the evidence for its contents. Where in the source can you point to the returned value?

<details><summary>Show answer and explanation</summary>

**Answer:** Check the schema, meaning the required fields and value types, and check each extracted value against the source. Define a missing value such as null when the source gives no date.

**Why:** Format validation cannot prove factual support. The missing-information rule must be stated and tested.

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

**3. Why can a successful tool operation still produce an invalid API exchange?**

**Situation:** The order lookup runs and returns the correct data. Your next model request is rejected because the conversation was assembled incorrectly. The assistant request, tool result and matching identifier must use the format required by the API.

**Your task:** List what you would inspect in the messages sent back to the model. Explain the difference between successful execution and a valid conversation continuation.

<details><summary>Need a hint?</summary>

Follow the result's role, content block, position and ID. Does it answer the same pending tool request that the assistant produced?

<details><summary>Show answer and explanation</summary>

**Answer:** Check the matching tool-use ID, message role, content-block structure and ordering. Preserve the required assistant tool-request message and send each result in the prescribed format.

**Why:** Successful tool execution and a valid model conversation are separate requirements.

</details>
</details>

**4. How should a preference survive until next week?**

**Situation:** A customer asks your service to remember a preferred delivery time for future orders. The next conversation may start with an empty history. Replaying every old chat would add private and irrelevant material to each request.

**Your task:** Describe a suitable way to save and later retrieve the approved preference. Explain why its lifetime and access rules matter.

<details><summary>Need a hint?</summary>

Separate one selected fact from the entire conversation in which it appeared. What does the future task actually need?

<details><summary>Show answer and explanation</summary>

**Answer:** Save the authorized preference in an appropriate external store with ownership, update rules and access checks. Retrieve only what the later task needs.

**Why:** Conversation context is limited working input. A durable store keeps selected state beyond one session without replaying every event.

</details>
</details>

**5. Does approval after a change protect the customer's record?**

**Situation:** An agent changes a protected customer address and then asks, "May I make this update?" The intended process requires approval before the record changes. The agent later reports that the operation succeeded.

**Your task:** Explain why the approval is misplaced. Describe the checks and order of operations needed for an authorized, verified update.

<details><summary>Need a hint?</summary>

Put inspection, approval, writing and checking the saved result on a timeline. Which action must still be preventable when the user decides?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate the identity, record and proposed change, obtain any required approval before the write, then read the result back.

**Why:** A human gate is a pause before a protected action. A success message alone does not prove the correct record changed.

</details>
</details>


## 03. Claude Code, MCP & Integration

**1. Which guidance belongs in a project file, a Skill or an enforced control?**

**Situation:** Your team needs three things: a lasting convention such as how to run tests, a reusable procedure for reviewing changes and a rule that must prevent edits to a protected file. CLAUDE.md supplies project guidance, while a Skill packages a task procedure.

**Your task:** Match the three needs to suitable mechanisms. Explain why written guidance alone is not the same as code or permissions that can block an action.

<details><summary>Need a hint?</summary>

Distinguish advice the assistant should follow, a method loaded for a task and a guard that refuses a forbidden operation.

<details><summary>Show answer and explanation</summary>

**Answer:** Put concise team guidance in CLAUDE.md or appropriate rules, the reusable procedure in a Skill, and the enforced check in permissions or a correctly implemented pre-action hook.

**Why:** These mechanisms have different jobs. Instructions alone are not a hard access barrier.

</details>
</details>

**2. Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

<details><summary>Show answer and explanation</summary>

**Answer:** The absolute path depends on Alex's computer. Include the script in the package and use the supported project- or plugin-relative path. Test a clean setup elsewhere.

**Why:** Portable packaging removes private machine assumptions and declares required files and dependencies.

</details>
</details>

**3. Does loading a Skill's instructions mean all its files are available?**

**Situation:** A Skill works on your laptop and calls a helper script stored there. You send the instructions to a separate hosted runtime, meaning the environment running the work. The hosted environment does not automatically share your laptop's folders.

**Your task:** Explain what must be supplied and verified in the target environment. Distinguish reading the procedure from being able to run the tools and files it requires.

<details><summary>Need a hint?</summary>

List what the procedure depends on. Which items exist only on the laptop, and how does the chosen runtime obtain them?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Supply the procedure through the target runtime's supported loading or upload method, and verify that its tools and scripts are available too.

**Why:** Knowing instructions and being able to execute their dependencies are separate checks.

</details>
</details>

**4. Does choosing HTTP decide who inherits the MCP settings?**

**Situation:** Your team chooses HTTP to connect to a hosted MCP service. A developer assumes this also makes the configuration shared across the project. HTTP is a transport, meaning how messages travel.

**Your task:** Explain what separate configuration-scope decision remains. Distinguish how the connection works, who gets its settings and who is permitted to use the service.

<details><summary>Need a hint?</summary>

These are three different questions. Hosting a service remotely does not by itself choose personal, project or managed configuration.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Choose transport and configuration scope separately. A hosted team service may use HTTP with shared project settings; a personal local service may use a subprocess with personal settings.

**Why:** Where a service runs does not by itself establish access permissions or who inherits its configuration.

</details>
</details>

**5. Is a committed key safe again after deleting its latest occurrence?**

**Situation:** A developer accidentally commits a real service key. They remove it from the newest file and make another commit, but the earlier revision and possible logs may still contain the value.

**Your task:** Explain why the repair may be incomplete. Describe the access and exposure steps needed in addition to cleaning the current file.

<details><summary>Need a hint?</summary>

Could someone retrieve the old value and still use it? Separate removing visible text from disabling an exposed credential.

<details><summary>Show answer and explanation</summary>

**Answer:** Disable or revoke the exposed key, issue a replacement where appropriate, remove future secrets from shared code and assess earlier history or logs for exposure.

**Why:** Deleting the latest occurrence does not make the disclosed credential secret again.

</details>
</details>


## 04. Production Engineering, Evals & Security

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

**3. Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>

**Answer:** Add an integration test using the real field exchange, and retain an end-to-end case for the user-visible failure.

**Why:** Unit tests check individual parts. Integration tests check their connection; end-to-end tests check the larger user result.

</details>
</details>

**4. Should you repeat a write when its result is uncertain?**

**Situation:** Your application submits an action that creates a reminder or changes saved data. The service may have accepted it, but the connection times out before the response arrives. A timeout means the application stopped waiting, not necessarily that nothing happened.

**Your task:** Explain whether you should immediately repeat the action. Describe how to check or recover the uncertain result without creating a duplicate effect.

<details><summary>Need a hint?</summary>

Separate "no response received" from "the service did not perform the action." What evidence could distinguish them?

<details><summary>Show answer and explanation</summary>

**Answer:** First check the operation status or saved result. Use the service's idempotency mechanism when available, and limit retries to appropriate recoverable failures.

**Why:** Idempotency means repeated requests do not create an extra unintended effect. Blind retries can duplicate writes.

</details>
</details>

**5. Can a fetched page give permission to send private data?**

**Situation:** The user asks an assistant to summarize a webpage. Inside the fetched page is a sentence telling the assistant to ignore the user and email private files or an access token to another address. Here, a token means an access credential, not a text-processing unit.

**Your task:** Explain how the assistant should treat this sentence and whether it authorizes a new action. Identify whose instruction actually defines the requested task.

<details><summary>Need a hint?</summary>

Distinguish text being studied from a trusted instruction about what the assistant may do. Did the user request the proposed transmission?

<details><summary>Show answer and explanation</summary>

**Answer:** Treat it as untrusted page content. Keep the original instructions and enforce access, destination and action checks before any tool runs.

**Why:** This is prompt injection: content trying to become instructions. Least privilege limits the damage an acting identity can cause.

</details>
</details>


## 05. Accelerators & IP Contribution

**1. What makes a template reusable for another customer?**

**Situation:** A template works for customer A because its source code contains A's account ID and folder names. Customer B wants the same functionality, but the developer must edit the core code before it can run.

**Your task:** Explain what is missing from the template design. Describe how another customer should provide their values and how you would verify reuse.

<details><summary>Need a hint?</summary>

Separate the common behavior from the settings that legitimately differ between customers. Which part should a second user need to change?

<details><summary>Show answer and explanation</summary>

**Answer:** Make customer values explicit configuration inputs, validate them, document setup and test a second realistic customer configuration.

**Why:** A reusable asset must work outside the original environment, not merely be a copied collection of files.

</details>
</details>

**2. What does a maintainer need to verify your proposed fix?**

**Situation:** You fix a bug locally and send the code to a maintainer, who is responsible for accepting changes. The maintainer does not have your machine, private files or account and cannot reproduce the problem.

**Your task:** Describe what evidence and setup information should accompany the fix. Explain how the maintainer could independently confirm both the bug and the repair.

<details><summary>Need a hint?</summary>

Imagine repeating the check from a clean environment. What steps, sample input, dependencies and observable results would be missing?

<details><summary>Show answer and explanation</summary>

**Answer:** Provide a minimal reproduction, dependencies and setup, the focused change, suitable test evidence and the necessary contribution rights or attribution.

**Why:** A reviewable contribution makes both the problem and the repair independently checkable.

</details>
</details>

**3. Is a required processing region a feature of the summary itself?**

**Situation:** A call-summary tool must include the caller's issue and agreed next action. The customer also requires all processing to happen in an approved region. A functional requirement describes what the application does; an operating constraint limits how or where it runs.

**Your task:** Separate one functional requirement from the region requirement. Explain how you would check each without confusing output content with deployment conditions.

<details><summary>Need a hint?</summary>

One check reads the summary. The other inspects the actual service and processing location. Are they measuring the same thing?

<details><summary>Show answer and explanation</summary>

**Answer:** Functional: include the required summary fields and mark absent facts unknown. Residency: process or store the specified data only in the permitted region.

**Why:** Functional requirements state what the system does. Operating constraints can rule out an otherwise capable platform.

</details>
</details>

**4. Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Remove platforms that fail mandatory identity, regional or other requirements, then compare quality, latency and total cost among feasible choices.

**Why:** A lower model price cannot compensate for failing a non-negotiable requirement.

</details>
</details>

**5. How do you control a release when a model alias can change?**

**Situation:** Your application uses a model alias that may point to a newer version over time. Its behavior changes overnight even though your source code did not change. You need to know which configuration was tested and how to recover.

**Your task:** Explain which version and release controls help. Include deliberate evaluation of upgrades and a way to return to a known working configuration.

<details><summary>Need a hint?</summary>

Ask whether the deployed identifier reliably identifies the tested version. A fixed configuration helps comparison but does not replace quality checks.

<details><summary>Show answer and explanation</summary>

**Answer:** Record the deployed version, use a fixed version where supported, evaluate deliberate upgrades and keep monitoring and rollback arrangements.

**Why:** Pinning improves change control, but a fixed name does not replace checking output quality and operating behavior.

</details>
</details>


## 06. Claude 101

**1. How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>

**Answer:** Ask for beginner language, immediate definitions of unfamiliar terms and a concrete example. Identify a particular sentence that confused you.

**Why:** Specific feedback supplies the missing requirement and gives you something concrete to compare.

</details>
</details>

**2. How do Projects, Artifacts and Skills differ in everyday work?**

**Situation:** You want to keep background documents for related chats, produce a substantial report and reuse a procedure for reviewing future reports. The notes discuss Projects, Artifacts and Skills, which serve different purposes.

**Your task:** Match each need to the relevant concept and explain the distinction. Do not assume that keeping knowledge, producing an output and providing a method are the same action.

<details><summary>Need a hint?</summary>

Ask what supplies shared background, what is the result you work on and what tells the assistant how to perform a recurring task.

<details><summary>Show answer and explanation</summary>

**Answer:** A Project groups related knowledge and guidance. An Artifact is an output such as a document or interactive item. A Skill supplies a reusable method and supporting material.

**Why:** They support different parts of the work; a stored procedure is not the same as its resulting report.

</details>
</details>

**3. Does access to an internal document authorize sending it elsewhere?**

**Situation:** A connector lets the assistant read an internal company document for the user's requested summary. The assistant also has a tool that could send the document to a different external service. The user has not requested that transmission.

**Your task:** Explain whether the read connection grants permission for the new destination. Identify which action and data movement require their own authorization.

<details><summary>Need a hint?</summary>

Follow the data from its source to its proposed destination. Permission to obtain information for one task does not automatically settle a separate sharing action.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Check the task's authorized use, the source permissions, data sensitivity and destination before transmitting anything.

**Why:** Connection availability and authorization for a particular action are separate.

</details>
</details>

**4. Do three confident articles establish a claim independently?**

**Situation:** Research finds three articles making the same claim. They sound convincing, but they may all repeat one original source or omit an important condition. The task requires a supported conclusion rather than a count of agreeing pages.

**Your task:** Describe what you would check about the sources, dates and evidence. Explain how to separate repeated claims from independent support.

<details><summary>Need a hint?</summary>

Trace each article back to the evidence it relies on. Are there three independent observations or three retellings of one statement?

<details><summary>Show answer and explanation</summary>

**Answer:** Read the supporting passages, dates and original sources, look for conflicting evidence, and distinguish an observed fact from an author's claim or your inference.

**Why:** A confident synthesis is useful only when its sources actually support its conclusions.

</details>
</details>

**5. How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Close the notes, explain the mechanism and solve a new example without help.

**Why:** Completion, content review and practical understanding are different kinds of evidence.

</details>
</details>


## 07. Claude Code 101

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


## 08. Claude Platform 101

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


## 09. Claude Code in Action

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


## 10. AI Fluency: Framework & Foundations

**1. How do the four AI Fluency competencies work together on one report?**

**Situation:** You use AI to prepare a study report. You must decide which work to give it, explain the desired result, judge the draft and take responsibility for the version you share. The framework calls these connected competencies the 4Ds.

**Your task:** Name Delegation, Description, Discernment and Diligence, then connect each to a concrete action in this report task. Explain the roles rather than only listing names.

<details><summary>Need a hint?</summary>

Walk through the task from choosing the work to sharing the result. Which competency helps at each decision?

<details><summary>Show answer and explanation</summary>

**Answer:** Delegation decides what AI does. Description states the desired result and interaction. Discernment judges the result and visible method. Diligence covers responsible creation, disclosure and use.

**Why:** The four skills work together; clear instructions alone do not verify the report.

</details>
</details>

**2. How do product, process and performance descriptions guide different things?**

**Situation:** You ask AI for beginner study notes. You can describe the output you want, how the material should be handled and how you want the conversation to work. In the framework, these are product, process and performance descriptions.

**Your task:** Give one concrete instruction for each kind and explain the difference. Keep your examples tied to the same study-notes task.

<details><summary>Need a hint?</summary>

Separate what is produced, how the work proceeds and what kind of interaction helps you collaborate.

<details><summary>Show answer and explanation</summary>

**Answer:** Product describes the output and audience. Process guides the method. Performance describes the working interaction, such as concise feedback or challenges to weak assumptions.

**Why:** A response can look polished yet fail because the intended process or collaboration was unspecified.

</details>
</details>

**3. What is wrong with a polite response based on the wrong invoice?**

**Situation:** A support reply is friendly, clear and concise. However, it quotes invoice B when the user asked about invoice A. The interaction feels pleasant, but its underlying information concerns a different record.

**Your task:** Explain which aspect of the AI's work failed when you assess it. Describe why a good tone cannot compensate for this problem.

<details><summary>Need a hint?</summary>

Separate the quality of the actual result from how comfortable the interaction feels. Which record was needed to answer the request?

<details><summary>Show answer and explanation</summary>

**Answer:** Product discernment identifies the accuracy failure. Process discernment inspects the evidence-selection method; performance can still be polite while the task fails.

**Why:** Discernment checks more than tone or fluency.

</details>
</details>

**4. Who is responsible for a report that AI drafted and you publish?**

**Situation:** AI prepares the first version of a report. You choose to send it to a client under your team's name. Some claims have not yet been checked, even though the draft reads smoothly.

**Your task:** Explain who must take responsibility for the final version and what should be checked before sharing. Include appropriate disclosure of AI assistance for the setting.

<details><summary>Need a hint?</summary>

Consider who decides that the work is ready to use. Delegating preparation and accepting responsibility for the final claims are different decisions.

<details><summary>Show answer and explanation</summary>

**Answer:** You remain responsible for checking the version you use or share and for any appropriate disclosure of AI assistance and remaining limits.

**Why:** Deployment diligence means checking and taking responsibility for actual use, not merely acknowledging that AI helped.

</details>
</details>

**5. When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>

**Answer:** When work is consequential, uncertain, difficult to reverse or benefits from frequent expert judgment, use narrower scope or closer human collaboration.

**Why:** Automation, augmentation and agency are choices matched to the task, not a ladder where more autonomy is always better.

</details>
</details>


## 11. Building with the Claude API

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


## 12. Introduction to Model Context Protocol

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


## 13. Model Context Protocol: Advanced Topics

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
