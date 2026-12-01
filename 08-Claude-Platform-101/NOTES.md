# 08. Claude Platform 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-platform-101)

## Expanded reference notes

- [claude-platform-101-study-notes.md](../Reference-notes/claude-platform-101-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### What is the Claude Platform?

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.

<details><summary>Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?</summary>

No. Validate and run the authorized tool request, return its result and continue the loop.

</details>

<a id="c08-l001"></a>
#### 001. What is the Claude Platform?

The platform lets application code send structured model requests and handle responses. Your application controls the inputs, model configuration and available capabilities. It remains responsible for identity, state, validation, error handling and the user experience.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

Authenticate with an appropriate credential, send a valid request and inspect the returned content, usage and stop reason. Keep keys out of prompts and source control. A small successful call verifies connectivity, not every later tool or production path.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Compare task quality, latency and total cost on representative examples. Extra capability may help complex work but be unnecessary for simple transformations. Record the chosen version and verify current supported identifiers when implementing the lesson.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486252)

### Teaching your Agent

![Diagram: An agent decides its next step from feedback](../assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

<details><summary>Check yourself: If an agent keeps calling the same failing tool, what control is missing?</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

<a id="c08-l004"></a>
#### 004. The agent loop explained

A model chooses an action, the runtime executes it and observations return for the next decision. Repeat until the goal is met or an explicit limit/error stops the task. Bound iterations and cost, and define success using external evidence where possible.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tools are capabilities described to the model. For client tools, your code validates and executes requests and sends back results linked to their IDs. Model-requested arguments are untrusted inputs and do not themselves establish authority to perform a protected operation.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Additional reasoning can help difficult tasks but costs time and resources. Evaluate whether it improves your workload and use model-supported configuration. Preserve required response blocks during continuation; neither a confident explanation nor more reasoning guarantees a correct answer.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486256)

### Extending your Agent

![Diagram: Tools, resources and prompts have different jobs](../assets/illustrations/mcp-primitives.svg)

**Remember:** A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.

<details><summary>Check yourself: A user chooses a document from autocomplete. Which primitive best fits fetching its context?</summary>

A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.

</details>

<a id="c08-l007"></a>
#### 007. Built-in tools

Some supported tools run on the provider side; custom client tools run in your application. Declaring a tool is different from implementing its runner. Check the actual execution owner, permitted data destinations, result format and error behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill supplies a reusable procedure and assets in a supported runtime. Uploading or attaching it is not the same as putting a folder on your own computer. Confirm current API/runtime support and make its dependencies explicit.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP standardizes communication with integration servers exposing tools, resources and prompts. It reduces duplicated service-specific wiring but does not remove authorization or validation. Tool execution, reusable instructions and integration transport solve different parts of the system.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

The request contains finite working context: instructions, history, tools, results and evidence. Monitor growth, retrieve relevant portions and preserve important facts when summarizing. A long context window does not justify accumulating every old result indefinitely.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486261)

### Managed Agents

![Diagram: Know who owns the loop and environment](../assets/illustrations/managed-runtime.svg)

**Remember:** Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.

<details><summary>Check yourself: If a provider runs the session loop, who decides what customer data may be accessed?</summary>

The application owner still defines and enforces appropriate access, configuration and verification.

</details>

<a id="c08-l011"></a>
#### 011. What are managed agents?

A managed runtime can own infrastructure for agent execution and sessions. Distinguish what it operates from what you still define: goals, tools, access, application behavior and evaluations. Availability and API details are version-sensitive; use current official documentation before deployment.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Specify the agent, environment and permitted capabilities, run a bounded task and inspect its outputs/events. Compare its operational fit with a hand-written loop. Managed execution does not transfer responsibility for sensitive actions or proving that the result meets the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486264)

### Building with Claude Code

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

<details><summary>Check yourself: Why review the diff even when the agent says all tests passed?</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

<a id="c08-l013"></a>
#### 013. Building with Claude Code

Use a coding assistant to inspect the project, complete the integration and run checks. Supply real API contracts and protect credentials. Review the resulting diff and test failure paths; a generated integration is not production-ready merely because it compiles.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486266)

### Quiz

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

Review requests/responses, model choice, the loop, tools, reasoning, Skills, MCP, context and managed execution. The earlier saved record contains completion evidence. These summaries do not reproduce an official question bank.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486268)

