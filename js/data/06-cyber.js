/* Department 06 — Cybersecurity & Digital Trust */
(function () {
  'use strict';
  window.HundredProjects.addProjects('cyber', [
    {
      id: 'cyber-01',
      title: 'Password Strength Lab',
      category: 'Identity Security',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Build a privacy-respecting web tool that estimates password strength, explains its feedback and tests common weak-pattern assumptions.',
      outcome: 'A working offline password checker page, a 15-case test sheet and a short explainer on what really makes passwords strong.',
      goal: 'build a password-strength checker that educates users honestly while never sending their password anywhere',
      challenge: 'giving useful, accurate feedback without storing, logging or over-promising security from a simple strength score',
      careers: ['Security awareness engineer', 'Identity specialist', 'Front-end developer'],
      intro: {
        simple: 'You will create a webpage where someone can type a password and immediately see how strong it is, why, and how to improve it. Everything stays in their browser.',
        problem: 'People are told to add symbols and capitals without learning what actually resists guessing, and many online meters quietly send passwords to servers.',
        beneficiaries: 'Students, families and small teams who want practical password guidance without surveillance.',
        create: 'A static web page using zxcvbn with a strength meter, plain-language suggestions and a clear privacy statement, tested on 15 sample passwords and deployed on a free host.'
      },
      eli5: [
        'Imagine guessing how hard it is to crack a secret word. Short words like cat are easy. Long phrases like purple-tiger-eats-mango are much harder.',
        'A helper called zxcvbn checks your secret word without sending it anywhere. It looks for common words, dates and patterns like 1234.',
        'Your webpage shows a coloured bar and tells you what to make better, like adding more words or removing a birthday.',
        'You test it with lots of fake passwords and write down whether its advice makes sense.'
      ],
      concepts: [
        C('Entropy and guessability', 'A measure of how many guesses an attacker would need, shaped by length, predictability and patterns.', 'It explains why a long passphrase usually beats a short complex-looking password like P@ssw0rd.', 'Password managers and identity platforms estimate guess resistance when generating passwords.'),
        C('Client-side processing', 'Handling sensitive input entirely in the user’s browser without sending it to a server.', 'A password checker must never transmit or log the passwords people test; local processing is the only trustworthy design.', 'Password managers, form validators and encryption tools perform sensitive operations locally for this reason.'),
        C('Security guidance standards', 'Evidence-based recommendations such as NIST SP 800-63B: length over composition, blocklists and checks for breached passwords.', 'They replace myths like changing passwords every month with advice that improves real security.', 'Governments and companies align password policies with NIST guidance.')
      ],
      technologies: [
        C('zxcvbn', 'An open-source password strength estimator that detects dictionary words, dates and spatial patterns.', 'It provides explainable scores and suggestions without transmitting the password anywhere.', 'Many password managers and sign-up forms embed zxcvbn or equivalent estimators.'),
        C('HTML, CSS and JavaScript', 'Standard web technologies that run directly in the browser.', 'They deliver a fast, dependency-light page that works offline and makes the privacy guarantee easy to verify.', 'Every website uses HTML and CSS, and JavaScript powers interactive client-side behaviour.'),
        C('GitHub Pages or Cloudflare Pages', 'Free static hosting for the finished checker.', 'It publishes the page over HTTPS so classmates can test it without installing anything.', 'Static hosts are commonly used for educational tools and privacy-first utilities.')
      ],
      frameworks: ['zxcvbn', 'NIST SP 800-63B guidance', 'HTML5 / CSS3 / Vanilla JavaScript'],
      tools: ['VS Code', 'A modern browser', 'GitHub Pages or Cloudflare Pages', 'A spreadsheet for the 15-password test matrix'],
      scope: {
        startingPoint: 'A one-page HTML template with an input, meter and feedback area, plus the zxcvbn library loaded locally or from a pinned source.',
        boundary: 'One static page, strength scoring, feedback and privacy notes. No password storage, breach API requirement, account system or claim that a high score guarantees safety.',
        completion: 'Fifteen test passwords covering common words, dates, patterns, passphrases and random strings produce scores matching a written expectation, browser Network tools show no password leaves the page, the page works without JavaScript errors at 360 px and 1440 px, and guidance reflects NIST principles.'
      },
      stack: {
        recommended: ['zxcvbn', 'Vanilla JavaScript', 'Cloudflare Pages or GitHub Pages'],
        alternatives: ['No-code form plus embedded JS widget for a simpler version', 'Password strength estimator from a framework such as React Hook Form for later projects'],
        rationale: 'zxcvbn is transparent, local and well maintained enough for learning, while plain web technologies keep the whole data flow auditable.'
      },
      prompt: {
        analogy: 'a helpful guessing-game coach who tells you how hard your secret word is to guess without ever repeating it to anyone',
        focus: 'Privacy is non-negotiable: the password must never leave the browser. Teach length, predictability and blocked patterns rather than composition myths.',
        checks: ['Open Network tools while typing five different passwords and confirm no request contains the password text.', 'Test all 15 cases and compare scores and suggestions with your expected results.', 'Disconnect from the internet after the page loads and confirm the checker still works fully offline.'],
        safeguard: 'asking people to enter real passwords, adding analytics or logging to the input, or connecting to a breach API without explaining its privacy properties',
        firstQuestion: 'Which password myths or bad habits do you most want this lab to correct for its audience?',
        next: ['Add a local passphrase generator using the browser’s secure random API.', 'Explore Cybersecurity project 57 to manage passwords safely across a team.']
      }
    },
    {
      id: 'cyber-02',
      title: 'Home Network Security Audit',
      category: 'Network Security',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Audit your own home network with permission, from router settings to connected devices, and produce a prioritised remediation report.',
      outcome: 'A redacted home network diagram, risk-rated audit report, before-and-after evidence and a repeatable yearly review checklist.',
      goal: 'audit a home network you are authorised to manage and fix the highest-impact weaknesses in router configuration and device hygiene',
      challenge: 'interpreting router settings and device findings without breaking family connectivity or overstating risk',
      careers: ['Network administrator', 'Security analyst', 'IT support technician'],
      intro: {
        simple: 'You will examine the router, Wi-Fi settings and connected devices in your own home, note weak spots and improve them safely.',
        problem: 'Home routers are often left with default admin passwords, outdated firmware and unnecessary remote features that expose every connected device.',
        beneficiaries: 'Your household, students living independently and small home offices that handle personal and work data.',
        create: 'A network inventory with redacted addresses, a settings checklist with evidence, a risk matrix with three priority fixes and a short before-and-after summary.'
      },
      eli5: [
        'Your home internet is like a house with a front door, windows and lots of rooms where devices live.',
        'You check that the front door has a strong lock, that the windows are shut, and that you know which devices are inside.',
        'You write a list: the door lock is weak, the spare key is hidden outside, the guest room is fine.',
        'You fix the lock, check again and take a photo of the fixed door so you can prove it is safer.'
      ],
      concepts: [
        C('Attack surface', 'All the points where an attacker could try to enter a system, such as open ports, remote admin pages and weak Wi-Fi encryption.', 'Reducing unnecessary exposure lowers risk before an attacker even tries anything.', 'Security teams map attack surfaces for servers, cloud accounts and home networks alike.'),
        C('Network segmentation', 'Separating devices into different networks, such as a guest Wi-Fi isolated from laptops and smart devices.', 'It stops a compromised smart bulb or visitor phone from reaching private computers and storage.', 'Enterprise networks separate guest, staff and server traffic with VLANs and firewalls.'),
        C('Risk rating', 'Prioritising findings by likelihood and impact instead of treating every issue as equally urgent.', 'It helps a household fix the router admin password before worrying about low-impact cosmetic settings.', 'Audit reports in every industry use likelihood-impact matrices to sequence remediation.')
      ],
      technologies: [
        C('Router administration interface', 'The web console where Wi-Fi encryption, admin credentials, firmware and remote access are configured.', 'It holds most of the settings that determine your home network’s security posture.', 'Every home and small-office router exposes a configuration interface for its owner.'),
        C('Nmap', 'A network discovery tool that lists devices and open ports on networks you are authorised to scan.', 'It provides evidence of what is actually exposed on your own subnet rather than relying on assumptions.', 'Network and security teams use Nmap for asset inventory and authorised assessments.'),
        C('Wireshark', 'A packet analysis tool for inspecting network traffic on your own devices.', 'A brief local capture can demonstrate whether sensitive sites use HTTPS and whether unusual plaintext traffic appears.', 'Engineers use Wireshark to diagnose network problems and verify encryption in use.')
      ],
      frameworks: ['CIS Controls (home/small office basics)', 'Router security checklists', 'Likelihood-impact risk matrix'],
      tools: ['Your own router admin console', 'Nmap (on your own device)', 'Wireshark (optional, on your own traffic)', 'draw.io or Excalidraw', 'Google Sheets for the risk register'],
      scope: {
        startingPoint: 'Written permission from the household owner, admin access to your own router and a list of devices connected at home.',
        boundary: 'Audit and configuration of your own network only, with at least five concrete checks and three fixes. No scanning neighbours, internet-wide scanning, exploiting vulnerabilities or capturing other people’s traffic.',
        completion: 'The report lists every connected device type with addresses redacted, five checks have pass or fail evidence, three priority fixes are applied (for example firmware update, admin password change, WPS disabled, guest network enabled), and a follow-up rescan or screenshot proves the change without exposing credentials.'
      },
      stack: {
        recommended: ['Router admin console', 'Nmap on the local subnet', 'Excalidraw diagram', 'Google Sheets risk register'],
        alternatives: ['Fing mobile app for device discovery', 'GlassWire or Little Snitch for per-device connection visibility'],
        rationale: 'The router console and Nmap cover the essentials with tools you already have or can install free, and the risk register forces clear prioritisation and proof.'
      },
      prompt: {
        analogy: 'checking the locks, windows and guest rooms of your own house and fixing the weakest door first',
        focus: 'Stay strictly inside your authorised home network. Redact identifiers, avoid disruptive changes during family use, and get owner approval before modifying router settings.',
        checks: ['Before changing any router setting, list the current values and take a screenshot with sensitive details redacted.', 'Apply three fixes one at a time and confirm the household still has internet access after each change.', 'Run Nmap again on the local subnet and compare open ports and device list with the baseline.'],
        safeguard: 'resetting the router to factory defaults, changing Wi-Fi passwords without telling household members, scanning any network outside your home, or capturing other people’s traffic',
        firstQuestion: 'Do you have the owner’s permission and admin access to the router, and which devices rely on the home network every day?',
        next: ['Create a separate guest and smart-device network if the router supports it.', 'Explore Cybersecurity project 58 to assess vulnerabilities in software running on those devices.']
      }
    },
    {
      id: 'cyber-03',
      title: 'Suspicious URL Investigation',
      category: 'Threat Intelligence',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Investigate a set of reported suspicious links safely using reputation and sandbox services, then publish a clear warning explainer.',
      outcome: 'A safe investigation dossier for five suspicious or safe links, with defanged indicators, evidence, verdicts and a public awareness one-pager.',
      goal: 'analyse suspicious links without clicking them and turn technical evidence into a clear, accurate warning for ordinary users',
      challenge: 'reaching a defensible verdict from reputation data and redirect chains while avoiding false accusations against innocent sites',
      careers: ['Threat intelligence analyst', 'Security operations analyst', 'Trust and safety specialist'],
      intro: {
        simple: 'You will receive or collect example suspicious messages, examine their links in safe analysis services and write a clear verdict on each.',
        problem: 'People are tricked by links that look almost right, and well-meaning people sometimes spread rumours about legitimate sites that look suspicious.',
        beneficiaries: 'Classmates, family members and community moderators who need reliable, calm guidance about scam links.',
        create: 'A defanged evidence sheet, screenshots of passive scans from urlscan.io and VirusTotal, a verdict for each of five test links, and a one-page explainer on how to check a link safely.'
      },
      eli5: [
        'A suspicious link is like a wrapped present from a stranger. You do not open it just to see what is inside.',
        'Instead, you ask a safe inspector to look at it behind glass and tell you where it really leads.',
        'You check who made the present, what other people say about the sender and whether the address tries to copy a shop you know.',
        'Then you write a small warning: this one is dangerous because of this evidence, this one is probably fine, and here is how to check next time.'
      ],
      concepts: [
        C('Defanging indicators', 'Writing URLs and domains so they cannot be clicked accidentally, such as hxxps and [.] replacements.', 'Analysts share indicators in reports and chat without creating new click risks.', 'Threat intelligence teams defang indicators in tickets, reports and chat messages.'),
        C('URL and domain reputation', 'Evidence from passive scans, registration records and multiple security vendors about a link’s history and behaviour.', 'It replaces guessing with multiple independent signals that can be weighed and cited.', 'Email gateways and browsers consult reputation services before loading links.'),
        C('False positives', 'When a legitimate site is flagged because of shared hosting, outdated lists or unusual but harmless behaviour.', 'Good analysts state uncertainty and avoid harming innocent site owners through careless accusations.', 'Security operations centres review false positives before blocking or reporting domains.')
      ],
      technologies: [
        C('urlscan.io', 'A service that loads submitted URLs in an isolated browser and records requests, screenshots and redirects.', 'It lets you observe what a suspicious page does without opening it on your own device.', 'Incident responders use urlscan to inspect phishing pages and redirect chains.'),
        C('VirusTotal', 'A multi-vendor file and URL scanning service with community comments and historical data.', 'It provides a quick overview of detection ratios and related indicators for triage.', 'Security teams commonly check suspicious files and URLs on VirusTotal as a first step.'),
        C('ICANN Lookup and browser sandboxes', 'Public domain registration lookup tools and isolated browsing environments.', 'They show domain age and ownership clues and allow safe exploration of a benign page.', 'Investigators verify domain age and registration patterns during phishing analysis.')
      ],
      frameworks: ['Diamond Model of Intrusion Analysis (introductory)', 'Phishing triage checklist', 'Defanging conventions'],
      tools: ['urlscan.io', 'VirusTotal', 'ICANN Lookup', 'A safe browser sandbox or virtual machine', 'Google Docs for the dossier'],
      scope: {
        startingPoint: 'Five example links from public phishing datasets, training material or clearly labelled synthetic messages, plus a reporting template.',
        boundary: 'Passive investigation of five links with no credential entry, no downloading of unknown files without sandboxing and no active exploitation. No publishing claims about real people or organisations.',
        completion: 'Each link has a defanged indicator, at least two evidence sources, a screenshot, a verdict with confidence level and a stated limitation; at least one benign or false-positive-looking case is handled fairly; and the awareness one-pager can be understood by a non-technical reader.'
      },
      stack: {
        recommended: ['urlscan.io', 'VirusTotal', 'ICANN Lookup', 'Google Docs'],
        alternatives: ['ANY.RUN interactive sandbox free tier', 'Hybrid Analysis for file reputation'],
        rationale: 'These hosted services require no malware lab setup and enforce passive analysis, making safe investigation habits the main learning outcome.'
      },
      prompt: {
        analogy: 'asking a safe inspector to look at a wrapped present from a stranger behind glass before anyone opens it',
        focus: 'Safety and fairness: never click live suspicious links directly, never enter credentials and never accuse a legitimate site without strong evidence.',
        checks: ['Confirm every link in the dossier is defanged and no live clickable hyperlink remains.', 'For each verdict, verify that at least two independent evidence sources support it and note contradictory signals.', 'Ask a non-technical reader to explain what to do about one verdict; revise the one-pager if they cannot.'],
        safeguard: 'visiting suspicious links without isolation, submitting someone’s real credentials, uploading private messages, or publicly naming a real domain as malicious without verified evidence',
        firstQuestion: 'Where will the five example links come from, and who is the audience for the awareness one-pager?',
        next: ['Turn the verdicts into a community warning template.', 'Explore Cybersecurity project 60 to see how email and web indicators appear in SOC alert triage.']
      }
    },
    {
      id: 'cyber-04',
      title: 'Personal Privacy Exposure Tracker',
      category: 'Privacy Operations',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Map where your personal information appears online, send legitimate removal requests and track the results over a four-week follow-up.',
      outcome: 'A privacy exposure register, at least three sent removal or opt-out requests and a four-week follow-up dashboard of outcomes.',
      goal: 'reduce your personal data exposure using lawful removal requests and keep a clear, evidence-based record of every follow-up',
      challenge: 'staying organised and accurate across slow, inconsistent data-broker and platform removal processes',
      careers: ['Privacy operations analyst', 'Data protection officer', 'Digital rights researcher'],
      intro: {
        simple: 'You will check which of your own accounts and personal details are publicly visible, ask legitimate services to remove what should not be there, and track each request until it is resolved.',
        problem: 'Old accounts, data brokers and public posts expose phone numbers, addresses and habits that can be used for scams or harassment.',
        beneficiaries: 'Students entering the job market, people who have moved or changed numbers and anyone wanting a calmer, smaller digital footprint.',
        create: 'An exposure inventory built from Have I Been Pwned and manual searches, a register of requests with dates and evidence, and a status dashboard tracked for four weeks.'
      },
      eli5: [
        'Imagine your name and phone number written on lots of noticeboards around town, some you put there long ago and some you never knew about.',
        'You walk around with a checklist and write down where your name appears.',
        'Then you send polite notes to the noticeboard owners saying: please take my name down, here is who I am.',
        'You keep a list of who replied, who removed it and who you need to remind next week.'
      ],
      concepts: [
        C('Data minimisation', 'Collecting and keeping only the personal information that is actually needed.', 'It reduces what can leak and gives you a principle to cite when asking services to delete unnecessary data.', 'Privacy regulations such as GDPR embed data minimisation as a core principle.'),
        C('Subject access and erasure rights', 'Legal rights that let people ask organisations for their data or request deletion under certain conditions.', 'Knowing these rights turns a vague complaint into a specific, legitimate request with a response deadline.', 'Privacy teams process access and erasure requests from customers and employees.'),
        C('Exposure tracking', 'Maintaining a dated register of where data appears, what action was taken and what response arrived.', 'It prevents duplicate requests, documents outcomes and reveals which organisations ignore follow-ups.', 'Privacy and security teams run remediation trackers during incident response and exposure management.')
      ],
      technologies: [
        C('Have I Been Pwned', 'A breach notification service that lists known data breaches affecting an email address.', 'It identifies old accounts you forgot about and shows where password reuse is dangerous.', 'Individuals and security teams use it to assess credential exposure.'),
        C('Google Results About You and search removal tools', 'Official processes for finding and requesting removal of personal contact details from search results.', 'They provide a lawful path to reduce visibility of phone numbers, addresses and other sensitive details.', 'Search engines and platforms operate similar removal workflows for personal information.'),
        C('Airtable or Google Sheets', 'A structured tracker for exposure items, request dates, evidence and follow-up status.', 'It keeps a multi-week process organised and produces a clear before-and-after summary.', 'Privacy and compliance teams use registers to manage requests and deadlines.')
      ],
      frameworks: ['GDPR / UK GDPR subject rights overview', 'Data broker opt-out workflows', 'Personal exposure register template'],
      tools: ['Have I Been Pwned', 'Google Results About You', 'Airtable or Google Sheets', 'A dedicated private email alias for requests', 'Calendar reminders'],
      scope: {
        startingPoint: 'Your own email addresses and a private tracker prepared for the assessment, using a dedicated contact email for requests.',
        boundary: 'Assessment and requests about your own data only, at least three sent requests and four weeks of follow-up. No paid reputation services, impersonation of others or threatening language.',
        completion: 'The register records at least ten findings with source and sensitivity level, at least three legitimate removal requests are sent with evidence, each request has a next follow-up date, and the final dashboard reports resolved, pending and refused items honestly.'
      },
      stack: {
        recommended: ['Have I Been Pwned', 'Airtable or Google Sheets', 'Official platform removal forms', 'Calendar reminders'],
        alternatives: ['DeleteMe or Incogni reports as a benchmark, without purchasing', 'Mozilla Monitor for breach alerts'],
        rationale: 'Manual tracking with official forms teaches you how removal processes really work and avoids handing more personal data to third parties.'
      },
      prompt: {
        analogy: 'walking around town with a checklist of noticeboards showing your name and politely asking owners to take it down',
        focus: 'Only your own data and only lawful, respectful requests. Distinguish public-interest records from removable personal information, and keep evidence secure.',
        checks: ['Verify each request includes the correct legal basis, your dedicated contact email and exact URLs or records.', 'Check that the tracker has no passwords, full ID numbers or unnecessary sensitive data about other people.', 'At the four-week mark, compare each request’s final status with the sent date and explain any silence or refusal.'],
        safeguard: 'sending requests about someone else, sharing identity documents before verifying a request is legitimate, or paying for removal services without approval',
        firstQuestion: 'Which personal email address and region’s privacy rules apply, so we can scope which exposure items you can realistically tackle?',
        next: ['Set up breach alerts and a quarterly recheck.', 'Explore Cybersecurity project 59 to protect the files and identity documents involved.']
      }
    },
    {
      id: 'cyber-05',
      title: 'File Integrity Monitor',
      category: 'Endpoint Defense',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Build a small integrity monitoring tool that fingerprints important files, detects unauthorised changes and alerts you with clear evidence.',
      outcome: 'A working integrity monitor tested against create, modify, delete and rename events, with a baseline file and incident evidence log.',
      goal: 'detect unexpected changes to important files by comparing cryptographic fingerprints and responding to tampering signals reliably',
      challenge: 'avoiding false alarms from legitimate edits while still catching subtle or fast changes and keeping baseline data secure',
      careers: ['Security automation engineer', 'SOC analyst', 'Systems administrator'],
      intro: {
        simple: 'You will write a small script that records fingerprints of files in a test folder. When a file changes, the script notices and writes an alert.',
        problem: 'Ransomware and intruders often alter documents quietly, and without a baseline you cannot prove what changed or when.',
        beneficiaries: 'Students protecting project files, small offices with shared folders and defenders learning endpoint monitoring.',
        create: 'A PowerShell or Python monitor with baseline creation, hash comparison, a FileSystemWatcher or scheduled check and alerts written to a log or console.'
      },
      eli5: [
        'Every file has a secret fingerprint, like a high-five that only that exact file can make. Change even one letter and the fingerprint changes.',
        'You first write down the fingerprints of all the files in a special folder. That is your list.',
        'Later, the helper checks the fingerprints again. If one is different or missing, it rings a bell and writes down what happened.',
        'You test it by changing a file yourself, like a practice burglar, to see if the bell rings.'
      ],
      concepts: [
        C('Cryptographic hashing', 'A one-way function such as SHA-256 that produces a fixed fingerprint for file content.', 'It detects any change to protected files without storing the file contents in the log.', 'Software downloads, backups and digital forensics all use hashes for integrity checks.'),
        C('File system events vs polling', 'Watching for operating-system change events in real time versus checking files on a schedule.', 'Events react instantly but can fire twice or miss during downtime; polling is simpler and gives scheduled assurance.', 'Endpoint detection tools combine real-time watchers with periodic scans.'),
        C('Baseline protection', 'Keeping the original hash list and configuration safe from tampering or unauthorised editing.', 'An attacker who can rewrite the baseline can hide changes, so it must be stored with restricted permissions or copied off-device.', 'Integrity monitoring systems protect their baselines in secure or remote locations.')
      ],
      technologies: [
        C('PowerShell or Python', 'Scripting languages with built-in hashing and file-event libraries.', 'They make a readable, testable monitor without installing a heavy SIEM agent.', 'System administrators automate integrity checks with PowerShell and Python scripts every day.'),
        C('FileSystemWatcher or Python watchdog', 'APIs that raise events when files are created, modified, deleted or renamed.', 'They provide near-real-time detection and let you test how the monitor reacts under rapid changes.', 'Build tools, sync clients and endpoint agents rely on file system notifications.')
      ],
      frameworks: ['SHA-256 hashing', 'PowerShell FileSystemWatcher or Python watchdog', 'MITRE ATT&CK Impact tactics (context)'],
      tools: ['PowerShell 7 or Python 3', 'A dedicated test folder with ten dummy documents', 'Windows Event Log or local JSON log', 'Windows Task Scheduler or cron for scheduled checks'],
      scope: {
        startingPoint: 'A test folder containing ten harmless dummy files on your own machine and a choice of PowerShell or Python.',
        boundary: 'One monitor for one local folder with baseline, event or scheduled checking and logging. No kernel drivers, real malware, network-wide deployment or cloud SIEM integration.',
        completion: 'The baseline records hashes for all ten files, the monitor detects create, modify, delete and rename test actions with correct file paths and times, duplicate change events are de-duplicated, and restoring the baseline file produces zero alerts.'
      },
      stack: {
        recommended: ['Python watchdog + hashlib', 'JSON baseline stored outside the watched folder', 'Local JSON Lines alert log'],
        alternatives: ['PowerShell FileSystemWatcher + Get-FileHash', 'Scheduled Python polling script with Task Scheduler or cron'],
        rationale: 'Python’s standard library covers hashing and logging, while watchdog adds real-time events without complex dependencies; the same design is easy to explain in a demo.'
      },
      prompt: {
        analogy: 'a secret high-five fingerprint for every file, with a helper who rings a bell when a fingerprint changes or a file goes missing',
        focus: 'Test the monitor like an attacker: fast edits, renames, deletions and baseline tampering. Keep logs clear and never test on real system or personal folders.',
        checks: ['Create the baseline, then perform a create, two quick edits, a rename and a delete in the test folder; confirm each action is detected with correct path and timestamp.', 'Restore a modified test file to its original content and verify no alert remains unresolved.', 'Move the baseline file and confirm the monitor handles the missing-baseline error clearly instead of silently ignoring it.'],
        safeguard: 'running the monitor on system folders, watching personal or shared folders without consent, or writing the baseline inside the watched directory',
        firstQuestion: 'Do you prefer PowerShell or Python, and which harmless test folder will we protect?',
        next: ['Add an allowlist for approved file extensions and ignore temporary editor files.', 'Explore Cybersecurity project 60 to forward alerts into a SIEM dashboard for triage.']
      }
    },
    {
      id: 'cyber-06',
      title: 'Web Security Header Hardening',
      category: 'Web Application Security',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Scan a demo website you control, fix its missing browser security headers and verify the improvements with before-and-after evidence.',
      outcome: 'A hardened static demo site with a Content Security Policy and supporting headers, plus A-grade scan evidence and a clear explanation of each header.',
      goal: 'harden a website you control by configuring browser security headers and verifying the changes with recognised scanning tools',
      challenge: 'writing a Content Security Policy strict enough to matter without breaking fonts, images, scripts and embedded resources',
      careers: ['Application security engineer', 'Web developer', 'Penetration tester'],
      intro: {
        simple: 'You will inspect a small demo site for missing security protections, add the right HTTP headers and test that the site still works and scores better.',
        problem: 'Many sites leave browser protections switched off, making cross-site scripting, clickjacking and data leaks easier when something else goes wrong.',
        beneficiaries: 'Web developers, small businesses and users whose browsers need clear instructions about what a site may load and share.',
        create: 'A static demo site deployed on Netlify or Cloudflare Pages, a headers configuration file, before-and-after Observatory and securityheaders.com reports, and a ZAP baseline scan summary.'
      },
      eli5: [
        'Imagine your website is a shop and the browser is the security guard at the door.',
        'You give the guard a list of rules: only let in these delivery workers, never let anyone put this shop inside a secret mirror frame, and always use the safe road.',
        'At first the guard has no list, so you write one and test that the shop still works properly.',
        'Then you compare the guard’s report card before and after to show what improved.'
      ],
      concepts: [
        C('Content Security Policy', 'An HTTP header that tells browsers which sources of scripts, styles, images and connections a page may use.', 'It reduces the impact of cross-site scripting and injected content by blocking unexpected resources.', 'Major sites deploy CSP to limit third-party script risk and data exfiltration.'),
        C('Security headers', 'Response headers such as HSTS, X-Content-Type-Options, Referrer-Policy and Permissions-Policy.', 'They switch on browser protections that cost nothing and defend against common classes of attack.', 'Security scanners grade public websites largely on these headers.'),
        C('Baseline vs active scanning', 'Passive review of configuration and traffic versus active probing for vulnerabilities.', 'Headers improve defence in depth, but they do not replace application testing; you need to understand both.', 'Security teams combine configuration reviews with dynamic scans and manual testing.')
      ],
      technologies: [
        C('Cloudflare Pages or Netlify headers configuration', 'Platform files such as _headers or netlify.toml that attach HTTP headers to responses.', 'They let you deploy security headers on a static site without writing a custom server.', 'Static hosting platforms commonly configure redirects, caching and security headers this way.'),
        C('Mozilla Observatory and securityheaders.com', 'Public scanning services that grade header and TLS configuration.', 'They provide independent before-and-after evidence and plain-language explanations.', 'Developers and security reviewers use both sites to check public web configurations.'),
        C('OWASP ZAP', 'An open-source web application security scanner with a baseline passive scan mode.', 'It adds a dynamic check for common web issues and generates a shareable HTML report.', 'Security teams run ZAP baseline scans in CI pipelines to catch regressions.')
      ],
      frameworks: ['OWASP Secure Headers Project', 'OWASP ZAP Baseline Scan', 'Content Security Policy Level 3'],
      tools: ['A small static demo site you own', 'Cloudflare Pages or Netlify', 'Mozilla Observatory', 'securityheaders.com', 'OWASP ZAP (Docker or desktop)'],
      scope: {
        startingPoint: 'A simple static demo site with a heading, an image, a stylesheet and one small local script, deployed to a platform where you can configure headers.',
        boundary: 'One demo site, header configuration, CSP and ZAP baseline scanning. No production site changes, no active attacks beyond the baseline scan, no custom authentication system.',
        completion: 'Mozilla Observatory reaches at least A and securityheaders.com at least A on the final deployment, the page renders and its script works with no CSP violations in the console, every deployed header has a one-line explanation, and the ZAP report lists findings with at least three resolved or documented.'
      },
      stack: {
        recommended: ['Cloudflare Pages or Netlify', 'Mozilla Observatory', 'securityheaders.com', 'OWASP ZAP baseline scan in Docker'],
        alternatives: ['Netlify with netlify.toml', 'Harden a local Nginx reverse proxy and scan a temporary tunnel'],
        rationale: 'Static hosting plus a headers file keeps the focus on browser security policy, while Observatory and ZAP provide credible external verification of the result.'
      },
      prompt: {
        analogy: 'giving the browser security guard a clear list of which delivery workers and visitors are allowed into your shop',
        focus: 'Deploy in report-only mode first when experimenting with CSP, fix violations one by one and never deploy headers you cannot explain.',
        checks: ['Run Observatory and securityheaders.com before any changes and save both baseline reports.', 'After deployment, open browser DevTools Console on every page and confirm there are no CSP violation errors.', 'Run ZAP baseline against the final site and compare its findings with the pre-fix scan.'],
        safeguard: 'scanning sites you do not own, applying headers to a production site used by others, or adding a CSP that blocks third-party login or payment scripts without testing',
        firstQuestion: 'Which static demo site and hosting platform will we harden, and can you deploy to it yourself?',
        next: ['Add the header checks to a GitHub Actions workflow.', 'Explore Cloud Computing project 07 to automate security scanning on every deployment.']
      }
    },
    {
      id: 'cyber-07',
      title: 'Leaked Secrets Rescue Lab',
      category: 'Application Security',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Work with a synthetic repository containing planted fake secrets to detect leaks, clean Git history safely and add preventive checks.',
      outcome: 'A cleaned lab repository, before-and-after gitleaks reports, a rotation runbook and a pre-commit hook that blocks future secrets.',
      goal: 'learn to find, remove and prevent accidentally committed credentials using only a safe synthetic repository and fake keys',
      challenge: 'cleaning secrets from Git history without breaking the repository while building prevention that developers will actually keep using',
      careers: ['Application security engineer', 'DevSecOps engineer', 'Platform developer'],
      intro: {
        simple: 'You will practise on a practice repository where fake API keys were committed by mistake. You find them, remove them from history and set up a guard so it does not happen again.',
        problem: 'Real API keys pushed to public repositories are harvested within minutes, and deleting the latest file does not remove the key from Git history.',
        beneficiaries: 'Student developers, open-source maintainers and teams who want simple safeguards before they make a costly real-world mistake.',
        create: 'A local synthetic Git repository with planted fake credentials, gitleaks scan reports, a rewritten clean history, a rotation checklist and a pre-commit hook.'
      },
      eli5: [
        'Imagine writing a diary and accidentally writing the code to your locker on one page. You cross it out, but the old copy of the diary is still in your bag.',
        'To fix it properly, you need to find every copy of that page, replace the code and change the locker code itself.',
        'You practise with a pretend locker code and a pretend diary, so nothing real is at risk.',
        'Then you put a little checker at your desk that says stop before you write another secret into the diary.'
      ],
      concepts: [
        C('Secret scanning', 'Automated detection of API keys, tokens and passwords in source code and commit history.', 'It catches leaks before and after commits, including old secrets that are no longer in the current files.', 'CI pipelines and code hosting platforms run secret scanners on every push.'),
        C('Git history rewriting', 'Changing past commits to remove sensitive content and force-pushing the cleaned history.', 'Simply deleting a file in a new commit leaves the secret retrievable from earlier commits.', 'Teams use git filter-repo or BFG Repo-Cleaner during confirmed leak incidents.'),
        C('Credential rotation', 'Revoking a leaked secret and issuing a new one so the exposed value becomes useless.', 'History cleaning alone does not undo a leak; anyone who already copied the secret still has it.', 'Incident runbooks for credential leaks always require revocation and rotation.')
      ],
      technologies: [
        C('gitleaks', 'A fast open-source tool that scans Git repositories, directories and staged changes for secrets.', 'It detects planted keys, outputs clear findings and runs as a pre-commit hook or CI check.', 'DevSecOps teams integrate gitleaks into local hooks and pipelines.'),
        C('Git and git filter-repo', 'Version control and a history-rewriting utility.', 'They let you create a safe lab repository and practise removing secrets from all commits.', 'Maintainers use git filter-repo to clean large repositories and remove sensitive files.'),
        C('pre-commit framework', 'A tool for managing Git hooks that run checks before each commit.', 'It makes prevention automatic and portable rather than relying on memory.', 'Open-source projects and companies standardise formatting, linting and secret checks with pre-commit.')
      ],
      frameworks: ['gitleaks', 'git filter-repo', 'pre-commit', 'GitHub secret scanning concepts'],
      tools: ['Git', 'gitleaks', 'git filter-repo', 'Python pre-commit framework', 'A locally created synthetic repository with fake secrets'],
      scope: {
        startingPoint: 'A local Git repository you create with three planted fake credentials that clearly use example or dummy formats, plus a free gitleaks binary.',
        boundary: 'A local practice repository only. No real keys, no public pushes of fake secrets that look like live credentials, no history rewriting on shared or real project repositories, and no testing against other people’s code.',
        completion: 'gitleaks finds all three planted secrets in the initial history, the cleaned clone shows no findings in any commit, a new staged fake secret is blocked by the pre-commit hook, and the rotation runbook lists revoke, replace, redeploy and monitor steps.'
      },
      stack: {
        recommended: ['gitleaks', 'git filter-repo', 'pre-commit hooks', 'A locally generated synthetic repo'],
        alternatives: ['TruffleHog for additional verification-focused scanning', 'GitHub secret scanning and push protection on a private test repo'],
        rationale: 'gitleaks is free, fast and works locally, so you can practise the complete detect-clean-prevent cycle without exposing anything real.'
      },
      prompt: {
        analogy: 'finding a locker code written in an old diary, changing the code and putting a checker at your desk before you write again',
        focus: 'Use only clearly fake secrets in a local lab. Always pair removal with rotation, and never teach history rewriting as the only response to a real leak.',
        checks: ['Run gitleaks on the full history and confirm all three planted secrets are reported with commit IDs.', 'Clone the cleaned repository fresh and confirm gitleaks reports zero findings across all commits.', 'Stage a new dummy secret and confirm the pre-commit hook blocks the commit with a helpful message.'],
        safeguard: 'using real API keys or tokens, publishing a repository containing realistic-looking secrets, or rewriting history of a real shared repository',
        firstQuestion: 'Which language and tooling does your practice repository use, and do you prefer a command-line or GUI Git workflow?',
        next: ['Add the gitleaks scan to a GitHub Actions workflow.', 'Explore Cloud Computing project 47 to build a CI pipeline with security checks.']
      }
    },
    {
      id: 'cyber-08',
      title: 'Container Vulnerability & Patch Report',
      category: 'Vulnerability Management',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Scan a deliberately outdated container image and its dependencies, prioritise real risk and produce a patch-and-rescan report.',
      outcome: 'Before-and-after scan reports, a risk-ranked remediation plan and a rebuilt image with at least three high-severity findings resolved.',
      goal: 'find and prioritise vulnerabilities in a containerised app and prove that patching and rebuilding genuinely reduces risk',
      challenge: 'separating exploitable risk from scanner noise when a base image reports hundreds of CVEs, many with no fix available',
      careers: ['Vulnerability management analyst', 'DevSecOps engineer', 'Security consultant'],
      intro: {
        simple: 'You will take an old demo container image, scan it with a free tool, choose which problems to fix first and rebuild the image with safer versions.',
        problem: 'Teams ship containers with outdated operating-system packages and libraries, and raw scanner output can be so noisy that nothing gets fixed.',
        beneficiaries: 'Development teams, platform engineers and organisations that need a practical patch process rather than a scary list.',
        create: 'A scan of an intentionally outdated public demo image or your own rebuilt outdated template app, a prioritisation matrix, a patched Dockerfile and a clean rescan comparison.'
      },
      eli5: [
        'Imagine a lunchbox packed with old food. Some things are just a little stale, but some are mouldy and should not be eaten.',
        'A scanner reads the labels and lists everything that might be bad. You do not throw away the whole lunchbox; you work out which items are risky and replace those.',
        'You pack a new lunchbox with fresh items and scan again.',
        'You write a note: these three mouldy things are gone, these two still need a different shop, and here is why.'
      ],
      concepts: [
        C('Software composition analysis', 'Identifying the libraries and packages inside an application and matching them to known vulnerabilities.', 'Most modern applications are mostly third-party dependencies, so hidden outdated packages are a major risk.', 'Security teams scan manifests, lockfiles and container images in every build.'),
        C('CVE and CVSS prioritisation', 'Using vulnerability identifiers, severity scores, exploit availability and whether the affected component is actually used to rank fixes.', 'A critical score in an unused package matters less than a medium issue reachable from the internet.', 'Vulnerability management programmes prioritise patching by exploitability and business context.'),
        C('Remediation and verification', 'Updating base images or dependencies, rebuilding, rescanning and documenting remaining accepted risk.', 'A fix is only proven when the rescan shows the finding gone and the app still works.', 'Patch management processes require verification and recorded exceptions.')
      ],
      technologies: [
        C('Trivy', 'An open-source scanner for container images, filesystems, repositories and configuration.', 'It produces readable severity tables for OS packages and language dependencies in seconds.', 'CI pipelines and security teams widely use Trivy for container scanning.'),
        C('Docker', 'A tool for building and running container images.', 'It lets you rebuild the app on a newer base image and compare scans immediately.', 'Container images are the standard deployment unit for cloud-native applications.'),
        C('Dependabot or Renovate (concept)', 'Automated dependency update tools that open pull requests for newer package versions.', 'They turn one-off patching into a continuous habit for real projects.', 'Open-source and commercial teams rely on automated dependency updates to reduce patch debt.')
      ],
      frameworks: ['Trivy', 'CVSS v3.1 / v4 severity', 'CIS Docker Benchmark basics'],
      tools: ['Docker', 'Trivy', 'A deliberately outdated public demo image or a small app with pinned old dependencies', 'GitHub or a local Git repo for the Dockerfile and reports'],
      scope: {
        startingPoint: 'Docker installed locally and permission to pull a deliberately outdated practice image, or a small container template with old dependency pins.',
        boundary: 'One local image, static scan and rebuild scanning. No exploitation, no scanning production registries, no runtime kernel tuning or security certification.',
        completion: 'The initial scan is saved and summarised by severity and fix availability, at least three high-severity findings with available fixes are resolved in a rebuilt image, the app still starts and responds after rebuild, and remaining unfixed findings have a documented reason and mitigation.'
      },
      stack: {
        recommended: ['Docker', 'Trivy', 'A small app template with deliberately outdated pins'],
        alternatives: ['Grype + Syft for scanning and SBOM generation', 'Docker Scout free tier'],
        rationale: 'Trivy needs no account, runs offline after downloading its database and reports OS and library issues together, which makes before-and-after comparison straightforward.'
      },
      prompt: {
        analogy: 'scanning a lunchbox for mouldy items, replacing the riskiest ones and scanning again to prove they are gone',
        focus: 'Prioritise by reachable risk, not just severity colour. Prove fixes with a rescan and a running app, and document residual risk honestly.',
        checks: ['Save the initial Trivy report as JSON and table, then count findings by severity and whether a fixed version exists.', 'Rebuild with updated base image and dependencies, start the app and test its main endpoint.', 'Rescan the rebuilt image and confirm the three targeted findings are gone, attaching both reports to the write-up.'],
        safeguard: 'scanning images from private registries you do not own, running untrusted containers on your main machine, or claiming the image is vulnerability-free after a single scan',
        firstQuestion: 'Which practice image or small app template will we scan, and how is the app supposed to be started and tested?',
        next: ['Generate an SBOM and add Trivy scanning to a GitHub Actions workflow.', 'Explore Cloud Computing project 03 to deploy patched containers through a repeatable pipeline.']
      }
    },
    {
      id: 'cyber-09',
      title: 'Encrypted File Exchange Toolkit',
      category: 'Cryptography in Practice',
      difficulty: 'Intermediate',
      duration: '4–6 hrs',
      statement: 'Set up a practical encrypted file exchange between two devices using modern tools, including key backup, verification and recovery.',
      outcome: 'A demonstrated encrypted file and folder workflow between two devices, with key backup, recovery tests and a plain-language user guide.',
      goal: 'protect files in transit and at rest using established encryption tools and prove that keys can be safely backed up and recovered',
      challenge: 'using encryption correctly without losing access forever or leaking keys through insecure backup and sharing habits',
      careers: ['Security engineer', 'Privacy consultant', 'IT support specialist'],
      intro: {
        simple: 'You will encrypt a test file on one device, send it safely to another and decrypt it. You will also practise protecting a folder and recovering access from a backup.',
        problem: 'Sensitive documents sent by email or stored on shared drives are often readable by anyone who gains access, and lost keys can make encrypted data permanently unusable.',
        beneficiaries: 'Students sending private documents, journalists protecting sources and small teams exchanging confidential files.',
        create: 'An age key pair for file encryption, a VeraCrypt encrypted container with a strong passphrase, a key backup and recovery test, and a clear guide explaining when to use each tool.'
      },
      eli5: [
        'Imagine putting a letter in a strong box and locking it with a special key. Only someone with the matching key can open it.',
        'For sending a letter to a friend, you use a box that only your friend’s key can open. You do not need to share your own secret key.',
        'For your own folder of letters, you use one box with a lock and keep the key safe, plus a spare copy locked away.',
        'You test locking, sending, opening and using the spare key, because a lock with a lost key is just a heavy brick.'
      ],
      concepts: [
        C('Public-key encryption', 'Using a key pair where the public key encrypts and the private key decrypts.', 'It lets you send encrypted files to someone without sharing a secret password first.', 'Secure messaging, code signing and website TLS rely on asymmetric cryptography.'),
        C('Symmetric encryption at rest', 'Encrypting a whole file or volume with one secret key or passphrase.', 'It protects stored data if a laptop or drive is lost, with fast performance for large files.', 'Full-disk encryption on laptops, phones and backup drives uses symmetric encryption.'),
        C('Key management', 'Generating, storing, backing up, rotating and revoking keys securely.', 'Strong encryption fails if keys are lost, stolen or stored beside the encrypted data.', 'Every organisation that encrypts data must define key custody and recovery procedures.')
      ],
      technologies: [
        C('age', 'A modern, simple command-line file encryption tool with small keys and clear syntax.', 'It makes public-key file encryption easy to understand, verify and automate compared with legacy PGP.', 'Developers and system administrators use age for encrypting backups, secrets and release artifacts.'),
        C('VeraCrypt', 'Open-source software for creating encrypted virtual disks and containers.', 'It gives you a practical encrypted folder that mounts like a normal drive across operating systems.', 'Privacy-conscious users and small organisations use VeraCrypt containers for sensitive files.'),
        C('GPG or age-keygen', 'Key generation and management utilities for file encryption.', 'They create and safeguard the identity keys used to encrypt and decrypt data.', 'Release engineers and security teams sign and encrypt files with these tools.')
      ],
      frameworks: ['age', 'VeraCrypt', 'GPG (optional comparison)', 'Key backup and recovery checklist'],
      tools: ['age and age-keygen', 'VeraCrypt', 'Two devices (or a VM as the second device)', 'Harmless test files and an encrypted container', 'Password manager for passphrases'],
      scope: {
        startingPoint: 'Two devices or a computer plus a virtual machine, and harmless dummy documents for all encryption and recovery tests.',
        boundary: 'File encryption with age and an encrypted container with VeraCrypt, including backup and recovery. No real sensitive documents, no full-disk encryption of your main computer, no custom cryptography and no key escrow service.',
        completion: 'A dummy file encrypted for a second recipient key decrypts correctly on the second device, the VeraCrypt container mounts, opens and locks correctly, a simulated lost-key recovery succeeds from backup, and a tampered ciphertext is rejected.'
      },
      stack: {
        recommended: ['age for file-level sharing', 'VeraCrypt for encrypted containers', 'Password manager for passphrases', 'Two devices or a VM'],
        alternatives: ['GPG for compatibility with PGP workflows', 'Cryptomator for encrypted cloud folders'],
        rationale: 'age offers minimal, modern file encryption with readable keys, while VeraCrypt covers the container use case that ordinary users often need; both are free and well documented.'
      },
      prompt: {
        analogy: 'sending letters in lockboxes that only your friend’s key opens, and keeping your own strongbox key safely backed up',
        focus: 'Never improvise cryptography. Use established tools with default modern algorithms, test recovery before trusting the setup, and use only dummy files.',
        checks: ['Encrypt a dummy file to the second device key, decrypt it there, and compare SHA-256 hashes of the original and recovered files.', 'Modify one byte of an encrypted file and confirm decryption fails with a clear error.', 'Delete keys from the primary device in a controlled test, recover from the secure backup and open both the file and the VeraCrypt container again.'],
        safeguard: 'encrypting real identity documents, storing backups on the same device as the encrypted data, or uploading private keys to cloud notes',
        firstQuestion: 'Which two devices or environments will you use, and what is your current experience with the command line?',
        next: ['Add encrypted backups of a project folder on a schedule.', 'Explore Cybersecurity project 57 to build team-wide habits around secrets.']
      }
    },
    {
      id: 'cyber-10',
      title: 'SOC Alert Triage Mini-Lab',
      category: 'Security Operations',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Deploy a small SIEM lab, generate safe log events, triage three alerts and produce an incident report with detection improvements.',
      outcome: 'A running Wazuh lab with sample authentication and file-integrity telemetry, a dashboard and three completed triage reports mapped to MITRE ATT&CK.',
      goal: 'practise the full alert lifecycle from detection to triage, containment advice and tuning, using only safe simulated events',
      challenge: 'correlating sparse log evidence into a defensible incident assessment without overreacting or missing real signals',
      careers: ['SOC analyst', 'Incident responder', 'Detection engineer'],
      intro: {
        simple: 'You will set up a small security monitoring system in a lab, create harmless simulated suspicious activity and work through alerts like a junior SOC analyst.',
        problem: 'Security tools generate thousands of alerts, and graduates often know theory but have never triaged evidence, written a timeline or tuned a noisy rule.',
        beneficiaries: 'Students aiming for SOC roles, IT teams building monitoring skills and anyone learning incident documentation.',
        create: 'A Wazuh all-in-one Docker lab, a test Linux or Windows VM agent, three simulated alert scenarios, a triage report for each and two detection tuning actions.'
      },
      eli5: [
        'Imagine a school security camera room. Screens show doors and hallways, and the cameras beep when something unusual happens.',
        'Sometimes the camera beeps because a cat walked past, not a burglar. Somebody has to look at the recording and decide what is really going on.',
        'The watcher writes down what happened, when, which camera saw it and what they did next.',
        'Then they adjust the camera so it does not beep at every cat, while still beeping at real problems.'
      ],
      concepts: [
        C('Alert triage', 'Reviewing an alert’s evidence, severity, context and validity to decide whether it is a true incident, benign or a false positive.', 'Triage turns a noisy queue into prioritised action and prevents alert fatigue from hiding real incidents.', 'SOC teams triage alerts around the clock using playbooks and threat intelligence.'),
        C('Detection tuning', 'Adjusting rules, thresholds and exclusions to reduce false positives without creating blind spots.', 'A rule that fires on every normal admin action gets ignored, which is as dangerous as no rule.', 'Detection engineering teams continuously tune SIEM rules based on incident outcomes.'),
        C('MITRE ATT&CK mapping', 'Linking observed attacker behaviour to a shared knowledge base of tactics and techniques.', 'It helps analysts understand adversary goals, coverage gaps and what to look for next.', 'Threat hunters and SOC reports map alerts and incidents to ATT&CK techniques.')
      ],
      technologies: [
        C('Wazuh', 'An open-source security platform combining log analysis, file integrity monitoring, vulnerability detection and active response.', 'It provides a realistic SIEM experience with a dashboard and agent on modest hardware in a local lab.', 'Organisations of many sizes use Wazuh for endpoint and log monitoring.'),
        C('Docker Compose', 'A tool for running multi-container applications from a configuration file.', 'It makes the Wazuh lab reproducible and easy to reset after experiments.', 'Self-hosted labs and small deployments frequently use Compose to run Wazuh and similar stacks.'),
        C('MITRE ATT&CK Navigator', 'A visual tool for mapping techniques and coverage.', 'It provides a standard vocabulary and a clear visual for your incident reports and detection gaps.', 'SOC and threat-hunting teams use ATT&CK Navigator in coverage reviews.')
      ],
      frameworks: ['Wazuh', 'MITRE ATT&CK', 'NIST SP 800-61 incident handling phases'],
      tools: ['Wazuh Docker single-node deployment', 'A local test VM running a Wazuh agent', 'Kali or a plain Linux VM for controlled authentication failure tests', 'MITRE ATT&CK Navigator', 'Google Docs incident report template'],
      scope: {
        startingPoint: 'A laptop or desktop with at least 8 GB RAM and Docker, a Wazuh single-node lab, and an isolated test VM with no personal data.',
        boundary: 'Local isolated lab with allowed synthetic tests: failed SSH logins against your own test VM, a modified test file and a suspicious process name. No scanning the internet, no attacking external systems, no real credentials and no malware.',
        completion: 'Wazuh ingests agent logs and shows FIM plus authentication alerts on the dashboard, all three scenarios are triaged with timelines, evidence, verdicts, ATT&CK mappings and response advice, and two tuning changes are documented with before-and-after alert counts.'
      },
      stack: {
        recommended: ['Wazuh Docker lab', 'A local Linux test VM agent', 'ATT&CK Navigator', 'Incident report template'],
        alternatives: ['Elastic Security SIEM free tier', 'Splunk Free with synthetic log files'],
        rationale: 'Wazuh is free, self-contained and includes both endpoint and log monitoring, so one small lab covers alert generation, triage and tuning without cloud costs.'
      },
      prompt: {
        analogy: 'a school camera room where someone checks what triggered the beep before calling it a burglar, then adjusts noisy cameras',
        focus: 'Stay strictly in an isolated lab with safe simulated activity. Label every scenario as a simulation and write evidence-based verdicts, not dramatic stories.',
        checks: ['Trigger each simulated scenario one at a time and export the matching Wazuh alert with timestamps and rule IDs.', 'Verify the incident timeline matches alert timestamps and note any gaps or duplicate events.', 'Apply two tuning changes, replay the same tests and compare alert counts before and after while confirming true positives still fire.'],
        safeguard: 'testing against any host you do not own, using real malware or credential-stealing tools, or exposing the Wazuh dashboard to the public internet',
        firstQuestion: 'How much RAM and disk can your lab machine spare, and which Linux distribution do you know best for the test VM?',
        next: ['Write a fourth detection rule for a scenario of your choice.', 'Explore Cloud Computing project 45 to combine security monitoring with service uptime alerting.']
      }
    }
  ]);
})();
