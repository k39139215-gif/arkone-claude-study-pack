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


**What should the application do when Claude requests a tool?**

**Situation:** A user asks for the status of an order. The API response arrives successfully, but instead of a final status it contains a tool-use block asking for lookup_order. A tool-use block is a structured request for an operation.

**Your task:** Describe what your application must do after receiving this response and before giving the user a final answer. Name the checks and the information that must return to Claude.

<details><summary>Need a hint?</summary>

A successful network response is not always a finished user answer. Follow the requested operation through execution and back into the conversation.

<details><summary>Show answer and explanation</summary>


No. Validate and run the authorized tool request, return its result and continue the loop.


</details>
</details>

<a id="c08-l001"></a>
#### 001. What is the Claude Platform?

The Claude Platform allows application code to send model requests and receive responses. An API is the interface through which one program requests a service from another. Your application supplies the input, selects supported model settings, and decides which capabilities are available. The platform connection is one part of an application, not the whole application.

A customer-support application, for example, must know who the customer is, retrieve the correct order, and decide which actions are allowed. The model can help interpret the question and draft an answer. Your application still controls identity, saved records, validation, errors, and what the customer sees when a request cannot be completed.

Design responsibilities explicitly. Decide which information reaches the model, how tool requests are checked, and what establishes success. A working text response does not demonstrate reliable account handling or safe changes to records. Build and test the surrounding application according to the consequences of its actions, rather than assuming model access supplies those safeguards automatically.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486250)

<a id="c08-l002"></a>
#### 002. Your first API call

An API call is a request sent by your application to a service. The first call checks the basic connection: valid credentials, a supported model, and a correctly structured request. A credential proves access to an account or service. An API key is sensitive, so keep it outside prompts, public files, and committed source code.

Start with a small task whose expected behavior is clear, such as returning a short greeting. Read the returned content and metadata, which is information about the response rather than the answer text itself. Usage indicates consumed resources. The stop reason explains why generation ended, helping distinguish normal completion from a response stopped by a limit.

A successful first call confirms only that this request worked. It does not prove that later tools, retries, invalid inputs, or live operations will behave correctly. Add checks as the application grows, and handle failures in a way the user can understand. Use current official request examples when writing code because supported fields and model identifiers can change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486251)

<a id="c08-l003"></a>
#### 003. Choosing the right model

Choosing a model is a comparison against the work your application must do. Quality means meeting the task's actual requirements. Latency means response time, and total cost includes retries and human corrections as well as the initial request. A model that seems cheaper per call may become expensive if it frequently produces unusable results.

For example, standardized label extraction and a complex document comparison place different demands on a model. Prepare realistic examples for both normal and difficult cases. Run the same cases with suitable models, then examine factual errors, missing requirements, waiting time, and resource use. A single successful demonstration does not establish reliability.

Record the chosen version and the evidence behind the decision so that later comparisons are meaningful. Recheck supported identifiers before implementation, especially when adapting saved course code. Model names and availability can change. Keep the decision process stable: choose the setup that meets the required quality at an acceptable time and cost for your particular workload.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486252)

### Teaching your Agent

![Diagram: An agent decides its next step from feedback](../assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.


**What should stop an agent from repeating the same failed action forever?**

**Situation:** An agent is trying to look up an order. The tool keeps returning the same error, but the agent repeatedly sends the same request and spends more time and money without obtaining new information.

**Your task:** Identify the missing control. Explain what the application should detect and what choices it should make when repeated attempts are no longer producing progress.

<details><summary>Need a hint?</summary>

Think about a maximum number of attempts, a way to recognize repeated failure and what the user should hear when the task cannot proceed.

<details><summary>Show answer and explanation</summary>


A bounded stopping/recovery policy and a way to recognize repeated failure.


</details>
</details>

<a id="c08-l004"></a>
#### 004. The agent loop explained

An agent loop connects model decisions to actions in an environment. The model requests a step, the runtime executes it, and the result becomes information for the next decision. Runtime means the code and environment responsible for carrying out those steps. The process repeats until the goal is met or a stopping condition is reached.

Imagine an assistant checking a delayed order. It first requests the order record, observes the delivery status, and then decides whether another lookup is needed. The application performs the lookup and returns the result. A tool error is also an observation: the next step may be to retry appropriately, ask for missing information, or report that the task cannot be completed.

Set limits on steps, time, and spending so a mistaken strategy cannot continue indefinitely. Define success using the actual outcome, such as the correct record being retrieved or the intended change being saved. The model saying “done” is a useful message to inspect, but it is not independent evidence that the outside world now matches the request.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486254)

<a id="c08-l005"></a>
#### 005. What is tool use?

Tool use lets a model request an operation beyond writing an answer. A tool definition describes what the operation does and which inputs it accepts. For a client tool, your application receives the request, checks it, executes the operation, and returns the result. The definition alone does not create the code that performs the action.

Suppose a tool can look up an order using an order number. The model supplies arguments, meaning the requested input values. Your application must check their structure and confirm that the current user may read that order. It then returns the result with the matching identifier so the conversation connects the observation to the correct request.

Treat model-generated arguments as untrusted input, just like values submitted through a form. Valid formatting does not establish permission or correctness. Reading a record, updating it, and sending it to another service require separate decisions. Design useful error results so the assistant can explain a failure without inventing information or claiming that an operation succeeded.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486255)

<a id="c08-l006"></a>
#### 006. What is thinking?

Extra reasoning gives a supported model additional opportunity to work through a difficult task before producing its final answer. It can help when the problem requires several connected decisions. It also uses time and resources. A longer response or a more confident explanation does not, by itself, show that the answer became more accurate.

For example, comparing several policy conditions may benefit from additional reasoning, while changing the capitalization of a short list may not. Evaluate both using representative cases. Keep the model, input, and scoring criteria clear so you can tell whether a change in reasoning settings actually helped rather than merely making the output more elaborate.

Use only settings supported by the chosen model and current API. When continuing a conversation, preserve any response blocks required by that interface rather than rebuilding the exchange from an incomplete text excerpt. Judge the final answer using evidence and the task requirements. You do not need access to private internal reasoning to check whether an external claim is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486256)

### Extending your Agent

![Diagram: Tools, resources and prompts have different jobs](../assets/illustrations/mcp-primitives.svg)

**Remember:** A returned prompt supplies messages; it does not automatically execute or authorize actions.

**Example:** Conventional control patterns: model-selected tools, application-managed resources, user-selected prompts.


**Which MCP feature supplies a selected document as context?**

**Situation:** A user chooses an existing document from an autocomplete menu so the assistant can use it as background. The application needs to fetch the document's content. It is not being asked to edit the document or fetch a reusable message template.

**Your task:** Choose the MCP primitive that best fits this interaction and explain why. Primitive means one of the protocol's basic building blocks.

<details><summary>Need a hint?</summary>

Compare the jobs of an action, a piece of context and a reusable set of messages. Which one describes this document selection?

<details><summary>Show answer and explanation</summary>


A resource is a natural fit. A tool can also read data, but choose by the interaction pattern.


</details>
</details>

<a id="c08-l007"></a>
#### 007. Built-in tools

Built-in tools are capabilities supplied as part of a supported service or product. Some run on the provider's side, while custom client tools run in your application's environment. The distinction determines who executes the operation, what configuration is needed, and which failures your code must handle. A tool name alone does not answer those questions.

Compare a supported provider-run operation with a custom tool that reads your company's order database. For the custom tool, your application must implement access checks, the database request, and the returned result. For either type, establish what information is sent, where it is processed, what permissions apply, and how the assistant receives an error.

Check current documentation for the exact tool and deployment you intend to use. Availability and supported parameters can differ. Test an actual operation, including a failure case, before relying on it. The important design habit is to assign execution, data handling, and verification responsibilities explicitly instead of assuming every tool follows the same pattern.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486258)

<a id="c08-l008"></a>
#### 008. Skills

A Skill provides a reusable procedure and supporting files within a compatible execution environment. It may describe a report format or include code for processing a document. The procedure needs to be available where the task runs. A folder on your laptop does not automatically become accessible to a remote API request.

Suppose a Skill produces a report from a spreadsheet. The runtime needs the Skill's instructions, the spreadsheet, the required packages, and any tools used to inspect or create files. Attaching one file does not necessarily supply the rest. A missing dependency can prevent the procedure from running even when its instructions are well written.

Check current API and runtime support, then verify the complete setup with a representative task. Inspect the saved output rather than relying only on a completion message. Keep reusable guidance separate from credentials and private source data. The Skill teaches a method, while the environment supplies the resources and permissions needed to carry out that method.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486259)

<a id="c08-l009"></a>
#### 009. MCP

MCP, the Model Context Protocol, is a shared way for compatible applications to communicate with servers offering capabilities and information. A tool performs an operation. A resource supplies information, while a prompt can provide a reusable interaction pattern. A common protocol can reduce the amount of custom connection code needed for each service.

For example, a server might expose a document search tool that several compatible clients can call. The transport carries the messages between client and server. It is different from the tool's purpose and from a Skill that explains how to use search within a larger procedure. Keeping those roles separate makes configuration problems easier to diagnose.

A common connection standard does not remove authorization, validation, or privacy responsibilities. Check the account, allowed operations, input values, and returned evidence. Confirm current compatibility before building an integration. A connected server is useful only when the intended operation works and its results can be used safely and accurately for the user's task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486260)

<a id="c08-l010"></a>
#### 010. Context management

Context management means choosing which working information the next model decision needs. Instructions, conversation history, tool definitions, tool results, and supplied evidence all compete for limited space. Sending more text does not always provide more useful information. Irrelevant or conflicting material can make an important fact harder to identify.

Consider an assistant processing a support case over several steps. It needs the customer's current question, the relevant order details, and important decisions already made. It probably does not need every earlier search result in full. Retrieve relevant passages, remove repeated output where appropriate, and summarize cautiously while preserving details that affect the answer.

Watch context growth as the conversation continues and make deliberate decisions about what remains. A summary can save space, but it can also lose a qualification or mistake an assumption for a fact. Retain source references for important claims and fetch the original information when needed. A long context window is a capacity, not an instruction to keep everything forever.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486261)

### Managed Agents

![Diagram: Know who owns the loop and environment](../assets/illustrations/managed-runtime.svg)

**Remember:** Delegating runtime mechanics does not delegate your product requirements or access policy.

**Example:** Check the actual service contract instead of assuming local-machine capabilities exist remotely.


**Who defines allowed data access when a provider operates the agent runtime?**

**Situation:** A managed-agent service runs the execution environment and session loop for your application. Your business decides which users may access which customer records. The provider running the software does not automatically know every business permission.

**Your task:** Explain which access-policy responsibilities remain with the application owner. Distinguish operating infrastructure from authorizing a particular customer-data action.

<details><summary>Need a hint?</summary>

Ask who knows the customer's role and the purpose of the request. Hosting the loop and deciding what it may do are different responsibilities.

<details><summary>Show answer and explanation</summary>


The application owner still defines and enforces appropriate access, configuration and verification.


</details>
</details>

<a id="c08-l011"></a>
#### 011. What are managed agents?

A managed agent uses execution or session infrastructure operated by a provider. Managed means that some operational work is handled for you rather than built entirely into your own application. The exact boundary depends on the service. It may affect how runs are started, how events are observed, and how a session continues.

Compare this with writing an agent loop yourself. In a custom loop, your code coordinates model requests, tool execution, and state. A managed runtime can take over some of that coordination. You still need to define the goal, permitted capabilities, user access, and the evidence that determines whether the work succeeded.

Do not assume the word managed transfers responsibility for sensitive actions or output quality to the provider. Identify which duties remain in your application and test the actual behavior. Features and API details can change, so consult current official documentation before choosing a deployment design. These notes explain the concept rather than promising a particular feature is available in every environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486263)

<a id="c08-l012"></a>
#### 012. Building your first managed agent

Building a managed agent begins with a defined task and an environment suited to that task. Decide what the agent may read, what actions it may request, and where it should place results. Set limits before execution. Managed infrastructure can coordinate a run, but it cannot infer every boundary or success criterion from a vague goal.

For a document-summary agent, provide the intended files and require evidence references in the output. Observe the run's events, meaning recorded updates about its progress or actions. Inspect whether it read the correct inputs and produced a saved result. Try a missing-file case as well, so you know how the application reports an incomplete task.

Compare the responsibilities with a loop you operate yourself: which state, execution, and recovery work does the provider handle, and which work remains yours? Check current setup instructions for exact API details. Review important results and sensitive actions according to their consequences. A completed run is evidence of execution, while a verified output establishes whether the user's goal was met.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486264)

### Building with Claude Code

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.


**Why review the actual changes after the assistant says tests passed?**

**Situation:** A coding assistant completes a requested fix and reports that all tests passed. You have not inspected its diff, meaning the lines added, removed or changed. The report may not mention unrelated edits or changes to the tests themselves.

**Your task:** Explain what you would review before accepting the work. Distinguish evidence that tests ran from evidence that the whole change stays within the request.

<details><summary>Need a hint?</summary>

Look at the actual files and the relevant test results. Could a test pass after its important assertion was weakened?

<details><summary>Show answer and explanation</summary>


The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.


</details>
</details>

<a id="c08-l013"></a>
#### 013. Building with Claude Code

Claude Code can help implement an application that uses the Platform by inspecting the project, writing integration code, and running available checks. Supply the actual API contract, meaning the current rules for requests and responses. Protect credentials and state the intended behavior. An assistant cannot reliably implement requirements that exist only as unstated assumptions.

For example, ask it to connect a small support form to a model request while keeping API keys on the appropriate protected side. Review how the code handles invalid input, service errors, and unfinished responses. The application needs a useful message when a request fails, rather than a blank screen or a false claim of success.

Inspect the diff and test outcomes that matter to the user. Compilation checks whether code meets certain language and build requirements; it does not prove correct account access, sound data handling, or useful error behavior. Use evidence from representative operations and failure cases before describing the integration as ready for real users.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486266)

### Quiz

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

<a id="c08-l014"></a>
#### 014. Claude Platform 101 Quiz

This checkpoint connects the Platform concepts into one application. Explain how a request reaches a model, how a response returns, and where your application remains responsible. Distinguish model selection, extra reasoning, context management, and tool execution. These choices affect different parts of the system, even when they all influence the final user experience.

Use an order-support example. Describe the credential needed by the application, the user's identity check, the tool that retrieves the order, and the observation returned to the model. Explain where an agent loop repeats and what limit would stop it. Then compare a custom tool, a built-in tool, a Skill, an MCP connection, and managed execution.

Earlier saved records contain course completion evidence, but they do not establish independent understanding now. These summaries do not reproduce the provider's official question bank. Make your own explanation first, check it against the notes, and revisit the exact distinction you missed. Understanding should transfer to a different application, not depend on remembering one familiar example.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What remains your application's job after it calls the Claude API?**

**Situation:** You add a Claude API call to a support application. The API accepts model requests and returns responses, but customers still need a complete service that handles identity, conversation state, records and failures.

**Your task:** Name the main responsibilities your application must still handle. Explain why receiving a model response is only one stage of the user's task.

<details><summary>Need a hint?</summary>

Follow the user journey before and after the model call. Who checks access, runs the application's tools, saves state and decides how errors appear to the user?

<details><summary>Show answer and explanation</summary>

**Answer:** The application chooses input, configuration and capabilities and remains responsible for identity, state, validation, failures and the user experience.

**Why:** A successful model call does not automatically create a reliable end-to-end application.

</details>
</details>

**2. Who runs a client tool compared with a provider-run tool?**

**Situation:** Your application defines a custom order lookup. A separate supported tool is operated by the model provider. Both can be described in a request, but their execution happens in different places.

**Your task:** Explain the difference in execution ownership. State what you should verify about inputs, results, errors and data destinations for each kind.

<details><summary>Need a hint?</summary>

Describing a tool is not the same as running its implementation. Locate the code or service responsible for actually performing each operation.

<details><summary>Show answer and explanation</summary>

**Answer:** Your application runs client tools after its checks. Some supported built-in tools execute on the provider's side. Confirm the execution owner and data destination for the tool you use.

**Why:** Describing a custom tool does not implement its runner or grant permission to perform an action.

</details>
</details>

**3. Does a correctly formatted tool request have permission to change a record?**

**Situation:** Claude requests an address update using a valid customer ID and a text value of the expected type. The schema, meaning rules for the input fields and types, accepts it. You have not checked whether this caller may edit that customer.

**Your task:** Explain whether execution can proceed and what additional decision is required. Separate checking data shape from checking access to this specific action.

<details><summary>Need a hint?</summary>

A request can be structurally valid while belonging to the wrong user or target. Which check answers that second question?

<details><summary>Show answer and explanation</summary>

**Answer:** Only after checking the caller's permission, target and proposed change, including any required prior approval. Correctly typed arguments alone are insufficient.

**Why:** The model's request is untrusted input, not proof of authority.

</details>
</details>

**4. Who defines allowed data access when a provider operates the agent runtime?**

**Situation:** A managed-agent service runs the execution environment and session loop for your application. Your business decides which users may access which customer records. The provider running the software does not automatically know every business permission.

**Your task:** Explain which access-policy responsibilities remain with the application owner. Distinguish operating infrastructure from authorizing a particular customer-data action.

<details><summary>Need a hint?</summary>

Ask who knows the customer's role and the purpose of the request. Hosting the loop and deciding what it may do are different responsibilities.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Determine which infrastructure the provider runs, while still defining the goals, tools, access rules and checks required for the actual task.

**Why:** Managed execution can reduce operating work without deciding your business permissions or proving results correct.

</details>
</details>

**5. Does compiling generated integration code prove it is ready for real users?**

**Situation:** A coding assistant produces an API integration and the code compiles, meaning it passes the language's required translation or checking stage. You have not tested missing credentials, tool failures or actual user behavior.

**Your task:** Explain what compilation establishes and what remains unproven. Describe the kinds of review and runtime checks needed before live use.

<details><summary>Need a hint?</summary>

Code can be syntactically acceptable but still do the wrong job, mishandle access or fail when a service returns an error.

<details><summary>Show answer and explanation</summary>

**Answer:** Review the changes, protect credentials and test actual requests, failures, access restrictions and the requested behavior.

**Why:** Compilation does not prove that the integration handles real inputs or respects the intended data boundaries.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-platform-101/486268)

