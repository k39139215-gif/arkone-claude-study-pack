# 12. Introduction to Model Context Protocol

13 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol)

## Expanded reference notes

- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.


**Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?**

<details><summary>Need a hint?</summary>

Does establishing a connection settle permission for a specific action?

<details><summary>Show answer and explanation</summary>


No. The host and server must enforce the intended access and action rules.


</details>
</details>

<a id="c12-l001"></a>
#### 001. Welcome to the course

The course builds a Python MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) and client (software that manages a connection to a server) and introduces tools, resources (in MCP, data the application can read as context) and prompts. Separate the shared protocol (agreed rules for how systems exchange messages) from the particular SDK (a package of ready-made programming helpers for working with a service) helpers used in the example. Teaching examples explain how the connection works; they may omit the validation, access checks and error handling needed for a production (the live environment used for real work or real users) application.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) is a shared protocol (agreed rules for how systems exchange messages) for applications and servers (software that offers operations or information to connected clients) that connect to services. One reusable server can work with several host (the user-facing application coordinating an MCP-based task) applications. MCP complements model tool use (the model requesting an operation and receiving its result). It does not automatically implement the underlying action or give a caller permission (rules controlling which actions or data can be accessed) to use a service just because the connection works.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) client (software that manages a connection to a server) manages a server (software that offers operations or information to connected clients) connection for the host (the user-facing application coordinating an MCP-based task) application. The host coordinates the task and user experience. The server offers actions and information. Keep the connection lifecycle (the opening, use and closing of a related connection session), model conversation and service authorization (checking whether a caller may perform a particular action) separate. They interact, but completing one does not prove the others are correctly configured.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296690)

### Hands-on with MCP servers

![Diagram: Test a capability before adding the full agent](../assets/illustrations/mcp-inspector.svg)

**Remember:** Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.


**Check yourself: If a tool returns the wrong record in Inspector, should you first rewrite the model prompt?**

<details><summary>Need a hint?</summary>

Does the error already occur without the model in the loop?

<details><summary>Show answer and explanation</summary>


No. Fix the tool or its data access first, then test the full model loop.


</details>
</details>

<a id="c12-l004"></a>
#### 004. Project setup

Prepare the example's Python packages and environment, then test a minimal server (software that offers operations or information to connected clients)-client (software that manages a connection to a server) connection. Choose supported versions deliberately and protect secret (a private access value such as a password, API key or access token) credentials (keys or other proofs used to establish identity or access). The notes describe the project rather than claiming it ran locally. If you reproduce (repeat the setup and steps to check the result) it, check both that the connection starts and that the intended operation returns the expected result.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Register a function with a useful description and typed parameters (the kind of value, such as text, a number or true/false). The server (software that offers operations or information to connected clients)'s handler (code responsible for responding to a particular event or request) performs the action when requested. Validate IDs, arguments (input values passed to a function, tool or message template) and permissions (rules controlling which actions or data can be accessed) in the implementation. Decorators (a Python marker that adds behavior or registers a function with a framework) and generated schemas (rules describing data fields, types and required values) can make a function easier to expose, but they do not know every business rule or access restriction your service requires.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

Use MCP Inspector (a tool for connecting to an MCP server and trying its capabilities directly) to discover (asking a connected server what capabilities it offers) capabilities (operations or kinds of interaction a system supports), provide arguments (input values passed to a function, tool or message template) and inspect results or errors without building a chat interface first. Test invalid input too. After changing a document, read it again. A success string tells you what the tool reports; inspecting the document tells you whether the requested change actually happened. Server means software that offers operations or information to connected clients (software that manages a connection to a server).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296693)

### Connecting with MCP clients

![Diagram: A resource supplies context; a prompt supplies messages](../assets/illustrations/resources-prompts.svg)

**Remember:** Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.


**Check yourself: What happens after the client obtains a reusable review prompt?**

<details><summary>Need a hint?</summary>

Has the client fetched messages, or has it actually executed the actions mentioned in them?

<details><summary>Show answer and explanation</summary>


The host decides how to use its messages in the conversation and still governs any tool execution.


</details>
</details>

<a id="c12-l007"></a>
#### 007. Implementing a client

Open the transport (the communication channel carrying protocol messages) and session, initialize the connection and provide operations for discovering and calling capabilities (operations or kinds of interaction a system supports). Close resources reliably and handle failed connections. A helper class can organize this code, but it does not become a new actor that replaces the host (the user-facing application coordinating an MCP-based task)'s responsibility for the task, access rules or user experience. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

Expose documents or other context (the instructions and information available to the model for its current response) through direct or templated URIs (identifiers for resources; they need not be public web addresses), with information describing the content. Resources are conventionally controlled by the application. Check parameters (input values passed to a function, tool or message template) and access before returning them. A read-only function can still expose private data if it lets the wrong caller read a protected resource.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Read the chosen resource and interpret the returned content types. An application can fetch a user-selected document before asking the model to work on it. Real clients (software that manages a connection to a server) should handle empty results, several entries and binary data (file content represented as bytes rather than ordinary readable text) where supported. Do not assume the simplified example of one text result covers every response.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

Publish reusable message templates (a reusable starting structure filled with task-specific values) that accept arguments (input values passed to a function, tool or message template). A prompt can guide a familiar task, but fetching it does not run the tools mentioned inside it. External prompt text does not automatically outrank trusted application instructions. The host (the user-facing application coordinating an MCP-based task) still decides how to use it and checks permission (rules controlling which actions or data can be accessed) before any action.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

List available templates (a reusable starting structure filled with task-specific values), validate the selected prompt's arguments (input values passed to a function, tool or message template), fetch it and add its returned messages using supported roles. Preserve the user's original task. Distinguish the template's suggested steps from actual tool results. A template saying 'the record is updated' is not evidence that an update occurred. Client means software that manages a connection to a server (software that offers operations or information to connected clients).

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296692)

### Assessment and wrap Up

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

<a id="c12-l012"></a>
#### 012. Final assessment on MCP

Review host (the user-facing application coordinating an MCP-based task), client (software that manages a connection to a server) and server (software that offers operations or information to connected clients) roles; discovery (asking a connected server what capabilities it offers) versus execution; and tools, resources (in MCP, data the application can read as context) and prompts. Earlier records report an assistant-submitted 7/7 result and a remaining satisfaction survey. That is a historical record, not evidence of your independent understanding. These notes contain neither the original scored questions nor a new submission.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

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

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/297196)

<a id="c12-l013"></a>
#### 013. MCP review

Tools perform actions, resources (in MCP, data the application can read as context) supply context (the instructions and information available to the model for its current response) and prompts supply reusable messages. Inspector (a tool for connecting to an MCP server and trying its capabilities directly) helps test a server (software that offers operations or information to connected clients) directly; the host (the user-facing application coordinating an MCP-based task) still coordinates the larger task and policy. After an operation changes data, check the actual result. A successful server test does not automatically prove that the full agent (an AI system that chooses actions and checks their results toward a goal) workflow (an organized sequence of steps for doing a task) is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296691)

