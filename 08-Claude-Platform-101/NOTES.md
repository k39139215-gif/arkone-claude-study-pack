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


**Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?**

<details><summary>Need a hint?</summary>

Does this response contain the requested answer or ask your application to do another step?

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


**Check yourself: If an agent keeps calling the same failing tool, what control is missing?**

<details><summary>Need a hint?</summary>

Which rule should detect repeated failure and decide when to stop or recover?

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


**Check yourself: A user chooses a document from autocomplete. Which primitive best fits fetching its context?**

<details><summary>Need a hint?</summary>

Is the interaction asking to perform an action, supply context or fetch reusable messages?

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


**Check yourself: If a provider runs the session loop, who decides what customer data may be accessed?**

<details><summary>Need a hint?</summary>

Which responsibilities concern running infrastructure, and which concern your data policy?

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


**Check yourself: Why review the diff even when the agent says all tests passed?**

<details><summary>Need a hint?</summary>

What can a completion summary omit about the actual changes?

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


**Check yourself: You remember the phrase tool loop. What practical question tests the concept?**

<details><summary>Need a hint?</summary>

Describe the two actors and the label joining a tool call to its result.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

Review requests and responses, model choice, the agent loop (the repeated process of choosing an action, running it and inspecting the result), tools, reasoning (the model working through a task before giving its answer), Skills (a reusable set of task instructions and supporting files), MCP (Model Context Protocol, a shared way for applications to connect to tools and data), context (the instructions and information available to the model for its current response) and managed execution (an execution environment operated by a service provider). Earlier saved records contain completion evidence. These summaries explain the concepts but do not reproduce (repeat the setup and steps to check the result) the provider's official question bank or establish your independent understanding of the material.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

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

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486268)

