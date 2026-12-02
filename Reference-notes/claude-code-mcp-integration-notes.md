# Claude Code, MCP & Integration — Study Notes

Source: Anthropic Academy Skilljar, Developer Module 3 (22 screens, 142 minutes).

## What this module teaches

Make a working Claude integration safe to run from a terminal, durable across sessions, portable (able to work in another intended environment without machine-specific changes) for teammates, and safe to connect to real systems.

The six outcomes are:

1. Use the explore → plan → code loop and choose a permission (rules controlling which actions or data can be accessed) mode that matches risk.
2. Treat AI code review as findings to verify, with a human gate (a pause for human approval before a specific protected action) where mistakes are costly.
3. Configure durable context (the instructions and information available to the model for its current response) with `CLAUDE.md`, rules files, hooks (code that runs at a named event, such as before or after a tool action), and subagents (a separate AI worker handling a limited task and returning its findings).
4. Package workflows (an organized sequence of steps for doing a task) as Skills (a reusable set of task instructions and supporting files), custom commands, or plugins (a distributable package of related capabilities, instructions or settings).
5. Build/configure MCP (Model Context Protocol, a shared way for applications to connect to tools and data) servers (software that offers operations or information to connected clients) with the right transport (the communication channel carrying protocol messages), scope, and secret (a private access value such as a password, API key or access token) handling.
6. Connect enterprise systems with auditable authentication (checking who a caller is) and deployment (putting a version of an application into an environment where it will run) controls.

## 1. Claude Code workflow and permission modes

Claude Code first explores the codebase (the collection of source files making up a software project), then proposes a plan, then edits/runs changes after approval. Plan mode keeps the session read-only and is useful for unfamiliar or high-stakes work.

Permission (rules controlling which actions or data can be accessed) modes are risk decisions, not merely speed settings:

- `default`: reads are allowed; edits and shell commands prompt. Safest baseline (the starting result used to judge whether a later change helped).
- `acceptEdits`: edits are auto-approved, but commands still need review depending on the command/classifier.
- `plan`: exploration only until released.
- `auto`: classifier (a system that puts an input into an allowed category)-gated automation (having AI or software carry out a specified task); fewer prompts while retaining protections.
- `dontAsk`: suppresses normal prompts; use carefully.
- `bypassPermissions`: removes confirmation prompts and the protected-path guard. It can let a broad pattern or script touch unintended files.

A deny rule wins over an allow rule. Enterprise-managed deny rules cannot be overridden by project or user settings.

Settings scopes:

- User: `~/.claude/settings.json` — all projects on the machine.
- Project: `.claude/settings.json` — committed team rules.
- Local project: `.claude/settings.local.json` — personal, git-ignored overrides.
- Enterprise: `managed-settings.json` — administrator-controlled, highest priority.

Human gates (a pause for human approval before a specific protected action) belong before actions that are destructive, hard to undo, outside the expected working directory (the folder a running program treats as its current location), security-sensitive, or able to affect production (the live environment used for real work or real users). The agent (an AI system that chooses actions and checks their results toward a goal)’s own review does not replace a human review before sensitive code merges.

## 2. Durable project context

- `CLAUDE.md`: always-loaded project memory. Keep only rules that change current behavior: commands, conventions, testing, restrictions, and framework decisions.
- Rules files: path-scoped guidance, usually under `.claude/rules`, so irrelevant instructions do not load everywhere. Without path scoping they behave like persistent context (the instructions and information available to the model for its current response).
- Hooks: deterministic (following a fixed rule rather than relying on a model's varying judgment) lifecycle (the stages in a process, such as setup, operation, updates and shutdown) enforcement (`PreToolUse`, `PostToolUse`, etc.). A hook can inspect a tool call and exit with code 2 to block it. Use hooks for hard guardrails and audit logging (a record of actions used to review who did what and when).
- Subagents: isolated delegated (deciding which work to give AI, keep yourself or do together) work that returns a summary instead of flooding the main context. Explore and Plan built-ins do not automatically load `CLAUDE.md` or git state; use a general-purpose/custom subagent when project rules matter. Custom subagents also need skills explicitly listed in their front matter.

Keep `CLAUDE.md` small. A very large file dilutes the one restriction that matters. Move path-specific rules to rules files and historical notes to reference docs.

## 3. Skills, custom commands, and plugins

A Skill (a reusable set of task instructions and supporting files) is a portable (able to work in another intended environment without machine-specific changes) `SKILL.md` in `.claude/skills`. Its description is the matching criterion for automatic loading; write a precise description of when it applies.

Runtime (the environment or software that runs the code and tools) differences:

- Claude Code: discovers filesystem Skills and runs them in the terminal under permission (rules controlling which actions or data can be accessed)/deny rules.
- Messages API: use the code-execution and Skills beta headers; do not assume local files or local tools exist.
- Agent (an AI system that chooses actions and checks their results toward a goal) SDK: explicitly configure filesystem sources with `settingSources`; do not rely on an assumed default.
- Anthropic managed agents: define the agent resource, use the managed-agents beta header, and write the Skill without local-machine assumptions.

Current Claude Code recommends Skills for both automatic and explicit use (`/skill-name`). `disable-model-invocation: true` makes a workflow (an organized sequence of steps for doing a task) explicit-only. Legacy `.claude/commands` still works. Plugin (a distributable package of related capabilities, instructions or settings) commands are namespaced, e.g. `/payments:run-tests`.

A plugin is a versioned, installable bundle of Skills, hooks (code that runs at a named event, such as before or after a tool action), subagents (a separate AI worker handling a limited task and returning its findings), settings, and MCP (Model Context Protocol, a shared way for applications to connect to tools and data) servers (software that offers operations or information to connected clients). Use it when a setup must be shared and kept consistent across a team. Do not hard-code author-machine paths. Use `$CLAUDE_PROJECT_DIR` for project scripts and `${CLAUDE_PLUGIN_ROOT}` for scripts bundled inside a plugin. Document and validate required environment variables, and test installation on a clean machine.

A plugin’s local deny rules/hooks do not magically carry over unless explicitly included in the bundle.

## 4. MCP servers

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) separates reusable integrations from individual applications. An MCP server (software that offers operations or information to connected clients) exposes:

- Tools: callable actions.
- Resources: read-only data fetched by address and placed into context (the instructions and information available to the model for its current response).
- Prompts: reusable prompt templates (a reusable starting structure filled with task-specific values) with arguments (input values passed to a function, tool or message template).

Transport (the communication channel carrying protocol messages) and scope are separate decisions:

- `stdio`: process runs on the local machine; use for personal local tools.
- HTTP: remote/shared service; use for team or enterprise servers.
- Local scope: personal configuration (settings controlling how a system runs).
- Project scope: shared through `.mcp.json`.
- Enterprise scope: administrator-managed settings.

Decision table:

| Scenario | Transport + scope |
|---|---|
| Local SQLite tool used only by you | `stdio` + Local |
| Team code-search service hosted remotely | HTTP + Project (`.mcp.json`) |
| One-week personal experiment | `stdio` or HTTP + Local |
| Organization-wide security scanner | HTTP + Enterprise (managed settings) |

Secrets (a private access value such as a password, API key or access token) never belong inline (data included directly in a request rather than referred to through a separate stored file) in committed `.mcp.json`. Use environment variables, for example:

```json
"Authorization": "Bearer ${WAREHOUSE_MCP_TOKEN}"
```

If an API key (a secret value an application presents to access a service) was committed, treat it as compromised, rotate (replace an exposed key and disable the old one) it, and remember that editing the later file does not erase repository (a stored software or document project and its recorded history) history. Pair a CLAUDE.md (a Markdown file containing project guidance for Claude Code) convention with a `PreToolUse` hook (code that runs at a named event, such as before or after a tool action) that blocks inline credential (a key or other proof used to establish identity or access)-looking values.

GitHub-style service credentials use an environment-backed personal access token (a value presented to a service to represent a granted access right). OAuth (a system for granting an application limited access without sharing the user's password) is appropriate when authorization (checking whether a caller may perform a particular action) is tied to the individual user (for example, a browser sign-in to a SaaS service).

## 5. Enterprise integration

A production (the live environment used for real work or real users) integration must answer: whose identity is used, what data is accessed and where it is processed, how access is logged, and who can lock the configuration (settings controlling how a system runs).

Patterns:

- Remote service with user identity: OAuth (a system for granting an application limited access without sharing the user's password); provider issues/stores the token (a small piece of text or other input processed by a model).
- Remote service with service identity: API key (a secret value an application presents to access a service) in an environment variable; never commit (a saved version-control record of a set of changes) it.
- Local filesystem/database: filesystem permissions (rules controlling which actions or data can be accessed) and deny rules; usually no credential (a key or other proof used to establish identity or access).
- Audit: `PostToolUse` hook (code that runs at a named event, such as before or after a tool action) logs tool calls and parameters (input values passed to a function, tool or message template).
- Configuration lock: enterprise-managed settings.
- Data residency: region-specific endpoint (the service address to which a program sends a request) and deployment (putting a version of an application into an environment where it will run) controls.

OAuth redirect (sending the browser to another address, often as part of sign-in) URIs (identifiers for resources; they need not be public web addresses) are registered per host and often per environment. A staging (a test environment used to check a release before live use) success does not prove production is configured. Add production redirect URIs and check whether separate staging/production OAuth app registrations are required.

For legacy modernization, start with three questions:

1. What is the blast radius and what downstream systems depend on the code?
2. Is every tool call audited?
3. Who approves each phase before the next begins?

## 6. Checkpoint answer guidance

Try each recall prompt before opening its hint. Saved historical course examples retain their original source/version limits.

**1. Study checkpoint 1: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Separate allowed routine operations, explicit denials and the approval before a protected write.

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 1: choose the allow/deny settings piece that permits the intended npm command while denying destructive shell commands, plus the explicit deny for reading .env.production ; place a human gate (a pause for human approval before a specific protected action) before the production (the live environment used for real work or real users) deployment (putting a version of an application into an environment where it will run) configuration (settings controlling how a system runs) write.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**2. Study checkpoint 2: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Which lifecycle event occurs before the tool can touch the protected file?

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 2: PreToolUse plus a script that reads the tool call, blocks .env.production , writes the reason to stderr, and exits 2.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**3. Study checkpoint 3: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Where does each runtime obtain its instructions and required files?

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 3: Claude Code → .claude/skills/SKILL.md with matching description; Messages API (an interface that lets one program request work or data from another) → code-execution/Skills beta headers and no local assumptions; Agent (an AI system that chooses actions and checks their results toward a goal) SDK (a package of ready-made programming helpers for working with a service) → explicit settingSources ; managed agents (an agent using execution or session infrastructure operated by a provider) → agent resource plus managed-agents beta header and no local assumptions.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**4. Study checkpoint 4: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Would the absolute path exist on a teammate's clean machine?

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 4: defect is the author’s absolute path (a complete file location starting from a filesystem root) ; fix it with $CLAUDE_PROJECT_DIR (or the plugin (a distributable package of related capabilities, instructions or settings) root variable for bundled files).

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**5. Study checkpoint 5: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Choose the connection method separately from who inherits its settings.

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 5: local SQLite = stdio + Local ; team remote code search = HTTP + Project ; personal experiment = stdio or HTTP + Local ; organization-wide scanner = HTTP + Enterprise .

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**6. Study checkpoint 6: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

A rejected or exposed secret needs a credential repair, not broader permissions.

<details><summary>Show answer and explanation</summary>

**Answer:** Checkpoint 6: rotate (replace an exposed key and disable the old one) the rejected key, move it out of the credentials (keys or other proofs used to establish identity or access) file, inject it as an environment variable in CI, and reference the variable from MCP (Model Context Protocol, a shared way for applications to connect to tools and data) configuration.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**7. Study checkpoint 7: explain the approach before revealing the saved course-example guidance.**

<details><summary>Need a hint?</summary>

Look independently at permission defaults, portable paths and secret storage.

<details><summary>Show answer and explanation</summary>

**Answer:** Cumulative task: remove bypassPermissions as the default, keep a deny for .env.production and destructive commands; replace the skill’s absolute path with a project/plugin-relative variable; replace the inline (data included directly in a request rather than referred to through a separate stored file) MCP token (a small piece of text or other input processed by a model) with an environment-variable reference.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>
## 7. Fast revision cards

- **Mode** = default risk posture for a session.
- **Gate** = one high-cost action that must stop for a person.
- **CLAUDE.md (a Markdown file containing project guidance for Claude Code)** = always-on project memory.
- **Rules file** = scoped guidance.
- **Hook (code that runs at a named event, such as before or after a tool action)** = deterministic (following a fixed rule rather than relying on a model's varying judgment) enforcement/audit.
- **Subagent (a separate AI worker handling a limited task and returning its findings)** = isolated task context (the instructions and information available to the model for its current response).
- **Skill (a reusable set of task instructions and supporting files)** = on-demand portable (able to work in another intended environment without machine-specific changes) workflow (an organized sequence of steps for doing a task).
- **Plugin (a distributable package of related capabilities, instructions or settings)** = versioned shareable bundle.
- **stdio (communication through a program's standard input and standard output streams)** = local process; **HTTP (the communication protocol commonly used by websites and web APIs)** = remote/shared service.
- **OAuth (a system for granting an application limited access without sharing the user's password)** = user identity; **env-backed API key (a secret value an application presents to access a service)** = service identity (an account or identity representing an application rather than an individual person).
- **Never commit (a saved version-control record of a set of changes) secrets (a private access value such as a password, API key or access token).** Rotation (replace a secret credential and retire the old one) does not remove historical exposure.

## Current course state

All 22 lesson screens were read. The final screen shows the module completion page, but its `Finish` control was not activated because it records completion under the signed-in Skilljar account. Checkpoints were skipped rather than submitted; the page showed 0 of 8 checkpoints passed and 59% progress at the final screen.
