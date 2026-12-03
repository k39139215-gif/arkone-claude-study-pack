# 01. MSO Foundations

8 listed lessons/screens.

**Source basis:** The lesson titles and learning objectives were checked against the captured course outline. Explanations synthesize that outline and earlier saved revision notes. The full underlying partner-module screens were not newly read during this comparison. These are study summaries, not complete transcripts or official checkpoint answers.

[Official course/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

## Expanded reference notes

- [claude-certification-rapid-study-notes.md](../Reference-notes/claude-certification-rapid-study-notes.md)

## Lesson-by-lesson revision

### Orientation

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

<a id="c01-l001"></a>
#### 001. What you will be able to do by the end

Learn how tokens (small pieces of text or other input processed by a model), context (the instructions and information available to the model for its current response), sampling (choosing among possible next tokens, which can produce different wording), model choice, examples and request patterns affect a Claude application. Explain why a result happened, rather than remembering only the name of a setting. For example, a request can fail because it contains too much text, even when the instructions are clear.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### How LLMs Behave

![Diagram: A context window has competing uses](../assets/illustrations/context-budget.svg)

**Remember:** Keep useful evidence and reserve room for the response. More history is not always better.

**Example:** Conceptual space allocation only. The segment widths are not real token counts or model limits.


**Check yourself: If a tool returns an entire database dump, what part of the request gets crowded out?**

<details><summary>Need a hint?</summary>

Which other information and future output must share the same limited working space?

<details><summary>Show answer and explanation</summary>


Other useful context and response space. Retrieve the needed rows or fields instead.


</details>
</details>

<a id="c01-l002"></a>
#### 002. How LLMs behave: tokens, context, sampling, non-determinism

Tokens are small pieces of text or other input that a model processes; a token is not always a whole word. Instructions, earlier messages, tool descriptions, tool results and the response all use the available context budget (the amount of working space available for the input and response). Sampling chooses among possible next tokens, so repeated runs can use different wording. Check the required behavior and the stop reason (the response field explaining why generation paused or ended), including whether the answer was cut short. Non-determinism means the possibility of different outputs from repeated runs with the same input.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Models & Reasoning

![Diagram: Pick a configuration for the task](../assets/illustrations/model-choice.svg)

**Remember:** Compare configurations on the same representative tasks before choosing a default.

**Example:** No model ranking or current pricing is implied by these three decision criteria.


**Check yourself: The cheapest call needs five retries. Is it necessarily the cheapest workflow?**

<details><summary>Need a hint?</summary>

Count the whole job, including repeated attempts and waiting, rather than one call.

<details><summary>Show answer and explanation</summary>


No. Compare total cost, success rate and latency across the complete workflow.


</details>
</details>

<a id="c01-l003"></a>
#### 003. Model options and reasoning modes

Choose a model by comparing answer quality, latency (the time you wait for a response) and total cost. Choosing extra reasoning (the model working through a task before giving its answer) is a separate decision: it can use more time and tokens (small pieces of text or other input processed by a model) without improving a simple task. Compare models on examples similar to your real work. Before copying a course example into code, check the current model identifiers and supported reasoning settings.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Prompting Modes

![Diagram: Examples teach the output pattern](../assets/illustrations/prompt-modes.svg)

**Remember:** Use examples to clarify the pattern and edge cases; every example also occupies context.

**Example:** Example: route tickets into billing, technical support or an explicit unknown category.


**Check yourself: Why can three nearly identical easy examples fail on an ambiguous ticket?**

<details><summary>Need a hint?</summary>

Which difficult type of input do the examples never demonstrate?

<details><summary>Show answer and explanation</summary>


They never demonstrate the ambiguous boundary. Add a representative edge case and its rule.


</details>
</details>

<a id="c01-l004"></a>
#### 004. Prompting modes: zero-shot, one-shot, multi-shot

Zero-shot (giving instructions without a worked example) prompting gives instructions without an example. One-shot (giving one worked example along with the instructions) adds one example; multi-shot (giving several worked examples along with the instructions) adds several. Examples show the required format and how to handle unclear cases, but they also use tokens (small pieces of text or other input processed by a model). Keep examples consistent with the instructions. If every example is easy, the model may not learn what to do with a difficult case.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Technical Substrate

![Diagram: Your application owns the request and response](../assets/illustrations/api-request.svg)

**Remember:** Do not assume every response is one finished text answer.

**Example:** Conceptual API flow. Use current documentation for exact SDK fields and supported settings.


**Check yourself: A valid response asks to use a tool. Should the application return it as the final answer?**

<details><summary>Need a hint?</summary>

Does this response contain the requested answer or ask your application to do another step?

<details><summary>Show answer and explanation</summary>


No. Validate and run the authorized tool request, return its result and continue the loop.


</details>
</details>

<a id="c01-l005"></a>
#### 005. The technical substrate: SDKs, REST, streaming, async

REST (an approach to web APIs that commonly uses HTTP to access or change resources) is a way for an application to communicate with a service through HTTP (the communication protocol commonly used by websites and web APIs) requests. SDKs (a package of ready-made programming helpers for working with a service) provide ready-made code for sending requests and reading responses. Streaming delivers a response in pieces. Async (letting a program do other work while an operation waits) code can do other work while a request waits. A batch service accepts independent jobs for later processing; sending ordinary requests one after another is different.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

### Module Wrap-up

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

<a id="c01-l006"></a>
#### 006. Module quiz

Review tokens (small pieces of text or other input processed by a model) versus words, current context (the instructions and information available to the model for its current response) versus saved memory, and model choice versus reasoning (the model working through a task before giving its answer) settings. Explain the difference between streaming (delivering output in pieces as it becomes available) and batching (submitting independent jobs for processing later, with a result for each job) in your own words. The original scored quiz questions are not included here. These notes help you revise; they do not submit an assessment for you.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. A prompt has room for 8,000 units of input and output together. Its input already uses almost all of that space. Why can a long answer fail?**

<details><summary>Need a hint?</summary>

Draw one box for the available working space. Which parts must fit inside it?

<details><summary>Show answer and explanation</summary>

**Answer:** The input leaves too little room for the response. Reduce irrelevant input or request a shorter answer, using the actual limits of the chosen model.

**Why:** The context budget is shared working space. A token is a small processing unit, not necessarily a whole word; counting words alone can mislead you.

</details>
</details>

**2. Two runs extract the same correct order number but explain it differently. Should an exact-wording test reject one?**

<details><summary>Need a hint?</summary>

Separate what the task requires from how the sentence happens to be phrased.

<details><summary>Show answer and explanation</summary>

**Answer:** No, unless the task explicitly requires that exact wording. Check the order number, required format and support in the source.

**Why:** Sampling can change wording. An exact-text test can reject a correct answer when meaning and data are what matter.

</details>
</details>

**3. You need to classify tickets, including unclear complaints. Are three almost identical easy examples enough?**

<details><summary>Need a hint?</summary>

Which kind of case has the model not been shown how to handle?

<details><summary>Show answer and explanation</summary>

**Answer:** Add a realistic unclear or boundary example and explain the allowed category or unknown result. Keep it consistent with the instructions.

**Why:** Examples teach a pattern. Easy cases alone leave the difficult decision boundary unspecified.

</details>
</details>

**4. Should a simple known-ID lookup always use the most capable model with the largest reasoning setting?**

<details><summary>Need a hint?</summary>

Which measured benefit would justify the added waiting time and cost?

<details><summary>Show answer and explanation</summary>

**Answer:** No. Compare suitable models and reasoning settings on realistic examples. Use extra capability only when its benefit justifies its cost and delay.

**Why:** Model choice and reasoning effort are separate decisions. A larger setting does not automatically improve a simple lookup.

</details>
</details>

**5. You have 2,000 independent summaries needed tomorrow, while a user chat needs an answer now. Which work may suit batching?**

<details><summary>Need a hint?</summary>

Which work can wait, and which work has an immediate response deadline?

<details><summary>Show answer and explanation</summary>

**Answer:** The independent summaries may suit a supported batch service. Use an appropriate interactive request for the chat. Streaming can show that chat response as it arrives.

**Why:** Batching processes submitted jobs later. Streaming delivers one response in pieces. An ordinary for-loop is not automatically a provider batch service.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l007"></a>
#### 007. Exercise: predict the behavior

Predict what happens in four situations: too much context (the instructions and information available to the model for its current response) leaves less room for useful evidence; an output limit cuts off an answer; changing wording makes exact-text tests unreliable; and independent jobs that can wait may suit batching (submitting independent jobs for processing later, with a result for each job). Explain the cause of each result rather than remembering only the preferred setting.


**Try it yourself — original revision practice.** Try first, then reveal a hint and the answer.

**1. Match these failures to their causes: an answer is cut short; follow-up requests grow; exact-text tests reject equivalent answers.**

<details><summary>Need a hint?</summary>

Consider output space, accumulated history and variation in phrasing separately.

<details><summary>Show answer and explanation</summary>

**Answer:** Check the output limit or stop reason for the short answer; inspect repeated or oversized context for growth; grade the required behavior instead of incidental wording for equivalent answers.

**Why:** The same visible complaint—bad output—can come from different layers. Use evidence that distinguishes the cause.

</details>
</details>

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

<a id="c01-l008"></a>
#### 008. Recap: five takeaways

Keep track of tokens (small pieces of text or other input processed by a model), read stop reasons (the response field explaining why generation paused or ended), expect some variation, choose the model and reasoning (the model working through a task before giving its answer) settings separately, and match the request method to the task. A fluent answer can still be wrong. Check important facts against evidence and check that an action actually produced the requested result.

[Source lesson/module](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations)

