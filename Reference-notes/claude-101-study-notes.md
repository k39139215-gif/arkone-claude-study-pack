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

**1. What kinds of work can Claude help with?**

<details><summary>Need a hint?</summary>

Think of the general kinds of work the assistant supports.

<details><summary>Show answer and explanation</summary>

**Answer:** Claude is an AI assistant for writing, research, coding, problem-solving, and more.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**2. What three parts make the saved note's effective prompt?**

<details><summary>Need a hint?</summary>

What background, action and limits does a useful request supply?

<details><summary>Show answer and explanation</summary>

**Answer:** Setting the stage, defining the task, and specifying rules.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**3. A response is too generic. Which details can you add?**

<details><summary>Need a hint?</summary>

Which missing details would make the intended audience and result clear?

<details><summary>Show answer and explanation</summary>

**Answer:** Add details about audience, role, or constraints.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**4. What did the saved course example say about retrieving project knowledge?**

<details><summary>Need a hint?</summary>

Recall what the historical note said about retrieving relevant project knowledge; do not treat its numeric claim as current.

<details><summary>Show answer and explanation</summary>

**Answer:** Claude searches project knowledge and retrieves only what is relevant, expanding capacity up to 10x.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**5. How may a published artifact be shared?**

<details><summary>Need a hint?</summary>

How can someone else view a published output, subject to the product's sharing controls?

<details><summary>Show answer and explanation</summary>

**Answer:** A published artifact (a substantial output kept as a separate document, code file or interactive item) can be shared by link for viewing/interacting (depending on plan).

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**6. How do projects and Skills differ in purpose?**

<details><summary>Need a hint?</summary>

Separate a collection of background knowledge from a reusable task procedure.

<details><summary>Show answer and explanation</summary>

**Answer:** Projects store knowledge; Skills (a reusable set of task instructions and supporting files) perform tasks.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**7. Which access boundary applies when Claude uses connected data?**

<details><summary>Need a hint?</summary>

A connection should not grant more access than the user is permitted to have.

<details><summary>Show answer and explanation</summary>

**Answer:** Claude can access only data you have permission (rules controlling which actions or data can be accessed) to access.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**8. Who performs the initial organization-level Enterprise Search setup in the saved note?**

<details><summary>Need a hint?</summary>

Who configures an organization-wide service before individual users use it?

<details><summary>Show answer and explanation</summary>

**Answer:** An organization Owner/admin completes initial Enterprise Search (search across an organization's connected internal information sources) setup.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**9. What kind of task suits multi-source research?**

<details><summary>Need a hint?</summary>

Which task requires gathering and comparing evidence from multiple sources?

<details><summary>Show answer and explanation</summary>

**Answer:** Comprehensive market analysis is a good Research task.

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>

**10. Which Claude surface suits work in an unfamiliar codebase?**

<details><summary>Need a hint?</summary>

Which Claude surface is intended for inspecting and changing software projects?

<details><summary>Show answer and explanation</summary>

**Answer:** Claude Code is best for unfamiliar codebases (the collection of source files making up a software project) and development automation (having AI or software carry out a specified task) .

**Why:** Use the relevant lesson to check the explanation; historical examples may contain version-sensitive details.

</details>
</details>
## Course status
- Verified 14 of 14 lessons completed (100%).
- Certificate: [personal certificate link removed]
- ArkOne course checklist updated to 6 of 13 courses completed (6 of 25 total prep items).

