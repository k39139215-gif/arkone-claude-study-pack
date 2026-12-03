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

Claude Code is an assistant that works with a codebase, meaning the files that make up a software project. It can use tools to inspect those files, make changes, and run commands when the environment allows them. That ability makes its work different from a conversation that only suggests code for you to copy.

Suppose a search form accepts an empty query and produces an error. You can ask Claude Code to find the relevant code, add validation, and check that valid searches still work. Give the location of the project and define the desired behavior. State any boundary, such as preserving the existing design or avoiding unrelated file changes.

Check the saved changes and the resulting behavior before accepting the task as complete. A successful run can still misunderstand the requirement or alter something unnecessary. Context and permissions are limited, so provide relevant information and suitable access. The useful question is whether the project now does what you requested, with evidence that nearby behavior still works.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

Claude Code works through an agent loop: it gathers information, chooses an action, receives a result, and decides what to do next. An agent is a system that can take steps toward a goal using tools. The loop allows the approach to change when a file, command, or test reveals information that was missing initially.

For a broken form, the first action might read the component. A second action may inspect the function it calls. After editing, a test might reveal that the error also occurs in another case. The assistant can then revise the change instead of treating the first edit as the end of the task. You can steer the work as evidence appears.

Tool feedback is evidence about a particular operation, not proof of the whole outcome. A command finishing without an error may show only that it ran. The user-facing behavior still needs an appropriate check. Follow the loop through verification, and stop or narrow the task if repeated actions consume time without resolving the original problem.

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

Installation prepares an environment where Claude Code can work with your project. The course introduces several ways to use it, including terminal, editor, desktop, and web environments. The correct installation route depends on the current platform and supported distribution. Use official setup instructions instead of assuming a command from an older example still applies unchanged.

After setup, open the intended project and confirm the working directory, which is the folder commands use as their starting point. Two folders can contain similar filenames but belong to different projects. Signing in successfully does not establish that you opened the correct checkout or that every required project dependency is available.

Start with a small read-only inspection, such as asking what the project contains and which checks it uses. Then confirm that permitted operations work in that environment. Keep credentials out of project files. Separate installation success, account access, project access, and a verified task result: each establishes a different part of the setup.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

Your first prompt should describe an observable result, not only a broad instruction to improve the project. Include the behavior to change, the relevant location, any boundaries, and how success can be checked. A permission mode controls aspects of tool access. It does not supply the missing meaning of an unclear task.

For example, ask Claude Code to show a helpful error when a user submits an empty search, preserve the existing layout, and check both empty and valid input. If the project is unfamiliar, an exploration or planning mode can help establish where the change belongs before editing. Mode names and shortcuts depend on the installed version.

Inspect the active mode and available permissions rather than assuming the session has the defaults you expect. A clear prompt also states what evidence you need, such as the affected files and a relevant check. The assistant can then connect each action to the goal, and you can judge the completed change against a concrete requirement.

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

Explore, plan, code, and commit describe different stages of a reliable change. Exploration finds relevant files and constraints. Planning chooses a focused approach. Coding implements it. A commit records a reviewed set of changes in version control, the system used to track project history. Skipping exploration can spread an early wrong assumption into many files.

For a form fix, first trace how the input reaches the search function. Then plan where to validate it and how the interface should explain the problem. Make the smallest change that meets the requirement, inspect the diff, and run checks for the affected behavior. A diff shows exactly what text changed between versions.

Review before committing so that accidental edits, unrelated files, or private information are not included. A commit is a useful checkpoint, but it is not a quality certificate. Record what the change does and verify that the tests actually exercise the requirement. The workflow is valuable because each stage supplies evidence for the next decision.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Context is the working information available to the assistant during a task. Messages, file contents, command output, and tool results all use it. Keeping context focused helps the assistant retain the goal and relevant evidence. A larger context window does not make every old log or file useful to the next decision.

The course introduces commands such as /context for inspecting usage, /compact for summarizing ongoing work, and /clear for beginning a new task. Check current support before relying on a command. A summary can preserve the goal, decisions, changed files, and remaining checks. It can also omit a detail that later becomes important.

Save lasting project decisions in an appropriate file and keep short checkpoints for interrupted work. Avoid flooding the conversation with large outputs when a targeted excerpt will answer the question. After a summary or restart, verify critical state against the actual files. A remembered description of a change is weaker evidence than the current code and checks.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Code review checks whether a proposed change solves the problem without introducing avoidable damage. Begin with the diff, which shows the actual edits. The assistant's summary can guide your attention, but it may overlook an accidental deletion or describe behavior that the code does not implement. The files remain the evidence of what changed.

For example, a search-form fix might appear correct while also removing an existing validation test. Ask why each changed file is necessary. Look for weakened checks, unrelated formatting, new dependencies, and paths that work only on one person's machine. A fresh reviewer can notice missed issues, but the reviewer's claims also need evidence.

Separate confirmed defects from questions and optional improvements. Verify each accepted fix with a check that addresses the risk, then inspect the new diff. Do not enlarge a small repair into an unrelated redesign. Review is strongest when it explains the concrete trigger and consequence of a problem, allowing another person to reproduce or assess the finding.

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

CLAUDE.md is a project guidance file used to communicate lasting instructions, such as the project's structure, common commands, and team conventions. It should help the assistant make correct decisions without rediscovering basic facts. Keep the guidance relevant and concise so the rules needed for the current task are easy to find.

A useful instruction might name the command for checking the affected package or explain where reusable components belong. If the assistant repeatedly makes the same mistake, add a clear correction that applies beyond one task. Temporary requests and personal preferences may need a separate location, especially when the team shares project guidance through version control.

Written guidance does not enforce an unbreakable boundary. For restrictions that must always hold, use suitable permissions, validation, or hooks that check actions. Review the file as commands and conventions change. An outdated instruction can be worse than a missing one because it confidently directs the assistant toward the wrong procedure.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

A subagent is a separate assistant assigned a limited part of a larger task. Its separate context can keep detailed investigation from filling the main conversation. Independent work can sometimes proceed at the same time, but dividing work is useful only when the boundaries and expected results are clear enough to combine afterward.

For example, one investigation might identify where a setting is read while another checks existing tests. Each assignment should specify the question, allowed access, and evidence to return. Two agents editing the same file can interfere with each other, so independent research is different from uncoordinated changes to shared material.

The main task still needs to judge findings and integrate useful work. A separate context does not guarantee independence of assumptions or correctness. Check cited files and reproduce important claims where practical. Use subagents when they reduce confusion or waiting, rather than treating the number of assistants as a measure of quality or progress.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

A Skill packages a reusable method and supporting files for a type of task. It can explain the steps for reviewing a change, producing a report, or applying a project convention. The captured lesson contains a video and a dedicated-course link rather than a complete text article, so this explanation is a study synthesis, not a transcript.

Consider a verification Skill that names useful checks and explains how to interpret their results. The Skill supplies the procedure. A tool actually runs a command or reads a file. MCP can connect the assistant to external capabilities. A hook runs configured code at a particular event. These mechanisms can work together, but they have different responsibilities.

Before applying a Skill, check when it is intended to be used and what files, tools, or dependencies it requires. A folder of instructions cannot create a missing connection or permission. Then inspect a real result from the procedure. Reusability saves repeated explanation, while verification establishes whether the method worked for this particular task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP, the Model Context Protocol, provides a common way for an assistant to communicate with servers that expose tools and information. A server might offer a document search or a project service. MCP describes how the connection works. It does not decide whether every operation is authorized or whether the returned information is reliable.

A local server can run as a subprocess on the machine, while a hosted service can communicate over HTTP. These use different connection arrangements. Configuration may apply to one person, one project, or a managed organization. A shared project file can describe a connection, but private keys and account secrets should remain outside committed source files.

Enable the services the task needs and verify a real operation after setup. A visible configuration entry does not prove that authentication, access, and tool execution all work. Tool descriptions and results also consume context. Keep connections relevant, protect credentials, and validate inputs and outputs just as you would for any other external service.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

A hook runs configured code when a particular event occurs in the assistant's workflow. A lifecycle event is a recognizable point, such as before or after a tool action. Hooks can automate checks or logging without depending on the model remembering a written instruction every time. The script still needs to implement the intended rule correctly.

The course uses PreToolUse before an action and PostToolUse after an action. For example, a before-action check might reject an operation aimed at a protected path, using the documented blocking result. Check current hook inputs and result requirements before implementing it. Matching only one spelling of a path can leave other cases unprotected.

Test allowed cases as well as forbidden cases. A rule that blocks legitimate work is also a defect. Return a clear explanation so the assistant can recover without repeatedly trying the same action. A hook adds a specific control, but it should not be assumed to create a complete security boundary around every operation.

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

This checkpoint brings together how Claude Code chooses actions and how you keep those actions useful. Explain the agent loop, then describe why exploration and planning precede a code change. Connect limited context to focused file reads and lasting project guidance. Distinguish a Skill's procedure, an MCP connection, and a hook's event-driven script.

Use a concrete scenario: an assistant must repair an error in an unfamiliar repository. Describe the scope you would give, the evidence it should gather, the change you expect to review, and the checks needed before a commit. Explain when a subagent might help and why its findings still need verification.

An earlier course overview recorded 13 of 13 items complete. That historical record does not establish what you can recall or apply today. These notes do not reproduce official scored questions or submit an assessment. Attempt an explanation before revealing study answers, and use any gap to choose the exact concept you need to revisit.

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

