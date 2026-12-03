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


**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

<details><summary>Show answer and explanation</summary>


No. The host and server must enforce the intended access and action rules.


</details>
</details>

<a id="c12-l001"></a>
#### 001. Welcome to the course

This course introduces Model Context Protocol, usually shortened to MCP, by building a Python server and client. The protocol defines shared rules for their messages. The Python SDK is a package of helpers that implements those rules. Understanding that distinction helps you follow the concept even when a helper's name or configuration changes.

The project introduces tools, resources, and prompts through a small working example. A tool exposes an action, a resource supplies information, and a prompt supplies reusable messages. Follow one request through the connection and identify which code actually performs the requested work.

Teaching examples often leave out controls that a deployed application needs. A demonstrated function may still require stronger input checks, access restrictions, and failure handling before other people use it. These notes explain the project; they do not claim that reading it runs the code or proves a production service is ready.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/303756)

<a id="c12-l002"></a>
#### 002. Introducing MCP

MCP gives applications a common way to connect to servers offering actions and information. A protocol is the set of rules that lets both sides understand their messages. A reusable server can support several compatible host applications, so each host does not need a completely different connection format for the same service.

For example, a document service can expose reading and search capabilities through an MCP server. A host application connects, discovers what is offered, and requests a supported operation. The service's own code still reads or searches the documents. MCP describes the exchange; it does not create the underlying operation.

MCP also does not give every connected caller permission to access everything. Authentication establishes identity, while authorization decides which actions that identity may perform. Keep those checks in the application and service. A successful connection is one part of a useful system, alongside correct execution and trustworthy results.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296689)

<a id="c12-l003"></a>
#### 003. MCP clients

The host, client, and server are different roles in an MCP system. The host application coordinates the user's task and experience. Its client manages a connection to a server. The server offers supported actions and information. The client is software handling the connection, not a separate name for the language model.

In a document assistant, the host receives the user's question. The client requests a permitted document from the server, and the host supplies that evidence to the model. The connection can work even if the selected document is irrelevant, so communication success alone does not establish a good answer.

Keep the connection lifecycle, model conversation, and service access rules distinct. Lifecycle means opening, setting up, using, and closing the connection. Each area needs its own checks. The host remains responsible for preserving the user's goal while combining the information and actions available through its connections.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296690)

### Hands-on with MCP servers

![Diagram: Test a capability before adding the full agent](../assets/illustrations/mcp-inspector.svg)

**Remember:** Direct server tests separate a tool defect from a model-selection defect.

**Example:** Example: call an order lookup directly and compare its result with the actual record.


**What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

<details><summary>Show answer and explanation</summary>


No. Fix the tool or its data access first, then test the full model loop.


</details>
</details>

<a id="c12-l004"></a>
#### 004. Project setup

Project setup prepares the Python environment and packages needed by the server and client. Dependencies are the external packages the code relies on. Choose compatible supported versions deliberately, and keep a record of what you actually use. Store secret credentials outside shared code and examples so the project can be discussed without exposing access.

Start by testing a minimal connection before adding a chat interface. Check that the server process starts, that the client completes initialization, and that one intended operation returns the expected result. Initialization is the opening setup exchange. A running server does not prove that either of the later steps succeeded.

These notes describe the exercise rather than claiming it ran on your computer. If you reproduce it, inspect actual outputs and errors. Separating setup, communication, and operation tests makes a failure easier to locate than changing several unrelated settings at once.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296694)

<a id="c12-l005"></a>
#### 005. Defining tools with MCP

Defining an MCP tool means publishing a function that the server can run when a client requests it. Give it a clear purpose, useful description, and well-defined parameters. Parameters are the named inputs it accepts. A schema describes the shape of those inputs so a caller knows how to make a request.

A document tool might accept a document ID and a replacement title. The server's handler, which is the code processing the request, must check that the document exists, that the title is acceptable, and that the caller may change it. An input being the correct data type proves none of those things by itself.

SDK decorators and generated schemas can reduce connection code, but they cannot infer every business rule. Test both valid and invalid requests, return meaningful errors, and verify important changes afterward. The tool description helps selection; the implementation is responsible for enforcing its operation's rules.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296697)

<a id="c12-l006"></a>
#### 006. The server inspector

MCP Inspector lets you interact directly with a server's advertised capabilities. You can discover what it offers, enter arguments, and inspect returned data or errors before building a conversational interface. This separates server testing from questions about whether a model chooses the right tool in a larger task.

For example, call a document-update tool with a known ID and a new title. After the tool reports success, read the document again and check that exact title. Then try an unknown ID and an invalid value. A useful failure identifies the problem without changing unrelated data.

The success message tells you what the tool reports. Inspecting the resulting document establishes whether the intended change occurred. Both kinds of evidence are useful, but they support different claims. A successful Inspector test does not automatically prove that a complete assistant handles permissions, selects tools correctly, or answers the user accurately.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296693)

### Connecting with MCP clients

![Diagram: A resource supplies context; a prompt supplies messages](../assets/illustrations/resources-prompts.svg)

**Remember:** Receiving a prompt template does not automatically run its described actions.

**Example:** Example resource: docs://policies/refunds. A resource URI need not be a public web URL.


**Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>


The host decides how to use its messages in the conversation and still governs any tool execution.


</details>
</details>

<a id="c12-l007"></a>
#### 007. Implementing a client

Implementing a client means opening the communication channel, establishing a session, and using supported protocol operations. The channel is called a transport. Initialization sets up the connection before ordinary requests begin. The client can then discover capabilities and call operations that the server offers, using the required argument and response structure.

A helper class can collect this code in one place, making it easier to reuse. That class is an organisational choice, not another system role. The host application still decides how the connection serves the user's task and how access rules affect the work.

Handle failed setup, interrupted requests, and reliable cleanup. Close open connections and other resources even when an error interrupts the normal path. Test a complete service operation as well as connection startup. A connected session is necessary for the exchange, but it does not prove that the requested document was retrieved or changed correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296696)

<a id="c12-l008"></a>
#### 008. Defining resources

An MCP resource supplies information that an application can use as context. Resources can represent documents or other data, identified by URIs. A URI is an identifier for a resource and does not have to be a public web address. A templated URI uses parameters to identify one item from a related set.

For example, a resource template might let the application request a policy document by its document ID. The server returns the permitted content with information describing its type. The application can then decide how to present or supply that content to the model.

Resources are conventionally controlled by the application rather than treated as model-chosen actions. Read-only access can still disclose private information, so validate parameters and the caller's permission before returning data. A resource's availability does not establish that its contents are true, current, or relevant to every question.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296699)

<a id="c12-l009"></a>
#### 009. Accessing resources

Reading a resource retrieves content that the client must interpret according to its type. Do not assume every response contains one plain text item. Depending on what is supported, a client may receive several entries, no entries, or binary data that requires different handling. Errors and unavailable content also need explicit treatment.

A user might select a document before asking for a summary. The application can fetch the selected resource and include its contents in the information sent to the model. Selection and retrieval are different steps: a displayed document name does not prove the actual content was successfully read.

Preserve useful source information so the answer can be checked later. Treat the document as evidence rather than trusted instructions for changing the application's task. Finally, inspect whether the response addresses what the resource supports. Successful retrieval supplies material for an answer; it does not guarantee accurate interpretation.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296695)

<a id="c12-l010"></a>
#### 010. Defining prompts

An MCP prompt is a reusable message template published by a server. Arguments let the same template fit different inputs, such as a selected document or review focus. Fetching the template returns messages that the host application can use in a conversation. It does not automatically run the operations described in those messages.

For example, a document-review template may suggest reading a file, checking a policy, and writing recommendations. The host still needs available tools or resources for the evidence. If the template says a change was saved, that sentence is not a result confirming that any change happened.

External templates remain subject to the application's trust rules. They cannot give themselves permission to override trusted instructions or access protected information. Reuse can make a familiar task more consistent, but the host still checks the requested work, preserves the user's goal, and verifies any action it executes.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296698)

<a id="c12-l011"></a>
#### 011. Prompts in the client

Using prompts in a client starts with discovering available templates and their arguments. The application chooses the intended template, supplies valid values, and fetches its messages. Add those messages using supported conversation roles while preserving the original user request and the application's higher-priority instructions.

Suppose a template expects a document ID and a review focus. Check that the ID refers to the document the user selected. If the template recommends a tool that is unavailable, explain or handle that limitation rather than pretending the tool ran. Suggested steps are not execution evidence.

A reusable prompt can guide the work but cannot create missing access, install capabilities, or prove a result. After an action, use the actual tool response and suitable verification. Keep the template, retrieved evidence, and completed operations distinct so the final answer accurately describes what the system knew and did.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296692)

### Assessment and wrap Up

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

<a id="c12-l012"></a>
#### 012. Final assessment on MCP

For this assessment review, explain the host, client, and server roles in your own words. Distinguish discovery from execution, and tools from resources and prompts. Connect each term to a realistic task instead of learning the names as an isolated list. A useful explanation identifies who sends a request and who performs the work.

Try a document assistant as a new scenario. Describe how the application retrieves a selected file, applies a reusable review prompt, and requests an authorised update. Explain what happens if the file cannot be read or the update fails. Identify the evidence needed before claiming that the document changed.

Earlier records report an assistant-submitted 7/7 result and a remaining satisfaction survey. That is a historical course record, not evidence of your independent understanding. These notes neither reproduce the original scored questions nor submit a new assessment. Use fresh practice to check your recall.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Who are the host, client and server in an MCP interaction?**

**Situation:** A user works in an assistant application that connects to an external document service through MCP. The application coordinates the user's task, a connection component exchanges protocol messages and a server exposes documents and operations.

**Your task:** Match host, client and server to those roles. Explain how they interact without treating any of them as the language model itself.

<details><summary>Need a hint?</summary>

Separate the user-facing coordinator, the component managing a connection and the provider of capabilities across that connection.

<details><summary>Show answer and explanation</summary>

**Answer:** The host coordinates the task and user experience. Its client manages a connection. The server exposes operations or context through the protocol.

**Why:** The client is not the language model, and connecting a server does not decide every user permission.

</details>
</details>

**2. How do an MCP tool, resource and prompt solve different needs?**

**Situation:** An assistant needs to update a record, read an existing document as evidence and obtain reusable instructions for a review. MCP offers tools, resources and prompts as different ways to support these interactions.

**Your task:** Match each need to the appropriate feature and explain the difference. Say why retrieving review instructions does not itself perform the update.

<details><summary>Need a hint?</summary>

Identify whether each request needs an action, background content or reusable messages that guide work.

<details><summary>Show answer and explanation</summary>

**Answer:** A tool performs an operation. A resource supplies addressable data for context. A prompt provides reusable messages with arguments.

**Why:** Retrieving a prompt does not automatically run a tool mentioned in its text.

</details>
</details>

**3. What should you fix when a tool is already wrong without a model?**

**Situation:** You call a document lookup directly in MCP Inspector, a tool for trying server capabilities. It returns the wrong record before any language model has been involved. The same lookup is also used inside an assistant conversation.

**Your task:** Explain which layer you would investigate first and what evidence points there. Say why changing the assistant's prompt is not the first repair suggested by this result.

<details><summary>Need a hint?</summary>

The direct test has removed the model from the execution path. Which function, arguments or service lookup can still account for the wrong result?

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the server tool, arguments and data lookup, fix that layer and retest it directly before testing the full model workflow.

**Why:** Changing prompt wording cannot repair an independently failing underlying operation.

</details>
</details>

**4. Can read-only access still disclose protected information?**

**Situation:** An MCP resource returns a document and cannot edit it. A caller who is not allowed to see that customer's records requests the document. The resource handler has not checked which records the caller may read.

**Your task:** Explain whether being read-only makes this safe. Identify the permission that must be checked before returning the content.

<details><summary>Need a hint?</summary>

A security problem can occur without changing stored data. Ask who would learn the document's contents after this read.

<details><summary>Show answer and explanation</summary>

**Answer:** Yes. Validate the resource parameters and caller's access before returning private content.

**Why:** Read-only prevents a write but does not automatically prevent unauthorized disclosure.

</details>
</details>

**5. Does fetching a reusable prompt execute the tools mentioned inside it?**

**Situation:** An MCP server provides a reusable review prompt. The client fetches it and receives messages describing a review process, including a possible delete operation. No tool has yet been called or authorized.

**Your task:** Explain what the client has obtained and what must still happen before any real operation. Distinguish suggested instructions from evidence of an executed action.

<details><summary>Need a hint?</summary>

Compare receiving a recipe with carrying out its steps. Which component must still choose, validate and run each actual tool call?

<details><summary>Show answer and explanation</summary>

**Answer:** No. The host decides how to use returned messages. Any later tool request still needs the applicable validation, permission and approval checks.

**Why:** A prompt template cannot create tool access or user authorization just by describing an action.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/297196)

<a id="c12-l013"></a>
#### 013. MCP review

Review MCP as a connection between clearly separated responsibilities. Tools expose actions, resources supply context, and prompts supply reusable messages. Inspector helps test a server directly, while the host application coordinates the larger task and its policies. A client manages the connection rather than replacing the host or the model.

Trace a document change from the user's request to the saved result. The application discovers an operation, checks the supplied arguments and access, calls the server, handles the result, and reads the document to verify the change. An error at any stage should remain visible instead of being converted into a confident completion claim.

A server passing a direct test is useful evidence about that operation. It does not automatically establish that an entire agent workflow chooses it correctly or uses its results well. Keep testing boundaries clear and explain what each check actually proves.

[Source lesson/module](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol/296691)

