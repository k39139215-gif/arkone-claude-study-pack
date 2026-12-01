# 09. Claude Code in Action

10 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the live ArkOne outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-code-in-action)

## Expanded reference notes

- [claude-code-in-action-study-notes.md](../Reference-notes/claude-code-in-action-study-notes.md)
- [claude-code-mcp-integration-notes.md](../Reference-notes/claude-code-mcp-integration-notes.md)

## Lesson-by-lesson revision

### Steer the Work

![Diagram: Make long work observable and recoverable](../assets/illustrations/long-runs.svg)

**Remember:** A long-running process is not the same thing as progress toward the goal.

**Example:** Example: keep a useful recovery record instead of repeating the entire exploration.

<details><summary>Check yourself: What should a checkpoint preserve after an agent investigates a bug?</summary>

The verified findings, remaining uncertainty, relevant files and next concrete check.

</details>

<a id="c09-l001"></a>
#### 001. Steering Long Sessions

Define the outcome, plan, constraints and checks before a long run. Keep a concise checkpoint of decisions and remaining work. Give the agent ways to inspect results and recover. Time spent running is not progress evidence by itself.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486901)

### Configure Claude

![Diagram: Put each kind of guidance on the right surface](../assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c09-l002"></a>
#### 002. A CLAUDE.md That Follows

Keep recurring guidance concise and actionable. Move narrow material into scoped references or Skills. A growing wall of instructions can obscure the one rule that matters. Enforce hard restrictions through code and permissions rather than repetition.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486929)

<a id="c09-l003"></a>
#### 003. Verification Skills

A verification Skill describes how to inspect the result and choose meaningful checks for the project. It should require outcome evidence, not simply repeat the implementation's assumptions. Keep checks appropriate to the change and inspect actual outputs when presentation matters.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486930)

<a id="c09-l004"></a>
#### 004. Permission Modes

Match autonomy to the consequences of errors and the environment's scope. A session-level mode is not a substitute for an approval gate before a protected action. Verify effective access; convenience settings should not silently grant broad destructive capability.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486932)

<a id="c09-l005"></a>
#### 005. Hooks

Hooks provide lifecycle-based automation such as pre-action validation, formatting or audit logging. Implement precise matching and useful failure messages. A hook can consistently run a flawed script, so test allowed and disallowed cases and avoid claiming it creates a complete sandbox.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486933)

### Automate Repeat Work

![Diagram: A trigger starts a job; checks establish success](../assets/illustrations/scheduled-work.svg)

**Remember:** A successful scheduler trigger does not prove the requested report was produced correctly.

**Example:** This explains scheduling as a concept; it does not create a reminder or automation.

<details><summary>Check yourself: A nightly job starts but produces no file. What evidence is missing?</summary>

The final output, execution result and a check that the file meets the task requirements.

</details>

<a id="c09-l006"></a>
#### 006. Scheduled tasks and headless

A scheduled task or headless invocation needs explicit inputs, credentials, working directory, limits and output handling. Distinguish a service-managed schedule from a process you operate. Observe failures and verify results instead of treating a successful scheduler trigger as successful task completion.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486935)

<a id="c09-l007"></a>
#### 007. GitHub Actions and Code Review

Managed review and a self-configured workflow have different operational responsibilities. Scope repository/token permissions, protect untrusted contributions and make findings reviewable. A review recommendation still needs evidence and judgment before changes are accepted.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486936)

### Verify and Share

![Diagram: A second reviewer also needs verification](../assets/illustrations/review.svg)

**Remember:** A reviewer can be wrong. Check the cited code and actual behavior before fixing.

**Example:** Example: prioritize a weakened validation test over a minor stylistic preference.

<details><summary>Check yourself: A review says trim is missing, but the cited line calls trim(). What next?</summary>

Investigate and reject or refine the finding rather than editing working code to satisfy it.

</details>

<a id="c09-l008"></a>
#### 008. Trust It: Verifying Unsupervised Runs

Inspect the actual changes, check relevant tests and compare the outcome to the original goal. Increase scrutiny with broader freedom or more consequential effects. Completion logs can omit accidental edits, weakened tests or actions outside the requested scope.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486938)

<a id="c09-l009"></a>
#### 009. Plugins

Package stable Skills, hooks, subagents and related configuration in a versioned bundle. Include portable paths, declared dependencies and setup instructions. Test a clean installation and verify updates so a shared package behaves consistently across the team.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/486939)

### Quiz

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c09-l010"></a>
#### 010. Course Quiz

Explain how steering, concise context, verification Skills, permission modes, hooks, scheduling and portable plugins support reliable long runs. The earlier saved record shows course completion. No original assessment questions are reproduced here.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-code-in-action/487234)

