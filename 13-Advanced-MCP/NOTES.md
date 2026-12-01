# 13. Model Context Protocol: Advanced Topics

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics)

## Expanded reference notes

- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Introduction

<a id="c13-l001"></a>
#### 001. Let's get started!

Advanced topics extend the basic capability model with sampling, notifications, roots and transport behavior. Keep protocol concepts distinct from specific Python SDK flags and versions. A local demo does not establish identical behavior under remote deployment.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296349)

### Core MCP features

<a id="c13-l002"></a>
#### 002. Sampling

A server can request that the connected client perform model generation. The client owns the model access and decides how to handle the request. Sampling is not unlimited access to the client's credentials or a bypass of client policy.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296288)

<a id="c13-l003"></a>
#### 003. Sampling walkthrough

The example server sends a generation request; a client callback translates messages to its model API and returns the supported result shape. Preserve roles/content and handle failures. Exact helper names and supported options depend on the SDK version.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295172)

<a id="c13-l004"></a>
#### 004. Log and progress notifications

Logs communicate diagnostic events; progress communicates intermediate advancement. Notifications do not require matching result messages. Neither a started log nor a completed progress count independently proves the requested output is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296284)

<a id="c13-l005"></a>
#### 005. Notifications walkthrough

Wire the client handlers that display logs/progress, associate updates with the relevant call and still await the final result. The course separates session logging callbacks from per-call progress callbacks. Inspect disconnect and error behavior as well as happy-path updates.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/291036)

<a id="c13-l006"></a>
#### 006. Roots

Roots tell a server about relevant filesystem scope. They describe available locations but are not automatically an operating-system sandbox. The server must enforce path access before reading, writing or resolving files.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296289)

<a id="c13-l007"></a>
#### 007. Roots walkthrough

The example uses root URIs and client/server roots requests. Resolve and validate paths before access, accounting for traversal and links. A textual starts-with check can confuse similarly named folders and should not be treated as complete containment enforcement.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/295839)

### Transports and communication

<a id="c13-l008"></a>
#### 008. JSON message types

Requests have identifiers and receive matching results/errors. Notifications are one-way updates without matching responses. Initialization exchanges protocol/capability information before ordinary use. MCP supports communication in both directions subject to supported capabilities.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296290)

<a id="c13-l009"></a>
#### 009. The STDIO transport

A local client starts a subprocess server and exchanges protocol messages over standard input/output. Keep incidental logging out of protocol stdout. Process startup success is different from successful initialization and a valid service response.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296291)

<a id="c13-l010"></a>
#### 010. The StreamableHTTP transport

HTTP supports remotely hosted servers and the protocol's supported response/streaming patterns. Add appropriate authentication and deployment controls. A remote service needs explicit session and connection handling; it is not simply a local process moved to another machine.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296287)

<a id="c13-l011"></a>
#### 011. StreamableHTTP in depth

Established HTTP response streams can carry server messages, avoiding an assumption that the server can freely call an unknown client URL. Distinguish POST responses, event streams and request IDs. Verify the actual protocol/SDK version rather than generalizing a lesson's routing details.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296286)

<a id="c13-l012"></a>
#### 012. State and the StreamableHTTP transport

Stateful sessions may need coordination across replicas. Stateless operation can simplify scaling but affect demonstrated server-initiated behavior. SDK flags governing JSON/streaming/session state are implementation-specific; test the deployment mode and features you intend to use.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296285)

### Assessment and next steps

<a id="c13-l013"></a>
#### 013. Assessment on MCP concepts

Explain sampling, notifications, roots, JSON messages and local/remote transport trade-offs. The earlier saved record reports a 10/10 assistant-submitted result with the survey still outstanding. A score does not replace your own scenario practice.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296301)

<a id="c13-l014"></a>
#### 014. Wrapping up

Combine protocol understanding with authentication, path validation, observability and realistic transport tests. Use the expanded MCP notes for diagrams and walkthrough details. The final professional certification remains separate from these course items.

[Source lesson/module](https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics/296350)

