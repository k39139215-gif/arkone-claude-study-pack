# 07. Claude Code 101

13 listed lessons/screens.

**Source basis:** The live ArkOne list was matched to the course. The 12 instructional lesson pages were inspected in this comparison; the Skills page supplied a video and a dedicated-course link rather than a full text article. Its summary uses the captured outline and earlier integration notes. The quiz is indexed without reproducing questions or making a new submission.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-101)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](../Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](../Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### What is Claude Code?

![Diagram: An agent decides its next step from feedback](../assets/illustrations/agent-loop.svg)

**Remember:** Repeat only while useful work remains, within time, token and action limits.

**Example:** Example: investigate an order issue, then stop after a verified answer or a clear blocker.

<details><summary>Check yourself: If an agent keeps calling the same failing tool, what control is missing?</summary>

A bounded stopping/recovery policy and a way to recognize repeated failure.

</details>

<a id="c07-l001"></a>
#### 001. What is Claude Code?

Claude Code operates on a codebase using tools to inspect files, edit them and run commands. It can act on the environment, so a request should define the goal, scope and success criteria. Its context is finite, permissions matter, and its changes still require review.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469788)

<a id="c07-l002"></a>
#### 002. How Claude Code works

The loop gathers context, takes an action, observes the result and verifies whether the goal is met. It can repeat or change approach using tool feedback. You can steer the work, but a successful command is weaker evidence than a verified user-visible outcome.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469789)

### Your first prompt

![Diagram: Open the intended environment before working](../assets/illustrations/code-surfaces.svg)

**Remember:** Installation success does not establish which files or account a session will use.

**Example:** Use the current official installation instructions for the chosen platform.

<details><summary>Check yourself: Why does the working directory matter before starting a coding task?</summary>

It determines the project and file scope the session works with; the wrong folder can produce wrong edits.

</details>

<a id="c07-l003"></a>
#### 003. Installing Claude Code

The course describes terminal, editor, desktop and web options. Install from the official supported source, then open the intended project and authenticate appropriately. Installation and update behavior vary by platform/package. Confirm the working folder: it affects the files the session can inspect and change.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469790)

<a id="c07-l004"></a>
#### 004. Your first prompt

Describe the desired behavior, scope, constraints and how to check success. The lesson shows choosing a permission mode and using Plan Mode for exploration before implementation. Shortcuts and available modes depend on version; inspect the active mode rather than assuming the default.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469791)

### Daily workflows

![Diagram: Inspect, plan, change and review](../assets/illustrations/code-workflow.svg)

**Remember:** The summary of a change is weaker evidence than the diff and verified behavior.

**Example:** Commit only after the requested outcome and actual changes have been reviewed.

<details><summary>Check yourself: Why review the diff even when the agent says all tests passed?</summary>

The changes can include unrelated edits, weakened tests or hardcoded values not mentioned in the summary.

</details>

<a id="c07-l005"></a>
#### 005. The explore → plan → code → commit workflow

Explore the relevant files and dependencies, plan the smallest reliable change, implement it, then inspect the diff and run meaningful checks. Review before committing. The planning stage is a useful place to correct assumptions before they become edits across the project.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469792)

<a id="c07-l006"></a>
#### 006. Context management

Messages, file reads, command outputs and tool interactions consume context. The lesson uses /context to inspect usage, /compact to summarize ongoing work and /clear for a fresh task. Compaction can lose details, so preserve critical decisions in appropriate project records and avoid loading irrelevant output.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469793)

<a id="c07-l007"></a>
#### 007. Code review

Inspect the actual diff, not only the completion summary. Look for unrequested changes, weakened tests, unnecessary dependencies and hardcoded settings. A fresh-context reviewer can help, but verify its findings. Sort findings into fix now, investigate and defer; require evidence after a fix.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469794)

### Customizing Claude Code

![Diagram: Put each kind of guidance on the right surface](../assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c07-l008"></a>
#### 008. The CLAUDE.md file

CLAUDE.md supplies persistent project guidance such as the stack, commands and conventions. Keep it short and useful, share team-level guidance in version control and separate personal preferences. Add recurring corrections; put enforceable restrictions in permissions or hooks rather than prose alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469795)

<a id="c07-l009"></a>
#### 009. Subagents

Subagents handle bounded work in separate contexts and return findings to the main task. This can reduce exploratory clutter and overlap independent work. Give a clear output contract and appropriate access. Separate context does not guarantee a correct review; check the evidence it returns.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469796)

<a id="c07-l010"></a>
#### 010. Skills

The inspected course page contains a video and a link to the dedicated agent-skills course, without a full explanatory article. Revision synthesis: Skills package task procedures and supporting files, loaded when relevant or explicitly invoked. They teach a method; MCP supplies an integration and hooks enforce lifecycle behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469848)

<a id="c07-l011"></a>
#### 011. MCP

MCP connects Claude Code to external tools and data. The lesson separates local subprocess servers from hosted HTTP services, and local/user/project configuration scopes. Project configuration can be shared, but secrets should remain outside committed files. Disable irrelevant services and account for their context cost.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469797)

<a id="c07-l012"></a>
#### 012. Hooks

Hooks run configured code at lifecycle events. The lesson uses PreToolUse for pre-action checks and PostToolUse for formatting/logging. Its blocking example uses the documented blocking exit result. Test the hook itself and its matching scope: deterministic execution is not proof that a simplistic validation script enforces the intended rule.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469798)

### Quiz

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c07-l013"></a>
#### 013. Course quiz

Review the agent loop, explore-plan-code-commit, finite context, concise CLAUDE.md, isolated subagents, Skills, MCP and hooks. The live course overview previously showed 13/13 complete. This pack does not reproduce the scored questions or submit another attempt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-101/469849)

