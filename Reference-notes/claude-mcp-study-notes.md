# MCP: introductory and advanced revision notes

Prepared December 1, 2026 from the lessons and interactive walkthroughs reviewed in this session. Paraphrased for revision. SDK (a package of ready-made programming helpers for working with a service) and transport (the communication channel carrying protocol messages) examples describe the course implementation, rather than a guarantee about every version.

## Recorded results

| Course | Progress | Assessment | Remaining |
|---|---|---|---|
| Introduction to Model Context Protocol (Model Context Protocol, a shared way for applications to connect to tools and data) | 13/14 (92%) | 7/7, 100% | Satisfaction survey |
| Model Context Protocol: Advanced Topics | 14/15 (93%) | 10/10, 100% | Survey |

The assistant submitted these assessments. Their scores do not measure your personal understanding. Page checkmarks do not establish that a video was watched to the end or a coding exercise was run. Neither course has a newly confirmed completion certificate yet.

Course sources:
- https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol
- https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics

## 1. What MCP solves

An application may need GitHub, a document store, or another external service. Without a reusable integration, its developer writes tool descriptions, schemas (rules describing data fields, types and required values), API (an interface that lets one program request work or data from another) functions, and result conversion. An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) packages those capabilities (operations or kinds of interaction a system supports) behind a common protocol (agreed rules for how systems exchange messages) so different clients (software that manages a connection to a server) can discover (asking a connected server what capabilities it offers) and use them.

MCP standardizes the connection. Tool use (the model requesting an operation and receiving its result) is how the model requests a capability. They work together. MCP does not remove authentication (checking who a caller is), input validation, authorization (checking whether a caller may perform a particular action), or the need to implement the actual operation.

## 2. Understand the architecture in stages

First the application talks to a model:

```text
User -> application -> model
```

Add a connection to a capability (an operation or kind of interaction a system supports) server:

```text
Application -> MCP client -> MCP server
```

Now the application supplies discovered tools to the model and routes requested calls:

```text
User -> application <-> model
             |
             +-> MCP client <-> MCP server <-> underlying service
```

The host owns the application and orchestration (coordinating which tasks and tools run, in what order and with what limits). The client manages a protocol (agreed rules for how systems exchange messages) connection. The server exposes capabilities and context (the instructions and information available to the model for its current response). The underlying service might be GitHub or a local document store.

The course's Python client uses a convenience wrapper around an SDK (a package of ready-made programming helpers for working with a service) ClientSession. The wrapper is an application design choice that helps manage connection use and cleanup.

## 3. The three server primitives

| Primitive (one of a protocol's basic building blocks) | Conventional controller | Purpose | Example |
|---|---|---|---|
| Tool | Model | Callable capability (an operation or kind of interaction a system supports) | Look up an order or edit a document |
| Resource | Application | Addressable context (the instructions and information available to the model for its current response)/data | Fetch a document chosen with an @ mention |
| Prompt | User | Reusable message workflow (an organized sequence of steps for doing a task) | Start a document-summary command |

Choose by interaction pattern. Tools may read as well as write. Retrieving a prompt returns messages; it does not automatically execute all the actions mentioned in those messages. The host still enforces permissions (rules controlling which actions or data can be accessed).

## 4. Tool flow

1. Application discovers available tools through its MCP (Model Context Protocol, a shared way for applications to connect to tools and data) client (software that manages a connection to a server).
2. It gives relevant tool definitions and the user's question to the model.
3. The model requests a tool call.
4. Application validates the call and sends it through the client.
5. Server executes its implementation, possibly calling an external service.
6. Result travels back to the application.
7. Application gives the result to the model, which answers or requests another call.

Discovery: ListToolsRequest -> ListToolsResult.
Execution: CallToolRequest -> CallToolResult.

The Python course uses FastMCP decorators (a Python marker that adds behavior or registers a function with a framework), type hints (a code annotation describing the kind of value a function expects or returns), and parameter (input values passed to a function, tool or message template) descriptions to generate schemas (rules describing data fields, types and required values). The function body implements the operation. A decorator does not grant access or validate business rules by itself.

## 5. Inspector and verification

The course starts Inspector (a tool for connecting to an MCP server and trying its capabilities directly) with `mcp dev mcp_server.py`, sometimes prefixed by `uv run`. It tests a server without first building a full chat application.

Connect, list tools, choose one, enter arguments (input values passed to a function, tool or message template), run it, and inspect the returned data/error state. Test invalid IDs and missing values too. After an edit, read the document again to verify the changed state. Inspector also shows resources, resource templates (a reusable starting structure filled with task-specific values), and prompt previews.

The client implementation exposes list_tools and call_tool through the session. Manage resource cleanup when connections end or fail.

## 6. Resources

A URI (an identifier for a resource; it need not be a public web address) identifies context (the instructions and information available to the model for its current response). It need not be a public web URL (the address used to locate a page or other reachable resource).

| Kind | Example | Purpose |
|---|---|---|
| Direct/static | `docs://documents` | List document names |
| Templated | `docs://documents/{doc_id}` | Fetch a particular document |

The SDK (a package of ready-made programming helpers for working with a service) maps template (a reusable starting structure filled with task-specific values) parameters (input values passed to a function, tool or message template) to handler (code responsible for responding to a particular event or request) arguments in the course example. A response contains content and metadata (information describing content, such as its source, page or file type) such as a MIME type. Parse (read the parts of a data format in code) JSON (a common text format for data made of named fields, lists and values) text as JSON; plain text can stay text. Production (the live environment used for real work or real users) code must also handle empty responses, multiple entries, binary (file content represented as bytes rather than ordinary readable text) content, and errors. Reading only the first entry is the lesson's simplified example.

The @ mention feature uses resources twice: populate autocomplete with available documents, then fetch the selected document and include its content in the model request. The model does not need an extra tool call for context the application already fetched.

## 7. Prompts

An MCP (Model Context Protocol, a shared way for applications to connect to tools and data) prompt is a reusable set of messages with arguments (input values passed to a function, tool or message template). The server (software that offers operations or information to connected clients) exposes it, the client (software that manages a connection to a server) lists and requests it, and the host (the user-facing application coordinating an MCP-based task) uses the returned messages in a conversation.

The /format example accepts a document ID and returns tested formatting instructions. Claude can then use the document tools to read and edit the document. A prompt is useful for consistency and reuse; it remains external content rather than automatically becoming a trusted system instruction (an application-supplied instruction about the model's behavior or rules).

## 8. Sampling

A research server (software that offers operations or information to connected clients) has gathered information and wants a model-generated summary. It could hold its own model credentials (keys or other proofs used to establish identity or access) and pay for each call. Sampling (an MCP server asking its client to run a model request) lets it ask the connected client (software that manages a connection to a server) to perform the generation instead.

```text
Server -> sampling request -> client
```

The client calls the model:

```text
Server -> sampling request -> client -> model
```

The result returns:

```text
Server <- sampling result <- client <- model
```

The course uses ctx.session.create_message on the server. The client registers a sampling callback (a function another part of the program calls when an event or request occurs) on ClientSession. That callback converts MCP (Model Context Protocol, a shared way for applications to connect to tools and data) message structures to the model SDK (a package of ready-made programming helpers for working with a service)'s format, generates text, and returns a CreateMessageResult. The server may return that text, use it inside a workflow (an organized sequence of steps for doing a task), or request another generation.

The server requests generation; the client controls and performs it. Client support, authorization (checking whether a caller may perform a particular action), and limits still matter. Sampling is not unlimited model access.

## 9. Logs and progress

A long operation should remain observable. Context (the instructions and information available to the model for its current response) methods let the server emit info, warning, debug, or error logs and report progress against a total.

| Data | Client wiring in the course |
|---|---|
| Logs | Logging callback (a function another part of the program calls when an event or request occurs) passed to ClientSession |
| Progress | Progress callback passed to the particular call_tool invocation |

The client decides how to display it: terminal messages, progress bars, or UI updates. A progress notification (a one-way message that does not require a matching response) does not equal a final result. A log saying an operation started does not prove it succeeded.

## 10. Roots and access enforcement

Roots (MCP client-supplied locations describing relevant filesystem scope) describe available file locations. They help the server (software that offers operations or information to connected clients) and model find a short filename within an approved scope. The walkthrough converts user-provided paths into Root objects using file:// URIs (identifiers for resources; they need not be public web addresses). A client (software that manages a connection to a server) callback (a function another part of the program calls when an event or request occurs) returns a ListRootsResult when requested. The server accesses it through ctx.session.list_roots().

Roots are not an automatic operating-system sandbox (an enforced isolated environment that restricts what code can access or change). The lesson's SDK (a package of ready-made programming helpers for working with a service) does not enforce every file access. The server must check allowed paths before all relevant read, list, write, and conversion operations. Defining allowed scope and enforcing it are separate steps.

For real implementations, resolve paths and apply proper containment checks. A naive text-prefix (the beginning of a sequence, such as the first part of a model request) check can confuse similarly named directories or miss traversal (using path components such as .. to try to reach outside the intended folder) and links.

## 11. JSON messages and handshake

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) is bidirectional. Both sides can initiate requests subject to supported capabilities (operations or kinds of interaction a system supports).

| Kind | Examples | Response |
|---|---|---|
| Request/result | Tool call, resource read, prompt listing, sampling (choosing among possible next tokens, which can produce different wording) | Matching result or error |
| Notification (a one-way message that does not require a matching response) | Progress, log, list changed | No matching result |

Normal initialization (the opening setup exchange that prepares a connection for ordinary operations) taught in the course:

```text
Client: Initialize Request
Server: Initialize Result
Client: Initialized Notification
```

Exchange capabilities before ordinary operations. The specification defines messages; language SDKs (a package of ready-made programming helpers for working with a service) implement them.

## 12. STDIO and remote transport

| Transport (the communication channel carrying protocol messages) | Deployment (putting a version of an application into an environment where it will run) pattern | Channel |
|---|---|---|
| STDIO (communication through a program's standard input and standard output streams) | Local client starts a subprocess (a separate program started and managed by another program) server | Client writes server stdin; server writes stdout (the standard output channel a program writes to) |
| Streamable HTTP (the MCP transport for exchanging messages with a hosted server over HTTP) | Remotely hosted server | HTTP (the communication protocol commonly used by websites and web APIs) requests and supported streaming (delivering output in pieces as it becomes available) responses |

STDIO is convenient locally. Keep incidental logs separate from protocol (agreed rules for how systems exchange messages) output. HTTP clients can contact a known server URL (the address used to locate a page or other reachable resource), while a server cannot normally initiate arbitrary requests to an unknown client URL. Server-Sent Events can carry server messages through an established HTTP response.

The course demonstrates a stateful (keeping session information that later requests rely on) Streamable HTTP implementation with a session ID, a long-lived SSE pathway, and responses associated with tool calls. Exact event routing (choosing which model, tool or process should handle a request) and session behavior depend on implementation/version.

## 13. State, flags, and scaling

| Course setting | Main effect taught | Trade-off |
|---|---|---|
| stateless_http=True | Avoid per-client session state | Some server-initiated features are unavailable in the demonstrated setup |
| json_response=True | Final JSON (a common text format for data made of named fields, lists and values) rather than streaming (delivering output in pieces as it becomes available) a POST (an HTTP request method used to send data to a service) response | No intermediate events on that response stream |

With load balancing, related requests may reach different server instances. Maintaining server-to-client communication then needs coordination. Stateless (processing a request from supplied inputs without relying on saved session state) operation simplifies scaling if the application can accept its feature limits.

Test the actual remote configuration (settings controlling how a system runs) used in production (the live environment used for real work or real users). Success over local STDIO (communication through a program's standard input and standard output streams) does not prove identical HTTP (the communication protocol commonly used by websites and web APIs) behavior. Do not generalize exact flag behavior across all SDK (a package of ready-made programming helpers for working with a service) versions.

## 14. Scenario revision

| Situation | Choose | Reason |
|---|---|---|
| Model needs an order lookup | Tool | Callable capability (an operation or kind of interaction a system supports) |
| User chooses a file with @ | Resource | Application loads context (the instructions and information available to the model for its current response) |
| User clicks a predefined summary command | Prompt | Reusable user-triggered workflow (an organized sequence of steps for doing a task) |
| Server needs generated text without its own model key | Sampling (choosing among possible next tokens, which can produce different wording) | Client performs the model request |
| Research takes a minute | Logs/progress | Intermediate visibility |
| User gives only a short filename | Roots plus directory tools | Scoped discovery (asking a connected server what capabilities it offers) |
| Reject a path outside allowed folders | Server-side validation | Roots alone do not enforce access |
| Test server without full application | Inspector (a tool for connecting to an MCP server and trying its capabilities directly) | Direct invocation and inspection |
| Local subprocess (a separate program started and managed by another program) integration | STDIO (communication through a program's standard input and standard output streams) | Process streams |
| Works locally but fails remotely | Check transport (the communication channel carrying protocol messages) configuration (settings controlling how a system runs) | State/streaming changes can affect features |

Recall: tools give capabilities; resources give context; prompts give reusable workflows; sampling asks the client for generation; roots describe file scope; validation enforces it.
