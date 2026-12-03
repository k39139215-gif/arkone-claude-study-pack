# Claude 101 — Fast Study Notes

## 1. Claude fundamentals
- Claude is a general AI assistant for writing, research, coding, analysis, problem-solving, and file creation.
- Effective prompts have three parts: **set the stage** (context (the instructions and information available to the model for its current response)), **define the task** (what to do), and **specify rules** (format, tone, constraints).
- Start with a clear request, then iterate. Treat the first answer as a draft and refine it through follow-up instructions.

## 2. Fixing common response problems
- Too generic: add context (the instructions and information available to the model for its current response) about the audience, role, situation, and constraints.
- Too long/short: specify a target such as “under 100 words,” “two paragraphs,” or “comprehensive.”
- Wrong format: show an example or explicitly describe the structure (for example, bold headings plus bullets).
- Possible factual errors: verify important claims independently; ask for sources or confidence; use web search when current grounding (connecting an answer to actual supporting evidence) matters.
- Wrong tone: name the tone directly (conversational, authoritative, concise, apologetic, etc.).

## 3. AI Fluency: the 4D framework
- **Delegation:** decide what to hand to AI and what needs human judgment.
- **Description:** communicate the task, desired output, behavior, and interaction clearly.
- **Discernment:** evaluate quality, accuracy, appropriateness, and improvements.
- **Diligence:** use AI responsibly, transparently, ethically, and with accountability.

## 4. Choosing a desktop workflow
- **Chat:** turn-by-turn brainstorming, drafting, editing, and thinking together.
- **Cowork:** hand off a multi-step outcome; Claude plans, executes, saves files, and can use folders, schedules, subagents (a separate AI worker handling a limited task and returning its findings), connectors (an integration that gives an application supported access to another service), browser use, and plugins (a distributable package of related capabilities, instructions or settings).
- **Code tab / Claude Code:** read, write, test, and run code in a codebase (the collection of source files making up a software project). It supports local or cloud environments, visual diffs (the exact lines or content added, removed or changed), terminal commands, and Git.
- Choose the shape of the work first: an evolving conversation means Chat; a finished multi-step deliverable means Cowork; software work means Code.

## 5. Projects
- Projects are self-contained workspaces with chat history, persistent knowledge, and project instructions.
- Upload reusable reference files once; conversations in the project can use them automatically.
- Project instructions can set tone, expertise level, response style, and operating rules.
- When a knowledge base nears context (the instructions and information available to the model for its current response) limits, Claude retrieves only relevant material (RAG (retrieval-augmented generation: finding relevant evidence before asking the model to answer)), expanding effective capacity by up to 10x.
- Team sharing permissions: **Can view**, **Can edit**, and **Owner**.
- Best practice: start focused, keep files current, use descriptive filenames, write specific instructions, and mention relevant filenames in prompts.

## 6. Artifacts
- An artifact (a substantial output kept as a separate document, code file or interactive item) is a standalone output such as a document, deck, design, dashboard, prototype (an early working version used to test an idea), diagram, code file, or interactive page.
- On paid plans, artifacts are saved in the Artifacts tab; on Free, they remain with the creating conversation.
- Claude can create **Designs**, **Slides**, and **Docs**; dashboards and interactive tools can also be made.
- Edit three ways: directly, by commenting on the exact element, or by asking in the conversation.
- Sharing controls include view/comment/edit depending on artifact and plan. Export formats include PPTX, PDF (a document format that preserves page layout), HTML, Google Docs, and DOCX where supported.
- Prompt for the deliverable, describe the end user, be specific, and ask Claude to refresh connected data when a chart or diagram needs current values.

## 7. Skills
- Skills (a reusable set of task instructions and supporting files) are folders containing instructions, scripts, and resources that Claude loads dynamically for specialized, repeatable tasks.
- Anthropic-built Skills handle Excel, Word, PowerPoint, and PDF (a document format that preserves page layout) creation; custom Skills encode your own workflows (an organized sequence of steps for doing a task), brand rules, or methodology.
- Enable **Code execution and file creation**, then manage Skills in Settings → Capabilities (operations or kinds of interaction a system supports).
- Create a custom Skill by describing the workflow, answering Claude’s questions, uploading examples/templates, and saving the generated Skill.
- Key distinction: **Projects store knowledge; Skills perform tasks.**
- Only install custom Skills from trusted sources and review external Skill contents before use.

## 8. Connectors and MCP
- Connectors (an integration that gives an application supported access to another service) give Claude access to tools and data such as Google Drive, Notion, Slack, Asana, Gmail, Jira, and more.
- They can retrieve (finding and fetching relevant information) information and, where permitted, create or modify content.
- MCP (Model Context Protocol) is the open standard behind connectors—like USB-C for AI.
- Types: web connectors for cloud services and desktop extensions for local files/native apps.
- Setup: open the connectors directory, choose a service, authenticate (check who the caller is), and grant only needed permissions (rules controlling which actions or data can be accessed).
- Claude can access only what **you** can access; permissions are scoped and revocable.

## 9. Enterprise Search
- Available on Team and Enterprise plans when an Owner/admin enables it.
- It provides an “Ask [Org]” project that searches connected organizational sources and cites results.
- Admin setup connects document and chat sources (for example, Drive/SharePoint plus Slack/Teams), names the project, and finishes setup.
- Users authenticate (check who the caller is) their own services, then ask cross-source questions about policies, updates, projects, onboarding, and decisions.
- Security: results respect the original service permissions (rules controlling which actions or data can be accessed); conversations stay private and connected data is not separately indexed/stored.

## 10. Research
- Research is systematic, agentic, multi-source investigation—not a single lookup.
- Claude plans, runs multiple searches, follows leads, synthesizes findings, and provides citations (a pointer connecting a claim to its supporting source).
- Use it for market analysis, literature reviews, competitor research, and complex questions requiring many sources.
- Prompt tips: state the goal, request sections/structure, provide constraints (budget, geography, dates), and ask Claude to refine the prompt first if needed.
- Enable it from the + menu; web search must be enabled. It may take minutes because it performs many searches.

## 11. Role-based use cases
- General: project status reports, user-feedback analysis, brand-guideline Skills (a reusable set of task instructions and supporting files).
- Sales: battle-card libraries, deal preparation, sales reports.
- Marketing: campaign analysis, adapting content across channels.
- Finance: financial models, investment memos, inherited spreadsheets.
- HR: new-hire onboarding guides.
- Legal: discovery (asking a connected server what capabilities it offers) timelines and pattern analysis.
- Research: literature reviews and raw-data/statistics verification.

## 12. Other Claude products
- **Claude Code:** coding, debugging, codebase (the collection of source files making up a software project) navigation, tests, Git, automation (having AI or software carry out a specified task).
- **Claude Tag:** Claude in Slack for context (the instructions and information available to the model for its current response)-aware team collaboration and quick answers.
- **Claude Design:** UI prototypes (an early working version used to test an idea) and design exploration with design-system context.
- **Claude for Excel/PowerPoint/Word:** in-place spreadsheet, deck, and document work.
- **Claude for Outlook:** email triage, reply drafting, thread/calendar context (beta).
- **Claude in Chrome:** summarize pages, draft email, automate repetitive browser actions, and navigate multi-step workflows (an organized sequence of steps for doing a task). Use on trusted, low-risk sites; it asks permission (rules controlling which actions or data can be accessed) for high-risk actions and blocks some sensitive categories.

## High-yield exam reminders
1. Prompt = context (the instructions and information available to the model for its current response) + task + rules.
2. AI Fluency = Delegation (deciding which work to give AI, keep yourself or do together), Description, Discernment (judging the result, visible method and usefulness of the interaction), Diligence (taking responsibility for the systems, disclosure and work you use or share).
3. Projects store knowledge; Skills (a reusable set of task instructions and supporting files) perform tasks.
4. Research = multi-step, multi-source, cited investigation.
5. Enterprise Search (search across an organization's connected internal information sources) setup starts with an organization Owner/admin.
6. Connectors (an integration that gives an application supported access to another service) respect the user’s existing permissions (rules controlling which actions or data can be accessed).
7. Chat is turn-by-turn; Cowork is outcome handoff; Code is software development.
8. Specific context, format, audience, and constraints improve results.

## Certificate quiz answers encountered

Try each recall prompt before opening its hint. Saved historical course examples retain their original source/version limits.

**1. Which kinds of task can a general AI assistant help with?**

**Situation:** A classmate thinks Claude is only a search box or only a coding tool. You want to explain the broader kinds of work discussed in the introductory notes, while remembering that useful outputs still need suitable information and checks.

**Your task:** Describe several task categories Claude can help with and give a concrete example. Avoid implying that every session has every tool or that every answer is automatically accurate.

<details><summary>Need a hint?</summary>

Think beyond a product label. What tasks involve writing, understanding language, research, analysis, programming or problem-solving?

<details><summary>Show answer and explanation</summary>

**Answer:** Claude is an AI assistant for writing, research, coding, problem-solving, and more.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**2. What information makes a request easier to understand?**

**Situation:** Your first request is "Help me with this." Claude does not know the situation, the action you want or what a satisfactory result looks like. The saved introductory note organizes effective prompts into three broad parts.

**Your task:** Name the three parts and show how you would use them in a request for study notes. Explain what each part adds to the otherwise vague request.

<details><summary>Need a hint?</summary>

Consider background that sets the scene, the action to perform and the rules or limits governing the result.

<details><summary>Show answer and explanation</summary>

**Answer:** Setting the stage, defining the task, and specifying rules.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**3. How would you ask for a beginner explanation more precisely?**

**Situation:** You ask for study notes, but the response assumes you already understand schemas, context and APIs. The sentences are short, yet you cannot follow their meaning. Telling the assistant only "make it better" does not identify the difficulty.

**Your task:** Write feedback that states your starting knowledge and the change you need. Include how terms and examples should be explained without removing the real exam vocabulary.

<details><summary>Need a hint?</summary>

Point to one confusing term or sentence and name the audience. Ask for the missing explanation rather than only asking for greater length.

<details><summary>Show answer and explanation</summary>

**Answer:** Add details about audience, role, or constraints.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**4. How did the saved course example describe using project knowledge?**

**Situation:** You have supplied background documents to a project and later ask a question needing one passage. The saved course example discusses finding relevant project knowledge rather than treating every old chat as universally available memory.

**Your task:** Explain the mechanism described by that historical note. Keep any numeric capacity claim separate from a currently verified product specification.

<details><summary>Need a hint?</summary>

Focus on selecting useful evidence for the task. Do not infer a universal present-day limit from a number mentioned in an older example.

<details><summary>Show answer and explanation</summary>

**Answer:** Claude searches project knowledge and retrieves only what is relevant, expanding capacity up to 10x.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**5. What does it mean to share a published artifact?**

**Situation:** You create a substantial output such as an interactive page or report in an artifact surface. A classmate wants to view the published version. Sharing options can depend on the product's current plan and permissions.

**Your task:** Explain the sharing approach described by the saved introductory note and what should be checked before sharing. Distinguish the published output from all your private source material.

<details><summary>Need a hint?</summary>

Ask which version the link exposes and who can view or interact with it under the available sharing controls.

<details><summary>Show answer and explanation</summary>

**Answer:** A published artifact (a substantial output kept as a separate document, code file or interactive item) can be shared by link for viewing/interacting (depending on plan).

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**6. How do lasting background knowledge and a reusable procedure differ?**

**Situation:** Your work needs stable project conventions, background documents and a repeated method for reviewing a file. You could keep appropriate shared context in a project or CLAUDE.md, while a Skill supplies instructions for a recurring kind of task.

**Your task:** Explain what each kind of material is for and where the saved notes suggest keeping it. Distinguish a fact about the project from a method used to do work.

<details><summary>Need a hint?</summary>

Ask whether the material describes the environment and its conventions or provides steps to follow when a particular task occurs.

<details><summary>Show answer and explanation</summary>

**Answer:** Projects store knowledge; Skills (a reusable set of task instructions and supporting files) perform tasks.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**7. Which access limit still applies when data is connected to Claude?**

**Situation:** An organization connects internal documents so employees can search them through an assistant. Different employees have different permissions in the original source. Connecting the source should not make every document public to every user.

**Your task:** Explain the access boundary that must remain in place. Describe whose permission should determine whether a document may be returned.

<details><summary>Need a hint?</summary>

Think about the user's rights in the underlying source. Does the existence of a connector change which records that person should see?

<details><summary>Show answer and explanation</summary>

**Answer:** Claude can access only data you have permission (rules controlling which actions or data can be accessed) to access.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**8. Who sets up organization-level Enterprise Search in the saved example?**

**Situation:** An employee wants to search company sources from Claude, but the organization has not completed the initial Enterprise Search configuration. This question concerns the administrative role described in the saved course note, not a new check of current account settings.

**Your task:** Identify who performs that initial setup in the note. Distinguish organization-wide configuration from an individual employee asking a search question.

<details><summary>Need a hint?</summary>

Ask who has authority to configure a shared service for the organization before ordinary users can use it.

<details><summary>Show answer and explanation</summary>

**Answer:** An organization Owner/admin completes initial Enterprise Search (search across an organization's connected internal information sources) setup.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**9. When is multi-source research a suitable approach?**

**Situation:** Compare correcting one sentence with preparing a market analysis that needs current evidence from several sources. Research involves gathering relevant material, comparing it and forming a supported account.

**Your task:** Choose the task that fits a deeper research process and explain why. Say what a useful research request should specify about scope and evidence.

<details><summary>Need a hint?</summary>

Does the question need one direct transformation, or a comparison of claims and evidence across multiple sources?

<details><summary>Show answer and explanation</summary>

**Answer:** Comprehensive market analysis is a good Research task.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**10. Which working surface suits inspecting and changing a codebase?**

**Situation:** You join an unfamiliar software project and need to read files, understand conventions, edit a bug and run checks. A codebase is the collection of source files forming the project. The introductory course compares different ways to work with Claude.

**Your task:** Identify the surface discussed for this kind of coding work and explain the fit. Include the need to confirm the environment and review the resulting changes.

<details><summary>Need a hint?</summary>

The task needs operations on an actual software project, not only a conversational description of code.

<details><summary>Show answer and explanation</summary>

**Answer:** Claude Code is best for unfamiliar codebases (the collection of source files making up a software project) and development automation (having AI or software carry out a specified task) .

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>
## Course status
- Verified 14 of 14 lessons completed (100%).
- Certificate: [personal certificate link removed]
- Preparation checklist updated to 6 of 13 courses completed (6 of 25 total prep items).

