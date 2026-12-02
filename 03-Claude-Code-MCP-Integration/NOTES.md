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


**Check yourself: A support assistant replies fluently but never checks the order. Is the task complete?**

<details><summary>Need a hint?</summary>

What evidence would show that the customer's actual request was fulfilled?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c03-l001"></a>
#### 001. What you will be able to do by the end

Learn the separate jobs of permission (rules controlling which actions or data can be accessed) defaults, project instructions, reusable procedures, hooks (code that runs at a named event, such as before or after a tool action) and external connections. Build a team setup that works beyond one developer's computer. Another person should be able to inspect the settings, understand the allowed actions and repeat the setup without depending on hidden local files or assumptions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Permission Modes & Human Gates

![Diagram: Permission posture, runtime checks and approval work together](../assets/illustrations/permissions.svg)

**Remember:** More autonomy does not remove the need for least privilege and verification.

**Example:** Use the actual version and environment settings when configuring permission behavior.


**Check yourself: If edits are accepted automatically, should a production credential become readable?**

<details><summary>Need a hint?</summary>

Are permission to edit and permission to read a secret the same rule?

<details><summary>Show answer and explanation</summary>


No. Read restrictions and credential boundaries must remain independently enforced.


</details>
</details>

<a id="c03-l002"></a>
#### 002. Claude Code agent loop, permission modes, settings, and where a human gate goes

The agent loop (the repeated process of choosing an action, running it and inspecting the result) gathers information, acts and checks the result. A permission (rules controlling which actions or data can be accessed) mode sets the default level of oversight; a human gate (a pause for human approval before a specific protected action) stops one specific action for approval. Match oversight to possible harm and recovery effort. Inspect the settings that actually apply instead of assuming that the nearest settings file always takes priority.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Removing routine approval prompts can also remove the stop before a destructive action. Choosing bypass mode (a mode that removes some ordinary permission prompts or checks) therefore changes risk, not just convenience. Keep access limited to the task, preserve deny rules and require action-level approval where the consequences call for it. Check the resulting behavior with harmless examples.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

Allow the intended edits and builds while protecting secrets (a private access value such as a password, API key or access token), destructive actions and live production (the live environment used for real work or real users) changes. Put approval before the protected operation runs. Check the settings file's syntax (the formatting and grammar rules a language or data format requires) and test the permissions (rules controlling which actions or data can be accessed) that actually take effect. Fewer interruptions do not by themselves make a configuration (settings controlling how a system runs) suitable for the task. Human gate means a pause for human approval before a specific protected action.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A developer wants automatic routine edits but protection for a secret file and live configuration. What layers do you set?**

<details><summary>Need a hint?</summary>

Routine convenience and protected access need separate decisions.

<details><summary>Show answer and explanation</summary>

**Answer:** Allow intended routine operations narrowly, deny secret access and destructive commands as required, and place approval before the protected live change. Test effective settings with harmless cases.

**Why:** A broad permission mode should not silently erase a sensitive boundary.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Durable Project Context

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

<a id="c03-l005"></a>
#### 005. Durable project context with CLAUDE.md, rules files, hooks, and subagents

CLAUDE.md (a Markdown file containing project guidance for Claude Code) holds short, lasting project guidance. Scoped rules apply to particular files or folders. Hooks (code that runs at a named event, such as before or after a tool action) run code at specific events. Subagents (a separate AI worker handling a limited task and returning its findings) work on limited tasks in separate contexts. Give each subagent the instructions, tools and Skill (a reusable set of task instructions and supporting files) setup it needs; do not assume that a separate worker automatically receives everything available to the main session. Context means the instructions and information available to the model for its current response.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

A long instruction file uses context (the instructions and information available to the model for its current response) and can hide the most important rules among less relevant details. Keep repeated project guidance short. Move narrow information to a reference or scoped rule. Put restrictions that must always hold into permissions (rules controlling which actions or data can be accessed) or code. Repeating a rule in prose does not make it an enforced block. CLAUDE.md means a Markdown (a plain-text document format using marks such as # for headings) file containing project guidance for Claude Code.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook (code that runs at a named event, such as before or after a tool action) can stop a protected action before it runs. Inspect the tool's input, check the actual target path and return the documented blocking result with a useful reason. Test allowed actions as well as forbidden ones. A simple text match can block too much or miss a path that reaches the protected location another way.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which hook timing can reject a forbidden path, and what should the rule inspect?**

<details><summary>Need a hint?</summary>

Can a check after execution stop the original action?

<details><summary>Show answer and explanation</summary>

**Answer:** Use the supported pre-tool event. Inspect the actual tool input and resolved target, return the documented blocking result and a useful reason, and test allowed paths too.

**Why:** Timing, correct path checks and correct blocking behavior are all required; a naive substring match is insufficient.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Packaging Workflows

![Diagram: Package instructions without machine-specific assumptions](../assets/illustrations/skills-plugins.svg)

**Remember:** Installing a bundle successfully does not prove its scripts work on another machine.

**Example:** Example: a team shares a review procedure, its scripts and required environment setup.


**Check yourself: Why is C:/Users/Alex/review.py a problem in a shared Skill?**

<details><summary>Need a hint?</summary>

Would that exact folder exist for another person on a clean machine?

<details><summary>Show answer and explanation</summary>


It refers to the author's machine. Use an appropriate project or bundle-relative location.


</details>
</details>

<a id="c03-l008"></a>
#### 008. Packaging a workflow as a plugin: skills, custom commands, and marketplace install

Skills package procedures and supporting material. Commands give users a direct way to start a procedure. Plugins (a distributable package of related capabilities, instructions or settings) distribute versioned collections of Skills, hooks (code that runs at a named event, such as before or after a tool action), agents (an AI system that chooses actions and checks their results toward a goal) and settings. A local folder and an API (an interface that lets one program request work or data from another) attachment load differently. Check how the target runtime (the environment or software that runs the code and tools) finds the procedure and whether its required files, tools and packages are available there. Workflow means an organized sequence of steps for doing a task.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A Skill (a reusable set of task instructions and supporting files) folder on your computer is not automatically available to a model API (an interface that lets one program request work or data from another) request. Use the file sources or uploaded packages supported by the target runtime (the environment or software that runs the code and tools). Check two things separately: whether the instructions loaded, and whether the tools or scripts those instructions expect can actually run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A Skill file loads in a remote runtime but its helper script is absent. Is the Skill fully usable?**

<details><summary>Need a hint?</summary>

Instructions and executable dependencies are different pieces.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Supply the helper script and required tools through supported runtime mechanisms, then verify both instruction loading and execution in that environment.

**Why:** A local folder or successful upload alone does not prove that every dependency is available.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l010"></a>
#### 010. The plugin that installed on your machine and failed on everyone else’s

A plugin (a distributable package of related capabilities, instructions or settings) can work only on its author's machine if it contains absolute local paths or depends on undeclared software. Use supported project or plugin roots, include the required files and declare setup inputs. Test a clean installation to reveal assumptions that were hidden by the author's existing environment.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

Replace paths tied to the author's machine with supported paths relative to the project or plugin (a distributable package of related capabilities, instructions or settings). Include the scripts the package references. Test from another working directory (the folder a running program treats as its current location). A settings file can have valid syntax (the formatting and grammar rules a language or data format requires) and still fail when it runs because an expected file or dependency is missing.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A plugin uses a private absolute path. What should you change and test?**

<details><summary>Need a hint?</summary>

What must remain valid when the author's home folder is gone?

<details><summary>Show answer and explanation</summary>

**Answer:** Include the required file in the bundle, refer to it with a supported project/plugin-relative path, declare dependencies and test from a fresh working directory.

**Why:** Valid configuration syntax cannot compensate for a missing file or machine-specific location.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### MCP Servers

![Diagram: MCP connects an application to reusable capabilities](../assets/illustrations/mcp-architecture.svg)

**Remember:** MCP standardizes the connection; the application still owns authorization and orchestration.

**Example:** Model reasoning happens through the host; an MCP server is not automatically a model.


**Check yourself: Does connecting an MCP server automatically authorize every exposed write tool?**

<details><summary>Need a hint?</summary>

Does establishing a connection settle permission for a specific action?

<details><summary>Show answer and explanation</summary>


No. The host and server must enforce the intended access and action rules.


</details>
</details>

<a id="c03-l012"></a>
#### 012. Building and configuring an MCP server: transport, scope, and the GitHub server

MCP (Model Context Protocol, a shared way for applications to connect to tools and data) lets a server (software that offers operations or information to connected clients) offer tools, resources (in MCP, data the application can read as context) and prompts to an application. Choose how to connect—through a local subprocess (a separate program started and managed by another program) or a hosted HTTP (the communication protocol commonly used by websites and web APIs) service—separately from who receives the configuration (settings controlling how a system runs). Settings may be personal, shared with a project or managed by an organization. Shared files should describe the connection without containing secret (a private access value such as a password, API key or access token) credentials (keys or other proofs used to establish identity or access). Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

If a key is exposed, revoke (withdraw a credential's validity or permission) or rotate (replace an exposed key and disable the old one) it and check whether it also appeared in logs or earlier versions of files. Supply future secrets (a private access value such as a password, API key or access token) through an appropriate protected mechanism. Deleting the key from the newest file does not remove the earlier disclosure or make the exposed credential (a key or other proof used to establish identity or access) safe to keep using. API key means a secret value an application presents to access a service. Configuration means settings controlling how a system runs.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

A personal local database may fit a local process with personal settings. A team service may fit hosted HTTP (the communication protocol commonly used by websites and web APIs) with shared project settings. An organization-wide required service may need managed settings. Connection method and configuration (settings controlling how a system runs) audience are different decisions. Match both to the situation instead of treating 'local' as a complete access policy. Transport means the communication channel carrying protocol (agreed rules for how systems exchange messages) messages. Deployment means putting a version of an application into an environment where it will run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Separate transport and configuration scope for a personal local database and a hosted team search service.**

<details><summary>Need a hint?</summary>

Where messages travel is separate from who receives the settings.

<details><summary>Show answer and explanation</summary>

**Answer:** A local subprocess may fit the personal database with personal configuration. HTTP may fit hosted team search with project-shared configuration. Apply actual service permissions separately.

**Why:** Neither a local process nor shared settings automatically grants or restricts every operation.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Enterprise Integration

![Diagram: Keep identity and credentials separate from shared configuration](../assets/illustrations/auth-secrets.svg)

**Remember:** If a key was exposed, rotate it. Deleting the current text does not erase repository history.

**Example:** Use the service-supported authentication method and least privilege for the deployment.


**Check yourself: OAuth works in staging but not production. What environment-specific detail might differ?**

<details><summary>Need a hint?</summary>

Compare the exact production registration and token expectations with staging.

<details><summary>Show answer and explanation</summary>


Check the exact registered production redirect URI, app configuration and token/audience expectations.


</details>
</details>

<a id="c03-l015"></a>
#### 015. Connecting Claude to enterprise systems and authenticating it securely

Decide whether a connection acts as the user or as a service identity (an account or identity representing an application rather than an individual person). Give that identity only the access the task needs. Keep secrets (a private access value such as a password, API key or access token) separate, record appropriate activity and respect data-processing restrictions. Having a connector (an integration that gives an application supported access to another service) to a service does not authorize (check whether the caller may perform the action) sending its information somewhere else or making an unrelated change. Authentication means checking who the caller is.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

A connection that works in staging (a test environment used to check a release before live use) can fail in production (the live environment used for real work or real users) because the registered redirect (sending the browser to another address, often as part of sign-in), client identity, scopes or credentials (keys or other proofs used to establish identity or access) differ. Compare those settings with the observed failure. A successful test login does not prove the live setup is correct. Do not solve an unexplained authentication (checking who a caller is) problem by granting much broader permissions (rules controlling which actions or data can be accessed). OAuth means a system for granting an application limited access without sharing the user's password.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

Locate the failed step: login, token (a small piece of text or other input processed by a model) exchange, token validation or the service's permission (rules controlling which actions or data can be accessed) check. Then check the relevant redirect (sending the browser to another address, often as part of sign-in), intended token audience (for an access token, the service the token is intended for), expiry (the time after which a credential or token is no longer valid), scope or revoked (disabled so it no longer grants access) credential (a key or other proof used to establish identity or access). Fix the observed cause. Avoid unrelated permission changes that hide the error while creating wider access than the task requires. Authentication means checking who a caller is. Trace means a linked record of steps, messages and results in one run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. OAuth works in staging but a production call fails. Should you grant every permission to fix it?**

<details><summary>Need a hint?</summary>

Locate the failed step before changing access.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Inspect login, token exchange, token validity and service authorization. Check the exact production redirect, client configuration, audience, expiry and needed scope against the observed error.

**Why:** An authentication fault and an authorization fault need different repairs. Broader access may hide the cause and introduce risk.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Cumulative Integration Task

![Diagram: Find the first broken contract](../assets/illustrations/debug-trace.svg)

**Remember:** The last visible error may be far from the step that first corrupted the state.

**Example:** Example: a prompt returns total_due while the application reads amount_due.


**Check yourself: Unit tests pass but the UI fails after parsing a result. Where do you inspect first?**

<details><summary>Need a hint?</summary>

Find the first handoff where the actual value no longer matches what the next component expects.

<details><summary>Show answer and explanation</summary>


Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.


</details>
</details>

<a id="c03-l018"></a>
#### 018. Cumulative integration task: checkpoint

Check permission (rules controlling which actions or data can be accessed) settings, package paths and the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) secret (a private access value such as a password, API key or access token) configuration (settings controlling how a system runs) separately. Explain how each mistake changes what the running application can do. Naming a suspicious file is not enough: show the incorrect behavior, its cause and the check that will establish whether the fix worked.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Find the three defects: broad permission bypass, an author-only script path and an inline shared credential.**

<details><summary>Need a hint?</summary>

Consider access, portability and secret handling separately.

<details><summary>Show answer and explanation</summary>

**Answer:** The permission default removes needed oversight; the path fails on other machines; the credential can be disclosed. Narrow access and approval, package a portable path, and replace the exposed credential with an appropriate secret reference.

**Why:** Explain each runtime effect and verify each fix rather than naming only the files.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l019"></a>
#### 019. Cumulative integration task: assembly

Build the smallest configuration (settings controlling how a system runs) that permits the intended work, finds shared package files and supplies secrets (a private access value such as a password, API key or access token) safely. Check syntax (the formatting and grammar rules a language or data format requires), try a harmless connection and test that protected actions remain blocked. A successful connection alone does not prove that file paths, access restrictions and secret handling are all correct.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What proves a corrected integration setup beyond a successful connection?**

<details><summary>Need a hint?</summary>

Can the intended work run while protected work remains blocked?

<details><summary>Show answer and explanation</summary>

**Answer:** Check syntax, package files and secret injection; run a harmless intended task; test denied paths and actions; inspect the actual result and relevant logs without exposing secrets.

**Why:** Connectivity is one test, not proof of portability, permissions or correct output.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

### Key Takeaways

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

<a id="c03-l020"></a>
#### 020. Seven key takeaways

Match oversight to risk. Keep instructions focused, enforce hard rules, separate delegated (deciding which work to give AI, keep yourself or do together) work, package portable (able to work in another intended environment without machine-specific changes) procedures, choose MCP (Model Context Protocol, a shared way for applications to connect to tools and data) connection method and configuration (settings controlling how a system runs) scope separately, and limit service identity (an account or identity representing an application rather than an individual person) access. Inspect the resulting environment and test its behavior. The intent written in a settings file is not proof that those settings took effect.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

A mode sets default oversight. A gate asks approval for one action. A hook (code that runs at a named event, such as before or after a tool action) runs code at an event. A Skill supplies a reusable procedure. A plugin (a distributable package of related capabilities, instructions or settings) distributes related components. MCP (Model Context Protocol, a shared way for applications to connect to tools and data) is a shared connection protocol (agreed rules for how systems exchange messages). OAuth (a system for granting an application limited access without sharing the user's password) supports delegated (deciding which work to give AI, keep yourself or do together) authorization (checking whether a caller may perform a particular action). Scope describes where settings or access apply; the exact meaning depends on which kind of scope the lesson discusses.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

