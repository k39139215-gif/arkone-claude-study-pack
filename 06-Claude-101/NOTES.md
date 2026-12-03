# 06. Claude 101

14 listed lessons/screens.

**Source basis:** The lesson inventory was checked against the captured course outline. Explanations consolidate the earlier saved course notes; those original pages were not all reopened during this comparison. Assessments and certificate items are indexed, not reproduced.

[Official course/module](https://anthropic-partners.skilljar.com/claude-101)

## Expanded reference notes

- [claude-101-study-notes.md](../Reference-notes/claude-101-study-notes.md)

## Lesson-by-lesson revision

### Meet Claude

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

<a id="c06-l001"></a>
#### 001. What is Claude?

Claude is an AI assistant for language, analysis, coding and other tasks. What it can do in a session depends on its instructions, available information and connected capabilities (operations or kinds of interaction a system supports). A fluent answer can still be inaccurate. Check important claims against evidence and confirm which tools the assistant actually used.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383389)

<a id="c06-l002"></a>
#### 002. Your first conversation with Claude

State the task, useful background, intended reader, constraints and the result you want. Add files or images when they provide needed evidence. If the response misses the goal, say which requirement was missed. 'Use a concrete example of a failed payment' gives more direction than 'make this better.'

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383390)

<a id="c06-l003"></a>
#### 003. Getting better results

Identify why the answer fell short: missing information, unclear instructions, a capability (an operation or kind of interaction a system supports) limit or a wrong assumption. Fix that cause and compare results on tasks similar to your real work. Adding more text to the prompt is useful only when the extra detail helps the model understand or complete the task.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383392)

<a id="c06-l004"></a>
#### 004. How you'll work with Claude on your desktop

Choose how to work together: exchange messages step by step, delegate (deciding which work to give AI, keep yourself or do together) a limited task, or work directly in a codebase (the collection of source files making up a software project). State the desired result, give suitable access and decide how to check the output. Delegating work does not remove your responsibility to review important results before you use or share them.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/440908)

### Organizing your work and knowledge

![Diagram: Keep context, output and procedure distinct](../assets/illustrations/projects-artifacts.svg)

**Remember:** Choose the surface according to what must be remembered, produced or repeated.

**Example:** Conceptual roles, not a promise that every product surface supports identical capabilities.


**How does a reusable review method differ from the report it reviews?**

**Situation:** You have a checklist explaining how to review a document, the finished report produced for a client and background material used across related work. These items may all be files, but they play different roles.

**Your task:** Identify which item is a reusable procedure, which is an output and which supplies shared knowledge. Explain why they should not be treated as interchangeable.

<details><summary>Need a hint?</summary>

Ask what tells the assistant how to work, what the assistant produces and what supplies facts for the task.

<details><summary>Show answer and explanation</summary>


The checklist is procedure; the report is output. Related source context belongs with the project.


</details>
</details>

<a id="c06-l005"></a>
#### 005. Introduction to projects

A project groups related work, reference information and instructions. Store stable background there instead of repeating it in every chat. Keep the material relevant and distinguish lasting guidance from facts that may become outdated. Do not assume every previous conversation is automatically available as knowledge in every later session.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383393)

<a id="c06-l006"></a>
#### 006. Creating with artifacts

An artifact (a substantial output kept as a separate document, code file or interactive item) is a substantial output shown in its own working area, such as a document, code file or interactive page. Improve a concrete version and inspect the actual result. Before sharing it, check who will receive it and whether it contains private information. A polished preview still needs a content check.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383394)

<a id="c06-l007"></a>
#### 007. Working with skills

A Skill (a reusable set of task instructions and supporting files) combines a reusable procedure with supporting material for a type of task. Its description should explain when to use it. Instructions inside a Skill do not automatically connect external services, grant permissions (rules controlling which actions or data can be accessed) or install required packages. Confirm that the environment has the tools and files the procedure expects.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383396)

### Expanding Claude's reach

![Diagram: Build a conclusion from traceable evidence](../assets/illustrations/research.svg)

**Remember:** A citation is useful only if its content supports the particular claim.

**Example:** Example: compare deployment options using required-region and workload evidence.


**Does a relevant-looking source actually support the claim being made?**

**Situation:** An answer confidently states that a customer has a refund right and cites an article. On inspection, the linked passage explains shipping times rather than refunds. A citation is a pointer to evidence, not a guarantee that the evidence supports the claim.

**Your task:** Explain how to judge this citation. State what you would need to see in the source before accepting the refund claim.

<details><summary>Need a hint?</summary>

Compare the precise statement in the answer with the precise passage and its conditions. Sharing a general topic is not the same as supporting the claim.

<details><summary>Show answer and explanation</summary>


No. Read the supporting passage and verify the scope, date and meaning of the claim.


</details>
</details>

<a id="c06-l008"></a>
#### 008. Connecting your tools

A connector (an integration that gives an application supported access to another service) gives supported access to an external service. Select the intended account and permissions (rules controlling which actions or data can be accessed), then ask for a specific read or action. Having a connection is different from having permission for every possible use. It does not authorize (check whether the caller may perform the action) unrelated changes or sending the service's information to another destination.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383397)

<a id="c06-l009"></a>
#### 009. Enterprise search

Enterprise search (search across an organization's connected internal information sources) helps find relevant information in connected organizational sources. Access should respect the original source's permissions (rules controlling which actions or data can be accessed). Check the supporting documents, dates and citations (a pointer connecting a claim to its supporting source). If records conflict or may be outdated, explain the uncertainty instead of treating a combined answer as more reliable simply because it sounds complete.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383398)

<a id="c06-l010"></a>
#### 010. Research for deep dives

Use research for a question that needs several sources and a considered conclusion. Set the scope, the evidence you need and the desired output. Separate what you directly observed from what a source claims and what you infer. Check whether the cited material supports the conclusion rather than merely discussing the same subject.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383399)

### Putting it all together

![Diagram: Autonomy changes the shape of collaboration](../assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.


**When should an AI assistant have less freedom to act?**

**Situation:** Compare drafting a disposable study outline with changing a live customer record. An autonomous assistant can choose and perform steps with less turn-by-turn guidance. A mistake may be easy to undo in one case and costly in the other.

**Your task:** Explain when a more supervised approach is appropriate. Include the consequences of errors, reversibility and your ability to judge whether the result is correct.

<details><summary>Need a hint?</summary>

Ask what could go wrong before the next human review. How much control would allow useful work while keeping the consequences manageable?

<details><summary>Show answer and explanation</summary>


When the task is consequential, uncertain or benefits from frequent expert judgment.


</details>
</details>

<a id="c06-l011"></a>
#### 011. Claude in action: use-cases by role

Turn a job responsibility into a specific task with known inputs and a way to judge (the code, model or person that scores an output) quality. Examples include drafting a message, explaining a dataset (a collection of examples used for training, testing or analysis) or preparing a document. Start with a manageable workflow (an organized sequence of steps for doing a task) you can verify. A role label such as 'sales assistant' does not define every action or permission (rules controlling which actions or data can be accessed) the system needs.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383401)

<a id="c06-l012"></a>
#### 012. Other ways to work with Claude

Different Claude interfaces provide different environments and tools. Choose one that fits conversation, files, a codebase (the collection of source files making up a software project) or another supported application. Do not assume that features in one interface exist in all the others. Names and availability can change; check the current documentation when setting up the interface you intend to use.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383402)

### Conclusion & certificate

![Diagram: Completion, understanding and certification are different](../assets/illustrations/completion.svg)

**Remember:** A checked box or assistant-submitted score is not evidence of your independent mastery.

**Example:** Administrative course requirements remain separate from these locally saved study notes.


**How can you check understanding beyond recognizing familiar notes?**

**Situation:** You open a lesson and recognize its terminology. The course page displays a completion mark. You have not yet tried to explain the idea without looking or apply it to a new situation.

**Your task:** Explain what the completion mark does and does not demonstrate. Propose a learning check that would show your own recall and ability to use the concept.

<details><summary>Need a hint?</summary>

Separate the platform's record from something you can personally demonstrate. Could you solve a new example without reading the answer first?

<details><summary>Show answer and explanation</summary>


Close the notes, explain the mechanism and apply it to a new example without looking.


</details>
</details>

<a id="c06-l013"></a>
#### 013. What's next?

Practice on real tasks and note corrections you make repeatedly. Improve prompting, tool choice and verification together. Use the 4D framework (Delegation, Description, Discernment and Diligence: four connected AI collaboration skills) to decide what to delegate (deciding which work to give AI, keep yourself or do together), describe the task clearly, judge (the code, model or person that scores an output) the result and act responsibly. Check learning by explaining a new example yourself, not only by recognizing the notes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385338)

<a id="c06-l014"></a>
#### 014. Certificate of completion

This administrative item provides or displays the course certificate when the provider's requirements are met. A course completion certificate is different from the professional developer certification. Personal certificate links are not included in this public edition. Reading these notes does not itself change a completion record or issue a certificate.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385349)

