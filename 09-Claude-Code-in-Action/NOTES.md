# 09. Claude Code in Action

10 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-in-action)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](../Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](../Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### Steer the Work

![Diagram: Make long work observable and recoverable](../assets/illustrations/long-runs.svg)

**Remember:** A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.


**Check yourself: What should a checkpoint preserve after an agent investigates a bug?**

<details><summary>Need a hint?</summary>

What would another session need to resume without repeating the investigation?

<details><summary>Show answer and explanation</summary>


The verified findings, remaining uncertainty, relevant files and next concrete check.


</details>
</details>

<a id="c09-l001"></a>
#### 001. Steering Long Sessions

Before a long run, state the outcome, plan, constraints and checks. Keep a short checkpoint of decisions and remaining work so the task can resume after an interruption. Give the agent (an AI system that chooses actions and checks their results toward a goal) ways to inspect results and recover from problems. Running for a long time is not, by itself, evidence of useful progress.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486901)

### Configure Claude

![Diagram: Put each kind of guidance on the right surface](../assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.


**Check yourself: Where does an always-enforced production-path restriction belong?**

<details><summary>Need a hint?</summary>

Can this mechanism merely advise the agent, or can it block an operation?

<details><summary>Show answer and explanation</summary>


In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.


</details>
</details>

<a id="c09-l002"></a>
#### 002. A CLAUDE.md That Follows

Keep recurring CLAUDE.md (a Markdown file containing project guidance for Claude Code) guidance short and actionable. Move narrow material into scoped references or Skills (a reusable set of task instructions and supporting files). A wall of instructions can hide the one rule the task needs. Enforce restrictions that must always hold through permissions (rules controlling which actions or data can be accessed) and code instead of repeating them in more places or using stronger wording.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill (a reusable set of task instructions and supporting files) explains how to inspect a result and choose useful project checks. It should ask for evidence of the intended outcome, not merely repeat assumptions made by the implementation. Match checks to the change. If the task affects presentation, inspect the actual document or page as well as code or logs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Match the agent (an AI system that chooses actions and checks their results toward a goal)'s autonomy (how independently the system may choose or carry out actions) to the possible consequences of a mistake and the scope of its environment. A session permission (rules controlling which actions or data can be accessed) mode does not replace approval before a protected action. Check the access that actually applies. A convenience setting should not quietly give a task broad powers to delete, overwrite or expose unrelated material.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks (code that runs at a named event, such as before or after a tool action) automate code at particular events, such as checks before actions, formatting or audit logging (a record of actions used to review who did what and when). Match the right inputs and return clear failure messages. A hook can consistently run a flawed script. Test allowed and forbidden cases. Do not assume that adding a hook creates a complete sandbox (an enforced isolated environment that restricts what code can access or change) around the application.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486933)

### Automate Repeat Work

![Diagram: A trigger starts a job; checks establish success](../assets/illustrations/scheduled-work.svg)

**Remember:** A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.


**Check yourself: A nightly job starts but produces no file. What evidence is missing?**

<details><summary>Need a hint?</summary>

A trigger confirms a start. What confirms the requested output?

<details><summary>Show answer and explanation</summary>


The final output, execution result and a check that the file meets the task requirements.


</details>
</details>

<a id="c09-l006"></a>
#### 006. Scheduled tasks and headless

A scheduled or headless (running without an interactive window or person supplying each step) task needs explicit inputs, credentials (keys or other proofs used to establish identity or access), a working directory (the folder a running program treats as its current location), limits and a place for results. Distinguish a schedule operated by a service from a process you must keep running. Monitor failures and inspect the output. A scheduler (the system that starts a job at a specified time or trigger) successfully starting a job does not prove that the job finished correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

Managed review and a GitHub Actions (GitHub's system for running configured automated jobs in a repository) workflow (an organized sequence of steps for doing a task) you configure have different operating responsibilities. Restrict repository (a stored software or document project and its recorded history) and token (a small piece of text or other input processed by a model) permissions (rules controlling which actions or data can be accessed), protect against untrusted contributions and make findings easy to check. A review suggestion is still a claim to investigate. Confirm the evidence and judge (the code, model or person that scores an output) the change before accepting it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486936)

### Verify and Share

![Diagram: A second reviewer also needs verification](../assets/illustrations/review.svg)

**Remember:** A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.


**Check yourself: A review says trim is missing, but the cited line calls trim(). What next?**

<details><summary>Need a hint?</summary>

Compare the claim with the cited line before modifying code.

<details><summary>Show answer and explanation</summary>


Investigate and reject or refine the finding rather than editing working code to satisfy it.


</details>
</details>

<a id="c09-l008"></a>
#### 008. Trust It: Verifying Unsupervised Runs

Inspect the actual changes, run relevant tests and compare the result with the original goal. Review more carefully when a run has wider access or more serious consequences. A completion log can omit accidental edits, weakened tests or actions outside the request. Check the affected files and behavior rather than trusting the log alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

A plugin (a distributable package of related capabilities, instructions or settings) distributes related Skills (a reusable set of task instructions and supporting files), hooks (code that runs at a named event, such as before or after a tool action), subagents (a separate AI worker handling a limited task and returning its findings) and configuration (settings controlling how a system runs) as a versioned package. Use paths that work outside the author's machine, declare dependencies and include setup instructions. Test a clean installation and check updates. A shared package needs to behave consistently for other team members, not only for the person who assembled it.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486939)

### Quiz

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.


**Check yourself: You remember the phrase tool loop. What practical question tests the concept?**

<details><summary>Need a hint?</summary>

Describe the two actors and the label joining a tool call to its result.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c09-l010"></a>
#### 010. Course Quiz

Explain how clear steering, focused context (the instructions and information available to the model for its current response), verification Skills (a reusable set of task instructions and supporting files), permissions (rules controlling which actions or data can be accessed), hooks (code that runs at a named event, such as before or after a tool action), scheduling (the system that starts a job at a specified time or trigger) and portable (able to work in another intended environment without machine-specific changes) plugins (a distributable package of related capabilities, instructions or settings) help make long runs reliable. Earlier records show course completion. These notes do not reproduce (repeat the setup and steps to check the result) the original assessment questions. Test your understanding by explaining how you would detect and recover from a failed unattended run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. An unattended run has been active for an hour. What evidence establishes progress?**

<details><summary>Need a hint?</summary>

Elapsed time is not a completed outcome.

<details><summary>Show answer and explanation</summary>

**Answer:** Look for verified intermediate results, a useful checkpoint, remaining uncertainty and the next concrete check. Confirm final outputs against the original goal.

**Why:** A long log can hide repeated failures or irrelevant work.

</details>
</details>

**2. What should a useful checkpoint preserve for a long run?**

<details><summary>Need a hint?</summary>

Imagine another session resuming without the original conversation.

<details><summary>Show answer and explanation</summary>

**Answer:** Keep the goal, verified findings, relevant files, decisions, unresolved problems and the next actionable step.

**Why:** A compact record preserves useful state without replaying every earlier tool output.

</details>
</details>

**3. A nightly trigger fires but the report file is absent. Was the task successful?**

<details><summary>Need a hint?</summary>

Starting and finishing are different events.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect execution status and errors, locate the output and check whether it meets the report requirements.

**Why:** The scheduler establishes that a job was started, not that the requested result exists or is correct.

</details>
</details>

**4. An after-write log reports that a protected file was edited. What protection was missing?**

<details><summary>Need a hint?</summary>

At what point could the action still have been prevented?

<details><summary>Show answer and explanation</summary>

**Answer:** A correctly enforced pre-action permission or hook check, and any required approval before the protected edit.

**Why:** After-action evidence helps investigation but cannot itself prevent the write.

</details>
</details>

**5. A plugin works on its author's machine. What team-readiness test remains?**

<details><summary>Need a hint?</summary>

What hidden files, paths or packages may the author already have?

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean installation with portable paths, included assets, declared dependencies and documented setup, then verify update behavior.

**Why:** A shareable bundle must work without depending on the original developer's private environment.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/487234)

