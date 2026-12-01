# Claude Code, MCP & Integration — Study Notes

Source: Anthropic Academy Skilljar, Developer Module 3 (22 screens, 142 minutes).

## What this module teaches

Make a working Claude integration safe to run from a terminal, durable across sessions, portable for teammates, and safe to connect to real systems.

The six outcomes are:

1. Use the explore → plan → code loop and choose a permission mode that matches risk.
2. Treat AI code review as findings to verify, with a human gate where mistakes are costly.
3. Configure durable context with `CLAUDE.md`, rules files, hooks, and subagents.
4. Package workflows as Skills, custom commands, or plugins.
5. Build/configure MCP servers with the right transport, scope, and secret handling.
6. Connect enterprise systems with auditable authentication and deployment controls.

## 1. Claude Code workflow and permission modes

Claude Code first explores the codebase, then proposes a plan, then edits/runs changes after approval. Plan mode keeps the session read-only and is useful for unfamiliar or high-stakes work.

Permission modes are risk decisions, not merely speed settings:

- `default`: reads are allowed; edits and shell commands prompt. Safest baseline.
- `acceptEdits`: edits are auto-approved, but commands still need review depending on the command/classifier.
- `plan`: exploration only until released.
- `auto`: classifier-gated automation; fewer prompts while retaining protections.
- `dontAsk`: suppresses normal prompts; use carefully.
- `bypassPermissions`: removes confirmation prompts and the protected-path guard. It can let a broad pattern or script touch unintended files.

A deny rule wins over an allow rule. Enterprise-managed deny rules cannot be overridden by project or user settings.

Settings scopes:

- User: `~/.claude/settings.json` — all projects on the machine.
- Project: `.claude/settings.json` — committed team rules.
- Local project: `.claude/settings.local.json` — personal, git-ignored overrides.
- Enterprise: `managed-settings.json` — administrator-controlled, highest priority.

Human gates belong before actions that are destructive, hard to undo, outside the expected working directory, security-sensitive, or able to affect production. The agent’s own review does not replace a human review before sensitive code merges.

## 2. Durable project context

- `CLAUDE.md`: always-loaded project memory. Keep only rules that change current behavior: commands, conventions, testing, restrictions, and framework decisions.
- Rules files: path-scoped guidance, usually under `.claude/rules`, so irrelevant instructions do not load everywhere. Without path scoping they behave like persistent context.
- Hooks: deterministic lifecycle enforcement (`PreToolUse`, `PostToolUse`, etc.). A hook can inspect a tool call and exit with code 2 to block it. Use hooks for hard guardrails and audit logging.
- Subagents: isolated delegated work that returns a summary instead of flooding the main context. Explore and Plan built-ins do not automatically load `CLAUDE.md` or git state; use a general-purpose/custom subagent when project rules matter. Custom subagents also need skills explicitly listed in their front matter.

Keep `CLAUDE.md` small. A very large file dilutes the one restriction that matters. Move path-specific rules to rules files and historical notes to reference docs.

## 3. Skills, custom commands, and plugins

A Skill is a portable `SKILL.md` in `.claude/skills`. Its description is the matching criterion for automatic loading; write a precise description of when it applies.

Runtime differences:

- Claude Code: discovers filesystem Skills and runs them in the terminal under permission/deny rules.
- Messages API: use the code-execution and Skills beta headers; do not assume local files or local tools exist.
- Agent SDK: explicitly configure filesystem sources with `settingSources`; do not rely on an assumed default.
- Anthropic managed agents: define the agent resource, use the managed-agents beta header, and write the Skill without local-machine assumptions.

Current Claude Code recommends Skills for both automatic and explicit use (`/skill-name`). `disable-model-invocation: true` makes a workflow explicit-only. Legacy `.claude/commands` still works. Plugin commands are namespaced, e.g. `/payments:run-tests`.

A plugin is a versioned, installable bundle of Skills, hooks, subagents, settings, and MCP servers. Use it when a setup must be shared and kept consistent across a team. Do not hard-code author-machine paths. Use `$CLAUDE_PROJECT_DIR` for project scripts and `${CLAUDE_PLUGIN_ROOT}` for scripts bundled inside a plugin. Document and validate required environment variables, and test installation on a clean machine.

A plugin’s local deny rules/hooks do not magically carry over unless explicitly included in the bundle.

## 4. MCP servers

MCP separates reusable integrations from individual applications. An MCP server exposes:

- Tools: callable actions.
- Resources: read-only data fetched by address and placed into context.
- Prompts: reusable prompt templates with arguments.

Transport and scope are separate decisions:

- `stdio`: process runs on the local machine; use for personal local tools.
- HTTP: remote/shared service; use for team or enterprise servers.
- Local scope: personal configuration.
- Project scope: shared through `.mcp.json`.
- Enterprise scope: administrator-managed settings.

Decision table:

| Scenario | Transport + scope |
|---|---|
| Local SQLite tool used only by you | `stdio` + Local |
| Team code-search service hosted remotely | HTTP + Project (`.mcp.json`) |
| One-week personal experiment | `stdio` or HTTP + Local |
| Organization-wide security scanner | HTTP + Enterprise (managed settings) |

Secrets never belong inline in committed `.mcp.json`. Use environment variables, for example:

```json
"Authorization": "Bearer ${WAREHOUSE_MCP_TOKEN}"
```

If an API key was committed, treat it as compromised, rotate it, and remember that editing the later file does not erase repository history. Pair a CLAUDE.md convention with a `PreToolUse` hook that blocks inline credential-looking values.

GitHub-style service credentials use an environment-backed personal access token. OAuth is appropriate when authorization is tied to the individual user (for example, a browser sign-in to a SaaS service).

## 5. Enterprise integration

A production integration must answer: whose identity is used, what data is accessed and where it is processed, how access is logged, and who can lock the configuration.

Patterns:

- Remote service with user identity: OAuth; provider issues/stores the token.
- Remote service with service identity: API key in an environment variable; never commit it.
- Local filesystem/database: filesystem permissions and deny rules; usually no credential.
- Audit: `PostToolUse` hook logs tool calls and parameters.
- Configuration lock: enterprise-managed settings.
- Data residency: region-specific endpoint and deployment controls.

OAuth redirect URIs are registered per host and often per environment. A staging success does not prove production is configured. Add production redirect URIs and check whether separate staging/production OAuth app registrations are required.

For legacy modernization, start with three questions:

1. What is the blast radius and what downstream systems depend on the code?
2. Is every tool call audited?
3. Who approves each phase before the next begins?

## 6. Checkpoint answer guidance

These are study answers, not submitted to Skilljar:

- Checkpoint 1: choose the allow/deny settings piece that permits the intended npm command while denying destructive shell commands, plus the explicit deny for reading `.env.production`; place a human gate before the production deployment configuration write.
- Checkpoint 2: `PreToolUse` plus a script that reads the tool call, blocks `.env.production`, writes the reason to stderr, and exits 2.
- Checkpoint 3: Claude Code → `.claude/skills/SKILL.md` with matching description; Messages API → code-execution/Skills beta headers and no local assumptions; Agent SDK → explicit `settingSources`; managed agents → agent resource plus managed-agents beta header and no local assumptions.
- Checkpoint 4: defect is the author’s absolute path; fix it with `$CLAUDE_PROJECT_DIR` (or the plugin root variable for bundled files).
- Checkpoint 5: local SQLite = `stdio + Local`; team remote code search = `HTTP + Project`; personal experiment = `stdio or HTTP + Local`; organization-wide scanner = `HTTP + Enterprise`.
- Checkpoint 6: rotate the rejected key, move it out of the credentials file, inject it as an environment variable in CI, and reference the variable from MCP configuration.
- Cumulative task: remove `bypassPermissions` as the default, keep a deny for `.env.production` and destructive commands; replace the skill’s absolute path with a project/plugin-relative variable; replace the inline MCP token with an environment-variable reference.

## 7. Fast revision cards

- **Mode** = default risk posture for a session.
- **Gate** = one high-cost action that must stop for a person.
- **CLAUDE.md** = always-on project memory.
- **Rules file** = scoped guidance.
- **Hook** = deterministic enforcement/audit.
- **Subagent** = isolated task context.
- **Skill** = on-demand portable workflow.
- **Plugin** = versioned shareable bundle.
- **stdio** = local process; **HTTP** = remote/shared service.
- **OAuth** = user identity; **env-backed API key** = service identity.
- **Never commit secrets.** Rotation does not remove historical exposure.

## Current course state

All 22 lesson screens were read. The final screen shows the module completion page, but its `Finish` control was not activated because it records completion under the signed-in Skilljar account. Checkpoints were skipped rather than submitted; the page showed 0 of 8 checkpoints passed and 59% progress at the final screen.
