/* Department 09 — Enterprise Technology & Integration */
(function () {
  'use strict';
  window.HundredProjects.addProjects('enterprise', [
    {
      id: 'enterprise-01',
      title: 'CRM Lead-to-Cash Mini Flow',
      category: 'CRM Operations',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Configure a small CRM pipeline that captures leads, moves them through qualification to a closed deal and reports conversion at each stage.',
      outcome: 'A working HubSpot CRM with a form, deal pipeline, email templates, five test leads and a conversion dashboard.',
      goal: 'run a clean lead-to-customer pipeline in a real CRM and understand how stages, ownership and data hygiene drive revenue visibility',
      challenge: 'keeping stages and required fields disciplined so the pipeline reflects reality instead of becoming a graveyard of stale deals',
      careers: ['CRM administrator', 'Sales operations analyst', 'RevOps associate'],
      intro: {
        simple: 'You will set up a simple sales pipeline in a free CRM: capture enquiries from a form, track each opportunity through clear stages and see where people drop off.',
        problem: 'Small teams track leads in inboxes and notebooks, so follow-ups are missed and nobody knows which stage loses the most customers.',
        beneficiaries: 'Student enterprises, freelancers, sales teams and founders who need simple, reliable pipeline visibility.',
        create: 'A HubSpot free account configured with a lead form, contact and deal properties, a five-stage pipeline, three email templates and a dashboard.'
      },
      eli5: [
        'Imagine a shopkeeper who writes every customer’s name on a card and moves the card along a board as the sale progresses.',
        'The columns are: new enquiry, talked to them, gave a price, said yes, or said no.',
        'A form fills in the first card automatically, and the shopkeeper moves the card forward each time something happens.',
        'At the end of the week, the shopkeeper can see which column has the most cards stuck in it.'
      ],
      concepts: [
        C('Sales pipeline stages', 'A small set of clearly defined stages an opportunity passes through from first contact to closed won or lost.', 'Consistent stages make forecasting and bottleneck analysis possible.', 'Every CRM, from HubSpot to Salesforce, organises deals into pipelines and stages.'),
        C('Lead capture and ownership', 'Collecting enquiries through forms and assigning a clear owner and next action.', 'Unassigned leads get ignored; clear ownership makes follow-up measurable.', 'Marketing and sales teams route leads by territory, product interest or round-robin rules.'),
        C('Data hygiene', 'Required fields, duplicate checks and consistent picklists that keep CRM records trustworthy.', 'Reports are only useful if names, sources and deal values are recorded consistently.', 'RevOps teams run regular deduplication and field-completion audits.')
      ],
      technologies: [
        C('HubSpot free CRM', 'A widely used CRM platform with contacts, companies, deals, forms, email and dashboards.', 'It provides a realistic end-to-end sales workflow at no cost for small volumes.', 'Sales and marketing teams of all sizes use HubSpot to manage customer relationships.'),
        C('HubSpot forms and pipelines', 'Built-in tools for capturing leads and tracking deals through stages.', 'They automate data entry and make stage progress visible without any code.', 'Lead capture forms and deal pipelines are core CRM features everywhere.')
      ],
      frameworks: ['HubSpot CRM', 'Lead-to-cash process mapping', 'Pipeline conversion metrics'],
      tools: ['HubSpot free account', 'A simple landing form or Tally form embedded via link', 'Ten synthetic test leads', 'Google Sheets for an expected-results answer key'],
      scope: {
        startingPoint: 'A fictional small service business, an offer, average deal value and ten synthetic leads with varied outcomes.',
        boundary: 'One pipeline, five stages, ten test leads and three email templates. No paid HubSpot hubs, real customer data, cold outreach, quotes/invoicing integration or automated lead scoring.',
        completion: 'All ten test leads are entered through the form or manual path, each ends in the correct stage with required fields populated, stage conversion numbers reconcile with the test data, and a duplicate test lead is merged or flagged.'
      },
      stack: {
        recommended: ['HubSpot free CRM', 'HubSpot form and pipeline', 'HubSpot dashboard'],
        alternatives: ['Airtable + Tally for a lighter custom CRM', 'Zoho CRM free edition'],
        rationale: 'HubSpot’s free tier includes forms, deals, email templates and reporting, giving a genuine CRM experience without setup complexity.'
      },
      prompt: {
        analogy: 'a shopkeeper moving customer cards across a board from new enquiry to said yes, so stuck columns are easy to spot',
        focus: 'Stage definitions and required fields matter more than visual polish. Use only synthetic leads and reconcile every report with the raw test records.',
        checks: ['Submit a form as a test lead and confirm the contact and deal appear once with source and owner populated.', 'Move all ten test leads through the correct stages and check pipeline totals by stage.', 'Attempt to advance a deal without a required field and confirm the CRM or your process blocks it.'],
        safeguard: 'sending emails to real prospects, importing real contact lists, or connecting a live company CRM workspace',
        firstQuestion: 'What fictional business and offer should the pipeline represent, and what are the natural buying stages for it?',
        next: ['Add a simple lead-scoring rule and test it on the ten leads.', 'Explore Enterprise Technology project 83 to sync won deals into a separate finance table.']
      }
    },
    {
      id: 'enterprise-02',
      title: 'Automated Employee Onboarding Portal',
      category: 'HR Technology',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build an onboarding workflow that turns a new-hire form into a tracked checklist, welcome email, equipment request and manager dashboard.',
      outcome: 'A tested onboarding portal for three synthetic hires, with task tracking, automated notifications and a manager status view.',
      goal: 'coordinate a repeatable employee onboarding process across people, tasks and systems without dropping hand-offs',
      challenge: 'designing ownership and due dates for each onboarding task so automation supports managers rather than hiding unfinished work',
      careers: ['HR operations specialist', 'People systems analyst', 'IT onboarding coordinator'],
      intro: {
        simple: 'You will create a portal where a manager enters a new hire’s details, and the system creates their checklist, notifies responsible people and tracks completion.',
        problem: 'Onboarding often depends on memory: laptops arrive late, accounts are missing and new joiners spend their first week chasing basic setup.',
        beneficiaries: 'HR teams, IT support, hiring managers and new employees who want a clear, welcoming first week.',
        create: 'A Tally new-hire form feeding Airtable via Make, tasks generated from a checklist template, notifications to IT and the manager, and an Airtable Interface dashboard.'
      },
      eli5: [
        'When a new student joins your school, lots of things must happen: a name badge, a locker, books and someone to show them around.',
        'A helper makes a checklist for every new student automatically, with a person responsible for each job.',
        'When one job is ticked off, the right grown-up gets a message. The head teacher can see which new students are fully ready.',
        'You test it with three pretend new students who start on different days.'
      ],
      concepts: [
        C('Checklist orchestration', 'Turning a template of tasks into per-person work items with owners, due dates and statuses.', 'It ensures every new hire gets the same complete process regardless of who is managing it.', 'HR and IT platforms generate onboarding task lists from templates for every new joiner.'),
        C('Role-based dashboards', 'Showing different views and permissions to new hires, managers, IT and HR.', 'Each person needs to see only the tasks and data relevant to their role.', 'Employee portals and service desks provide separate views for requesters, agents and managers.'),
        C('Due-date offsets', 'Calculating task deadlines relative to a start date, such as laptop ready three days before day one.', 'Relative scheduling keeps checklists accurate for any start date without manual edits.', 'Project and HR tools use relative due dates based on milestones or start dates.')
      ],
      technologies: [
        C('Tally and Airtable', 'A form builder and relational database for new-hire details, task templates and generated tasks.', 'They capture clean input and store each onboarding case as linked records that are easy to report on.', 'People teams often run onboarding trackers and asset registers in Airtable.'),
        C('Make', 'A visual automation tool for generating tasks and sending notifications.', 'It handles the trigger-to-tasks logic, date offsets and conditional messages to IT or managers.', 'HR operations teams use Make and similar tools to connect forms, email and tables.'),
        C('Airtable Interfaces', 'A simple front end for managers and new hires.', 'It gives managers a status dashboard without exposing the raw base structure.', 'Internal portals are frequently built as Airtable Interfaces or Softr apps.')
      ],
      frameworks: ['Tally', 'Airtable', 'Make', 'Airtable Interfaces'],
      tools: ['Tally', 'Airtable free account', 'Make free tier', 'Dedicated test Gmail account', 'Three synthetic new-hire profiles'],
      scope: {
        startingPoint: 'A fictional company with a five-step onboarding checklist, two start dates and three synthetic hires.',
        boundary: 'One form, one checklist template with up to eight tasks, automated task generation and notifications, and one manager dashboard. No real employee data, payroll, contract signing, background checks or Google Workspace account provisioning.',
        completion: 'Submitting each of the three test hires creates exactly one case and the right tasks with correct due dates, IT receives an equipment notification, marking tasks done updates the manager dashboard to 100%, and a duplicate form submission does not create a second hire.'
      },
      stack: {
        recommended: ['Tally for intake', 'Airtable for cases and task templates', 'Make for orchestration', 'Airtable Interfaces for the portal'],
        alternatives: ['Google Forms + Sheets + AppSheet', 'Jotform + monday.com free plan'],
        rationale: 'The stack mirrors a real HR-tech integration at small scale, and every generated task stays visible in Airtable for auditing and testing.'
      },
      prompt: {
        analogy: 'a new-student checklist generated automatically, with each helper told exactly what to prepare before the first day',
        focus: 'Every task needs one owner, one relative due date and a visible status. Test duplicate submissions and late starts, not only the perfect case.',
        checks: ['Submit three hires with different start dates and confirm each case has the right number of tasks and calculated due dates.', 'Mark all tasks complete for one hire and confirm the manager dashboard shows 100% and the welcome email was sent once.', 'Submit the same hire twice and verify no duplicate case or duplicate equipment request is created.'],
        safeguard: 'entering real employee or contractor data, connecting a live company Google Workspace or payroll system, or sending emails to real new hires',
        firstQuestion: 'What fictional company and roles are we onboarding, and what must happen before day one versus during the first week?',
        next: ['Add an offboarding checklist template that reverses access and equipment tasks.', 'Explore Enterprise Technology project 87 to build a related approval workflow for purchases.']
      }
    },
    {
      id: 'enterprise-03',
      title: 'CRM-to-Finance Integration',
      category: 'Integration Architecture',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a reliable integration that syncs closed-won deals from a CRM into a finance ledger stand-in, with field mapping, deduplication and reconciliation.',
      outcome: 'An integration workflow syncing 20 synthetic deals, an error queue, a field-mapping document and a reconciliation report with zero unexplained differences.',
      goal: 'connect two business systems so that won deals become accurate finance records exactly once, even when payloads or networks fail',
      challenge: 'mapping different data models and guaranteeing exactly-once creation without a shared transaction across two systems',
      careers: ['Integration developer', 'Enterprise architect', 'Business systems analyst'],
      intro: {
        simple: 'You will automatically copy each won deal from HubSpot into Airtable, acting as a simple finance ledger, and prove that every deal appears exactly once and with correct values.',
        problem: 'When sales and finance systems are not connected, staff retype deal data, invoices are missed and revenue reports disagree.',
        beneficiaries: 'Finance and sales operations teams, auditors and business leaders who need one trustworthy source of won-deal data.',
        create: 'A HubSpot or Airtable CRM stand-in, an Airtable finance ledger with invoice-ready records, a Make or n8n scenario with idempotency and error handling, and a reconciliation sheet.'
      },
      eli5: [
        'Sales has a notebook of customers who said yes. Finance has a different notebook for money coming in.',
        'A messenger copies each yes from the sales notebook into the finance notebook, changing the words into the format finance uses.',
        'Sometimes the messenger accidentally visits twice. So every deal gets a special number, and finance checks that number before writing.',
        'At the end of the week, both notebooks are compared to make sure every yes is in finance exactly once.'
      ],
      concepts: [
        C('Field mapping and transformation', 'Defining how each source field becomes a target field, including type, currency, tax and owner conversions.', 'Systems rarely share the same data model, and explicit mappings prevent silent corruption.', 'Integration teams maintain mapping specifications for every system-to-system interface.'),
        C('Idempotent sync', 'Ensuring repeated processing of the same source record results in only one target record.', 'Networks retry and webhooks can fire more than once, so idempotency is essential for financial accuracy.', 'Payment and order integrations use external IDs and upsert logic to avoid duplicates.'),
        C('Reconciliation', 'Comparing source and target record counts and values to prove data consistency.', 'Reconciliation catches missed records, wrong amounts and duplicates that individual workflow logs might miss.', 'Finance teams reconcile ledgers, bank statements and revenue systems every period.')
      ],
      technologies: [
        C('Make or n8n', 'Visual integration tools with filters, HTTP requests, data stores and error handlers.', 'They implement triggers, mapping, deduplication checks and retries without a custom service.', 'Enterprise integration teams use iPaaS tools to connect SaaS platforms.'),
        C('HubSpot and Airtable', 'Two systems with different data models, used here as a CRM and a finance ledger stand-in.', 'They expose real APIs and webhooks where mapping and idempotency problems appear naturally.', 'Real organisations integrate CRMs with ERPs such as NetSuite, SAP or Xero in similar ways.'),
        C('Webhooks and REST APIs', 'Event notifications and request-based interfaces used to move data between systems.', 'Webhooks provide near-real-time triggers, while API calls allow validation and lookup before writing.', 'Modern SaaS integrations are built on webhooks, REST APIs and authentication tokens.')
      ],
      frameworks: ['Make or n8n', 'HubSpot CRM API', 'Airtable API', 'Webhook / REST integration patterns'],
      tools: ['HubSpot free CRM or Airtable CRM table', 'Airtable finance ledger table', 'Make or n8n', 'Google Sheets for reconciliation', '20 synthetic deals'],
      scope: {
        startingPoint: 'A HubSpot pipeline or Airtable CRM table with 20 synthetic deals, at least eight marked closed-won, and an Airtable finance table with mapped columns.',
        boundary: 'Closed-won deals only, up to five mapped fields plus line amount, one target ledger, deduplication and an error queue. No real invoices, tax filing, payment processing or multi-currency accounting.',
        completion: 'Every closed-won test deal appears exactly once in the ledger with correct mapped amounts, replaying the integration creates no duplicates, a deliberately invalid record is routed to the error queue with a readable reason, and the reconciliation report shows zero unexplained differences.'
      },
      stack: {
        recommended: ['HubSpot CRM + Airtable ledger', 'Make scenario with webhook and upsert logic', 'Airtable error queue'],
        alternatives: ['n8n self-hosted with a data store for idempotency keys', 'Two Airtable tables with a scripted sync'],
        rationale: 'Using two systems with genuinely different schemas makes mapping and deduplication concrete, while Make keeps the routing and retry handling visible.'
      },
      prompt: {
        analogy: 'a careful messenger copying each yes from the sales notebook into the finance notebook using a unique deal number so nothing is written twice',
        focus: 'Exactly-once business outcomes matter more than real-time speed. Document every field mapping and prove correctness by reconciliation, not by watching one successful run.',
        checks: ['Mark five deals closed-won and confirm each creates one ledger row with correct deal ID, customer, amount and close date.', 'Replay the same webhook or scenario run and confirm no duplicate ledger rows appear.', 'Send one deliberately malformed deal and verify it lands in the error queue with a specific message and can be replayed after correction.'],
        safeguard: 'connecting real finance or ERP systems, syncing real customer or revenue data, or triggering invoices or payments',
        firstQuestion: 'Which two systems will we use, and which fields from the CRM must finance receive for each won deal?',
        next: ['Replace polling with a true webhook subscription and compare latency.', 'Explore Enterprise Technology project 89 to add full error observability and on-call runbooks.']
      }
    },
    {
      id: 'enterprise-04',
      title: 'Single Sign-On Lab with OAuth & OIDC',
      category: 'Identity & Access Management',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Configure a hosted identity provider and connect a sample app so users sign in once with Google and receive role-based access from token claims.',
      outcome: 'A working OIDC login flow with Google, three role-based test users, inspected token claims and a logout and session test report.',
      goal: 'implement single sign-on in a sample application and explain how authentication, tokens and role-based authorisation fit together',
      challenge: 'understanding redirects, scopes, claims and session handling well enough to debug login failures and avoid role escalation mistakes',
      careers: ['Identity and access engineer', 'Application security specialist', 'Enterprise architect'],
      intro: {
        simple: 'You will use a free identity platform to add a Sign in with Google button to a small sample app, then show different content to an admin and a normal user based on their role.',
        problem: 'Separate passwords for every app weaken security and frustrate users, while badly implemented role checks let ordinary users reach admin pages.',
        beneficiaries: 'Employees who want one trusted login, IT teams reducing password support and developers building secure applications.',
        create: 'An Auth0 tenant with a Google social connection, a sample app from an official quickstart, custom role claims and an access-control test matrix.'
      },
      eli5: [
        'Imagine a school where one student card opens the library, the cafeteria and the sports hall. You do not need three different cards.',
        'The school office checks who you are once and gives you a card with small labels on the back: student, library helper or sports captain.',
        'Each door reads the labels to decide whether to open.',
        'You test the doors with three cards to make sure a student cannot open the principal’s office.'
      ],
      concepts: [
        C('OAuth 2.0 and OpenID Connect', 'OAuth delegates access to resources; OIDC adds a standard identity layer on top of OAuth 2.0.', 'OIDC lets apps verify who a user is through a trusted provider without handling their password.', 'Google, Microsoft and Okta logins in third-party apps use OAuth 2.0 and OIDC.'),
        C('ID tokens and claims', 'Signed tokens containing assertions about the user, such as subject, email, issuer and custom roles.', 'Apps read claims to personalise content and authorise actions, after validating the token signature and audience.', 'API gateways and web apps validate JWT claims for authentication and authorisation decisions.'),
        C('Role-based access control', 'Granting permissions based on roles assigned to users in the identity provider.', 'Central role management is easier to audit and consistent across multiple applications.', 'Enterprises assign roles and groups in identity providers to control access to apps and data.')
      ],
      technologies: [
        C('Auth0', 'A hosted identity platform with social connections, rules/actions, roles and free developer tiers.', 'It handles the OAuth/OIDC protocol details, login screens and token issuance so you can focus on integration and access rules.', 'Many companies use Auth0 or similar providers for single sign-on across applications.'),
        C('A sample OIDC web app', 'A quickstart application configured with client ID, domain and callback URL.', 'It gives you a real login flow and token inspection without building an app from scratch.', 'Quickstart sample apps are commonly used to test identity provider configurations.'),
        C('JSON Web Token debugger or browser DevTools', 'Tools for decoding and inspecting ID and access tokens.', 'They let you verify claims such as roles, audience and expiry, which is essential for debugging authorisation.', 'Developers inspect JWT claims when diagnosing login and permission problems.')
      ],
      frameworks: ['Auth0', 'OpenID Connect', 'OAuth 2.0 Authorization Code Flow with PKCE', 'Google Identity'],
      tools: ['Auth0 free tenant', 'Google account for the social connection', 'Official Auth0 sample app (for example a vanilla JS or Next.js quickstart)', 'jwt.io or browser DevTools', 'Three test user accounts with different roles'],
      scope: {
        startingPoint: 'An Auth0 tenant and a sample app running locally on localhost with its callback URL configured.',
        boundary: 'One app, one Google social connection, three test users and two roles (member and admin). No enterprise SAML connection, MFA enrolment, custom domain, production deployment or real user data.',
        completion: 'All three users sign in through Google via Auth0, member users cannot see the admin view while the admin user can, decoded ID token claims show the correct role, a tampered role in the front end does not grant admin access from the server side, and logout clears the session and requires a fresh login.'
      },
      stack: {
        recommended: ['Auth0 free tenant', 'Google social connection', 'Official Auth0 OIDC quickstart app', 'Role claims via Auth0 Actions'],
        alternatives: ['Keycloak local Docker for a fully self-hosted IdP', 'Supabase Auth with Google provider'],
        rationale: 'Auth0 exposes OIDC configuration, tokens and logs clearly on a free tier, and the quickstart keeps custom code to a minimum so you focus on identity concepts.'
      },
      prompt: {
        analogy: 'one student card checked once at the office, with role labels that each door reads before letting you in',
        focus: 'Never rely on hidden buttons for authorisation. Roles must be enforced using validated token claims, and test both allowed and denied paths.',
        checks: ['Sign in with each of the three test users and confirm the displayed name, role and visible pages match expectations.', 'Decode each ID token and verify issuer, audience, expiry and role claim.', 'Try to open the admin route as a member and try editing a role in front-end storage; confirm server-side checks still deny access.'],
        safeguard: 'storing client secrets in front-end code, connecting real company Google Workspace accounts, or inviting real users to the tenant',
        firstQuestion: 'Which role-protected pages should the sample app have, and what is your current comfort with running a small local web app?',
        next: ['Add multi-factor authentication and test step-up login for the admin role.', 'Explore Enterprise Technology project 90 to build a partner portal protected by single sign-on.']
      }
    },
    {
      id: 'enterprise-05',
      title: 'IT Service Desk with SLA Dashboard',
      category: 'IT Service Management',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Set up a small IT service desk with request types, priorities, automation and SLA targets, then prove reporting works on twelve test tickets.',
      outcome: 'A working service portal with three request types, automated routing, SLA tracking and a weekly performance report.',
      goal: 'run a service desk that responds to requests consistently, tracks against service targets and learns from ticket trends',
      challenge: 'defining priorities and SLA clocks that are realistic and measurable without overcomplicating a small support team',
      careers: ['IT service management analyst', 'Service desk lead', 'Process automation consultant'],
      intro: {
        simple: 'You will build a mini IT help desk where people report problems such as password resets or broken laptops, and the team tracks response and resolution times.',
        problem: 'Requests arrive through chat, email and corridor conversations, so urgent issues get lost and nobody can prove whether support is meeting its promises.',
        beneficiaries: 'School IT teams, small company support desks and employees who need predictable help.',
        create: 'A Jira Service Management free project with three request types, priority rules, automation, SLA targets and twelve synthetic tickets tested end to end.'
      },
      eli5: [
        'Imagine a repair desk for school laptops. Students fill in a small form that asks what is wrong and how urgent it is.',
        'The desk gives each request a ticket number and puts it in the right queue. Very urgent problems go to the front.',
        'There is a promise: we will answer within one day and fix simple things within three days. A timer checks whether that promise is kept.',
        'At the end of the week the team looks at a chart: how many tickets came in, how fast we answered and which problems happen most.'
      ],
      concepts: [
        C('Service request catalog', 'A structured list of request types with tailored fields, workflows and audiences.', 'Standard request types collect the right information first and reduce back-and-forth.', 'IT and HR service desks publish request catalogues for common services.'),
        C('Service level agreements', 'Agreed response and resolution targets tied to priority and often to business hours.', 'SLAs make expectations explicit and let teams measure performance objectively.', 'Support contracts and internal service catalogues define SLAs by priority and channel.'),
        C('Queue automation', 'Rules that assign, notify, escalate or update tickets based on conditions.', 'Automation prevents tickets sitting unowned and escalates approaching breaches before they happen.', 'Help desks automate assignment, reminders and escalations using workflow rules.')
      ],
      technologies: [
        C('Jira Service Management', 'Atlassian’s service desk product with request types, queues, SLAs, automation and reports.', 'Its free tier provides professional ITSM concepts you will recognise in enterprise roles.', 'IT, HR and facilities teams manage requests and incidents in Jira Service Management.'),
        C('Automation rules and SLA reports', 'Built-in workflow automation and reporting features.', 'They handle routing and escalations and provide evidence of performance against targets.', 'Service management teams rely on automated queues and SLA reports daily.'),
        C('Looker Studio or Google Sheets (optional)', 'Tools for exporting ticket data into a wider weekly management report.', 'They turn raw ticket exports into a simple one-page story for stakeholders.', 'Service owners often present weekly support metrics outside the ticketing tool.')
      ],
      frameworks: ['ITIL 4 concepts (incident, request, SLA)', 'Jira Service Management', 'Priority matrix'],
      tools: ['Jira Service Management free plan', 'Twelve synthetic tickets covering different priorities', 'Google Sheets or Looker Studio for export report', 'A fictional mini IT policy with business hours and SLA targets'],
      scope: {
        startingPoint: 'A free Atlassian site and a Jira Service Management project with one portal and agent view.',
        boundary: 'Three request types, two priority levels plus urgent, SLA targets for first response and resolution, five automation rules and twelve synthetic tickets. No real employee data, email-to-ticket channel, asset CMDB or on-call paging.',
        completion: 'A requester can submit all three request types through the portal, automation assigns queues and escalates approaching breaches, all twelve tickets show correct SLA outcomes, and the weekly report matches the exported ticket data.'
      },
      stack: {
        recommended: ['Jira Service Management free plan', 'Built-in workflow automation and SLAs', 'Google Sheets for the weekly report'],
        alternatives: ['Freshdesk free tier with SLA policies', 'Zendesk trial plus a custom spreadsheet report'],
        rationale: 'Jira Service Management includes request types, SLA clocks and automation on a free tier, so you learn transferable ITSM concepts without paid add-ons.'
      },
      prompt: {
        analogy: 'a school laptop repair desk with numbered tickets, promises for response times and a weekly chart of how well the promises were kept',
        focus: 'Make priority definitions unambiguous and test the SLA clocks with realistic timestamps. Use synthetic tickets only and avoid over-automating without an audit trail.',
        checks: ['Submit one ticket of each request type through the portal and confirm fields, queue and priority are set correctly.', 'Create or age tickets to trigger an SLA breach and confirm the automation escalates once without duplicate notifications.', 'Export all twelve tickets and compare counts and SLA outcomes with the weekly report line by line.'],
        safeguard: 'inviting real employees or connecting a real company email channel, configuring paging to real on-call phones, or using real incident data',
        firstQuestion: 'What fictional support team and three request types should the service desk handle, and what response and resolution times are realistic?',
        next: ['Add a knowledge-base article and measure ticket deflection in a small test.', 'Explore Enterprise Technology project 89 to improve error handling across automated workflows.']
      }
    },
    {
      id: 'enterprise-06',
      title: 'Master Data Cleanup & Governance Console',
      category: 'Master Data Management',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Clean a messy customer master dataset, define matching and golden-record rules and build a governance console that prevents duplicates returning.',
      outcome: 'A deduplicated customer master with a data dictionary, golden-record rules, an audit log and a tested new-record approval flow.',
      goal: 'create a trusted customer master dataset by defining ownership, matching rules and controls that keep records clean over time',
      challenge: 'choosing safe merge rules when records disagree on names, addresses and identifiers without losing legitimate customers',
      careers: ['Master data analyst', 'Data governance specialist', 'CRM data steward'],
      intro: {
        simple: 'You will take a customer list full of duplicates and conflicting details, decide the rules for a clean record and build a simple process that stops duplicates creeping back in.',
        problem: 'Different teams store the same customer under different spellings, so reporting double-counts, mail goes to the wrong address and service history fragments.',
        beneficiaries: 'Sales, finance, support teams and customers who want one accurate view of their relationship with an organisation.',
        create: 'A 50-record synthetic customer dataset, matching rules, a merged golden-record table in Airtable, an audit log, a data dictionary and a new-customer approval form.'
      },
      eli5: [
        'Imagine the class contact list has three different spellings for the same person: Maya K, Maya Khan and M. Khan, with two old phone numbers.',
        'You decide rules: same email means same person; if addresses differ, keep the newest one confirmed by a teacher.',
        'You write one clean card for Maya and keep a note of what changed and why.',
        'When someone adds a new friend, a helper checks whether they are already on the list before making a second card.'
      ],
      concepts: [
        C('Matching and survivorship rules', 'Criteria for deciding when two records refer to the same entity and which source values win in conflicts.', 'Explicit rules make merges consistent and reviewable instead of dependent on one person’s memory.', 'Master data management platforms use matching engines and survivorship rules to create golden records.'),
        C('Golden record', 'The single trusted version of an entity assembled from multiple source records.', 'Teams need one agreed customer view for reporting and service even when source systems disagree.', 'Organisations build golden customer and product records to support CRM, billing and analytics.'),
        C('Stewardship', 'Named people and workflows responsible for approving changes and resolving data issues.', 'Data quality decays without ownership; stewardship keeps rules applied after the initial cleanup.', 'Data governance programmes assign data owners and stewards for critical domains.')
      ],
      technologies: [
        C('Airtable', 'A relational table tool with views, forms, automations and interfaces.', 'It holds raw records, golden records, an issue log and an approval form in one inspectable workspace.', 'Operations and data teams use Airtable for master-data cleanup and stewardship workflows.'),
        C('Make', 'An automation tool for duplicate checks and approval notifications.', 'It can check new submissions against existing records and route possible matches to a steward.', 'Governance workflows often automate duplicate alerts and approval routing.'),
        C('OpenRefine (optional)', 'A tool for clustering similar names and values during initial cleanup.', 'It helps find near-duplicates at scale before applying manual merge decisions.', 'Data stewards use OpenRefine to profile and cluster messy datasets.')
      ],
      frameworks: ['Airtable', 'Make', 'Data quality dimensions', 'Matching and survivorship rules'],
      tools: ['Airtable free account', 'A synthetic customer dataset with 50 records and deliberate duplicates', 'Make free tier', 'Google Docs for the data dictionary and governance policy'],
      scope: {
        startingPoint: 'A synthetic 50-record customer dataset with known duplicate clusters, inconsistent phone formats and missing fields.',
        boundary: 'One customer master domain, matching rules for email and name plus phone, survivorship rules, a review process and 50 records. No real customer data, machine-learning entity resolution or ERP integration.',
        completion: 'Every duplicate cluster is resolved or documented as uncertain, the golden table contains exactly the expected unique customers, changed fields are recorded in an audit log, the new-record form flags three planted duplicates, and the data dictionary defines ownership and allowed values for every field.'
      },
      stack: {
        recommended: ['Airtable for raw and golden tables', 'Make for duplicate checks and notifications', 'Google Docs for policy and dictionary'],
        alternatives: ['Excel + Power Query for matching, plus a form for intake', 'OpenRefine + Google Sheets + AppSheet'],
        rationale: 'Keeping raw, merged and audit tables side by side makes every cleanup decision visible, while Make turns stewardship from a document into a working control.'
      },
      prompt: {
        analogy: 'merging several messy contact cards for the same classmate into one clean card, with a note of what changed and a check before new cards are added',
        focus: 'Never merge on a single weak signal. Document uncertainty, preserve an audit trail of merged source records, and design controls that stop duplicates returning.',
        checks: ['Recompute unique customers after merging and confirm the count matches the expected clusters, with uncertain cases listed.', 'Pick five merged records and verify each surviving field follows the written survivorship rules.', 'Submit three planted duplicates and one valid new customer through the intake form; confirm all three duplicates are flagged before reaching the golden table.'],
        safeguard: 'uploading real customer lists, irreversibly deleting source records, or merging records without a reversible audit trail',
        firstQuestion: 'What fictional company and customer types are in the 50-record dataset, and which fields are most important to get right?',
        next: ['Add a monthly data-quality scorecard tracking duplicates and missing fields.', 'Explore Data Science project 10 to apply a broader data quality audit framework.']
      }
    },
    {
      id: 'enterprise-07',
      title: 'Procure-to-Pay Approval Workflow',
      category: 'Finance Process Automation',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Automate a purchase request and approval process with spending thresholds, approver routing, goods-received confirmation and a full audit trail.',
      outcome: 'A tested procure-to-pay workflow covering twelve scenarios, with an approval matrix, audit log and cycle-time dashboard.',
      goal: 'automate purchasing approvals so the right people sign off at the right amount and every decision can be audited',
      challenge: 'encoding approval thresholds and exception paths so the process is stricter than email but still fast for small purchases',
      careers: ['Finance systems analyst', 'Procurement operations specialist', 'Business process consultant'],
      intro: {
        simple: 'You will build a flow where someone requests a purchase, the system routes approval based on cost and category, and finance sees an auditable record once goods arrive.',
        problem: 'Approvals happen in chat and email, limits are ignored and finance discovers purchases only when invoices arrive.',
        beneficiaries: 'Finance teams, budget holders, schools and small businesses that need spending control without slowing every small purchase.',
        create: 'A Tally request form, Airtable purchase register, Make approval routing with email or Slack approve/reject links, and a dashboard on cycle time and exceptions.'
      },
      eli5: [
        'Imagine your class wants to buy art supplies. Your teacher says small buys can be approved by the class captain, but anything expensive needs the head teacher.',
        'You fill in a request form with what you want and how much it costs. The helper sends it to the right approver automatically.',
        'Once approved, the helper writes the order in a register. When the supplies arrive, someone ticks received and finance can pay.',
        'If the price is missing or the approver says no, the request waits or stops and everyone can see why.'
      ],
      concepts: [
        C('Approval matrix', 'A table that defines who must approve based on amount, category, department or risk.', 'It turns spending policy into deterministic routing that does not depend on who knows whom.', 'Companies define delegation of authority matrices for purchasing and expenses.'),
        C('Segregation of duties', 'Ensuring the person who requests, approves and confirms receipt of goods is not all the same person.', 'It reduces error and fraud risk and is a core internal control principle.', 'Finance policies separate requisition, approval, receiving and payment duties.'),
        C('Three-way matching concept', 'Comparing purchase order, goods receipt and invoice before payment.', 'It catches overbilling, missing deliveries and unauthorised purchases.', 'ERP systems automate three-way matching in accounts payable.')
      ],
      technologies: [
        C('Tally', 'A form builder with conditional fields and clean mobile input.', 'It gives requesters an easy way to submit complete purchase requests with attachments.', 'Internal request forms are commonly built with tools like Tally, Jotform or Microsoft Forms.'),
        C('Airtable', 'A relational data store with views, interfaces and audit fields.', 'It holds the purchase register, approval state and evidence links for audit.', 'Procurement and finance teams use Airtable for lightweight purchase trackers.'),
        C('Make and Slack or Gmail', 'Automation and notification tools for routing approvals and reminders.', 'They deliver approval requests, capture the decision and chase stalled items.', 'Approval workflows in businesses use chat or email actions with logged outcomes.')
      ],
      frameworks: ['Tally', 'Airtable', 'Make', 'Slack or Gmail approval links', 'Three-way matching concept'],
      tools: ['Tally', 'Airtable', 'Make', 'Dedicated Gmail or Slack workspace', 'Twelve synthetic purchase scenarios'],
      scope: {
        startingPoint: 'A fictional organisation with a spending policy: under 100 approved by manager, 100–1,000 by department head, above 1,000 by finance director; one category needing extra IT review.',
        boundary: 'Purchase requests up to a fictional 5,000, three approval tiers, goods-received confirmation and dashboard. No real money, supplier payments, invoice OCR, ERP integration or real staff data.',
        completion: 'All twelve synthetic scenarios route to the correct approvers, self-approval is blocked, rejections end the flow with a logged reason, goods receipt is recorded before status becomes ready to pay, and the audit log shows requester, approver, timestamps and decision for every case.'
      },
      stack: {
        recommended: ['Tally for requests', 'Airtable for register and audit log', 'Make for routing and reminders', 'Gmail or Slack approval actions'],
        alternatives: ['Microsoft Forms + Power Automate + SharePoint list', 'Google Forms + Apps Script + Sheets for a lighter version'],
        rationale: 'The flow is simple enough to build in days but covers the real control concepts, and every decision stays visible in Airtable for testing and audit.'
      },
      prompt: {
        analogy: 'a class purchase form that automatically asks the right grown-up for permission based on how much it costs, then records when the box arrives',
        focus: 'Controls first: prevent self-approval, enforce thresholds in code rather than trusting the form, and keep an append-only audit trail. Use fictional money and people only.',
        checks: ['Run all twelve scenarios and compare the actual approver and final state with the expected approval matrix.', 'Log in as the requester and attempt to approve your own request; confirm the workflow blocks it and logs the attempt.', 'Confirm goods receipt for one approved request and verify the record cannot move to ready-to-pay before receipt is recorded.'],
        safeguard: 'connecting real payment systems, using real staff names or bank details, or sending approval requests to real managers',
        firstQuestion: 'What fictional organisation and spending policy should govern the approval matrix, and which categories need special review?',
        next: ['Add supplier quotes and compare two quotes above a threshold.', 'Explore Agentic AI project 05 to extract invoice data for the matching stage.']
      }
    },
    {
      id: 'enterprise-08',
      title: 'Customer 360 Integration Dashboard',
      category: 'Customer Data Platforms',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Combine customer data from sales, support and feedback sources into one deduplicated view and build a dashboard that tells a coherent customer story.',
      outcome: 'A unified customer dataset built from three synthetic sources, a documented matching rule, and a four-view dashboard with data quality notes.',
      goal: 'stitch fragmented customer records into a trustworthy 360-degree view and help teams act on the complete relationship rather than isolated tickets',
      challenge: 'resolving identities across systems that use different IDs, spellings and missing fields without merging the wrong people',
      careers: ['Customer data analyst', 'CDP specialist', 'Business intelligence developer'],
      intro: {
        simple: 'You will merge synthetic CRM, support and survey data into one customer view, resolve duplicate identities and build a dashboard showing sales, support and satisfaction together.',
        problem: 'Sales sees a deal, support sees tickets and surveys see feedback, but nobody can see that a frustrated support customer is about to renew or churn.',
        beneficiaries: 'Account managers, support leads, customer success teams and executives who need a complete customer picture.',
        create: 'Three synthetic source tables, a cleaned identity-resolved master table, a Looker Studio dashboard and a data quality and matching report.'
      },
      eli5: [
        'Imagine three teachers each keep notes about you: one about your tests, one about your homework and one about how you feel in class.',
        'Each teacher uses a different nickname for you, and one spells your name wrong.',
        'You carefully match the notes to the right student and make one folder for each person, bringing all three pages together.',
        'Now a teacher can open your folder and see the whole story, not just one page.'
      ],
      concepts: [
        C('Identity resolution', 'Matching records that refer to the same customer using deterministic keys and fuzzy attributes.', 'Without careful matching, dashboards double-count customers or attach one person’s support issues to another.', 'CDPs and marketing platforms resolve identities across devices, CRM and support systems.'),
        C('Entity joins', 'Combining tables at the right granularity, such as customer, subscription and ticket, without duplicating measures.', 'Joining a customer to many tickets and many survey responses in one flat table inflates revenue unless aggregated correctly.', 'Analytics engineers model facts and dimensions to avoid fan-out errors in joins.'),
        C('Data lineage and quality notes', 'Documenting where each field came from, how it was transformed and known gaps.', 'Stakeholders need to know why a customer shows no support history or a conflicting satisfaction score.', 'Data catalogues and dashboards include lineage and caveats so metrics are used responsibly.')
      ],
      technologies: [
        C('Google Sheets or Power Query', 'Tools for cleaning, matching and joining synthetic source tables.', 'They keep identity rules and join logic visible and easy to audit in a learning project.', 'Analysts frequently prepare customer extracts in spreadsheets or Power Query before loading a BI tool.'),
        C('Looker Studio', 'A dashboarding tool for blended data and interactive reports.', 'It presents the unified customer view with filters and customer-level drill-down.', 'Customer success and marketing teams use Looker Studio for 360-degree reporting.'),
        C('Airtable or synthetic CSV exports', 'Safe source data representing CRM, support and survey systems.', 'They simulate three real source systems without using personal data.', 'Integration projects often start by extracting CSV files from each SaaS system.')
      ],
      frameworks: ['Looker Studio', 'Identity resolution rules', 'Star schema concepts', 'Data quality dimensions'],
      tools: ['Three synthetic CSV tables (CRM, support, survey)', 'Google Sheets or Power Query', 'Looker Studio', 'Google Docs for the matching and quality notes'],
      scope: {
        startingPoint: 'Synthetic export files with 40 customers, 60 support tickets and 35 survey responses, deliberately containing consistent IDs, spelling variants and a few missing values.',
        boundary: 'Up to three sources, deterministic matching on customer ID plus a documented secondary rule, four dashboard views and 40 customers. No real customer data, probabilistic ML matching, live CDP or activation campaigns.',
        completion: 'The unified table has one row per resolved customer, totals for revenue, tickets and survey scores reconcile with source tables, three deliberately tricky identity cases are explained, and every dashboard chart has a matching definition and quality caveat where needed.'
      },
      stack: {
        recommended: ['Synthetic CSV exports', 'Google Sheets clean and identity layer', 'Looker Studio dashboard'],
        alternatives: ['Power Query + Power BI Desktop', 'Python + pandas for preparation with Looker Studio for reporting'],
        rationale: 'Separating raw tables, identity-resolved master and aggregated views mirrors professional customer data work, and Looker Studio makes the result interactive without code.'
      },
      prompt: {
        analogy: 'merging three teachers’ notes about the same student, written with different nicknames, into one folder that tells the whole story',
        focus: 'Beware fan-out when joining one-to-many tables. Resolve identity before aggregating, test tricky cases, and document every matching rule and quality gap.',
        checks: ['Reconcile total revenue, ticket count and survey responses in the unified dataset with the three raw sources.', 'Pick three deliberately tricky customers (name spelling variant, missing CRM ID, shared household email) and explain the match decision.', 'Drill into one customer in the dashboard and manually verify their revenue, ticket count and latest survey score from the raw files.'],
        safeguard: 'combining real customer, support or survey data, sending data to marketing or activation tools, or making automated decisions about individuals',
        firstQuestion: 'What fictional business do the three source tables describe, and which fields are allowed to be used for matching customers?',
        next: ['Add a churn-risk indicator and test whether it matches known outcomes in your synthetic data.', 'Explore Enterprise Technology project 84 to explore identity management for customer-facing portals.']
      }
    },
    {
      id: 'enterprise-09',
      title: 'iPaaS Error-Handling & Observability Playbook',
      category: 'Integration Operations',
      difficulty: 'Advanced',
      duration: '6–8 hrs',
      statement: 'Harden three deliberately fragile automations with retries, dead-letter logging, alerting and runbooks so failures are detected and recoverable.',
      outcome: 'A reusable error-handling pattern in n8n or Make, a dead-letter table, three failure drill reports and an operations runbook.',
      goal: 'make business-critical integrations observable and recoverable instead of silent and fragile',
      challenge: 'designing retries that do not duplicate side effects while still recovering from transient rate limits and network failures',
      careers: ['Integration reliability engineer', 'Platform operations specialist', 'Automation consultant'],
      intro: {
        simple: 'You will build three small automations, break them on purpose and add monitoring, retry logic and clear runbooks so failures are noticed fast and fixed safely.',
        problem: 'Automations fail silently when an API changes or rate limits hit, and nobody notices until customers or finance do.',
        beneficiaries: 'Operations teams relying on automations, IT support and anyone responsible for integrations running unattended.',
        create: 'An error-handling subflow with retry and backoff, a dead-letter table, Slack or email alerts, three failure tests and a runbook explaining detection, triage and replay.'
      },
      eli5: [
        'Imagine a robot that delivers notes between classrooms. Sometimes a door is locked or a classroom is empty.',
        'If the robot just stops quietly, nobody knows the note was never delivered.',
        'So the robot tries again a little later. If it still cannot deliver, it puts the note in a special lost-and-found box, rings the caretaker’s bell and writes down why.',
        'The caretaker can read the note, fix the problem and send it again without making a duplicate note.'
      ],
      concepts: [
        C('Retries with exponential backoff', 'Retrying failed operations after increasing delays, often with jitter, to recover from transient errors.', 'It handles temporary rate limits and network blips without hammering the downstream service.', 'API clients and queues across the software industry retry transient failures with backoff.'),
        C('Dead-letter queue', 'A holding area for messages that repeatedly fail, so they are preserved for inspection and replay.', 'It prevents data loss and stops a poison message blocking everything behind it.', 'Message brokers and integration platforms route exhausted retries to dead-letter queues.'),
        C('Observability and runbooks', 'Logs, metrics, alerts and written procedures that let an operator understand and resolve a failure.', 'Automation is only reliable when someone can tell it broke and knows exactly what to do next.', 'Site reliability teams pair monitoring dashboards with incident runbooks for every critical service.')
      ],
      technologies: [
        C('n8n or Make', 'Workflow platforms with error workflows, retries, routers and logging modules.', 'They let you build the failure handling pattern once and attach it to every scenario.', 'Integration teams centralise error workflows and alerting in their automation platforms.'),
        C('Airtable dead-letter table', 'A structured store for failed execution details, payload summary, error type and resolution status.', 'It makes failures visible, searchable and replayable with an audit trail.', 'Operations teams use error tables and queues to manage failed jobs at small scale.'),
        C('Slack or email alerting', 'Channels where failures and unresolved counts are reported to operators.', 'Alerts create awareness, while summaries prevent alert fatigue.', 'On-call and support teams receive automated failure notifications in chat or email.')
      ],
      frameworks: ['n8n or Make', 'Error workflow pattern', 'Airtable dead-letter queue', 'Retry with backoff', 'Runbook template'],
      tools: ['n8n or Make', 'Airtable', 'Dedicated Slack or email alert channel', 'A mock API (for example a webhook that returns 429, 500 or times out) for failure drills', 'Three synthetic automations'],
      scope: {
        startingPoint: 'Three small automations that write to a table or send a test notification, plus a controllable mock webhook or test endpoint.',
        boundary: 'One reusable error-handling pattern applied to three workflows, three failure drills, a dead-letter table and a runbook. No production systems, real customer notifications, PagerDuty on-call or multi-region infrastructure.',
        completion: 'Transient failures succeed after retry with no duplicate side effects, persistent failures land once in the dead-letter table and trigger one alert, a replay from dead-letter succeeds after the cause is fixed, and the runbook lets a teammate triage a seeded failure without asking you.'
      },
      stack: {
        recommended: ['n8n error workflow + retries', 'Airtable dead-letter table', 'Slack or email alerts', 'A mock webhook service for failure injection'],
        alternatives: ['Make with error handlers and a Data Store', 'Azure Logic Apps or Zapier with error paths for comparison'],
        rationale: 'n8n’s dedicated error workflow and execution history make failures easy to inspect, and a mock endpoint lets you create reliable failure drills without touching real systems.'
      },
      prompt: {
        analogy: 'a note-delivering robot that retries locked doors, puts undeliverable notes in lost-and-found, rings the caretaker’s bell and records exactly what happened',
        focus: 'Design for safe failure: no silent errors, no duplicate side effects on retry, and every alert must have a matching runbook step. Use only test payloads and channels.',
        checks: ['Force a 500 error, a 429 rate limit and a timeout; confirm retry behaviour, alert counts and dead-letter entries match expectations.', 'Replay one dead-letter record after fixing the cause and verify the target contains exactly one result.', 'Ask a teammate to follow only the runbook on a fresh seeded failure and record every gap they encounter.'],
        safeguard: 'attaching error alerts to a shared company channel, replaying into real systems, or retrying non-idempotent payment or email actions without deduplication',
        firstQuestion: 'Which three automations should we harden, and what does an operator need to know within five minutes of a failure?',
        next: ['Add a weekly failure summary with counts by error type and automation.', 'Explore Cloud Computing project 45 to combine workflow alerts with uptime monitoring.']
      }
    },
    {
      id: 'enterprise-10',
      title: 'SSO-Protected Partner Portal',
      category: 'B2B Portals',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a partner portal where external organisations sign in with Google, see only their own records and access gated resources based on partner tier.',
      outcome: 'A working Softr portal with three synthetic partner organisations, verified record isolation, tier-based resources and an admin onboarding guide.',
      goal: 'build a secure, easy-to-use B2B portal that gives each partner organisation the right access without exposing another partner’s data',
      challenge: 'enforcing tenant-level data isolation and resource gating using no-code tools that are easy to misconfigure',
      careers: ['Partner operations manager', 'B2B product builder', 'Solutions architect'],
      intro: {
        simple: 'You will create a portal where partner organisations log in with their work Google account, see their own project updates and download resources meant for their partnership tier.',
        problem: 'Sharing updates and files by email creates version chaos, and a simple member portal can accidentally show one partner another partner’s information.',
        beneficiaries: 'Channel partners, resellers, agencies, suppliers and the internal teams that manage them.',
        create: 'A Softr portal on Airtable with partner organisations, contacts, projects and resources, Google SSO, tier-based visibility and an isolation test matrix.'
      },
      eli5: [
        'Imagine different football teams each have a locker room. They all enter through the same school gate using their own ID card.',
        'The gate knows which team you belong to, so your card only opens your team’s locker room.',
        'Gold team members also have a pass to the special tactics room. Silver team members do not.',
        'You test every team’s card on every door to make sure nobody can open a room that is not theirs.'
      ],
      concepts: [
        C('Multi-tenant access control', 'Separating data and permissions for multiple customer or partner organisations within one application.', 'One misconfigured visibility rule can expose confidential partner data, so isolation must be designed and tested explicitly.', 'B2B SaaS portals and partner platforms enforce tenant isolation at the data and interface layers.'),
        C('Single sign-on for partners', 'Letting external users authenticate through their own identity provider or Google account.', 'SSO reduces password sharing and lets organisations revoke access when an employee leaves.', 'Partner and customer portals commonly support Google SSO or SAML federation.'),
        C('Tier-based gating', 'Showing resources or features only to organisations on a particular partnership or subscription tier.', 'It packages value clearly and prevents lower-tier partners accessing premium materials.', 'Channel programmes and SaaS products gate content, support and features by plan.')
      ],
      technologies: [
        C('Softr', 'A no-code portal builder with user accounts, Google SSO, lists, gated pages and visibility conditions.', 'It supports organisation-linked users and conditional content without custom authentication code.', 'Agencies and B2B startups build client and partner portals quickly with Softr.'),
        C('Airtable', 'The relational data layer for partner organisations, users, projects and resources.', 'Linking each user to an organisation and each record to an organisation enables filtering by partner.', 'Partner trackers and resource libraries are often managed in Airtable.'),
        C('Google SSO via Softr', 'Social login that authenticates partner contacts with their Google accounts.', 'It removes separate passwords and works well for partners who already use Google Workspace.', 'Many B2B portals offer Google SSO as a first authentication option.')
      ],
      frameworks: ['Softr', 'Airtable', 'Google SSO', 'Role- and tenant-based visibility rules'],
      tools: ['Softr free or trial plan supporting Google SSO', 'Airtable', 'Three synthetic partner organisations with test Google accounts', 'Resources hosted on Google Drive or Softr', 'Google Sheets for the isolation test matrix'],
      scope: {
        startingPoint: 'A synthetic partner programme with three organisations, two tiers, eight records and six resources, plus test Google accounts you control.',
        boundary: 'One portal, three partner organisations, two tiers, Google SSO via Softr and four main pages. No real partner data, SAML, custom-coded back end, payments or public sign-up.',
        completion: 'Each test user signs in with Google and sees only their organisation’s projects, a cross-tenant visibility test matrix passes for every user and page, gold resources are hidden from silver users, a removed user loses access, and the onboarding guide lets an admin add a partner without opening the raw data model.'
      },
      stack: {
        recommended: ['Softr for the portal and Google SSO', 'Airtable for partner data', 'Google Drive for gated files', 'Test Google accounts for each partner'],
        alternatives: ['Glide with Google sign-in and row owners', 'Retool or Appsmith with Auth0 for a more technical build'],
        rationale: 'Softr natively connects Google SSO, Airtable-linked users and visibility conditions, so you can focus on tenant isolation and partner experience rather than front-end code.'
      },
      prompt: {
        analogy: 'one school gate with team ID cards where each card opens only its own locker room, plus a special room only for gold-team members',
        focus: 'Assume every visibility rule will be tested from the outside. Deny by default, verify with separate accounts, and never rely on hiding navigation links as your only control.',
        checks: ['Sign in as each of the three partner users and record exactly which rows and pages appear in the isolation test matrix.', 'Log in as a silver-tier user and try to open the gold resource directly by its page URL; confirm access is denied.', 'Remove one test user from the organisation, sign in again and confirm no partner data is visible.'],
        safeguard: 'inviting real partner organisations, connecting a real company Google Workspace, using real contracts or pricing files, or making the portal publicly discoverable before testing',
        firstQuestion: 'What fictional partner programme and two tiers should the portal represent, and which records must each partner see only their own copy of?',
        next: ['Add a partner activity log and a monthly admin digest.', 'Explore Enterprise Technology project 84 to learn the underlying OIDC flow behind single sign-on.']
      }
    }
  ]);
})();
