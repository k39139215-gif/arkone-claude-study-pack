# 10. AI Fluency: Framework & Foundations

15 listed lessons/screens.

**Source basis:** The 14 non-certificate lesson pages were inspected during this comparison, including their summaries, takeaways and exercises. The certificate item is administrative. These are concise paraphrased study adaptations rather than video transcripts. Attribution: Rick Dakan, Joseph Feller and Anthropic; the inspected course pages state CC BY-NC-SA 4.0.

[Official course/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations)

## Expanded reference notes

- [claude-101-study-notes.md](../Reference-notes/claude-101-study-notes.md)

## Lesson-by-lesson revision

### Introduction to AI Fluency

![Diagram: Use the four competencies together](../assets/illustrations/fluency-4d.svg)

**Remember:** The 4Ds apply to a simple draft as well as a more autonomous task.

**Example:** AI Fluency framework credit: Rick Dakan, Joseph Feller and Anthropic.

<details><summary>Check yourself: Which competency is used when you verify a generated explanation before sharing it?</summary>

Discernment evaluates it; deployment diligence means taking responsibility for the version you share.

</details>

<a id="c10-l001"></a>
#### 001. Introduction to AI Fluency

AI Fluency means collaborating with AI effectively, efficiently, ethically and safely. The course teaches durable collaboration skills rather than temporary prompt tricks. Use the 4Ds together and practice on concrete tasks. Begin by identifying where you currently struggle and what a useful collaboration would achieve.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291863)

### The AI Fluency Framework

![Diagram: Autonomy changes the shape of collaboration](../assets/illustrations/collaboration-modes.svg)

**Remember:** These are different collaboration patterns, not a ranking from bad to good.

**Example:** Example: format a table, co-develop a plan, or investigate a bounded issue with tools.

<details><summary>Check yourself: When is less autonomy a reasonable choice?</summary>

When the task is consequential, uncertain or benefits from frequent expert judgment.

</details>

<a id="c10-l002"></a>
#### 002. Why do we need AI Fluency?

Automation asks AI to carry out a specified task. Augmentation uses it as a thinking/execution partner. Agency sets up more independent action under defined goals and boundaries. These are collaboration patterns, not a ladder where greater autonomy is always better.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291870)

<a id="c10-l003"></a>
#### 003. The 4D Framework

Delegation decides what to hand to AI; Description communicates the intended result and interaction; Discernment evaluates what happens; Diligence keeps the work responsible. Apply all four whether you ask for a single draft or configure a longer-running agent.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291876)

### Deep Dive 1: What is Generative AI?

![Diagram: Generation is not a verified fact lookup](../assets/illustrations/genai.svg)

**Remember:** The model can produce plausible text even when the necessary evidence is absent.

**Example:** This is a simplified conceptual model, not a diagram of a full training architecture.

<details><summary>Check yourself: What can ground an answer about a current customer order?</summary>

An authorized lookup of the actual order, followed by checking that the answer matches that record.

</details>

<a id="c10-l004"></a>
#### 004. Generative AI fundamentals

Generative models produce new content from learned patterns and supplied context. The course introduces training, model architectures and finite context. Generation is different from guaranteed retrieval of a verified fact. Ask what evidence or tools are needed for your particular task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291879)

<a id="c10-l005"></a>
#### 005. Capabilities & limitations

AI can work across language tasks and adapt within a conversation, but may hallucinate, lack current knowledge or struggle with reasoning and limited context. Combine model capabilities with domain judgment and external checks. Plausibility alone cannot establish factual accuracy.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291880)

### Delegation

![Diagram: Decide how to divide the work](../assets/illustrations/delegation.svg)

**Remember:** Consider expertise, consequence and verifiability when choosing what to delegate.

**Example:** Example: AI drafts study cards; the learner verifies facts and practices independent recall.

<details><summary>Check yourself: Can you safely judge an AI result in a domain you do not understand?</summary>

Not from fluency alone. Add reliable external checks or appropriate human expertise.

</details>

<a id="c10-l006"></a>
#### 006. A closer look at Delegation

Problem awareness clarifies the goal and work involved. Platform awareness identifies what the chosen system can and cannot do. Task delegation allocates work between you, AI and collaboration. Consider consequence, expertise and verifiability rather than handing over everything technically possible.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291883)

<a id="c10-l007"></a>
#### 007. Project planning and Delegation

Choose a manageable multi-step project, define success and break it into tasks. For each task, identify required skills, suitable AI capabilities and the human contribution. Save the plan and revisit assumptions. Example: AI can draft study cards, while you verify them and practice answering without assistance.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291886)

### Description

![Diagram: Describe the product, process and interaction](../assets/illustrations/description.svg)

**Remember:** A prompt can specify the output clearly but still leave the working method ambiguous.

**Example:** Example product: beginner notes. Process: worked examples. Performance: concise and patient.

<details><summary>Check yourself: Give one example of process description for a study-notes task.</summary>

Use the supplied lesson as evidence, explain one concept at a time and verify each example.

</details>

<a id="c10-l008"></a>
#### 008. A closer look at Description

Product description specifies output, audience, format and style. Process description guides the method. Performance description sets the desired collaboration behavior, such as concise feedback or challenging assumptions. Missing one dimension can cause an apparently reasonable response to miss your real need.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291891)

### Deep Dive 2: Effective prompting techniques

![Diagram: A useful prompt supplies the missing contract](../assets/illustrations/prompt-structure.svg)

**Remember:** Improve the missing requirement instead of adding more words everywhere.

**Example:** Example: extract an order ID and delivery date only from the supplied ticket.

<details><summary>Check yourself: An extractor invents a delivery date absent from the input. What constraint is missing?</summary>

Specify that unsupported fields must be null or explicitly unknown, then validate that rule.

</details>

<a id="c10-l009"></a>
#### 009. Effective prompting techniques

Supply context, demonstrate an output pattern, define constraints, split complex work into useful stages, allow deliberation where supported and define role/tone. Iterate based on a specific failure. You can ask the assistant to help clarify your prompt, but judge whether the added detail helps the actual task.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291895)

### Discernment

![Diagram: Judge more than whether the answer sounds good](../assets/illustrations/discernment.svg)

**Remember:** Domain knowledge and evidence make evaluation stronger than a first impression.

**Example:** Assess evidence and concise explanations, not private hidden reasoning.

<details><summary>Check yourself: A reply is polite but cites the wrong invoice. Which judgment fails?</summary>

Product accuracy fails, and the observable evidence-selection process needs inspection.

</details>

<a id="c10-l010"></a>
#### 010. A closer look at Discernment

Product discernment checks the result's accuracy and relevance. Process discernment examines observable method, evidence and attention gaps. Performance discernment checks how useful the interaction was. Domain expertise helps spot subtle errors. Assess evidence and concise explanations rather than requiring private internal reasoning.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291898)

### The Description-Discernment loop

![Diagram: Improve a conversation with precise feedback](../assets/illustrations/conversation.svg)

**Remember:** Specific feedback teaches the needed correction better than make it better.

**Example:** Example: turn an API explanation into notes for someone making their first request.

<details><summary>Check yourself: The explanation is too advanced. What feedback helps?</summary>

Name the audience, ask for unfamiliar terms to be defined and request a concrete worked example.

</details>

<a id="c10-l011"></a>
#### 011. The Description-Discernment loop

Describe the task, inspect the result, give precise feedback and refine the instructions or plan. Repeat while quality improves, then decide what to keep. Example: request beginner notes, notice unexplained jargon, ask for concrete examples and test your understanding on an unfamiliar scenario.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291901)

### Diligence

![Diagram: Responsibility continues after generation](../assets/illustrations/diligence.svg)

**Remember:** A disclosure does not excuse an unverified result; verification does not remove disclosure duties.

**Example:** Expectations differ by academic, professional and personal context.

<details><summary>Check yourself: If AI drafted a report, who owns the final claims you publish?</summary>

You remain responsible for the version you use or share, including appropriate verification and disclosure.

</details>

<a id="c10-l012"></a>
#### 012. A closer look at Diligence

Creation diligence concerns the systems and working methods you choose. Transparency diligence concerns appropriate disclosure of AI's contribution. Deployment diligence means verifying and taking responsibility for work you use or share. Expectations depend on context. State what AI helped with, what you checked and what limitations remain.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291904)

### Conclusion & certificate

![Diagram: Recall the mechanism before checking the notes](../assets/illustrations/memory-recall.svg)

**Remember:** Recognition feels familiar; retrieval and transfer reveal whether you can use the idea.

**Example:** Use the self-check answer only after making your own prediction.

<details><summary>Check yourself: You remember the phrase tool loop. What practical question tests the concept?</summary>

Explain who executes a tool and how its result is matched to the model's pending request.

</details>

<a id="c10-l013"></a>
#### 013. Conclusion

The 4Ds reinforce each other across automation, augmentation and agency. Fluency develops through practice, feedback and reflection. A useful personal policy names tasks you will delegate, sensitive-data boundaries, quality checks and when/how you disclose assistance.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/291908)

<a id="c10-l014"></a>
#### 014. Certificate of completion

This administrative item records completion and provides a certificate when requirements are met. Certificate requirements are managed by the course provider. It is separate from the professional developer certification and does not by itself establish recall or practical mastery.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/309598)

<a id="c10-l015"></a>
#### 015. Additional activities

Build a personal fluency plan, reusable prompt library and examples of effective feedback. Practice with an expert topic, a new topic or a constrained puzzle. Compare outputs against clear criteria, record where your judgment mattered and choose one or two competencies to improve deliberately.

[Source lesson/module](https://anthropic-partners.skilljar.com/ai-fluency-framework-foundations/314863)

