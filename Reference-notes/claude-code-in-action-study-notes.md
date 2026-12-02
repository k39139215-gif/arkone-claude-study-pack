# Claude Code in Action — revision notes

Source: https://anthropic-partners.skilljar.com/claude-code-in-action


Paraphrased from the nine lesson pages. Commands and availability reflect the course version and can change. Examples below explain course concepts; they are not instructions to change this computer's permissions (rules controlling which actions or data can be accessed) or install software.

## 1. Steer long sessions

Plan before execution: inspect the proposed scope, dependencies, and checks while changes are still cheap. Plan mode supports research and planning without editing project source.

Direct compaction (replacing a long conversation with a shorter summary to free working space) with a focus, such as `/compact preserve the API constraints and remaining verification steps`. Compaction compresses prior context (the instructions and information available to the model for its current response) and may lose important details, so tell it what must survive.

Rewind returns to checkpoints. The course describes separate restoration of code, conversation, or both, plus summarization around a selected checkpoint. Understand which state you are restoring; chat history and files are different things.

| Mechanism | Use when |
|---|---|
| Plan | You want to inspect the approach before execution |
| Goal | You can define a verifiable end condition |
| Loop | You need recurring checks or repeated prompts |
| Compact | Context is crowded and needs focused compression |
| Rewind | Work took a wrong turn and a checkpoint helps |
| Worktree | Parallel code changes need independent file trees |

Goal success must be visible in actual evidence, such as test output. A loop repeating a prompt is different from a goal checking an outcome. Worktrees isolate working copies; merging their changes still requires care.

## 2. Keep CLAUDE.md lean

`CLAUDE.md` is guidance, not an enforcement mechanism. Each extra instruction competes for attention. Keep durable conventions specific and checkable; say what to do, not just what to avoid.

The course distinguishes organization-managed policy, user preferences, shared project instructions, and local repository (a stored software or document project and its recorded history)-specific notes. They serve different scopes.

Imports organize instructions but expand into context (the instructions and information available to the model for its current response); splitting one large file into many imports does not automatically reduce token (a small piece of text or other input processed by a model) load. Revise rules based on observed failures and remove unjustified lines.

## 3. Put rules on the right surface

| Surface | Appropriate content | Limitation |
|---|---|---|
| CLAUDE.md (a Markdown file containing project guidance for Claude Code) | Persistent conventions and project context (the instructions and information available to the model for its current response) | Depends on instruction following |
| Skill (a reusable set of task instructions and supporting files) | A task-specific procedure and supporting resources | Must be applicable and invoked |
| Hook (code that runs at a named event, such as before or after a tool action) | Deterministic (following a fixed rule rather than relying on a model's varying judgment) checks at lifecycle (the stages in a process, such as setup, operation, updates and shutdown) events | Must be correctly implemented and scoped |

Example: naming conventions belong in project instructions; a release procedure belongs in a skill; blocking a prohibited push belongs in a pre-tool hook or stronger platform policy.

## 4. Verification skills

A verification skill should run appropriate gates, inspect the actual diff (the exact lines or content added, removed or changed), confirm tests were not weakened to pass, and report observed evidence. A claim that tests passed is not the same as a recorded test run.

Keep `SKILL.md` short, put detailed references in side files, and bundle executable helpers when useful. Progressive loading keeps irrelevant material out of the current context (the instructions and information available to the model for its current response). A specific description helps the agent (an AI system that chooses actions and checks their results toward a goal) choose the skill.

## 5. Permissions

The course presents manual review, accept-edits, plan, auto, don't-ask, and bypass modes. Exact names and availability are version-sensitive.

- Manual: read operations can run while consequential actions prompt.
- Accept edits: suitable local edits proceed with less interruption.
- Plan: investigate and propose before implementation.
- Auto: a separate classifier (a system that puts an input into an allowed category) reviews many actions against user intent.
- Don't ask: only allowed/preapproved actions run; actions requiring approval are denied rather than waiting.
- Bypass: checks are skipped; the course restricts this discussion to isolated environments.

Permission (rules controlling which actions or data can be accessed) review does not validate program correctness. Pair appropriate authorization (checking whether a caller may perform a particular action) with actual tests, type checking, and review. An unattended pipeline must not hang forever awaiting a person who is absent.

## 6. Hooks

| Hook (code that runs at a named event, such as before or after a tool action) event | Main use |
|---|---|
| PreToolUse | Inspect, deny, request approval for, or modify an upcoming call |
| PostToolUse | React after successful execution, e.g. formatting or linting |
| Stop / SubagentStop | Check completion before a turn or subagent (a separate AI worker handling a limited task and returning its findings) ends |
| PreCompact / PostCompact | Observe compaction (replacing a long conversation with a shorter summary to free working space) lifecycle (the stages in a process, such as setup, operation, updates and shutdown) |
| SessionStart | Initialize context (the instructions and information available to the model for its current response)/environment; the compact matcher can reinject state |
| InstructionsLoaded | Audit loaded instructions |

PreToolUse can return structured JSON (a common text format for data made of named fields, lists and values) with a permission (rules controlling which actions or data can be accessed) decision: allow, deny, or ask. The lesson also discusses a specialized defer case. An `updatedInput` replacement must preserve other required input fields.

For the hook protocol (agreed rules for how systems exchange messages) taught here, exit 0 means success, exit 2 is a blocking failure where supported, and other nonzero codes generally log an error without blocking. Exit 1 is not interchangeable with exit 2. Check the event's semantics: a post (an HTTP request method used to send data to a service)-tool hook cannot undo an action that already ran, and some events do not block.

Use SessionStart with the compact matcher to inject needed context after compaction, rather than assuming PostCompact output is injected.

## 7. Scheduled tasks, headless execution, and SDK

Choose by where the workflow (an organized sequence of steps for doing a task) must run:

| Option | Best fit |
|---|---|
| Cloud scheduled task | Repeated prompt tied to a repository (a stored software or document project and its recorded history)/connectors, hosted infrastructure (the computing, storage, networking and identity services needed to run the application) |
| CLI `-p` | One-shot (giving one worked example along with the instructions) noninteractive operation inside your own script/pipeline |
| `--bare` | Explicit, reproducible (able to be repeated with the same stated setup) setup without normal automatic discovery (asking a connected server what capabilities it offers) |
| Agent (an AI system that chooses actions and checks their results toward a goal) SDK (a package of ready-made programming helpers for working with a service) | Embed the agent engine in a TypeScript/Python application |

Cloud triggers (the event or condition that starts an action) can include schedules, HTTP (the communication protocol commonly used by websites and web APIs), or repository events. Inspect preview limits and branch behavior before relying on them. This lesson does not authorize (check whether the caller may perform the action) creating any scheduled task on your account.

`-p` normally retains discovered project setup. The course's `--bare` mode skips automatic hooks (code that runs at a named event, such as before or after a tool action), skills, plugins (a distributable package of related capabilities, instructions or settings), MCP (Model Context Protocol, a shared way for applications to connect to tools and data), and project instructions; pass necessary configuration (settings controlling how a system runs) explicitly. It therefore changes the available safeguards as well as startup behavior.

Structured CLI output can be constrained with a JSON (a common text format for data made of named fields, lists and values) schema (rules describing data fields, types and required values); the lesson extracts the `structured_output` field. Check both structured results and process exit status. A session ID permits later resume when supported.

## 8. GitHub Action versus managed review

Managed Code Review is a hosted review service: inspect PRs and post (an HTTP request method used to send data to a service) findings, without pushing fixes or making the human approval decision. It is different from the configurable GitHub Action (GitHub's system for running configured automated jobs in a repository), which can implement changes or run broader workflows (an organized sequence of steps for doing a task).

The lesson uses `anthropics/claude-code-action@v1` and discusses explicit prompts, trigger (the event or condition that starts an action) phrases, authentication (checking who a caller is), allowed tools, permission (rules controlling which actions or data can be accessed) mode, and a maximum-turn cap. Grant a reporting workflow read-only capabilities (operations or kinds of interaction a system supports) when that is sufficient. Scheduled action output does not automatically mean a comment was posted.

## 9. Verify unattended work

The less you watched, the more evidence you need afterward:

1. Inspect the diff (the exact lines or content added, removed or changed) and unexpected files, not only the agent (an AI system that chooses actions and checks their results toward a goal)'s summary.
2. Run the checks appropriate to the changed behavior.
3. Confirm the tests actually ran, passed, and were not weakened.
4. Inspect JSON (a common text format for data made of named fields, lists and values) output and exit status for headless (running without an interactive window or person supplying each step) runs.
5. Use an independent reviewer for changes that warrant it.

Hooks (code that runs at a named event, such as before or after a tool action) can enforce execution of checks and feed failures back for repair. Passing permissions (rules controlling which actions or data can be accessed) and passing tests answer different questions: authorized (permitted after checking the caller's access) action versus working result.

## 10. Plugins

A plugin (a distributable package of related capabilities, instructions or settings) distributes a versioned bundle of skills, agents (an AI system that chooses actions and checks their results toward a goal), hooks (code that runs at a named event, such as before or after a tool action), MCP (Model Context Protocol, a shared way for applications to connect to tools and data) configuration (settings controlling how a system runs), and other supported components. Namespacing prevents command-name collisions; it does not prevent the plugin from executing code with your privileges.

Inspect hooks, agent definitions, MCP destinations, and settings before enabling a plugin. Marketplace listing alone is not proof of trust. Hooks can stack (the main languages, libraries and services used by a project) with existing hooks rather than replace them.

The course describes conventional directories and an optional `.claude-plugin/plugin.json` manifest for metadata (information describing content, such as its source, page or file type) and namespacing. A marketplace is a source for discovery (asking a connected server what capabilities it offers)/distribution; the plugin is the installable bundle. Version it like another dependency.

## Rapid recall

- Goal = outcome; loop = recurrence; plan = approach.
- Worktree = isolated files for parallel code work.
- CLAUDE.md (a Markdown file containing project guidance for Claude Code) = persistent guidance; skill = procedure; hook (code that runs at a named event, such as before or after a tool action) = executable check.
- Imported instructions still consume context (the instructions and information available to the model for its current response).
- Permission (rules controlling which actions or data can be accessed) classifier (a system that puts an input into an allowed category) checks actions against intent; tests check behavior.
- PreToolUse acts before execution; PostToolUse is afterward.
- Hook exit 2 can block where supported; exit 1 generally does not.
- Hosted review reports findings; a workflow (an organized sequence of steps for doing a task) action can perform broader work.
- Verify the diff (the exact lines or content added, removed or changed), actual test output, and exit status.
- Inspect plugin (a distributable package of related capabilities, instructions or settings) code before enabling it.

## Self-test

1. You can define done more clearly than the steps. Use a goal with observable success criteria.
2. Never push to a protected branch. Enforce through a pre-tool guard and repository (a stored software or document project and its recorded history) protections.
3. A repeated procedure includes scripts and long references. Package a lean skill with side files.
4. Auto mode allowed broken code. Add correctness checks; the permission (rules controlling which actions or data can be accessed) classifier (a system that puts an input into an allowed category) is not a test runner.
5. CI says success. Inspect the diff (the exact lines or content added, removed or changed) and actual checks rather than trusting a summary.
