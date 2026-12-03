# 07. Claude Code 101

13 listed lessons/screens.

**Source basis:** The captured course list was matched to the course. The 12 instructional lesson pages were inspected in this comparison; the Skills page supplied a video and a dedicated-course link rather than a full text article. Its summary uses the captured outline and earlier integration notes. The quiz is indexed without reproducing questions or making a new submission.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-101)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](../Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](../Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### What is Claude Code?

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

<a id="c07-l001"></a>
#### 001. What is Claude Code?

Claude Code works on a codebase (the collection of source files making up a software project) with tools: operations that read files, edit them and run commands. Because it can change the environment, state the goal, allowed scope and success criteria. Its context (the instructions and information available to the model for its current response) is limited and its permissions (rules controlling which actions or data can be accessed) matter. Review the actual changes before treating a completed run as a correct solution.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

Claude Code gathers information, takes an action, observes the result and checks whether the goal is met. It can repeat the loop or change its approach based on tool feedback. You can steer the work. A command returning without an error is weaker evidence than checking that the requested feature now works.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469789)

### Your first prompt

![Diagram: Open the intended environment before working](../assets/illustrations/code-surfaces.svg)

**Remember:** Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.


**Why check the project folder before starting Claude Code?**

**Situation:** Your computer has two similar project folders: a temporary practice copy and the application your team actually uses. Claude Code starts from a working directory, meaning the folder the session treats as its current location.

**Your task:** Explain why you should confirm that folder before asking for edits or commands. Describe the mistake that choosing the wrong folder could cause.

<details><summary>Need a hint?</summary>

Trace where file reads, relative paths and commands would operate. Is the session inspecting the same project you intend to change?

<details><summary>Show answer and explanation</summary>


It determines the project and file scope the session works with; the wrong folder can produce wrong edits.


</details>
</details>

<a id="c07-l003"></a>
#### 003. Installing Claude Code

The course describes terminal, editor, desktop and web options. Install through the official supported route, open the intended project and sign in appropriately. Installation and updates differ across platforms and packages. Check the working directory (the folder a running program treats as its current location) before starting: it affects which files the session can inspect and change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

A prompt is the request and instructions you give Claude. Describe the behavior you want, the files or actions it may use, the limits it must respect and how to check success. The lesson shows choosing a permission (rules controlling which actions or data can be accessed) mode and using Plan Mode to explore before editing. Available modes and shortcuts depend on version. Check the active mode rather than assuming that the session uses the default you expect.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469791)

### Daily workflows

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

<a id="c07-l005"></a>
#### 005. The explore → plan → code → commit workflow

Explore relevant files and dependencies, plan a focused change, write the code, then inspect the diff (the exact lines or content added, removed or changed) and run useful checks. Review before making a commit (a saved version-control record of a set of changes). Planning is a chance to correct a wrong assumption before it spreads into edits across the project. A commit records a change; it does not prove the change is correct. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Messages, file reads, command output and tool interactions all use context (the instructions and information available to the model for its current response). The lesson uses /context to inspect usage, /compact to summarize ongoing work and /clear to begin a new task. Summaries can lose details. Save important decisions in appropriate project records and avoid loading large amounts of irrelevant output.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Inspect the diff (the exact lines or content added, removed or changed) itself, not only the assistant's summary. Look for changes you did not request, weakened tests, unnecessary dependencies and settings tied to one machine. A reviewer with a fresh context (the instructions and information available to the model for its current response) can help, but check its findings. Separate fixes needed now from issues needing investigation or later work, and verify accepted fixes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469794)

### Customizing Claude Code

![Diagram: Put each kind of guidance on the right surface](../assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

<details><summary>Show answer and explanation</summary>


In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.


</details>
</details>

<a id="c07-l008"></a>
#### 008. The CLAUDE.md file

CLAUDE.md (a Markdown file containing project guidance for Claude Code) holds lasting project guidance such as the stack (the main languages, libraries and services used by a project), common commands and team conventions. Keep it short and useful. Share team guidance through version control (a system that records file changes and their history) and keep personal preferences separate. Add recurring corrections, but put restrictions that must always hold into permissions (rules controlling which actions or data can be accessed) or hooks (code that runs at a named event, such as before or after a tool action) rather than relying on prose alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

Subagents (a separate AI worker handling a limited task and returning its findings) work on limited tasks in separate contexts and return results to the main task. They can keep exploration from crowding the main conversation and run independent work at the same time. Specify the expected output and allowed access. A separate context (the instructions and information available to the model for its current response) does not guarantee a correct finding; inspect the evidence returned.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

The inspected Skills (a reusable set of task instructions and supporting files) lesson contains a video and a dedicated-course link rather than a full text article. This revision explanation combines the captured outline with earlier notes: a Skill packages a procedure and supporting files. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) provides a connection to tools or data, while hooks (code that runs at a named event, such as before or after a tool action) run code at specific events. These are different jobs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) connects Claude Code to external tools and data. Local subprocess (a separate program started and managed by another program) servers (software that offers operations or information to connected clients) and hosted HTTP (the communication protocol commonly used by websites and web APIs) services use different connection methods. Personal, project and managed settings decide who receives the configuration (settings controlling how a system runs). Shared configuration can describe a connection, but secret (a private access value such as a password, API key or access token) keys belong outside committed files. Disable irrelevant services and account for the context (the instructions and information available to the model for its current response) their descriptions and results use.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

Hooks (code that runs at a named event, such as before or after a tool action) run configured code at lifecycle (the stages in a process, such as setup, operation, updates and shutdown) events. The lesson uses PreToolUse before an action and PostToolUse after one. Its example uses the documented blocking result to reject an action. Test the hook and the inputs it matches. A script can run consistently and still enforce the wrong rule or miss a protected path.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469798)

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

<a id="c07-l013"></a>
#### 013. Course quiz

Review the agent loop (the repeated process of choosing an action, running it and inspecting the result), the explore-plan-code-commit (a saved version-control record of a set of changes) workflow (an organized sequence of steps for doing a task), limited context (the instructions and information available to the model for its current response), focused CLAUDE.md (a Markdown file containing project guidance for Claude Code) guidance, subagents (a separate AI worker handling a limited task and returning its findings), Skills (a reusable set of task instructions and supporting files), MCP (Model Context Protocol, a shared way for applications to connect to tools and data) and hooks (code that runs at a named event, such as before or after a tool action). The earlier course overview showed 13/13 items complete. That is a prior course record, not proof of your recall today. These notes do not reproduce (repeat the setup and steps to check the result) the scored questions or submit another attempt.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Why does the coding workflow include exploration and review around the edit?**

**Situation:** You are asked to repair a bug in an unfamiliar project. The lesson uses the sequence explore, plan, code and commit. A commit records a version of the change, but does not itself show that the change works.

**Your task:** Explain the purpose of each stage and where inspection of the diff and useful tests belong. Say why committing immediately after an edit would be insufficient.

<details><summary>Need a hint?</summary>

Separate understanding the current project, deciding the change, making it and verifying the result before recording it.

<details><summary>Show answer and explanation</summary>

**Answer:** Inspect the relevant files, plan a focused change, implement it, review the diff and run meaningful checks, then commit when appropriate.

**Why:** A commit records changes. It does not prove that they meet the requirement.

</details>
</details>

**2. Why check the project folder before starting Claude Code?**

**Situation:** Your computer has two similar project folders: a temporary practice copy and the application your team actually uses. Claude Code starts from a working directory, meaning the folder the session treats as its current location.

**Your task:** Explain why you should confirm that folder before asking for edits or commands. Describe the mistake that choosing the wrong folder could cause.

<details><summary>Need a hint?</summary>

Trace where file reads, relative paths and commands would operate. Is the session inspecting the same project you intend to change?

<details><summary>Show answer and explanation</summary>

**Answer:** The working directory helps determine the project and file scope. Starting in the wrong folder can lead to inspecting or editing unrelated files.

**Why:** Installation success alone does not verify that the intended project is open.

</details>
</details>

**3. Which guidance belongs in a project file, a Skill or an enforced control?**

**Situation:** Your team needs three things: a lasting convention such as how to run tests, a reusable procedure for reviewing changes and a rule that must prevent edits to a protected file. CLAUDE.md supplies project guidance, while a Skill packages a task procedure.

**Your task:** Match the three needs to suitable mechanisms. Explain why written guidance alone is not the same as code or permissions that can block an action.

<details><summary>Need a hint?</summary>

Distinguish advice the assistant should follow, a method loaded for a task and a guard that refuses a forbidden operation.

<details><summary>Show answer and explanation</summary>

**Answer:** Put concise lasting conventions and common commands in CLAUDE.md. Put mandatory access or protected-path restrictions in actual permissions or correctly implemented hooks.

**Why:** Long repeated prose is not stronger enforcement.

</details>
</details>

**4. Does a separate subagent context guarantee a correct review?**

**Situation:** You ask a subagent to review a patch. A subagent works in a separate context, so its investigation does not fill the main conversation. It returns a confident claim that a particular line is defective.

**Your task:** Explain what the separate context helps with and what it does not prove. Describe how you would check the finding before changing the code.

<details><summary>Need a hint?</summary>

Isolation changes where work happens. Ask what evidence establishes that the specific claim about the code is true.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Give it a bounded task and suitable access, then verify its findings against the cited code and evidence.

**Why:** Separate context can reduce clutter, but the reviewer can still misunderstand code or miss a requirement.

</details>
</details>

**5. Can a check prevent an edit if it runs only after the edit?**

**Situation:** A file must never be modified by the assistant. Your hook checks the path only after the write tool has completed and then reports, "Protected file changed." A hook runs code at a configured event.

**Your task:** Explain whether this arrangement prevents the forbidden write. Identify the timing needed for a check whose job is to stop the operation.

<details><summary>Need a hint?</summary>

Place the check before or after the moment the file changes. At which point could a refusal still protect the original file?

<details><summary>Show answer and explanation</summary>

**Answer:** Before execution, using the appropriate pre-action event and a tested blocking rule. A post-action hook may log or check the result afterward.

**Why:** Test both allowed and forbidden cases. A hook that runs reliably can still implement the wrong path rule.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469849)

