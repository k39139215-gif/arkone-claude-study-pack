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


**What should a useful checkpoint save for a later session?**

**Situation:** An agent has spent a long session investigating a bug and must stop before the repair is complete. The next session may not retain every earlier message. A checkpoint is a concise record that allows useful work to resume.

**Your task:** Describe what to preserve about the goal, findings, evidence, changes and remaining work. Explain how this differs from merely copying the entire conversation.

<details><summary>Need a hint?</summary>

Imagine resuming with only the checkpoint. What would prevent you from repeating failed investigations or losing an important constraint?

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


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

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


**Does a scheduled job starting prove that its report was produced?**

**Situation:** A nightly schedule successfully starts your reporting task. The log records that it began, but the expected output file is absent. A trigger is an event that starts work; the user asked for the finished report.

**Your task:** Decide whether the task has been shown to succeed. Explain what evidence you need about the final result and failures after startup.

<details><summary>Need a hint?</summary>

Follow the task beyond its start event. Which observation would show that the requested file exists and contains the intended information?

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


**What should you do when a review claim conflicts with its cited code?**

**Situation:** A review says that user input is never trimmed, meaning leading and trailing spaces are not removed. The review cites a line that visibly calls trim(). You have not yet examined the surrounding execution path.

**Your task:** Explain how to investigate the finding before accepting or dismissing it. Say why neither a confident review nor one function name alone settles every case.

<details><summary>Need a hint?</summary>

Check whether the cited operation runs on the relevant value before it is used. Compare the exact claim with the actual path through the code.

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c09-l010"></a>
#### 010. Course Quiz

Explain how clear steering, focused context (the instructions and information available to the model for its current response), verification Skills (a reusable set of task instructions and supporting files), permissions (rules controlling which actions or data can be accessed), hooks (code that runs at a named event, such as before or after a tool action), scheduling (the system that starts a job at a specified time or trigger) and portable (able to work in another intended environment without machine-specific changes) plugins (a distributable package of related capabilities, instructions or settings) help make long runs reliable. Earlier records show course completion. These notes do not reproduce (repeat the setup and steps to check the result) the original assessment questions. Test your understanding by explaining how you would detect and recover from a failed unattended run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you tell useful progress from a long-running process?**

**Situation:** You delegate a coding task and the run has remained active for an hour. The activity log contains many actions, but you have not seen a relevant change, a test result or a completed deliverable.

**Your task:** Describe what evidence would demonstrate progress toward the original goal. Explain why elapsed time and a busy log are insufficient by themselves.

<details><summary>Need a hint?</summary>

Connect each claimed step to a changed file, resolved uncertainty or checked result that the task actually needs.

<details><summary>Show answer and explanation</summary>

**Answer:** Look for verified intermediate results, a useful checkpoint, remaining uncertainty and the next concrete check. Confirm final outputs against the original goal.

**Why:** A long log can hide repeated failures or irrelevant work.

</details>
</details>

**2. What should a useful checkpoint save for a later session?**

**Situation:** An agent has spent a long session investigating a bug and must stop before the repair is complete. The next session may not retain every earlier message. A checkpoint is a concise record that allows useful work to resume.

**Your task:** Describe what to preserve about the goal, findings, evidence, changes and remaining work. Explain how this differs from merely copying the entire conversation.

<details><summary>Need a hint?</summary>

Imagine resuming with only the checkpoint. What would prevent you from repeating failed investigations or losing an important constraint?

<details><summary>Show answer and explanation</summary>

**Answer:** Keep the goal, verified findings, relevant files, decisions, unresolved problems and the next actionable step.

**Why:** A compact record preserves useful state without replaying every earlier tool output.

</details>
</details>

**3. Does a scheduled job starting prove that its report was produced?**

**Situation:** A nightly schedule successfully starts your reporting task. The log records that it began, but the expected output file is absent. A trigger is an event that starts work; the user asked for the finished report.

**Your task:** Decide whether the task has been shown to succeed. Explain what evidence you need about the final result and failures after startup.

<details><summary>Need a hint?</summary>

Follow the task beyond its start event. Which observation would show that the requested file exists and contains the intended information?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect execution status and errors, locate the output and check whether it meets the report requirements.

**Why:** The scheduler establishes that a job was started, not that the requested result exists or is correct.

</details>
</details>

**4. What was missing if the first warning came after a protected edit?**

**Situation:** An automated run changes a protected file. An after-write audit log records the change accurately, but no check stopped it. The team expected that file to remain untouched unless specifically approved.

**Your task:** Explain which kind of protection was missing and where it should operate. Distinguish recording what happened from preventing an unauthorized action.

<details><summary>Need a hint?</summary>

Ask when the operation could still have been refused. A useful audit trail and a blocking access control solve different problems.

<details><summary>Show answer and explanation</summary>

**Answer:** A correctly enforced pre-action permission or hook check, and any required approval before the protected edit.

**Why:** After-action evidence helps investigation but cannot itself prevent the write.

</details>
</details>

**5. What should you test before calling a plugin ready for the team?**

**Situation:** A plugin works on its author's laptop, which already has helper scripts, packages and local settings installed. Other team members will install it in a clean project and may use different working directories.

**Your task:** Describe the remaining readiness test and the assumptions it should reveal. Explain what must be packaged or declared for another intended user.

<details><summary>Need a hint?</summary>

Try the procedure without relying on anything silently present on the author's machine. Which files, paths and dependencies are essential?

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean installation with portable paths, included assets, declared dependencies and documented setup, then verify update behavior.

**Why:** A shareable bundle must work without depending on the original developer's private environment.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/487234)

