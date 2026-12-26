# 100 Projects

**Explore technology. Build real things. Discover your domain.**

100 Projects is a static, framework-oriented exploration platform for students and early learners. It holds **10 departments × 10 projects = 100 project briefs**. Each brief is a complete, self-contained challenge with a plain-language introduction, an "Explain Like I'm Five" walkthrough, learning outcomes, six capability cards, a scope boundary, a recommended stack, and a unique, copy-ready **AI mentor prompt** built from an 11-section template.

The interface is a **one-page dashboard with a Swiss + glassmorphism** visual language. A centred editorial intro — giant geometric type, orbit line-work and a frosted stats capsule — opens the home page, then the page becomes a full working dashboard: four live KPI cards, ten department modules, a three-step workflow rail, quick-access tiles and a closing self-assessment band. The palette stays **Deep Midnight Navy, Radiant Warm Gold, Horizon Sage, Crisp Alabaster and Charcoal Slate**, now applied through an International Typographic Style grid, heavy sans display type, mono indices and translucent frosted-glass panels. Inner pages share the same system: a floating frosted capsule header on the home page, a floating navy glass sidebar in the workspace, glass page headers and hairline-grid backgrounds.

The platform is a field guide: it gives you the brief and the mentor prompt. The student still plans, builds and demonstrates the project.

---

## Run it

No build step, no dependencies, no network access required.

**Option 1 — open directly**

Double-click `index.html` (or open it in any modern browser). Everything works from `file://`, including the hash router, the prompt generator and saved progress.

**Option 2 — local server** (recommended for clipboard reliability)

```bash
cd 100-projects
python3 -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/
```

Any static file server works. There is no back end and no API.

---

## Routes

The app is a hash-routed single page; every view is deep-linkable and reload-safe.

| Route | What it shows |
| --- | --- |
| `#/overview` (also `/`) | One-page dashboard: centred Swiss-style intro (orbit motif, frosted stats capsule, live progress), then KPI row, all 10 department modules with completion state, workflow rail, quick-access tiles and self-assessment CTA |
| `#/departments` | Directory of all 10 departments |
| `#/departments/<dept>` | One department and its exactly 10 project cards |
| `#/projects` | Search, filter and sort across all 100 projects (`?q=&dept=&difficulty=&status=&sort=`) |
| `#/projects/<dept>-01…10` | Project workspace: quick-jump pills, full brief (A–F), AI mentor chat (G), sticky tracking panel |
| `#/progress` | Overall %, department breakdown, completed / in-progress / reflection-only lists, reset |
| `#/discover` | "Discover Your Domain" self-assessment, interest overview, top-two blend and pathways |
| `#/about` | How the platform works, how to use the prompts, data and privacy notes |

Unknown routes and unknown department/project ids show a friendly 404 view.

### Project brief sections

- **A — Introduction:** simple explanation, problem, who benefits, what the student creates
- **B — Explain Like I'm Five:** four short steps
- **C — What will you learn?:** concept and technology cards with *what it is*, *why it matters* and *real-world use*, plus frameworks and tools
- **D — Why does this project matter?:** six capability cards
- **E — Expected outcome:** starting point, scope boundary, completion condition and showcase
- **F — Technology stack:** recommended stack, alternatives and rationale
- **G — AI mentor prompt:** unique per project, rendered as a ChatGPT-style conversation (your prompt as the message, a mentor preview and checks as the reply) with a composer bar, copy button, word count and jump link

The brief and the mentor prompt are always visible in the page — the **Project brief / AI mentor** pills scroll smoothly between them rather than hiding content behind tabs. The track panel (sticky sidebar on desktop, first card on narrow screens): status, completion confirmation, evidence, reflection.

---

## Progress, reflections and data

Everything the learner enters is stored **only in this browser** under `localStorage`:

- Key: `hundred-projects:v1`
- Shape: `{ version: 1, progress: { [projectId]: { status, outcomeConfirmed, evidence, completedAt, updatedAt, reflection, reflectionUpdatedAt } }, interests: { [deptId]: { enjoyment, confidence, understanding, desire } } }`
- Statuses: **Not started**, **In progress**, **Completed** (stored as `not-started`, `in-progress`, `completed`)
- Marking a project **Completed** opens a confirmation dialog showing the project's outcome and its three checks. The learner must tick *"I can demonstrate this outcome"* (and may add evidence such as a link or a short note) before the status is saved.
- Moving a completed project back to **In progress** or **Not started** clears the confirmation and evidence, but keeps the reflection.
- Reflection field: **"What did you learn from this project?"** — saved automatically after typing pauses.
- `Discover Your Domain` ratings are 1–5 for **Enjoyment**, **Confidence**, **Technical understanding** and **Desire to explore further**. Clicking the selected value again clears that rating. Ratings are optional.
- `Reset progress` on My Progress clears statuses, evidence and reflections but **keeps** the Discover self-assessment. `Clear all ratings` on Discover clears only the self-assessment.
- On load, stored state is normalised: unknown ids are dropped, out-of-range values are discarded, and a `completed` record without `outcomeConfirmed: true` is downgraded to `in-progress`. Corrupted JSON falls back to an empty state without breaking the app.
- If `localStorage` is available in another open tab, changes sync live (with a short toast).
- No data leaves the browser. There is no analytics, no tracking and no network request.

**Remaining** on My Progress means *not yet completed*: `remaining = 100 − completed`, so it includes projects in progress. **Overall %** is `completed ÷ 100`, rounded. A footnote on the page states both definitions.

### Discover Your Domain

Rate any of the 10 departments on the four signals above; ratings are optional and can be partial. The page shows a department-wise overview (average score, signals rated, a short reading), then blends the top two departments into an interdisciplinary suggestion. Four curated pathways are recognised when the top two match:

| Pathway | Departments |
| --- | --- |
| AI + Cloud | Artificial Intelligence & Machine Learning + Cloud Computing & Infrastructure |
| Data + Business Intelligence | Data Science & Intelligence + Enterprise Technology & Integration |
| Robotics + Computer Vision | Robotics, IoT & Embedded Systems + Artificial Intelligence & Machine Learning |
| Agentic AI + Enterprise Automation | Agentic AI & Autonomous Systems + Enterprise Technology & Integration |

Any other pair still gets a generic blend ("Dept A × Dept B") with one starter project from each — no specialisation is forced.

---

## Project structure

```
100-projects/
├── index.html              App shell (landing header + workspace sidebar/topbar), dialogs, script load order
├── styles.css              Swiss + glassmorphism design system and responsive layout
├── README.md
├── assets/
│   └── favicon.svg         Navy / gold compass mark
└── js/
    ├── schema.js           Tiny registry (window.HundredProjects)
    ├── departments.js      The 10 departments
    ├── data/
    │   ├── 01-digital.js   Each file registers exactly 10 projects
    │   ├── 02-data.js
    │   ├── 03-ai.js
    │   ├── 04-agentic.js
    │   ├── 05-cloud.js
    │   ├── 06-cyber.js
    │   ├── 07-software.js
    │   ├── 08-robotics.js
    │   ├── 09-enterprise.js
    │   └── 10-emerging.js
    ├── prompt.js           Deterministic 11-section AI mentor prompt generator
    ├── core.js             Namespace, state/localStorage, stats, fragments, dialogs, search
    ├── views/
    │   ├── overview.js     Home
    │   ├── departments.js  Department directory + department page
    │   ├── projects.js     Search, filters, sort, URL sync, empty states
    │   ├── project.js      Brief sections, tracking, completion gate, reflection, copy prompt
    │   ├── progress.js     Overall %, breakdown, lists, reset
    │   ├── discover.js     Self-assessment, overview, blend, pathways
    │   └── about.js        About
    └── app.js              Hash router, landing/dashboard shell switching, mobile drawer nav, quick search, focus, storage sync, toasts
```

### Architecture notes

- **No framework, no build, no dependencies.** Classic `<script>` tags (not ES modules) so the app also runs from `file://`.
- **Data-driven.** The seven views read from one catalogue; adding or editing a project in `js/data/*.js` automatically updates the home counts, department pages, search index, progress views, Discover starters and the prompt for that project.
- **Prompts are generated, not stored.** `js/prompt.js` blends the 11-section mentor template with each project's own fields (analogy, brief, goal, concepts, stack, scope, checks, safeguard, showcase, next steps), so the prompt can never drift from the brief. The prompt includes a "If I paste only this prompt…" header and asks the AI mentor to work one step at a time, verify understanding, enforce scope and refuse to do the work for the learner.
- **State layer** in `js/core.js` exposes `getState`, `setStatus`, `saveReflection`, `rateInterest`, `clearInterests`, `resetProgress` and derived stats. Views never touch `localStorage` directly.
- **Accessibility:** semantic landmarks and a single `h1` per view, skip link, focus management on route change and dialogs, labelled controls, `aria-pressed` / `aria-expanded` / `aria-current`, keyboard-operable dialogs (native `<dialog>` with Escape + backdrop cancel), live regions for status/toasts, and progress bars with ARIA values.
- **Shell & navigation:** the overview uses a floating frosted-glass capsule header with pill navigation on desktop; every inner view switches to a workspace with a floating navy glass sidebar, a frosted sticky top bar (context label, quick search, overall progress) and a deep navy gridded footer. At ≤1040 px the sidebar collapses into an off-canvas frosted navy drawer with scrim, Escape/outside-click close and focus return; the small-screen header is a compact solid bar (kept opaque so the fixed drawer stays correctly positioned) and the top bar keeps quick search and overall progress.
- **Quick search:** the workspace top bar (and `/` anywhere in the workspace) focuses a search field that jumps to `#/projects?q=…`, wired into the same search/filter engine as the All Projects page.
- **Visual tokens:** `js/core.js` exposes `App.deptAccent(dept)` so each department's catalogue accent is harmonised with the navy / gold / sage palette, while the raw catalogue data stays untouched.
- **Responsive:** tested at 1440, 1024, 768 and 390 px with no horizontal overflow; long prompt text wraps inside a scrollable message bubble, and the tracking panel moves above the brief on single-column layouts.

---

## Departments

| # | Department | Id | Focus |
| --- | --- | --- | --- |
| 01 | Digital Technologies | `digital` | digital confidence, web presence and human-centred no-code tools |
| 02 | Data Science & Intelligence | `data` | data literacy, visual analysis and evidence-led decisions |
| 03 | Artificial Intelligence & Machine Learning | `ai` | applied machine learning, model evaluation and responsible AI |
| 04 | Agentic AI & Autonomous Systems | `agentic` | tool-using AI, workflow automation and reliable guardrails |
| 05 | Cloud Computing & Infrastructure | `cloud` | reliable deployment, automation and cloud economics |
| 06 | Cybersecurity & Digital Trust | `cyber` | security auditing, threat awareness and defensive controls |
| 07 | Software & Product Engineering | `software` | product thinking, interface craft and shipping usable software |
| 08 | Robotics, IoT & Embedded Systems | `robotics` | sensing, embedded control and connected physical devices |
| 09 | Enterprise Technology & Integration | `enterprise` | business platforms, integration patterns and process automation |
| 10 | Emerging Technologies & Research | `emerging` | frontier technology experiments and evidence-based research |

---

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. Uses native `<dialog>`, CSS custom properties, CSS Grid, `:focus-visible` and `matchMedia`. No polyfills required for supported browsers.

## Privacy

Nothing is uploaded. Progress, reflections and self-assessment live in the browser's `localStorage` and can be cleared at any time from My Progress or Discover (or by clearing site data).
