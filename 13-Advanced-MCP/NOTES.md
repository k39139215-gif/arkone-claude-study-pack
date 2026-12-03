# 13. Model Context Protocol: Advanced Topics

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics)

## Expanded reference notes

- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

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

<a id="c13-l001"></a>
#### 001. Let's get started!

Advanced MCP topics extend the basic tools, resources, and prompts with more ways to communicate. This course introduces sampling, notifications, roots, and transports. Each concept answers a different question: requesting model work, reporting updates, describing relevant folders, or carrying the messages between the two sides.

Start by identifying the sender, receiver, and purpose of each exchange. For example, a server requesting model assistance is different from a server reporting progress on an operation. Understanding that direction is more durable than memorising the name of a Python SDK helper used in one lesson.

Also separate a local teaching setup from a hosted service. Moving the server to another environment introduces questions about identity, connections, sessions, and operation under real traffic. The same example code does not prove identical behaviour there. Test the exact capabilities and deployment arrangement you intend to use together.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296349)

### Core MCP features

![Diagram: The server asks the client to perform generation](../assets/illustrations/mcp-sampling.svg)

**Remember:** Sampling is not a transfer of the client's model credentials to the server.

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

<a id="c13-l002"></a>
#### 002. Sampling

In MCP, sampling means a server asking its connected client to run a model-generation request. This is different from sampling within text generation, where settings affect how output is selected. The same word has two meanings, so use the surrounding task to identify which one the lesson discusses.

For example, a server handling a document task might ask the client for a short model-generated summary as part of its work. The client decides how to handle that request through its supported model access and returns an appropriate result. The server does not receive unrestricted possession of the client's credentials.

The client's policies and supported capabilities still apply. A server request cannot bypass access rules merely by being part of the protocol. Keep the requested model work, its authorization, and the returned result visible so you can explain who was responsible for each step.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The sampling walkthrough follows a model request from server to client and back. The server prepares a generation request. The client receives it through a callback, which is a function invoked when that event occurs. The callback translates the supported messages into a request for the client's model service and returns the result.

Follow one small example, such as asking for a summary of supplied text. Identify the input the server sends, how roles and content are preserved, and how the generated response is represented on the way back. A failed model request must return a meaningful failure rather than a fabricated summary.

Exact SDK helper names and options can change. Learn the direction and responsibility of the exchange first, then check the version-specific implementation. Successful communication also does not establish that the generated summary is correct; the application still needs checks suited to the task and its evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs and progress notifications both report information, but they serve different purposes. A log describes a diagnostic event, such as a connection attempt or an error. A progress update reports how far an operation has advanced. A notification is a one-way message that does not require a matching response.

For a job processing documents, a progress update might report that several items have been processed. A log may explain why one item could not be read. Neither message is the same as the final result of the original request. “Started” proves less than completion, and completion counts do not establish correct content.

Use updates to understand activity while still waiting for the operation's result or error. Preserve their relationship to the relevant job. When correctness matters, inspect the actual output rather than treating a full progress bar or an optimistic log message as sufficient evidence.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

The notifications walkthrough connects client functions that receive and display updates from the server. A handler is code that responds to an incoming event. The lesson distinguishes a logging callback associated with the session from progress callbacks associated with individual calls. Each update needs enough context to be interpreted correctly.

Imagine two document operations running at once. Their progress messages must remain associated with the appropriate operation; otherwise, one job's update could appear to describe the other. Even when the display reports full progress, wait for the final result and check what the operation produced.

Test missing updates, failed calls, and disconnections as well as normal operation. A client should not remain stuck displaying “running” forever after a connection is lost. Notifications improve visibility into the work, but they do not replace final results, error handling, or a check that the user's intended outcome occurred.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots describe filesystem locations relevant to an MCP interaction. The client tells the server which locations are in scope for the task. This helps the server understand where useful work belongs, but the description is not an operating-system sandbox. A sandbox is an enforced restriction on what a program can access.

For example, announcing a project folder does not by itself stop server code from opening a file elsewhere. The implementation must check requested paths and enforce the intended read or write limits. A model following a polite instruction is different from code that rejects an out-of-scope operation.

Keep declared scope and enforced permission separate when explaining roots. They can support careful operation, but they do not replace access controls. Verify both the intended folder and the actual path used for an operation, especially when the task can change files or expose private contents.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The roots walkthrough uses URIs to identify relevant locations and messages that request the available roots. Before reading or writing, resolve the actual filesystem path and check that it stays inside the permitted area. A textual folder name alone may not reveal where the operating system will ultimately access data.

Path traversal uses components such as two dots to move toward a parent folder. Filesystem links can point from one location to another. A basic string-prefix test also confuses similarly named folders: a name beginning with the allowed folder's text is not necessarily inside that folder.

Use path handling that understands the filesystem and apply the caller's access rules. Test attempts to leave the intended area as well as normal files inside it. Roots communicate scope, while implementation checks enforce that scope. A listed root does not establish that every possible path argument is safe.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295839)

### Transports and communication

![Diagram: Local processes and remote services have different channels](../assets/illustrations/transports.svg)

**Remember:** Local success does not prove remote authentication, sessions or streaming behavior.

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

<a id="c13-l008"></a>
#### 008. JSON message types

MCP messages use structured JSON data and distinguish requests, responses, and notifications. JSON is a text format for named fields, values, and lists. A request carries an ID so its response can be matched to it. The response supplies a result or an error. A notification does not require a matching response.

If several operations are active, matching IDs prevent one result from being mistaken for another. Before ordinary work begins, initialization exchanges protocol and capability information. Capabilities describe supported kinds of interaction, helping both sides understand what the connection can actually do.

MCP can support messages in both directions when the relevant capabilities are available. Determine the message kind and direction before deciding how to handle it. Receiving a notification does not create an unanswered request, and receiving a well-formed response does not by itself establish that the underlying business result is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

STDIO is a transport that exchanges messages through a program's standard input and standard output streams. A transport is the channel carrying protocol messages. In this local arrangement, the client starts the server as a subprocess, meaning a separate program that the client launches and manages.

Standard output carries protocol data, so unrelated diagnostic text must not be mixed into it. An extra printed log line can be mistaken for part of the message stream and break communication. Keep logs on an appropriate separate channel while preserving the expected message structure.

Check the stages separately: the server process starts, initialization completes, and a requested operation returns the expected result. A visible running process establishes only the first stage. Local communication also does not remove the need for path checks, caller access rules, or accurate reporting of an operation's outcome.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

Streamable HTTP is an MCP transport for communicating with a hosted server over HTTP. HTTP is the request-and-response protocol commonly used by websites and web APIs. Unlike a local STDIO process, a remote service needs deliberate handling of network connections, identity, and the supported response or streaming patterns.

For example, several application instances may connect to the same hosted document service. The service must identify callers, apply their access limits, and manage connections in the way its chosen implementation supports. Starting an old local example on a remote computer does not automatically provide these controls.

Keep transport behaviour separate from the work offered by the server. A reachable endpoint proves communication is possible, while a successful authenticated operation and verified result prove more. Confirm the protocol and SDK behaviour used by the actual deployment, and test failures as well as the ordinary case before relying on the connection.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

Streamable HTTP can carry server messages over an established HTTP response stream. A stream delivers pieces over time rather than waiting to return everything together. This lets the two sides exchange supported messages without giving the server a general ability to open arbitrary connections to an unknown client address.

Distinguish the HTTP exchange from the MCP message inside it. POST is an HTTP method for sending data to a service. An event stream can carry updates, while request IDs associate protocol responses with requests. These details answer different questions about how the communication travels and which operation it belongs to.

The exact handling shown in a walkthrough depends on the protocol and SDK version. Understand the communication direction before treating a particular routing arrangement as universal. Test the real connection, including interrupted streams and errors, rather than assuming every hosted implementation uses the example's precise behaviour.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

State is information retained between related requests. A stateful session relies on some retained session information; a stateless arrangement processes a request from its supplied inputs without depending on that saved session state. These choices affect how a hosted MCP service manages connections and scales across running instances.

A replica is another running instance of the same service. If related requests reach different replicas, a stateful design may need coordination so the next instance has the required information. Stateless operation can simplify some scaling concerns, but it may change the server-initiated interactions demonstrated by a particular example.

SDK options for session state, JSON responses, and streaming depend on the implementation. Do not combine settings merely because each works separately in a different demonstration. Test the exact deployment mode and capabilities you intend to use together, including failures and reconnects, and verify what state each operation actually requires.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296285)

### Assessment and next steps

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

<a id="c13-l013"></a>
#### 013. Assessment on MCP concepts

This review connects the advanced MCP concepts to realistic interactions. Explain how a server requests model work through sampling, how notifications report information without matching responses, and how roots describe relevant folders without enforcing a sandbox. Then distinguish protocol message types from the transport that carries those messages.

Try comparing a local document server using STDIO with a hosted service using Streamable HTTP. Identify how the connection starts, who manages it, what access checks are needed, and what happens when an operation fails. Explain why a completed progress count does not prove a document was updated correctly.

Earlier saved records report an assistant-submitted 10/10 result with a survey still outstanding. That historical record does not replace your own practice on unfamiliar situations. These notes do not reproduce the scored questions or submit a new assessment. Use your explanation to identify concepts that still need review.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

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

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296301)

<a id="c13-l014"></a>
#### 014. Wrapping up

Advanced protocol knowledge becomes useful when it helps you build and diagnose a dependable connection. Combine message direction and transport concepts with authentication, path validation, and observability. Observability means being able to inspect useful logs, measurements, and traces to understand what happened, rather than guessing from a final success message.

For any operation, explain who sends the request, who authorizes access, who performs the action, and how the outcome is checked. For a file change, that chain ends with evidence of the saved content. For a model request, it includes checking whether the answer follows the supplied evidence and requirements.

Use the expanded MCP notes for diagrams and further explanations, then practise with new scenarios without looking. Course items and professional certification are separate processes. Completing a lesson or survey does not by itself settle external registration requirements or demonstrate independent technical understanding.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

