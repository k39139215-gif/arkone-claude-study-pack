# 05. Accelerators & IP Contribution

24 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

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

<a id="c05-l001"></a>
#### 001. What you will be able to do by the end

Turn a working prototype (an early working version used to test an idea) into something another team or customer project can configure, test and maintain. Include the package files, assumptions, deployment (putting a version of an application into an environment where it will run) limits, tested versions and trust boundaries (a handoff where incoming data or authority must be checked again). The deliverable is more than code that worked once on your computer: the next team needs to understand where it fits and how to check it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Packaging for Reuse

![Diagram: A reusable asset must work for the next team](../assets/illustrations/reusable-asset.svg)

**Remember:** A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.


**Check yourself: A template runs only with the original customer ID. What is missing?**

<details><summary>Need a hint?</summary>

What needs to vary between customers without changes to core code?

<details><summary>Show answer and explanation</summary>


Explicit configuration, validation and a test using a second realistic customer setup.


</details>
</details>

<a id="c05-l002"></a>
#### 002. Packaging a working build so the next engagement starts from an asset

An accelerator (a reusable starting package that helps another team build a solution) might be an agent (an AI system that chooses actions and checks their results toward a goal) template (a reusable starting structure filled with task-specific values), MCP (Model Context Protocol, a shared way for applications to connect to tools and data) server (software that offers operations or information to connected clients) or evaluation (planned tests of whether a system meets its requirements) suite. Keep customer settings separate from reusable logic. Include setup instructions, assumptions, examples, tests and evidence from operation. Copying source files alone is not enough; the next project must be able to configure the asset without rewriting its core behavior.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l003"></a>
#### 003. The template that shipped fast and could not be reused

A template (a reusable starting structure filled with task-specific values) becomes a one-off when it embeds one customer's IDs, paths or credentials (keys or other proofs used to establish identity or access). Make those values explicit configuration (settings controlling how a system runs) inputs and validate them. Test a second realistic setup. That second test can reveal assumptions that the first customer's environment happened to satisfy, such as a folder location or an available package.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l004"></a>
#### 004. Checkpoint 1: Fix the broken accelerator template

Replace customer-specific values with named configuration (settings controlling how a system runs) inputs. Explain defaults and reject missing or invalid values. Do not include real secrets (a private access value such as a password, API key or access token) in shared examples. Verify that a fresh customer setup works by changing configuration alone, without editing the reusable logic. A template (a reusable starting structure filled with task-specific values) is not portable (able to work in another intended environment without machine-specific changes) if every new user must patch its source code. Accelerator means a reusable starting package that helps another team build a solution.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A template contains one customer's ID and a real key. What changes make it reusable?**

<details><summary>Need a hint?</summary>

Separate ordinary settings from secrets and reusable logic.

<details><summary>Show answer and explanation</summary>

**Answer:** Move the customer ID into validated named configuration, remove and replace the exposed credential appropriately, document setup and test a second customer without editing the core logic.

**Why:** A reusable template needs both portable configuration and safe secret handling.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Contributing Back

![Diagram: Give a maintainer something they can verify](../assets/illustrations/contribution.svg)

**Remember:** The reviewer should not need your private machine or customer environment to assess the change.

**Example:** Example: contribute a portable parser fix with a failing case and corrected behavior.


**Check yourself: What should accompany a fix that only the author has tested?**

<details><summary>Need a hint?</summary>

What would an independent reviewer need to reproduce the problem and check the fix?

<details><summary>Show answer and explanation</summary>


Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.


</details>
</details>

<a id="c05-l005"></a>
#### 005. Moving an asset from private reuse into shared infrastructure a maintainer accepts

Choose the right place to contribute the asset and confirm permission (rules controlling which actions or data can be accessed) to share it and credit its sources. Provide a repeatable problem, setup instructions, a focused change and evidence that the change works. A maintainer (the person or team responsible for reviewing and caring for a shared project) should be able to assess it without your private machine, credentials (keys or other proofs used to establish identity or access) or customer environment. Infrastructure means the computing, storage, networking and identity services needed to run the application.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l006"></a>
#### 006. The pull request a maintainer could not verify

'It works on my machine' does not tell a maintainer (the person or team responsible for reviewing and caring for a shared project) how to check a change. Supply the smallest example that reproduces the problem, list required packages and include meaningful tests or output evidence. Remove private assumptions. Another person should be able to repeat the check and see the same relevant result. Pull request means a proposed set of repository (a stored software or document project and its recorded history) changes for others to review.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l007"></a>
#### 007. Checkpoint 2: Choose the contribution channel and the readiness fix

Decide whether the asset belongs in an internal package, a partner contribution or a public repository (a stored software or document project and its recorded history). Resolve permission (rules controlling which actions or data can be accessed), licensing, documentation and testing gaps before submitting it. Picking the right destination does not make an untestable contribution ready. The receiving team still needs enough information and rights to use and maintain the work.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A useful fix is ready locally but has unclear ownership rights and no setup guide. Is choosing the right repository enough?**

<details><summary>Need a hint?</summary>

What does the receiving maintainer need before accepting it?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Resolve rights and licensing, choose the proper internal/partner/public channel, document setup and provide repeatable tests or evidence.

**Why:** Destination and readiness are separate requirements.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Requirements & Lifecycle

![Diagram: Separate behavior from operating constraints](../assets/illustrations/requirements.svg)

**Remember:** Turn vague requirements into observations you can test or enforce.

**Example:** Example: a call-summary service needs both useful output and an acceptable deployment location.


**Check yourself: Is use the customer-approved region a summary-format requirement?**

<details><summary>Need a hint?</summary>

Does this rule describe the output or the environment where the application may run?

<details><summary>Show answer and explanation</summary>


No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.


</details>
</details>

<a id="c05-l008"></a>
#### 008. From business requirements to functional and infrastructure requirements

Turn the business goal into behavior you can observe and operating limits you can check. Functional requirements (a testable statement about what the system must do) describe what the system does. Infrastructure (the computing, storage, networking and identity services needed to run the application) requirements cover matters such as processing location, identity, response time and hosting. Connect each requirement to the person or organization that needs it; avoid requirements too vague to test.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l009"></a>
#### 009. Checkpoint 3: extract the requirements

For a regulated call-summary application, specify the required summary fields and what to return when a fact is absent. Separately specify region, identity and retention (the rules for how long saved data is kept) rules. 'Be secure' is too vague by itself. State which data, actions and access need protection and how someone can verify that the requirement is met.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Write one functional and three operating requirements for a regulated call-summary tool.**

<details><summary>Need a hint?</summary>

Separate what the summary contains from how data is handled.

<details><summary>Show answer and explanation</summary>

**Answer:** Functional: return the specified fields and mark absent facts unknown. Operating examples: use the permitted region, use the allowed identity and enforce the required retention period.

**Why:** Replace vague be-secure goals with observable and testable requirements tied to the actual task.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l010"></a>
#### 010. Systems lifecycle for Claude applications

Requirements guide design. Design guides tests. Test evidence determines whether a release is ready. After deployment (putting a version of an application into an environment where it will run), the work continues through monitoring, incident handling and controlled updates. Assign ownership and plan rollback (returning to a known earlier version after a problematic change). Launch is one stage in the system's lifecycle (the stages in a process, such as setup, operation, updates and shutdown), not the end of responsibility for how it behaves.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l011"></a>
#### 011. Checkpoint 4: place the work in the right phase

Decide data residency (requirements about where data is stored or processed) during requirements and design. Choose tested versions during build and release setup. Use evaluations (planned tests of whether a system meets its requirements) before moving a version into live use, then monitor it after deployment (putting a version of an application into an environment where it will run). Some work repeats across stages. Explain why a decision belongs at a particular point rather than memorizing a rigid label for every activity.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. When should residency, version selection, release evaluation and monitoring be addressed?**

<details><summary>Need a hint?</summary>

Which decisions must be settled before the application can safely launch?

<details><summary>Show answer and explanation</summary>

**Answer:** Address residency during requirements/design, select tested versions for build/release, evaluate before promotion and monitor during operation. Plan ownership and rollback before launch.

**Why:** Activities can recur; explain the particular decision instead of memorizing rigid phase labels.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Deployment & Versioning

![Diagram: Treat a configuration change as a release](../assets/illustrations/versions.svg)

**Remember:** A moving alias can change behavior even when application source code stays the same.

**Example:** Version pinning is change control, not a guarantee that a model is correct.


**Check yourself: What evidence is missing if a team changes model aliases and only checks that requests return 200?**

<details><summary>Need a hint?</summary>

A successful connection checks less than the complete behavior of an upgraded application.

<details><summary>Show answer and explanation</summary>


Behavioral quality, output contracts, latency/cost effects and rollback viability.


</details>
</details>

<a id="c05-l012"></a>
#### 012. Choosing where a Claude workload runs and versioning what ships

Compare the first-party (provided directly by the organization that makes the underlying service) service and supported cloud platforms with the customer's identity, region and operating requirements. Pin a specific version when supported, test changes before release and keep a workable rollback (returning to a known earlier version after a problematic change) path. A familiar platform is not automatically the one that satisfies the customer's mandatory restrictions. Workload means the kinds and amount of tasks the system handles.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l013"></a>
#### 013. The deployment that broke when the model alias moved

A moving model alias (a name that can point to a different version over time) can point to a new version even when your source code has not changed. Record the deployed (put into an environment where it runs) identifier, monitor output quality and test upgrades deliberately. Version pinning gives more control over changes, but you still need evaluations (planned tests of whether a system meets its requirements) and evidence about how the running application behaves.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l014"></a>
#### 014. Checkpoint 5: Match the deployment platform and version pin to each scenario

Match the customer's cloud setup, allowed identity and required region, then verify which model versions are available there. Record a setup that can be repeated and test rollback (returning to a known earlier version after a problematic change). Familiarity with the cloud provider does not prove data residency (requirements about where data is stored or processed). Check the actual service, model and region used by the application. Deployment means putting a version of an application into an environment where it will run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A provider offers the right model globally but not in the customer's required region. Is the model name enough?**

<details><summary>Need a hint?</summary>

Check the actual deployed service, region and identity combination.

<details><summary>Show answer and explanation</summary>

**Answer:** No. Verify availability and requirements in the intended region, select a feasible platform/version setup, evaluate it and keep a tested rollback path.

**Why:** General product availability is not proof that a specific regulated deployment is supported.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Comparing Platforms

![Diagram: Eliminate unsuitable platforms before comparing preferences](../assets/illustrations/platform.svg)

**Remember:** Familiarity cannot override a non-negotiable deployment requirement.

**Example:** No current provider availability or compliance certification is implied by this decision flow.


**Check yourself: A familiar platform is cheapest but lacks the required region. Should it win?**

<details><summary>Need a hint?</summary>

Must every candidate satisfy mandatory constraints before preferences are compared?

<details><summary>Show answer and explanation</summary>


No. First satisfy mandatory constraints, then compare the feasible options.


</details>
</details>

<a id="c05-l015"></a>
#### 015. Comparing platforms on latency, compliance, and cost so the choice survives review

Measure latency (the time you wait for a response) from the region where the application will run. Count the full cost, including models, retries (further attempts after failures that may be recoverable), storage, tools, network use and operations. First remove options that fail mandatory requirements. Then compare the remaining choices on speed and cost. A cheaper service is unsuitable if it cannot legally or operationally process the required data. Compliance means meeting applicable requirements, such as a contract, policy or regulation.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l016"></a>
#### 016. The platform picked on familiarity that failed residency

A familiar platform can fail a mandatory rule about where data is processed. Record that rule early and verify the region support of the actual service and model. Do not assume data residency (requirements about where data is stored or processed) follows automatically from the organization's preferred cloud. A cloud account can offer services in several regions with different capabilities (operations or kinds of interaction a system supports).

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l017"></a>
#### 017. Checkpoint 6: Diagnose the platform mismatch from a comparison trace

Identify the requirement the selected platform fails, then make the smallest change that satisfies it. After switching, check identity, region, model availability and operating consequences again. A different endpoint (the service address to which a program sends a request) name does not prove the complete setup is compliant or functional. Verify the actual data path and service configuration (settings controlling how a system runs). Trace means a linked record of steps, messages and results in one run.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A platform comparison recommends a familiar service that violates a mandatory region rule. What do you fix first?**

<details><summary>Need a hint?</summary>

Some constraints eliminate an option before price is compared.

<details><summary>Show answer and explanation</summary>

**Answer:** Reject the infeasible candidate and select a configuration meeting the mandatory region and identity requirements. Then recheck model availability, data paths, operating behavior and cost.

**Why:** Changing only an endpoint label is insufficient evidence that processing now occurs in the permitted place.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Trust Boundaries

![Diagram: Every component handoff needs a trust decision](../assets/illustrations/trust-boundary.svg)

**Remember:** Trust does not automatically transfer from one connected component to another.

**Example:** Example: a fetched document becomes input to a service that can write an internal record.


**Check yourself: Two services are trusted internally. Is their integration therefore safe by default?**

<details><summary>Need a hint?</summary>

Does trust in each component independently establish safe permissions at their connection?

<details><summary>Show answer and explanation</summary>


No. Validate data at the seam and restrict the receiving service and acting identity.


</details>
</details>

<a id="c05-l018"></a>
#### 018. Coordinating several Claude deployments with the trust boundaries holding under review

Map the components, acting identities and movement of data between them. Validate incoming data at every handoff, limit credentials (keys or other proofs used to establish identity or access) by role and preserve source information. Two trusted services can still make an unsafe system if their connection lets one service's input gain authority that the user never granted. Deployment means putting a version of an application into an environment where it will run. Trust boundary means a handoff where incoming data or authority must be checked again.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l019"></a>
#### 019. The seam nobody marked as a boundary

If one service treats another service's output as trusted instructions, hostile content can reach a more powerful action. Check the handoff. Keep data separate from instructions and authorize (check whether the caller may perform the action) actions independently of fetched text. Trust in the service that delivered a document does not make every instruction inside that document trustworthy.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l020"></a>
#### 020. Checkpoint 7: Complete the multi-component boundary configuration

Validate data where the receiving component accepts it, and give the acting identity only the permissions (rules controlling which actions or data can be accessed) it needs. Restrict write paths and outgoing destinations. Restrictions on the first component do not automatically limit a later service with broader access. Inspect the permissions that actually apply at each step. Configuration means settings controlling how a system runs.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A read-only fetcher passes text to a more privileged writer. Is the writer automatically restricted by the fetcher's permissions?**

<details><summary>Need a hint?</summary>

Which identity actually performs the final write?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Validate incoming data at the writer and independently restrict its identity, targets and destinations, with required approval before protected changes.

**Why:** Restrictions do not automatically carry across service boundaries.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Cumulative Task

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

<a id="c05-l021"></a>
#### 021. Cumulative task: Find all three, explain each, write the correction

Inspect three possible problems separately: customer-specific settings embedded in the package, model versions that change unexpectedly, and unchecked handoffs between services. Explain the consequence and repair for each. A demonstration that passes once does not prove that the asset works elsewhere, uses a stable release or preserves its access boundaries.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Name corrections for customer-specific source code, a moving model alias and unchecked service handoffs.**

<details><summary>Need a hint?</summary>

Each defect concerns a different kind of control.

<details><summary>Show answer and explanation</summary>

**Answer:** Use explicit customer configuration, record/test version changes with rollback, and validate and authorize each receiving handoff under least privilege.

**Why:** A one-time passing demonstration does not prove reuse, stable releases or safe composition.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l022"></a>
#### 022. Cumulative task: assemble and verify the corrected deployment

Move customer values into configuration (settings controlling how a system runs), record tested versions and enforce checks at component boundaries. Test a clean setup, realistic evaluations (planned tests of whether a system meets its requirements) and a harmless end-to-end (covering the whole path from a user request to its observable result) task. Document who operates the deployment (putting a version of an application into an environment where it will run) and how to roll it back. A corrected settings file is useful only if the running system behaves as intended.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which checks establish that a corrected deployment is ready for another team?**

<details><summary>Need a hint?</summary>

Include setup, actual behavior, protected boundaries and recovery.

<details><summary>Show answer and explanation</summary>

**Answer:** Test a clean configuration and second realistic setup, run representative evaluations and a harmless end-to-end task, test denied actions and document ownership and rollback.

**Why:** A corrected settings file must be verified in the running environment, not just reviewed as text.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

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

<a id="c05-l023"></a>
#### 023. Key takeaways

Document assumptions, separate customer settings, provide repeatable evidence, confirm sharing rights, choose deployment (putting a version of an application into an environment where it will run) from requirements, control releases and check each handoff. A reusable asset must work in another environment and be understandable to a reviewer. Preserve both the setup instructions and the evidence needed to maintain it later.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l024"></a>
#### 024. Key terms from this module

An accelerator (a reusable starting package that helps another team build a solution) is a reusable starting point. Contribution readiness means the rights, instructions and evidence needed to share it are in place. A functional requirement (a testable statement about what the system must do) describes checkable behavior. Residency (requirements about where data is stored or processed) limits where data is processed. A version pin selects a controlled release. A trust boundary (a handoff where incoming data or authority must be checked again) is a handoff where data and permission (rules controlling which actions or data can be accessed) must be checked.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

