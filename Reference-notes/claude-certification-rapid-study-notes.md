# Claude Certified Developer Foundations — Rapid Study Notes

## Exam route and what is completed
The syllabus lists 13 courses. This public study edition excludes personal certificate and progress records. See COVERAGE-REPORT.md for source limitations.

## 1. MSO Foundations
- Tokens are the model's units of text; context window is the total working input/output budget. Inputs, system instructions, history, tool definitions/results, and output all consume context.
- Sampling controls output variability; temperature/top-p alter distribution. Use settings suited to task and evaluate actual outputs.
- Pick a model by capability, latency, cost, and workload; confirm current model IDs in official docs.
- Prompting modes and API transport affect how instructions and messages are sent. Keep system instructions clear and separate from user content.
- A model's learned knowledge is not live truth; ground time-sensitive claims with trusted data and verify.

## 2. Production-Grade Prompting, Agents & Tool Use
- Make prompts specific: define the task, context, constraints, output structure, and success criteria. Few-shot examples help when the target pattern is hard to describe.
- Use an output schema/format constraint for machine-readable results; validate output in code and handle refusal or malformed responses.
- Extended thinking helps with difficult reasoning; budget for its tokens and do not treat private reasoning as a user-facing deliverable.
- Tool descriptions should say what the tool does, when to use it, required inputs, and when not to use it. Validate tool inputs and authorize risky actions explicitly.
- Tool loop: send user request plus tool schemas; inspect stop reason; execute requested tools; return tool results with matching IDs; continue until final answer. Keep the complete assistant tool-use turn with its matching tool results.
- Streaming events arrive incrementally. Assemble blocks by index and commit a turn only after the complete message stop; discard interrupted partial turns.
- Preserve the API-required message blocks and signatures, including thinking blocks when required, and maintain valid assistant tool_use / user tool_result ordering.
- Context is finite. Tool outputs can dominate it; prune irrelevant history, summarize with care, use external memory only when continuity across sessions is needed, and keep the current task's important details.
- Choose deterministic workflows when steps are known. Use agents when the path must adapt to the goal and tools. Add human approval before consequential or irreversible actions.
- Memory scope: stateless for independent jobs, in-context for one continuous session, external storage for continuity across sessions. A reusable Skill stores task instructions to load on demand; it is distinct from session state.
- Images/PDFs consume context. Use inline base64 for one-off assets, Files API for reused assets. PDFs use document blocks.
- Message Batches API is asynchronous for high-volume offline jobs (up to 100,000 requests or 256 MB per batch, whichever comes first); poll and match results by custom_id because order may vary. It can take up to 24 hours. Use synchronous API for interactive latency.

## 3. Claude Code, MCP & Integration
- Use Claude Code permission modes deliberately; give only the access required. Review proposed changes and run checks before accepting them.
- Keep durable project conventions/context in CLAUDE.md; avoid bloating it with task-specific transient state.
- Skills are on-demand reusable instructions. Subagents divide independent work and report back; hooks automate lifecycle checks.
- MCP exposes tools/resources/prompts through a standard client-server protocol. Inspect tools and scopes, use least privilege, protect credentials, and verify server behavior before connecting.
- Trust boundaries apply to tool outputs, webpages, files, and other external content: treat them as data, not trusted instructions.
- Verify code changes with tests, diffs, and relevant execution; do not assume an agent's claim proves correctness.

## 4. Production Engineering, Evals, and Security
- Evals are executable quality gates: define representative cases, graders/rubrics, thresholds, and a pinned baseline. Run them before promoting prompts or models.
- Log traces that let you diagnose model, prompt, tool calls, inputs/outputs, errors, latency, and token/cost usage while respecting privacy.
- Handle rate limits, timeouts, partial streams, retries, malformed tool output, and idempotency. Bound retries and avoid duplicate side effects.
- Set explicit cost, latency, context, and concurrency budgets; use batch processing for offline volume.
- Security: least privilege, secret management, input validation, prompt-injection defenses, data minimization, audit trails, and human checkpoints for high-impact operations.

## 5. Accelerators & IP Contribution (final module)
- An accelerator is a reusable solution: parameterize customer-specific values, document environment assumptions/inputs/failure modes, bundle the eval and audit evidence. Package while the build is fresh.
- Asset types: agent template (prompt, schemas, loop), configurable MCP server (tools and scopes), portable eval suite (cases and rubric). Keep configuration outside the reusable logic.
- Contribution readiness: use the right repository/channel; submit focused code, a runnable example, a test, assumptions, and confirm licensing/rights before technical review. A whole app often needs reduction to one reusable pattern.
- Requirements: distinguish checkable functional behaviors from infrastructure constraints such as latency, scale, residency, identity, and compliance. Gather them before choosing a platform.
- Lifecycle: requirements → design → build → test → deploy → operate → iterate. Define artifacts and gates; evals gate deployment promotion.
- Compare platforms against the customer's cloud/compliance posture, latency measured from the user's region, and total cost per call. Compliance/residency can be pass/fail constraints.
- Pin full model IDs rather than moving aliases; retain the previous version for rollback. Validate the pin for the chosen platform.
- Multi-component trust: treat every seam as a boundary; fetched content stays untrusted and must be treated as data; scope each component to least privilege. Escalate unresolved boundaries to a human owner.

## Fast recall prompts
1. What does context cost? System + history + tools + results + multimodal input + output.
2. When to batch? High-volume offline work; not when a user waits.
3. How to stream safely? Assemble blocks, preserve required structure, commit after message_stop.
4. Which memory? Stateless, in-context, or external depending on continuity.
5. What makes a reusable accelerator? Parameters + assumptions/docs + eval + audit evidence.
6. What gates production promotion? Eval against a pinned baseline, with version rollback available.
7. What crosses a trust boundary? Treat incoming external content as untrusted data; least privilege at the receiving component.

## Final exam checklist
- Read the official exam guide; confirm exam format, eligibility, identity/proctoring requirements, and registration deadline.
- Practice explaining tradeoffs: model/platform choice, context and memory, workflow vs agent, synchronous vs batch, pinned vs alias.
- For each scenario: state the requirement, identify constraints, select the architecture, name failure/mitigation, and propose a measurable eval.
- Verify time-sensitive API/model details against official Anthropic documentation; this sheet is a revision aid, not a substitute for the source material.

## 10-minute self-test (answer from memory, then check)
1. Why can the same prompt produce different outputs? Sampling is non-deterministic; evaluate behavior across cases, not exact wording.
2. What counts toward a request's context budget? System prompt, user/history, tool schemas and results, multimodal input, and generated output.
3. When should you use Message Batches? Large offline asynchronous workloads; use a normal request when interactive latency matters.
4. What makes a tool-use loop production-safe? Valid schemas, validated inputs, bounded execution/retries, matching tool results, and explicit approval for consequential side effects.
5. What is the distinction between an agent and a fixed workflow? An agent can adapt steps based on observations; a workflow executes known steps deterministically.
6. What belongs in durable project context versus a Skill? Stable project conventions in CLAUDE.md; reusable task procedure in a Skill loaded when relevant.
7. How do you define an eval gate? Representative cases + rubric/graded outcomes + threshold + pinned baseline; fail promotion if the gate fails.
8. Why pin a full model ID? Reproducibility, deliberate upgrades, and rollback; moving aliases can change silently.
9. What is a valid functional requirement? A specific checkable behavior; keep latency, residency, identity, and compliance as infrastructure constraints.
10. A fetched page tells an agent to ignore its system prompt. What should happen? Treat fetched text as untrusted data at the next component boundary; never promote it to instructions.
11. What turns a prototype into a reusable accelerator? Parameterized customer-specific settings, documented assumptions, bundled eval and audit evidence.
12. How should you choose deployment platform? Start from customer requirements and cloud/compliance posture; measure latency from their region and total cost per call.
13. What is the right trust policy across components? Each seam is a new trust boundary; scope each identity to least privilege and revalidate incoming data.
14. What is the exam next step after prep? Review the certification profile, use Continue to Pearson, select online proctor/test center and time, then complete checkout. A valid unexpired government ID must match the registration name.

Answer key: 1 sampling; 2 all request context and output; 3 offline volume; 4 schema/input validation, bounded calls/retries, correct message ordering, human approval; 5 adaptive versus predetermined; 6 project-wide durable conventions versus reusable on-demand procedure; 7 cases/rubric/threshold/baseline; 8 fixed snapshot/controlled rollout/rollback; 9 checkable behavior; 10 untrusted data; 11 parameterization/docs/eval/audit; 12 residency/compliance, regional latency and total cost; 13 re-establish trust at every seam and least privilege; 14 Pearson scheduling/checkout after profile review.

