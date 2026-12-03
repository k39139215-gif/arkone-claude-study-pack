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

A long session needs a stable goal and a way to recover when the work is interrupted. Steering means keeping actions connected to that goal as new information appears. State the desired outcome, relevant constraints, and checks before the run. Time spent or commands executed do not establish progress if the requested behavior remains unchanged.

Suppose an assistant must fix several related failures in a project. Keep a short checkpoint naming confirmed causes, changed files, completed checks, and remaining work. If the session stops, the next stage can compare that checkpoint with the actual files instead of repeating every investigation or assuming that planned edits were saved.

Give the agent useful ways to inspect results and recover from errors. A failed check should lead to diagnosis, not a weaker check that hides the problem. Review progress through concrete outcomes and evidence. Long-running work becomes manageable when each stage leaves a clear state that another reader can verify and continue.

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

Project instructions are useful when the assistant can find and apply the relevant rule at the right time. CLAUDE.md should contain short, lasting guidance that affects common work. A long collection of repeated warnings can bury the instruction that matters. Stronger wording does not repair a rule that is unclear, outdated, or placed in the wrong scope.

For example, keep the standard test command and project layout in the main guidance. Put detailed instructions for one specialized report in a relevant reference or Skill. If a rule applies only to a particular part of the project, make its scope clear. This reduces unrelated reading and keeps the main guidance focused.

Use permissions or code for boundaries that must be enforced, such as restricting access to a protected location. Written instructions still matter, but they are not an unbreakable control. Review recurring mistakes to decide whether the cause is missing guidance, poor placement, or a restriction that needs technical enforcement. Add the smallest durable correction that addresses that cause.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill is a reusable procedure for checking whether work achieved its intended result. It should guide the assistant toward independent evidence, not merely repeat what the implementation assumes. The right check depends on the change. A text edit, a calculation, a file export, and a visual layout need different kinds of inspection.

If a task repairs a total, recompute it from known inputs and check a meaningful edge case. If it changes a page layout, inspect the rendered page as well as the source code. A build command might pass while labels overlap on a small screen. The Skill should help select checks that expose the actual risk.

Record what was checked and any limits of the evidence. A failed check is information to investigate, not an obstacle to remove for a clean report. Keep the procedure specific enough to act on and flexible enough to avoid unnecessary work. Verification is useful when it can reveal a wrong result, including one that looks convincing at first.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Permission modes influence how an agent can use tools within a session. Choose autonomy according to the task's scope and the consequences of a mistake. Autonomy means the freedom to take steps without asking at every stage. Greater freedom can reduce interruptions, but it also increases the importance of correct boundaries and reliable checks.

Reading a small project, editing its source, deleting unrelated folders, and publishing private data are different actions. Permission for one does not imply permission for all. Before a run, identify the files, accounts, and services the task needs. Check the access that actually applies in the environment rather than relying on a familiar mode label.

A convenience setting should not quietly expand the task into unrelated material. Respect approvals required for protected actions and use narrow permissions where practical. Review actions with greater consequences more carefully. A good permission arrangement supports the authorized work while keeping a mistaken instruction from gaining unnecessary reach.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks run configured code at particular events and can make repeated checks more consistent. A hook might examine an action before it runs, format a file afterward, or write an audit record. An audit record is a trace of what happened for later inspection. The event determines when the hook runs, while the script determines what it actually checks.

For example, a before-action hook may reject edits to a generated file that must be changed through its source. Test a valid edit, an invalid edit, and relevant path variations. A script can run on every event yet still miss the important case because it reads the wrong input or matches the wrong condition.

Return a clear reason when a hook blocks work so the agent can choose an allowed approach. Keep failures visible. Hooks supply specific controls and automation, but they are not automatically a complete sandbox, which is an environment that restricts what code can access or do. Combine them with permissions and outcome checks suited to the task.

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

A scheduled task starts according to a time rule, while a headless task runs without an interactive interface. Both need enough information to work when a person is not present to answer questions. Define the input, working directory, credentials, limits, and output location. Missing context that is obvious in conversation may stop an unattended run.

Consider a nightly report from a known folder. The job needs access to that folder, a clear date range, a place to save the report, and a useful failure message. Establish whether a service operates the schedule or whether a local process must remain running. Those arrangements have different availability and recovery responsibilities.

Check more than whether the scheduler launched the process. Confirm that the job finished, the output exists, and its contents match the task. Monitor failures without exposing credentials in logs. A reliable unattended workflow makes incomplete work visible and leaves enough evidence to diagnose it, instead of silently producing an empty or outdated report.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

GitHub Actions runs configured workflows in response to repository events or other supported triggers. A workflow is a defined set of automated steps. Managed review and a workflow you configure may divide operational responsibility differently. Establish who runs the code, which credentials it receives, and which repository operations it may perform.

For example, a pull request from an outside contributor can contain untrusted code. Review automation must not accidentally give that code access to powerful secrets or write permissions. Configure access narrowly and examine the relevant event behavior. A review finding should identify a concrete file, trigger, and consequence so another person can check the claim.

Treat an automated suggestion as evidence to investigate rather than an instruction to accept immediately. Confirm that the proposed issue exists and that the repair preserves intended behavior. Keep current platform rules in view when configuring workflows because permissions and event details can change. The aim is useful, reviewable feedback with appropriate access.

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

An unsupervised run is one that proceeds without a person reviewing every intermediate step. Trust comes from evidence about its result, not from the length or confidence of its completion message. Compare what happened with the original request. Increase review when the run had wider access or could produce more serious consequences.

Suppose an agent reports that all tests passed after repairing a bug. Inspect the diff to check whether it removed a failing test or changed unrelated settings. Run relevant checks and try the behavior the user requested. A log can accurately report a command's result while omitting that the command no longer tests the intended requirement.

Check saved files, changed records, or published outputs directly when those are the deliverable. Look for accidental edits and actions beyond the scope. Record any part you could not verify. This approach does not require reviewing every token of a session. It requires inspecting evidence that can reveal whether the important outcome is correct.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

A plugin packages related capabilities and configuration so other people can install and use them together. It may include Skills, hooks, subagents, and supporting files. Versioning identifies which release someone is using. A package that works on its author's machine is not yet evidence that another team member can install it successfully.

For example, a plugin may refer to a helper script. If the path points into the author's personal home folder, installation elsewhere can fail. Use portable paths, declare dependencies, and explain required setup. Test a clean installation in an appropriate environment rather than relying on a machine that already has every dependency and private configuration.

Check updates and compatibility as the surrounding tools change. Preserve clear boundaries around credentials and permissions. Reusable packaging is valuable when it makes behavior understandable and reproducible, not merely convenient to distribute. Verify a representative operation after installation and distinguish a package being present from its capabilities actually working.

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

This checkpoint asks how to make long-running development work reliable. Explain how a clear goal, focused context, project guidance, and verification fit together. Distinguish permission controls from hooks and written procedures. Then describe what scheduling adds when a task must operate without a person watching each step.

Imagine a nightly agent updates a report in a repository. State its input, working directory, allowed access, and output. Explain how a hook could check a specific action, how a verification Skill could inspect the result, and how you would detect a run that started but failed to finish. Describe what a reviewer should inspect before accepting changes.

Earlier course records show completion, but this study checkpoint does not reproduce the original assessment. Do not treat recognition of a term as proof that you can apply it. Attempt a new scenario first, use the hint if needed, and then compare with the explanation. Focus revision on the exact distinction that caused confusion.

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

