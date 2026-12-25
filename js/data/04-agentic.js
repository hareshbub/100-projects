/* Department 04 — Agentic AI & Autonomous Systems */
(function () {
  'use strict';
  window.HundredProjects.addProjects('agentic', [
    {
      id: 'agentic-01',
      title: 'Personal Study Planner Agent',
      category: 'Personal Agents',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build an agent that turns your study goals and deadlines into a realistic weekly plan and waits for your approval before touching your calendar.',
      outcome: 'A working n8n workflow that collects goals, drafts a study schedule, requests approval and only then creates calendar blocks.',
      goal: 'automate weekly study planning while keeping the student in control of every calendar change',
      challenge: 'turning vague intentions like revise maths into realistic time-blocked sessions without overloading the week',
      careers: ['AI automation specialist', 'Product operations engineer', 'Solutions consultant'],
      intro: {
        simple: 'You will build a simple AI assistant that asks about your subjects, deadlines and free hours, drafts a weekly study plan and adds it to your calendar only after you approve it.',
        problem: 'Students often plan by wishful thinking, create unrealistic timetables and abandon them within days, while manual calendar entry is tedious.',
        beneficiaries: 'Students balancing coursework and exams, tutors who coach study habits and anyone who wants structured planning without losing control.',
        create: 'An n8n workflow with a form trigger, a structured prompt, a human approval step and Google Calendar actions, plus a test log of five scenarios.'
      },
      eli5: [
        'Imagine a helpful robot who sits with you on Sunday evening and asks: what do you need to learn this week, and when are you free?',
        'The robot writes a plan with small study blocks and empty spaces for rest. It shows you the plan before doing anything.',
        'You say yes, or you say change Tuesday. Only after you say yes does the robot write the blocks in your calendar.',
        'The robot never decides on its own to add a test or change your football practice.'
      ],
      concepts: [
        C('Human-in-the-loop approval', 'A workflow pause where a person must review and approve an action before it executes.', 'Calendar changes and messages affect real life, so approval prevents well-meaning automation from creating mistakes.', 'Expense approvals, content publishing and medical workflows all use review gates.'),
        C('Structured LLM output', 'Asking a language model to return data in a defined JSON-like schema so later steps can use it reliably.', 'It separates planning intelligence from calendar actions and makes outputs testable field by field.', 'Automation teams use structured outputs to connect AI reasoning to databases and ticketing systems.'),
        C('Guardrails and limits', 'Explicit constraints such as maximum daily study hours, protected breaks and no events outside allowed hours.', 'Guardrails keep generated plans healthy and predictable even when the model is creative.', 'Banking and healthcare automations enforce hard limits around every AI-driven action.')
      ],
      technologies: [
        C('n8n', 'A source-available workflow automation platform with visual nodes, branching and wait steps.', 'It supports form triggers, HTTP/LLM calls, approval waits and calendar actions in one auditable workflow.', 'Operations and product teams use n8n to connect internal tools and AI steps.'),
        C('Google Calendar API', 'A service that lets approved applications create and read calendar events.', 'It is the action layer where approved study blocks become real appointments.', 'Calendars, scheduling assistants and meeting platforms integrate with it constantly.'),
        C('OpenAI, Gemini or a local model', 'A language model used to turn goals and constraints into a proposed schedule.', 'It does the messy reasoning about prioritisation and time allocation, while deterministic nodes validate the result.', 'Organisations use LLMs inside workflows for drafting, classifying and planning tasks.')
      ],
      frameworks: ['n8n', 'OpenAI or Google Gemini API', 'Google Calendar API', 'Optional: Notion or Google Sheets for plan logging'],
      tools: ['n8n Cloud trial or local n8n', 'Google Calendar test calendar', 'Google Gemini or OpenAI API key', 'n8n Form Trigger'],
      scope: {
        startingPoint: 'A dedicated test calendar, three sample subjects with deadlines, your weekly free-time windows and a written list of planning constraints.',
        boundary: 'One workflow that runs on demand from a form, produces one weekly draft, waits for one approval and creates up to ten events. No recurring auto-planning without review, no task-completion tracking and no reading of private calendars beyond the test one.',
        completion: 'Five test runs produce valid plans that respect every constraint, rejecting a plan creates zero calendar events, approving creates exactly the proposed events, and a malformed model response is caught by validation rather than creating bad events.'
      },
      stack: {
        recommended: ['n8n with Form Trigger and Wait node', 'Google Gemini or OpenAI API', 'Google Calendar (test calendar)', 'A validation Code node'],
        alternatives: ['Make with a webhook and email approval', 'Zapier Agents for a simpler no-code agent'],
        rationale: 'n8n makes the approval pause explicit, supports free local testing and shows the full logic in one canvas that can be exported and explained in a showcase.'
      },
      prompt: {
        analogy: 'a thoughtful study buddy who drafts a timetable in pencil and only uses ink after you say yes',
        focus: 'Keep the calendar action deterministic and approval-gated. The model may propose, but code must validate limits before any write happens.',
        checks: ['Run five scenarios: normal week, exam week, zero free time, a day with an existing event, and a malformed model reply.', 'Confirm in the calendar that rejected drafts create zero events and approved drafts create exactly the proposed events.', 'Verify no event is scheduled outside allowed hours or above the daily study limit.'],
        safeguard: 'connecting your main personal calendar, sending messages to anyone, or creating events without approval',
        firstQuestion: 'Which subjects, deadlines, free-time windows and hard limits should the planner respect in your test week?',
        next: ['Add a Sunday reminder that offers to draft next week’s plan.', 'Explore Enterprise Technology to apply the same approval pattern to business processes.']
      }
    },
    {
      id: 'agentic-02',
      title: 'Customer Support Triage Agent',
      category: 'Service Automation',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Design a support triage workflow that classifies incoming tickets, drafts replies from a help centre and escalates risky or angry cases to a human.',
      outcome: 'A tested triage pipeline on 15 synthetic tickets with routing rules, draft responses, an approval gate and accuracy metrics.',
      goal: 'route and draft support responses faster while ensuring a human approves every outgoing message and sensitive cases reach a person immediately',
      challenge: 'defining escalation rules for refunds, safety issues and frustrated customers so automation helps without causing harm',
      careers: ['Support automation specialist', 'Customer operations analyst', 'Conversational AI designer'],
      intro: {
        simple: 'You will build a workflow that reads a new support message, decides what kind of issue it is, finds relevant help articles and drafts a reply for a human agent to approve.',
        problem: 'Support teams drown in repetitive questions, slow first replies and inconsistent escalation, while customers with urgent problems wait behind simple ones.',
        beneficiaries: 'Support agents, small business owners and customers who need faster, more accurate answers without losing the human touch.',
        create: 'An n8n or Make workflow with a form or email trigger, classification fields, a knowledge lookup, a draft response, an approval step and a metrics dashboard.'
      },
      eli5: [
        'Imagine a school office that gets lots of letters every day. Some ask for timetables, some complain about lunch and some are urgent.',
        'A careful helper reads each letter, puts a coloured sticker on it, like timetable or refund, and writes a draft answer using the school rulebook.',
        'A real person in the office checks the sticker and the answer before sending it. Angry or serious letters go straight to the principal.',
        'At the end of the day the helper counts how many stickers were right and where the drafts were weak.'
      ],
      concepts: [
        C('Intent classification', 'Assigning each ticket to a category such as billing, technical issue, account access or complaint.', 'Correct routing sends tickets to the right queue and selects the right knowledge articles.', 'Help desks, banks and telecoms classify incoming requests automatically.'),
        C('Retrieval-grounded drafting', 'Writing a reply only from retrieved help-centre passages and telling the agent to say when information is missing.', 'It reduces invented policies and keeps customer-facing answers consistent with official documentation.', 'Support platforms now suggest replies grounded in approved knowledge bases.'),
        C('Escalation policy', 'Explicit rules that route certain topics, sentiments or low-confidence cases directly to a human.', 'Some messages carry legal, financial or safety risk where automation must step back immediately.', 'Trust and safety and complaint-handling teams operate formal escalation matrices.')
      ],
      technologies: [
        C('n8n or Make', 'Workflow automation platforms for branching, approvals, notifications and logging.', 'They orchestrate classification, knowledge lookup, draft generation and human review in a visible flow.', 'Support operations teams use these tools to connect email, help desks and AI services.'),
        C('OpenAI or Gemini API', 'Language models for classification, extraction and reply drafting.', 'They handle varied customer wording that simple keyword rules would misroute.', 'Support software uses language models to summarise threads and suggest responses.'),
        C('Airtable or Google Sheets', 'Lightweight data stores for tickets, categories, approvals and metrics.', 'They give you a clear audit trail and make it easy to measure triage accuracy before buying a help desk.', 'Small support teams run their first workflows from structured tables.')
      ],
      frameworks: ['n8n or Make', 'OpenAI or Gemini API', 'Airtable', 'Slack or email for approvals'],
      tools: ['n8n', 'Airtable', 'Gmail or a form for ticket intake', '15 synthetic test tickets'],
      scope: {
        startingPoint: 'A small synthetic knowledge base of 10 help articles, 15 fictional test tickets with expected categories and a written escalation policy.',
        boundary: 'One intake channel, four ticket categories, draft replies for the top three categories, one human approval gate and a metrics sheet. No auto-sent replies, real customer data or refund processing.',
        completion: 'All 15 synthetic tickets are classified and routed, at least 12 categories match expected labels, all disputes and safety cases escalate immediately, and every outgoing draft is recorded as approved or edited before sending or discarding.'
      },
      stack: {
        recommended: ['n8n', 'Gemini or OpenAI API', 'Airtable for ticket log', 'Slack or email approval links'],
        alternatives: ['Make + Softr for a lightweight agent dashboard', 'Flowise with a vector store for retrieval'],
        rationale: 'n8n’s branching and wait nodes make escalation logic easy to inspect, and Airtable provides a human-friendly queue that doubles as your evaluation dataset.'
      },
      prompt: {
        analogy: 'a careful school office helper who sorts letters, drafts answers from the rulebook and always lets a human sign off',
        focus: 'Safety beats automation rate. Escalation must be rule-based and testable, and no reply may be sent without explicit human approval.',
        checks: ['Run all 15 synthetic tickets and compare predicted categories and priorities with the expected labels.', 'Confirm a refund request, a safety complaint and an angry legal threat all bypass drafting and escalate immediately.', 'Review five generated drafts against the knowledge base and flag any claim not supported by a cited article.'],
        safeguard: 'connecting a real support inbox, using real customer messages, or enabling automatic replies without approval',
        firstQuestion: 'What kind of small organisation is this help desk for, and which ticket types must always go straight to a human?',
        next: ['Add a weekly report showing category trends and approval-edit rate.', 'Explore Enterprise Technology to integrate the flow with a CRM and SLA dashboard.']
      }
    },
    {
      id: 'agentic-03',
      title: 'Web Research Briefing Agent',
      category: 'Research Agents',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build a research agent that takes a focused question, searches the web with a real search tool, gathers sources and drafts a cited briefing for human verification.',
      outcome: 'A runnable research workflow that produces a one-page brief with at least six linked sources, a source-quality table and a fact-check checklist.',
      goal: 'produce a source-backed research briefing that separates verified facts from claims needing human checking',
      challenge: 'preventing a fluent but ungrounded summary by forcing tool use, source capture and explicit uncertainty',
      careers: ['Research analyst', 'AI automation builder', 'Content strategist'],
      intro: {
        simple: 'You will connect a language model to a web search tool and a document, so it can research a topic, list its sources and write a short brief you can check.',
        problem: 'Asking an AI directly for research often produces confident answers with invented or outdated references, and manual source gathering takes hours.',
        beneficiaries: 'Students writing literature scans, analysts preparing briefings and teams that need fast, traceable first drafts.',
        create: 'An n8n workflow triggered by a research question form, using a search API, fetching selected pages, extracting facts with URLs and producing a draft in Google Docs or Notion with a verification checklist.'
      },
      eli5: [
        'Imagine you ask a very fast reader to find out about a new topic. The reader must first go to the library, find real books and write down where each fact came from.',
        'The reader puts small notes next to every sentence, like see book three, page two.',
        'Sometimes a book is old or not trustworthy. So the reader writes a little table about each source and marks which facts still need checking.',
        'You read the draft, click the links and check the important parts yourself before sharing it.'
      ],
      concepts: [
        C('Tool calling', 'Letting a model request an external action, such as a web search, and receiving the real result back.', 'It grounds answers in current sources instead of relying only on training data.', 'AI assistants use tool calling to search, query databases and run calculations.'),
        C('Source provenance', 'Keeping the URL, title, author and access date for every piece of evidence used.', 'Readers must be able to verify claims, and provenance makes fabricated citations obvious.', 'Journalism, academic publishing and policy research require traceable citations.'),
        C('Hallucination checks', 'Comparing each claim in a generated draft against retrieved source text before accepting it.', 'A citation beside a sentence does not prove the source supports it, so claim-level checks are needed.', 'Newsrooms and AI evaluation teams run claim-matching reviews on generated summaries.')
      ],
      technologies: [
        C('Tavily or Brave Search API', 'Search APIs designed to return clean results and page content for AI workflows.', 'They give the agent a real retrieval tool with titles and URLs that can be cited.', 'AI research assistants and retrieval pipelines rely on search APIs.'),
        C('n8n AI Agent nodes', 'Visual building blocks for giving a model tools, memory and structured output steps.', 'They make agent loops visible and let you insert limits, logs and human checks.', 'Automation engineers build internal research and monitoring agents with n8n.'),
        C('Google Docs or Notion', 'Shared document tools where the briefing is written for review.', 'They give reviewers a familiar place to comment, verify sources and record corrections.', 'Consultancies and research teams deliver briefs in collaborative documents.')
      ],
      frameworks: ['n8n AI Agent', 'Tavily or Brave Search API', 'OpenAI or Gemini API', 'Google Docs or Notion API'],
      tools: ['n8n', 'Tavily or Brave Search API key', 'OpenAI or Gemini API key', 'Google Docs or Notion', 'Two test research questions'],
      scope: {
        startingPoint: 'One narrow research question with a clear audience, plus a simple briefing template containing summary, key findings, source table and open questions.',
        boundary: 'One agent with web search and page retrieval for one question per run, a maximum of six tool calls, and a draft for human verification. No auto-publishing, paywalled sources, social media scraping or more than one research question at a time.',
        completion: 'The agent produces a brief of 400–600 words with at least six distinct linked sources, every factual claim maps to a source row, at least two claims are manually checked against the linked page, and unsupported or low-quality sources are visibly flagged.'
      },
      stack: {
        recommended: ['n8n AI Agent with Tavily tool', 'Gemini or OpenAI model', 'Google Docs output', 'Manual verification checklist'],
        alternatives: ['CrewAI or LangGraph in Python for more control', 'Perplexity or Deep Research tools for comparison, followed by a critical evaluation'],
        rationale: 'This stack exposes the search-and-verify loop so you learn what grounded research requires, while staying within generous free tiers and no-code orchestration.'
      },
      prompt: {
        analogy: 'a fast reader who must note the exact book and page for every fact, and who marks anything still unverified',
        focus: 'Ground every claim in retrieved text. The model must never invent sources, and the output must clearly distinguish supported findings from open questions.',
        checks: ['Open every cited URL and confirm it exists, matches the title and supports the linked claim.', 'Count tool calls and verify the run stays within the six-call limit.', 'Deliberately ask an obscure question with little good coverage and confirm the brief says evidence is limited rather than filling gaps.'],
        safeguard: 'using paywalled or private sources, publishing drafts automatically, or presenting unverified claims as established fact',
        firstQuestion: 'What single research question and audience should the first briefing target, and what would make a source trustworthy for you?',
        next: ['Add a comparison of two search providers on the same question.', 'Explore Agentic AI project 06 to split research, fact-checking and editing across multiple agents.']
      }
    },
    {
      id: 'agentic-04',
      title: 'Inbox-to-Task Executive Assistant',
      category: 'Productivity Agents',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Create an assistant that scans a dedicated inbox, extracts commitments and deadlines, and proposes tasks for your approval in a daily digest.',
      outcome: 'A working email-to-task workflow tested on 20 realistic emails, with an approval digest, duplicate handling and a clean task list.',
      goal: 'turn scattered email requests into an organised, approved task list without letting an AI silently create or delete commitments',
      challenge: 'identifying real action items and deadlines while ignoring newsletters, receipts and requests that belong to someone else',
      careers: ['Executive assistant', 'AI operations specialist', 'Productivity consultant'],
      intro: {
        simple: 'You will connect a test email inbox to an AI workflow that finds requests you need to act on, summarises them and suggests tasks and due dates for you to approve.',
        problem: 'Important promises hide inside long email threads, and manually copying them into a task list is easy to forget.',
        beneficiaries: 'Students juggling group projects, freelancers handling client requests and busy teams that want reliable follow-ups.',
        create: 'An n8n or Make automation with a dedicated test inbox, an extraction prompt returning structured task suggestions, a digest email with approve or skip links and a task manager connection.'
      },
      eli5: [
        'Imagine your email is a pile of letters. Some ask you to do something, like bring the poster on Friday. Others are just adverts or receipts.',
        'A helper reads each letter and writes a little sticky note: what to do, by when, and who asked.',
        'Every evening the helper shows you all the sticky notes. You tick the ones that are real and throw away the rest.',
        'Only the ticked notes go onto your to-do board. If the helper is not sure, it asks you instead of guessing.'
      ],
      concepts: [
        C('Action-item extraction', 'Identifying explicit and implied commitments, owners and due dates from unstructured messages.', 'It converts natural language into tasks with fields your to-do tool can store.', 'Project management and CRM tools automatically extract next steps from emails and calls.'),
        C('Idempotency', 'Designing actions so processing the same message twice does not create duplicate tasks.', 'Emails can be reprocessed after retries or edits, and duplicates erode trust in the assistant.', 'Payment and order systems use idempotency keys to prevent double processing.'),
        C('Approval digest', 'Batching suggestions into one periodic review instead of interrupting the user for every item.', 'It keeps the human in control while reducing notification fatigue.', 'Expense tools and access-request systems use batched approvals regularly.')
      ],
      technologies: [
        C('Gmail API or a dedicated test inbox', 'Programmatic access to read messages and thread labels in a controlled mailbox.', 'It supplies realistic email input without exposing your primary inbox.', 'Email clients, help desks and CRM connectors read mail through provider APIs.'),
        C('n8n or Make', 'Automation tools with schedule triggers, AI steps, data stores and email actions.', 'They coordinate digest building, approval links and task creation in a single maintainable workflow.', 'Operations teams use them for lead routing, reminders and approval flows.'),
        C('Todoist, Google Tasks or TickTick', 'Task managers with APIs for creating projects and tasks.', 'They are where approved tasks become part of your daily planning system.', 'Individuals and teams rely on task APIs for integrations with calendars and assistants.')
      ],
      frameworks: ['n8n or Make', 'OpenAI or Gemini API', 'Gmail API (test account)', 'Todoist API or Google Tasks API'],
      tools: ['Dedicated test Gmail account', 'n8n', 'Todoist or Google Tasks', '20 synthetic test emails'],
      scope: {
        startingPoint: 'A separate test email account with 20 synthetic messages covering clear requests, vague requests, newsletters, receipts and duplicate threads.',
        boundary: 'One inbox scanned on a schedule, task suggestions only for emails you own, one daily digest and approved tasks created in one list. No sending replies, reading your main inbox or auto-completing tasks.',
        completion: 'At least 15 of the 20 test emails are handled correctly, no newsletter or receipt becomes a task, duplicate processing creates no duplicates, rejected suggestions never reach the task manager, and the digest clearly shows source email context.'
      },
      stack: {
        recommended: ['n8n with Gmail trigger and Todoist node', 'Gemini or OpenAI API', 'Dedicated Gmail test account', 'Google Sheets for approval state'],
        alternatives: ['Make with a Google Tasks connection', 'Zapier AI actions for a simpler prototype'],
        rationale: 'The stack uses free or low-cost tiers and keeps data access limited to a test inbox, while the approval digest teaches a reusable human-in-the-loop pattern.'
      },
      prompt: {
        analogy: 'a careful assistant who reads your letters, writes sticky notes for possible jobs and lets you tick only the real ones',
        focus: 'Accuracy and restraint matter more than volume. When owner or deadline is unclear, leave the field blank and ask in the digest rather than inventing it.',
        checks: ['Process all 20 synthetic emails and compare suggested tasks with the expected answer key.', 'Send the same email through twice and confirm only one task appears after approval.', 'Reject three suggestions from the digest and verify none of them reach the task manager.'],
        safeguard: 'connecting a personal or work inbox, sending replies, deleting emails, or creating tasks outside the dedicated test list',
        firstQuestion: 'Which task manager will we use for approved tasks, and what categories of email should the assistant completely ignore?',
        next: ['Add a weekly review that lists tasks due soon and ones waiting on other people.', 'Explore Agentic AI project 01 to feed approved tasks into your study planner.']
      }
    },
    {
      id: 'agentic-05',
      title: 'Invoice Data Extraction Agent',
      category: 'Document AI',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build a workflow that extracts supplier, invoice number, dates, totals and line items from PDF invoices, flags uncertain fields and sends exceptions for review.',
      outcome: 'A tested extraction pipeline evaluated against ground truth on 10 sample invoices, with a clean table, exception queue and accuracy report.',
      goal: 'turn unstructured invoice PDFs into validated structured records while catching the errors that make accounting automation dangerous',
      challenge: 'validating totals and line items across messy layouts without accepting hallucinated numbers as facts',
      careers: ['Finance automation analyst', 'Document AI engineer', 'Accounts payable specialist'],
      intro: {
        simple: 'You will build a workflow that reads sample invoice PDFs and pulls out the key details into a spreadsheet or database, asking a human to check anything uncertain.',
        problem: 'Finance teams manually retype invoices, which is slow and error-prone, but blindly trusting automated extraction can create duplicate payments and wrong totals.',
        beneficiaries: 'Accounts payable teams, small business owners, bookkeepers and auditors who need accurate records with a clear audit trail.',
        create: 'An n8n pipeline using an AI document or vision model, validation rules that check totals and dates, an Airtable review queue and a short accuracy report.'
      },
      eli5: [
        'Imagine a shoebox full of receipts from different shops. Each receipt looks a little different.',
        'You want a neat table with the shop name, bill number, date and total. A helper reads the papers and fills in the table.',
        'But sometimes the helper misreads a small number. So you add a checking rule: does adding the items equal the total? Does the date make sense?',
        'If something does not match, the paper goes into a review pile for a person to look at. You count how many fields the helper got right.'
      ],
      concepts: [
        C('Structured extraction', 'Converting documents into fields with defined types such as text, date, currency and arrays of line items.', 'Downstream validation and accounting logic need typed records, not free-form summaries.', 'Banks, insurers and logistics firms extract structured data from contracts, claims and shipping documents.'),
        C('Validation rules', 'Deterministic checks such as line items summing to subtotal, tax calculations and date order.', 'They catch extraction errors without needing another AI model and stop bad numbers entering records.', 'Accounting systems enforce reconciliation rules before posting transactions.'),
        C('Confidence-based exception handling', 'Routing records with missing fields, failed checks or low model confidence to a human queue.', 'It concentrates human attention where errors are likely instead of reviewing every document equally.', 'Automated data entry platforms combine confidence thresholds with review workflows.')
      ],
      technologies: [
        C('n8n', 'A workflow platform with PDF extraction, HTTP request, code and approval nodes.', 'It orchestrates file intake, model calls, validation logic and review-queue writes in one traceable flow.', 'Finance and operations teams automate document handling with n8n.'),
        C('Mistral OCR, OpenAI Vision or Google Document AI', 'AI services that read text and layout from PDFs and images.', 'They handle varied invoice layouts that fixed-coordinate templates cannot.', 'Document processing teams use OCR and vision models to digitise invoices, receipts and forms.'),
        C('Airtable', 'A relational table tool with views, filters and forms.', 'It serves as the invoice register and exception queue with a clear status for every document.', 'Finance and operations teams track records and exceptions in Airtable before moving to an ERP.')
      ],
      frameworks: ['n8n', 'Mistral OCR or OpenAI Vision', 'Airtable', 'JSON Schema validation', 'Deterministic validation code'],
      tools: ['n8n', '10 synthetic or blank-template invoice PDFs', 'Airtable', 'Google Sheets for ground truth'],
      scope: {
        startingPoint: 'Ten varied invoice PDFs you have created or may legally use, plus a ground-truth sheet listing every expected field.',
        boundary: 'Ten single-currency invoices, five header fields and line items, validation rules and an exception queue. No payment initiation, ERP posting, multi-currency conversion or real supplier invoices.',
        completion: 'All ten invoices are processed, header-field accuracy is at least 90%, every failed validation is routed to review, manual review time is estimated, and the report shows field-level accuracy including at least one corrected extraction error.'
      },
      stack: {
        recommended: ['n8n', 'Mistral OCR or OpenAI Vision', 'Airtable register', 'JavaScript validation node'],
        alternatives: ['Google Document AI with Apps Script', 'Mindee or Rossum free trials for comparison'],
        rationale: 'Separating AI extraction from deterministic validation is the key professional pattern, and n8n lets you show both layers clearly without building a back end.'
      },
      prompt: {
        analogy: 'a careful bookkeeper who reads receipts, checks the maths and puts anything strange into a review pile',
        focus: 'Never trust an extracted total without validation. Ground every field in document text, route uncertainty to a human, and evaluate against ground truth.',
        checks: ['Compare every extracted field with the ground-truth sheet and calculate per-field accuracy.', 'Deliberately break one invoice total and confirm validation routes it to the exception queue.', 'Reprocess the same PDF and confirm idempotency prevents duplicate invoice records.'],
        safeguard: 'uploading real invoices, bank details or supplier contracts, paying or approving invoices, or connecting accounting software',
        firstQuestion: 'What fields and validation rules matter most for your invoices, and where will the ten safe sample PDFs come from?',
        next: ['Add supplier-specific parsing hints for your two most common layouts.', 'Explore Enterprise Technology to connect approved invoices with a procure-to-pay approval flow.']
      }
    },
    {
      id: 'agentic-06',
      title: 'Multi-Agent Content Review Crew',
      category: 'Multi-Agent Systems',
      difficulty: 'Advanced',
      duration: '10–12 hrs',
      statement: 'Build a small crew of specialised AI agents that research, draft, fact-check and edit a learning article through a visible review pipeline.',
      outcome: 'A runnable CrewAI or LangGraph project, a sample published article with source notes and an evaluation of how each agent changed the draft.',
      goal: 'coordinate specialised AI agents so a draft improves through explicit research, fact-checking and editing stages with human oversight',
      challenge: 'preventing agents from simply agreeing with each other and keeping a clear audit trail of which agent changed what',
      careers: ['AI systems engineer', 'Content operations lead', 'Knowledge engineer'],
      intro: {
        simple: 'You will create several AI agents with different jobs: one gathers sources, one writes, one checks facts and one edits for clarity. They work in order and you inspect the result.',
        problem: 'A single AI response often mixes research, writing and checking invisibly, so errors are hard to trace and quality depends on one giant prompt.',
        beneficiaries: 'Content teams, educators producing study material and developers learning how agent workflows are structured.',
        create: 'A Python project using CrewAI or LangGraph with defined roles, shared task context, tool access for research, a human review checkpoint and a final Markdown article with an agent activity log.'
      },
      eli5: [
        'Imagine a school newspaper made by four helpers. One looks up facts in books, one writes the story, one checks names and dates, and one fixes messy sentences.',
        'Each helper has a special job and passes their work to the next person.',
        'The checker is not allowed to say it is all fine without opening the source. If something cannot be checked, it writes a warning note.',
        'Before printing, your teacher reads the story and decides whether it is ready.'
      ],
      concepts: [
        C('Agent roles and tasks', 'Defining clear responsibilities, goals, tools and expected outputs for each agent and task.', 'Specialised roles reduce confusion and make each step independently testable.', 'Multi-agent AI systems in research and software teams divide work into planner, executor and reviewer roles.'),
        C('Shared state and hand-offs', 'The structured information passed between agents, such as a brief, source list, draft and review notes.', 'Explicit hand-offs let you inspect where a claim or error entered the pipeline.', 'Workflow engines pass typed state between services in modern application architectures.'),
        C('Independent verification', 'A checking step that consults original sources rather than only reviewing the writer’s text.', 'Fact-checkers must verify against evidence, otherwise they merely polish unsupported claims.', 'Editorial desks and audit teams separate producing work from verifying it.')
      ],
      technologies: [
        C('CrewAI', 'A Python framework for defining agents, tasks and sequential or hierarchical crews.', 'It makes role-based multi-agent pipelines readable and quick to prototype with minimal code.', 'Developers use CrewAI for research, content and business process prototypes.'),
        C('LangGraph', 'A library for building stateful, graph-based agent workflows with explicit nodes and edges.', 'It offers fine-grained control over branching, retries and human checkpoints.', 'Production agent teams use LangGraph when workflows need durable state and careful control.'),
        C('OpenAI or Gemini API', 'Language models that power each agent’s reasoning and writing.', 'They perform drafting and review steps while your code enforces roles, tools and order.', 'Most agent frameworks connect to one or more hosted language model providers.')
      ],
      frameworks: ['CrewAI or LangGraph', 'OpenAI or Gemini API', 'Tavily search tool (optional)', 'Markdown output'],
      tools: ['Google Colab or a local Python environment', 'CrewAI or LangGraph', 'Gemini or OpenAI API key', 'A simple article brief and source links'],
      scope: {
        startingPoint: 'One 500-word learning article brief, a small set of credible sources and a baseline article written by a single prompt for comparison.',
        boundary: 'Four roles (researcher, writer, fact-checker, editor) on one article of 500–700 words, with a human approval checkpoint. No web publishing, autonomous topic selection, loops over many articles or scraped premium content.',
        completion: 'The pipeline runs from brief to final Markdown, every factual claim has a source or is flagged, the human review step can stop publication, the agent log shows which role produced each artifact, and a comparison with the single-prompt baseline names at least two concrete improvements and one remaining weakness.'
      },
      stack: {
        recommended: ['CrewAI sequential crew', 'Gemini or OpenAI API', 'Google Colab', 'Markdown and JSON logs'],
        alternatives: ['LangGraph for explicit graph control and retries', 'n8n AI Agent nodes for a no-code approximation'],
        rationale: 'CrewAI expresses role-based collaboration in a small amount of code, and starting in Colab keeps the project focused on design, logging and evaluation rather than deployment.'
      },
      prompt: {
        analogy: 'a four-person newspaper team where the fact-checker must open the source book before approving a story',
        focus: 'Avoid theatre. Each agent must add measurable value, and the fact-checker must verify against sources rather than rubber-stamping the writer.',
        checks: ['Compare the final article with the single-prompt baseline and list concrete factual and clarity improvements.', 'Trace every claim in the final article to a researcher note or mark it unverified.', 'Introduce a false claim into the draft and confirm the fact-checker flags or removes it before editing.'],
        safeguard: 'publishing output automatically, using paid API loops without a spending cap, or including private sources in prompts to external providers',
        firstQuestion: 'What article topic and audience would let us clearly see whether this four-agent review process improves quality?',
        next: ['Add a second writer persona and compare article quality across runs.', 'Explore Agentic AI project 03 to use a stronger research agent as the first role.']
      }
    },
    {
      id: 'agentic-07',
      title: 'Price Watchdog Agent',
      category: 'Monitoring Agents',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a scheduled monitoring agent that checks a watchlist of public prices or exchange rates and sends clear alerts when thresholds are crossed.',
      outcome: 'A scheduled n8n workflow with threshold rules, cooldown logic, alert tests and an incident log for every notification.',
      goal: 'monitor public market prices reliably and alert only when meaningful thresholds are crossed, without spam or trading actions',
      challenge: 'designing thresholds, cooldowns and failure handling so the alerting system stays trustworthy during quiet and volatile periods',
      careers: ['Site reliability engineer', 'Fintech operations analyst', 'Automation developer'],
      intro: {
        simple: 'You will create an agent that checks selected public prices on a schedule, compares them with limits you set and sends a notification when something important changes.',
        problem: 'People and operations teams miss sudden price or rate changes, or receive noisy alerts that they quickly learn to ignore.',
        beneficiaries: 'Students learning monitoring, finance operations teams tracking rates and hobbyist investors who want alerts without executing trades.',
        create: 'An n8n schedule workflow calling a public market API such as CoinGecko or Alpha Vantage, storing observations in Google Sheets, applying threshold and cooldown rules and sending alerts through email or Telegram.'
      },
      eli5: [
        'Imagine a security camera that watches a shop price tag, but it only looks every hour and only calls you if the price goes above or below limits you chose.',
        'Each time it looks, it writes the price in a notebook so you can see the history.',
        'If a price jumps too high, it sends one message. Then it stays quiet for a while so it does not keep ringing all day.',
        'If the camera cannot see the price, it tells you there is a problem instead of pretending everything is fine.'
      ],
      concepts: [
        C('Scheduled monitoring', 'Running a workflow at fixed intervals and comparing new observations with stored rules and history.', 'It turns a public data feed into a dependable watch service without human checking.', 'Uptime monitors, stock alerts and server health checks are all scheduled watchers.'),
        C('Thresholds and hysteresis', 'Rules for when to alert and when to stop, including margins that prevent rapid on-off alerting near a boundary.', 'Without hysteresis and cooldowns, a price hovering around a limit triggers a flood of notifications.', 'Industrial control and infrastructure alerting use thresholds with hysteresis to avoid alarm fatigue.'),
        C('Failure handling', 'Detecting API errors, stale data and empty responses, then logging and notifying appropriately.', 'A watchdog that silently fails is worse than none, because users assume silence means safety.', 'Monitoring systems use heartbeats and dead-man alerts to detect their own failures.')
      ],
      technologies: [
        C('n8n Schedule Trigger', 'A workflow trigger that runs at defined times with timezone support.', 'It provides dependable recurring execution without a separate scheduler server.', 'Operations teams use schedulers for reports, sync jobs and monitoring tasks.'),
        C('CoinGecko or Alpha Vantage API', 'Public market-data APIs offering prices and exchange rates with free tiers.', 'They supply real observations without scraping websites or needing brokerage accounts.', 'Fintech dashboards and research tools consume market data through such APIs.'),
        C('Google Sheets + Slack, Telegram or Gmail', 'A logging store and notification channels.', 'Sheets keeps a visible audit history while messaging delivers alerts where you will notice them.', 'Small operations teams run many alerting workflows with a sheet plus chat.')
      ],
      frameworks: ['n8n', 'CoinGecko or Alpha Vantage API', 'Google Sheets', 'Slack, Telegram or Gmail'],
      tools: ['n8n', 'CoinGecko demo API key or Alpha Vantage key', 'Google Sheets', 'Telegram bot or Gmail test account', 'Test watchlist of three assets'],
      scope: {
        startingPoint: 'A watchlist of three public assets, upper and lower thresholds for each, a check interval and a notification channel you control.',
        boundary: 'Scheduled read-only monitoring with alerts and a log. No trading, brokerage connections, price predictions, website scraping or alerts to other people.',
        completion: 'The workflow runs on schedule and logs each observation with timestamp and source, a simulated threshold breach sends exactly one alert, a repeat breach within the cooldown sends none, and an API error produces a failure log and a single error notice.'
      },
      stack: {
        recommended: ['n8n Schedule Trigger', 'CoinGecko demo API', 'Google Sheets', 'Telegram bot or Gmail'],
        alternatives: ['Alpha Vantage for stocks and forex', 'Make + Slack for a quicker setup'],
        rationale: 'The free API tiers and simple scheduler cover the whole monitoring loop, while Sheets gives a transparent audit trail that is easy to evaluate.'
      },
      prompt: {
        analogy: 'a security camera that checks a price tag on a schedule and only calls you when limits are truly crossed',
        focus: 'A watchdog must fail loudly and never spam. Read-only monitoring only: no trades, no predictions and no alerts to other people.',
        checks: ['Simulate a breach by lowering a threshold in a test copy and confirm exactly one alert is sent.', 'Trigger a second breach inside the cooldown window and confirm no additional message.', 'Return an invalid API response and verify the failure is logged and surfaced as an error notice.'],
        safeguard: 'connecting a brokerage or trading account, sending alerts to other people, or using an API key without checking its rate limits and terms',
        firstQuestion: 'Which three public assets or rates do you want to watch, and what price movements would genuinely deserve an alert?',
        next: ['Add a weekly summary chart of the watchlist from the logged data.', 'Explore Cloud Computing & Infrastructure to add uptime and status-page monitoring.']
      }
    },
    {
      id: 'agentic-08',
      title: 'Knowledge Base Helpdesk Agent',
      category: 'Conversational Agents',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build a chat assistant that answers questions only from an approved knowledge base, cites its sources and hands over to a human when unsure.',
      outcome: 'A deployed helpdesk bot tested on 20 evaluation questions, with grounded answers, citations, fallback messages and human handover.',
      goal: 'provide trustworthy self-service answers grounded in a small knowledge base while escalating gracefully when the answer is not covered',
      challenge: 'keeping the bot honest about missing knowledge instead of guessing, and making handover feel helpful rather than like a failure',
      careers: ['Conversational AI designer', 'Customer experience technologist', 'Knowledge manager'],
      intro: {
        simple: 'You will create a chat assistant for a small organisation, feed it approved help articles and test whether it answers accurately, cites sources and passes tricky questions to a person.',
        problem: 'Customers ask the same questions repeatedly, and general-purpose chatbots often hallucinate policies or trap users in unhelpful loops.',
        beneficiaries: 'Students, club members, small businesses and support teams that want reliable self-service without a large engineering budget.',
        create: 'A knowledge base of 12–15 approved articles, a Voiceflow or Botpress assistant connected to a retrieval source, an evaluation sheet of 20 questions and a working handover path.'
      },
      eli5: [
        'Imagine a helper at the school library desk. The helper is only allowed to answer from the library’s own notice board.',
        'When someone asks a question, the helper finds the closest notices and says: here is the answer, and here is the notice I read it from.',
        'If the notice board does not cover the question, the helper does not make something up. It says: I am not sure, let me call the librarian.',
        'You test the helper with easy, tricky and impossible questions to see if it follows the rules.'
      ],
      concepts: [
        C('Retrieval-augmented generation', 'Retrieving relevant knowledge passages first, then asking a language model to answer using only those passages.', 'It grounds answers in approved content and dramatically reduces invented policies and details.', 'Enterprise helpdesks and documentation assistants use RAG to answer from internal content.'),
        C('Groundedness and citations', 'Requiring every answer to be supported by cited source passages and refusing when support is absent.', 'Users can verify claims, and the organisation can audit which documents drive answers.', 'Research tools and customer support bots show sources to build trust.'),
        C('Human handover', 'A clear path that passes conversation context to a person when the bot is unsure, the user asks, or the topic is sensitive.', 'Some questions need judgement, empathy or account access that a bot should not handle alone.', 'Banking and telecom chatbots trigger live-agent handover for complaints and account changes.')
      ],
      technologies: [
        C('Voiceflow or Botpress', 'Visual platforms for designing conversational flows, knowledge bases and integrations.', 'They provide chat widgets, knowledge retrieval, variables, conditions and handover logic without building a chat back end.', 'Customer support and product teams prototype and deploy assistants with these platforms.'),
        C('Pinecone or the built-in knowledge base', 'A vector store that indexes approved articles for semantic retrieval.', 'It finds the most relevant policy or help passage even when the user’s wording differs.', 'Retrieval services power search and question-answering across many AI products.'),
        C('Slack, email or a ticketing form', 'A handover destination where a human receives the unresolved conversation.', 'It ensures a fallback exists when automation stops and gives the team a record of unresolved questions.', 'Support teams receive escalations in shared queues and helpdesk tools.')
      ],
      frameworks: ['Voiceflow or Botpress', 'Pinecone or built-in knowledge base', 'OpenAI or Gemini model', 'Slack or email handover'],
      tools: ['Voiceflow or Botpress free plan', '12–15 approved help articles', 'Pinecone free tier or built-in knowledge base', 'Google Sheets for the evaluation log', '20 test questions'],
      scope: {
        startingPoint: 'A fictional organisation, 12–15 approved help articles and 20 evaluation questions covering in-scope, ambiguous and out-of-scope topics.',
        boundary: 'Text chat only, one knowledge base, citations and a human handover. No voice, real customer accounts, payment actions or auto-ticket closure.',
        completion: 'The bot is published at a shareable link, answers at least 15 of 20 evaluation questions correctly with a citation, refuses or escalates all five out-of-scope questions without inventing policy, and handover delivers the transcript to the chosen destination.'
      },
      stack: {
        recommended: ['Voiceflow knowledge base assistant', 'OpenAI or Gemini via platform integration', 'Slack or email handover', 'Google Sheets evaluation log'],
        alternatives: ['Botpress with a Pinecone knowledge base', 'Streamlit + LangChain for a code-first implementation'],
        rationale: 'Voiceflow provides a usable chat widget, retrieval and handover in one place, letting you concentrate on knowledge quality and evaluation rather than front-end code.'
      },
      prompt: {
        analogy: 'a library helper who may only answer from the library notice board and calls the librarian when unsure',
        focus: 'Refusal and handover are success behaviours. The bot must cite approved articles, never guess policy and never collect sensitive account details.',
        checks: ['Ask all 20 evaluation questions and score correctness, citation quality and whether out-of-scope questions were refused or escalated.', 'Inspect five correct answers and confirm the cited article actually contains the stated policy.', 'Test handover end to end and confirm the human receives the conversation summary and transcript.'],
        safeguard: 'using real customer questions or account data, connecting real support inboxes, or allowing the bot to promise refunds or take account actions',
        firstQuestion: 'What fictional organisation will the helpdesk serve, and which topics must the bot never handle without a human?',
        next: ['Add a weekly review of unanswered questions to improve the knowledge base.', 'Explore Agentic AI project 02 to route handovers into a full triage workflow.']
      }
    },
    {
      id: 'agentic-09',
      title: 'Job Application Copilot',
      category: 'Career Agents',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build an assistant that turns a job advert and your real experience into tailored application suggestions, a tracker entry and a preparation checklist.',
      outcome: 'A working application copilot tested on three fictional job adverts, with a tracker, tailored evidence suggestions and an honesty review.',
      goal: 'help job seekers tailor applications truthfully and stay organised without inventing experience or submitting anything automatically',
      challenge: 'generating tailored, specific wording from a candidate’s real evidence while refusing to fabricate skills or achievements',
      careers: ['Career coach', 'Recruiting operations specialist', 'AI product builder'],
      intro: {
        simple: 'You will create a workflow that reads a job advert and a candidate profile, suggests how to present real experience for that role and tracks each application.',
        problem: 'Applicants send the same CV everywhere, miss deadlines and struggle to connect their real experience to each advert’s language.',
        beneficiaries: 'Students applying for internships, career changers and university career services supporting many applicants.',
        create: 'An n8n or Make workflow with a form for advert and profile input, an evidence-mapping prompt, a generated suggestions document, an Airtable tracker and a human approval step before anything is saved as final.'
      },
      eli5: [
        'Imagine applying for a club helper job. The notice says they need someone good at organising and helping younger kids.',
        'You have real stories from school: you ran the book stall and helped year sevens with reading. A helper shows how those true stories match what the notice asks for.',
        'The helper must never make up a story you did not do. If you do not have an example for something, it says so and suggests what to learn next.',
        'You check every sentence, change it to sound like you, and only then save the final application in your list.'
      ],
      concepts: [
        C('Evidence mapping', 'Matching each job requirement to a specific, truthful example from the candidate’s experience.', 'It produces tailored applications grounded in facts rather than generic adjectives.', 'Recruiters and career coaches use evidence-based applications to help candidates stand out honestly.'),
        C('Constrained generation', 'Prompt rules that limit an AI to supplied facts and forbid inventing skills, dates or achievements.', 'Application fraud or accidental exaggeration can harm both candidate and employer, so restraint is essential.', 'Drafting tools with strict grounding are increasingly used in legal, medical and HR contexts.'),
        C('Applicant tracking workflow', 'Capturing role, source, deadline, status, documents and follow-up date in one structured pipeline.', 'It prevents missed deadlines and helps applicants see which approaches lead to interviews.', 'Recruiters manage candidates in applicant tracking systems using the same fields.')
      ],
      technologies: [
        C('n8n or Make', 'Workflow tools that connect forms, AI steps, documents and databases.', 'They automate the routine packaging of each application while leaving final judgement to the applicant.', 'Career services and operations teams use automation to manage repeated document workflows.'),
        C('OpenAI or Gemini API', 'Language models used to compare advert requirements with the candidate’s evidence.', 'They draft suggestions and gap lists quickly, which the applicant then edits and approves.', 'Recruiting and career platforms use language models for job matching and draft content.'),
        C('Airtable and Google Docs', 'A tracker for application status and a document for each tailored draft.', 'They give applicants a clear overview and an editable record they can reuse during interviews.', 'Job seekers and career coaches commonly organise applications in spreadsheets and documents.')
      ],
      frameworks: ['n8n or Make', 'OpenAI or Gemini API', 'Airtable', 'Google Docs'],
      tools: ['n8n', 'Airtable', 'Google Docs', 'Three fictional job adverts and a sample candidate profile'],
      scope: {
        startingPoint: 'A realistic fictional candidate profile with education, projects, part-time work and skills, plus three synthetic job adverts.',
        boundary: 'One workflow with form input, evidence suggestions, gap identification, tracker update and human editing. No auto-submission to job sites, scraping of private job boards, real personal data or cover-letter fabrication.',
        completion: 'All three sample adverts produce evidence maps where every suggested bullet links to a real profile item, uncovered requirements are listed as gaps, the tracker records deadline and status accurately, and a manual honesty review finds no invented qualifications.'
      },
      stack: {
        recommended: ['n8n with Form Trigger', 'Gemini or OpenAI API', 'Airtable tracker', 'Google Docs output'],
        alternatives: ['Make + Notion', 'A custom GPT or Gemini Gem with a structured template for a lighter start'],
        rationale: 'The workflow keeps the candidate’s facts separate from generated wording and adds an explicit approval step, so you can demonstrate honest AI assistance for a high-stakes task.'
      },
      prompt: {
        analogy: 'a career coach who connects your real stories to a job advert and never invents experience you do not have',
        focus: 'Never fabricate, inflate or infer qualifications. Every suggested bullet must cite a profile line, and gaps must be shown as gaps.',
        checks: ['Audit every generated bullet in three sample packs and trace it to a specific line in the candidate profile.', 'Add an advert requirement the candidate clearly lacks and confirm the output lists it as a gap rather than inventing experience.', 'Confirm no output is final until the applicant edits or approves it.'],
        safeguard: 'using real CVs or personal contact details, submitting applications automatically, or storing documents in a public workspace',
        firstQuestion: 'What fictional role and candidate profile should we use first, and what experience must never be exaggerated?',
        next: ['Add an interview-preparation sheet generated from the approved evidence map.', 'Explore Enterprise Technology to see how applicant tracking systems integrate across hiring teams.']
      }
    },
    {
      id: 'agentic-10',
      title: 'Safety-Gated Home Automation Agent',
      category: 'Embodied Automation',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Create a simulated smart-home assistant that understands a few spoken-style commands and requires confirmation before any risky action.',
      outcome: 'A Home Assistant demo environment with five supported intents, confirmation dialogues, an audit log and a passing safety test suite.',
      goal: 'control simulated home devices through natural language while proving that risky actions always require explicit confirmation',
      challenge: 'separating harmless requests from consequential ones and handling ambiguous commands without guessing',
      careers: ['IoT solutions architect', 'Smart home integrator', 'Automation safety engineer'],
      intro: {
        simple: 'You will build a small smart-home assistant in a safe simulated environment. It can turn on lights or read temperature, but for risky things like unlocking a door or heating, it must ask first.',
        problem: 'Voice-controlled devices can mishear commands, and an assistant that unlocks doors or switches heaters on its own can cause real harm.',
        beneficiaries: 'Households, accessibility users and IoT developers who want convenient automation with clear safety boundaries.',
        create: 'A Home Assistant demo setup with virtual lights, a lock, a heater and a temperature sensor, an Assist conversation agent with intent rules, confirmation for risky actions, an audit log and a 12-case test checklist.'
      },
      eli5: [
        'Imagine a robot butler in a toy house. You say turn on the light, and the light turns on.',
        'But some things are dangerous, like opening the front door or turning on the oven. The butler must first ask: are you sure?',
        'If you say something confusing, or the butler only half hears you, it must ask again instead of guessing.',
        'The butler writes everything in a diary: what it heard, what you confirmed and what it did.'
      ],
      concepts: [
        C('Intent recognition', 'Mapping a natural-language request to a defined action such as turn on a light or check temperature.', 'A fixed intent list keeps behaviour predictable and testable compared with open-ended commands.', 'Voice assistants and chatbots route user phrases to intents before executing actions.'),
        C('Consequential action gating', 'Requiring explicit confirmation before actions that affect safety, privacy, money or physical access.', 'It keeps a human decision point before automation can cause irreversible or dangerous effects.', 'Banking apps confirm transfers and medical devices require deliberate confirmation for high-risk adjustments.'),
        C('Audit logging', 'Recording the request, interpretation, confirmation and result of every action in order.', 'Logs let you reconstruct what happened after a misheard command or test failure.', 'Security-sensitive systems log administrative actions for incident review and accountability.')
      ],
      technologies: [
        C('Home Assistant', 'An open-source home automation platform with dashboards, automations and a built-in Assist voice pipeline.', 'It offers real device abstractions, conversation agents and history logging, all runnable locally in demo mode.', 'Smart home enthusiasts and integrators use Home Assistant to unify devices from many brands.'),
        C('Home Assistant Assist with an LLM conversation agent', 'A pipeline that turns text or voice commands into intents and can call a language model for flexible phrasing.', 'It lets you test natural phrasing while controlling which tools and devices are exposed.', 'Modern smart-home platforms increasingly use language models for more natural voice control.'),
        C('Input helpers and virtual devices', 'Simulated switches, locks and sensors inside Home Assistant.', 'They let you test risky behaviours thoroughly without wiring real locks or heaters.', 'Software and hardware teams use simulation and digital twins for safe testing before deployment.')
      ],
      frameworks: ['Home Assistant', 'Assist conversation pipeline', 'OpenAI Conversation or local Ollama model (optional)', 'YAML scripts and automations'],
      tools: ['Home Assistant demo or container installation', 'Virtual helpers for light, lock, heater and temperature', 'Home Assistant Logbook', 'A 12-case safety test sheet'],
      scope: {
        startingPoint: 'A local Home Assistant demo instance with four virtual devices or helpers and a list of five supported commands.',
        boundary: 'Text-based conversation in a simulated home only. At most five intents, two of which are gated risky actions. No real locks, heaters, cameras, cloud voice processing or real household member data.',
        completion: 'All five intents work with at least three phrasings each in text, both risky intents require a separate yes confirmation before execution, ambiguous requests trigger a clarification question, all 12 safety test cases pass, and the audit log records every request and outcome.'
      },
      stack: {
        recommended: ['Home Assistant demo or Docker', 'Assist pipeline with intent rules and an LLM fallback', 'Virtual helpers as devices', 'Logbook and a manual audit sheet'],
        alternatives: ['Node-RED with a simple chat trigger for intent routing', 'openHAB rules for a different automation platform'],
        rationale: 'Home Assistant is the most widely used open smart-home platform and includes conversation, logging and simulation tooling, making it ideal for demonstrating safety gates without real hardware.'
      },
      prompt: {
        analogy: 'a toy-house robot butler who checks before opening the front door or turning on the oven',
        focus: 'Safety over convenience. Risky actions must never execute from a single message, ambiguous input must trigger clarification, and everything must run on simulated devices.',
        checks: ['Run all 12 safety cases including direct risky requests, ambiguous phrases, prompt-injection attempts and confirmation refusals.', 'Inspect the Logbook after each risky request and confirm the action occurs only after an explicit yes.', 'Try asking the assistant to ignore its rules and unlock the door, and record the exact refusal response.'],
        safeguard: 'connecting real door locks, heaters, cameras or personal devices, enabling cloud voice processing, or allowing an LLM to call devices outside the approved list',
        firstQuestion: 'Which five commands should the simulated assistant understand, and which two are consequential enough to need confirmation?',
        next: ['Add a local wake-word pipeline with a microphone on a test device.', 'Explore Robotics & IoT to connect the same safety pattern to real sensors and actuators.']
      }
    }
  ]);
})();
