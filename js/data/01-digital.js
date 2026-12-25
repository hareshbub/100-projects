/* Department 01 — Digital Technologies */
(function () {
  'use strict';
  window.HundredProjects.addProjects('digital', [
    {
      id: 'digital-01',
      title: 'Personal Portfolio Command Centre',
      category: 'Web & Interface',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Design and publish a fast personal portfolio that presents three pieces of work and makes your skills easy to understand.',
      outcome: 'A live, responsive portfolio website with three case studies, an About section and a working contact route.',
      goal: 'publish a clear personal portfolio that turns three pieces of work into an honest, memorable first impression',
      challenge: 'the trade-off between visual ambition and fast, accessible loading on every screen size',
      careers: ['Front-end developer', 'UX designer', 'Freelance digital creator'],
      intro: {
        simple: 'You will plan, design and publish your own portfolio website. It introduces you, explains three things you have made, and gives visitors an easy way to contact you.',
        problem: 'Talented students often have no single place to show what they can do, so their work gets lost across chats, folders and social posts.',
        beneficiaries: 'Students applying for internships, clubs looking for collaborators, and anyone who needs to judge your skills quickly and fairly.',
        create: 'A responsive multi-section website built with semantic HTML and modern CSS, published on a free host with a custom contact route.'
      },
      eli5: [
        'Think of a portfolio as a shop window for your skills. People walk past, look inside and decide whether to come in.',
        'You choose three of your best things to put in the window. You write a small sign for each one so visitors understand why it matters.',
        'Then you put a letterbox on the door so people can send you a message. That is a contact form or email link.',
        'Finally, you open the shop on the internet so anyone can visit, on a phone or a laptop.'
      ],
      concepts: [
        C('Semantic HTML', 'Using meaningful tags such as header, nav, article and footer to describe content.', 'Search engines and assistive technology understand the page far better when structure is meaningful.', 'News sites, government services and online stores all rely on accessible page structure.'),
        C('Responsive layout', 'Design techniques that let one page rearrange itself for phones, tablets and desktops.', 'Most visitors will arrive on a phone, so the portfolio must feel deliberate on every screen.', 'Email, streaming and banking interfaces all adapt to the device you are using.'),
        C('Visual hierarchy', 'Arranging size, spacing, contrast and order so the eye knows what to read first.', 'Recruiters scan quickly; hierarchy makes your strongest work obvious in seconds.', 'Used in dashboards, ticketing apps, editorial websites and product landing pages.')
      ],
      technologies: [
        C('HTML5 and CSS3', 'The standard languages for page structure and visual styling.', 'They give you precise control over content, layout and accessibility without heavy dependencies.', 'Every website you visit is delivered as HTML and styled with CSS.'),
        C('GitHub Pages or Netlify', 'Free static hosting services that publish a site from a repository or folder.', 'They put your portfolio online with HTTPS and a reliable web address at no cost.', 'Startups, open-source projects and documentation sites commonly use static hosting.')
      ],
      frameworks: ['HTML5 & CSS3', 'GitHub Pages', 'Netlify'],
      tools: ['VS Code', 'Figma', 'Lighthouse'],
      scope: {
        startingPoint: 'A short list of three projects, a two-paragraph bio and one or two screenshots or live links.',
        boundary: 'Three case studies, an About section and one contact route. No blog, CMS, analytics dashboard or custom back end.',
        completion: 'The site is publicly reachable over HTTPS, works from 360 px to 1440 px, scores at least 90 for accessibility in Lighthouse, and the contact route delivers a test message successfully.'
      },
      stack: {
        recommended: ['HTML5 + CSS3', 'GitHub Pages', 'Formspree for the contact form'],
        alternatives: ['Carrd for a faster no-code launch', 'Framer for richer motion design'],
        rationale: 'Plain HTML and CSS teach the foundations every other web tool builds on, while GitHub Pages and Formspree add free, dependable hosting and form delivery without a back end.'
      },
      prompt: {
        analogy: 'a shop window for your skills, with three objects on display and a letterbox on the door',
        focus: 'Keep every step anchored to a truthful, accessible portfolio for a student, not a flashy agency showcase.',
        checks: ['Open the site at 360 px, 768 px and 1440 px and confirm no horizontal scrolling.', 'Run Lighthouse and reach at least 90 on Accessibility and Best Practices.', 'Send a real test message through the contact route and confirm it arrives.'],
        safeguard: 'buying a domain, publishing your home address or phone number, or connecting a paid form service',
        firstQuestion: 'Which three pieces of work, roles or experiences should a visitor remember after ten seconds on your site?',
        next: ['Explore CSS layout systems such as Grid and Flexbox in more depth.', 'Move into Software & Product Engineering to turn your portfolio into a product case study.']
      }
    },
    {
      id: 'digital-02',
      title: 'Digital Accessibility Audit',
      category: 'Digital Inclusion',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Audit a real web page for accessibility barriers, fix the most important ones and publish a before-and-after report.',
      outcome: 'An accessible rebuilt page plus a prioritised audit report showing evidence, fixes and remaining risks.',
      goal: 'audit and repair a web page so that people using keyboards, screen readers or low vision can complete its main task',
      challenge: 'separating genuine accessibility barriers from cosmetic warnings and fixing the highest-impact issues first',
      careers: ['Accessibility tester', 'Front-end developer', 'UX researcher'],
      intro: {
        simple: 'You will inspect a web page the way a person with a disability might use it. Then you will fix the barriers you find and document what changed.',
        problem: 'Many websites block people who cannot use a mouse, cannot see low-contrast text or rely on a screen reader to understand a page.',
        beneficiaries: 'People with visual, motor, hearing or cognitive disabilities, plus organisations that risk excluding customers and breaking accessibility commitments.',
        create: 'A repaired version of a chosen page and a concise audit report with screenshots, issue severity, pass/fail retests and practical recommendations.'
      },
      eli5: [
        'Imagine a shop where the door is too narrow for a wheelchair. The shop is not broken, but some people cannot get in.',
        'Websites can have narrow doors too. A button that only works with a mouse is hard for someone who uses a keyboard.',
        'You walk around a webpage like a building inspector. You test the doors, signs and lights, and you write down what blocks people.',
        'Then you widen the doors and check again. Your report shows the shop owner what you fixed and what still needs work.'
      ],
      concepts: [
        C('WCAG principles', 'The POUR guidelines: content must be Perceivable, Operable, Understandable and Robust.', 'They give you a shared, testable standard instead of relying on personal opinion about what seems accessible.', 'Governments, banks and universities use WCAG to judge whether digital services are inclusive.'),
        C('Keyboard navigation', 'Using Tab, Shift+Tab, Enter, Space and Escape to operate every control without a mouse.', 'Many people navigate by keyboard, including screen-reader users and people with motor impairments.', 'Form-heavy tools, video players and public-service portals must support full keyboard operation.'),
        C('Colour contrast', 'The measurable difference in luminance between text and its background.', 'Low contrast makes text unreadable for people with low vision or colour-vision differences, especially in sunlight.', 'Design systems and brand guidelines set minimum contrast ratios for text and interface components.')
      ],
      technologies: [
        C('axe DevTools', 'A browser extension that automatically detects common accessibility rule violations.', 'It gives you a fast first pass with clear explanations and element locations.', 'Quality teams run axe checks inside development pipelines for large web applications.'),
        C('WAVE', 'A visual evaluation tool that overlays icons on a page to show errors, contrast issues and structure.', 'The visual overlay helps you connect abstract rules to what a real user experiences on the page.', 'Accessibility consultants use it for audits and training sessions.'),
        C('Lighthouse', 'An automated auditing tool built into Chrome DevTools for performance, accessibility and best practices.', 'It provides repeatable scores and specific remediation advice you can retest after fixes.', 'Developers run Lighthouse before releases to catch regressions in speed and accessibility.')
      ],
      frameworks: ['WCAG 2.2', 'WAI-ARIA Authoring Practices', 'HTML5'],
      tools: ['axe DevTools', 'WAVE', 'Lighthouse', 'NVDA or VoiceOver screen reader'],
      scope: {
        startingPoint: 'One chosen public web page or a supplied training page that has several real accessibility problems.',
        boundary: 'One primary task on one page, manual keyboard and screen-reader checks, automated scans, and fixes for at least five distinct issues. No full-site certification.',
        completion: 'The main task is completed using keyboard only and with a screen reader, automated scans show zero critical violations, and every issue in the report has a retest result or a clearly stated remaining risk.'
      },
      stack: {
        recommended: ['axe DevTools', 'WAVE', 'Lighthouse', 'NVDA or VoiceOver'],
        alternatives: ['Pa11y for command-line scanning', 'W3C HTML Validator for markup checks'],
        rationale: 'Automated tools catch roughly a third of issues quickly; pairing them with manual keyboard and screen-reader checks covers the problems only a human can judge.'
      },
      prompt: {
        analogy: 'a building inspector widening narrow doors so everybody can enter the same shop',
        focus: 'Keep every recommendation tied to a specific user task, a WCAG success criterion and evidence from an actual check.',
        checks: ['Complete the page’s main task using only the keyboard, with a visible focus indicator at every step.', 'Run axe DevTools and Lighthouse before and after fixes and save both results.', 'Test with a screen reader and confirm headings, form labels and error messages are announced sensibly.'],
        safeguard: 'scanning a website you do not own or have permission to test, or publicly naming an organisation’s failures without approval',
        firstQuestion: 'Which single web page and main user task should we audit, and do you have permission to test it?',
        next: ['Learn how ARIA roles and properties work without overusing them.', 'Explore Cybersecurity & Digital Trust to pair inclusion with safe defaults.']
      }
    },
    {
      id: 'digital-03',
      title: 'Interactive Event Landing Page',
      category: 'No-Code Web',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Launch a responsive landing page for a real or imagined community event with registration, confirmation and attendee data capture.',
      outcome: 'A published event page, a tested registration form and a simple attendee list with automatic confirmation emails.',
      goal: 'launch a focused event landing page that turns interest into confirmed registrations without writing a back end',
      challenge: 'writing persuasive, scannable copy while keeping the registration path short and trustworthy',
      careers: ['Digital marketer', 'No-code builder', 'Community manager'],
      intro: {
        simple: 'You will create a single web page that explains an event, collects sign-ups and automatically confirms each registration.',
        problem: 'Event organisers lose sign-ups when details are scattered across posters and chat messages, and manual guest lists quickly become unreliable.',
        beneficiaries: 'Student societies, workshop hosts, local businesses and attendees who want clear information and immediate confirmation.',
        create: 'A responsive one-page event site built in a visual web builder, connected to a form and a lightweight database with an automated confirmation email.'
      },
      eli5: [
        'Think of a poster for a party, but the poster is on the internet and has a sign-up sheet attached.',
        'People read when it is, where it is and why it is fun. Then they type their name and email.',
        'The sign-up sheet writes their name down automatically and sends them a little note saying they are on the list.',
        'You can open the sheet later and see exactly who is coming.'
      ],
      concepts: [
        C('Landing page structure', 'A focused page with one goal: hero message, proof, details, call to action and a short FAQ.', 'A single clear path reduces distraction and helps visitors decide quickly whether to register.', 'SaaS trials, course launches and conference promotions all use landing pages.'),
        C('Form UX', 'Design choices such as field order, labels, helper text, validation and confirmation states.', 'Every unnecessary field or confusing error costs registrations and creates bad attendee data.', 'Checkout flows, appointment bookings and onboarding screens live or die by form usability.'),
        C('Conversion tracking', 'Defining a measurable action, such as a submitted registration, and observing where people drop off.', 'It turns “the page looks nice” into evidence about which section or field needs improvement.', 'Marketing teams watch funnel conversion rates across ads, emails and product sign-up flows.')
      ],
      technologies: [
        C('Framer or Carrd', 'Visual website builders for designing and publishing responsive landing pages.', 'They let you produce a polished, fast page without hand-coding layout and hosting.', 'Founders and marketers use them for product launches, portfolios and campaign pages.'),
        C('Tally', 'A form builder with flexible blocks, conditional logic and clean embedded forms.', 'It captures registrations with a professional form that can be embedded directly in the page.', 'Research teams, event organisers and HR departments use online forms daily.'),
        C('Make', 'A visual automation platform that connects apps with triggers and actions.', 'It moves each new registration into a database and triggers the confirmation email automatically.', 'Operations teams use Make to connect CRMs, spreadsheets, email and messaging tools.')
      ],
      frameworks: ['Carrd or Framer', 'Tally', 'Airtable', 'Make'],
      tools: ['Tally', 'Airtable', 'Make', 'Canva'],
      scope: {
        startingPoint: 'An event concept, date, audience, three key benefits and a realistic venue or online location.',
        boundary: 'One event and one landing page with one registration form, one confirmation email and one attendee table. No ticketing, payments or multi-session agenda.',
        completion: 'A test registration submitted on a phone appears in the attendee table, triggers a confirmation email, and the live page has no broken links or truncated text at 360 px and 1440 px.'
      },
      stack: {
        recommended: ['Carrd for the page', 'Tally for the form', 'Make + Gmail for confirmation', 'Airtable for attendees'],
        alternatives: ['Framer for richer animation', 'Google Forms + Sheets for a simpler free setup'],
        rationale: 'Each tool has a generous free tier, clear documentation and a single responsibility, so the workflow is easy to debug and explain.'
      },
      prompt: {
        analogy: 'an internet poster with a sign-up sheet that writes names down and sends a friendly receipt',
        focus: 'Keep the page centred on one event and one registration action, with every claim accurate and every form field justified.',
        checks: ['Submit a test registration from a phone and confirm the attendee row appears exactly once.', 'Check the confirmation email arrives and contains the date, time, venue and a clear next step.', 'Test an invalid email address and confirm the form error is understandable and accessible.'],
        safeguard: 'publishing a real venue, charging money, sending email to real attendees, or connecting live payment tools',
        firstQuestion: 'What event are we promoting, who is it for, and what is the one action a visitor should take?',
        next: ['Add UTM parameters and compare two headline versions.', 'Explore Agentic AI to add an assistant that answers attendee questions.']
      }
    },
    {
      id: 'digital-04',
      title: 'Personal Knowledge Base',
      category: 'Digital Productivity',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Build a trusted personal knowledge system that captures notes, connects ideas and helps you retrieve what you need for projects.',
      outcome: 'A working Notion workspace with an inbox, a linked notes database, project pages, templates and a documented weekly review routine.',
      goal: 'build a personal knowledge system that captures ideas reliably and turns them into useful project material',
      challenge: 'designing a system simple enough to maintain every day while still being powerful enough to retrieve knowledge later',
      careers: ['Product manager', 'Researcher', 'Operations analyst'],
      intro: {
        simple: 'You will set up a personal library for your notes and ideas. It has a quick inbox, organised topic pages and project hubs so you can find things when you need them.',
        problem: 'Notes get scattered across bookmarks, messages, documents and memory, so valuable ideas are rarely found when a project needs them.',
        beneficiaries: 'Students, writers, researchers and anyone juggling multiple projects who wants less time searching and more time thinking.',
        create: 'A Notion workspace with an Inbox database, a Topics database, linked project pages, reusable templates and a one-page guide to your weekly review.'
      },
      eli5: [
        'Imagine your school bag with everything thrown in. It is hard to find your favourite pencil.',
        'Now imagine a bag with small pockets. Notes go in one pocket, ideas in another, and each pocket has a label.',
        'When you learn something new, you drop it into the first pocket. Later you move it to the right spot.',
        'Once a week you tidy the bag. Then you can always find what you need.'
      ],
      concepts: [
        C('Progressive summarisation', 'Distilling notes in layers: capture, highlight, bold the key idea and write a short summary in your own words.', 'It keeps notes useful without turning note-taking into a full-time job.', 'Analysts and consultants use layered summaries to turn long reports into decision briefs.'),
        C('Relational databases', 'Structuring information as records in tables that link to records in other tables.', 'Linking a note to a topic and a project means one idea can support several pieces of work without being copied.', 'CRMs, inventory systems and school management platforms are built on relational data.'),
        C('Retrieval practice', 'Testing your ability to recall or find information instead of only re-reading it.', 'A knowledge base is only valuable if you can retrieve the right note at the right moment.', 'Doctors, engineers and lawyers rely on fast access to trusted references during real work.')
      ],
      technologies: [
        C('Notion', 'A workspace tool that combines documents, databases, templates and lightweight project views.', 'It provides all the building blocks for a personal knowledge system in one free, flexible tool.', 'Startups use Notion for wikis, roadmaps and meeting notes.'),
        C('Notion templates and relations', 'Reusable page blueprints and database connections that automate consistent structure.', 'Templates lower the effort of capturing notes, while relations turn isolated pages into a connected map.', 'Many teams standardise project briefs and meeting notes using shared templates.')
      ],
      frameworks: ['PARA method', 'Zettelkasten principles', 'Notion databases'],
      tools: ['Notion', 'Notion Web Clipper', 'Readwise Reader (optional)'],
      scope: {
        startingPoint: 'A list of your current projects, three to five topics you learn about, and twenty recent notes or bookmarks to organise.',
        boundary: 'One workspace with an Inbox, Topics and Projects area, plus templates and one review checklist. No team permissions, API automations or imported archive of thousands of notes.',
        completion: 'You can capture a new note in under 30 seconds, connect it to a topic and project, retrieve it through search and a database view, and complete one documented weekly review.'
      },
      stack: {
        recommended: ['Notion free plan', 'Notion Web Clipper', 'A simple PARA structure'],
        alternatives: ['Obsidian for local Markdown files', 'Microsoft OneNote with a notebook-and-section structure'],
        rationale: 'Notion combines databases, pages and templates with almost no setup cost, and PARA gives you a proven structure that prevents endless redesign.'
      },
      prompt: {
        analogy: 'a school bag with labelled pockets and a weekly tidy-up so you can always find your favourite pencil',
        focus: 'Keep the workspace small and maintainable: every database property and template must earn its place.',
        checks: ['Capture one new note and move it from Inbox to a Topic in under 30 seconds.', 'Open a Project page and verify its linked notes and tasks appear correctly.', 'Ask a friend to find a specific idea using only your workspace navigation and search.'],
        safeguard: 'importing private work data, sharing the workspace publicly, or connecting third-party accounts',
        firstQuestion: 'Which three to five topics and projects do you actually work on every week right now?',
        next: ['Add a spaced-review view that resurfaces old notes.', 'Explore Data Science to analyse your own learning patterns.']
      }
    },
    {
      id: 'digital-05',
      title: 'Digital Wellbeing Dashboard',
      category: 'Data & Wellbeing',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Track your own screen-time and focus habits for a week, then turn the data into a dashboard and a personal digital wellbeing plan.',
      outcome: 'A Looker Studio dashboard built from one week of personal data, plus a one-page wellbeing plan with two realistic changes.',
      goal: 'turn one week of screen-time data into an honest dashboard and a realistic personal digital wellbeing plan',
      challenge: 'collecting trustworthy personal data without becoming obsessed with tracking, and interpreting small numbers honestly',
      careers: ['Data analyst', 'UX researcher', 'Digital wellbeing coach'],
      intro: {
        simple: 'You will record how you spend time on your devices for one week, visualise the patterns and choose two small changes to test.',
        problem: 'People often feel distracted or tired after screen use but have no clear evidence about when, where or why it happens.',
        beneficiaries: 'Students, remote workers and anyone who wants healthier technology habits without quitting devices altogether.',
        create: 'A clean Google Sheet of daily observations, a Looker Studio dashboard with three to four charts, and a personal plan that names triggers, changes and success measures.'
      },
      eli5: [
        'Imagine keeping a little diary for your phone. Every evening you write down how long you played and how you felt.',
        'After a week you draw pictures of the numbers. The pictures show which day was the busiest and when you felt most tired.',
        'Then you pick two small changes, like putting the phone away during homework.',
        'You try them for another week and check whether you feel better.'
      ],
      concepts: [
        C('Self-tracking', 'Systematically recording your own behaviour, context and feelings over time.', 'It replaces guesses about screen habits with specific, personal evidence.', 'Sleep clinics, fitness coaches and productivity researchers use self-tracking diaries.'),
        C('Data cleaning', 'Checking raw entries for missing values, duplicates, inconsistent units and obvious mistakes before analysis.', 'Small tracking errors can create misleading patterns, especially with only seven days of data.', 'Every analytics team cleans source data before trusting a dashboard.'),
        C('Dashboard storytelling', 'Choosing a small set of charts, titles and annotations that answers specific questions.', 'A clear chart about late-night use is more useful than a crowded page of numbers nobody reads.', 'Executives and public-health teams rely on dashboards to monitor trends at a glance.')
      ],
      technologies: [
        C('Google Sheets', 'A cloud spreadsheet for structured data entry and simple calculations.', 'It is an easy, free place to log daily values and automatically total them with formulas.', 'Small teams everywhere use sheets for budgets, trackers and operational logs.'),
        C('Looker Studio', 'A free dashboard and reporting tool from Google that connects to Sheets and other sources.', 'It refreshes charts automatically whenever your sheet changes, so the dashboard becomes a living view of your week.', 'Marketing agencies and analysts use it for client reports and performance dashboards.')
      ],
      frameworks: ['Google Sheets', 'Looker Studio', 'Digital wellbeing frameworks'],
      tools: ['Google Sheets', 'Looker Studio', 'Phone screen-time reports', 'Canvas or Figma for the plan'],
      scope: {
        startingPoint: 'Seven days of phone screen-time summaries and three short daily reflections about focus, mood and context.',
        boundary: 'One week of data, four charts and two behaviour experiments. No wearable integrations, medical claims or continuous background tracking.',
        completion: 'The sheet has a complete week of entries with no missing days, the dashboard contains four working charts that update from the sheet, and the plan names two measurable changes and a review date.'
      },
      stack: {
        recommended: ['Google Sheets', 'Looker Studio', 'Phone digital wellbeing reports'],
        alternatives: ['Excel + Power BI Desktop', 'Notion database + simple charts'],
        rationale: 'The combination is free, needs no coding and mirrors a real analyst workflow: collect, clean, visualise and recommend an action.'
      },
      prompt: {
        analogy: 'a little diary about your phone that turns into weather charts for your habits',
        focus: 'Keep the analysis personal, non-judgemental and evidence-based; small samples are clues, not diagnoses.',
        checks: ['Confirm chart totals match the sheet totals for screen time and pickups.', 'Check that each of the four charts answers a written question.', 'Wait 24 hours after the first dashboard draft and verify a fresh row updates the charts.'],
        safeguard: 'sharing personal screen-time data, connecting your Google account to third-party tools, or changing device settings that affect others',
        firstQuestion: 'What time period and two or three specific questions about your screen habits do you most want this dashboard to answer?',
        next: ['Run a two-week experiment and compare results with your baseline.', 'Explore Data Science & Intelligence to learn stronger visual analysis.']
      }
    },
    {
      id: 'digital-06',
      title: 'QR-Powered Campus Tour',
      category: 'Location-Based Digital Experience',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Create a self-guided QR-code tour that lets visitors scan physical locations and open short, media-rich stories about each stop.',
      outcome: 'A working tour with five or more QR stops, a mobile-friendly guide page and a route map tested on a real phone.',
      goal: 'connect physical places to short digital stories so a visitor can explore a campus or neighbourhood on their own',
      challenge: 'designing for people walking outdoors with one hand, patchy connectivity and only a few seconds of attention',
      careers: ['Digital experience designer', 'Tourism technologist', 'Content designer'],
      intro: {
        simple: 'You will choose five interesting places, write short stories about them, and place QR codes there that open the right story on a visitor’s phone.',
        problem: 'Visitors miss the stories behind ordinary-looking places, and printed guides are easy to lose and expensive to update.',
        beneficiaries: 'New students, campus visitors, tourists and heritage sites that want an affordable self-guided experience.',
        create: 'A mobile-first tour hub with one page per stop, printable QR standees, a route map and a feedback form.'
      },
      eli5: [
        'You know how a treasure map leads you from one clue to the next? A QR tour works like that.',
        'At each stop you stick a tiny square pattern on a sign. When someone points their phone camera at it, a secret web page opens.',
        'That page tells a short story about the place and shows a picture. Then it points to the next stop.',
        'You test the trail by walking it with a phone, just like a real visitor would.'
      ],
      concepts: [
        C('QR codes', 'Two-dimensional barcodes that encode a short piece of text, usually a web address.', 'They bridge the physical world and the web with no app install or typing needed.', 'Restaurants, museums, event tickets and payments rely on QR codes.'),
        C('Mobile-first content', 'Designing short headlines, readable type and large touch targets for a phone screen first.', 'A visitor reading outdoors in bright light needs answers fast, not a dense desktop page.', 'News apps, maps and social platforms all prioritise small-screen readability.'),
        C('User journey mapping', 'Charting each step a person takes, including their location, goal and possible confusion.', 'It reveals where a tour loses people, such as unclear directions or a stop that fails to load.', 'Service designers at airports, hospitals and museums map journeys before launching new experiences.')
      ],
      technologies: [
        C('Google Sites', 'A no-code website builder that publishes responsive pages from Google Drive content.', 'It is free, quick to update and naturally mobile-friendly for a small tour hub.', 'Clubs, classrooms and small businesses use it for information hubs.'),
        C('QR code generators', 'Tools that convert a URL into a downloadable, printable QR image.', 'They create the physical-to-digital link and can be regenerated if a page address changes.', 'Packaging, event badges and public signs use generated codes everywhere.')
      ],
      frameworks: ['Google Sites', 'Google My Maps', 'Canva'],
      tools: ['QR Code Monkey or Adobe Express QR generator', 'Google Sites', 'Google Maps', 'Canva', 'Google Forms'],
      scope: {
        startingPoint: 'A real or virtual route with five distinct stops, a short fact or story for each, and permission to place markers where needed.',
        boundary: 'Five to seven stops, one hub page, one page per stop, a route map and a printable QR sheet. No native app, audio guide production or indoor navigation.',
        completion: 'Every QR code opens the correct stop page on two different phones, the whole route is walked and timed, and at least one tester completes the feedback form.'
      },
      stack: {
        recommended: ['Google Sites for the tour hub', 'Canva for QR standees', 'Google My Maps for the route'],
        alternatives: ['Notion public pages for content', 'Carrd for a more designed look'],
        rationale: 'All three tools are free, editable from any browser and reliable on mobile; printing and test-walking can be done with equipment you already have.'
      },
      prompt: {
        analogy: 'a treasure map where each phone-scanned clue opens a short story and points to the next place',
        focus: 'Design for a walking visitor with a phone in one hand: short pages, clear next-step directions and offline-friendly materials.',
        checks: ['Scan every printed QR code with both an iPhone and an Android phone in daylight.', 'Walk the full route and time each stop; check directions never send a tester the wrong way.', 'Open every stop page on mobile data and confirm it loads in under three seconds.'],
        safeguard: 'placing physical signs on property without permission, publishing exact private locations, or using a real venue’s name without approval',
        firstQuestion: 'Which five places make the most interesting route, and who is the visitor we are designing it for?',
        next: ['Add short audio clips recorded on a phone for each stop.', 'Explore Robotics & IoT to trigger digital stories from physical sensors.']
      }
    },
    {
      id: 'digital-07',
      title: 'Automated Meeting Notes Workflow',
      category: 'Automation & Productivity',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build an automated workflow that turns a recorded team meeting into structured notes, action items and a shared follow-up message.',
      outcome: 'A tested automation that receives a meeting recording, produces cleaned notes with owners and actions, and posts them to a shared workspace.',
      goal: 'automate the journey from a recorded meeting to clear, assigned notes and a follow-up message the team can act on',
      challenge: 'keeping transcripts accurate and action items accountable while protecting privacy and avoiding noisy false summaries',
      careers: ['Automation specialist', 'Operations coordinator', 'Project manager'],
      intro: {
        simple: 'You will connect a meeting transcription tool to an automation that formats the transcript into useful notes and sends them to the right place.',
        problem: 'Meeting notes are inconsistent, action items get lost and someone loses an hour after every call copying information between tools.',
        beneficiaries: 'Student project teams, remote teams, project managers and anyone who wants meetings to end with clear ownership.',
        create: 'A Make or Zapier scenario that takes a transcript, passes it through a structured template or AI step, saves notes in Notion or Google Docs and sends a summary to the team.'
      },
      eli5: [
        'When your class has a meeting, someone usually writes down what everyone agreed. It is easy to forget a job or mix up who said what.',
        'Imagine a helper robot that listens to the recording, writes down the important parts and makes a tidy list of who will do what by when.',
        'The helper puts the tidy list in your team’s notebook and sends everyone a short message.',
        'You still check the list before it goes out, because the helper sometimes mishears.'
      ],
      concepts: [
        C('Trigger-action automation', 'A workflow that starts when an event occurs, such as a recording becoming available, then runs a sequence of steps.', 'It removes repetitive copy-paste work and makes the meeting follow-up reliable every time.', 'Businesses use trigger-action flows for lead routing, support tickets and invoice processing.'),
        C('Structured output', 'A fixed template with named fields such as decisions, owners, due dates and risks.', 'Consistent structure makes notes scannable and lets later steps send the right items to the right tools.', 'Project management tools use structured fields for tasks, statuses and owners.'),
        C('Prompt constraints', 'Explicit rules telling an AI step what to extract, what to ignore and when to say information is missing.', 'Clear constraints reduce invented details and force the system to admit when a transcript is unclear.', 'Support teams use constrained prompts to summarise tickets without inventing refund promises.')
      ],
      technologies: [
        C('Fireflies.ai or Otter.ai', 'AI meeting assistants that join calls or accept uploads and generate transcripts and rough summaries.', 'They provide the raw, timestamped text that the rest of the workflow depends on.', 'Remote companies use them to document sales calls, stand-ups and interviews.'),
        C('Make', 'A visual automation platform with modules, filters and error handlers.', 'It connects transcription, AI processing, documents and messaging without custom server code.', 'Operations teams use Make to integrate CRMs, spreadsheets, email and Slack.'),
        C('Notion or Google Docs', 'Shared documentation tools where meeting notes become a lasting team record.', 'They give notes a stable home that teammates can search, comment on and link to projects.', 'Most product and consulting teams keep meeting notes in Notion, Confluence or Google Docs.')
      ],
      frameworks: ['Make', 'Fireflies.ai or Otter.ai', 'Notion API', 'OpenAI API (optional formatting step)'],
      tools: ['Make', 'Fireflies.ai', 'Notion', 'Slack or Gmail', 'Google Meet or Zoom for test recordings'],
      scope: {
        startingPoint: 'One 10–15 minute test meeting recording that you have permission to use, plus a sample notes template with decisions, actions and owners.',
        boundary: 'One workflow for one meeting type, triggered by a new recording, with a manual review step before notes are shared. No live meeting bot joining real external calls or auto-assigning tasks without review.',
        completion: 'Two different test recordings produce notes that match the template, every inaccuracy in the first run is corrected in the prompt or mapping, and a reviewer can approve and publish notes in under two minutes.'
      },
      stack: {
        recommended: ['Fireflies.ai free tier', 'Make', 'Notion', 'Slack or Gmail'],
        alternatives: ['Otter.ai + Zapier', 'Whisper transcription + n8n for a more technical route'],
        rationale: 'Fireflies handles transcription without setup, Make makes the flow visible and testable, and Notion plus email or Slack gives the team a familiar destination.'
      },
      prompt: {
        analogy: 'a careful note-taking helper that tidies a recording into a to-do list, but a human still signs it off',
        focus: 'Design for accuracy and consent: the workflow must mark uncertain items and never publish notes without human review.',
        checks: ['Run two different test recordings through the full scenario and compare notes with the audio.', 'Introduce a transcript with no clear action items and verify the output says none were found instead of inventing tasks.', 'Force one module to fail and verify the error is logged and a rerun is possible without duplicate notes.'],
        safeguard: 'uploading real private meetings, sharing recordings outside your team, or connecting a live bot to calls with external participants',
        firstQuestion: 'Which recurring meeting should we automate first, and what are the three fields every set of notes must contain?',
        next: ['Add a weekly digest that lists all open action items.', 'Move into Agentic AI & Autonomous Systems to give the workflow tool-using autonomy with approvals.']
      }
    },
    {
      id: 'digital-08',
      title: 'Browser Image Optimisation Workflow',
      category: 'Web Performance',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Build and document a repeatable workflow for compressing, resizing and serving modern image formats without visible quality loss.',
      outcome: 'An optimised demo page with a before-and-after performance report proving meaningful speed and size improvements.',
      goal: 'create a repeatable image optimisation workflow that makes web pages load faster without visibly harming picture quality',
      challenge: 'balancing file size, visual quality and responsive image markup across different screen densities and formats',
      careers: ['Web performance engineer', 'Front-end developer', 'Content operations specialist'],
      intro: {
        simple: 'You will take a slow, image-heavy demo page and make it load much faster by choosing the right sizes, formats and compression settings for every image.',
        problem: 'Oversized images are one of the biggest causes of slow mobile websites, wasting data and frustrating visitors.',
        beneficiaries: 'Mobile users on limited data plans, e-commerce shoppers, publishers and any team trying to improve search and conversion performance.',
        create: 'A demo page before and after optimisation, a documented set of image presets, correctly sized `srcset` markup and a Lighthouse comparison report.'
      },
      eli5: [
        'Pictures can be very heavy, like carrying a giant suitcase to school when you only need one book.',
        'You learn to pack only what is needed: make the picture the right size for the screen, and choose a lighter kind of file.',
        'It is like choosing a smaller lunchbox that still holds your sandwich. The sandwich tastes the same, but the bag is easier to carry.',
        'You weigh the bag before and after, and look closely at the photo to make sure it still looks good.'
      ],
      concepts: [
        C('Image formats', 'Different ways to store pictures, such as JPEG, PNG, WebP and AVIF, each with its own trade-offs.', 'Modern formats like AVIF and WebP can cut file size dramatically while keeping photos sharp.', 'Nearly every image on the modern web is served as WebP or AVIF when the browser supports it.'),
        C('Responsive images', 'Using attributes such as srcset and sizes to offer browsers several image widths.', 'Phones should not download a 2400 px hero image when a 480 px version looks identical on a small screen.', 'News sites, shops and design portfolios use responsive images to serve the right file to every device.'),
        C('Perceived quality', 'How good an image looks to a human at the size and context where it is actually displayed.', 'It lets you choose compression settings based on real viewing conditions instead of technical perfection.', 'Streaming services and photo platforms tune compression to balance quality and bandwidth.')
      ],
      technologies: [
        C('Squoosh', 'A browser-based image compression tool with visual quality comparison and format export.', 'It lets you experiment safely with quality sliders and see exact size savings before committing.', 'Designers and developers use it for quick asset optimisation without installing software.'),
        C('Lighthouse', 'An automated Chrome audit that measures loading performance and highlights oversized images.', 'It provides before-and-after evidence, including metrics such as Largest Contentful Paint and total byte savings.', 'Performance teams track Lighthouse scores in every release.'),
        C('Cloudinary or Netlify Image CDN', 'Services that resize, compress and convert images on demand through URL parameters.', 'They automate image delivery at scale so content editors do not need to export several manual versions.', 'Online stores and media sites rely on image CDNs to serve responsive images globally.')
      ],
      frameworks: ['Squoosh', 'Sharp (optional command-line automation)', 'Cloudinary or Netlify Image CDN'],
      tools: ['Squoosh', 'Chrome DevTools', 'Lighthouse', 'ImageOptim (optional)'],
      scope: {
        startingPoint: 'A simple demo page with six to eight intentionally unoptimised images and its recorded baseline Lighthouse results.',
        boundary: 'One page, six to eight images, three exported widths per image, modern format with a fallback, and a written workflow card. No full-site migration or paid CDN plan.',
        completion: 'Total image transfer size drops by at least 50%, the page scores 90 or higher for Performance on mobile Lighthouse, images show no obvious artefacts at actual display sizes, and another person can follow the workflow card unaided.'
      },
      stack: {
        recommended: ['Squoosh for export presets', 'HTML srcset and picture elements', 'Lighthouse for verification'],
        alternatives: ['Sharp scripts for batch processing', 'Cloudinary free tier for automatic transformations'],
        rationale: 'Starting manually with Squoosh builds intuition about quality and format trade-offs; the HTML techniques you learn then work with any image CDN later.'
      },
      prompt: {
        analogy: 'repacking a heavy suitcase so it carries only what you need and still looks great when you open it',
        focus: 'Keep every compression decision linked to measured file-size savings and a human visual check at the real display size.',
        checks: ['Record baseline and final Lighthouse metrics on the same throttled mobile setting.', 'Compare every exported image side by side with the original at 100% display size.', 'Disable WebP/AVIF support in a test or inspect fallback markup to confirm older browsers still receive a valid image.'],
        safeguard: 'uploading client images, configuring a paid CDN account, or replacing image assets on a live site you do not own',
        firstQuestion: 'Which demo page or set of images should we optimise, and what device and connection should the before-and-after test simulate?',
        next: ['Automate responsive exports with a small Sharp script.', 'Explore Cloud Computing & Infrastructure to serve images through a global CDN.']
      }
    },
    {
      id: 'digital-09',
      title: 'No-Code Membership Portal',
      category: 'No-Code Platforms',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build a small members-only portal where people sign in, access gated resources and are managed by an admin without writing a back end.',
      outcome: 'A working portal with sign-in, two membership levels, gated content, an admin view and a tested invite-to-access journey.',
      goal: 'launch a simple members-only portal that protects resources and lets an administrator manage members without custom code',
      challenge: 'designing clear roles and permissions with tools that each handle only one slice of the experience',
      careers: ['No-code developer', 'Community product manager', 'Solutions consultant'],
      intro: {
        simple: 'You will create a small website where approved members can log in and see private resources, while an admin manages who has access.',
        problem: 'Clubs, course creators and small communities often share private material through messy links and spreadsheets, with no control over who sees what.',
        beneficiaries: 'Community managers, coaches, course creators and members who want one secure place to find their resources.',
        create: 'A Softr or Glide portal backed by Airtable, with user accounts, free and plus membership levels, gated resource pages and an admin dashboard.'
      },
      eli5: [
        'Think of a treehouse with a rope ladder and a secret password. Only friends who know the password can climb up.',
        'Inside there are two shelves. Everyone on the list can use the first shelf. Only helpers with a special badge can use the second shelf.',
        'You keep a list of friends and their badges. When someone new joins, you add them to the list.',
        'You test the ladder yourself: try without a password, with a normal password and with a helper password, to make sure each person sees the right shelf.'
      ],
      concepts: [
        C('Authentication vs authorisation', 'Authentication checks who you are; authorisation decides what you are allowed to see or do.', 'A portal needs both: a valid login should not automatically unlock every resource.', 'Banking apps authenticate your identity, then authorise transfers only from accounts you own.'),
        C('Role-based access control', 'Giving permissions to roles such as Member or Admin rather than managing rights person by person.', 'Roles keep access predictable as a community grows and make admin work faster.', 'School systems, company drives and hospital records all use roles.'),
        C('Relational data design', 'Linking members, plans and resources as related tables rather than one giant spreadsheet.', 'Clean links decide whether gated content and admin views behave correctly.', 'Subscription platforms connect users, plans, payments and content through related records.')
      ],
      technologies: [
        C('Softr or Glide', 'No-code builders that turn Airtable or Google Sheets data into web apps and client portals.', 'They provide login screens, lists, forms, gated pages and responsive layouts out of the box.', 'Small businesses build client dashboards and internal tools with them.'),
        C('Airtable', 'A relational spreadsheet-database with forms, views and automation triggers.', 'It stores members, plans and resources in linked tables that the portal reads and writes.', 'Operations teams use Airtable for content calendars, applicant tracking and inventories.'),
        C('Make', 'An automation service that reacts to new members and updates access records.', 'It can send welcome emails and add new sign-ups to the correct plan automatically.', 'Revenue and support teams connect forms, billing and email with Make.')
      ],
      frameworks: ['Softr or Glide', 'Airtable', 'Make', 'Auth0 (optional advanced alternative)'],
      tools: ['Softr', 'Airtable', 'Make', 'Canva for resource covers'],
      scope: {
        startingPoint: 'A clear community concept, two membership levels, six to eight sample resources and a list of fields needed for each member.',
        boundary: 'One portal with three tables, two gated resource pages, one admin view and a manual or form-based sign-up flow. No real payments, custom code or public launch.',
        completion: 'Three test accounts (guest, member, admin) each see exactly the intended pages and resources, an admin can add a member and grant access without opening Airtable, and a signed-out visitor is redirected to the login screen.'
      },
      stack: {
        recommended: ['Softr for the portal', 'Airtable for data', 'Make for welcome emails'],
        alternatives: ['Glide for a more app-like mobile experience', 'Bubble for deeper custom logic'],
        rationale: 'Softr is designed specifically for client portals and connects natively to Airtable, keeping the project within free plans while still teaching real access-control thinking.'
      },
      prompt: {
        analogy: 'a treehouse with a password on the ladder and different shelves for members and helpers',
        focus: 'Treat access control as the core of the project: test every role from the outside, not just while logged in as the owner.',
        checks: ['Visit every gated page in a private window while signed out and confirm no private content is visible.', 'Sign in as member and admin test accounts and compare which resources and admin controls each can see.', 'Add a new member from the admin view, then confirm they receive access and appear once in the members table.'],
        safeguard: 'inviting real members, connecting real payment details, or publishing real private resources',
        firstQuestion: 'Who are the two kinds of members, and what exactly should each kind be able to open?',
        next: ['Design an onboarding email sequence for new members.', 'Explore Cybersecurity & Digital Trust to add stronger authentication and privacy practices.']
      }
    },
    {
      id: 'digital-10',
      title: 'Digital Identity & Phishing Awareness Kit',
      category: 'Digital Citizenship',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Create a practical awareness kit that helps students spot phishing, protect their accounts and recover calmly if something goes wrong.',
      outcome: 'A tested mini-workshop kit with annotated real phishing examples, a five-step safety checklist and an interactive quiz.',
      goal: 'help students recognise phishing and protect their digital identities through a clear, memorable awareness kit',
      challenge: 'warning people without frightening them, and teaching lasting habits rather than one-off trivia',
      careers: ['Security awareness specialist', 'Teacher or trainer', 'Community trust and safety officer'],
      intro: {
        simple: 'You will research how phishing tricks people, collect safe examples, and turn them into a short workshop with a quiz and checklist.',
        problem: 'Students lose accounts to fake login pages, prize scams and urgent messages because nobody showed them the warning signs in a calm, practical way.',
        beneficiaries: 'Secondary-school and university students, teachers, parents and clubs that share accounts and devices.',
        create: 'A facilitator guide, five annotated scam examples, a printable checklist, a slide deck and a short online quiz with feedback.'
      },
      eli5: [
        'Some people send tricky messages that pretend to be your school or a game you like. They want you to click a link and type your password.',
        'It is like a stranger wearing a costume and saying they are your friend. You look closely to see if it is really them.',
        'You learn three clues: check who sent it, check the link and ask if it feels too urgent or too good to be true.',
        'Then you teach your friends with a fun quiz, and you agree always to ask a grown-up or friend before clicking when you are unsure.'
      ],
      concepts: [
        C('Phishing indicators', 'Observable warning signs such as mismatched sender addresses, urgent language, generic greetings and suspicious links.', 'Spotting two or three concrete clues is more reliable than relying on a vague feeling of suspicion.', 'Email security training in banks, schools and companies is built around these indicators.'),
        C('Account hygiene', 'Habits such as unique passwords, a password manager, multi-factor authentication and updated recovery details.', 'Strong habits limit the damage even when a clever message gets through.', 'Every major online service offers passkeys, authenticators and recovery controls for this reason.'),
        C('Instructional design', 'Structuring learning with clear objectives, examples, practice, feedback and a short assessment.', 'An engaging workshop changes behaviour; a wall of warnings is quickly forgotten.', 'Teachers, corporate trainers and public-health campaigns use instructional design to shape messages.')
      ],
      technologies: [
        C('Canva', 'A template-based design tool for presentations, posters and one-page guides.', 'It makes a consistent, readable kit that looks credible enough for a real workshop.', 'Schools and nonprofits produce campaign material with it every day.'),
        C('Google Forms or H5P', 'Simple tools for building interactive quizzes with branching or instant feedback.', 'Learners get immediate explanations for each answer, which turns a quiz into a teaching moment.', 'Teachers and compliance teams use them for quick knowledge checks.'),
        C('Have I Been Pwned', 'A public service that checks whether an email address appears in known data breaches.', 'It gives students a concrete reason to change reused passwords and enable extra protection.', 'Security teams and individuals use it to assess account exposure.')
      ],
      frameworks: ['NIST Phish Scale concepts', 'Google Be Internet Awesome principles', 'Bloom’s revised taxonomy for learning objectives'],
      tools: ['Canva', 'Google Forms or H5P', 'Google Slides', 'Have I Been Pwned', 'Browser developer tools (to inspect links safely)'],
      scope: {
        startingPoint: 'An audience of 10–15 students, five real or realistic phishing examples with identifying details removed, and one classroom or club session.',
        boundary: 'One 25-minute workshop, a one-page checklist, a five-question quiz and a facilitator guide. No live simulated phishing campaign or collection of real student credentials.',
        completion: 'A small test group completes the workshop, the average quiz score improves from pre-test to post-test, and at least three participants can explain a phishing clue in their own words.'
      },
      stack: {
        recommended: ['Canva for slides and poster', 'Google Forms for the quiz', 'Have I Been Pwned for the live demo'],
        alternatives: ['H5P for interactive branching scenarios', 'Genially for a more playful workshop'],
        rationale: 'The kit uses free, familiar tools that work in most classrooms and require no special software or network access beyond a browser.'
      },
      prompt: {
        analogy: 'spotting a stranger in a costume by checking their voice, their shoes and where they are asking you to go',
        focus: 'Keep every example safe and anonymised; teach recognition and recovery habits, never how to create convincing phishing messages.',
        checks: ['Run a five-person pre-test and post-test and compare the scores honestly.', 'Ask three participants to apply the checklist to a fresh example and explain their reasoning.', 'Check every link in the materials points to the intended legitimate resource.'],
        safeguard: 'using real screenshots containing personal data, conducting phishing tests on people without written permission, or entering real credentials into any sample link',
        firstQuestion: 'Who is the exact audience for the workshop, and what is one phishing mistake you most want to prevent?',
        next: ['Run a consent-based awareness follow-up after two weeks.', 'Explore Cybersecurity & Digital Trust for deeper defensive security skills.']
      }
    }
  ]);
})();
