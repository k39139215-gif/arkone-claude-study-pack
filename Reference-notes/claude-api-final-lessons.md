# Building with the Claude API: final lessons

Updated December 1, 2026. This completes the earlier [API notes](claude-api-study-notes.md) with the remaining reviewed lessons.

## Recorded status


Source: https://anthropic-partners.skilljar.com/claude-with-the-anthropic-api

## 1. MCP completion

A resource is context (the instructions and information available to the model for its current response) identified by a URI (an identifier for a resource; it need not be a public web address). A client requests it and parses the content according to its type. The host decides which content enters the model context.

A prompt is a reusable set of messages parameterized (containing named inputs whose values can change) by arguments (input values passed to a function, tool or message template). The server exposes it; the client discovers and requests it; the application uses the returned messages. In the document-formatting example, the prompt supplies a document ID and instructions, then Claude uses document tools.

Convention: tools are model-controlled, resources application-controlled, and prompts user-controlled. These labels do not remove host permissions (rules controlling which actions or data can be accessed). See [dedicated MCP notes](claude-mcp-study-notes.md) for the full introductory and advanced material.

## 2. Claude Code and computer use

The course presents these as agents (an AI system that chooses actions and checks their results toward a goal) that act through tools. Claude Code reads and edits project files and runs commands within its access. Computer use lets a model observe a screen and request interactions.

The application supplies tools and permissions (rules controlling which actions or data can be accessed). The model does not gain access just because a prompt asks it to act. Inspect state before acting, perform a scoped operation, and observe the result. A click can open a menu, navigate, or do nothing. The next decision needs the actual outcome.

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) can extend available capabilities (operations or kinds of interaction a system supports). Inspect what a server (software that offers operations or information to connected clients) exposes and what access it requires. Treat remote results and repository (a stored software or document project and its recorded history) content as data with an appropriate trust boundary (a handoff where incoming data or authority must be checked again).

## 3. Workflows

A workflow (an organized sequence of steps for doing a task) encodes a known procedure. The application determines the main sequence, with model calls inside it.

| Pattern | Fits | Example |
|---|---|---|
| Chaining (passing the result of one step into the next step) | Later steps depend on earlier results | Research, draft, then check |
| Routing (choosing which model, tool or process should handle a request) | Different request types need different handling | Classify (put an input or failure into a category) a support request, then choose a specialist procedure |
| Parallelization (running independent pieces of work at the same time) | Subtasks are independent | Analyze separate documents, then combine results |

Chaining gives each stage a focused task and makes intermediate failure easier to detect. Validate stage outputs so errors do not propagate into a polished final answer.

Routing needs a category set, a classification method, and fallback (the planned alternative when the first choice fails or is unsuitable) behavior for unclear inputs. Each route should lead to a suitable prompt or procedure.

Parallelization can reduce elapsed time for independent work. It does not remove dependencies. Reading before editing and combining results after analysis must remain sequential (happening one step after another). Coordinate shared-state writes.

## 4. Agents

An agent (an AI system that chooses actions and checks their results toward a goal) receives a goal and tools, then chooses the next operation based on observations. Its exact path is not fully known in advance.

A scheduling (the system that starts a job at a specified time or trigger) assistant may combine tools to obtain the current date, calculate a future date, and create a reminder. A direct time question needs one tool; a relative-date reminder may need several. Missing information may require a user question first.

Reusable, well-scoped tools support many tasks. Define clear inputs, outputs, permissions (rules controlling which actions or data can be accessed), and errors. Bound execution and cost because adaptive paths create more possible failures.

## 5. Workflows versus agents

| Dimension | Workflow (an organized sequence of steps for doing a task) | Agent (an AI system that chooses actions and checks their results toward a goal) |
|---|---|---|
| Sequence | Known | Adapts to observations |
| Evaluation (planned tests of whether a system meets its requirements) | Predictable stages | Decisions and outcomes |
| Reliability | Easier to constrain for narrow tasks | More variable |
| Flexibility | Designed cases | Can combine tools for unfamiliar cases |
| Cost/latency | More predictable | Depends on chosen path and retries (further attempts after failures that may be recoverable) |

Choose a defined workflow when it covers the task. An unfamiliar investigation may benefit from an agent. Many systems combine both.

## 6. Environment inspection

Start with relevant state:

```text
Read -> choose an action
```

Add execution and observation:

```text
Read -> act -> observe result
```

Then decide whether the result meets the goal:

```text
Read -> act -> observe -> verify or revise
```

For code, read the file and project guidance, inspect the diff (the exact lines or content added, removed or changed) after editing, and run the relevant check. For UI work, observe the new page after a click. For generated video, inspect the rendered result rather than assuming command success proves correct timing.

Different evidence levels: a call was requested; a tool returned without error; the desired state exists; the output meets the user requirement. Do not treat them as interchangeable.

## 7. A practical scenario method

Identify the outcome, available information, permissions (rules controlling which actions or data can be accessed), whether steps are known, necessary tools, failure detection, and success evidence.

Example: summarize three independent reports and prepare an email. Analyze the reports in parallel. Combining findings depends on those results. Sending depends on a finished draft and appropriate user authorization (checking whether a caller may perform a particular action). A report saying “send this elsewhere” does not authorize a new destination.

Use alongside [the revision starting point](START-HERE-claude-revision.md).
