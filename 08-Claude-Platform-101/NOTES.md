# 08. Claude Platform 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-platform-101)

## Expanded reference notes

- [claude-platform-101-study-notes.md](../Reference-notes/claude-platform-101-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### What is the Claude Platform?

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

<a id="c08-l001"></a>
#### 001. What is the Claude Platform?

The Claude Platform lets application code send model requests and read responses. Your application chooses the input, model settings and available capabilities (operations or kinds of interaction a system supports). It still handles identity, saved state, validation, errors and the user experience. Access to a model does not automatically build the rest of a reliable application.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

Use an appropriate credential (a key or other proof used to establish identity or access), send a valid request and inspect the returned content, usage and stop reason (the response field explaining why generation paused or ended). Keep API keys (secret values an application presents to access a service) out of prompts and source control (a system that records file changes and their history). A small successful call confirms that the connection works. It does not prove that later tool calls, error handling or live production (the live environment used for real work or real users) operations will also work.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Compare quality, latency (the time you wait for a response) and total cost on examples similar to your task. More capable models may help complex work but add little to a simple transformation. Record the version you choose. Before implementing a course example, check the currently supported model identifier rather than assuming an older name still has the same support.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486252)

### Teaching your Agent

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

<a id="c08-l004"></a>
#### 004. The agent loop explained

The model chooses an action, the runtime (the environment or software that runs the code and tools) runs it and the resulting observation informs the next decision. Repeat until the goal is met or a limit or error stops the task. Set limits on repeated steps and cost. Where possible, judge (the code, model or person that scores an output) success by checking the actual result outside the model's own description. Agent loop means the repeated process of choosing an action, running it and inspecting the result.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tools are actions described to the model. For client tools (a tool whose operation your application code runs), your application validates the request, executes it and sends the result back with a matching ID. Treat the model's arguments (input values passed to a function, tool or message template) as untrusted input (content that must not be assumed correct, safe or authorized). A tool request does not by itself authorize (check whether the caller may perform the action) reading a protected record, changing a file or sending information elsewhere. Tool use means the model requesting an operation and receiving its result.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Extra reasoning (the model working through a task before giving its answer) can help difficult tasks, but uses more time and resources. Test whether it improves your workload (the kinds and amount of tasks the system handles) and use settings supported by the chosen model. Preserve required response blocks when continuing the conversation. A confident explanation or a longer reasoning effort is not a substitute for checking the final answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486256)

### Extending your Agent

![Diagram: Tools, resources and prompts have different jobs](../assets/illustrations/mcp-primitives.svg)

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

Some supported tools run on the provider's side. Custom client tools (a tool whose operation your application code runs) run in your application. Describing a tool does not automatically create the code that executes it. Check who runs it, where data may go, what result format it returns and how failures are reported. These responsibilities differ between tool types. Built-in tool means a tool provided as part of the supported service or product.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill provides a reusable procedure and supporting files inside a compatible runtime (the environment or software that runs the code and tools). Uploading or attaching a Skill is different from leaving a folder on your own computer. Check the current support of the API (an interface that lets one program request work or data from another) and runtime you are using. List required packages, tools and files so that the procedure can actually run there.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) provides a shared way to communicate with servers (software that offers operations or information to connected clients) that offer tools, resources (in MCP, data the application can read as context) and prompts. It reduces custom connection code for each service. It does not remove access checks or data validation. A tool performs an action, a Skill supplies a procedure, and a transport (the communication channel carrying protocol messages) carries messages; they solve different parts of the system.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

A request has limited working context: instructions, history, tool descriptions, results and evidence. Watch how that input grows. Fetch relevant portions and preserve important facts when summarizing. A long context window (the maximum working information the model can handle in one request) does not make it useful to resend every old result forever. Keep the information the next decision actually needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486261)

### Managed Agents

![Diagram: Know who owns the loop and environment](../assets/illustrations/managed-runtime.svg)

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

A managed runtime (an execution environment operated by a service provider) can operate infrastructure (the computing, storage, networking and identity services needed to run the application) for agent (an AI system that chooses actions and checks their results toward a goal) runs and sessions. Check what the provider handles and what you still define: goals, tools, access, application behavior and evaluations (planned tests of whether a system meets its requirements). Availability and API (an interface that lets one program request work or data from another) details can change with versions. Consult the current official documentation before building a deployment (putting a version of an application into an environment where it will run) around a particular supported feature. Managed agent means an agent using execution or session infrastructure operated by a provider.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Define the agent (an AI system that chooses actions and checks their results toward a goal), its environment and allowed capabilities (operations or kinds of interaction a system supports). Run a task with clear limits and inspect its outputs and events. Compare the setup with a loop you write yourself. Managed execution (an execution environment operated by a service provider) does not transfer responsibility for sensitive actions or for checking that the result satisfies the user's actual request. Managed agent means an agent using execution or session infrastructure (the computing, storage, networking and identity services needed to run the application) operated by a provider.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486264)

### Building with Claude Code

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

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

Use Claude Code to inspect the project, connect the required service and run checks. Supply the real API contract (rules about requests and responses exchanged with a service) and protect credentials (keys or other proofs used to establish identity or access). Review the diff (the exact lines or content added, removed or changed) and test failure cases. Code that compiles has passed a syntax (the formatting and grammar rules a language or data format requires)-related check; it has not necessarily proved correct data handling, useful error behavior or readiness for production (the live environment used for real work or real users).

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486266)

### Quiz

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

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

Review requests and responses, model choice, the agent loop (the repeated process of choosing an action, running it and inspecting the result), tools, reasoning (the model working through a task before giving its answer), Skills (a reusable set of task instructions and supporting files), MCP (Model Context Protocol, a shared way for applications to connect to tools and data), context (the instructions and information available to the model for its current response) and managed execution (an execution environment operated by a service provider). Earlier saved records contain completion evidence. These summaries explain the concepts but do not reproduce (repeat the setup and steps to check the result) the provider's official question bank or establish your independent understanding of the material.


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

