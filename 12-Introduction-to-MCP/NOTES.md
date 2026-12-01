# 12. Introduction to Model Context Protocol

13 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol)

## Expanded reference notes

- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)
- [claude-api-study-notes.md](../Reference-notes/claude-api-study-notes.md)

## Lesson-by-lesson revision

### Introduction

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c12-l001"></a>
#### 001. Welcome to the course

The course builds a Python MCP server/client and introduces tools, resources and prompts. Keep the conceptual protocol separate from a particular SDK helper. Examples explain the mechanism and may omit production validation and error handling.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP provides a shared protocol for applications and integration servers. A reusable server can expose a service to multiple hosts. It complements model tool use but does not grant service permissions or implement the underlying operation automatically.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

A client manages a server connection on behalf of the host application. The host owns orchestration and the user experience; the server exposes capabilities/context. Distinguish the connection lifecycle from the model conversation and service authorization.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296690)

### Hands-on with MCP servers

![Diagram: Test a capability before adding the full agent](../assets/illustrations/mcp-inspector.svg)

**Remember:** Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.

<details><summary>Check yourself: If a tool returns the wrong record in Inspector, should you first rewrite the model prompt?</summary>

No. Fix the tool or its data access first, then test the full model loop.

</details>

<a id="c12-l004"></a>
#### 004. Project setup

Prepare the example server/client dependencies and environment, then test a minimal connection. Use supported versions intentionally and protect secrets. This study package does not claim that the coding project was executed locally.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Register a function with a clear description and typed parameters. The server handler performs the operation when requested. Validate identifiers, arguments and permissions; decorators and generated schemas are useful but do not replace business rules.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

Use Inspector to discover capabilities, supply arguments and inspect results/errors without building a whole chat interface. Include invalid-input tests. After an edit, read the document again rather than trusting a success string alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296693)

### Connecting with MCP clients

![Diagram: A resource supplies context; a prompt supplies messages](../assets/illustrations/resources-prompts.svg)

**Remember:** Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.

<details><summary>Check yourself: What happens after the client obtains a reusable review prompt?</summary>

The host decides how to use its messages in the conversation and still governs any tool execution.

</details>

<a id="c12-l007"></a>
#### 007. Implementing a client

Establish transport/session, initialize and expose discovery/call operations to the application. Keep cleanup reliable and handle connection failures. A convenience wrapper is application design, not a separate actor that replaces the host.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

Expose context through direct or templated URIs and appropriate content metadata. A resource is conventionally application-controlled context. Check access and parameters; a read-only resource can still disclose data if authorization is wrong.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Read selected resources and interpret their returned content types. An application can prefetch a document chosen by a user and supply it as context. Production clients should handle multiple/empty/binary entries rather than assuming one text result.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

Publish reusable message templates with arguments. A prompt can guide a familiar workflow but retrieving it does not execute the tools mentioned inside it. External prompt content does not automatically outrank the application's trusted instructions.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

List available templates, request the selected prompt with validated arguments and incorporate supported returned messages. Preserve the original user task and distinguish a template's suggestions from actual tool results.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296692)

### Assessment and wrap Up

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c12-l012"></a>
#### 012. Final assessment on MCP

Review host/client/server roles, discovery versus execution and tools/resources/prompts. The earlier record reports a 7/7 assistant-submitted result with a satisfaction survey left. This package does not contain the original scored questions or a new submission.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/297196)

<a id="c12-l013"></a>
#### 013. MCP review

Recall: tools provide capabilities, resources provide context and prompts provide reusable messages. Inspector tests the server; the host still handles orchestration and policy. Check the actual result after any operation that changes state.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296691)

