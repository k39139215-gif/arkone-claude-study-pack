# MCP: introductory and advanced revision notes

Prepared December 1, 2026 from the lessons and interactive walkthroughs reviewed in this session. Paraphrased for revision. SDK and transport examples describe the course implementation, rather than a guarantee about every version.

## Recorded results

| Course | Progress | Assessment | Remaining |
|---|---|---|---|
| Introduction to Model Context Protocol | 13/14 (92%) | 7/7, 100% | Satisfaction survey |
| Model Context Protocol: Advanced Topics | 14/15 (93%) | 10/10, 100% | Survey |

The assistant submitted these assessments. Their scores do not measure your personal understanding. Page checkmarks do not establish that a video was watched to the end or a coding exercise was run. Neither course has a newly confirmed completion certificate yet.

Course sources:
- https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol
- https://anthropic-partners.skilljar.com/model-context-protocol-advanced-topics

## 1. What MCP solves

An application may need GitHub, a document store, or another external service. Without a reusable integration, its developer writes tool descriptions, schemas, API functions, and result conversion. An MCP server packages those capabilities behind a common protocol so different clients can discover and use them.

MCP standardizes the connection. Tool use is how the model requests a capability. They work together. MCP does not remove authentication, input validation, authorization, or the need to implement the actual operation.

## 2. Understand the architecture in stages

First the application talks to a model:

```text
User -> application -> model
```

Add a connection to a capability server:

```text
Application -> MCP client -> MCP server
```

Now the application supplies discovered tools to the model and routes requested calls:

```text
User -> application <-> model
             |
             +-> MCP client <-> MCP server <-> underlying service
```

The host owns the application and orchestration. The client manages a protocol connection. The server exposes capabilities and context. The underlying service might be GitHub or a local document store.

The course's Python client uses a convenience wrapper around an SDK ClientSession. The wrapper is an application design choice that helps manage connection use and cleanup.

## 3. The three server primitives

| Primitive | Conventional controller | Purpose | Example |
|---|---|---|---|
| Tool | Model | Callable capability | Look up an order or edit a document |
| Resource | Application | Addressable context/data | Fetch a document chosen with an @ mention |
| Prompt | User | Reusable message workflow | Start a document-summary command |

Choose by interaction pattern. Tools may read as well as write. Retrieving a prompt returns messages; it does not automatically execute all the actions mentioned in those messages. The host still enforces permissions.

## 4. Tool flow

1. Application discovers available tools through its MCP client.
2. It gives relevant tool definitions and the user's question to the model.
3. The model requests a tool call.
4. Application validates the call and sends it through the client.
5. Server executes its implementation, possibly calling an external service.
6. Result travels back to the application.
7. Application gives the result to the model, which answers or requests another call.

Discovery: ListToolsRequest -> ListToolsResult.
Execution: CallToolRequest -> CallToolResult.

The Python course uses FastMCP decorators, type hints, and parameter descriptions to generate schemas. The function body implements the operation. A decorator does not grant access or validate business rules by itself.

## 5. Inspector and verification

The course starts Inspector with `mcp dev mcp_server.py`, sometimes prefixed by `uv run`. It tests a server without first building a full chat application.

Connect, list tools, choose one, enter arguments, run it, and inspect the returned data/error state. Test invalid IDs and missing values too. After an edit, read the document again to verify the changed state. Inspector also shows resources, resource templates, and prompt previews.

The client implementation exposes list_tools and call_tool through the session. Manage resource cleanup when connections end or fail.

## 6. Resources

A URI identifies context. It need not be a public web URL.

| Kind | Example | Purpose |
|---|---|---|
| Direct/static | `docs://documents` | List document names |
| Templated | `docs://documents/{doc_id}` | Fetch a particular document |

The SDK maps template parameters to handler arguments in the course example. A response contains content and metadata such as a MIME type. Parse JSON text as JSON; plain text can stay text. Production code must also handle empty responses, multiple entries, binary content, and errors. Reading only the first entry is the lesson's simplified example.

The @ mention feature uses resources twice: populate autocomplete with available documents, then fetch the selected document and include its content in the model request. The model does not need an extra tool call for context the application already fetched.

## 7. Prompts

An MCP prompt is a reusable set of messages with arguments. The server exposes it, the client lists and requests it, and the host uses the returned messages in a conversation.

The /format example accepts a document ID and returns tested formatting instructions. Claude can then use the document tools to read and edit the document. A prompt is useful for consistency and reuse; it remains external content rather than automatically becoming a trusted system instruction.

## 8. Sampling

A research server has gathered information and wants a model-generated summary. It could hold its own model credentials and pay for each call. Sampling lets it ask the connected client to perform the generation instead.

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

The course uses ctx.session.create_message on the server. The client registers a sampling callback on ClientSession. That callback converts MCP message structures to the model SDK's format, generates text, and returns a CreateMessageResult. The server may return that text, use it inside a workflow, or request another generation.

The server requests generation; the client controls and performs it. Client support, authorization, and limits still matter. Sampling is not unlimited model access.

## 9. Logs and progress

A long operation should remain observable. Context methods let the server emit info, warning, debug, or error logs and report progress against a total.

| Data | Client wiring in the course |
|---|---|
| Logs | Logging callback passed to ClientSession |
| Progress | Progress callback passed to the particular call_tool invocation |

The client decides how to display it: terminal messages, progress bars, or UI updates. A progress notification does not equal a final result. A log saying an operation started does not prove it succeeded.

## 10. Roots and access enforcement

Roots describe available file locations. They help the server and model find a short filename within an approved scope. The walkthrough converts user-provided paths into Root objects using file:// URIs. A client callback returns a ListRootsResult when requested. The server accesses it through ctx.session.list_roots().

Roots are not an automatic operating-system sandbox. The lesson's SDK does not enforce every file access. The server must check allowed paths before all relevant read, list, write, and conversion operations. Defining allowed scope and enforcing it are separate steps.

For real implementations, resolve paths and apply proper containment checks. A naive text-prefix check can confuse similarly named directories or miss traversal and links.

## 11. JSON messages and handshake

MCP is bidirectional. Both sides can initiate requests subject to supported capabilities.

| Kind | Examples | Response |
|---|---|---|
| Request/result | Tool call, resource read, prompt listing, sampling | Matching result or error |
| Notification | Progress, log, list changed | No matching result |

Normal initialization taught in the course:

```text
Client: Initialize Request
Server: Initialize Result
Client: Initialized Notification
```

Exchange capabilities before ordinary operations. The specification defines messages; language SDKs implement them.

## 12. STDIO and remote transport

| Transport | Deployment pattern | Channel |
|---|---|---|
| STDIO | Local client starts a subprocess server | Client writes server stdin; server writes stdout |
| Streamable HTTP | Remotely hosted server | HTTP requests and supported streaming responses |

STDIO is convenient locally. Keep incidental logs separate from protocol output. HTTP clients can contact a known server URL, while a server cannot normally initiate arbitrary requests to an unknown client URL. Server-Sent Events can carry server messages through an established HTTP response.

The course demonstrates a stateful Streamable HTTP implementation with a session ID, a long-lived SSE pathway, and responses associated with tool calls. Exact event routing and session behavior depend on implementation/version.

## 13. State, flags, and scaling

| Course setting | Main effect taught | Trade-off |
|---|---|---|
| stateless_http=True | Avoid per-client session state | Some server-initiated features are unavailable in the demonstrated setup |
| json_response=True | Final JSON rather than streaming a POST response | No intermediate events on that response stream |

With load balancing, related requests may reach different server instances. Maintaining server-to-client communication then needs coordination. Stateless operation simplifies scaling if the application can accept its feature limits.

Test the actual remote configuration used in production. Success over local STDIO does not prove identical HTTP behavior. Do not generalize exact flag behavior across all SDK versions.

## 14. Scenario revision

| Situation | Choose | Reason |
|---|---|---|
| Model needs an order lookup | Tool | Callable capability |
| User chooses a file with @ | Resource | Application loads context |
| User clicks a predefined summary command | Prompt | Reusable user-triggered workflow |
| Server needs generated text without its own model key | Sampling | Client performs the model request |
| Research takes a minute | Logs/progress | Intermediate visibility |
| User gives only a short filename | Roots plus directory tools | Scoped discovery |
| Reject a path outside allowed folders | Server-side validation | Roots alone do not enforce access |
| Test server without full application | Inspector | Direct invocation and inspection |
| Local subprocess integration | STDIO | Process streams |
| Works locally but fails remotely | Check transport configuration | State/streaming changes can affect features |

Recall: tools give capabilities; resources give context; prompts give reusable workflows; sampling asks the client for generation; roots describe file scope; validation enforces it.
