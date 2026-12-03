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

These lessons add MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling (an MCP server asking its client to run a model request), notifications (one-way messages that do not require matching responses), roots (MCP client-supplied locations describing relevant filesystem scope) and transport (the communication channel carrying protocol messages) behavior to the basic server (software that offers operations or information to connected clients) capabilities (operations or kinds of interaction a system supports). Keep the protocol (agreed rules for how systems exchange messages) concept separate from a Python SDK (a package of ready-made programming helpers for working with a service) option used to demonstrate it. A local example does not prove that the same setup behaves identically when hosted remotely with different authentication (checking who a caller is), sessions and deployment (putting a version of an application into an environment where it will run) conditions.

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

In MCP (Model Context Protocol, a shared way for applications to connect to tools and data), sampling means a server (software that offers operations or information to connected clients) asking the connected client (software that manages a connection to a server) to run a model generation request. The client controls model access and decides how to handle the request. This differs from sampling choices within text generation. It does not give the server unlimited use of the client's credentials (keys or other proofs used to establish identity or access) or a way around the client's policy.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The example server (software that offers operations or information to connected clients) sends a generation request. A client (software that manages a connection to a server) callback (a function another part of the program calls when an event or request occurs) converts the messages to the client's model API (an interface that lets one program request work or data from another) and returns a result in the supported format. Preserve roles and content and handle failures. Exact helper names and options depend on the SDK (a package of ready-made programming helpers for working with a service) version; understand the direction of the exchange before memorizing a function name. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling means an MCP server asking its client to run a model request.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs describe diagnostic events. Progress updates report how far an operation has advanced. Notifications (one-way messages that do not require matching responses) do not require matching response messages. Neither 'started' in a log nor a completed progress count proves that the requested output is correct. Wait for and inspect the final result or error.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

Connect client (software that manages a connection to a server) handlers (code responsible for responding to a particular event or request) that display logs and progress. Associate each update with the relevant operation and still wait for its final result. The course distinguishes a session-wide logging callback (a function another part of the program calls when an event or request occurs) from progress callbacks for individual calls. Test disconnections and failures as well as the case where every update arrives normally. Notification means a one-way message that does not require a matching response.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots (MCP client-supplied locations describing relevant filesystem scope) tell an MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) which filesystem locations are relevant. They describe scope but are not an operating-system sandbox (an enforced isolated environment that restricts what code can access or change). The server must enforce which paths it may read, write or resolve. Advertising an allowed folder is not the same as code that blocks access outside it.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The example uses root URIs (identifiers for resources; they need not be public web addresses) and messages asking for the available roots (MCP client-supplied locations describing relevant filesystem scope). Resolve the actual path and validate access before reading or writing. Account for traversal (using path components such as .. to try to reach outside the intended folder) and filesystem links (a filesystem entry that points to another path). A text starts-with check can confuse similarly named folders; matching the beginning of a string does not establish that a path stays inside the permitted directory.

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

Requests have IDs and receive a matching result or error. Notifications (one-way messages that do not require matching responses) are one-way updates without a matching response. Initialization (the opening setup exchange that prepares a connection for ordinary operations) exchanges protocol (agreed rules for how systems exchange messages) and capability (an operation or kind of interaction a system supports) information before ordinary operations begin. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) supports messages in both directions when the relevant capabilities are supported. Distinguish the kind of message before deciding how to handle it.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

With STDIO (communication through a program's standard input and standard output streams), a local client (software that manages a connection to a server) starts a server (software that offers operations or information to connected clients) as a subprocess (a separate program started and managed by another program) and exchanges protocol (agreed rules for how systems exchange messages) messages through standard input and standard output (the standard output channel a program writes to). Keep unrelated logs off protocol stdout. A process starting successfully does not prove that initialization (the opening setup exchange that prepares a connection for ordinary operations) completed or that a service operation returned a valid result. Check each stage separately. Transport means the communication channel carrying protocol messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

Streamable HTTP (the MCP transport for exchanging messages with a hosted server over HTTP) supports connections to remotely hosted MCP (Model Context Protocol, a shared way for applications to connect to tools and data) servers (software that offers operations or information to connected clients) through the protocol (agreed rules for how systems exchange messages)'s supported response and streaming (delivering output in pieces as it becomes available) patterns. Add suitable authentication (checking who a caller is) and deployment (putting a version of an application into an environment where it will run) controls. A remote service needs deliberate connection and session handling. Moving local process code to a server does not automatically supply those operating requirements. Transport means the communication channel carrying protocol messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

An established HTTP (the communication protocol commonly used by websites and web APIs) response stream (delivering output in pieces as it becomes available) can carry server (software that offers operations or information to connected clients) messages. The server does not need a general ability to call an unknown URL (the address used to locate a page or other reachable resource) on the client (software that manages a connection to a server). Distinguish POST (an HTTP request method used to send data to a service) responses, event streams and request IDs. Verify the protocol (agreed rules for how systems exchange messages) and SDK (a package of ready-made programming helpers for working with a service) version before treating the example's exact routing (choosing which model, tool or process should handle a request) behavior as a rule for every implementation. Streamable HTTP means the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) transport (the communication channel carrying protocol messages) for exchanging messages with a hosted server over HTTP.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

Stateful (keeping session information that later requests rely on) sessions may require coordination when requests reach different server (software that offers operations or information to connected clients) replicas (another running instance of the same service). Stateless (processing a request from supplied inputs without relying on saved session state) operation can simplify scaling but may change the server-initiated behavior shown in an example. SDK (a package of ready-made programming helpers for working with a service) options for JSON (a common text format for data made of named fields, lists and values) responses, streaming (delivering output in pieces as it becomes available) and session state depend on implementation. Test the actual deployment (putting a version of an application into an environment where it will run) mode and features you intend to use together. Streamable HTTP means the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) transport (the communication channel carrying protocol messages) for exchanging messages with a hosted server over HTTP (the communication protocol commonly used by websites and web APIs). Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages.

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

Explain MCP (Model Context Protocol, a shared way for applications to connect to tools and data) sampling (an MCP server asking its client to run a model request), notifications (one-way messages that do not require matching responses), roots (MCP client-supplied locations describing relevant filesystem scope), JSON (a common text format for data made of named fields, lists and values) messages and the trade-offs between local and remote transports (the communication channel carrying protocol messages). Earlier saved records report an assistant-submitted 10/10 result with the survey still outstanding. A recorded score does not replace your own practice on new situations. No new assessment is submitted by reading these notes.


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

Combine protocol (agreed rules for how systems exchange messages) knowledge with authentication (checking who a caller is), path validation, observability (being able to inspect behavior through useful logs, measurements and traces) and realistic transport (the communication channel carrying protocol messages) tests. Use the expanded MCP (Model Context Protocol, a shared way for applications to connect to tools and data) notes for further diagrams and explanations. The professional certification remains a separate process from these course items. Check understanding by explaining who sends each message, who authorizes the action and how the result is verified.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

