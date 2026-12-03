# 03. Claude Code, MCP & Integration

21 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers. Earlier expanded integration notes describe a 22-screen version and unfinished checkpoints; that is not identical to the captured 21-screen outline.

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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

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


**Does automatic approval for routine edits also permit reading secrets?**

**Situation:** A coding assistant can automatically make ordinary source-code edits. The project also contains a production credential, meaning a key for the live system. That secret is not needed for the editing task.

**Your task:** Explain whether the editing setting should make the credential readable. Describe the separate boundary that should still apply.

<details><summary>Need a hint?</summary>

Permission to edit source files and permission to read a live secret are different actions. Which one did the task actually require?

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

**1. How can routine edits stay convenient while sensitive actions remain protected?**

**Situation:** A developer wants the assistant to edit ordinary files and run the intended npm command without repeated interruptions. The file .env.production contains secrets, destructive shell commands are forbidden and changing live deployment settings requires human approval.

**Your task:** Describe the permission and approval layers you would configure. Explain how you would test allowed and blocked behavior using harmless cases.

<details><summary>Need a hint?</summary>

Separate routine operations, actions that must be denied and the specific live change that needs a pause before execution.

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


**Where should a restriction live if it must always block a write?**

**Situation:** The team writes "Never edit production files" in its project instructions. The assistant still has a tool with broad write access. The restriction must hold even if the model misunderstands a request or reads hostile content.

**Your task:** Explain which type of enforced control is needed in addition to written guidance. State when that control must act to prevent the write.

<details><summary>Need a hint?</summary>

Can the mechanism only advise the assistant, or can it refuse the operation before the filesystem changes?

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

**1. How should a hook stop access to a forbidden file?**

**Situation:** A hook is code run at a named event in an agent's work. You want to prevent a tool from reading or changing .env.production. A check that runs after the tool finishes would see the operation too late.

**Your task:** Choose the relevant timing and describe what the check must inspect. Explain how you would test both a forbidden target and an ordinary allowed file.

<details><summary>Need a hint?</summary>

Look at the moment before execution and the actual path the tool will reach. A filename fragment alone may not establish the real target.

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


**Why does a teammate's machine fail to run this shared procedure?**

**Situation:** You share a Skill, which is a reusable procedure and its supporting files. Its instructions run C:/Users/Alex/review.py. The procedure works for Alex, but a teammate has no Alex user folder.

**Your task:** Explain what assumption causes the failure. Describe how to package and refer to the script so another intended user can run the same procedure.

<details><summary>Need a hint?</summary>

Which part of the path belongs to one person's computer? Think about where a bundled file should be found after a clean installation.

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

**1. Does loading a Skill's instructions mean all its files are available?**

**Situation:** A Skill works on your laptop and calls a helper script stored there. You send the instructions to a separate hosted runtime, meaning the environment running the work. The hosted environment does not automatically share your laptop's folders.

**Your task:** Explain what must be supplied and verified in the target environment. Distinguish reading the procedure from being able to run the tools and files it requires.

<details><summary>Need a hint?</summary>

List what the procedure depends on. Which items exist only on the laptop, and how does the chosen runtime obtain them?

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

**1. How do you remove a machine-specific path from a plugin?**

**Situation:** A plugin bundles reusable instructions and tools for a team. Its configuration points to a private absolute path on the author's machine. The configuration is valid text, but a clean installation cannot find the script.

**Your task:** Describe the packaging and path changes needed. Say what environment you would use to verify that the repair no longer depends on the author's setup.

<details><summary>Need a hint?</summary>

Passing a syntax check does not create a missing file. Follow the file from the distributed bundle to the location the configuration actually refers to.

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


**Does connecting an MCP server authorize every action it offers?**

**Situation:** Your application successfully connects to an MCP server that offers both read and write tools. MCP is a shared protocol for connecting applications to tools and data. The signed-in user is supposed to have read-only access.

**Your task:** Explain whether connection success permits the write tools to run. Identify what must still be checked for a particular requested action.

<details><summary>Need a hint?</summary>

A connection establishes communication. Ask whether it also establishes the caller's permission to change a particular record.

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

**1. How do connection method and configuration audience differ?**

**Situation:** You are configuring two MCP services: a database running only on one developer's computer and a hosted search service used by a team. Transport means how messages travel. Configuration scope means who receives the settings.

**Your task:** Choose a suitable transport and configuration scope for each service. Explain why those are separate choices from the service's actual access permissions.

<details><summary>Need a hint?</summary>

First decide how the application reaches each service. Then decide whether the settings belong to one person or the shared project.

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


**Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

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

**1. Why might sign-in work in staging but fail in production?**

**Situation:** An OAuth connection works in the test environment, called staging, but fails in the live production environment. OAuth grants an application limited access. The two environments may have different app registrations, callback addresses or token expectations.

**Your task:** Name the environment-specific details you would compare and the stage of sign-in you would investigate. Explain why granting every permission is not a suitable first repair.

<details><summary>Need a hint?</summary>

Follow login, token exchange, token checks and access to the service separately. Use the observed error to decide which stage failed.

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


**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>


Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.


</details>
</details>

<a id="c03-l018"></a>
#### 018. Cumulative integration task: checkpoint

Check permission (rules controlling which actions or data can be accessed) settings, package paths and the MCP (Model Context Protocol, a shared way for applications to connect to tools and data) secret (a private access value such as a password, API key or access token) configuration (settings controlling how a system runs) separately. Explain how each mistake changes what the running application can do. Naming a suspicious file is not enough: show the incorrect behavior, its cause and the check that will establish whether the fix worked.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can you identify three different defects in this shared setup?**

**Situation:** A team setup bypasses ordinary permission prompts by default, calls a script using its author's private path and includes an access credential directly in shared configuration. The team wants a portable setup with controlled access.

**Your task:** For each defect, explain the practical consequence and propose the type of correction needed. Keep permission handling, file portability and secret storage separate.

<details><summary>Need a hint?</summary>

Ask three questions: what could run without oversight, what file might be missing for another user and what secret might another person obtain?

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

**1. What checks are needed beyond a successful integration connection?**

**Situation:** After a configuration repair, your application can connect to its tools. The team also needs the setup to work on another machine, keep secrets protected and refuse forbidden actions. One successful connection does not test all those requirements.

**Your task:** Describe a small verification plan covering setup, allowed behavior, denied behavior and the final result. State what evidence would demonstrate each part.

<details><summary>Need a hint?</summary>

Imagine a fresh teammate using the setup for one harmless task. Also test the boundary with an operation that should be refused.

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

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

