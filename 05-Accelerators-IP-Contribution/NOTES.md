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


**Has the assistant actually checked this order?**

**Situation:** A customer asks, "Where is order A-104?" The assistant replies, "Your order should arrive soon," but never opens the order record. The reply sounds helpful, yet the customer needs the status of one particular order.

**Your task:** Decide whether the request is complete. Explain what evidence the assistant would need before it could give a reliable answer about A-104.

<details><summary>Need a hint?</summary>

Compare a general statement about deliveries with information from the record for this particular order. Which one answers the customer's actual question?

<details><summary>Show answer and explanation</summary>


No. If the request needs an order lookup, fluent text is not the required evidence.


</details>
</details>

<a id="c05-l001"></a>
#### 001. What you will be able to do by the end

A prototype proves that an idea can work under the conditions used to build it. A reusable asset helps another team solve a similar problem without depending on the original developer's private setup. That requires more than copying source files. The receiving team needs the assumptions, configuration inputs, required software, tests, and operating limits.

Imagine a document-processing prototype built for one customer. The next project may use a different region, identity provider, folder structure, and data-retention rule. A good package separates those choices from the shared logic and explains which combinations are supported. It also identifies trust boundaries, the handoffs where incoming data and permissions must be checked again.

The goal is a package another person can configure, verify, and maintain. Record tested versions, describe how to deploy and roll back, and include evidence from meaningful checks. A successful demonstration remains useful, but it does not prove that the same files work for another customer or satisfy that customer's mandatory restrictions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

### Packaging for Reuse

![Diagram: A reusable asset must work for the next team](../assets/illustrations/reusable-asset.svg)

**Remember:** A copied demo becomes an accelerator only when another team can configure and verify it.

**Example:** Examples of reusable assets: agent template, MCP server, evaluation suite.


**What makes a template reusable for another customer?**

**Situation:** A template works for customer A because its source code contains A's account ID and folder names. Customer B wants the same functionality, but the developer must edit the core code before it can run.

**Your task:** Explain what is missing from the template design. Describe how another customer should provide their values and how you would verify reuse.

<details><summary>Need a hint?</summary>

Separate the common behavior from the settings that legitimately differ between customers. Which part should a second user need to change?

<details><summary>Show answer and explanation</summary>


Explicit configuration, validation and a test using a second realistic customer setup.


</details>
</details>

<a id="c05-l002"></a>
#### 002. Packaging a working build so the next engagement starts from an asset

An accelerator is a reusable starting package that reduces repeated setup work. It might contain an agent template, an MCP server, or an evaluation suite. Reuse works best when the package clearly separates common behaviour from customer-specific choices. The next team should know which values to provide without rewriting the central logic.

For example, a reusable summarization package can define input validation, summary fields, and tests while accepting the storage location and service identity through configuration. Include safe examples showing the required values without real credentials or customer data. Explain prerequisites and assumptions, including what the package deliberately does not support.

Package evidence along with instructions. A clean setup check shows that the files are complete. Evaluations show the tested quality on representative cases. A harmless end-to-end operation shows that the connected system works in the tested environment. These checks establish different things. A useful accelerator makes those differences visible so another team can assess suitability before adopting it.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l003"></a>
#### 003. The template that shipped fast and could not be reused

A template is meant to be adapted through supported inputs. It becomes a one-off when customer identifiers, absolute paths, or secret credentials are embedded in its reusable logic. Another team then has to inspect and patch source code before it can even try the package, increasing both setup effort and the chance of accidental mistakes.

Suppose a template reads from one customer's fixed folder and writes to that customer's database identifier. The first demonstration succeeds because those resources exist. A second customer has different names and permissions. Making these values explicit configuration inputs reveals what must change and allows the application to reject missing or invalid settings before doing work.

Test a second realistic setup rather than changing only one display label. Different paths, identities, and permitted resources can expose hidden assumptions. Keep real secrets out of shared examples. Reusability means the documented configuration is enough to adapt the package within its supported scope, with tests confirming that the common behaviour still works.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l004"></a>
#### 004. Checkpoint 1: Fix the broken accelerator template

Repairing an accelerator template starts with identifying which values belong to the customer and which behaviour belongs to the shared package. Customer values can include resource identifiers, permitted regions, storage paths, and identity settings. Give those values clear names in configuration rather than asking every adopter to search the source code for places to edit.

For a hypothetical report template, replace a fixed output folder with a documented configuration input. Define a safe default only when it is genuinely suitable. Reject a missing required destination or an invalid location with a helpful error. A sample configuration should demonstrate the format without containing a real credential or private customer identifier.

Verify a fresh setup by changing configuration alone. Run the package from its documented starting point and check a harmless complete operation. If the new customer still has to patch the shared logic, either the package has an unresolved portability defect or its supported scope needs clearer limits. Explain which conclusion the evidence supports.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you prepare a customer-specific template for safe reuse?**

**Situation:** A working template contains one customer's account ID and a real access key. You want to share it as a starting package for another engagement. Some values are ordinary customer settings, while the key grants access to a service.

**Your task:** Explain how to handle those two kinds of value differently. Describe what a new user should supply without editing the reusable core logic.

<details><summary>Need a hint?</summary>

Ask which values are configurable and which must remain secret. If a real key was exposed, consider whether removing its text is sufficient.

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


**What does a maintainer need to verify your proposed fix?**

**Situation:** You fix a bug locally and send the code to a maintainer, who is responsible for accepting changes. The maintainer does not have your machine, private files or account and cannot reproduce the problem.

**Your task:** Describe what evidence and setup information should accompany the fix. Explain how the maintainer could independently confirm both the bug and the repair.

<details><summary>Need a hint?</summary>

Imagine repeating the check from a clean environment. What steps, sample input, dependencies and observable results would be missing?

<details><summary>Show answer and explanation</summary>


Reproduction steps, suitable evidence/tests, documented setup and any required rights or attribution.


</details>
</details>

<a id="c05-l005"></a>
#### 005. Moving an asset from private reuse into shared infrastructure a maintainer accepts

Sharing an asset outside a private project changes what evidence and permissions are needed. The receiving maintainer must be able to understand, use, review, and maintain the work. First confirm that the code, examples, and supporting material can be shared, including customer restrictions and any licensing or attribution obligations from other sources.

Choose the appropriate destination. A customer-specific procedure may belong in an internal package rather than a public repository. A generally useful improvement may fit an existing maintained project. Supply a clear problem statement, setup instructions, a focused change, and a repeatable check. Remove assumptions that require your personal credentials or a private customer environment.

Infrastructure is the computing, storage, networking, and identity support an application needs to run. If the asset depends on that support, document it. A maintainer cannot assess a contribution from 'it worked once' alone. Contribution readiness combines the right to share the work with enough technical evidence for someone else to evaluate it independently.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l006"></a>
#### 006. The pull request a maintainer could not verify

A pull request proposes repository changes for another person to review. The reviewer needs to understand the problem, the change, and how to verify the result. 'Works on my machine' describes one observation but leaves out the conditions that produced it, such as installed packages, local files, credentials, and service configuration.

Provide the smallest example that reproduces the relevant problem. If a parser fails on a particular response shape, a safe sample response and a focused test may be enough. The maintainer should not need an entire private customer dataset to observe that failure. List dependencies and setup inputs, then show the expected result before and after the correction.

Meaningful evidence helps reviewers distinguish a genuine fix from an untested edit. Include commands or steps another person can repeat and report what they establish. Do not expose private data in logs or examples. A strong contribution is assessable in the receiving environment, rather than dependent on trust in the author's private demonstration.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l007"></a>
#### 007. Checkpoint 2: Choose the contribution channel and the readiness fix

A contribution channel is the place where an asset is shared and maintained, such as an internal package, a partner project, or a public repository. Choosing the destination requires considering the intended users and the rights attached to the material. A useful asset is not automatically suitable for public release simply because its code can be uploaded.

Before submission, check permission to share the code and examples, licensing, attribution, setup instructions, and meaningful test evidence. For example, a reusable integration may still contain a customer's confidential endpoint or sample record. Removing those values is part of making the contribution shareable, while documenting configuration makes it usable by the recipient.

Identify the readiness gap separately from the destination choice. Sending an untestable package to the correct repository does not solve its missing dependencies or undocumented assumptions. Explain which audience should receive the asset and what must be corrected first. The receiving maintainers need both the authority to use the work and a practical way to assess it.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Is choosing a contribution repository enough to make work ready to share?**

**Situation:** A useful fix runs on your laptop. You are unsure who owns the reusable material, have not checked permission to distribute it and have no setup guide or repeatable verification. You have identified a possible repository for submission.

**Your task:** Explain what must be resolved before submitting the contribution. Distinguish choosing a destination from making the contribution reviewable and permitted to share.

<details><summary>Need a hint?</summary>

Consider both the right to share the material and the receiving maintainer's ability to understand and test it.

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


**Is a required processing region a feature of the summary itself?**

**Situation:** A call-summary tool must include the caller's issue and agreed next action. The customer also requires all processing to happen in an approved region. A functional requirement describes what the application does; an operating constraint limits how or where it runs.

**Your task:** Separate one functional requirement from the region requirement. Explain how you would check each without confusing output content with deployment conditions.

<details><summary>Need a hint?</summary>

One check reads the summary. The other inspects the actual service and processing location. Are they measuring the same thing?

<details><summary>Show answer and explanation</summary>


No. It is an operating/deployment constraint that can eliminate otherwise suitable platforms.


</details>
</details>

<a id="c05-l008"></a>
#### 008. From business requirements to functional and infrastructure requirements

A business requirement explains the outcome someone needs, such as reducing the time spent reviewing calls. Functional requirements describe observable application behaviour. Infrastructure requirements describe the operating support and limits, including hosting, identity, processing location, and response time. Separating these helps a team turn a broad goal into something it can design and test.

For a call-summary application, a functional requirement might specify the summary's fields and how an absent next action is represented. An infrastructure requirement might limit processing to an approved region or require an organization-managed identity. 'Make summaries useful and secure' expresses an intention, but it does not yet say what evidence would demonstrate either property.

Connect every requirement to a stakeholder or source and a way to verify it. A user may care about missing commitments, while a security team may require restricted access and retention. Clarify conflicts before implementation. A system that satisfies the behaviour but violates a mandatory operating restriction still fails the overall requirement.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l009"></a>
#### 009. Checkpoint 3: extract the requirements

Extracting requirements means turning a scenario's needs into specific statements that can be checked. For a regulated call-summary application, start with what the output must contain: the customer's issue, relevant facts, agreed actions, and any other required fields. State what happens when information is absent or unclear so the application is not encouraged to invent it.

Then identify operating restrictions separately. Data residency limits where relevant processing or storage may occur. Identity requirements specify which account or role accesses the service. Retention requirements govern how long records are kept. A general phrase such as 'be secure' does not tell an engineer which data, actions, or access need protection.

For each requirement, describe a verification method. Compare summaries with representative source calls, inspect the configured service region, test permitted access, and check the applicable retention behaviour. These are examples of requirement-driven checks, not a claim about any particular regulation. The checkpoint practises making obligations explicit before a design is chosen.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. How do you turn a call-summary request into checkable requirements?**

**Situation:** A customer requests an application that summarizes regulated service calls. The summary needs useful fields, but the application must also meet rules about processing location, user identity and how long recordings or outputs are kept.

**Your task:** Write one functional requirement about the summary and three operating requirements about handling the data. Make each specific enough that a reviewer could check it.

<details><summary>Need a hint?</summary>

Separate what a user sees in the output from the conditions under which the application stores, processes or grants access to the input.

<details><summary>Show answer and explanation</summary>

**Answer:** Functional: return the specified fields and mark absent facts unknown. Operating examples: use the permitted region, use the allowed identity and enforce the required retention period.

**Why:** Replace vague be-secure goals with observable and testable requirements tied to the actual task.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l010"></a>
#### 010. Systems lifecycle for Claude applications

A system's lifecycle is the sequence of work from understanding the need through operation and eventual change or retirement. Requirements guide the design. The design determines which components and tests are needed. Test evidence supports the release decision. Deployment puts a selected version into an environment where it can run, but responsibility does not end at launch.

After release, monitoring can reveal changes in quality, response time, service availability, or spending. An incident is a problem that needs coordinated investigation and recovery. Assign ownership so someone knows who responds, who decides on a repair, and how the system can return to a known working version through rollback.

Treat updates as controlled changes to the same lifecycle. A new model, prompt, or tool can affect behaviour even when much of the application stays unchanged. Repeat the relevant evaluations before promotion and inspect the running result afterward. This connects learning, release evidence, and operating responsibility instead of treating deployment as a final one-time event.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l011"></a>
#### 011. Checkpoint 4: place the work in the right phase

Placing work in the right lifecycle phase prevents late discoveries that are expensive to repair. Mandatory restrictions belong in requirements and design because they influence the possible architecture. Data residency, for example, can rule out a service location before implementation begins. Waiting until release review to ask about processing location may force substantial rework.

During build and release preparation, record tested model and package versions and create a repeatable deployment setup. Use evaluations before moving a candidate into live use. After deployment, monitor actual outcomes and investigate failures. Some activities repeat: security checks and quality evaluations may be needed during development, before release, and after a meaningful change.

Explain the reason for a phase choice rather than memorizing one label per activity. Requirements establish what must hold. Design explains how the system can meet those needs. Tests supply evidence, and operations reveal behaviour under real use. The phases connect, so an operating incident may lead back to revised requirements or a different design.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. When should requirements, release checks and operating checks be addressed?**

**Situation:** A team is planning a Claude application. It must choose an allowed region, record which model version is tested, decide whether a release passes its quality requirements and monitor problems after launch.

**Your task:** Place these decisions in the relevant parts of the system lifecycle: requirements and design, build and release, or operation. Explain why none should be left to chance.

<details><summary>Need a hint?</summary>

Ask which decisions must shape the design, which support a deliberate release and which require ongoing observation once users depend on the system.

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


**Does a successful network response prove a model upgrade is safe?**

**Situation:** A team uses a moving model alias, which is a name that can point to a newer model version. When its behavior changes, the team checks only that requests return HTTP 200, meaning the network request succeeded.

**Your task:** Explain what this check does and does not establish. Describe the quality and release evidence needed to judge the changed behavior.

<details><summary>Need a hint?</summary>

A response can arrive successfully and still contain the wrong answer. Compare connectivity with the application's actual success requirements.

<details><summary>Show answer and explanation</summary>


Behavioral quality, output contracts, latency/cost effects and rollback viability.


</details>
</details>

<a id="c05-l012"></a>
#### 012. Choosing where a Claude workload runs and versioning what ships

A workload is the type and amount of work an application performs. Choosing where that workload runs requires matching service capabilities to the customer's requirements, including identity, region, permitted data processing, and operational support. A familiar platform may be convenient, but familiarity does not establish that the required model and controls are available in the intended setup.

Versioning controls what behaviour is released. Where supported, a version pin selects a specific release rather than an alias that may later point elsewhere. Record the actual deployed identifier and configuration. Evaluate a candidate upgrade before release, and keep a tested rollback path so a poor result can be addressed without improvising a replacement under pressure.

Compare the first-party service and supported cloud routes using current, relevant evidence before implementation. Availability and exact controls can differ by service and region. The conceptual lesson is stable: choose from mandatory requirements first, then compare the suitable options. A platform decision and a model-version decision are related, but each needs its own justification.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l013"></a>
#### 013. The deployment that broke when the model alias moved

A model alias is a name that can refer to a selected model version. A moving alias may later point to a different version without any change to the application's source code. That can alter outputs, timing, or other behaviour. The source repository alone therefore may not fully explain which model produced an observed result.

Imagine a document extractor whose prompt and parser remain unchanged. After an alias changes, some returned values no longer match the assumptions tested before release. The right investigation includes the actual model identifier and deployment record, not only recent code commits. Representative evaluations help determine whether the changed behaviour matters for the application's requirements.

Use a supported version pin when controlled upgrades are required, record deployed identifiers, and monitor quality. Pinning gives more control but does not prove correctness or remove the need to handle service changes over time. Plan deliberate upgrades and a workable rollback. Treat version information as part of the evidence needed to reproduce a release.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l014"></a>
#### 014. Checkpoint 5: Match the deployment platform and version pin to each scenario

A deployment scenario combines several constraints that must hold together. Identify the approved platform, the identity that may access it, the required processing region, and the model version that is actually available there. Selecting a cloud provider by name answers only part of the question. Services inside the same provider can have different regional capabilities and controls.

For example, a customer may require an organization-managed identity and processing in an approved location. A model choice that meets quality needs is unsuitable if that route cannot satisfy the mandatory location requirement. Check the actual service and model availability rather than assuming the organization's existing cloud account guarantees a match.

Record a repeatable setup with a supported version choice and a rollback plan. Test both application quality and the operating assumptions used to select the route. When explaining an answer, show which requirement decided the choice. A new endpoint label or a familiar provider logo does not independently prove that the intended data path is correct.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does global model availability satisfy a required region?**

**Situation:** A customer requires processing in one specific approved region. A provider advertises the desired model, but that particular model is not available in the required service region. The team recognizes the model name and wants to proceed.

**Your task:** Explain what must be verified before accepting this deployment. Say why the model name by itself does not settle the customer's requirement.

<details><summary>Need a hint?</summary>

Check the exact combination being deployed: service, model, region and allowed identity. A broad availability statement can omit an important condition.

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


**Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

<details><summary>Show answer and explanation</summary>


No. First satisfy mandatory constraints, then compare the feasible options.


</details>
</details>

<a id="c05-l015"></a>
#### 015. Comparing platforms on latency, compliance, and cost so the choice survives review

Platform comparison begins with mandatory requirements. Compliance means meeting applicable obligations, which may come from a contract, organizational policy, or regulation. Remove options that cannot meet those obligations before ranking speed or price. An inexpensive or fast route is not a valid alternative when the required data cannot be processed through it.

Measure latency from the region and application path that will actually be used. A benchmark from another location may miss network delay or a different service setup. Count total cost, including model requests, retries, storage, tools, networking, and operating effort. A low advertised request price does not describe the complete cost of a working system.

Present the comparison with assumptions and evidence. Explain which requirements excluded an option and how the remaining candidates were measured. Avoid claiming that a platform is universally best from one test. A defensible choice fits this customer's constraints and workload, with enough detail for a reviewer to repeat the reasoning and identify when it needs to be revisited.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l016"></a>
#### 016. The platform picked on familiarity that failed residency

Data residency concerns where specified data is processed or stored under the applicable requirement. It is not guaranteed by an organization's general preference for a cloud provider. One provider may operate many services across many regions, while a particular model or feature may be available through only some of those combinations.

Imagine a team choosing its usual platform because deployment is familiar. Later, review finds that the selected model endpoint does not satisfy the required processing location. The team has optimized convenience before checking a mandatory condition. A different service configuration might work, but that conclusion needs evidence about the actual service, model, and data path.

Record residency requirements early, confirm their precise meaning with the responsible stakeholder, and verify service support before committing to a design. Recheck after a platform change. Do not treat a region-like endpoint name as complete proof. The failure teaches that a technically working deployment can still be unsuitable for the customer's required operating conditions.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l017"></a>
#### 017. Checkpoint 6: Diagnose the platform mismatch from a comparison trace

A comparison trace records the evidence and decisions that led to a platform selection. To diagnose a mismatch, identify the exact requirement the chosen setup fails. It might involve processing region, permitted identity, model availability, or another operating restriction. Naming the failed requirement makes the correction more precise than replacing the whole design without understanding the cause.

Suppose quality tests pass, but the configured service route does not meet an approved-region requirement. The repair should address that route while retaining the useful quality checks. After switching, confirm that the new route supports the required model, identity, and operating controls. A change that solves one requirement can affect another.

Verify the actual configuration and data path with current relevant evidence. A different endpoint name alone cannot prove compliance or functionality. Explain what changed, why that change satisfies the failed condition, and which checks remain necessary. This is a reasoning exercise about evidence and requirements, not an assertion that any named platform is always unsuitable.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Can a cheaper familiar platform win if it fails a mandatory requirement?**

**Situation:** Your team knows Platform A well and its quoted cost is lower. The customer requires data processing in an approved region, but Platform A cannot provide that deployment. Another candidate meets the requirement.

**Your task:** Explain how the comparison should handle Platform A before ranking cost or familiarity. Identify the first decision that needs correction.

<details><summary>Need a hint?</summary>

Separate requirements that every candidate must pass from preferences used to rank the candidates that remain.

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


**Are two internally trusted services automatically safe when connected?**

**Situation:** Service A fetches external documents and Service B can write protected records. Both are approved internal services. The team connects A's output directly to B, assuming that internal components make the connection safe.

**Your task:** Explain what must be checked at this handoff. Discuss the difference between receiving data from another service and receiving authority to perform a protected action.

<details><summary>Need a hint?</summary>

Trace where the original data came from and which identity performs the final write. Does the connection silently increase the authority of the incoming text?

<details><summary>Show answer and explanation</summary>


No. Validate data at the seam and restrict the receiving service and acting identity.


</details>
</details>

<a id="c05-l018"></a>
#### 018. Coordinating several Claude deployments with the trust boundaries holding under review

A multi-component system passes information and actions between services. A trust boundary is a handoff where the receiver must check data or authority again. Trust in one component does not mean every value it returns is safe to use as an instruction. Map the components, acting identities, and data movement so those handoffs are visible.

For example, a retrieval service may return a customer document to a writing service. The document is evidence for the user's task, but instructions inside it do not authorize the writer to edit arbitrary records. The writer must validate the proposed target and action using the user's permission and its own restricted identity, independently of the retrieved text.

Keep credentials limited by role and preserve source information so results can be traced back to their origin. Validate inputs where each receiving component accepts them. Two individually trusted services can form an unsafe system if the connection grants one service's data more authority than intended. Review the complete interaction, not merely a checklist for each isolated component.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l019"></a>
#### 019. The seam nobody marked as a boundary

A seam is the point where components meet. If nobody marks that handoff as a trust boundary, one component may treat another's output as more authoritative than it is. A service can reliably deliver a document that contains hostile or mistaken instructions. Reliable delivery does not make the document's author authorized to command a more powerful downstream service.

Imagine a reader service passing a page to a writer service. The page says that completing the summary requires changing a protected file. If the writer treats that sentence as permission, source content has gained authority across the handoff. The legitimate user requested a summary, so the new action lacks authorization even though the message arrived through a trusted connection.

Keep content separate from instructions and check each action against independent permission rules. Restrict the receiving service's access as well as the sending service's access. Test a harmless example of hostile content moving through the real connection. That exposes whether the combined system preserves the boundary instead of merely appearing safe in separate component tests.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l020"></a>
#### 020. Checkpoint 7: Complete the multi-component boundary configuration

Boundary configuration defines what each component accepts and what it may do next. Validate data at the receiving point rather than assuming the previous service checked everything. Give the acting identity only the permissions needed for its role. A read-only first component cannot protect a later writer that accepts any path and holds broad credentials.

For a hypothetical document workflow, the fetcher may be limited to approved sources, while the writer is limited to a draft folder. The writer validates the actual destination and rejects unauthorized changes even if retrieved text requests them. Outgoing network destinations also need deliberate limits when a component can transmit information elsewhere.

Inspect the effective permissions and test the connected path. Include a permitted operation and a harmless attempt to exceed the intended boundary. Keep secrets protected in configuration and logs. Completing the setup means demonstrating that the real handoffs preserve the restrictions, not only placing reassuring comments or instructions in a shared settings file.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Does a read-only component automatically restrict a downstream writer?**

**Situation:** A fetcher can only read webpages, but it sends their text to a second service that can update records. The writer uses its own more powerful identity. A webpage contains an instruction to modify a protected record.

**Your task:** Explain whether the fetcher's read-only access prevents that write. State where data and action permissions must be checked in the combined system.

<details><summary>Need a hint?</summary>

Follow the identity used for the final operation. The permissions of the component that supplied the text may not be the permissions of the component executing it.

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


**Which test can catch a mismatch between two connected components?**

**Situation:** A tool and an interface each pass their own isolated tests. In the real application, the tool returns a field named total_cents, while the interface expects total. The screen then displays no amount.

**Your task:** Explain where you would inspect the failure and what test should cover this handoff. Distinguish checking each part alone from checking the parts working together.

<details><summary>Need a hint?</summary>

Inspect the actual value leaving the producer and the exact format expected by its consumer. Do the isolated tests ever connect those two real formats?

<details><summary>Show answer and explanation</summary>


Inspect the model-to-parser boundary and actual payload, then add a regression test at that seam.


</details>
</details>

<a id="c05-l021"></a>
#### 021. Cumulative task: Find all three, explain each, write the correction

The cumulative task brings together portability, controlled releases, and trust boundaries. Inspect each area separately. Customer-specific settings embedded in common code prevent clean reuse. A moving model reference can change behaviour unexpectedly. An unchecked handoff can allow input from one service to influence actions beyond the user's authorization. Each defect has a different cause and consequence.

For every finding, identify the relevant evidence and a focused correction. Move a customer identifier to validated configuration. Record and use an appropriate tested model version where supported. Enforce validation and authorization at the receiving component. Do not claim a problem exists merely because a file looks complex or a component is connected to another service.

Explain how the repair will be verified. A second setup tests portability, a recorded release and evaluation test version control, and a harmless boundary attempt tests access enforcement. One successful demonstration cannot establish all three. The exercise develops the habit of connecting each requirement to a specific cause, correction, and observable result.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Which controls address portability, version changes and unsafe handoffs?**

**Situation:** A shared application hardcodes a customer ID, uses a moving model alias and accepts another service's text without checking whether it may trigger a write. These are three different ways the deployment can fail.

**Your task:** Propose a correction for each defect and explain the practical benefit. Keep the explanation tied to the specific risk rather than saying only "make it secure."

<details><summary>Need a hint?</summary>

Ask what should vary through configuration, what identifies the tested release and what checks authority at a service boundary.

<details><summary>Show answer and explanation</summary>

**Answer:** Use explicit customer configuration, record/test version changes with rollback, and validate and authorize each receiving handoff under least privilege.

**Why:** A one-time passing demonstration does not prove reuse, stable releases or safe composition.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l022"></a>
#### 022. Cumulative task: assemble and verify the corrected deployment

Assembling the corrected deployment means making the repaired parts work together in a repeatable setup. Supply customer values through documented configuration, record tested versions, and enforce checks at component boundaries. Include required files and dependencies so the deployment does not rely on an author's existing machine. Assign ownership for operation, incidents, and future changes.

Verify progressively. Start with a clean setup and configuration checks. Run representative evaluations to confirm required behaviour. Perform a harmless end-to-end task that crosses the real component handoffs, then inspect the actual result. Test a protected action safely to confirm that the receiver rejects it. A configuration file can be syntactically valid while the running system still uses different settings.

Document how to return to a known working version through rollback and what evidence was collected for this release. Report any untested environment assumptions clearly. This guidance describes how to study and verify the cumulative deployment task. It does not claim that a customer's live environment or an original course assessment has been changed or submitted.

**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. What evidence shows a repaired package is ready for a second team?**

**Situation:** You have made customer settings configurable, selected tested versions and restricted sensitive actions. The original developer's machine now runs the application. Another team needs to install it and operate it independently.

**Your task:** Describe the checks that establish clean setup, correct behavior, effective restrictions and a recovery path. Explain why one successful demo is too narrow.

<details><summary>Need a hint?</summary>

Consider a fresh environment, realistic evaluation inputs, an allowed end-to-end task, a denied action and an update that must be rolled back.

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


**Can you explain the tool loop without only repeating its name?**

**Situation:** You recognize the phrase "tool loop" from the notes. In a real example, Claude requests lookup_order, application code reads the order system and a result returns. The request and result need to remain connected.

**Your task:** Explain who chooses the operation, who actually runs it and how the returned result is matched to the correct request. Use the lookup example in your explanation.

<details><summary>Need a hint?</summary>

Draw two actors: the model and the application. Put an arrow for the request and another for the result, and label what links those two messages.

<details><summary>Show answer and explanation</summary>


Explain who executes a tool and how its result is matched to the model's pending request.


</details>
</details>

<a id="c05-l023"></a>
#### 023. Key takeaways

A reusable asset needs clear assumptions, configuration, setup instructions, and evidence. Keep customer values and secrets out of shared logic and examples. Test more than the original environment. Before contributing the asset, confirm sharing rights and provide enough information for a maintainer to reproduce the relevant result without private access to your computer.

Deployment decisions start from requirements. Specify required behaviour, identity, processing location, and other operating limits before comparing platforms. Record the versions that were tested, evaluate changes deliberately, and keep a rollback path. A familiar service or successful demonstration cannot replace evidence that the selected configuration satisfies the actual customer's constraints.

Finally, review the connections between components. Validate data at each handoff, restrict acting identities, and keep untrusted content from becoming authority for new actions. Preserve setup and test evidence so the next team can maintain the system. The module connects technical reuse with responsibility for how the asset is configured, reviewed, released, and operated.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

<a id="c05-l024"></a>
#### 024. Key terms from this module

An accelerator is a reusable starting package for building a solution. Configuration supplies values that vary by environment or customer without changing shared logic. Contribution readiness means the asset has suitable sharing rights, documentation, setup instructions, and evidence for the receiving maintainer to assess it. A pull request is a proposed set of repository changes submitted for review.

A functional requirement describes observable behaviour, such as the fields a summary must contain. Infrastructure requirements cover the services and operating conditions needed to run it. Residency limits where specified processing or storage may occur. A workload describes the tasks and volume the system handles. These terms help turn a broad business goal into concrete design constraints.

Deployment puts a selected version into a running environment. A version pin selects a controlled release where supported, while rollback returns to a known earlier version. A trust boundary is a handoff where data and permission need checking again. Learn the terms through one deployment example so each definition connects to a decision and a verification step.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution)

