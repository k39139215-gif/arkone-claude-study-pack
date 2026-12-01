# Claude Code in Action — revision notes

Source: https://anthropic-partners.skilljar.com/claude-code-in-action


Paraphrased from the nine lesson pages. Commands and availability reflect the course version and can change. Examples below explain course concepts; they are not instructions to change this computer's permissions or install software.

## 1. Steer long sessions

Plan before execution: inspect the proposed scope, dependencies, and checks while changes are still cheap. Plan mode supports research and planning without editing project source.

Direct compaction with a focus, such as `/compact preserve the API constraints and remaining verification steps`. Compaction compresses prior context and may lose important details, so tell it what must survive.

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

The course distinguishes organization-managed policy, user preferences, shared project instructions, and local repository-specific notes. They serve different scopes.

Imports organize instructions but expand into context; splitting one large file into many imports does not automatically reduce token load. Revise rules based on observed failures and remove unjustified lines.

## 3. Put rules on the right surface

| Surface | Appropriate content | Limitation |
|---|---|---|
| CLAUDE.md | Persistent conventions and project context | Depends on instruction following |
| Skill | A task-specific procedure and supporting resources | Must be applicable and invoked |
| Hook | Deterministic checks at lifecycle events | Must be correctly implemented and scoped |

Example: naming conventions belong in project instructions; a release procedure belongs in a skill; blocking a prohibited push belongs in a pre-tool hook or stronger platform policy.

## 4. Verification skills

A verification skill should run appropriate gates, inspect the actual diff, confirm tests were not weakened to pass, and report observed evidence. A claim that tests passed is not the same as a recorded test run.

Keep `SKILL.md` short, put detailed references in side files, and bundle executable helpers when useful. Progressive loading keeps irrelevant material out of the current context. A specific description helps the agent choose the skill.

## 5. Permissions

The course presents manual review, accept-edits, plan, auto, don't-ask, and bypass modes. Exact names and availability are version-sensitive.

- Manual: read operations can run while consequential actions prompt.
- Accept edits: suitable local edits proceed with less interruption.
- Plan: investigate and propose before implementation.
- Auto: a separate classifier reviews many actions against user intent.
- Don't ask: only allowed/preapproved actions run; actions requiring approval are denied rather than waiting.
- Bypass: checks are skipped; the course restricts this discussion to isolated environments.

Permission review does not validate program correctness. Pair appropriate authorization with actual tests, type checking, and review. An unattended pipeline must not hang forever awaiting a person who is absent.

## 6. Hooks

| Hook event | Main use |
|---|---|
| PreToolUse | Inspect, deny, request approval for, or modify an upcoming call |
| PostToolUse | React after successful execution, e.g. formatting or linting |
| Stop / SubagentStop | Check completion before a turn or subagent ends |
| PreCompact / PostCompact | Observe compaction lifecycle |
| SessionStart | Initialize context/environment; the compact matcher can reinject state |
| InstructionsLoaded | Audit loaded instructions |

PreToolUse can return structured JSON with a permission decision: allow, deny, or ask. The lesson also discusses a specialized defer case. An `updatedInput` replacement must preserve other required input fields.

For the hook protocol taught here, exit 0 means success, exit 2 is a blocking failure where supported, and other nonzero codes generally log an error without blocking. Exit 1 is not interchangeable with exit 2. Check the event's semantics: a post-tool hook cannot undo an action that already ran, and some events do not block.

Use SessionStart with the compact matcher to inject needed context after compaction, rather than assuming PostCompact output is injected.

## 7. Scheduled tasks, headless execution, and SDK

Choose by where the workflow must run:

| Option | Best fit |
|---|---|
| Cloud scheduled task | Repeated prompt tied to a repository/connectors, hosted infrastructure |
| CLI `-p` | One-shot noninteractive operation inside your own script/pipeline |
| `--bare` | Explicit, reproducible setup without normal automatic discovery |
| Agent SDK | Embed the agent engine in a TypeScript/Python application |

Cloud triggers can include schedules, HTTP, or repository events. Inspect preview limits and branch behavior before relying on them. This lesson does not authorize creating any scheduled task on your account.

`-p` normally retains discovered project setup. The course's `--bare` mode skips automatic hooks, skills, plugins, MCP, and project instructions; pass necessary configuration explicitly. It therefore changes the available safeguards as well as startup behavior.

Structured CLI output can be constrained with a JSON schema; the lesson extracts the `structured_output` field. Check both structured results and process exit status. A session ID permits later resume when supported.

## 8. GitHub Action versus managed review

Managed Code Review is a hosted review service: inspect PRs and post findings, without pushing fixes or making the human approval decision. It is different from the configurable GitHub Action, which can implement changes or run broader workflows.

The lesson uses `anthropics/claude-code-action@v1` and discusses explicit prompts, trigger phrases, authentication, allowed tools, permission mode, and a maximum-turn cap. Grant a reporting workflow read-only capabilities when that is sufficient. Scheduled action output does not automatically mean a comment was posted.

## 9. Verify unattended work

The less you watched, the more evidence you need afterward:

1. Inspect the diff and unexpected files, not only the agent's summary.
2. Run the checks appropriate to the changed behavior.
3. Confirm the tests actually ran, passed, and were not weakened.
4. Inspect JSON output and exit status for headless runs.
5. Use an independent reviewer for changes that warrant it.

Hooks can enforce execution of checks and feed failures back for repair. Passing permissions and passing tests answer different questions: authorized action versus working result.

## 10. Plugins

A plugin distributes a versioned bundle of skills, agents, hooks, MCP configuration, and other supported components. Namespacing prevents command-name collisions; it does not prevent the plugin from executing code with your privileges.

Inspect hooks, agent definitions, MCP destinations, and settings before enabling a plugin. Marketplace listing alone is not proof of trust. Hooks can stack with existing hooks rather than replace them.

The course describes conventional directories and an optional `.claude-plugin/plugin.json` manifest for metadata and namespacing. A marketplace is a source for discovery/distribution; the plugin is the installable bundle. Version it like another dependency.

## Rapid recall

- Goal = outcome; loop = recurrence; plan = approach.
- Worktree = isolated files for parallel code work.
- CLAUDE.md = persistent guidance; skill = procedure; hook = executable check.
- Imported instructions still consume context.
- Permission classifier checks actions against intent; tests check behavior.
- PreToolUse acts before execution; PostToolUse is afterward.
- Hook exit 2 can block where supported; exit 1 generally does not.
- Hosted review reports findings; a workflow action can perform broader work.
- Verify the diff, actual test output, and exit status.
- Inspect plugin code before enabling it.

## Self-test

1. You can define done more clearly than the steps. Use a goal with observable success criteria.
2. Never push to a protected branch. Enforce through a pre-tool guard and repository protections.
3. A repeated procedure includes scripts and long references. Package a lean skill with side files.
4. Auto mode allowed broken code. Add correctness checks; the permission classifier is not a test runner.
5. CI says success. Inspect the diff and actual checks rather than trusting a summary.
