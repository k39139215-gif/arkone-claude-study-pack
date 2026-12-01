# 03. Claude Code, MCP & Integration

21 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the live ArkOne outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers. Earlier expanded integration notes describe a 22-screen version and unfinished checkpoints; that is not identical to the current 21-screen ArkOne outline.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

## Expanded reference notes

- [claude-code-mcp-integration-notes.md](../Reference-notes/claude-code-mcp-integration-notes.md)
- [claude-code-in-action-study-notes.md](../Reference-notes/claude-code-in-action-study-notes.md)
- [claude-mcp-study-notes.md](../Reference-notes/claude-mcp-study-notes.md)

## Lesson-by-lesson revision

### Module Introduction

![Diagram: From a request to a verified result](../assets/illustrations/learning-map.svg)

**Remember:** The task is complete when the result meets the goal, not when a model stops writing.

**Example:** Example: answer a customer question using the correct order record.

<details><summary>Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?</summary>

No. If the request needs an order lookup, fluent text is not the required evidence.

</details>

<a id="c03-l001"></a>
#### 001. What you will be able to do by the end

Separate permission defaults, project guidance, reusable procedures, lifecycle enforcement and external integrations. Configure a team environment whose behavior is portable and inspectable rather than dependent on one developer's machine.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Permission Modes & Human Gates

![Diagram: Permission posture, runtime checks and approval work together](../assets/illustrations/permissions.svg)

**Remember:** More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.

<details><summary>Check yourself: If edits are accepted automatically, should a production credential become readable?</summary>

No. Read restrictions and credential boundaries must remain independently enforced.

</details>

<a id="c03-l002"></a>
#### 002. Claude Code agent loop, permission modes, settings, and where a human gate goes

The loop gathers context, acts and verifies. Permission mode sets the default posture; a gate stops a particular consequential action. Match oversight to harm and recovery cost, and inspect the effective settings instead of assuming the nearest configuration wins.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Removing routine prompts may also remove the stop before destructive behavior. Broad bypass is a risk decision. Keep scoped access, deny rules and action-level approval where consequences justify them.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

Allow intended edits/builds, protect secrets and destructive operations, and gate production changes before execution. Validate configuration syntax and effective behavior with safe examples. A fast configuration is not automatically an appropriate one.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Durable Project Context

![Diagram: Put each kind of guidance on the right surface](../assets/illustrations/durable-context.svg)

**Remember:** Guidance suggests behavior; an enforced check can block behavior.

**Example:** Example: project commands in CLAUDE.md; review procedure in a Skill; path denial in a guard.

<details><summary>Check yourself: Where does an always-enforced production-path restriction belong?</summary>

In an actual permission/runtime guard such as a correctly implemented blocking hook, not only prose.

</details>

<a id="c03-l005"></a>
#### 005. Durable project context with CLAUDE.md, rules files, hooks, and subagents

CLAUDE.md gives concise persistent conventions. Scoped rules apply to relevant paths. Hooks enforce code checks at lifecycle points. Subagents perform bounded work in separate contexts; explicitly provide their needed instructions, tools and skill configuration.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

Long instruction files consume context and obscure critical requirements. Keep recurring conventions concise, move narrow material to references or scoped rules, and implement hard restrictions in code. Repeated text is not stronger enforcement.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook can reject a protected action before it executes. Inspect tool input, validate paths and return the prescribed blocking result with a useful reason. Test legitimate operations too; naive path matching can be overbroad or bypassed accidentally.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Packaging Workflows

![Diagram: Package instructions without machine-specific assumptions](../assets/illustrations/skills-plugins.svg)

**Remember:** Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.

<details><summary>Check yourself: Why is C:/Users/Alex/review.py a problem in a shared Skill?</summary>

It refers to the author's machine. Use an appropriate project or bundle-relative location.

</details>

<a id="c03-l008"></a>
#### 008. Packaging a workflow as a plugin: skills, custom commands, and marketplace install

Skills package task instructions; commands expose explicit entry points; plugins distribute versioned bundles of skills, hooks, agents and configuration. Filesystem discovery differs from API/runtime attachment. Confirm how each destination loads the procedure and its dependencies.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A local skill folder is not automatically accessible to an API request. Configure supported filesystem sources or uploaded packages for the target runtime. Verify both instruction loading and availability of the tools/scripts the skill expects.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l010"></a>
#### 010. The plugin that installed on your machine and failed on everyone else’s

Hardcoded local paths and undeclared dependencies make a package nonportable. Use documented project/plugin roots, include assets and declare inputs. A clean installation reveals assumptions hidden in the author's environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

Replace author-specific absolute paths with supported project/plugin-relative references. Include scripts and validate from another working directory. A syntactically valid definition can still fail at runtime if its assets are absent.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### MCP Servers

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.

<details><summary>Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?</summary>

No. The host and server must enforce the intended access and action rules.

</details>

<a id="c03-l012"></a>
#### 012. Building and configuring an MCP server: transport, scope, and the GitHub server

MCP exposes tools, resources and prompts. Choose local subprocess versus hosted HTTP transport separately from personal, project or managed configuration scope. Shared configuration should describe the connection without committing secrets.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

Revoke/rotate exposed credentials, inject future secrets through an appropriate mechanism and assess history/log exposure. Removing a key from the newest file does not erase the earlier disclosure.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

A personal local database fits a local process and personal scope. A hosted team service fits HTTP with shared project configuration. Organization-wide mandatory services may require managed settings. Transport location and configuration audience are separate choices.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Enterprise Integration

![Diagram: Keep identity and credentials separate from shared configuration](../assets/illustrations/auth-secrets.svg)

**Remember:** If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.

<details><summary>Check yourself: OAuth works in staging but not production. What environment-specific detail might differ?</summary>

Check the exact registered production redirect URI, app configuration and token/audience expectations.

</details>

<a id="c03-l015"></a>
#### 015. Connecting Claude to enterprise systems and authenticating it securely

Decide whether calls use user or service identity. Grant minimum privileges, separate secrets, log appropriate activity and honor data-processing constraints. Connector availability does not grant authority to transmit its data to another destination.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

Compare production redirect registration, client identity, scopes and credentials. Environments often differ. A successful staging authorization does not validate production wiring or justify expanding permissions broadly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

Locate whether login, token exchange, token validation or service authorization failed. Repair the specific redirect, audience, expiry, scope or revoked-key issue. Avoid permission changes unrelated to the observed failure.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Cumulative Integration Task

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.

<details><summary>Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?</summary>

Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.

</details>

<a id="c03-l018"></a>
#### 018. Cumulative integration task: checkpoint

Examine permission settings, package paths and MCP secret configuration independently. Explain the runtime effect of each defect instead of just identifying its filename.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l019"></a>
#### 019. Cumulative integration task: assembly

Build the smallest configuration that permits intended work, finds portable assets and injects secrets safely. Validate syntax, test a harmless connection and confirm protected actions remain blocked.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Key Takeaways

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c03-l020"></a>
#### 020. Seven key takeaways

Match oversight to risk, keep guidance focused, enforce hard rules, isolate delegated work, package portable procedures, choose MCP transport/scope separately and use scoped enterprise identity. Verify the resulting environment rather than trusting configuration intent.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

Mode: default oversight. Gate: approval for a specific action. Hook: lifecycle code. Skill: reusable procedure. Plugin: distributable bundle. MCP: integration protocol. OAuth: delegated authorization. Scope: where configuration/access applies.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

