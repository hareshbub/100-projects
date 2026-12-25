/* Department 02 — Data Science & Intelligence */
(function () {
  'use strict';
  window.HundredProjects.addProjects('data', [
    {
      id: 'data-01',
      title: 'Personal Finance Tracker & Dashboard',
      category: 'Personal Analytics',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Turn three months of income and spending records into a clear budget dashboard that shows where money goes and what to adjust.',
      outcome: 'A formula-driven Google Sheets tracker linked to a Looker Studio dashboard with spending categories, monthly trends and three money insights.',
      goal: 'transform raw income and spending entries into a trustworthy personal dashboard that supports a real budgeting decision',
      challenge: 'categorising inconsistent transactions consistently and choosing charts that reveal decisions instead of just decorating numbers',
      careers: ['Financial analyst', 'Data analyst', 'Budget consultant'],
      intro: {
        simple: 'You will record or import your own income and spending, sort each transaction into a category, and build a dashboard that shows your habits clearly.',
        problem: 'People often know roughly where their money goes but cannot say which categories are growing or how much they actually save each month.',
        beneficiaries: 'Students managing allowances or part-time income, young professionals and anyone who wants evidence before changing spending habits.',
        create: 'A categorised transactions table, a monthly summary sheet with formulas, and a one-page Looker Studio dashboard with three insights and one recommended change.'
      },
      eli5: [
        'Imagine your pocket money going into a piggy bank and then out again for snacks, bus rides and games.',
        'If you write down every coin that comes in and goes out, the piggy bank can tell you a story.',
        'You put the spending into groups, like food, travel and fun. Then you draw bars showing which group is biggest.',
        'At the end you can say, I spent too much on snacks this month, so next month I will pack lunch twice a week.'
      ],
      concepts: [
        C('Data categorisation', 'Grouping transactions into a fixed, consistent set of categories and subcategories.', 'Clear categories make trends comparable and stop one coffee from being counted as groceries.', 'Banks automatically classify transactions so customers can see spending patterns.'),
        C('Spreadsheet formulas', 'Using functions such as SUMIFS, XLOOKUP and pivot tables to calculate summaries automatically.', 'Formulas turn a flat transaction log into a reusable model that updates when new rows arrive.', 'Finance teams use spreadsheets and similar calculation engines for planning and reconciliation.'),
        C('Dashboard metrics', 'Headline numbers such as savings rate, category share and month-over-month change.', 'A few well-chosen metrics tell a story faster than pages of raw transactions.', 'Subscription businesses track monthly recurring revenue and churn in the same way.')
      ],
      technologies: [
        C('Google Sheets', 'A cloud spreadsheet with formulas, pivot tables and sharing.', 'It is where transactions are cleaned, categorised and summarised before visualisation.', 'Budgets, trackers and operational logs are commonly maintained in Sheets.'),
        C('Looker Studio', 'A free reporting tool that connects live to Google Sheets and other data sources.', 'It turns your monthly summary into a clean, refreshable dashboard you can open on any device.', 'Agencies, schools and startups use it for self-serve performance reporting.')
      ],
      frameworks: ['Google Sheets', 'Looker Studio', '50/30/20 budgeting principles (optional lens)'],
      tools: ['Google Sheets', 'Looker Studio', 'Google Forms for quick expense entry', 'Bank CSV exports'],
      scope: {
        startingPoint: 'At least one month, ideally three months, of anonymised income and spending data exported or typed into a transactions sheet.',
        boundary: 'One currency, up to 15 spending categories, three months of data and one dashboard page. No bank account connections, investment advice or forecasting models.',
        completion: 'The dashboard totals reconcile exactly with the transactions sheet, every transaction has a category, charts update when a new test row is added, and the written summary states three evidence-based insights with one specific recommended change.'
      },
      stack: {
        recommended: ['Google Sheets for data and formulas', 'Looker Studio for the dashboard', 'A fixed category list in a lookup tab'],
        alternatives: ['Excel with PivotCharts', 'Power BI Desktop connected to Excel'],
        rationale: 'Google Sheets keeps the data visible and easy to correct, while Looker Studio adds polished visual reporting without any coding or paid licence.'
      },
      prompt: {
        analogy: 'a piggy bank that tells you a story about where your coins come in and go out',
        focus: 'Protect privacy and accuracy: use anonymised or rounded amounts, reconcile every total, and avoid giving financial advice.',
        checks: ['Add up all transactions in the sheet and confirm the dashboard income, spending and savings totals match to the cent.', 'Add one dummy transaction and confirm the summary and charts update correctly.', 'Remove the category from one row and verify the uncategorised amount is visible rather than silently dropped.'],
        safeguard: 'uploading real bank statements or account numbers, connecting open banking, or sharing the dashboard publicly',
        firstQuestion: 'How many months of transactions do you have, and what are the top three money questions you want the dashboard to answer?',
        next: ['Add a simple budget-versus-actual comparison by category.', 'Explore Enterprise Technology to see how finance data flows through business systems.']
      }
    },
    {
      id: 'data-02',
      title: 'City Air Quality Story',
      category: 'Data Storytelling',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Investigate open air-quality data for one city and turn it into an honest visual story explaining when pollution peaks and who may be affected.',
      outcome: 'A published scrollytelling story with annotated charts, a cleaned dataset and a short methodology note.',
      goal: 'turn open air-quality measurements into an accurate visual story that helps residents understand local pollution patterns',
      challenge: 'working with missing sensor readings and explaining correlation without overclaiming causes',
      careers: ['Data journalist', 'Environmental analyst', 'Public policy researcher'],
      intro: {
        simple: 'You will download real air-quality readings for a city, clean them, look for patterns and explain what you found in a visual article.',
        problem: 'Air-quality data is public but hard to read, so residents rarely know when pollution is highest or how it varies across their city.',
        beneficiaries: 'City residents, parents, cyclists, local journalists and councillors who need clear evidence for everyday decisions.',
        create: 'A five-to-seven-section visual story with three annotated charts, a map or comparison panel, a limitations note and a linked data appendix.'
      },
      eli5: [
        'Air has tiny invisible bits in it, like dust and smoke, that can make it hard to breathe.',
        'Special machines around a city count those bits every hour. They write the numbers down like a weather diary.',
        'You read the diary and draw pictures of it. Maybe the air is worse in the morning, or near a busy road.',
        'Then you tell the story with simple words: here is what we found, here is what we do not know yet, and here is how to check for yourself.'
      ],
      concepts: [
        C('Air quality indices', 'Scales such as AQI or PM2.5 concentration that translate pollutant measurements into health-related categories.', 'You must know exactly which pollutant and unit you are charting, because different indices tell different stories.', 'City dashboards, weather apps and public-health alerts publish AQI values daily.'),
        C('Time-series analysis', 'Studying measurements ordered over time to find daily cycles, weekly patterns and unusual events.', 'Patterns by hour and season reveal when people are most exposed to polluted air.', 'Energy demand, website traffic and hospital admissions are all analysed as time series.'),
        C('Uncertainty and missing data', 'Communicating gaps, sensor calibration issues and the limits of what measurements can prove.', 'Credible stories admit what the data cannot show, especially when linking pollution to health or traffic.', 'Journalists and scientists annotate charts with caveats so readers do not overinterpret results.')
      ],
      technologies: [
        C('OpenAQ or city open-data portals', 'Public platforms offering historical air-quality measurements from official monitors and community sensors.', 'They supply real, citable observations for the city you choose.', 'Researchers, journalists and app developers pull environmental data from these portals.'),
        C('Flourish', 'A web-based visualisation tool for line charts, maps, scrollytelling and animated annotations.', 'It turns cleaned data into publication-quality interactive charts that embed easily.', 'Newsrooms and research teams use Flourish for interactive graphics.'),
        C('Datawrapper', 'A publishing-focused chart tool known for clean, responsive and accessible graphics.', 'It is ideal for simple annotated charts with clear labels and mobile layouts.', 'News organisations publish quick, trustworthy charts with Datawrapper every day.')
      ],
      frameworks: ['Flourish', 'Datawrapper', 'OpenAQ API or city open data'],
      tools: ['Google Sheets or Excel', 'Flourish', 'Datawrapper', 'Google Sites or Notion for the story page'],
      scope: {
        startingPoint: 'One city, one primary pollutant such as PM2.5, and at least three months of hourly or daily open data from a named source.',
        boundary: 'One pollutant, one city, up to three locations, three main charts and a 600–900 word visual story. No health-risk prediction, sensor hardware or causal claims.',
        completion: 'Every chart uses the same cleaned dataset and stated units, the story explains two genuine patterns and one limitation, and a reader can trace every claim to a linked source or appendix.'
      },
      stack: {
        recommended: ['OpenAQ or city open data', 'Google Sheets for cleaning', 'Flourish for charts', 'Google Sites for publishing'],
        alternatives: ['Datawrapper + Notion', 'Tableau Public + Medium or Carrd'],
        rationale: 'Flourish handles scroll-driven annotations and responsive charts gracefully, while Sheets keeps the cleaning steps auditable and Google Sites hosts the final story for free.'
      },
      prompt: {
        analogy: 'reading a weather diary written by air-sensing machines and turning it into a clear picture story',
        focus: 'Never imply that a pattern proves a cause. Name the pollutant, the unit, the location and the data gaps every time.',
        checks: ['Spot-check ten raw readings against the cleaned sheet and confirm units and timestamps match local time.', 'Confirm each chart can be read on a phone without zooming and has a plain-language title.', 'Ask one reader to state the main finding and one limitation after reading the story; revise if they cannot.'],
        safeguard: 'making health claims or medical recommendations, comparing sensors with different calibration without saying so, or presenting incomplete data as the full picture',
        firstQuestion: 'Which city and pollutant interest you most, and what makes this place personally meaningful?',
        next: ['Add a seasonal comparison using a full year of data.', 'Explore Artificial Intelligence to build a simple pollutant forecasting experiment with proper validation.']
      }
    },
    {
      id: 'data-03',
      title: 'Retail Sales Performance Cockpit',
      category: 'Business Intelligence',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build a three-page Power BI report that helps a retail manager monitor revenue, margin and product performance and act on weak areas.',
      outcome: 'A Power BI report with a clean data model, reusable DAX measures, three themed pages and a written executive summary.',
      goal: 'turn retail order data into an interactive cockpit that shows where sales are strong, where margin is leaking and what to investigate next',
      challenge: 'modelling messy order data correctly before writing measures, so every visual tells a consistent story',
      careers: ['Business intelligence analyst', 'Commercial analyst', 'Reporting developer'],
      intro: {
        simple: 'You will take a retail sales dataset, shape it into a proper model and build an interactive report that managers can filter by region, category and time.',
        problem: 'Retail teams often receive static spreadsheets that are slow to update and hide which products, regions or discounts are hurting profit.',
        beneficiaries: 'Store managers, category buyers, finance partners and executives who need fast answers about performance.',
        create: 'A Power BI file with a star-shaped model, at least eight DAX measures and three report pages: Executive Overview, Product & Margin, and Regional Drill-down.'
      },
      eli5: [
        'Imagine a shop with thousands of receipts. Looking at every receipt one by one would take forever.',
        'You sort the receipts into neat piles: who sold what, where, when and for how much. Each pile becomes a table.',
        'Then you put a control panel on top. Buttons let you look at one city or one toy category, and the numbers change straight away.',
        'The shop owner can see in ten seconds which toys sell well and which ones cost more to sell than they earn.'
      ],
      concepts: [
        C('Star schema', 'A data model with a central fact table of transactions linked to dimension tables such as Date, Product, Store and Customer.', 'It keeps calculations fast and consistent because every visual filters through the same relationships.', 'Data warehouses for banks, airlines and retailers are designed around star and snowflake schemas.'),
        C('DAX measures', 'Expressions in Power BI that calculate values such as Total Sales, Gross Margin % and Year-over-Year Growth dynamically.', 'Measures respond to filters and slicers, so one definition serves every visual correctly.', 'BI teams maintain curated measure libraries instead of recalculating KPIs in each spreadsheet.'),
        C('Drill-down design', 'Structuring report pages so users move from a summary to the exact region, category or product causing a change.', 'Managers need to move from what happened to where and why without exporting raw data.', 'Executive dashboards in SaaS, retail and logistics are built around this question hierarchy.')
      ],
      technologies: [
        C('Power BI Desktop', 'Microsoft’s business intelligence tool for data modelling, DAX and interactive report design.', 'It provides an industry-standard workflow from raw data to governed, interactive reports at no cost for desktop authoring.', 'Finance, retail and operations teams use Power BI for daily KPI reporting.'),
        C('Power Query', 'The data transformation engine inside Power BI and Excel.', 'It cleans, merges and types source tables before they reach the report model, and steps can be refreshed.', 'Analysts use Power Query to combine CSV exports, databases and spreadsheets repeatably.')
      ],
      frameworks: ['Power BI Desktop', 'Power Query', 'DAX', 'Star schema modelling'],
      tools: ['Power BI Desktop', 'Sample retail dataset (for example Superstore or a Kaggle retail dataset)', 'Excel for source checks'],
      scope: {
        startingPoint: 'A messy but public retail orders dataset with order date, region, product category, sales, quantity, discount and profit columns.',
        boundary: 'One clean data model, three report pages, eight to twelve measures and a one-page executive summary. No publishing to a paid Power BI workspace, row-level security or real-time streaming.',
        completion: 'Model relationships are validated, report totals reconcile to the source dataset, every measure returns correct results under at least two slicer combinations, and the executive summary names three findings with suggested actions.'
      },
      stack: {
        recommended: ['Power BI Desktop', 'Power Query for shaping', 'A star schema with a marked Date table'],
        alternatives: ['Looker Studio + BigQuery sandbox', 'Tableau Public with extracted data'],
        rationale: 'Power BI Desktop is free, widely requested in analyst roles and teaches modelling and DAX skills that transfer directly to enterprise BI work.'
      },
      prompt: {
        analogy: 'sorting thousands of shop receipts into labelled piles and building a control panel above them',
        focus: 'Get the data model right before designing visuals. Every chart must reconcile to the same measures and answer a named business question.',
        checks: ['Compare Total Sales, Total Profit and Order Count in the report against a pivot table built directly in Excel or Sheets.', 'Check that every page responds correctly to the date slicer and that Year-over-Year Growth shows blank rather than wrong values when prior-year data is missing.', 'Verify with Performance Analyzer that no visual takes more than three seconds on the sample data.'],
        safeguard: 'connecting real company data, publishing reports containing confidential sales figures, or changing a shared workspace',
        firstQuestion: 'Which decisions should this retail cockpit support first: revenue growth, margin protection or stock planning?',
        next: ['Add a forecast scenario using Power BI’s built-in forecasting.', 'Explore Software & Product Engineering to embed insight into a product interface.']
      }
    },
    {
      id: 'data-04',
      title: 'Survey Insights with Python & pandas',
      category: 'Data Analysis',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Analyse a real survey dataset with Python notebooks to find meaningful patterns, then communicate five findings for a non-technical audience.',
      outcome: 'A reproducible Google Colab notebook, a clean chart pack and a two-page findings memo for decision-makers.',
      goal: 'use a small amount of Python to clean and analyse survey responses and turn them into clear, decision-ready findings',
      challenge: 'handling messy multi-select answers and missing responses without letting small subgroup differences look bigger than they are',
      careers: ['Data analyst', 'UX researcher', 'Monitoring and evaluation officer'],
      intro: {
        simple: 'You will load survey responses into a Google Colab notebook, tidy the columns and use pandas to compare groups and answer questions.',
        problem: 'Survey data is full of half-finished answers, mixed formats and long open comments, so teams often skip analysis or rely on one or two loud opinions.',
        beneficiaries: 'Student societies, programme managers, HR teams and researchers who collect feedback and need to act on it confidently.',
        create: 'A notebook that reads the raw CSV, documents each cleaning step, computes group comparisons and saves charts, plus a short memo translating five findings into recommendations.'
      },
      eli5: [
        'Imagine your class fills in a paper about your favourite subjects. Some people skip questions, and some write long answers in different ways.',
        'You stack all the papers neatly and count the answers. A helper called pandas does the counting for you so you do not make mistakes.',
        'You compare groups, like year one students and year two students, and draw simple charts.',
        'Then you write a short letter saying: here are the five most important things we learned and what we should do next.'
      ],
      concepts: [
        C('DataFrames', 'pandas tables with labelled columns and rows for filtering, grouping and summarising data.', 'They are the working surface for almost every data cleaning and analysis task in Python.', 'Analysts at every kind of organisation use DataFrames for tabular data.'),
        C('Missing-data handling', 'Deciding whether to drop, keep or impute unanswered or invalid survey responses and stating the choice.', 'Silent dropping can hide bias; honest treatment keeps findings trustworthy.', 'Clinical trials, polling firms and customer research teams all document missing-data rules.'),
        C('Group comparison', 'Comparing averages or proportions across segments such as year group, role or usage frequency.', 'Segments reveal improvements that an overall average hides, but small groups need cautious interpretation.', 'Product teams compare activation and retention across cohorts in exactly this way.')
      ],
      technologies: [
        C('Google Colab', 'A free cloud notebook that runs Python in the browser with no installation.', 'It gives you pandas, plotting libraries and shareable notebooks from any laptop.', 'Data science learners and professional teams use Colab for quick analysis and collaboration.'),
        C('pandas', 'Python’s most widely used library for tabular data manipulation.', 'It reads CSV and Excel files, cleans columns, groups records and computes summaries in a few readable lines.', 'Data analysts and researchers use pandas for reporting and exploratory analysis.'),
        C('Matplotlib or Seaborn', 'Python visualisation libraries for static charts embedded in notebooks.', 'They make patterns visible during analysis and produce consistent images for the findings memo.', 'Scientific papers and internal reports routinely include Matplotlib charts.')
      ],
      frameworks: ['pandas', 'Matplotlib / Seaborn', 'Jupyter notebook conventions', 'Google Colab'],
      tools: ['Google Colab', 'Google Forms or a public survey dataset', 'Google Docs for the findings memo'],
      scope: {
        startingPoint: 'A survey CSV with at least 30 responses and five to ten questions, collected by you or downloaded from a public repository.',
        boundary: 'One dataset, three research questions, five final findings and descriptive analysis only. No machine learning, weighting or causal claims.',
        completion: 'The notebook runs from a fresh runtime to the final chart without errors, every research question has a result with sample size shown, and a non-technical reader can explain the five memo findings accurately.'
      },
      stack: {
        recommended: ['Google Colab', 'pandas', 'Seaborn', 'Google Docs for the memo'],
        alternatives: ['Jupyter Notebook locally with Anaconda', 'R with tidyverse and RStudio Cloud'],
        rationale: 'Colab removes installation friction and lets your AI mentor explain short pandas snippets line by line, while the memo keeps the focus on communication rather than code volume.'
      },
      prompt: {
        analogy: 'sorting a pile of class surveys with a helpful robot that counts and compares answers',
        focus: 'Teach just enough Python to be useful. Prefer short, readable pandas code, and never analyse a subgroup with fewer than ten responses without a warning.',
        checks: ['Restart the Colab runtime and run all cells from top to bottom without errors.', 'Cross-check two computed percentages manually against the raw CSV.', 'Count missing responses before and after cleaning and confirm the numbers add up with no rows silently lost.'],
        safeguard: 'uploading real survey responses containing names, emails or sensitive opinions, or drawing conclusions about named individuals or small groups',
        firstQuestion: 'What survey data do you have access to, and which three questions should the analysis answer?',
        next: ['Repeat the analysis in a fresh notebook without AI help to test your understanding.', 'Explore AI & ML to build a simple text classifier for open-ended survey comments.']
      }
    },
    {
      id: 'data-05',
      title: 'Football Team Analytics Scouting Board',
      category: 'Sports Analytics',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Build an interactive scouting board that compares football players on playing style, output and possession metrics for a specific team need.',
      outcome: 'A Tableau Public dashboard comparing at least five players, with filters, a shortlist and a written scouting recommendation.',
      goal: 'turn public football performance data into an interactive scouting board that supports a clear, evidence-based recruitment shortlist',
      challenge: 'comparing players fairly across different positions and minutes played instead of ranking raw totals',
      careers: ['Sports analyst', 'Performance analyst', 'Scouting data coordinator'],
      intro: {
        simple: 'You will choose a team style and a position to scout, then analyse public football statistics and build a dashboard to compare candidate players.',
        problem: 'Clubs and fans often judge players by goals or reputation alone, ignoring minutes played, role and how well a player fits the team’s style.',
        beneficiaries: 'Student football clubs, fantasy managers, coaches and aspiring analysts who want transparent, defensible player comparisons.',
        create: 'A cleaned player dataset, a Tableau Public dashboard with percentile or per-90 comparisons, a positional filter and a three-player shortlist with rationale.'
      },
      eli5: [
        'Imagine picking players for your school football team. You would not just count who scored the most goals last year.',
        'Some players play many more minutes than others, and defenders and strikers have different jobs.',
        'So you compare players by what they do in the same amount of time, and by the job they are asked to do.',
        'You draw a picture board where you click a position and see who passes well, who tackles well and who fits your team’s style.'
      ],
      concepts: [
        C('Per-90 metrics', 'Statistics scaled to a standard 90-minute match instead of raw season totals.', 'They let you compare a substitute who played 600 minutes fairly with a regular who played 2,700.', 'Professional analytics departments use per-90 rates for almost every on-ball metric.'),
        C('Percentile ranks', 'Showing where a player sits compared with others in the same position and league.', 'A defender’s passing number means little until you know whether it is high or low for defenders in that competition.', 'Radar charts and scouting profiles commonly present percentile ranks.'),
        C('Data provenance', 'Knowing where each metric came from, how it was defined and what its limitations are.', 'Scouting conclusions are only as credible as the dataset, and some public sources have gaps in defensive or off-ball data.', 'Newsrooms and research teams publish source notes so readers can judge data quality.')
      ],
      technologies: [
        C('Tableau Public', 'A free visual analytics platform for building interactive dashboards and publishing them online.', 'It handles filters, parameters and comparative charts that make a scouting board feel like a real analysis tool.', 'Sports desks, newsrooms and consultancies use Tableau for public and internal dashboards.'),
        C('FBref or Kaggle football datasets', 'Public sources of standard, shooting, passing and possession statistics for players and teams.', 'They provide the raw performance data needed for fair comparisons across a league.', 'Analysts and journalists regularly draw on these datasets for player profiles.')
      ],
      frameworks: ['Tableau Public', 'Percentile ranking', 'Role-based comparison'],
      tools: ['Tableau Public', 'Google Sheets or Python for preprocessing', 'FBref or Kaggle dataset', 'Figma for layout sketch (optional)'],
      scope: {
        startingPoint: 'One league, one transfer window or season, a target position group of at least 20 players and a clearly described team style.',
        boundary: 'One league and position group, at least five player comparisons, per-90 and percentile metrics, one dashboard and a 200-word shortlist rationale. No tracking-data analysis, injury prediction or transfer value estimates.',
        completion: 'Every metric is explained on the dashboard, per-90 numbers reconcile with raw totals and minutes, filters return sensible player sets, and the shortlist names three players with one strength and one risk each.'
      },
      stack: {
        recommended: ['Tableau Public', 'FBref data', 'Google Sheets for preparation'],
        alternatives: ['Power BI Desktop', 'Python + matplotlib for a static scouting report'],
        rationale: 'Tableau Public is free, widely used and makes interactive percentile comparisons straightforward, while preparation in Sheets keeps the data logic transparent.'
      },
      prompt: {
        analogy: 'picking a school football team by comparing what players do in the same match time and in the same job',
        focus: 'Make every comparison fair: same position group, per-90 normalisation, modern seasons only, and visible data sources.',
        checks: ['Recompute one player’s per-90 metric by hand from minutes and raw totals.', 'Change the position filter and confirm only eligible players appear with percentiles recalculated within that group.', 'Ask someone who does not follow football to identify the best passer from the dashboard without help.'],
        safeguard: 'making public claims about real named players’ character or transfer value, or uploading scraped data that breaks a source’s terms',
        firstQuestion: 'Which league, position group and team style should the scouting board focus on?',
        next: ['Add a team-fit scoring model and test how sensitive the shortlist is to weight changes.', 'Explore AI & ML to apply clustering to discover player archetypes.']
      }
    },
    {
      id: 'data-06',
      title: 'Customer Churn Early-Warning Dashboard',
      category: 'Customer Analytics',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Analyse subscription customer data to find which segments leave most often, why, and which accounts deserve retention attention first.',
      outcome: 'A retention dashboard with churn rate, segment comparisons, risk indicators and a prioritised action list for three customer groups.',
      goal: 'use customer and billing data to explain churn patterns and help a retention team decide who to contact first and why',
      challenge: 'distinguishing useful churn signals from noise and avoiding recommendations that would just annoy loyal customers',
      careers: ['Customer insights analyst', 'Retention analyst', 'Product data analyst'],
      intro: {
        simple: 'You will study a subscription dataset to see who cancels, when they leave and what their accounts have in common. Then you will turn that into a dashboard and a practical action plan.',
        problem: 'Businesses often discover churn only after customers leave, and blanket discounts waste money on people who were never going to cancel.',
        beneficiaries: 'Customer success teams, subscription founders, marketing managers and customers who benefit when support reaches them before frustration turns into cancellation.',
        create: 'A cleaned subscription dataset, a churn dashboard with cohort and segment views and a one-page retention brief with three targeted actions.'
      },
      eli5: [
        'Imagine a comic club where some members stop coming. Every month a few leaves.',
        'You look at when members joined, what plan they chose and how often they came. You notice that people who visit once in the first week usually stay longer.',
        'You draw a chart showing which groups leave the most, like members who never came to a meeting.',
        'Then you decide to call those new members after their first week to see if they need help.'
      ],
      concepts: [
        C('Churn rate', 'The share of customers who cancel or fail to renew during a period.', 'It is the headline health metric for subscription businesses and must be defined consistently by period and customer count.', 'Streaming services, telecoms and software companies report churn every month.'),
        C('Cohort analysis', 'Grouping customers by shared start date or behaviour and comparing how each group behaves over time.', 'Cohorts reveal whether newer customers are leaving faster and whether an onboarding change actually helped.', 'Product teams use retention curves by signup month to judge feature launches.'),
        C('Segmentation', 'Dividing customers by contract type, usage, tenure or support history to find meaningful differences.', 'A single overall churn number hides the small groups driving most of the loss.', 'Banks and retailers segment customers for service, pricing and campaign targeting.')
      ],
      technologies: [
        C('Power BI or Looker Studio', 'Dashboard tools for visualising churn, retention and segment breakdowns interactively.', 'They let the retention team filter by contract, tenure or service type and see the at-risk groups immediately.', 'Customer success and marketing teams monitor churn dashboards weekly.'),
        C('Power Query or Google Sheets', 'Tools for cleaning subscription records, deriving tenure bands and validating billing status.', 'Reliable segments and cohort labels depend on careful transformation before any chart is built.', 'Analysts prepare customer extracts with these tools before loading them into a BI platform.'),
        C('Public Telco Customer Churn dataset', 'A widely used open dataset with contract, services, tenure and churn labels.', 'It offers realistic patterns for practice without exposing a real company’s customers.', 'It is commonly used in analytics courses and portfolio projects to demonstrate retention analysis.')
      ],
      frameworks: ['Power BI or Looker Studio', 'Cohort analysis', 'RFM-style segmentation (recency, frequency, value)'],
      tools: ['Power BI Desktop or Looker Studio', 'Google Sheets or Power Query', 'Telco Customer Churn dataset from Kaggle or IBM sample data'],
      scope: {
        startingPoint: 'A public subscription churn dataset with a clear churn definition and fields for tenure, contract, services and charges.',
        boundary: 'Descriptive and diagnostic analysis with a dashboard and three recommendations. No predictive machine-learning model, no real customer data and no discount budget calculations beyond simple illustrative estimates.',
        completion: 'The dashboard defines churn exactly, overall churn reconciles with the source, three segments show a clear difference from the average with sample sizes, and each recommendation names a target group, action and success measure.'
      },
      stack: {
        recommended: ['Power BI Desktop', 'Power Query', 'A public Telco Customer Churn dataset'],
        alternatives: ['Looker Studio connected to Google Sheets', 'Tableau Public for a portfolio-friendly publish'],
        rationale: 'The dataset contains the right mix of contract, service and tenure fields to practise diagnosis, and either BI tool can build the report without code.'
      },
      prompt: {
        analogy: 'a comic club noticing which members stop coming and why, so helpers can check in before they leave',
        focus: 'Keep the analysis diagnostic rather than predictive, always show group sizes, and make recommendations ethical rather than manipulative.',
        checks: ['Compute the overall churn rate by hand from the source and match it to the dashboard KPI.', 'For each highlighted segment, verify the customer count and churn rate against a pivot table.', 'Test the dashboard with two filter combinations and confirm no visual shows misleadingly small groups without a warning.'],
        safeguard: 'using real customer or subscriber data, naming real companies from the sample data, or recommending deceptive retention tactics',
        firstQuestion: 'What counts as churn in this dataset, and which three customer segments are you most curious about?',
        next: ['Add a simple logistic regression baseline in Colab and compare its lift against your segment rules.', 'Explore Agentic AI to design a consent-based retention follow-up workflow.']
      }
    },
    {
      id: 'data-07',
      title: 'Public Transport Equity Explorer',
      category: 'Civic Data',
      difficulty: 'Intermediate',
      duration: '7–9 hrs',
      statement: 'Combine open transport, population and accessibility data to explore whether some neighbourhoods are less served by frequent public transport.',
      outcome: 'An interactive equity explorer with map layers and charts, plus a short briefing note with three planning questions for local decision-makers.',
      goal: 'combine open civic datasets so residents and planners can see where public transport service is strongest and where gaps may leave people behind',
      challenge: 'joining datasets with different geographic boundaries and presenting gaps without implying that every difference is unfair',
      careers: ['Urban data analyst', 'Transport planner', 'Civic technologist'],
      intro: {
        simple: 'You will gather open data about bus or train stops, timetables and neighbourhood populations, then build an explorer that compares service levels across areas.',
        problem: 'Transport decisions affect access to jobs, schools and healthcare, yet residents rarely see how service frequency and accessibility vary from one neighbourhood to another.',
        beneficiaries: 'Residents, transport advocates, city planners and journalists who want transparent evidence for local transport conversations.',
        create: 'A cleaned neighbourhood table, an interactive map with service-frequency layers and a briefing note that explains three patterns, three questions and the limits of the data.'
      },
      eli5: [
        'Think of a city map with buses moving around it like ants. Some streets get many buses, and some get only a few.',
        'You count how often buses come in each area and compare it with how many people live there and where schools and clinics are.',
        'When you colour the map, you can see which parts have lots of buses and which parts are far from any bus.',
        'You show the map to people who plan the city and ask them: should we add a bus here?'
      ],
      concepts: [
        C('Geospatial joins', 'Matching data from one table to areas on a map using shared boundaries or coordinates.', 'Transport stops and neighbourhood statistics only become comparable after they are connected through a consistent geography.', 'Delivery companies, emergency services and census analysts join data by location every day.'),
        C('Service frequency', 'How many trips serve a stop or corridor per hour, by time of day and day of week.', 'A stop nearby is not useful if a bus only comes twice a day, so frequency is a better access measure than distance alone.', 'Transport authorities publish service-frequency maps and accessibility scores.'),
        C('Equity indicators', 'Measures comparing service levels with population needs such as car ownership, age, income or disability.', 'They help a city ask whether service follows need, without pretending the data proves unfairness on its own.', 'Public-health and urban-planning teams use equity indicators to target funding.')
      ],
      technologies: [
        C('Flourish or Datawrapper', 'Visualisation tools for interactive maps, scatter plots and region comparisons.', 'They make geographic patterns accessible to non-technical readers without GIS software.', 'Civic newsrooms and research groups embed these maps in online reports.'),
        C('Kepler.gl or Google My Maps', 'Web mapping tools for plotting stops, routes and neighbourhood layers.', 'They let you inspect geographic coverage visually and share an exploratory map with others.', 'Planners and logistics analysts use web maps to explore routes and service areas.'),
        C('Open city and GTFS data', 'Public transport timetables (GTFS), stop locations and neighbourhood statistics published by cities.', 'They provide the factual base for measuring service by area and time of day.', 'Journey planners, transit apps and researchers rely on GTFS feeds worldwide.')
      ],
      frameworks: ['GTFS', 'Flourish or Datawrapper', 'Kepler.gl or Google My Maps'],
      tools: ['Google Sheets or Python for data preparation', 'Kepler.gl', 'Flourish', 'Google Sites or Notion'],
      scope: {
        startingPoint: 'One city with an open GTFS feed or stop list, neighbourhood boundary data and one additional need indicator such as car ownership or population density.',
        boundary: 'Up to 20 neighbourhoods, one service-frequency measure for a defined time window, one map and two supporting charts. No routing engine, real-time arrivals or causal claims about investment decisions.',
        completion: 'Every neighbourhood has a service value or is explicitly marked as missing, the map colours match the table, and the briefing note includes three patterns, three questions and at least two stated limitations.'
      },
      stack: {
        recommended: ['City open data and GTFS feed', 'Google Sheets for the neighbourhood table', 'Kepler.gl for exploration', 'Flourish for the published explorer'],
        alternatives: ['QGIS Desktop for deeper spatial analysis', 'Tableau Public with map layers'],
        rationale: 'The workflow moves from exploratory mapping in Kepler.gl to a reader-friendly Flourish view, and uses the city’s own published data so results can be checked.'
      },
      prompt: {
        analogy: 'colouring a city map to see where buses come often and where some neighbours are left far from a ride',
        focus: 'Be precise about definitions: what counts as frequent service, which boundary version is used, and what the data cannot tell us about fairness.',
        checks: ['Check that the sum of neighbourhood populations matches the published city total within a small stated tolerance.', 'Pick three stops and confirm their weekday frequency in the explorer matches the GTFS feed.', 'Have one reader identify the two most underserved areas from the map without explanation.'],
        safeguard: 'making claims that specific neighbourhoods are neglected without checking data gaps, or publishing maps that could stigmatise communities',
        firstQuestion: 'Which city and type of transport should we study, and what would make the explorer genuinely useful to a local resident?',
        next: ['Add a travel-time calculation to schools or clinics using a routing engine.', 'Explore Agentic AI to let residents ask natural-language questions of the data.']
      }
    },
    {
      id: 'data-08',
      title: 'Grocery Price Inflation Tracker',
      category: 'Consumer Data',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Track a fixed basket of everyday groceries over several weeks and publish an interactive chart showing which items are rising fastest.',
      outcome: 'A maintained price-tracking sheet, an interactive Datawrapper chart and a short methodology note explaining the basket and its limits.',
      goal: 'measure and communicate changes in the cost of an everyday grocery basket using consistent data collection and clear charts',
      challenge: 'collecting comparable prices from week to week when pack sizes, promotions and stores keep changing',
      careers: ['Market research analyst', 'Consumer journalist', 'Retail pricing analyst'],
      intro: {
        simple: 'You will choose a basket of groceries, record their prices each week and chart how the total and individual items change over time.',
        problem: 'Official inflation figures cover the whole economy, so people struggle to connect them to the weekly shop they actually pay for.',
        beneficiaries: 'Students, households, student journalists and consumer groups who want a transparent, local view of rising food costs.',
        create: 'A Google Sheet with a fixed basket, unit prices, weekly entries and checks, plus a Datawrapper line or bar chart and a methodology note.'
      },
      eli5: [
        'Every week your family buys the same things at the shop: milk, bread, rice, eggs and soap.',
        'You write down how much each one costs. Sometimes the packet gets smaller even when the price stays the same.',
        'To be fair, you compare the price for the same amount, like one litre of milk or one kilogram of rice.',
        'After a few weeks you draw a line that goes up or down, and you show everyone which items changed the most.'
      ],
      concepts: [
        C('Fixed basket', 'A defined set of products and quantities tracked consistently over time.', 'Keeping the basket unchanged means price changes reflect the market rather than different products being added.', 'Statistics agencies calculate consumer price indices from carefully selected baskets of goods.'),
        C('Unit price', 'The cost per standard unit, such as per kilogram, litre or 100 grams.', 'It allows fair comparison when pack sizes or brands differ between stores and weeks.', 'Supermarket shelf labels increasingly show unit prices so shoppers can compare value.'),
        C('Index numbers', 'Expressing each period relative to a base period, for example base month = 100.', 'An index makes it easy to combine items and compare percentage changes over time.', 'Inflation reports, wage indexes and stock indices all use base-period normalisation.')
      ],
      technologies: [
        C('Google Sheets', 'A shared spreadsheet for structured weekly data entry and formulas.', 'It keeps the basket, observations and calculations in one auditable place that works on a phone in a shop.', 'Price collectors, small businesses and researchers use Sheets for ongoing logs.'),
        C('Datawrapper', 'A charting tool designed for clear, responsive, embeddable data graphics.', 'It turns the index table into an accurate, annotated chart that looks professional on any device.', 'Consumer journalists publish price and election charts with Datawrapper.')
      ],
      frameworks: ['Google Sheets', 'Datawrapper', 'Consumer price index principles'],
      tools: ['Google Sheets', 'Datawrapper', 'Phone camera for shelf-edge labels', 'Google Forms (optional quick entry)'],
      scope: {
        startingPoint: 'A basket of 10–15 common groceries, two or three stores you can visit, and a four-week collection calendar.',
        boundary: 'One local area, one basket, four weekly observations and simple unweighted index calculations. No scraping of retailer websites, national inflation claims or automated price collection that breaks terms of use.',
        completion: 'At least four complete weekly observations exist for every item, unit prices are calculated for all entries, a missing price is visibly marked rather than guessed, and the chart’s main claim matches the underlying index values.'
      },
      stack: {
        recommended: ['Google Sheets', 'Datawrapper', 'A fixed list of 12 groceries with pack sizes'],
        alternatives: ['Excel + Flourish', 'Airtable + Looker Studio'],
        rationale: 'Both tools work on a phone in a shop, are free and keep the project focused on consistent measurement and honest communication rather than software setup.'
      },
      prompt: {
        analogy: 'writing down the same shopping list every week and drawing a line for each item so you notice when it gets more expensive',
        focus: 'Insist on like-for-like comparison: same product, same pack size or per-unit price, with promotions recorded clearly.',
        checks: ['Recompute the basket index for two weeks from unit prices by hand.', 'Change one store’s price and check that only the matching item and the total index update.', 'Confirm every missing value is marked and the Datawrapper chart notes how many observations it uses.'],
        safeguard: 'publishing store or brand names as accusations, taking photos that identify staff or customers, or scraping retailer websites against their terms',
        firstQuestion: 'Which 10–15 groceries do you or your household buy most regularly, and which local stores can you visit consistently?',
        next: ['Add a second basket for a healthier or plant-based shop and compare.', 'Explore Data Science to test whether changes differ between stores.']
      }
    },
    {
      id: 'data-09',
      title: 'A/B Test Decision Analyzer',
      category: 'Experiments & Statistics',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Analyse an A/B test dataset to decide whether a new checkout or signup design genuinely improved conversion, and explain the uncertainty clearly.',
      outcome: 'A Colab notebook with validated metrics, confidence intervals and a power check, plus a one-page recommendation for a product team.',
      goal: 'analyse an experiment properly so a product team can decide whether to ship, stop or extend it based on evidence rather than a lucky-looking percentage',
      challenge: 'avoiding common statistical traps such as peeking early, ignoring sample-size imbalance and confusing statistical significance with business importance',
      careers: ['Product data scientist', 'Growth analyst', 'Experimentation analyst'],
      intro: {
        simple: 'You will take results from an experiment where visitors were split between an old page and a new page, then test whether the difference in conversion is real and worth acting on.',
        problem: 'Teams often declare winners too early or celebrate tiny lifts that could easily be random noise, leading to poor product decisions.',
        beneficiaries: 'Product managers, growth teams, designers and analysts who want a disciplined way to judge experiments.',
        create: 'A reproducible notebook that computes conversion rates, absolute and relative lift, a confidence interval, a hypothesis test, a sample-ratio check and a sample-size/power sanity check, ending with a clear ship or no-ship recommendation.'
      },
      eli5: [
        'Imagine two lemonade stands. Half the visitors go to the old stand and half to the new one with a bigger sign.',
        'At the end of the day, more people bought lemonade at the new stand. But was it because of the sign, or just luck?',
        'You compare how many visitors each stand had and how sure you can be that the sign made a real difference.',
        'You also ask: even if it is real, is the improvement big enough to be worth the cost of changing all the signs?'
      ],
      concepts: [
        C('Statistical significance', 'A measure of how unlikely the observed difference would be if there were truly no effect.', 'It stops teams from reacting to normal random variation, but it is not the same as practical importance.', 'Clinical trials, online experiments and quality-control processes rely on significance testing.'),
        C('Confidence intervals', 'A range that is likely to contain the true effect size, with a stated confidence level.', 'They show the plausible size of the effect, which is far more useful than a lone p-value.', 'Epidemiologists and product analysts report intervals so decision-makers see uncertainty.'),
        C('Statistical power', 'The chance an experiment detects a real effect of a given size, determined by sample size, baseline rate and significance threshold.', 'Underpowered tests often miss real improvements or produce exaggerated wins when they do reach significance.', 'Experiment platforms calculate required sample sizes before launching a test.')
      ],
      technologies: [
        C('Google Colab', 'A hosted Python notebook for reproducible statistical analysis.', 'It runs the analysis with libraries and keeps the reasoning visible next to the code.', 'Data teams use notebooks for experiment readouts and exploratory analysis.'),
        C('SciPy and statsmodels', 'Python libraries for hypothesis tests, confidence intervals and power calculations.', 'They implement established statistical methods so you do not hand-roll error-prone formulas.', 'Scientists, economists and product analysts use them for rigorous inference.')
      ],
      frameworks: ['SciPy', 'statsmodels', 'Google Colab', 'A/B testing best-practice checklist'],
      tools: ['Google Colab', 'Pandas', 'SciPy', 'statsmodels', 'A public or simulated A/B test dataset'],
      scope: {
        startingPoint: 'A public or simulated experiment dataset with user ID, variant, converted flag and session date, plus a defined primary metric.',
        boundary: 'One experiment, one primary binary metric, one two-sided test, confidence intervals, sample-ratio and power sanity checks. No Bayesian modelling, sequential testing or causal inference beyond the randomised experiment.',
        completion: 'The notebook runs end to end, results match an independent manual calculation, the decision memo states the effect size and interval in plain language, and the recommendation explicitly addresses practical significance and next steps.'
      },
      stack: {
        recommended: ['Google Colab', 'pandas + SciPy + statsmodels', 'A public A/B test dataset (for example from Kaggle)'],
        alternatives: ['R with tidyverse and stats', 'Spreadsheet analysis with Analysis ToolPak for simple cases'],
        rationale: 'Colab and Python give you transparent, documented statistical routines, while the dataset lets you practise on realistic imperfections like unequal group sizes and multiple metrics.'
      },
      prompt: {
        analogy: 'two lemonade stands, one with a bigger sign, and working out whether the sign really brought more customers or whether it was luck',
        focus: 'Do not teach shortcuts. Explain each statistical choice, check assumptions, show both statistical and practical significance, and never encourage p-hacking or early stopping.',
        checks: ['Independently recompute conversion rates, lift and the p-value using a second method or library and confirm they agree.', 'Run a sample-ratio mismatch check and document what it implies for the experiment.', 'Ask: would the lower bound of the confidence interval justify the cost of shipping the change? Record the answer in the memo.'],
        safeguard: 'using real user-level experiment data without permission, or making a real product launch decision from a practice dataset',
        firstQuestion: 'What was tested in the experiment, what is the primary success metric, and what minimum lift would make the change worth shipping?',
        next: ['Run a power analysis to plan the sample size for your own follow-up experiment.', 'Explore Data Science project 03 to present the result in an executive dashboard.']
      }
    },
    {
      id: 'data-10',
      title: 'Data Quality Audit Console',
      category: 'Data Governance',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Audit a messy real-world dataset for completeness, accuracy, consistency and duplicates, then publish a scorecard and cleaning log.',
      outcome: 'A cleaned dataset, an OpenRefine cleaning log, a Looker Studio quality scorecard and a short remediation plan.',
      goal: 'find, document and fix data quality problems so that decisions built on a dataset can be trusted and audited',
      challenge: 'deciding which anomalies are genuine errors to fix and which are valid outliers that must be preserved',
      careers: ['Data steward', 'Analytics engineer', 'Data quality analyst'],
      intro: {
        simple: 'You will inspect a messy dataset, measure how healthy it is, clean it step by step and build a scorecard showing what improved.',
        problem: 'Organisations make decisions from spreadsheets and exports full of duplicates, missing values and inconsistent labels, usually without knowing how bad the data is.',
        beneficiaries: 'Analysts, operations teams, funders and anyone who needs to trust a report built from shared data.',
        create: 'A before-and-after dataset, an OpenRefine operations log, a Looker Studio scorecard covering five quality dimensions and a remediation note prioritising root causes.'
      },
      eli5: [
        'Imagine a box of library cards where some cards are missing a name, some are written twice and some use different spellings of the same word.',
        'Before you can count how many books the library has, you need to tidy the cards.',
        'You count how many cards are missing something, how many are copies and how many use messy labels. That is your health check.',
        'Then you fix the cards carefully, write down what you changed so nothing is hidden, and check the health score again.'
      ],
      concepts: [
        C('Data quality dimensions', 'Common criteria such as completeness, uniqueness, validity, consistency and accuracy.', 'They give you a shared scorecard for describing what is wrong instead of just saying the data feels messy.', 'Data offices in banks, hospitals and governments report quality against these dimensions.'),
        C('Audit trail', 'A record of every cleaning transformation, including what changed, why and by how many rows.', 'It lets someone else reproduce your work and makes cleaning defensible rather than mysterious.', 'Financial auditors and regulators expect traceable changes to records.'),
        C('Root-cause analysis', 'Asking why errors appear, such as a form allowing free-text country names, instead of only fixing symptoms.', 'Fixing the source process prevents the same errors returning every month.', 'Operations teams use root-cause reviews to improve forms, imports and integrations.')
      ],
      technologies: [
        C('OpenRefine', 'A free desktop tool for exploring, clustering and transforming messy tabular data.', 'It makes duplicate detection, facet counts and bulk transformations visible and reversible.', 'Librarians, journalists and data teams use OpenRefine for investigative cleaning.'),
        C('Looker Studio', 'A dashboard tool that can visualise before-and-after quality metrics from a scorecard sheet.', 'It turns your quality audit into a concise scorecard that stakeholders can read at a glance.', 'Data teams publish quality dashboards alongside business dashboards.'),
        C('Google Sheets', 'A spreadsheet for recording audit metrics, issue logs and the remediation plan.', 'It provides a simple, sharable place to calculate quality rates and maintain the issue register.', 'Small teams often manage data issue logs in shared spreadsheets.')
      ],
      frameworks: ['OpenRefine', 'Data quality dimensions (DAMA-style)', 'Google Sheets + Looker Studio'],
      tools: ['OpenRefine', 'Google Sheets', 'Looker Studio', 'A public messy dataset (for example NYC 311 or a Kaggle messy CSV)'],
      scope: {
        startingPoint: 'A public dataset of 1,000–20,000 rows with known quality issues and a clear intended use for the cleaned data.',
        boundary: 'One dataset, five quality dimensions, five to eight documented cleaning rules, a scorecard and an issue log. No live database connection, master data management platform or automated data-quality pipeline.',
        completion: 'Before and after rates are calculated with explicit formulas, every cleaning rule appears in the audit log with affected row counts, the cleaned dataset passes all defined rules, and the scorecard states three root causes with owners or next actions.'
      },
      stack: {
        recommended: ['OpenRefine for cleaning', 'Google Sheets for metrics and issue log', 'Looker Studio for the scorecard'],
        alternatives: ['Python + pandas + Great Expectations for a code-first workflow', 'Excel Power Query for simpler datasets'],
        rationale: 'OpenRefine exposes each cleaning operation for review, which is ideal for learning audit discipline, and the free reporting tools make the result presentable.'
      },
      prompt: {
        analogy: 'tidying a box of library cards by counting missing names, duplicate cards and different spellings before fixing them carefully',
        focus: 'Never overwrite the raw data. Every change must be logged with a reason and a before/after count, and genuine outliers must be preserved unless proven invalid.',
        checks: ['Confirm the raw file remains unchanged and the cleaned file reproduces from it using the logged steps.', 'Recompute all before-and-after quality rates from row counts and check they match the scorecard.', 'Review five changed records manually and verify each transformation was justified.'],
        safeguard: 'uploading personal or confidential data, deleting records without a backup, or fixing data in a live source system',
        firstQuestion: 'Which public dataset will you audit, and what decision is it supposed to support once cleaned?',
        next: ['Turn two cleaning rules into an automated validation script.', 'Explore Enterprise Technology to design source-system controls that prevent bad data entering.']
      }
    }
  ]);
})();
