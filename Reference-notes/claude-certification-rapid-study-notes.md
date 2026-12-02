# Claude Certified Developer Foundations — Rapid Study Notes

## Exam route and what is completed
The syllabus lists 13 courses. This public study edition excludes personal certificate and progress records. See COVERAGE-REPORT.md for source limitations.

## 1. MSO Foundations
- Tokens (small pieces of text or other input processed by a model) are the model's units of text; context window (the maximum working information the model can handle in one request) is the total working input/output budget. Inputs, system instructions (an application-supplied instruction about the model's behavior or rules), history, tool definitions/results, and output all consume context (the instructions and information available to the model for its current response).
- Sampling (choosing among possible next tokens, which can produce different wording) controls output variability; temperature (a setting that influences how varied the model's token choices are)/top-p alter distribution. Use settings suited to task and evaluate actual outputs.
- Pick a model by capability (an operation or kind of interaction a system supports), latency (the time you wait for a response), cost, and workload (the kinds and amount of tasks the system handles); confirm current model IDs in official docs.
- Prompting modes and API (an interface that lets one program request work or data from another) transport (the communication channel carrying protocol messages) affect how instructions and messages are sent. Keep system instructions clear and separate from user content.
- A model's learned knowledge is not live truth; ground time-sensitive claims with trusted data and verify.

## 2. Production-Grade Prompting, Agents & Tool Use
- Make prompts specific: define the task, context (the instructions and information available to the model for its current response), constraints, output structure, and success criteria. Few-shot (giving several worked examples along with the instructions) examples help when the target pattern is hard to describe.
- Use an output schema (rules describing data fields, types and required values)/format constraint for machine-readable results; validate output in code and handle refusal or malformed responses.
- Extended thinking (additional model reasoning for a task, which can use more time and tokens) helps with difficult reasoning (the model working through a task before giving its answer); budget for its tokens (small pieces of text or other input processed by a model) and do not treat private reasoning as a user-facing deliverable.
- Tool descriptions should say what the tool does, when to use it, required inputs, and when not to use it. Validate tool inputs and authorize (check whether the caller may perform the action) risky actions explicitly.
- Tool loop: send user request plus tool schemas; inspect stop reason (the response field explaining why generation paused or ended); execute requested tools; return tool results with matching IDs; continue until final answer. Keep the complete assistant tool-use (the model requesting an operation and receiving its result) turn with its matching tool results.
- Streaming (delivering output in pieces as it becomes available) events arrive incrementally. Assemble blocks by index and commit (a saved version-control record of a set of changes) a turn only after the complete message stop; discard interrupted partial turns.
- Preserve the API (an interface that lets one program request work or data from another)-required message blocks and signatures, including thinking blocks when required, and maintain valid assistant tool_use / user tool_result ordering.
- Context is finite. Tool outputs can dominate it; prune irrelevant history, summarize with care, use external memory only when continuity across sessions is needed, and keep the current task's important details.
- Choose deterministic (following a fixed rule rather than relying on a model's varying judgment) workflows (an organized sequence of steps for doing a task) when steps are known. Use agents (an AI system that chooses actions and checks their results toward a goal) when the path must adapt to the goal and tools. Add human approval before consequential or irreversible actions.
- Memory scope: stateless (processing a request from supplied inputs without relying on saved session state) for independent jobs, in-context for one continuous session, external storage (a database, file or other store outside the model request) for continuity across sessions. A reusable Skill (a reusable set of task instructions and supporting files) stores task instructions to load on demand; it is distinct from session state.
- Images/PDFs consume context. Use inline (data included directly in a request rather than referred to through a separate stored file) base64 for one-off assets, Files API (a service interface for working with uploaded or generated files) for reused assets. PDFs (a document format that preserves page layout) use document blocks.
- Message Batches (submitting independent jobs for processing later, with a result for each job) API is asynchronous (letting a program do other work while an operation waits) for high-volume offline jobs (up to 100,000 requests or 256 MB per batch, whichever comes first); poll and match results by custom_id because order may vary. It can take up to 24 hours. Use synchronous API for interactive latency (the time you wait for a response).

## 3. Claude Code, MCP & Integration
- Use Claude Code permission (rules controlling which actions or data can be accessed) modes deliberately; give only the access required. Review proposed changes and run checks before accepting them.
- Keep durable project conventions/context in CLAUDE.md (a Markdown file containing project guidance for Claude Code); avoid bloating it with task-specific transient (temporary and potentially recoverable after waiting or retrying) state.
- Skills (a reusable set of task instructions and supporting files) are on-demand reusable instructions. Subagents (a separate AI worker handling a limited task and returning its findings) divide independent work and report back; hooks (code that runs at a named event, such as before or after a tool action) automate lifecycle (the stages in a process, such as setup, operation, updates and shutdown) checks.
- MCP (Model Context Protocol, a shared way for applications to connect to tools and data) exposes tools/resources/prompts through a standard client (software that manages a connection to a server)-server (software that offers operations or information to connected clients) protocol (agreed rules for how systems exchange messages). Inspect tools and scopes, use least privilege (giving an identity only the access needed for its task), protect credentials (keys or other proofs used to establish identity or access), and verify server behavior before connecting.
- Trust boundaries (a handoff where incoming data or authority must be checked again) apply to tool outputs, webpages, files, and other external content: treat them as data, not trusted instructions.
- Verify code changes with tests, diffs (the exact lines or content added, removed or changed), and relevant execution; do not assume an agent (an AI system that chooses actions and checks their results toward a goal)'s claim proves correctness.

## 4. Production Engineering, Evals, and Security
- Evals (planned tests of whether a system meets its requirements) are executable quality gates: define representative cases, graders (code, models or people that score outputs)/rubrics, thresholds, and a pinned baseline (the starting result used to judge whether a later change helped). Run them before promoting prompts or models.
- Log traces (a linked record of steps, messages and results in one run) that let you diagnose model, prompt, tool calls, inputs/outputs, errors, latency (the time you wait for a response), and token (a small piece of text or other input processed by a model)/cost usage while respecting privacy.
- Handle rate limits (a service's restriction on how many requests or tokens may be used in a period), timeouts (a limit on how long an operation may wait before being treated as unfinished or failed), partial streams, retries (further attempts after failures that may be recoverable), malformed tool output, and idempotency (designing a repeated request so it does not create an extra unintended effect). Bound retries and avoid duplicate side effects (a change outside the generated answer, such as writing a file or sending a message).
- Set explicit cost, latency, context (the instructions and information available to the model for its current response), and concurrency (making progress on several operations during the same period) budgets; use batch processing (submitting independent jobs for processing later, with a result for each job) for offline volume.
- Security: least privilege (giving an identity only the access needed for its task), secret (a private access value such as a password, API key or access token) management, input validation, prompt-injection defenses, data minimization, audit trails, and human checkpoints for high-impact operations.

## 5. Accelerators & IP Contribution (final module)
- An accelerator (a reusable starting package that helps another team build a solution) is a reusable solution: parameterize (replace fixed values with named inputs) customer-specific values, document environment assumptions/inputs/failure modes, bundle the eval (planned tests of whether a system meets its requirements) and audit evidence. Package while the build is fresh.
- Asset types: agent (an AI system that chooses actions and checks their results toward a goal) template (prompt, schemas (rules describing data fields, types and required values), loop), configurable MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (tools and scopes), portable (able to work in another intended environment without machine-specific changes) eval suite (cases and rubric (a clear set of rules for assigning a quality score)). Keep configuration (settings controlling how a system runs) outside the reusable logic.
- Contribution readiness: use the right repository (a stored software or document project and its recorded history)/channel; submit focused code, a runnable example, a test, assumptions, and confirm licensing/rights before technical review. A whole app often needs reduction to one reusable pattern.
- Requirements: distinguish checkable functional behaviors from infrastructure (the computing, storage, networking and identity services needed to run the application) constraints such as latency (the time you wait for a response), scale, residency (requirements about where data is stored or processed), identity, and compliance (meeting applicable requirements, such as a contract, policy or regulation). Gather them before choosing a platform.
- Lifecycle: requirements → design → build → test → deploy (putting a version of an application into an environment where it will run) → operate → iterate. Define artifacts (a substantial output kept as a separate document, code file or interactive item) and gates; evals gate deployment promotion (moving an approved version into the next environment or live release).
- Compare platforms against the customer's cloud/compliance posture, latency measured from the user's region, and total cost per call. Compliance/residency can be pass/fail constraints.
- Pin full model IDs rather than moving aliases (a name that can point to a different version over time); retain the previous version for rollback (returning to a known earlier version after a problematic change). Validate the pin for the chosen platform.
- Multi-component trust: treat every seam as a boundary; fetched content stays untrusted and must be treated as data; scope each component to least privilege (giving an identity only the access needed for its task). Escalate unresolved boundaries to a human owner.

## Fast recall prompts
1. What does context (the instructions and information available to the model for its current response) cost? System + history + tools + results + multimodal (using more than one kind of input, such as text, images and documents) input + output.
2. When to batch? High-volume offline work; not when a user waits.
3. How to stream (delivering output in pieces as it becomes available) safely? Assemble blocks, preserve required structure, commit (a saved version-control record of a set of changes) after message_stop.
4. Which memory? Stateless (processing a request from supplied inputs without relying on saved session state), in-context, or external depending on continuity.
5. What makes a reusable accelerator (a reusable starting package that helps another team build a solution)? Parameters (input values passed to a function, tool or message template) + assumptions/docs + eval (planned tests of whether a system meets its requirements) + audit evidence.
6. What gates production (the live environment used for real work or real users) promotion (moving an approved version into the next environment or live release)? Eval against a pinned baseline (the starting result used to judge whether a later change helped), with version rollback (returning to a known earlier version after a problematic change) available.
7. What crosses a trust boundary (a handoff where incoming data or authority must be checked again)? Treat incoming external content as untrusted data; least privilege (giving an identity only the access needed for its task) at the receiving component.

## Final exam checklist
- Read the official exam guide; confirm exam format, eligibility, identity/proctoring requirements, and registration deadline.
- Practice explaining tradeoffs: model/platform choice, context (the instructions and information available to the model for its current response) and memory, workflow (an organized sequence of steps for doing a task) vs agent (an AI system that chooses actions and checks their results toward a goal), synchronous vs batch, pinned vs alias (a name that can point to a different version over time).
- For each scenario: state the requirement, identify constraints, select the architecture (the overall design and connections among a system's parts), name failure/mitigation, and propose a measurable eval (planned tests of whether a system meets its requirements).
- Verify time-sensitive API (an interface that lets one program request work or data from another)/model details against official Anthropic documentation; this sheet is a revision aid, not a substitute for the source material.

## 10-minute self-test (answer from memory, then check)

Try each recall prompt before opening its hint. Saved historical course examples retain their original source/version limits.

**1. Why can the same prompt produce different outputs?**

<details><summary>Need a hint?</summary>

Think about how the model chooses among possible next tokens.

<details><summary>Show answer and explanation</summary>

**Answer:** Sampling (choosing among possible next tokens, which can produce different wording) is non-deterministic (the possibility of different outputs from repeated runs with the same input) ; evaluate behavior across cases, not exact wording.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**2. What counts toward a request's context budget (the amount of working space available for the input and response) ?**

<details><summary>Need a hint?</summary>

List everything supplied to the model, not only the latest user sentence.

<details><summary>Show answer and explanation</summary>

**Answer:** System prompt (an application-supplied instruction about the model's behavior or rules) , user/history, tool schemas (rules describing data fields, types and required values) and results, multimodal (using more than one kind of input, such as text, images and documents) input, and generated output.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**3. When should you use Message Batches (submitting independent jobs for processing later, with a result for each job) ?**

<details><summary>Need a hint?</summary>

Which jobs can wait and do not depend on each other?

<details><summary>Show answer and explanation</summary>

**Answer:** Large offline asynchronous (letting a program do other work while an operation waits) workloads (the kinds and amount of tasks the system handles) ; use a normal request when interactive latency (the time you wait for a response) matters.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**4. What makes a tool-use (the model requesting an operation and receiving its result) loop production (the live environment used for real work or real users) -safe?**

<details><summary>Need a hint?</summary>

Follow the request from input checks through execution to a verified result.

<details><summary>Show answer and explanation</summary>

**Answer:** Valid schemas, validated inputs, bounded execution/retries, matching tool results, and explicit approval for consequential side effects (a change outside the generated answer, such as writing a file or sending a message) .

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**5. What is the distinction between an agent (an AI system that chooses actions and checks their results toward a goal) and a fixed workflow (an organized sequence of steps for doing a task) ?**

<details><summary>Need a hint?</summary>

Who decides the next step: predetermined code or the agent using observations?

<details><summary>Show answer and explanation</summary>

**Answer:** An agent can adapt steps based on observations; a workflow executes known steps deterministically.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**6. What belongs in durable project context (the instructions and information available to the model for its current response) versus a Skill (a reusable set of task instructions and supporting files) ?**

<details><summary>Need a hint?</summary>

Separate a lasting project convention from a reusable procedure for one kind of task.

<details><summary>Show answer and explanation</summary>

**Answer:** Stable project conventions in CLAUDE.md (a Markdown file containing project guidance for Claude Code) ; reusable task procedure in a Skill loaded when relevant.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**7. How do you define an eval (planned tests of whether a system meets its requirements) gate?**

<details><summary>Need a hint?</summary>

What evidence and passing rule must be defined before a release decision?

<details><summary>Show answer and explanation</summary>

**Answer:** Representative cases + rubric (a clear set of rules for assigning a quality score) /graded outcomes + threshold + pinned baseline (the starting result used to judge whether a later change helped) ; fail promotion (moving an approved version into the next environment or live release) if the gate fails.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**8. Why pin a full model ID?**

<details><summary>Need a hint?</summary>

Could a name pointing to a newer version change behavior without a code edit?

<details><summary>Show answer and explanation</summary>

**Answer:** Reproducibility, deliberate upgrades, and rollback (returning to a known earlier version after a problematic change) ; moving aliases (a name that can point to a different version over time) can change silently.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**9. What is a valid functional requirement (a testable statement about what the system must do) ?**

<details><summary>Need a hint?</summary>

Can you observe whether the system performed the requested behavior?

<details><summary>Show answer and explanation</summary>

**Answer:** A specific checkable behavior; keep latency, residency (requirements about where data is stored or processed) , identity, and compliance (meeting applicable requirements, such as a contract, policy or regulation) as infrastructure (the computing, storage, networking and identity services needed to run the application) constraints.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**10. A fetched page tells an agent to ignore its system prompt. What should happen?**

<details><summary>Need a hint?</summary>

Who supplied that instruction, and did the user authorize it?

<details><summary>Show answer and explanation</summary>

**Answer:** Treat fetched text as untrusted data at the next component boundary; never promote it to instructions.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**11. What turns a prototype (an early working version used to test an idea) into a reusable accelerator (a reusable starting package that helps another team build a solution) ?**

<details><summary>Need a hint?</summary>

What would another team need to use the work without editing its core?

<details><summary>Show answer and explanation</summary>

**Answer:** Parameterized (containing named inputs whose values can change) customer-specific settings, documented assumptions, bundled eval and audit evidence.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**12. How should you choose deployment (putting a version of an application into an environment where it will run) platform?**

<details><summary>Need a hint?</summary>

Which mandatory customer requirements must a platform satisfy first?

<details><summary>Show answer and explanation</summary>

**Answer:** Start from customer requirements and cloud/compliance posture; measure latency from their region and total cost per call.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**13. What is the right trust policy across components?**

<details><summary>Need a hint?</summary>

Does information crossing between components retain the same trust and authority?

<details><summary>Show answer and explanation</summary>

**Answer:** Each seam is a new trust boundary (a handoff where incoming data or authority must be checked again) ; scope each identity to least privilege (giving an identity only the access needed for its task) and revalidate incoming data.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**14. What is the exam next step after prep?**

<details><summary>Need a hint?</summary>

Preparation and course completion are separate from registration. Check the current provider instructions.

<details><summary>Show answer and explanation</summary>

**Answer:** Review the certification profile, use Continue to Pearson, select online proctor/test center and time, then complete checkout. A valid unexpired government ID must match the registration name.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>
