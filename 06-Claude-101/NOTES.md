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

Claude is an AI assistant that can work with language, analyze information, and help with tasks such as writing or coding. It produces responses from its learned patterns and the information available in the session. Its practical abilities also depend on the interface, instructions, files, and connected tools it can actually use.

For example, Claude can help explain a spreadsheet if you supply the relevant data in a supported form. Access to a calendar requires an appropriate connection and permission. Without that access, it can suggest a meeting message but cannot honestly confirm that it has booked the meeting. A well-written reply does not prove that an external action occurred.

Treat Claude as a capable collaborator whose work still needs suitable evidence and review. Ask for sources when facts matter, inspect important outputs, and confirm which tools were used. Distinguish an explanation, a draft, and a completed action. That distinction helps you choose useful tasks while avoiding assumptions about capabilities that are unavailable in your current session.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383389)

<a id="c06-l002"></a>
#### 002. Your first conversation with Claude

A good first conversation gives Claude enough background to understand the result you need. State the task, who the output is for, and any limits that matter. Context means the relevant information around the task. It can include a document, an example, a deadline, or the reason you need the answer.

Instead of saying “write a payment message,” explain that a customer's payment failed, the reader has no technical knowledge, and the message must offer a clear next step. Supply any confirmed reason for the failure. If the cause is unknown, say so. Ask for a short draft that avoids blaming the customer or promising an unsupported fix.

Read the response against those requirements and give specific feedback. “Explain what the customer should do after checking the card details” is more useful than “make it better.” You do not need a perfect opening prompt. A focused exchange can improve the result, provided that each correction identifies a real missing detail or misunderstanding.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383390)

<a id="c06-l003"></a>
#### 003. Getting better results

Improving a response starts with identifying why it missed the goal. The problem may be missing evidence, unclear instructions, a wrong assumption, or an unavailable capability. Adding a longer prompt helps only when the additional information addresses that cause. Extra wording can otherwise distract from the instruction that matters most.

Suppose you ask for beginner study notes and receive a list of unexplained technical terms. The useful correction is to request context, plain definitions, and a worked example for each concept. If the notes contain an incorrect date, however, clearer writing alone will not fix it. You need a reliable source and a factual correction.

Compare the revised answer against the original task and another realistic example. This is evaluation: checking work using stated criteria. Ask whether the answer became more accurate, relevant, understandable, or usable. Keep improvements that solve the actual problem. Repeated corrections can become a reusable instruction, but they still need checking when the task or audience changes.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383392)

<a id="c06-l004"></a>
#### 004. How you'll work with Claude on your desktop

Working with Claude on a desktop can range from a conversation to a task carried out with files and tools. Choose the amount of independence according to the work and its consequences. Delegation means giving responsibility for a defined piece of work. It is most useful when the goal, allowed actions, and expected result are clear.

For example, you might discuss an outline together before asking Claude to draft a document. For a folder of reports, you could request a summary of named files and require references to the evidence. Editing a codebase needs a different boundary: identify the project, the change to make, and the checks that should show the change works.

Decide how you will review the output before starting, especially when the work affects other people or important records. A draft needs a content check; a file change needs inspection of the saved result. Giving tools or access does not remove the need for judgment. Match the review to what Claude was actually asked to accomplish.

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

A project keeps related work and reference material together so that you do not need to repeat stable background in every conversation. Useful material includes the purpose of the work, audience needs, and documents that remain relevant across tasks. Project instructions describe lasting preferences. A one-time request belongs in the conversation for that particular task.

Imagine preparing a series of lessons for the same beginner. A project could hold the course outline, the intended reading level, and the rule that technical terms need plain explanations. A new conversation can then focus on one lesson. Keep changing information, such as a temporary deadline or an unverified estimate, clearly labeled so it does not become a lasting assumption.

Do not assume that organizing chats in a project makes every past message available in every future session. Check what the chosen interface includes and supply important missing evidence. Review reference material as it ages. A smaller set of current, relevant sources usually provides better guidance than a large collection containing contradictory instructions and outdated facts.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383393)

<a id="c06-l006"></a>
#### 006. Creating with artifacts

An artifact is a substantial output presented in a separate working area, such as a document, a code file, or an interactive page. The separate view makes it easier to inspect and revise the result as a whole. It also lets a conversation refer to a concrete version instead of repeatedly describing what the finished work might look like.

Suppose you ask for a revision guide. After the first version appears, check whether it includes every topic and whether a beginner can follow the examples. Request a focused change such as expanding one unclear explanation. If the artifact is interactive, try the controls. A polished preview can still contain a broken link, an inaccurate statement, or missing material.

Before sharing or exporting, inspect the actual version the recipient will receive. Check content, private information, links, and the reading experience in the intended format. An artifact's presentation helps you review the work, but does not guarantee correctness. Keep evidence about what was checked separate from assumptions based on how complete or attractive the preview appears.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383394)

<a id="c06-l007"></a>
#### 007. Working with skills

A Skill packages a reusable procedure and supporting material for a recurring kind of work. It explains when the procedure applies and how to carry it out. A useful Skill captures a method, such as reviewing a document against a checklist, rather than merely giving a broad role such as “be an excellent editor.”

For example, a report-writing Skill might define the required sections, supply a template, and explain how to verify totals. Claude still needs the report data and the tools used by the procedure. A reference to a spreadsheet program does not install that program. An instruction to read a service does not connect an account or grant access.

Check the Skill's requirements before relying on its result. Confirm that the expected files, packages, permissions, and tools are present in the current environment. Then inspect a real output. Keep the distinction clear: the Skill supplies reusable know-how, while tools and connections provide the ability to carry out particular operations. Both need to fit the task.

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

A connector provides supported access between Claude and an external service, such as a document store or another work tool. The connection makes some operations available under a particular account and permission set. Permission describes what access is allowed. It does not automatically mean that every possible operation is appropriate for the task you requested.

If you connect a document service to summarize a project brief, identify the intended document and ask for that summary. Access to the service does not imply that Claude should edit unrelated files or send their contents elsewhere. Reading information, changing it, and sharing it are separate actions with different consequences. The request should make the intended action clear.

Check which account is connected, what access it provides, and whether the requested operation actually succeeded. A connector can be configured yet fail during a real request. Review the source or saved result when accuracy matters. Keep sensitive information within the destinations and purposes you intended, even when the technical connection would allow a wider action.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383397)

<a id="c06-l009"></a>
#### 009. Enterprise search

Enterprise search helps locate information across an organization's connected sources. The useful part is not merely finding matching words, but finding material that answers the actual question. Search results may come from documents written at different times by different teams. An answer needs to preserve those differences rather than blending conflicting records into one confident statement.

Suppose you ask which expense policy applies to an upcoming trip. Search may find an older handbook and a newer finance notice. Read the supporting passages and dates, then establish which source governs that situation. A citation is a pointer to evidence. It helps only when the linked material supports the specific claim made in the answer.

Access must follow the original source's permissions, so a search tool should not expose records a user cannot otherwise read. Missing results do not prove that no policy exists. State uncertainty when sources conflict, access is incomplete, or a document may be outdated. A shorter answer with clear evidence is more useful than an unsupported appearance of completeness.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383398)

<a id="c06-l010"></a>
#### 010. Research for deep dives

Research is appropriate when a question needs several sources, comparison, and a considered conclusion. Begin by deciding the scope: what question you are answering, which evidence matters, and what form the result should take. A focused research question makes it easier to distinguish useful evidence from material that is interesting but does not answer the task.

For example, comparing two tools for a small team might require official feature information, the team's requirements, and evidence about practical limitations. Keep three things separate: what you observed directly, what a source claims, and what you infer from it. An inference is a conclusion drawn from evidence, rather than a fact directly stated by that evidence.

Check that every important conclusion is supported by the cited passage and that the information is current enough for the decision. Several websites repeating the same unsupported claim do not create independent confirmation. Explain gaps and disagreements. Research is strongest when another reader can follow the evidence and understand why the conclusion fits, including where the conclusion remains uncertain.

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

A role describes an area of responsibility, but a useful AI task needs a more precise boundary. “Help with sales” could mean researching a customer, drafting a message, analyzing a report, or updating records. Each task needs different information and permissions. Define the input, intended output, and quality check before deciding how Claude can help.

For example, a teacher might supply lesson material and ask for questions that test understanding through new situations. A finance colleague might supply a table and ask for an explanation of a difference between totals. In both cases, the person provides subject knowledge and checks the result. The assistant's job is specific enough to review.

Start with a manageable task whose outcome you can verify. If it succeeds consistently, consider a broader workflow, meaning a connected sequence of tasks. Avoid treating a broad job title as permission for every associated action. The most useful arrangement assigns work according to capability, access, and the consequences of an error, rather than enthusiasm for automation alone.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/383401)

<a id="c06-l012"></a>
#### 012. Other ways to work with Claude

Claude can appear in different interfaces, each with its own way of handling conversations, files, tools, and actions. An interface is the environment through which you use the assistant. Choosing one is a practical decision about the work. A conversation about a document and an agent editing a codebase need different kinds of access and review.

For example, a chat interface may suit discussing an idea and refining a draft. A code-oriented environment may suit inspecting files and running project checks. Another supported integration may work inside an existing application. Do not infer that a capability available in one environment, such as a particular tool or file action, also exists in another.

Before starting, check how the selected interface receives information, stores work, and asks for permission. Product names, supported features, and setup steps can change, so use current official instructions when installing or configuring it. The enduring lesson is to match the environment to the task and verify the capabilities of the actual session you are using.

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

The next step is deliberate practice on work you understand well enough to review. Choose a task with a clear outcome, such as explaining a familiar topic or revising a short document. Keep a record of recurring corrections. That record shows whether you need to improve instructions, provide better evidence, choose a different tool, or strengthen verification.

Use the 4D framework on one example. Delegation decides which part to give AI. Description communicates the desired result and working approach. Discernment checks the output and interaction. Diligence concerns responsible choices and use. For study notes, you might delegate a draft, specify beginner-friendly explanations, check the facts, and disclose assistance when the setting requires it.

Test learning by explaining a fresh example without copying the notes. If you can describe why a response failed and how you would improve it, you understand more than a familiar list of features. Build the habit of checking completed work. Effective collaboration depends on informed judgment as well as the ability to write a detailed prompt.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385338)

<a id="c06-l014"></a>
#### 014. Certificate of completion

A certificate of completion is an administrative record issued when a course provider's requirements have been met. It may show that a learner finished the relevant course steps. Those requirements belong to the provider. Reading a separate study guide does not change the provider's completion record, submit a quiz, or cause a certificate to be issued.

For example, a learner may use these notes to review before returning to the course portal. The portal remains the place to check outstanding requirements and the certificate made available for that account. Personal certificate links are excluded from this public study pack. A link that works for one learner may not be a shareable public record.

Keep a course completion certificate separate from a professional developer certification. They represent different processes and may have different assessments. Also separate a recorded completion from present understanding: a learner can finish a course and still need practice. Use the administrative record for its stated purpose, and use new examples and explanations to judge what you can actually apply.

[Source lesson/module](https://anthropic-partners.skilljar.com/claude-101/385349)

