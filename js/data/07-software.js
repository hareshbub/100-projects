/* Department 07 — Software & Product Engineering */
(function () {
  'use strict';
  window.HundredProjects.addProjects('software', [
    {
      id: 'software-01',
      title: 'Habit Tracker Web App',
      category: 'No-Code Product',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Design and build a mobile-friendly habit tracker with daily check-ins, streaks and a weekly summary, then test it with real use for a week.',
      outcome: 'A working Glide app with at least three habits per user, check-in history, streak indicators and a tested one-week usability report.',
      goal: 'turn a simple personal tracking need into a usable product with onboarding, daily interaction and meaningful progress feedback',
      challenge: 'designing a habit loop that is quick enough to use every day and still gives useful weekly insight',
      careers: ['No-code product builder', 'UX designer', 'Product manager'],
      intro: {
        simple: 'You will create a small app where users add habits, tick them off each day and see their streaks and weekly progress.',
        problem: 'People set goals but lose track within days because tracking is tedious and progress is invisible.',
        beneficiaries: 'Students, athletes and anyone building a new routine who wants simple, encouraging feedback without a complicated productivity system.',
        create: 'A Glide app connected to Google Sheets or Glide Tables, with a welcome screen, habit list, daily check-in action, streak view and a weekly summary screen.'
      },
      eli5: [
        'Imagine a sticker chart on your fridge. Every time you read for ten minutes, you add a sticker.',
        'Your app is a digital sticker chart. You add a habit like drink water, then tap a big button when you do it.',
        'The app counts how many days in a row you remembered. That row of stickers is called a streak.',
        'At the end of the week it shows you which days were easy and which habit you forgot most.'
      ],
      concepts: [
        C('The habit loop', 'A cue, a simple action and an immediate reward or visible progress signal.', 'Products that make the action easy and the progress visible are far more likely to be used consistently.', 'Fitness and language apps design check-ins around streaks and small daily wins.'),
        C('Relational data modelling', 'Separating users, habits and check-ins into related tables instead of one wide sheet.', 'It keeps history accurate, enables per-habit streaks and avoids duplicating user details on every entry.', 'Nearly every app with accounts and activity history uses related tables.'),
        C('Usability testing', 'Observing real people attempt tasks and noting where they hesitate, fail or misunderstand.', 'A week of real use reveals whether the check-in flow is fast and whether the summary means anything to users.', 'Product teams run moderated usability sessions before and after releases.')
      ],
      technologies: [
        C('Glide', 'A no-code app builder that turns spreadsheet-like tables into web and mobile apps.', 'It provides sign-in, lists, forms, actions and mobile layouts, so you can focus on the product experience.', 'Startups and internal teams build simple client apps and tools with Glide.'),
        C('Glide Tables or Google Sheets', 'The data layer holding habits, users and check-in records.', 'It stores each day’s check-in and powers streak and weekly summary calculations with computed columns.', 'Spreadsheet-backed apps are common for early prototypes and lightweight internal tools.'),
        C('Loom or Google Meet', 'Tools for recording or running usability sessions.', 'They let you observe a first-time user attempting onboarding and check-in without guiding them.', 'Product researchers record sessions to share evidence with design and engineering teams.')
      ],
      frameworks: ['Glide', 'Google Sheets or Glide Tables', 'Nielsen’s 10 usability heuristics'],
      tools: ['Glide account', 'Google Sheets', 'Phone for testing', 'Loom or Google Meet', 'Google Forms for a short feedback survey'],
      scope: {
        startingPoint: 'A defined target user, three sample habits and a paper sketch of the four key screens.',
        boundary: 'One app with onboarding, habit list, daily check-in, weekly summary and three habits per test user. No social features, push notification service, payments or wearable integrations.',
        completion: 'A new user can sign in, add a habit and check in within 60 seconds without help, check-ins create exactly one record per habit per day, a seven-day test history shows correct streaks, and at least three testers complete a usability task with notes on issues found.'
      },
      stack: {
        recommended: ['Glide', 'Google Sheets', 'Loom for usability recording'],
        alternatives: ['Softr + Airtable', 'Framer + Airtable for a more custom web feel'],
        rationale: 'Glide gives you real app patterns such as sign-in, lists and actions without code, and its free tier is enough for a small usability test.'
      },
      prompt: {
        analogy: 'a sticker chart on the fridge that counts your streak and shows your week at a glance',
        focus: 'Optimise for a five-second daily check-in. Every extra tap or confusing label is a product bug worth fixing.',
        checks: ['Use a brand-new test account and time how long it takes to add a habit and complete the first check-in.', 'Check in twice on the same day for one habit and confirm only one record is counted.', 'Watch three testers use the app without instructions and list every hesitation or error you observe.'],
        safeguard: 'collecting real emails or personal habit data from testers without consent, publishing the app publicly, or connecting paid plan features',
        firstQuestion: 'Who is the one person this habit tracker is for, and which three habits would they actually track every day?',
        next: ['Add weekly reflection prompts to the summary screen.', 'Explore Software project 66 to build a more complex mobile app in FlutterFlow.']
      }
    },
    {
      id: 'software-02',
      title: 'Landing Page Conversion Experiment',
      category: 'Product Growth',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Launch a landing page for a small product idea, instrument its key actions and run a structured experiment comparing two value propositions.',
      outcome: 'A live landing page with analytics events, two tested headline variants and an evidence-based decision memo.',
      goal: 'test whether a clearer promise increases sign-ups and use real event data rather than opinions to decide what to keep',
      challenge: 'writing copy that states a concrete benefit and designing an experiment small enough to finish honestly',
      careers: ['Product manager', 'Growth marketer', 'UX writer'],
      intro: {
        simple: 'You will create a landing page for a product idea, measure how visitors behave and compare two versions of the main message to see which attracts more sign-ups.',
        problem: 'Teams often build products before checking whether anyone understands or wants the promise, and redesigns are judged by loud opinions instead of evidence.',
        beneficiaries: 'Student founders, product teams and marketers who want a disciplined way to test messaging before investing in development.',
        create: 'A Framer or Carrd landing page, a Tally waitlist form, analytics events for view, call-to-action click and signup, two headline variants and an experiment report.'
      },
      eli5: [
        'Imagine two lemonade stands side by side. One sign says cold drinks. The other says ice-cold lemonade for hot days.',
        'More people might stop at the second stand because the sign explains why they should care.',
        'You count how many people walk past, how many stop and how many buy a cup.',
        'After a fair test, you choose the sign that helped more people, and you write down why the test might still be wrong.'
      ],
      concepts: [
        C('Value proposition', 'A short statement of who a product is for, what problem it solves and why it is better or different.', 'It anchors every headline and call to action so visitors instantly understand the offer.', 'Landing pages for software, courses and services are built around a clear value proposition.'),
        C('Event tracking', 'Recording specific user actions such as page view, CTA click and form submission with consistent names.', 'It turns a page into a measurable funnel so you can see where visitors drop off.', 'Product and marketing teams define event taxonomies for analytics platforms.'),
        C('Experiment validity', 'Ensuring variants differ in one meaningful factor, traffic is split fairly and decisions respect sample size.', 'A small or biased test can make a worse headline look like a winner.', 'Growth teams define hypotheses, metrics and stopping rules before running A/B tests.')
      ],
      technologies: [
        C('Framer or Carrd', 'Website builders for publishing responsive landing pages quickly.', 'They let you build, duplicate and publish two variants without engineering support.', 'Startups and solo makers launch product and campaign pages with these tools.'),
        C('PostHog or Plausible', 'Product analytics tools that capture page views and custom events.', 'They show whether visitors reach the call to action and submit the waitlist form.', 'Product teams use PostHog for funnels and feature flags, and Plausible for privacy-friendly analytics.'),
        C('Tally', 'A form builder for waitlists and surveys with simple embeds.', 'It collects sign-ups and can pass a hidden variant field so you know which headline each person saw.', 'Waitlists and research sign-ups commonly use Tally forms.')
      ],
      frameworks: ['Framer or Carrd', 'PostHog or Plausible', 'Tally', 'A/B testing hypothesis canvas'],
      tools: ['Framer or Carrd', 'PostHog free tier or Plausible trial', 'Tally', 'Google Sheets for the experiment log'],
      scope: {
        startingPoint: 'One narrow product idea for a clearly described audience, one primary call to action and a simple analytics account.',
        boundary: 'One landing page, two variants of a single headline or hero section, three tracked events and one primary metric. No paid ads, fake urgency, misleading claims, collection of sensitive data or launching a real paid product.',
        completion: 'The page is live on both variants, events fire correctly in analytics for a test visit, at least 30 real or classmate visits per variant are recorded or a structured dry-run with synthetic traffic is clearly labelled, and the decision memo states the result, uncertainty and next experiment.'
      },
      stack: {
        recommended: ['Framer or Carrd', 'PostHog free tier', 'Tally with a hidden variant field'],
        alternatives: ['Cloudflare Pages + HTML + Plausible', 'Webflow with Google Analytics 4'],
        rationale: 'The tools can be set up in a day, separate the page, tracking and form concerns, and keep experiment data visible enough to debug.'
      },
      prompt: {
        analogy: 'two lemonade stands with different signs, counting who stops and who buys to see which sign explains the reason to care',
        focus: 'One hypothesis, one changed factor and one primary metric. Never present tiny-sample results as proof, and keep every claim on the page truthful.',
        checks: ['Open both variants in a clean browser, submit a test sign-up in each and confirm both events appear in analytics within five minutes.', 'Verify the Tally submission records the correct variant value and no duplicate events fire on a single click.', 'Recompute conversion rates from raw counts and compare them with the report; state confidence caveats.'],
        safeguard: 'running paid ads, making unverified claims about a real product, collecting real emails without a privacy note, or publishing a page that looks like a real commercial offer',
        firstQuestion: 'What product idea and audience should we test, and what single action counts as a successful conversion?',
        next: ['Test a second section such as social proof or pricing after the first experiment.', 'Explore Agentic AI project 03 to automate weekly experiment summaries.']
      }
    },
    {
      id: 'software-03',
      title: 'Student Club Bug Tracker',
      category: 'Product Operations',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Build a lightweight issue tracker for a student club or project team, from bug report form through triage and resolution.',
      outcome: 'A working tracker with intake form, structured statuses, priorities, an assignee view and a tested triage workflow.',
      goal: 'replace scattered bug reports in chat with a clear, owned workflow that gets important issues fixed faster',
      challenge: 'designing a workflow simple enough for volunteers to maintain while still capturing enough detail to reproduce bugs',
      careers: ['QA analyst', 'Product operations coordinator', 'Project manager'],
      intro: {
        simple: 'You will create a small bug tracker where testers submit problems, the team reviews and assigns them and everyone can see what is fixed.',
        problem: 'Bugs reported in chat threads get lost, lack steps to reproduce and are fixed twice or never.',
        beneficiaries: 'Student software teams, hackathon groups, club website maintainers and volunteer coordinators.',
        create: 'A Tally bug report form feeding Airtable, an Airtable Interface with triage, board and my-issues views, priority rules and a one-page workflow guide.'
      },
      eli5: [
        'Imagine your class is building a cardboard castle and people keep finding wobbly parts.',
        'Instead of shouting wobbly at each other, everyone writes a small card: what is wobbly, where, and how to make it wobble again.',
        'The team leader reads new cards each morning, gives each one to a helper and marks whether it is urgent or not.',
        'When the helper fixes it, they move the card to the done pile and write how they fixed it.'
      ],
      concepts: [
        C('Bug report anatomy', 'A useful report contains title, environment, steps to reproduce, expected result, actual result, severity and evidence.', 'Developers cannot fix what they cannot reproduce, and missing details cause long back-and-forth delays.', 'Issue trackers and QA tools structure bug reports around these fields.'),
        C('Triage and prioritisation', 'Regularly reviewing new issues to confirm validity, set priority and assign an owner.', 'Untriaged queues grow useless; a short triage rhythm keeps the team focused on what matters.', 'Support and engineering teams run daily or weekly bug triage meetings.'),
        C('Workflow states', 'A small set of statuses such as New, Triaged, In Progress, Blocked and Done with clear entry criteria.', 'Clear states show where work is stuck and prevent issues from silently disappearing.', 'Agile boards in Jira, Linear and GitHub Issues track work through states like these.')
      ],
      technologies: [
        C('Airtable', 'A relational spreadsheet-database with forms, views, interfaces and automations.', 'It stores issues, lets you build board and list views, and supports assignment and status fields.', 'Product and operations teams use Airtable for trackers and lightweight internal tools.'),
        C('Tally', 'A form builder with a clean mobile experience and file uploads.', 'It gives testers an easy way to submit complete bug reports straight into Airtable.', 'Bug reports, feedback forms and intake requests often start as online forms.'),
        C('Airtable Interfaces', 'A configurable front end for Airtable data with role-based pages and layouts.', 'It gives volunteers a simple triage dashboard without exposing the raw base.', 'Teams build lightweight admin panels and client portals with Airtable Interfaces.')
      ],
      frameworks: ['Airtable', 'Tally', 'Airtable Interfaces', 'A simple triage checklist'],
      tools: ['Airtable free account', 'Tally', 'A fictional club project and 10 sample bug reports', 'Excalidraw for the workflow diagram'],
      scope: {
        startingPoint: 'A fictional club website or app, a list of fields for a bug report and ten realistic bugs to seed the tracker.',
        boundary: 'One tracker, one form, two Airtable Interface pages (submitter and triage board) and a one-page guide. No code repository integration, automated testing or multi-team permissions.',
        completion: 'Ten seed bugs and two new form submissions appear in Airtable with all required fields, every bug is triaged into a priority and owner, the interface shows board and list views clearly, and a teammate can explain the workflow after reading the one-page guide.'
      },
      stack: {
        recommended: ['Tally for intake', 'Airtable for data and views', 'Airtable Interfaces for the team workspace'],
        alternatives: ['Google Forms + Sheets + AppSheet', 'Trello with Butler automation for a board-only approach'],
        rationale: 'Airtable supports structured data, multiple views and an interface layer in one free tier, and Tally adds the mobile-friendly form that Airtable’s native form lacks.'
      },
      prompt: {
        analogy: 'writing a clear wobbly-part card for a cardboard castle, then sorting the cards and assigning helpers',
        focus: 'Keep fields minimal but sufficient to reproduce each bug. Prioritisation must be explainable and tested on realistic examples.',
        checks: ['Submit a new bug from a phone with a screenshot and confirm it appears with all fields and correct defaults.', 'Triage the ten seed bugs and verify priority rules assign consistent results when two people try them.', 'Change a status from New to Done and confirm the board moves the card and records the resolution date.'],
        safeguard: 'inviting real club members, connecting real code repositories, or using real bug reports that contain personal data or credentials',
        firstQuestion: 'What fictional project is the tracker for, and what makes a bug urgent enough to drop everything for?',
        next: ['Add automated weekly reminders for untriaged bugs.', 'Explore Software project 69 to build a public feedback and roadmap board.']
      }
    },
    {
      id: 'software-04',
      title: 'API-Powered Weather Dashboard',
      category: 'Low-Code & APIs',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Build a low-code weather dashboard that calls a public forecast API, lets users search cities and clearly shows loading, error and empty states.',
      outcome: 'A working Appsmith dashboard with city search, current conditions, a seven-day forecast chart and all states tested.',
      goal: 'integrate a real public API into a usable dashboard and handle success, loading, empty and failure states like a real product',
      challenge: 'mapping nested API responses into clean widgets and handling geocoding, unit conversion and error messages gracefully',
      careers: ['Low-code developer', 'Integration analyst', 'Product engineer'],
      intro: {
        simple: 'You will connect a visual app builder to a free weather API and create a dashboard where someone can look up a city and see current weather and a weekly forecast.',
        problem: 'Raw API data is not user-friendly, and many prototypes break as soon as a city is misspelled, the network fails or no results are found.',
        beneficiaries: 'Travellers, event planners, farmers and students learning how real applications consume external data.',
        create: 'An Appsmith app querying Open-Meteo geocoding and forecast endpoints, with reusable components for current conditions, forecast chart and recent searches.'
      },
      eli5: [
        'A weather API is like a helpful weather office that answers questions in a special list format.',
        'You ask: what is the weather in this city? It sends back numbers like temperature, wind and rain chance.',
        'An API needs exact spelling and a city’s latitude and longitude. So first you find the city, then you ask for its weather.',
        'Your dashboard turns those numbers into cards and a simple picture. If something goes wrong, it shows a friendly message instead of blank boxes.'
      ],
      concepts: [
        C('REST APIs and JSON', 'A standard way for applications to request data over HTTP and receive structured JSON responses.', 'The dashboard depends on reading nested JSON fields and passing parameters correctly between requests.', 'Weather, maps, payments and social platforms all expose REST APIs to developers.'),
        C('Geocoding', 'Converting a place name into latitude, longitude and timezone information.', 'Forecast APIs need coordinates, and geocoding also handles duplicate city names and ambiguous searches.', 'Map apps and delivery platforms geocode addresses thousands of times per second.'),
        C('State handling', 'Designing explicit loading, success, empty and error states for every data-driven screen.', 'Users need to know whether the app is working, found nothing or failed; blank widgets feel broken.', 'Well-built dashboards and mobile apps wire loading skeletons and error banners into every network call.')
      ],
      technologies: [
        C('Appsmith', 'An open-source low-code platform for building internal tools and dashboards with drag-and-drop widgets.', 'It provides widgets, JavaScript snippets, API queries and public app hosting on a free cloud tier.', 'Operations and engineering teams build admin panels and API-powered tools with Appsmith.'),
        C('Open-Meteo', 'A free weather API offering geocoding and forecast data without requiring an API key.', 'It removes billing and key management friction while returning real forecast data.', 'Hobby projects, dashboards and research tools use open weather APIs.'),
        C('Postman or browser tools', 'Tools for testing API requests before wiring them into an interface.', 'They let you inspect parameters and response shapes independently of the UI, making debugging much faster.', 'Developers explore and document APIs in Postman before writing integration code.')
      ],
      frameworks: ['Appsmith', 'Open-Meteo Forecast and Geocoding APIs', 'Chart widget / Chart.js style visualisation'],
      tools: ['Appsmith cloud or self-hosted', 'Open-Meteo API', 'Postman or browser DevTools', 'Test list of five cities including a misspelling'],
      scope: {
        startingPoint: 'An Appsmith account and two verified Open-Meteo requests: geocoding by city name and forecast by latitude and longitude.',
        boundary: 'One dashboard with city search, current conditions, seven-day forecast chart and three recent searches. No saved user accounts, severe-weather alerts, maps or paid API keys.',
        completion: 'Valid cities show correct current conditions and a seven-day chart in Celsius and km/h, a misspelled city shows a helpful empty state, a simulated API failure displays an error banner with retry, and loading indicators appear during both queries.'
      },
      stack: {
        recommended: ['Appsmith', 'Open-Meteo geocoding and forecast APIs', 'Appsmith chart widget'],
        alternatives: ['Retool free tier', 'Glide with an API column for a mobile-first no-code version'],
        rationale: 'Appsmith exposes queries and UI state clearly, which is ideal for learning API integration, and Open-Meteo requires no key or payment details.'
      },
      prompt: {
        analogy: 'asking a weather office for a city’s coordinates first, then asking what the weather will be at that exact spot',
        focus: 'Handle every state: loading, success, empty and error. Never let the interface show broken placeholders or raw JSON to users.',
        checks: ['Search for five cities including at least one misspelling and confirm each state looks correct.', 'Compare the dashboard values for one city against the raw Open-Meteo response in the browser or Postman.', 'Temporarily break the request URL and confirm the error banner and retry action appear.'],
        safeguard: 'hard-coding API keys in client-visible widgets, sharing the app publicly with edit access, or calling APIs at high frequency beyond their fair-use limits',
        firstQuestion: 'Which city and which three weather measures matter most for your first dashboard view?',
        next: ['Add a temperature unit toggle and compare forecast chart options.', 'Explore Agentic AI project 07 to add threshold alerts on top of API data.']
      }
    },
    {
      id: 'software-05',
      title: 'Design System Starter Kit',
      category: 'Design Systems',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Create a small reusable design system in Figma with tokens, components, variants and usage notes, then assemble a sample screen from it.',
      outcome: 'A published Figma starter kit with colour and type tokens, at least 12 components, documentation and a sample dashboard built only from components.',
      goal: 'build a consistent component library that speeds up interface design and makes accessibility decisions reusable',
      challenge: 'designing components flexible enough for real content without creating an unmaintainable maze of variants and overrides',
      careers: ['Product designer', 'Design system engineer', 'UX engineer'],
      intro: {
        simple: 'You will design a small set of reusable buttons, inputs, cards, badges and text styles in Figma, document how to use them and use them to build a realistic screen.',
        problem: 'Teams redesign the same button five different ways, leading to inconsistent products and slow handoff between designers and developers.',
        beneficiaries: 'Student project teams, design students, startups and developers who want clearer specifications.',
        create: 'A Figma file with variables for colour, spacing and type, a component page, documentation notes for each component and a sample dashboard screen.'
      },
      eli5: [
        'Imagine a box of LEGO bricks. You do not carve a new brick every time you build a car; you reuse the same bricks.',
        'A design system is a box of digital building blocks: buttons, boxes, labels and text styles.',
        'Each block has rules: a primary button looks like this, a warning badge is used only for warnings, and every text size has a name.',
        'You build one page using only these blocks, so the whole page looks like it belongs together.'
      ],
      concepts: [
        C('Design tokens', 'Named values for colour, spacing, typography, radius and elevation shared across designs.', 'Tokens make consistency systematic and allow theme changes such as light and dark without redrawing every screen.', 'Design systems at large product companies publish tokens that sync directly to code.'),
        C('Component variants and properties', 'Reusable Figma components with configurable options such as size, state and icon visibility.', 'Variants keep one source of truth instead of dozens of detached copies that drift apart.', 'Design teams maintain button, form and card components with variants in their libraries.'),
        C('Accessibility annotations', 'Documented contrast, focus, touch target and label rules attached to each component.', 'Accessibility is easier to honour when it is built into the library rather than checked at the end.', 'Mature design systems publish accessibility guidance alongside component documentation.')
      ],
      technologies: [
        C('Figma', 'A collaborative interface design tool with components, variables and auto layout.', 'It supports the complete design-system workflow inside one free file.', 'Product design teams use Figma for wireframes, prototypes and component libraries.'),
        C('Figma variables and styles', 'Features for storing reusable values and text styles across a file.', 'They make themes, spacing and typography consistent and easy to update globally.', 'Design system teams use variables to manage light and dark themes.')
      ],
      frameworks: ['Figma', 'Atomic Design methodology', 'WCAG 2.2 colour contrast guidance', '8-point spacing system'],
      tools: ['Figma free account', 'A contrast checker', 'A sample dashboard content brief'],
      scope: {
        startingPoint: 'A simple dashboard brief for a student finance or study app and a small palette of two neutrals, one accent and semantic colours.',
        boundary: 'One Figma file with tokens, 12–15 components, one sample dashboard screen and documentation for each component. No code library, Storybook, multi-brand theming or animations.',
        completion: 'All colours and text use variables or styles, every primary component has at least two variants and documented states including focus and disabled, the sample screen is assembled with instances only, and a developer can build the main button and input from the documentation without asking questions.'
      },
      stack: {
        recommended: ['Figma with variables', 'A 12-column desktop and 4-column mobile grid', 'A simple dashboard brief'],
        alternatives: ['Penpot for an open-source alternative', 'Framer or Webflow with a style guide, plus flow documentation'],
        rationale: 'Figma is the industry standard for UI libraries and its free tier includes variables and components, so the artifact is directly useful in portfolios and team projects.'
      },
      prompt: {
        analogy: 'a box of LEGO bricks with clear rules for each piece, used to build a whole page without carving new parts',
        focus: 'Prioritise usefulness over component count. Every variant, token and documentation line must solve a real need in the sample dashboard.',
        checks: ['Change the primary accent variable and confirm every component and the sample screen update consistently.', 'Detach-check the sample screen: inspect it to confirm every element is an instance, not a loose copy.', 'Ask a developer or another designer to build one form field from the docs alone and record every ambiguity they find.'],
        safeguard: 'copying a commercial component library or another designer’s file, publishing brand logos you do not own, or presenting generated components without testing them in the sample screen',
        firstQuestion: 'What kind of sample dashboard will the system support, and what brand personality should its visual style express?',
        next: ['Create a dark theme by overriding only the colour variables.', 'Explore Software project 61 to use the kit as the basis of a real app interface.']
      }
    },
    {
      id: 'software-06',
      title: 'Mobile Recipe Box',
      category: 'Mobile Apps',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build a mobile recipe app with browsing, filters, favourites and an add-recipe form, then test it on a real phone with five users.',
      outcome: 'A working FlutterFlow app running on a phone, backed by a simple data source, with five usability tests and a prioritised issue list.',
      goal: 'design and ship a small mobile app with real navigation, data persistence and a user-tested add-and-favourite flow',
      challenge: 'keeping the interface simple on a small screen while managing app state, forms and data across multiple pages',
      careers: ['Mobile product builder', 'Flutter developer', 'UX designer'],
      intro: {
        simple: 'You will create a phone app where people browse recipes, filter by meal type, save favourites and add their own recipes.',
        problem: 'Recipe ideas are scattered across screenshots, messages and bookmarks, and most simple recipe apps overwhelm users with clutter.',
        beneficiaries: 'Students living independently, busy families and cooking beginners who want quick, personal recipe storage.',
        create: 'A FlutterFlow project with four screens (Home, Recipe Detail, Favourites, Add Recipe), an Airtable or Supabase data source, test data and a test report.'
      },
      eli5: [
        'Imagine a small recipe book that fits in your pocket. You can flip through cards, mark favourites with a star and write your own new cards.',
        'On a phone, each card is a screen. The home screen lists dishes with a small picture and cooking time.',
        'When you tap one, a new screen opens with the ingredients and steps. A shiny star keeps it in a favourites list.',
        'You ask friends to try your app while you watch, and you fix the parts that confuse them.'
      ],
      concepts: [
        C('Mobile navigation patterns', 'Structuring screens with tabs, stacks and clear back behaviour so users always know where they are.', 'Small screens demand predictable navigation, or users get lost and abandon tasks.', 'Almost every mobile app uses tab bars and push navigation for primary sections.'),
        C('App state and data binding', 'Keeping screen variables, lists and forms in sync with a backend data source.', 'Favourites and new recipes must persist and update lists immediately when data changes.', 'Mobile frameworks like Flutter and React Native bind UI state to data models.'),
        C('Mobile usability', 'Designing for thumb reach, readable type, loading feedback and real device conditions.', 'An app that works in a desktop preview can still be hard to tap or read on a bus in sunlight.', 'Mobile product teams test on a range of physical devices before release.')
      ],
      technologies: [
        C('FlutterFlow', 'A visual app builder that generates Flutter code for iOS and Android.', 'It provides screens, widgets, navigation, actions, API calls and phone previews without writing everything from scratch.', 'Startups and agencies build production mobile apps quickly with FlutterFlow.'),
        C('Airtable or Supabase', 'Backend data services for storing recipes and favourites.', 'They persist data between sessions and support filtering, sorting and user-linked favourites.', 'Mobile apps commonly use hosted database services instead of building their own back end.'),
        C('FlutterFlow Test Mode and phone preview', 'Built-in tools for running the app on a real device via QR code.', 'They let you test real touch interactions and performance with users.', 'Mobile developers use device previews and test builds throughout development.')
      ],
      frameworks: ['FlutterFlow', 'Airtable or Supabase', 'Material Design 3 guidelines'],
      tools: ['FlutterFlow free account', 'Airtable or Supabase free tier', 'Android or iOS phone', 'Figma or paper for wireframes', 'Google Sheets for usability notes'],
      scope: {
        startingPoint: 'Ten sample recipes with names, times, categories, ingredients and instructions, plus three hand-drawn screen sketches.',
        boundary: 'One app with four main screens, recipe browse, detail, favourites and add form. No user-generated photos, social sharing, grocery ordering, push notifications or app-store publishing.',
        completion: 'The app installs or previews on a phone, all four screens work with valid and invalid inputs, favourites and new recipes persist after closing and reopening, and at least five testers complete two core tasks with observed results recorded.'
      },
      stack: {
        recommended: ['FlutterFlow', 'Airtable as the recipe database', 'Phone preview via FlutterFlow Test Mode'],
        alternatives: ['Glide for a simpler no-code mobile app', 'Supabase with FlutterFlow for more advanced auth and queries'],
        rationale: 'FlutterFlow teaches mobile navigation, state and data binding in a visual environment, while Airtable is quick to seed with recipes and easy to inspect during debugging.'
      },
      prompt: {
        analogy: 'a pocket recipe book with flip cards, a star for favourites and blank cards you can write yourself',
        focus: 'Keep to four screens and make the add form forgiving. Test on a real phone early instead of polishing in the desktop preview.',
        checks: ['Add a recipe with missing required fields and verify validation messages are visible and understandable on the phone.', 'Favourite two recipes, close the app fully, reopen it and confirm favourites persist.', 'Watch five testers attempt browse and add-recipe tasks without hints and record completion, errors and comments.'],
        safeguard: 'publishing to an app store, using paid FlutterFlow or backend tiers, or uploading personal photos and real people’s recipes without permission',
        firstQuestion: 'What kind of recipes will the app focus on, and do you want to build for Android, iPhone or both?',
        next: ['Add a meal-planning screen that uses existing recipes.', 'Explore Software project 70 to add offline support and installability to a web app.']
      }
    },
    {
      id: 'software-07',
      title: 'Local Tutoring Business Automation',
      category: 'Business Automation',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Map and automate the enquiry-to-lesson journey for a fictional tutoring business, from first form submission to reminder and follow-up.',
      outcome: 'An end-to-end Make workflow tested on ten scenarios, with a process map, automation logs and an estimate of time saved per student.',
      goal: 'automate a small service business’s repetitive admin while keeping personal replies and human judgement where they matter',
      challenge: 'mapping exceptions such as reschedules and duplicate enquiries before automating the happy path',
      careers: ['Business analyst', 'Automation consultant', 'Operations manager'],
      intro: {
        simple: 'You will study how a tutoring business handles new students, then connect forms, spreadsheets, email and calendars so common steps happen automatically.',
        problem: 'Small business owners lose enquiries, forget reminders and spend evenings copying details between forms, spreadsheets and messages.',
        beneficiaries: 'Tutors, coaches, salons and other small service businesses, plus clients who get faster, more reliable communication.',
        create: 'A current-state and future-state process map, a Make scenario with a Tally form, Google Sheets, Gmail and Google Calendar, and a test log covering ten realistic cases.'
      },
      eli5: [
        'Imagine a piano teacher who gets messages from parents. She writes each name in a notebook, replies, checks her calendar and sends a reminder the day before.',
        'A helper robot can do the copying and reminding: when a form arrives, write the name in the notebook, send a welcome email and suggest a lesson time.',
        'But the teacher still decides who to accept and handles special requests. The robot only does the boring, repeatable steps.',
        'You test it with pretend students, including one who fills the form twice and one who asks for a strange time.'
      ],
      concepts: [
        C('Process mapping', 'Drawing every step, decision, hand-off and system in a workflow as it is today and how it should work.', 'Automating a messy process just makes mess faster; mapping first reveals exceptions and unnecessary steps.', 'Business analysts map processes before introducing new software or automation.'),
        C('Idempotency and deduplication', 'Ensuring repeated form submissions or retries do not create duplicate student records or emails.', 'Real people resubmit forms and networks retry; duplicates destroy trust in the system.', 'Order and booking systems use lookup keys and deduplication checks.'),
        C('Automation guardrails', 'Limits such as no auto-confirmed bookings, human approval for refunds and clear failure alerts.', 'Guardrails keep automation helpful when an unusual case appears.', 'Operations teams define exception queues and escalation contacts for automated workflows.')
      ],
      technologies: [
        C('Make', 'A visual automation platform with modules, routers, filters, iterators and error handlers.', 'It connects forms, spreadsheets, email and calendars with branching and retry logic visible on one canvas.', 'Small businesses and operations teams use Make to automate repetitive admin.'),
        C('Tally and Google Sheets', 'A form builder and a shared spreadsheet for intake and student records.', 'They capture enquiries reliably and provide a familiar database the tutor can inspect and edit.', 'Service businesses commonly collect enquiries by form and track clients in spreadsheets.'),
        C('Gmail and Google Calendar', 'Communication and scheduling services connected through APIs.', 'They send welcome messages, reminders and proposed lesson times that fit the tutor’s real availability.', 'Email and calendar automation is at the heart of most booking workflows.')
      ],
      frameworks: ['Make', 'Tally', 'Google Sheets', 'Gmail and Google Calendar'],
      tools: ['Make free tier', 'Tally', 'Google Sheets', 'Dedicated test Gmail account', 'Google Calendar test calendar', 'Excalidraw or Miro for process maps'],
      scope: {
        startingPoint: 'A fictional tutoring business, five current-state process steps, and ten test enquiry scenarios covering normal and edge cases.',
        boundary: 'One enquiry-to-first-lesson flow with at most eight modules, ten scenarios, one test inbox and one test calendar. No payments, WhatsApp integration, real student data or auto-confirming lessons without tutor approval.',
        completion: 'Both process maps are complete, the scenario handles ten test cases including duplicates and missing fields, records and events are created exactly once, the tutor can review and approve bookings, and the time-saved estimate is calculated from observed manual steps.'
      },
      stack: {
        recommended: ['Make', 'Tally', 'Google Sheets', 'Test Gmail + test Google Calendar'],
        alternatives: ['Zapier with Zaps and Tables', 'n8n self-hosted for more technical control'],
        rationale: 'Make’s visual router and error handlers handle the branching this process needs, and the free operations allowance is enough to test all ten scenarios.'
      },
      prompt: {
        analogy: 'a helper robot that copies form details and sends reminders, while the piano teacher still decides who to accept',
        focus: 'Map before you automate. Design explicitly for duplicates, missing fields and human approval before confirmations.',
        checks: ['Submit the same enquiry twice and confirm only one student row and one welcome email are created.', 'Submit an enquiry with missing or invalid fields and confirm a clear error or exception path instead of a broken record.', 'Run all ten scenarios and verify the test calendar contains only tutor-approved lessons.'],
        safeguard: 'sending emails to real families, connecting a real business calendar or inbox, or charging or collecting payments',
        firstQuestion: 'What fictional service business and lesson type should we automate, and which steps must always stay under human control?',
        next: ['Add an analytics sheet estimating hours saved each month.', 'Explore Agentic AI project 04 to extend automation into ongoing task follow-ups.']
      }
    },
    {
      id: 'software-08',
      title: 'Technical Documentation Portal',
      category: 'Developer Experience',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Create a searchable documentation portal for a small open-source project using docs-as-code, version control and automated deployment.',
      outcome: 'A published docs site with structured navigation, search, diagrams, a contribution guide and passing link and build checks.',
      goal: 'build a clear documentation portal that helps new users succeed quickly and makes contributing a doc change easy for anyone',
      challenge: 'organising content around user tasks and keeping a docs build reliable as pages and links grow',
      careers: ['Technical writer', 'Developer advocate', 'Documentation engineer'],
      intro: {
        simple: 'You will write and structure help documentation for a simple project, build it with a docs framework and publish it as a searchable website.',
        problem: 'Good projects lose users because setup instructions are buried in chat or outdated READMEs, and contributors do not know where to add docs.',
        beneficiaries: 'New users evaluating a project, contributors, maintainers and support teams who answer the same questions repeatedly.',
        create: 'A Docusaurus or MkDocs Material site with quick-start, concepts, how-to guides, reference, a contributing page, diagrams and automated build deployment.'
      },
      eli5: [
        'Imagine buying a new board game. Inside the box is a clear rulebook with a quick start page, a page for each special move and a page for fixing common mistakes.',
        'You are making that rulebook for a small software project, but as a website with a search box.',
        'Each page is written in plain text and saved in the project folder, so updating the rulebook is as easy as editing a page and saving.',
        'Every time someone saves a change, an automatic builder checks that the pages fit together and publishes the new rulebook.'
      ],
      concepts: [
        C('Docs-as-code', 'Writing documentation in Markdown stored in version control alongside the project and built automatically.', 'It brings review, history and deployment to documentation, so docs stay current and changes are traceable.', 'Engineering teams at software companies treat documentation like source code.'),
        C('Diátaxis-style content types', 'Separating tutorials, how-to guides, reference and explanation so each page serves one user need.', 'Readers find answers faster when learning-oriented and lookup-oriented content are not mixed together.', 'Many open-source and commercial documentation sites structure content around these four types.'),
        C('Information architecture', 'Organising navigation, labels, search and page hierarchy around users’ tasks and mental models.', 'Good structure lets a newcomer find the quick start and an experienced user jump straight to reference details.', 'Documentation and product teams use card sorting and task analysis to shape navigation.')
      ],
      technologies: [
        C('Docusaurus or MkDocs Material', 'Static site generators designed for documentation with search, sidebars and versioning.', 'They turn Markdown pages into a fast, searchable portal with minimal configuration.', 'Open-source projects and companies publish docs with Docusaurus, MkDocs and similar tools.'),
        C('Mermaid diagrams', 'Text-based diagram syntax rendered directly in Markdown.', 'It keeps architecture and flow diagrams version-controlled and easy to update.', 'Documentation sites and code hosts render Mermaid diagrams natively.'),
        C('GitHub Pages or Cloudflare Pages', 'Static hosting that builds from the docs repository.', 'It publishes the portal automatically whenever changes are merged.', 'Many documentation portals are deployed to static hosts from CI pipelines.')
      ],
      frameworks: ['Docusaurus or MkDocs Material', 'Markdown', 'Mermaid', 'GitHub Pages or Cloudflare Pages'],
      tools: ['Node.js or Python environment', 'GitHub repository', 'A small sample project to document (or a real one you own)', 'A link checker such as Lychee or markdown-link-check'],
      scope: {
        startingPoint: 'A small real or invented project with five to eight user tasks and known setup steps, plus a fresh repository.',
        boundary: 'One documentation site with 10–14 pages in four sections, one diagram, search and automated deployment. No custom search back end, interactive API explorer, multi-language translations or versioned release branches.',
        completion: 'The portal builds without warnings, search returns relevant pages for five test queries, every internal link resolves, a new user completes the quick start using only the docs, and a contributor can add a page locally following the contribution guide.'
      },
      stack: {
        recommended: ['Docusaurus', 'Mermaid diagrams', 'GitHub Pages or Cloudflare Pages'],
        alternatives: ['MkDocs Material with Python', 'VitePress for a lighter Vue-based docs site'],
        rationale: 'Docusaurus is widely used, handles docs navigation and search well out of the box, and its GitHub Pages deployment is free and simple to automate.'
      },
      prompt: {
        analogy: 'writing a clear rulebook for a new board game, published as a searchable website that rebuilds whenever a page changes',
        focus: 'Write for real user tasks. Every page should belong clearly to a Quick Start, How-to, Reference or Explanation purpose, and every command must be tested.',
        checks: ['Follow your own quick start on a clean environment or trusted tester and fix every missing or wrong step.', 'Run a local build and link check; confirm there are no broken internal links or build warnings.', 'Ask a friend to find the answer to three common questions using only search and navigation, and record how long it takes.'],
        safeguard: 'copying substantial text or images from another project without attribution, publishing unpublished API keys, or documenting commands that modify someone else’s system',
        firstQuestion: 'What small project will the documentation cover, and who is the main user: a complete beginner or an experienced developer?',
        next: ['Add a GitHub Actions workflow that runs link checks on every pull request.', 'Explore Software project 63 to set up an issue tracker for documentation feedback.']
      }
    },
    {
      id: 'software-09',
      title: 'Feedback-to-Roadmap Board',
      category: 'Product Operations',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Build a public feedback board where users submit ideas and upvote existing ones, and connect it to an internal roadmap and weekly triage rhythm.',
      outcome: 'A working feedback and roadmap board with submission, upvoting, status updates and a tested roadmap review flow.',
      goal: 'turn scattered user suggestions into a transparent, prioritised roadmap without letting the loudest voice dominate every decision',
      challenge: 'preventing duplicate ideas and designing a prioritisation view that combines demand with effort and strategy',
      careers: ['Product manager', 'Product operations specialist', 'Community manager'],
      intro: {
        simple: 'You will create a public page where users post ideas, vote on others and see which ideas are planned, in progress or released, while your team triages them internally.',
        problem: 'Feedback arrives through email, chats and social media, so good ideas disappear and users feel ignored because they never see what happened to their suggestion.',
        beneficiaries: 'Student product teams, small SaaS companies and community managers who want transparent, structured input from users.',
        create: 'A Softr or Glide front end backed by Airtable, with a feedback submission form, upvote action, duplicate merge rule, public roadmap statuses and an internal triage view.'
      },
      eli5: [
        'Imagine a suggestion box in your classroom. Anyone can write an idea and put a star on ideas they like too.',
        'Every Friday the class captains read the ideas, combine the same ones and put them on a board: maybe later, we will do it, we are doing it, done.',
        'Everyone can see the board, so nobody wonders whether their idea disappeared.',
        'The captains still decide what is possible, because the idea with the most stars might be too hard or unsafe.'
      ],
      concepts: [
        C('Feedback loops', 'A repeatable cycle where users give input, the team reviews it and communicates what happened next.', 'Closing the loop builds trust and improves the quality of future feedback.', 'Product and community teams publish changelogs and roadmap updates as part of feedback loops.'),
        C('Prioritisation frameworks', 'Structured methods such as effort-impact matrices or RICE scoring that combine demand, value and cost.', 'They make trade-offs visible and reduce bias toward the most recent or loudest request.', 'Product teams use prioritisation scores to compare opportunities in roadmap planning.'),
        C('Upvote integrity', 'Designing voting so one person cannot easily inflate demand and votes reflect real users.', 'A roadmap driven by fake or duplicate votes misallocates effort.', 'Community platforms use authentication, rate limits and duplicate detection to protect voting.')
      ],
      technologies: [
        C('Softr or Glide', 'No-code portal builders that provide lists, forms, user login and actions.', 'They let you publish a public feedback and roadmap board on top of Airtable with minimal setup.', 'Community-led products use Softr and Glide for member portals and feedback boards.'),
        C('Airtable', 'The structured data layer for ideas, votes, users and statuses.', 'It stores feedback, links votes to ideas and powers internal triage views and formulas.', 'Product operations teams often run early feedback and roadmap processes in Airtable.'),
        C('Tally', 'An optional external form builder for longer idea submissions.', 'It gives a clean mobile submission experience that can feed the same Airtable base.', 'Idea submission and feature request forms are commonly built with Tally.')
      ],
      frameworks: ['Softr or Glide', 'Airtable', 'RICE or impact-effort prioritisation'],
      tools: ['Airtable free tier', 'Softr or Glide free plan', 'Tally (optional)', 'Ten synthetic feedback items', 'Three fictional user accounts'],
      scope: {
        startingPoint: 'A fictional product, a set of statuses (Under review, Planned, In progress, Released, Declined) and ten synthetic ideas with varied demand and effort.',
        boundary: 'One public board, one internal triage view and one weekly review. Up to three test users, ten sample ideas and simple duplicate handling. No payments, email marketing, real customers or complex scoring automation.',
        completion: 'Test users can submit an idea and upvote it once, duplicate submissions are merged or flagged, the public board shows statuses and vote counts accurately, the internal view supports ranking by score, and a documented weekly review moves at least three ideas through statuses.'
      },
      stack: {
        recommended: ['Softr for the public board', 'Airtable for ideas and votes', 'Tally for longer submissions'],
        alternatives: ['Glide for a more app-like board', 'Canny or Frill free trials for comparison only'],
        rationale: 'Softr’s ready-made list and user features shorten the build, and keeping raw ideas and votes in Airtable makes prioritisation transparent and testable.'
      },
      prompt: {
        analogy: 'a classroom suggestion box with stars on ideas and a public board that shows what the captains decided',
        focus: 'Transparency without populism: votes inform prioritisation but never decide it alone. Make duplicate handling and status definitions explicit.',
        checks: ['Submit an idea as one test user, upvote it from a second account and confirm the count and voter uniqueness are enforced.', 'Submit the same idea twice and confirm the duplicate rule catches or links it.', 'Walk through the internal triage view and verify statuses, effort and impact combine into the same score as a manual calculation.'],
        safeguard: 'inviting real customers or collecting personal data, connecting a live product’s public roadmap, or promising features that will definitely be built',
        firstQuestion: 'What fictional product is the board for, and who are the two or three user types who will submit feedback?',
        next: ['Add a changelog page and a monthly “you asked, we did” summary.', 'Explore Software project 02 to test demand for the top roadmap idea with a landing page.']
      }
    },
    {
      id: 'software-10',
      title: 'Offline-First Reading List PWA',
      category: 'Progressive Web Apps',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build an installable reading-list web app that saves articles, stores them locally and still works when the connection drops.',
      outcome: 'An installable PWA with add, tag, read and delete features, offline access, an app manifest and a Lighthouse PWA audit.',
      goal: 'create a dependable installable web app that keeps working offline and demonstrates modern browser capabilities with minimal code',
      challenge: 'designing caching and local storage so saved content survives refreshes and updates do not leave users on stale versions',
      careers: ['Front-end developer', 'PWA engineer', 'Product engineer'],
      intro: {
        simple: 'You will build a small web app that saves links and notes, can be installed on a phone like a normal app and keeps working without internet.',
        problem: 'Reading lists live inside browser tabs or proprietary apps, and many simple web tools stop working the moment you go offline.',
        beneficiaries: 'Students commuting or travelling with patchy data, researchers collecting links and developers learning modern web app patterns.',
        create: 'A vanilla JavaScript PWA using a starter template, with LocalStorage or IndexedDB persistence, a service worker cache, an installable manifest and offline tests.'
      },
      eli5: [
        'A PWA is a website that can dress up like a real phone app and sit on your home screen.',
        'You save a link and a note in the app. They are kept in the browser’s own little cupboard, so they are still there when you come back.',
        'A service worker is like a shopkeeper who keeps copies of the app’s pages on the shelf. If the internet is closed, the shop still opens from those copies.',
        'You test by turning off the internet, opening the app and checking you can still read your list.'
      ],
      concepts: [
        C('Progressive Web Apps', 'Websites that meet criteria for installability, reliable loading, responsive design and HTTPS.', 'A PWA gives users an app-like experience without app-store distribution.', 'Companies such as Starbucks and Spotify offer PWAs alongside native apps.'),
        C('Service workers and caching', 'A background script that intercepts network requests and can serve cached assets or data.', 'It enables offline loading, faster repeat visits and controlled updates.', 'Offline-first web apps use service workers to cache the app shell and assets.'),
        C('Client-side persistence', 'Storing data in the browser with LocalStorage, IndexedDB or the Cache API.', 'Users expect saved items to survive refreshes, tabs and offline sessions.', 'PWAs, note apps and email clients store drafts and content locally for resilience.')
      ],
      technologies: [
        C('Vanilla JavaScript and Vite', 'Modern JavaScript with a lightweight development server and build tool.', 'Vite makes development fast and produces an optimised static bundle without a heavy framework.', 'Many small PWAs and static apps are built with Vite and plain JavaScript.'),
        C('Workbox', 'A set of libraries that generate and manage service-worker caching strategies.', 'It prevents subtle cache bugs by providing tested precaching and runtime-cache recipes.', 'Production PWAs commonly use Workbox to precache the app shell.'),
        C('Web App Manifest and Lighthouse', 'A JSON file describing app name, icons and display mode, plus Chrome’s audit tool.', 'They make the app installable and provide measurable evidence for installability and performance.', 'PWA audits in Lighthouse check manifest, service worker and offline behaviour.')
      ],
      frameworks: ['Vanilla JavaScript', 'Vite', 'Workbox', 'Web App Manifest', 'LocalStorage or IndexedDB'],
      tools: ['VS Code', 'Node.js', 'Chrome DevTools Application panel', 'Lighthouse', 'An Android phone or Chrome desktop for install testing'],
      scope: {
        startingPoint: 'A simple starter template with HTML, CSS and JavaScript modules, and a data model for items with title, URL, note, tag and read flag.',
        boundary: 'One app with add, edit, delete, filter by tag, mark as read and search. Offline support for the app shell and saved items, installable on desktop or Android. No article scraping, server sync, user accounts or push notifications.',
        completion: 'Items persist after closing and reopening the browser, the app loads and functions when the network is disabled, Chrome offers install, Lighthouse reports installable with no service-worker errors, and an update to the app shell loads correctly without losing saved items.'
      },
      stack: {
        recommended: ['Vite + Vanilla JavaScript', 'Workbox for service-worker generation', 'LocalStorage for small data or IndexedDB via idb for larger lists'],
        alternatives: ['Plain service worker without Workbox for deeper learning', 'SvelteKit with its PWA tooling for a framework route'],
        rationale: 'Vanilla JavaScript keeps the PWA APIs visible, while Vite and Workbox handle bundling and cache revisioning so the focus stays on product behaviour and offline correctness.'
      },
      prompt: {
        analogy: 'a website dressed as a phone app, with a shopkeeper who keeps copies on the shelf so the shop opens even when the internet is closed',
        focus: 'Offline behaviour must be real and testable status, not a checkbox. Keep the data model small, handle storage errors and never cache secrets.',
        checks: ['Add three items, mark one as read, close and reopen the browser, and confirm everything is unchanged.', 'Open DevTools Network, switch to Offline and reload; confirm the app shell and saved items still work.', 'Run Lighthouse in incognito, check the installability audit and install the app in Chrome or on an Android phone.'],
        safeguard: 'requesting notification or location permissions, caching third-party pages you do not control, or asking users to save private links on a shared computer',
        firstQuestion: 'What reading or link-saving problem do you personally want this app to solve, and which browser will you use for offline testing?',
        next: ['Add optional export and import of saved items as JSON.', 'Explore Cloud Computing project 01 to deploy the PWA on a global CDN.']
      }
    }
  ]);
})();
