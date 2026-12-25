/* Department 05 — Cloud Computing & Infrastructure */
(function () {
  'use strict';
  window.HundredProjects.addProjects('cloud', [
    {
      id: 'cloud-01',
      title: 'Static Portfolio on a Global CDN',
      category: 'Static Hosting',
      difficulty: 'Beginner',
      duration: '3–5 hrs',
      statement: 'Deploy a static website through a Git-connected global content delivery network and document how requests travel from browser to edge.',
      outcome: 'A live HTTPS site on Cloudflare Pages or GitHub Pages, with an architecture diagram, DNS note and cache verification evidence.',
      goal: 'deploy a static site through a modern CDN workflow and explain how Git, build, edge caching and HTTPS fit together',
      challenge: 'configuring build settings, custom domains and caching correctly so every deploy is predictable and fast',
      careers: ['Cloud support engineer', 'DevOps associate', 'Front-end developer'],
      intro: {
        simple: 'You will host a simple website on a global content delivery network connected to a Git repository, then explain and test how it is delivered.',
        problem: 'Sites hosted on a single computer can be slow, insecure or unavailable, while modern static hosting makes global delivery almost free.',
        beneficiaries: 'Students publishing portfolios, clubs launching event pages and small businesses that need a reliable low-cost web presence.',
        create: 'A Git repository with a small static site, a Cloudflare Pages or GitHub Pages deployment, a custom domain or platform subdomain, and a one-page architecture and testing note.'
      },
      eli5: [
        'Imagine a lemonade recipe that lots of shops around the world can keep on their shelf. When someone asks for it, they get it from the nearest shop, not from your kitchen.',
        'Your website files are the recipe. The delivery network copies them to many computers around the world. Those computers are called edge servers.',
        'When you change the recipe and save it, the shops get the new version automatically.',
        'You test that the shop is open, that the lock is safe and that the right version is on the shelf.'
      ],
      concepts: [
        C('Content delivery networks', 'Geographically distributed servers that cache and serve content from locations close to users.', 'They reduce latency and absorb traffic spikes without you running a server.', 'Streaming platforms, online shops and news sites serve assets through CDNs.'),
        C('Git-based deployment', 'Connecting a repository so every push builds and publishes the site automatically.', 'It creates a repeatable release history where every live version maps to a commit.', 'Modern front-end teams deploy preview and production builds from Git providers.'),
        C('HTTPS and DNS', 'Domain name records that point a readable address to a host, secured with TLS certificates.', 'HTTPS protects visitors and is expected by browsers and search engines, while DNS connects your name to the service.', 'Every secure website depends on DNS resolution and TLS certificates.')
      ],
      technologies: [
        C('Cloudflare Pages or GitHub Pages', 'Static hosting services that build and serve sites from Git repositories.', 'They provide free HTTPS, global distribution, deploy previews and rollbacks out of the box.', 'Thousands of documentation sites, portfolios and marketing pages run on these platforms.'),
        C('Git and GitHub', 'Version control and collaboration tools that track every change to your files.', 'They act as the source of truth that triggers each deployment and preserves history.', 'Software teams of every size use Git to manage code changes.')
      ],
      frameworks: ['Cloudflare Pages', 'GitHub Pages', 'GitHub Actions (optional build)', 'HTML5'],
      tools: ['GitHub', 'Cloudflare Pages or GitHub Pages', 'Chrome DevTools Network panel', 'draw.io or Excalidraw for the architecture diagram'],
      scope: {
        startingPoint: 'A small static site of three pages and a GitHub repository, or a starter template you can explain.',
        boundary: 'One static site, one production deployment and one architecture diagram. No server-side code, databases, paid custom domain or analytics platform.',
        completion: 'The live URL loads over HTTPS, Network tools show the HTML and assets served from the CDN with cache headers, a second deploy updates the live site from a new commit, and the diagram correctly shows browser, DNS, CDN and origin repository.'
      },
      stack: {
        recommended: ['Cloudflare Pages', 'GitHub repository', 'Excalidraw for diagramming'],
        alternatives: ['GitHub Pages with GitHub Actions', 'Netlify with drag-and-drop or Git deploys'],
        rationale: 'Cloudflare Pages offers fast global delivery, free HTTPS and clear deployment logs without requiring a credit card for a static site.'
      },
      prompt: {
        analogy: 'a lemonade recipe copied to neighbourhood shops around the world so customers always get it from the closest shelf',
        focus: 'Understanding beats clicking deploy. Be able to explain every request hop and every build setting in your own words.',
        checks: ['Open DevTools Network and confirm the document is served over HTTPS with a cache status header.', 'Push a visible text change to the repository, confirm the deployment triggers and the live page updates.', 'Ask a friend to open the URL on mobile data and report whether it loads correctly.'],
        safeguard: 'buying a domain, changing production DNS for a domain you do not own, or publishing content that belongs to someone else',
        firstQuestion: 'Which static site will we deploy, and which platform do you want to learn: Cloudflare Pages or GitHub Pages?',
        next: ['Add a custom domain and explain DNS records and certificate issuance.', 'Explore Cloud Computing project 47 to add automated tests and preview deployments.']
      }
    },
    {
      id: 'cloud-02',
      title: 'Containerised To-Do App Deployment',
      category: 'Containers & PaaS',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Package an open-source to-do application in Docker, connect it to a managed PostgreSQL database and deploy it to a public platform.',
      outcome: 'A running to-do app at a public URL with persistent database records, health checks and a clear deployment and rollback guide.',
      goal: 'containerise and deploy a real web application with a managed database and explain how configuration, networking and persistence work',
      challenge: 'separating build-time and runtime configuration while keeping secrets out of the image and data safe across redeploys',
      careers: ['DevOps engineer', 'Platform engineer', 'Backend developer'],
      intro: {
        simple: 'You will take an existing to-do app, put it inside a Docker container and deploy it with a hosted database so tasks survive restarts.',
        problem: 'Applications that only run on the developer’s laptop are hard to share and break easily when moved to a server.',
        beneficiaries: 'Student teams shipping prototypes, startups launching first products and developers learning production deployment.',
        create: 'A Dockerfile and environment template, a deployed container on Render or Railway, a managed Postgres database from Neon or Supabase and a deployment runbook.'
      },
      eli5: [
        'Imagine packing a school project into a lunchbox. The lunchbox has everything the project needs to work, so it works the same in any classroom.',
        'The lunchbox is called a container. Inside are the app and the tools it needs to run.',
        'The app needs a notebook to remember your tasks. That notebook lives outside the lunchbox so it does not disappear when the lunchbox is replaced.',
        'You open the lunchbox on an internet computer, test adding a task, restart the app and check that the task is still there.'
      ],
      concepts: [
        C('Containers', 'Lightweight packages that bundle an application with its libraries and runtime settings.', 'They make an app run consistently on your laptop, a teammate’s machine and a cloud platform.', 'Nearly all modern web services are shipped as container images.'),
        C('Environment configuration', 'Supplying settings such as database URLs and API keys through environment variables at runtime.', 'It separates secrets and environment-specific values from the image, so one build can run in different places safely.', 'Cloud platforms inject database credentials and feature flags through environment variables.'),
        C('Persistence and health checks', 'Storing data outside the container and exposing an endpoint that reports whether the app is ready.', 'Containers can be replaced at any time, so data must live in a managed database and platforms need to know the app is healthy.', 'Load balancers and orchestrators route traffic only to instances that pass health checks.')
      ],
      technologies: [
        C('Docker', 'A tool for building and running container images from a Dockerfile.', 'It creates a reproducible artifact that the hosting platform can deploy identically each time.', 'Development and operations teams use Docker for local development, CI and production images.'),
        C('Render or Railway', 'Platform-as-a-service providers that build and run containers from a Git repository.', 'They handle HTTPS, scaling, logs and redeploys so you can focus on the app and database connection.', 'Startups and small teams deploy web services and background workers on these platforms.'),
        C('Neon or Supabase Postgres', 'Managed PostgreSQL services with free tiers and connection strings.', 'They keep data safe and available even when the app container restarts or redeploys.', 'Managed databases are standard for production apps that do not want to operate database servers.')
      ],
      frameworks: ['Docker', 'Render or Railway', 'Neon or Supabase Postgres', 'A small open-source to-do app template'],
      tools: ['Docker Desktop or Docker Engine', 'GitHub', 'Render or Railway account', 'Neon or Supabase account', 'A to-do app chosen from an open-source template'],
      scope: {
        startingPoint: 'A small open-source to-do app that reads its database connection from an environment variable, and a free account on a PaaS and database provider.',
        boundary: 'One web container, one managed Postgres database and one public environment. No custom domain, background job queue, autoscaling policy or user authentication redesign.',
        completion: 'The app is reachable over HTTPS, tasks created in two separate browser sessions persist after a forced redeploy, secrets are not present in the repository image, and the rollback guide lets you redeploy the previous image successfully.'
      },
      stack: {
        recommended: ['Docker', 'Render web service', 'Neon Postgres', 'GitHub for source and deployment triggers'],
        alternatives: ['Railway with its built-in Postgres', 'Fly.io containers with Supabase database'],
        rationale: 'Render’s free web service and Neon’s free Postgres tier keep the project free while exposing real container, environment variable and database networking concepts.'
      },
      prompt: {
        analogy: 'a packed lunchbox that works in any classroom, with a separate notebook that remembers your tasks when the lunchbox is swapped',
        focus: 'Keep the container small and reproducible, keep secrets out of Git, and prove persistence through a real redeploy rather than assuming it works.',
        checks: ['Create a task, trigger a manual redeploy, then reload and confirm the task still exists.', 'Inspect the image history and repository to confirm no database URL or secret is baked in.', 'Stop or redeploy the app with an invalid environment variable in a staging copy and document the failure and rollback path.'],
        safeguard: 'using paid plan resources, storing secrets in the repository, or connecting a database that contains real user data',
        firstQuestion: 'Which open-source to-do app or starter template do you want to deploy, and how comfortable are you with the command line?',
        next: ['Add automated container builds and tests with GitHub Actions.', 'Explore Cloud Computing project 50 to run the same app on Kubernetes.']
      }
    },
    {
      id: 'cloud-03',
      title: 'Serverless Thumbnail Pipeline',
      category: 'Serverless & Event-Driven',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build an event-driven pipeline where uploading an image to object storage automatically creates and stores two resized thumbnail versions.',
      outcome: 'A working cloud pipeline that handles valid and invalid uploads, logs each run, and includes an architecture diagram and cost estimate.',
      goal: 'connect storage events to serverless compute so image processing happens automatically without managing a server',
      challenge: 'handling retries, corrupt files and dependency packaging while keeping permissions narrow and costs near zero',
      careers: ['Cloud engineer', 'Serverless developer', 'Site reliability engineer'],
      intro: {
        simple: 'You will set up a storage bucket where images arrive, and a serverless function that wakes up whenever a new image is uploaded, creates small and medium versions, and saves them in another bucket.',
        problem: 'Running a server just to resize images wastes money when uploads arrive unpredictably, and slow image processing blocks the user experience.',
        beneficiaries: 'Media startups, e-commerce catalogues, photographers and developers learning event-driven cloud design.',
        create: 'Two object-storage buckets or prefixes, an AWS Lambda function (or equivalent), an event trigger, logging and a test log covering at least ten uploads including invalid files.'
      },
      eli5: [
        'Imagine a mailbox for pictures. Whenever a new picture drops into the mailbox, a little helper wakes up.',
        'The helper makes two smaller copies of the picture, like a pocket-size and a poster-size photo, and puts them in another box.',
        'Then the helper goes back to sleep. You only use helper time when a picture actually arrives.',
        'You test the helper with normal pictures, a broken file and a giant picture, and you check its diary to see what it did.'
      ],
      concepts: [
        C('Event-driven architecture', 'Systems that react to events such as an object being created rather than polling continuously.', 'They scale automatically with load and remove idle server costs.', 'Order processing, file scanning and notification systems commonly use event triggers.'),
        C('Serverless functions', 'Short-lived managed compute that runs code in response to events and scales per request.', 'You pay only while code runs and the cloud handles servers, patching and scaling.', 'APIs, scheduled jobs and image or document processing widely use serverless functions.'),
        C('Least privilege', 'Giving each component only the permissions it needs and nothing more.', 'If a function is compromised, narrow permissions limit what it can read, write or delete.', 'Security teams apply least-privilege roles to cloud functions and service accounts.')
      ],
      technologies: [
        C('AWS S3 or Cloudflare R2', 'Object storage for uploading and serving files with event notifications.', 'It provides durable storage, triggers and a natural place to keep originals and derivatives.', 'Web applications store user uploads, backups and static assets in object storage.'),
        C('AWS Lambda or Cloudflare Workers', 'Serverless compute that runs code when an event fires.', 'It executes resizing logic on demand without a permanently running server.', 'Serverless functions power image processing, webhooks and API endpoints.'),
        C('Sharp image library', 'A fast Node.js library for resizing, cropping and converting images.', 'It performs the actual thumbnail work inside the function and supports many formats.', 'Image CDNs and content platforms use Sharp or similar libraries for transformations.')
      ],
      frameworks: ['AWS S3 + Lambda + CloudWatch', 'Sharp', 'AWS SAM or Serverless Framework (optional)'],
      tools: ['AWS account with free-tier budget alarm or LocalStack for local testing', 'VS Code', 'AWS CLI', 'Excalidraw for architecture diagram', '10 test images including corrupt files'],
      scope: {
        startingPoint: 'An AWS account with a strict zero-spend budget alert, or a LocalStack setup, and a simple Lambda template configured for Node.js.',
        boundary: 'One source bucket or prefix, one destination prefix, one function producing two sizes, logs and a cost note. No web front end, image recognition, CDN distribution or storage of public personal photos.',
        completion: 'Ten test uploads produce correct 200 px and 800 px outputs for valid images, corrupt and oversized files fail gracefully with logged reasons, CloudWatch shows invocation and error metrics, and the cost estimate for 1,000 monthly images is documented.'
      },
      stack: {
        recommended: ['Amazon S3', 'AWS Lambda (Node.js + Sharp)', 'CloudWatch Logs', 'AWS Budgets alert'],
        alternatives: ['Cloudflare R2 + Workers with an image-resizing binding', 'Supabase Storage + Edge Functions'],
        rationale: 'S3 and Lambda are the canonical event-driven pairing and teach IAM, triggers, logs and packaging skills that transfer across cloud providers.'
      },
      prompt: {
        analogy: 'a helper who wakes up whenever a picture lands in a mailbox, makes smaller copies and goes back to sleep',
        focus: 'Guard the wallet and the permissions: set a budget alarm first, keep IAM roles narrow and never use a personal or public bucket of real photos.',
        checks: ['Upload ten images covering PNG, JPEG, a tiny image, a large image, a corrupt file and a non-image file, then verify outputs and logs for each.', 'Check IAM policies to confirm the function can read only the source prefix and write only the destination prefix.', 'Review the budget alarm and calculate monthly cost for 1,000 images from current AWS pricing.'],
        safeguard: 'creating paid resources without a budget alarm, loosening bucket permissions to public, or uploading images of other people',
        firstQuestion: 'Do you have an AWS account with a budget alert available, or should we use LocalStack to practise the pipeline safely first?',
        next: ['Store image metadata in DynamoDB and expose a listing API.', 'Explore Cloud Computing project 49 to add lifecycle rules for long-term file storage.']
      }
    },
    {
      id: 'cloud-04',
      title: 'Cloud Cost Detective Dashboard',
      category: 'FinOps',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Analyse a sample cloud billing export to find untagged resources, idle services and surprising cost spikes, then propose savings actions.',
      outcome: 'A cost dashboard with daily trends, service breakdown, tag coverage and three prioritised savings recommendations with estimated impact.',
      goal: 'investigate cloud spending data to explain where money goes and recommend realistic cost reductions without harming reliability',
      challenge: 'distinguishing genuine waste from necessary spend using incomplete billing and tagging data',
      careers: ['FinOps analyst', 'Cloud operations analyst', 'Technology consultant'],
      intro: {
        simple: 'You will take a realistic cloud billing file, clean it, build a dashboard that reveals spending patterns and write recommendations for reducing waste.',
        problem: 'Cloud bills grow quietly as teams launch resources and forget to tag or clean them up, and finance only sees one large monthly invoice.',
        beneficiaries: 'Startups, IT managers, finance business partners and engineers who need to justify cloud spending.',
        create: 'A cleaned billing dataset, a Looker Studio or Power BI dashboard with at least four views, a tag hygiene summary and a one-page cost optimisation brief.'
      },
      eli5: [
        'Imagine your class has a shared money box for art supplies. Every time someone takes a brush, paint or paper, it costs a little money.',
        'At the end of the month the box is empty, and nobody knows who used what.',
        'You look at the list of purchases and put coloured stickers on them: art club, science project, or not sure.',
        'Then you can see which projects cost the most and where money is being wasted, like paint left open to dry.'
      ],
      concepts: [
        C('Cloud cost allocation', 'Assigning shared cloud spending to teams, projects or environments using accounts, cost centres and tags.', 'You cannot manage or reduce costs you cannot attribute to an owner.', 'Finance and platform teams build showback and chargeback reports from allocated costs.'),
        C('Tagging and labelling', 'Applying consistent key-value metadata such as owner, environment and cost-centre to resources.', 'Tags make it possible to filter bills, enforce budgets and find orphaned resources.', 'Governance teams require tags before resources can be deployed in many enterprises.'),
        C('Unit economics', 'Measuring cost per meaningful unit such as per active user, per order or per 1,000 requests.', 'A bill can rise while unit cost falls, which changes whether growth is healthy or wasteful.', 'SaaS leaders track cost per customer and gross margin alongside total spend.')
      ],
      technologies: [
        C('AWS Cost and Usage Report or a curated sample billing export', 'Granular line items showing service, usage, cost, account and tags per period.', 'They provide the raw evidence for identifying spikes, idle resources and untagged spending.', 'FinOps teams load cost and usage reports into warehouses and dashboards for analysis.'),
        C('Google Sheets or Power Query', 'Tools for cleaning billing rows and building pivot summaries.', 'They make it easy to group by service, tag and day before visualising.', 'Analysts frequently prototype cost analysis in spreadsheets before automating it.'),
        C('Looker Studio or Power BI', 'Dashboarding tools for cost trends, breakdowns and KPI cards.', 'They turn billing exports into an understandable cockpit for technical and finance stakeholders.', 'Companies publish cloud cost dashboards to engineering and finance leaders monthly.')
      ],
      frameworks: ['FinOps Foundation framework', 'Looker Studio or Power BI', 'AWS Cost and Usage Report format'],
      tools: ['A public sample billing CSV or a synthetic dataset provided by your mentor', 'Google Sheets or Power Query', 'Looker Studio or Power BI Desktop', 'Google Docs for the savings brief'],
      scope: {
        startingPoint: 'A sample or synthetic cloud billing dataset covering at least two months, three services and a mix of tagged and untagged resources.',
        boundary: 'One dataset, four dashboard views and three recommendations. No real cloud account changes, reserved-instance purchasing advice beyond estimates or automated cost-cutting scripts.',
        completion: 'Dashboard totals reconcile with the source CSV, every chart answers a stated cost question, tag coverage is calculated, and each of the three recommendations names the evidence, estimated monthly saving and possible reliability risk.'
      },
      stack: {
        recommended: ['Sample billing CSV', 'Google Sheets for cleaning and pivots', 'Looker Studio for the dashboard', 'Google Docs for the brief'],
        alternatives: ['Power BI Desktop with Power Query', 'Python + pandas + Plotly Dash for a coding-first approach'],
        rationale: 'The workflow mirrors a real FinOps investigation while using safe sample data, so you can practise judgment and communication without risking a live bill.'
      },
      prompt: {
        analogy: 'sorting a shared art-supply money box into labelled piles to find waste and unexplained spending',
        focus: 'Never recommend cutting costs blindly. Every saving must cite evidence, estimate impact and state the reliability or performance trade-off.',
        checks: ['Sum the raw CSV cost column and confirm it matches every dashboard total.', 'Recompute tag coverage using counts and by cost, then explain the difference.', 'Pick the top three cost lines and explain whether each is waste, necessary spend or uncertain given the data.'],
        safeguard: 'connecting a real company billing account, taking actions in a live cloud console, or presenting estimates as guaranteed savings',
        firstQuestion: 'Which billing dataset do you have access to, and what decision should the dashboard help a cloud owner make?',
        next: ['Set up a real budget alert on a personal cloud sandbox with a tiny spend cap.', 'Explore Enterprise Technology to connect cloud cost data with service management reporting.']
      }
    },
    {
      id: 'cloud-05',
      title: 'Uptime & Status Page Monitor',
      category: 'Reliability',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Set up external uptime monitoring and a public status page for three demo endpoints, then practise a simulated incident from alert to resolution.',
      outcome: 'A live status page, configured checks for three endpoints and an incident timeline with screenshots proving alert and recovery flow.',
      goal: 'build a simple reliability watchtower that detects downtime quickly and communicates service status honestly during an incident',
      challenge: 'configuring meaningful checks and alert routing without flooding the on-call person with false alarms',
      careers: ['Site reliability engineer', 'Support operations analyst', 'Cloud administrator'],
      intro: {
        simple: 'You will monitor three web addresses, receive an alert when one stops working and keep a public page that shows whether each service is up.',
        problem: 'Services often go down silently, and users lose trust when there is no clear place to check whether a problem is known and being fixed.',
        beneficiaries: 'Student project teams, small SaaS products and support staff who need to answer the question: is it just me?',
        create: 'A monitoring setup in UptimeRobot or Better Stack, a hosted status page, an alert destination, a maintenance-window policy and a simulated incident report.'
      },
      eli5: [
        'Imagine a guard who walks past three classroom doors every few minutes and checks that each one opens.',
        'If a door is stuck, the guard sends a message to the caretaker straight away.',
        'There is also a noticeboard in the corridor that shows green ticks or a red warning, so everyone knows what is happening.',
        'You pretend one door is stuck and write down the whole story: what happened, when the guard noticed and how it was fixed.'
      ],
      concepts: [
        C('Synthetic monitoring', 'External checks that request a URL from outside your network on a schedule and record availability and response time.', 'They approximate what real users experience and catch problems that internal health checks miss.', 'Reliability teams monitor login pages, APIs and checkout flows with synthetic checks from multiple regions.'),
        C('Alert routing', 'Sending notifications to the right channel with the right urgency and deduplication.', 'An alert nobody sees is useless, while alerts sent everywhere cause fatigue.', 'Incident tools escalate from chat to phone based on severity and on-call schedules.'),
        C('Status communication', 'Telling users what is affected, what they can expect and when the next update will come.', 'Honest, timely updates preserve trust even when the service itself is degraded.', 'Status pages from cloud providers and SaaS companies are the public face of incident response.')
      ],
      technologies: [
        C('UptimeRobot or Better Stack', 'Hosted monitoring services that check HTTP endpoints, keywords and response times from multiple locations.', 'They provide reliable external checks, alerting and status pages with free tiers.', 'Engineering teams use them as an independent view of service availability.'),
        C('Status page hosting', 'A lightweight public webpage showing component status and incident history.', 'It gives users one authoritative place for updates instead of scattered social posts.', 'Most SaaS companies link a public status page from their help centre.'),
        C('Email, Slack or SMS alerts', 'Notification channels that deliver downtime and recovery events to the responsible person.', 'They determine how quickly a human responds and how recovery is confirmed.', 'On-call engineers receive paging and chat alerts through these channels.')
      ],
      frameworks: ['UptimeRobot or Better Stack', 'Statuspage or hosted status page', 'Incident response checklist'],
      tools: ['UptimeRobot or Better Stack free tier', 'Three demo endpoints (for example httpbin or your own static pages)', 'Slack or email alerts', 'Google Docs for the incident timeline'],
      scope: {
        startingPoint: 'Three controlled endpoints you own or public test endpoints, plus a notification channel you can access.',
        boundary: 'Three uptime checks, one alert destination, one public status page and one simulated incident. No real customer traffic, paging contracts or security penetration testing.',
        completion: 'Checks run at least every five minutes from two regions, a simulated failure triggers one alert within the chosen interval and a recovery notice, the status page displays accurate component states, and the incident timeline has timestamps for detection, acknowledgement, update and resolution.'
      },
      stack: {
        recommended: ['UptimeRobot free tier', 'A hosted status page', 'Email or Slack alerts', 'Google Docs incident timeline'],
        alternatives: ['Better Stack free tier with status page', 'Uptime Kuma self-hosted on a small VM for a more technical route'],
        rationale: 'Hosted monitoring gives an outside-in view even if your own infrastructure is down, and the free tiers are enough to practise the complete detect-communicate-resolve loop.'
      },
      prompt: {
        analogy: 'a guard checking three classroom doors and a corridor noticeboard that tells everyone what is happening',
        focus: 'Practise honest communication and clean alerting. Do not claim an incident was real; label simulation steps clearly.',
        checks: ['Simulate downtime by pausing one endpoint and confirm the alert and recovery notifications both arrive with correct timestamps.', 'Check the status page on a phone while logged out and confirm component states match reality.', 'Review the incident timeline and verify every stage has a time, an action and a responsible role.'],
        safeguard: 'monitoring endpoints you do not own at aggressive intervals, sending test alerts to shared company channels, or publishing a real status page for a service you do not operate',
        firstQuestion: 'Which three endpoints will you monitor, and where should a downtime alert reach you within five minutes?',
        next: ['Add a response-time chart and set a slow-response alert.', 'Explore Cloud Computing project 47 to prevent broken deploys from reaching production.']
      }
    },
    {
      id: 'cloud-06',
      title: 'Infrastructure as Code Starter',
      category: 'Infrastructure as Code',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Define a small cloud environment in Terraform, deploy it safely with plan and apply, then destroy it without leaving orphaned resources.',
      outcome: 'A reusable Terraform project that provisions storage and a NoSQL table, with plan/apply/destroy evidence and a state-safety guide.',
      goal: 'describe cloud infrastructure in version-controlled code so environments can be reviewed, recreated and removed predictably',
      challenge: 'understanding Terraform state, provider configuration and resource dependencies so changes never surprise you',
      careers: ['Platform engineer', 'DevOps engineer', 'Cloud automation consultant'],
      intro: {
        simple: 'Instead of clicking around a cloud console, you will write a file that describes the resources you want and let Terraform create, update and delete them.',
        problem: 'Manual cloud setup is hard to reproduce, easy to misconfigure and invisible to teammates during review.',
        beneficiaries: 'Development teams, platform engineers and organisations that need consistent test and production environments.',
        create: 'A Terraform project with variables, outputs and at least three resources, plus saved plan, apply and destroy logs and a README explaining state and safety.'
      },
      eli5: [
        'Imagine giving a builder a clear list: one shelf, two boxes and a label with your name on each.',
        'The builder reads your list, tells you exactly what they will build, and only starts after you say yes.',
        'If you change the list later, the builder compares it with what already exists and changes only what is different.',
        'When you are finished, you give the builder a clean-up instruction, and they remove exactly the things on your list.'
      ],
      concepts: [
        C('Declarative infrastructure', 'Describing the desired end state of resources while a tool works out the actions needed to reach it.', 'It makes infrastructure reviewable like code and repeatable across environments.', 'Cloud teams provision networks, databases and permissions through Terraform or similar tools.'),
        C('Terraform state', 'A file mapping your configuration to real resources and storing their attributes.', 'State lets Terraform know what exists, plan accurate changes and avoid duplicate resources.', 'Remote state with locking is standard in team environments to prevent conflicting changes.'),
        C('Plan before apply', 'Generating and reviewing a preview of changes before modifying real infrastructure.', 'It catches accidental deletions or replacements before they cause outages or cost surprises.', 'Change management processes for production infrastructure require reviewed plans.')
      ],
      technologies: [
        C('Terraform', 'An infrastructure-as-code tool that provisions resources across many cloud providers using HCL.', 'It is the most widely used declarative tool for cloud infrastructure and has strong provider documentation.', 'Companies of all sizes use Terraform or OpenTofu to manage cloud resources.'),
        C('LocalStack or an AWS free-tier sandbox', 'A local emulator or a tightly budgeted cloud account for practising AWS APIs.', 'It lets you test real Terraform AWS resources safely and at little or no cost.', 'Developers use LocalStack for local cloud testing and sandboxes for safe experimentation.'),
        C('AWS provider for Terraform', 'The plugin that translates Terraform configuration into AWS API calls.', 'It supplies documented resources such as S3 buckets and DynamoDB tables, plus data sources and outputs.', 'Most Terraform projects configure at least one cloud provider.')
      ],
      frameworks: ['Terraform', 'AWS provider (S3, DynamoDB)', 'LocalStack or AWS free tier', 'Git'],
      tools: ['Terraform CLI', 'LocalStack or AWS sandbox account with budget alarm', 'VS Code with HCL syntax', 'GitHub repository'],
      scope: {
        startingPoint: 'Terraform installed locally and either LocalStack running or an AWS sandbox account with an administrator-prepared budget alarm.',
        boundary: 'One environment with at least three resources (for example an S3 bucket, a DynamoDB table and an IAM policy or random suffix), variables, outputs and local state. No shared production account, remote backend, VPC networking or multi-region setup.',
        completion: 'terraform fmt and validate pass, a saved plan shows only the intended resources, apply creates them successfully, changing one variable shows a targeted update plan, and destroy removes every created resource with none left in the console or LocalStack.'
      },
      stack: {
        recommended: ['Terraform', 'AWS provider', 'LocalStack for zero-cost practice'],
        alternatives: ['AWS free-tier sandbox with budget alarm', 'OpenTofu as an open-source Terraform-compatible alternative'],
        rationale: 'LocalStack avoids surprise cloud charges while preserving real Terraform workflows; the configuration remains compatible with a later AWS sandbox deployment.'
      },
      prompt: {
        analogy: 'giving a builder a precise list, reviewing their plan before work starts and giving a clean-up instruction at the end',
        focus: 'State and safety are the lessons. Never apply without reviewing the plan, never commit state files with secrets, and always destroy practice resources.',
        checks: ['Run terraform validate and terraform plan, confirm the plan contains exactly the intended resources, then apply.', 'Change one variable or tag and verify the second plan updates only that attribute.', 'Run terraform destroy and confirm the resource list is empty; optionally run a fresh plan and confirm no changes are proposed.'],
        safeguard: 'applying to an account or region containing real workloads, creating paid resources without a budget alarm, or storing real credentials in configuration files',
        firstQuestion: 'Should we practise with LocalStack first, or do you have an isolated AWS sandbox with a budget alarm ready?',
        next: ['Move state to a remote backend with locking.', 'Explore Cloud Computing project 47 to run terraform plan automatically on pull requests.']
      }
    },
    {
      id: 'cloud-07',
      title: 'CI/CD Pipeline for a Static Site',
      category: 'CI/CD',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Create an automated pipeline that tests every change to a static site, deploys a preview per pull request and ships main to production.',
      outcome: 'A working GitHub Actions workflow with green and red test runs, preview deployment evidence and a documented rollback step.',
      goal: 'automate testing and deployment so every change is verified before it reaches users and every release can be traced or reversed',
      challenge: 'designing pipeline stages and secrets so failures are caught early and broken code never reaches production',
      careers: ['DevOps engineer', 'Release engineer', 'QA automation analyst'],
      intro: {
        simple: 'You will configure an automated assembly line for a website: each change is checked, previewed and, if all checks pass, published.',
        problem: 'Manual uploads are easy to forget or break, and without automated checks small typos or broken links reach the live site.',
        beneficiaries: 'Student teams, web agencies and developers who want confidence that every deploy is tested and reversible.',
        create: 'A GitHub repository with a static site, a GitHub Actions workflow containing lint or validation checks, a build job, preview deployment and production deployment to Cloudflare Pages or Netlify.'
      },
      eli5: [
        'Imagine a school newsletter that goes through three helpers before it is printed.',
        'The first helper checks spelling, the second prints a small test copy and the third only prints all copies if both earlier helpers say yes.',
        'If the spelling helper finds a mistake, printing stops. You fix it and the line starts again.',
        'If the final copies have a problem, you keep the old copies from yesterday and replace the new ones with a quick switch.'
      ],
      concepts: [
        C('Continuous integration', 'Automatically building and testing every code change in a shared pipeline.', 'It catches conflicts and regressions early, when they are cheap to fix.', 'Development teams run unit, lint and security checks on every pull request.'),
        C('Preview environments', 'Temporary deployments that show a pull request’s changes before merging.', 'Reviewers can test the actual change instead of imagining it from a diff.', 'Modern hosting platforms create preview URLs for documentation and marketing changes.'),
        C('Rollback and deployment history', 'Keeping previous releases accessible so a faulty deploy can be reversed quickly.', 'Fast recovery limits user impact when a defect slips through automated checks.', 'Release teams use immutable deployments and version history for instant rollbacks.')
      ],
      technologies: [
        C('GitHub Actions', 'A CI/CD service that runs workflows in response to repository events such as pushes and pull requests.', 'It provides hosted runners, secrets management, matrix jobs and deployment integrations.', 'Open-source projects and companies automate tests, builds and releases with GitHub Actions.'),
        C('Cloudflare Pages or Netlify', 'Hosting platforms that integrate with Git providers and create preview and production deployments.', 'They handle build execution, preview URLs, HTTPS and rollbacks without server administration.', 'Front-end teams ship static and Jamstack sites through these platforms.'),
        C('HTML validation and link checking tools', 'Automated utilities that detect invalid markup, broken internal links and missing assets.', 'They make content quality measurable in the pipeline rather than relying on manual review.', 'Publishers and documentation teams run these checks before every release.')
      ],
      frameworks: ['GitHub Actions', 'Cloudflare Pages or Netlify', 'HTMLHint or html-validate', 'Lychee or a Node link checker'],
      tools: ['GitHub repository', 'GitHub Actions', 'Cloudflare Pages or Netlify account', 'A small static site with at least five internal links'],
      scope: {
        startingPoint: 'A static site repository with a main branch, a small set of pages and at least three deliberate errors you can use to test failures.',
        boundary: 'One workflow triggered by pull requests and pushes to main, two validation checks, preview deployment and production deployment. No custom runners, Kubernetes, database migrations or paid plan.',
        completion: 'A pull request with a broken link or invalid HTML shows a failed required check, fixing it produces a green run and preview URL, merging to main deploys production, and a documented rollback restores the previous live version.'
      },
      stack: {
        recommended: ['GitHub Actions', 'Cloudflare Pages', 'html-validate + Lychee link checks'],
        alternatives: ['Netlify with its preview builds and GitHub checks', 'GitLab CI/CD with GitLab Pages'],
        rationale: 'GitHub Actions exposes every pipeline stage and secret clearly, while Cloudflare Pages integrates cleanly with pull requests and offers instant rollbacks.'
      },
      prompt: {
        analogy: 'a newsletter assembly line where a spelling helper, a test-copy helper and a printer each approve before the full run',
        focus: 'A pipeline is only trustworthy if you have watched it fail. Test both red and green paths and never print secrets in logs.',
        checks: ['Open a pull request with a broken link and confirm the check fails and deployment is blocked.', 'Fix the issue and confirm the same pull request deploys a working preview URL and turns green.', 'Merge, verify main deploys, then use deployment history to roll back and confirm the previous version is live.'],
        safeguard: 'adding deployment secrets you do not own, changing branch protection for shared repositories, or deploying to a production site used by real people without permission',
        firstQuestion: 'Which static site and hosting platform should we use, and which checks matter most for its content?',
        next: ['Add a scheduled Lighthouse performance check to every pull request.', 'Explore Cloud Computing project 46 to add a Terraform plan stage to the pipeline.']
      }
    },
    {
      id: 'cloud-08',
      title: 'Three-Tier Notes App on Cloud VMs',
      category: 'Cloud Architecture',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Deploy a small notes application across three logical tiers: a web reverse proxy, an application container and a managed database.',
      outcome: 'A working notes app reachable through a hardened reverse proxy, backed by a managed database, with an architecture diagram and backup test.',
      goal: 'assemble a secure three-tier application in the cloud and explain how traffic, configuration and backups flow between layers',
      challenge: 'configuring networking, TLS and private database access correctly while keeping the app portable and reproducible',
      careers: ['Cloud solutions architect', 'DevOps engineer', 'Systems administrator'],
      intro: {
        simple: 'You will place a secure web server in front of a notes app running in a container, and store all notes in a separate managed database. Then you will test access, backups and recovery.',
        problem: 'Putting everything on one loosely configured server is fragile and risky; separating web, application and data layers improves security and maintainability.',
        beneficiaries: 'Small teams running internal tools, cloud learners preparing for architecture roles and organisations that need a safe deployment pattern.',
        create: 'A cloud VM or local VM-based lab with Nginx as reverse proxy and TLS, the app in Docker Compose, a Neon or Supabase Postgres database, firewall rules, backup and restore evidence and a network diagram.'
      },
      eli5: [
        'Imagine a shop with three separate rooms. The front room is the entrance, the middle room is where the work happens and the back room is a safe that holds all the important papers.',
        'Visitors only enter the front room. A guard checks them at the door and passes requests to the middle room.',
        'The middle room asks the safe for notes. Visitors cannot walk straight into the safe.',
        'You test that the door is locked properly, that the safe is backed up and that the shop still works after a restart.'
      ],
      concepts: [
        C('Three-tier architecture', 'Separating presentation, application logic and data into distinct tiers with defined interfaces.', 'It limits the blast radius of failures and lets each tier scale, secure and recover independently.', 'Banking, e-commerce and enterprise web applications are commonly designed in tiers.'),
        C('Reverse proxy and TLS', 'A server such as Nginx that terminates HTTPS, forwards requests to an internal app and can add headers or rate limits.', 'It hides internal services, centralises certificates and provides one controlled entry point.', 'Most production web platforms sit behind Nginx, Envoy or a managed load balancer.'),
        C('Backup and recovery testing', 'Regularly restoring data into a separate place and proving it is usable.', 'An untested backup is only a hope; recovery exercises reveal whether data and configuration can truly be rebuilt.', 'Financial and healthcare systems must demonstrate restorable backups for compliance and resilience.')
      ],
      technologies: [
        C('Nginx', 'A high-performance web server and reverse proxy.', 'It terminates TLS and forwards only the traffic your app needs, keeping the app port private.', 'Nginx and similar proxies front a huge share of production websites.'),
        C('Docker Compose', 'A tool for defining and running multi-container applications from a YAML file.', 'It packages the app and its runtime configuration reproducibly on the VM.', 'Development and small production environments use Compose for simple service stacks.'),
        C('Neon or Supabase Postgres', 'A managed database with connection pooling, backups and monitoring.', 'It removes database server administration while keeping data separate from the application VM.', 'Teams use managed Postgres for transactional apps that need reliability without a DBA.')
      ],
      frameworks: ['Nginx', 'Docker Compose', 'Neon or Supabase Postgres', 'Certbot or Cloudflare Origin TLS (optional)', 'Oracle Cloud Always Free or another VM provider'],
      tools: ['A Linux VM (Oracle Cloud Always Free, student sandbox or local VM)', 'Docker and Docker Compose', 'Nginx', 'Neon or Supabase account', 'A simple open-source notes app with env-based DB config'],
      scope: {
        startingPoint: 'Access to a Linux VM with a public IP or a local virtual machine with port forwarding, plus a free managed Postgres database.',
        boundary: 'One VM hosting the proxy and app container, one managed database and one test user. No auto-scaling cluster, load balancer fleet, microservice split or real personal notes.',
        completion: 'HTTPS requests reach the app through Nginx, the app port is not publicly reachable, notes persist after restarting containers and rebuilding the VM, a database backup is restored into a test database successfully, and the diagram matches the live firewall rules.'
      },
      stack: {
        recommended: ['Oracle Cloud Always Free or local VM', 'Nginx + Certbot', 'Docker Compose', 'Neon Postgres'],
        alternatives: ['AWS Lightsail + RDS', 'Hetzner Cloud + Supabase'],
        rationale: 'The combination teaches real separation of tiers with zero or minimal cost, and the managed database makes backup and restore practical to demonstrate.'
      },
      prompt: {
        analogy: 'a shop with an entrance room, a work room and a locked safe in the back, each with its own door and guard',
        focus: 'Security and recovery must be demonstrated, not assumed. Keep the app port private, use least-privilege firewall rules and prove a restore from backup.',
        checks: ['From the public internet, confirm only ports 80 and 443 respond and that the app port times out.', 'Create notes, restart containers, reboot the VM and confirm all notes remain available.', 'Delete a test note, restore the database from a backup into a fresh test database, and verify the note returns.'],
        safeguard: 'opening SSH or database ports to the whole internet, using paid resources without a cap, or storing real passwords or personal notes on the server',
        firstQuestion: 'Do you have access to a free-tier or local Linux VM, and which open-source notes app would you like to deploy?',
        next: ['Replace the single VM with an immutable image built by CI/CD.', 'Explore Cloud Computing project 50 to move the app tier into Kubernetes.']
      }
    },
    {
      id: 'cloud-09',
      title: 'Cloud File Vault with Lifecycle Rules',
      category: 'Storage & Backup',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Create a secure object-storage vault with versioning, lifecycle rules and a tested restore, then estimate its real monthly cost.',
      outcome: 'A configured vault with encryption, versioning, lifecycle transitions, a restore test and a cost estimate for three usage scenarios.',
      goal: 'design secure, cost-aware cloud storage that protects files against deletion and moves older data to cheaper tiers automatically',
      challenge: 'getting lifecycle, versioning and permissions right so files are protected without quietly accumulating unlimited old versions',
      careers: ['Cloud storage administrator', 'Backup and recovery specialist', 'Platform engineer'],
      intro: {
        simple: 'You will set up a cloud storage bucket as a digital vault, protect it with versioning and rules, and test recovering a file after an accidental deletion.',
        problem: 'Files get overwritten or deleted by mistake, old backups pile up unnoticed and public bucket settings expose private data.',
        beneficiaries: 'Students safeguarding project files, small organisations needing simple backups and cloud teams responsible for data retention.',
        create: 'A Cloudflare R2 or AWS S3 bucket with versioning, encryption, a lifecycle policy, an access key scoped for a test client, and a restore and cost report.'
      },
      eli5: [
        'Imagine a safe that keeps every old copy of your drawing, not just the newest one. If you rip the newest copy, yesterday’s copy is still inside.',
        'You set a rule: drawings older than 30 days move to a cheaper shelf, and copies older than a year are thrown away.',
        'Only your special key can open the safe. Nobody walking past can look inside.',
        'You test it by deleting a drawing, bringing it back from an old copy and checking the price of the safe.'
      ],
      concepts: [
        C('Object versioning', 'Keeping multiple versions of an object whenever it is overwritten or deleted.', 'It protects against accidental deletion and ransomware, and allows rollback to earlier versions.', 'Cloud storage teams enable versioning for critical documents, backups and code artifacts.'),
        C('Lifecycle policies', 'Rules that automatically transition, expire or clean up objects and non-current versions after set periods.', 'They align storage cost with how often data is actually accessed and prevent unbounded version growth.', 'Media archives and compliance teams automate retention with lifecycle policies.'),
        C('Presigned URLs and scoped access', 'Temporary, limited URLs or keys that grant a specific action on a specific object for a limited time.', 'They allow controlled sharing without making buckets public or handing out broad credentials.', 'File-sharing features and mobile upload flows commonly use presigned URLs.')
      ],
      technologies: [
        C('Cloudflare R2 or AWS S3', 'Durable object storage with versioning, encryption, lifecycle rules and access policies.', 'They provide the vault mechanics without running a storage server.', 'Backups, media libraries and data lakes are stored in object storage across the cloud industry.'),
        C('AWS CLI, rclone or Cyberduck', 'Clients for uploading, syncing, listing and restoring objects.', 'They let you test version recovery and lifecycle effects from the command line or desktop.', 'Operations teams automate backups and migrations with command-line storage clients.'),
        C('AWS Pricing Calculator or Cloudflare R2 pricing', 'Tools and published rates for estimating storage, operations and egress costs.', 'They turn design choices into a cost model that a manager can understand.', 'Cloud architects use pricing calculators when proposing storage designs.')
      ],
      frameworks: ['AWS S3 or Cloudflare R2', 'rclone or AWS CLI', 'Lifecycle rules', 'Bucket versioning and encryption'],
      tools: ['AWS sandbox with budget alarm or Cloudflare R2 free tier', 'AWS CLI or rclone', 'A small set of test files', 'Pricing calculator or spreadsheet'],
      scope: {
        startingPoint: 'An isolated bucket on a free or sandbox account with no real data, and ten test files totalling under 50 MB.',
        boundary: 'One bucket with versioning, encryption and lifecycle policies for non-current versions, plus a restore test and cost model. No public bucket access, cross-region replication, real personal backups or glacier restore timing claims without testing.',
        completion: 'Overwriting and deleting test files leaves prior versions retrievable, lifecycle rules exist and are explained against test dates, a deleted file is restored successfully, public access is fully blocked, and the three-scenario cost estimate matches current published rates.'
      },
      stack: {
        recommended: ['Cloudflare R2 (no egress fees) or AWS S3', 'rclone for uploads and version checks', 'Lifecycle rules via console or CLI'],
        alternatives: ['Backblaze B2', 'Azure Blob Storage with versioning and lifecycle management'],
        rationale: 'A single bucket exposes versioning, lifecycle and permissions without extra services, and free tiers or tiny test files keep the cost of learning near zero.'
      },
      prompt: {
        analogy: 'a safe that keeps old copies of your drawings, follows an age-based tidy-up rule and opens only for your key',
        focus: 'Test protection rather than trusting checkboxes: prove version recovery and public-access blocking with evidence, and base cost claims on published pricing.',
        checks: ['Upload a test file, overwrite it, delete it, then restore the previous version and confirm its content matches.', 'Attempt to access the bucket or object anonymously from a private browser window and confirm access is denied.', 'Compare the lifecycle policy timeline with the non-current versions still listed and explain why each remains.'],
        safeguard: 'storing real personal backups, making the bucket public for convenience, or leaving access keys in shared scripts or repositories',
        firstQuestion: 'Which provider do you want to use, and what kinds of files would this vault protect in a realistic small project?',
        next: ['Add a scheduled rclone backup job and verify its logs.', 'Explore Cloud Computing project 03 to process images stored in object storage automatically.']
      }
    },
    {
      id: 'cloud-10',
      title: 'Kubernetes Microservice Lab',
      category: 'Orchestration',
      difficulty: 'Advanced',
      duration: '10–12 hrs',
      statement: 'Deploy a small two-service application on a local Kubernetes cluster with health probes, configuration and a rolling update you can verify.',
      outcome: 'A running local cluster with frontend and API deployments, services, ingress, configuration and evidence of self-healing and zero-downtime rollout.',
      goal: 'run a small application on Kubernetes and demonstrate how declarative deployments, probes and services keep it available during change',
      challenge: 'understanding how pods, services, probes and rollouts interact without getting lost in YAML or over-engineering a small app',
      careers: ['Kubernetes administrator', 'Platform engineer', 'Cloud-native developer'],
      intro: {
        simple: 'You will run a tiny notes or greetings app on a local Kubernetes cluster, expose it in the browser and watch Kubernetes restart pods and roll out updates safely.',
        problem: 'Manually running containers makes scaling, restarts and safe updates error-prone; orchestrators automate these tasks but are easy to misconfigure.',
        beneficiaries: 'Software teams moving toward cloud-native operations, platform learners and organisations needing repeatable deployments.',
        create: 'A kind or minikube cluster, manifests or a small Helm chart for frontend and API, ConfigMap and Secret, probes, an Ingress and a runbook with command evidence.'
      },
      eli5: [
        'Imagine a school play with two teams: one greets the audience and one works backstage. A stage manager makes sure each team always has the right number of people ready.',
        'If someone backstage feels sick, the manager immediately sends a replacement. That is self-healing.',
        'When new costumes arrive, the manager swaps people one at a time so the play never stops. That is a rolling update.',
        'A sign at the entrance tells visitors where to go, and nobody needs to know which room each helper is in.'
      ],
      concepts: [
        C('Pods, deployments and services', 'Pods are the smallest runnable units, deployments manage replicas and updates, and services give stable network access.', 'Together they separate desired state from individual containers and provide reliable discovery.', 'Cloud-native platforms run almost all workloads through these core Kubernetes objects.'),
        C('Health probes', 'Readiness probes decide when a pod can receive traffic; liveness probes restart stuck containers.', 'They prevent traffic reaching unready instances and let the platform recover from deadlocks automatically.', 'Production clusters rely on probes to keep zero-downtime deployments honest.'),
        C('Rolling updates', 'Gradually replacing old pods with new ones while keeping a minimum number available.', 'They let teams release changes without downtime and roll back cleanly if errors appear.', 'Kubernetes deployments, web services and mobile back ends use rolling updates routinely.')
      ],
      technologies: [
        C('kind or minikube', 'Tools that run a Kubernetes cluster inside a container or local VM for learning and testing.', 'They give you a real cluster locally without cloud charges.', 'Developers and CI systems use kind and minikube to test manifests and operators.'),
        C('kubectl', 'The command-line client for interacting with Kubernetes clusters.', 'It applies manifests, inspects pods and events, and verifies rollouts and rollbacks.', 'Every Kubernetes engineer uses kubectl or compatible tooling daily.'),
        C('Helm or plain YAML manifests', 'Ways to package and template Kubernetes resources.', 'Plain manifests teach the objects clearly; Helm adds reusable templating and values for multiple environments.', 'Software vendors and platform teams ship Kubernetes applications as Helm charts.')
      ],
      frameworks: ['Kubernetes', 'kind or minikube', 'kubectl', 'Ingress NGINX or a NodePort service', 'Helm (optional)'],
      tools: ['Docker Desktop or Docker Engine', 'kind or minikube', 'kubectl', 'Two small container images (frontend and API) or public demo images', 'GitHub repository'],
      scope: {
        startingPoint: 'Docker installed locally, a kind or minikube cluster running, and two simple container images you can run or build from small open-source samples.',
        boundary: 'One local cluster, two Deployments, two Services, one ConfigMap, one Secret, probes and an Ingress or NodePort. No cloud load balancer, managed Kubernetes service, service mesh, autoscaler or production traffic.',
        completion: 'The app opens through one stable URL, deleting a pod triggers automatic replacement without downtime, changing an environment value rolls out a new version, a bad image tag causes the rollout to stall safely while old pods keep serving, and a rollback restores the previous version.'
      },
      stack: {
        recommended: ['kind', 'kubectl', 'Plain YAML manifests', 'NGINX Ingress controller'],
        alternatives: ['minikube with the ingress addon', 'Helm chart for templating the same resources'],
        rationale: 'kind starts quickly, uses minimal memory and mirrors real cluster APIs, while plain YAML keeps every Kubernetes concept visible before introducing Helm templating.'
      },
      prompt: {
        analogy: 'a stage manager who keeps the right helpers in each room, replaces sick ones instantly and swaps in new costumes one at a time',
        focus: 'Every YAML field should have a reason. Test self-healing and failed rollouts, not only the happy path, and keep the cluster local.',
        checks: ['Open the app through the Ingress or NodePort, delete one API pod and confirm a replacement appears while repeated requests keep succeeding.', 'Update the image tag to a new version and watch kubectl rollout status complete; then roll back and confirm old behaviour returns.', 'Deploy an invalid image tag and verify the rollout does not break existing pods; inspect events and describe the stuck pods.'],
        safeguard: 'connecting a real cloud Kubernetes cluster, exposing the cluster dashboard publicly, or committing real secrets in YAML files',
        firstQuestion: 'Which small two-service app should we deploy, and how much memory can your laptop spare for a local Kubernetes cluster?',
        next: ['Package the manifests as a Helm chart with environment-specific values.', 'Explore Cloud Computing project 07 to add a CI pipeline that validates manifests on every pull request.']
      }
    }
  ]);
})();
