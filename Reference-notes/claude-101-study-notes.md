# Claude 101 — Fast Study Notes

## 1. Claude fundamentals
- Claude is a general AI assistant for writing, research, coding, analysis, problem-solving, and file creation.
- Effective prompts have three parts: **set the stage** (context), **define the task** (what to do), and **specify rules** (format, tone, constraints).
- Start with a clear request, then iterate. Treat the first answer as a draft and refine it through follow-up instructions.

## 2. Fixing common response problems
- Too generic: add context about the audience, role, situation, and constraints.
- Too long/short: specify a target such as “under 100 words,” “two paragraphs,” or “comprehensive.”
- Wrong format: show an example or explicitly describe the structure (for example, bold headings plus bullets).
- Possible factual errors: verify important claims independently; ask for sources or confidence; use web search when current grounding matters.
- Wrong tone: name the tone directly (conversational, authoritative, concise, apologetic, etc.).

## 3. AI Fluency: the 4D framework
- **Delegation:** decide what to hand to AI and what needs human judgment.
- **Description:** communicate the task, desired output, behavior, and interaction clearly.
- **Discernment:** evaluate quality, accuracy, appropriateness, and improvements.
- **Diligence:** use AI responsibly, transparently, ethically, and with accountability.

## 4. Choosing a desktop workflow
- **Chat:** turn-by-turn brainstorming, drafting, editing, and thinking together.
- **Cowork:** hand off a multi-step outcome; Claude plans, executes, saves files, and can use folders, schedules, subagents, connectors, browser use, and plugins.
- **Code tab / Claude Code:** read, write, test, and run code in a codebase. It supports local or cloud environments, visual diffs, terminal commands, and Git.
- Choose the shape of the work first: an evolving conversation means Chat; a finished multi-step deliverable means Cowork; software work means Code.

## 5. Projects
- Projects are self-contained workspaces with chat history, persistent knowledge, and project instructions.
- Upload reusable reference files once; conversations in the project can use them automatically.
- Project instructions can set tone, expertise level, response style, and operating rules.
- When a knowledge base nears context limits, Claude retrieves only relevant material (RAG), expanding effective capacity by up to 10x.
- Team sharing permissions: **Can view**, **Can edit**, and **Owner**.
- Best practice: start focused, keep files current, use descriptive filenames, write specific instructions, and mention relevant filenames in prompts.

## 6. Artifacts
- An artifact is a standalone output such as a document, deck, design, dashboard, prototype, diagram, code file, or interactive page.
- On paid plans, artifacts are saved in the Artifacts tab; on Free, they remain with the creating conversation.
- Claude can create **Designs**, **Slides**, and **Docs**; dashboards and interactive tools can also be made.
- Edit three ways: directly, by commenting on the exact element, or by asking in the conversation.
- Sharing controls include view/comment/edit depending on artifact and plan. Export formats include PPTX, PDF, HTML, Google Docs, and DOCX where supported.
- Prompt for the deliverable, describe the end user, be specific, and ask Claude to refresh connected data when a chart or diagram needs current values.

## 7. Skills
- Skills are folders containing instructions, scripts, and resources that Claude loads dynamically for specialized, repeatable tasks.
- Anthropic-built Skills handle Excel, Word, PowerPoint, and PDF creation; custom Skills encode your own workflows, brand rules, or methodology.
- Enable **Code execution and file creation**, then manage Skills in Settings → Capabilities.
- Create a custom Skill by describing the workflow, answering Claude’s questions, uploading examples/templates, and saving the generated Skill.
- Key distinction: **Projects store knowledge; Skills perform tasks.**
- Only install custom Skills from trusted sources and review external Skill contents before use.

## 8. Connectors and MCP
- Connectors give Claude access to tools and data such as Google Drive, Notion, Slack, Asana, Gmail, Jira, and more.
- They can retrieve information and, where permitted, create or modify content.
- MCP (Model Context Protocol) is the open standard behind connectors—like USB-C for AI.
- Types: web connectors for cloud services and desktop extensions for local files/native apps.
- Setup: open the connectors directory, choose a service, authenticate, and grant only needed permissions.
- Claude can access only what **you** can access; permissions are scoped and revocable.

## 9. Enterprise Search
- Available on Team and Enterprise plans when an Owner/admin enables it.
- It provides an “Ask [Org]” project that searches connected organizational sources and cites results.
- Admin setup connects document and chat sources (for example, Drive/SharePoint plus Slack/Teams), names the project, and finishes setup.
- Users authenticate their own services, then ask cross-source questions about policies, updates, projects, onboarding, and decisions.
- Security: results respect the original service permissions; conversations stay private and connected data is not separately indexed/stored.

## 10. Research
- Research is systematic, agentic, multi-source investigation—not a single lookup.
- Claude plans, runs multiple searches, follows leads, synthesizes findings, and provides citations.
- Use it for market analysis, literature reviews, competitor research, and complex questions requiring many sources.
- Prompt tips: state the goal, request sections/structure, provide constraints (budget, geography, dates), and ask Claude to refine the prompt first if needed.
- Enable it from the + menu; web search must be enabled. It may take minutes because it performs many searches.

## 11. Role-based use cases
- General: project status reports, user-feedback analysis, brand-guideline Skills.
- Sales: battle-card libraries, deal preparation, sales reports.
- Marketing: campaign analysis, adapting content across channels.
- Finance: financial models, investment memos, inherited spreadsheets.
- HR: new-hire onboarding guides.
- Legal: discovery timelines and pattern analysis.
- Research: literature reviews and raw-data/statistics verification.

## 12. Other Claude products
- **Claude Code:** coding, debugging, codebase navigation, tests, Git, automation.
- **Claude Tag:** Claude in Slack for context-aware team collaboration and quick answers.
- **Claude Design:** UI prototypes and design exploration with design-system context.
- **Claude for Excel/PowerPoint/Word:** in-place spreadsheet, deck, and document work.
- **Claude for Outlook:** email triage, reply drafting, thread/calendar context (beta).
- **Claude in Chrome:** summarize pages, draft email, automate repetitive browser actions, and navigate multi-step workflows. Use on trusted, low-risk sites; it asks permission for high-risk actions and blocks some sensitive categories.

## High-yield exam reminders
1. Prompt = context + task + rules.
2. AI Fluency = Delegation, Description, Discernment, Diligence.
3. Projects store knowledge; Skills perform tasks.
4. Research = multi-step, multi-source, cited investigation.
5. Enterprise Search setup starts with an organization Owner/admin.
6. Connectors respect the user’s existing permissions.
7. Chat is turn-by-turn; Cowork is outcome handoff; Code is software development.
8. Specific context, format, audience, and constraints improve results.

## Certificate quiz answers encountered
1. Claude is an AI assistant for writing, research, coding, problem-solving, and more.
2. Setting the stage, defining the task, and specifying rules.
3. Add details about audience, role, or constraints.
4. Claude searches project knowledge and retrieves only what is relevant, expanding capacity up to 10x.
5. A published artifact can be shared by link for viewing/interacting (depending on plan).
6. Projects store knowledge; Skills perform tasks.
7. Claude can access only data you have permission to access.
8. An organization Owner/admin completes initial Enterprise Search setup.
9. Comprehensive market analysis is a good Research task.
10. Claude Code is best for unfamiliar codebases and development automation.

## Course status
- Verified 14 of 14 lessons completed (100%).
- Certificate: [personal certificate link removed]
- ArkOne course checklist updated to 6 of 13 courses completed (6 of 25 total prep items).

