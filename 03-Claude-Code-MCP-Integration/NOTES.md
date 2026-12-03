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

A useful Claude Code setup combines several parts with different jobs. Permission settings control which actions may run. Project instructions explain how the repository works. Skills provide reusable procedures, while hooks run code at specified events. External connections supply information or operations through services. Understanding the differences helps you choose the right control for each requirement.

Imagine another developer joining a team that uses a database connection and a test procedure. The new developer needs to know where the connection is configured, how credentials are supplied, which records may be changed, and how to run the checks. A procedure that depends on its author's private folders is not yet a repeatable team setup.

The goal is to make both behaviour and setup understandable. Another person should be able to inspect the allowed actions, install the required components, and verify a harmless task without guessing. Successful installation is one stage. Correct permissions, accessible resources, and verified results still need their own checks.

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

The agent loop gathers information, chooses an action, observes the result, and decides what to do next. Permission settings determine which proposed actions can proceed automatically and which need review. A permission mode sets a general level of oversight. A human gate is a pause before one particular action, with enough detail for a person to decide.

Editing a disposable example file and changing a live customer record have different consequences. The first may be easy to reverse. The second may require explicit approval, a restricted identity, and a verified result. Match the oversight to the possible harm and the effort needed to recover, rather than treating every tool call as equivalent.

Inspect the effective settings, meaning the settings that actually apply after the relevant sources are combined. Do not assume that the closest file controls every decision. Test harmless allowed and protected actions. A configuration that looks correct in a file is only a statement of intent until its behaviour is confirmed.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l003"></a>
#### 003. The bypass mode that removed the one prompt that mattered

Approval prompts interrupt work so a person can inspect an action before it runs. Removing routine prompts can make work faster, but bypassing checks also changes who prevents a harmful action. A broadly permissive mode is therefore a risk decision. It does not make an operation safer merely because the confirmation message no longer appears.

Suppose a developer wants automatic formatting and test execution. Giving the session unrestricted access may also allow a proposed command to delete files or modify a live system. The convenience requirement concerns a small set of ordinary tasks, while the new access could be much broader. Identify that difference before changing the permission mode.

Keep the accessible files, services, and operations limited to the work. Preserve protections for secrets and destructive actions, and place approval before changes whose consequences require review. Test the resulting restrictions with harmless cases. The lesson is to remove unnecessary friction by making permissions precise, rather than assuming every confirmation is equally expendable.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l004"></a>
#### 004. Checkpoint 1: assemble the settings file and place the human gate

This checkpoint connects a settings file with the action it is intended to control. Begin with the ordinary work: which files can be edited and which builds or tests may run? Then identify protected operations, such as reading secrets, deleting important data, or changing a live deployment. These categories need explicit and distinguishable treatment.

For a hypothetical documentation task, routine edits inside the documentation folder may be allowed. Access to a credential file should remain blocked, and publishing to a live environment may need approval. The human gate belongs before that publication happens. Asking whether the change was acceptable afterward cannot prevent its external effect.

Check both syntax and effective behaviour. A parser accepting the settings file does not prove that the intended rule takes precedence or matches the actual action. Test an allowed edit and a harmless protected request. Explain the permission decision for each. The target is a usable configuration with deliberate boundaries, rather than simply the smallest number of prompts.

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

Durable project context is guidance that remains useful across sessions, such as the test command, repository layout, and coding conventions. CLAUDE.md is a Markdown file used for project guidance. Scoped rules apply where relevant, such as a particular folder. Keep this guidance focused on how to work in the project rather than storing every conversation detail.

Hooks and subagents solve different problems. A hook runs code at a defined event, for example before a protected tool action. A subagent works on a bounded task in a separate context. If a worker reviews one component, supply the relevant instructions and tools without assuming it sees every fact or capability available to the main session.

Use prose for explanation and code-based controls for restrictions that must hold. A repository note can explain why a folder is sensitive, while a permission rule or hook can stop access. Organizing these responsibilities reduces duplicated instructions and makes it easier for another developer to understand which part guides behaviour and which part enforces it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l006"></a>
#### 006. The CLAUDE.md that kept growing until the rules stopped landing

A project instruction file is useful when it makes recurring work easier to understand. As it grows, it also consumes context and adds more material for the model to consider. Important guidance can become difficult to find among old decisions, narrow exceptions, repeated rules, and reference details that most tasks do not need.

Imagine a short testing rule buried in pages describing an obsolete migration. A better organization keeps the recurring rule concise and moves specialized background to a linked reference or a rule scoped to the relevant files. This is not a reason to remove necessary constraints. It is a reason to make their purpose and location clear.

Separate guidance from enforcement. Repeating 'never edit secrets' in several paragraphs does not create a filesystem restriction. Permissions or a suitable hook must block a forbidden action. Review the file as maintained project documentation: remove stale instructions, resolve contradictions, and preserve the few facts a new session needs to begin work correctly.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l007"></a>
#### 007. Checkpoint 2: drag the correct value

A pre-tool hook runs before a proposed tool operation. That timing allows code to inspect the request and stop a protected action before it affects files or services. The hook must use the runtime's documented input and blocking response. Printing a warning is not sufficient if execution continues regardless of what the warning says.

For example, a hook protecting a directory needs to inspect the actual target of a write. A text search for the directory's name can be misleading. Relative paths, alternate spellings, and filesystem links may reach the same location, while a similarly named harmless folder might be blocked accidentally. Resolve the target using an appropriate path-validation method.

Test both sides of the rule. An ordinary permitted write should continue, and a harmless attempt to reach the protected target should stop with a useful reason. The checkpoint asks you to choose the control that acts at the right moment. A post-action warning cannot provide the same protection as a check before execution.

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

A Skill packages a reusable procedure with supporting material, such as instructions, examples, or scripts. A command gives a user a direct way to start an operation. A plugin distributes related components together, potentially including Skills, hooks, agents, and settings. Packaging makes work shareable, but the receiving runtime still needs to load and execute it correctly.

Suppose a team packages its release-review procedure. The package may contain instructions, a checking script, and configuration. The user who installs it needs access to those files and the software the script expects. Instructions mentioning a tool do not create that tool or grant the permission required to use it.

Check the installation route and supported path conventions for the target runtime. A local folder, a marketplace installation, and an API attachment do not necessarily load the same way. Keep versions and setup inputs clear. A portable procedure must be findable, complete, and usable outside the machine where it was first written.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l009"></a>
#### 009. Checkpoint 3: place the skill in the right runtime

A runtime is the environment that loads instructions and runs an application. Claude Code on a developer's computer and a model API request have different access to files and tools. Placing a Skill in a local folder does not automatically include it in every remote request. The receiving runtime needs a supported way to obtain the required material.

Imagine a Skill that asks the assistant to run a local report script. Loading its instructions into an API conversation might explain the procedure, but the model still has no script-execution tool unless the application supplies one. Even with a tool, the script, dependencies, working directory, and permissions must be available where execution occurs.

Check two stages separately: did the intended instructions load, and can the required operations actually run? A response repeating the Skill's name is weak evidence of the second stage. Use the runtime's supported file or package mechanism, then verify a small real operation. This prevents confusing readable guidance with an operational integration.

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

A plugin is portable when another authorized user can install and use it without reproducing its author's private computer setup. Absolute paths point to one specific location. Undeclared dependencies are programs or packages the author already has but the installer is never told to provide. Either can make an apparently working plugin fail elsewhere.

For example, a hook may call a script inside the author's Downloads folder. Installation can succeed while the first hook execution fails because that path does not exist on a teammate's computer. Replacing it with a supported package-relative path helps only if the script is actually included and its required interpreter is documented.

Test from a clean setup and a different working directory. Record setup inputs, required packages, and how credentials are supplied without embedding them in shared files. Distinguish installation success from execution success. The useful test is whether another person can perform the intended operation with the distributed package and documented setup alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l011"></a>
#### 011. Checkpoint 4: fix the broken plugin definition

A plugin definition describes where its components live and how the runtime should load them. Valid syntax means the definition can be read. It does not prove that the referenced script exists, that a path works on another machine, or that the command can run with the available dependencies and permissions.

To repair a machine-specific definition, find values tied to the author's username or private folder layout. Replace those values with supported paths based on the project or plugin root. Include referenced files in the package and document software that must be installed separately. Do not replace a missing secret with a real credential in the example.

Test from a different working directory so an accidental dependency on the current folder becomes visible. Then run a harmless operation that uses the repaired component. A successful settings parse is an initial check, not the final evidence. Explain how the new path is resolved and what confirms that the intended file was actually used.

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

MCP, the Model Context Protocol, defines a shared way for an application to communicate with servers offering tools, resources, and prompts. A server might expose repository operations or information from another service. The protocol describes the exchange. The application still decides what to expose to the model and which requested actions are authorized.

Choose transport and configuration scope separately. Transport is the communication channel: a local subprocess communicates through its process streams, while a hosted server can use a supported HTTP connection. Scope describes who receives the settings, such as one user, a shared project, or an organization-managed environment. A local connection is not automatically a complete access policy.

A shared repository configuration can describe a GitHub server connection without containing a usable secret. Supply credentials through a protected mechanism and restrict the identity's access. Verify server startup, protocol initialization, and a harmless service operation separately. Being connected does not mean every repository or every possible action should become available.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l013"></a>
#### 013. The API key that traveled with the configuration file into the repository

An API key is a secret credential that an application presents to access a service. A shared configuration file should describe how to connect without distributing a live key. When a key enters a repository, its exposure may include earlier file versions, copied checkouts, build output, and logs. Editing the newest file does not undo those disclosures.

If a key is exposed, revoke it or rotate it according to the service's process. Rotation replaces the credential so the old value can no longer be trusted for access. Check where the old value may have appeared, review relevant activity, and supply the replacement through an appropriate secret store or protected environment mechanism.

Use placeholder values in examples and document what the installer must provide. Limit the credential to the access needed for the task so its possible misuse has a smaller reach. The distinction is between removing visible secret text and stopping that secret from working. Both cleanup and credential replacement can be necessary, for different reasons.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l014"></a>
#### 014. Checkpoint 5: match transport and scope to each deployment scenario

Connection design has at least two separate questions: how messages travel and who receives the setup. A transport answers the first. Configuration scope answers the second. Treating 'local' as the answer to both can hide important decisions about shared settings, identity, and the data the server is allowed to access.

A personal database tool might run as a local subprocess with personal configuration. A team service may be hosted and described in project settings, while each user supplies an appropriate identity. An organization-required service may use managed settings. These are examples to reason from, not a rule that every team service must use one transport.

For each scenario, name the server location, communication method, configuration audience, and credential owner. Then explain how the intended permissions are enforced. Sharing a connection definition does not require sharing one person's key. Verify the runtime's supported setup rather than assuming a transport name determines installation scope, authentication, or authorization.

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

Enterprise connections let an assistant interact with organizational systems, such as document stores or customer records. Authentication checks who the caller is. Authorization checks what that caller may do. A connection can act using a user's delegated access or a separate service identity. Choose deliberately because the identity determines whose permissions and accountability apply.

Imagine a support assistant that reads order status. It needs permission to retrieve relevant orders, not necessarily to change billing details or export every customer record. Keep credentials protected, restrict access to the required operations, and retain suitable activity records. Verify data-processing restrictions before sending organizational information to another component or external destination.

A working connector establishes a technical capability. It does not grant blanket permission to use every available operation for any purpose. Check the user's task, the acting identity, the specific record, and the proposed action together. This makes the difference between 'the service can be reached' and 'this action is allowed' clear.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l016"></a>
#### 016. The OAuth connection that worked in staging and failed in production

OAuth supports delegated authorization: a user or organization grants an application limited access without giving it the user's password. The exchange depends on agreed settings, including the application's registered identity, redirect location, and requested scopes. Scopes describe permitted access. A setup that works in a staging environment can fail when production uses different values.

For example, the test application may redirect to a test callback address while the live application sends a different address that was never registered. The failure concerns that configuration mismatch, not necessarily a lack of broad account privileges. Other failures can involve expired credentials, a different client identity, or access the service did not grant.

Follow the evidence to the failed stage and compare the relevant environment settings. Do not grant wider permissions merely to make an unexplained error disappear. A successful test login proves only that the tested exchange worked there. The live redirect, credentials, service permissions, and complete authorized operation still need to be verified.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l017"></a>
#### 017. Checkpoint 6: diagnose the authentication failure from a trace

A trace is a linked record of the steps in one run. For an authentication problem, use it to locate the first failed stage: user login, token exchange, token validation, or the service's permission check. These stages answer different questions, so the same visible 'access failed' message can have several possible causes.

A token is a credential issued for a defined use. Its audience identifies the service it is intended for, its expiry limits how long it remains valid, and its scopes describe granted access. A service can reject a token that is genuine but intended for another audience. A valid login therefore does not guarantee a successful service operation.

Check the settings related to the observed failure, such as the registered redirect, token audience, expiry, revoked credential, or required scope. Keep secrets out of shared diagnostic output. After a focused repair, repeat a harmless authorized operation and verify that access outside the intended scope remains unavailable.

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

The cumulative integration checkpoint combines permission settings, package portability, and secret handling. Inspect these areas separately before assembling a diagnosis. A package may install while referencing a nonexistent local path. A connection may work while exposing a credential. Broad permissions may conceal a configuration error by allowing far more than the intended task needs.

For each finding, state what the application does, what it should do, and the earliest demonstrated cause. For example, a script failing to load because it references an author's private folder is different from a script that loads but lacks permission to read a required project file. The repairs and verification steps are different too.

Propose a small check for each correction: run the packaged script from another directory, establish a harmless connection through protected credentials, and attempt a harmless protected action. Naming a suspicious file is not sufficient evidence. Explain the connection between its setting, the resulting behaviour, and the test that can confirm the repair.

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

Assembly means bringing the corrected settings and packaged components into a coherent working setup. Use the smallest set of permissions that enables the intended work. Reference files through supported project or plugin paths, include required resources, and provide credentials through a protected mechanism. Keep private machine assumptions out of shared configuration.

Begin with syntax checks, then test progressively. Confirm that the runtime finds the package files. Start the MCP connection and complete a harmless service operation. Check that the identity reaches only the expected resources. Finally, test a protected action without causing harm so you can confirm that the permission boundary still applies.

Record what each check establishes. A connection succeeding does not prove that scripts are portable, secrets are absent from the repository, or restricted writes remain blocked. The study exercise is complete when the parts work together and their boundaries are understood. It does not require claiming that an original course assessment or deployment was submitted.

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

The module's central idea is to assign each responsibility to the right mechanism. Permission modes set default oversight, while action-level gates protect specific decisions. Concise project instructions explain recurring work. Hard restrictions need code or permission enforcement. Separate workers need a clearly limited task and the instructions, resources, and tools required for that task.

Reusable procedures must also be portable. A plugin that depends on one person's folders is not yet a team asset. For MCP, choose the communication method separately from the audience for the configuration. For enterprise access, choose the acting identity and restrict its permissions. A shared connection definition should not distribute private credentials.

Revise by explaining the behaviour you expect and the evidence that would confirm it. A settings file describes intentions; the running environment determines the outcome. Check installation, loaded instructions, tool availability, permitted access, and actual service results as distinct stages. That makes failures easier to locate and team setups easier to maintain.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

<a id="c03-l021"></a>
#### 021. Key terms from this module

A permission mode sets the default level of oversight for proposed actions. A human gate asks for approval before a specific protected action runs. A hook executes code at a defined event, such as before a tool operation. These mechanisms can work together, but a general mode and a check on one concrete action are not interchangeable.

A Skill supplies a reusable procedure and its supporting material. A plugin distributes related components so another environment can install them. CLAUDE.md contains project guidance. MCP is a shared protocol for connecting applications with servers that expose capabilities. Reading instructions, installing a package, and successfully executing an operation are different achievements and need different evidence.

OAuth supports delegated authorization. Scope can describe where configuration applies or which access a credential grants, depending on the discussion. Transport means the channel carrying messages. Practise explaining each term in a complete scenario: who connects, which instructions load, what action is proposed, which identity acts, and what check confirms the result.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration)

