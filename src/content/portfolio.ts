 // ─────────────────────────────────────────────────────────────
// EDIT YOUR PORTFOLIO HERE. Everything on the site reads from this file.
// Leave a field as "" to hide it (e.g. links, email, CV).
// Anything marked placeholder: true shows a "Placeholder" tag on the site.
// ─────────────────────────────────────────────────────────────
import facePhoto from "@/assets/face-photo.png";
import { Phone } from "lucide-react";
export const profile = {
name: "Anas Mohamed Rafiq Elkhamisy",

shortName: "Anas Elkhamisy",

identity: "Aspiring Data Analyst | Computer Science & AI Student",

location: "Damietta, Egypt",

availability: "Open to Internship Opportunities",

headline: "Turning Data Into Meaningful Insights",

subline:
"I analyze data, uncover patterns, and build interactive dashboards that turn complex information into actionable insights.",

intro:
"I'm a Computer Science and Artificial Intelligence student passionate about data analysis, business intelligence, and data visualization. I enjoy transforming raw data into meaningful insights that help people understand problems and make better decisions.",

education:
"B.Sc. in Computer Science and Artificial Intelligence | Damietta University | 2024–Present",

approach:
"My approach starts with understanding the problem and identifying the right questions. I then clean, explore, and analyze data using Python, SQL, and Excel. Finally, I communicate the findings through interactive dashboards and clear visualizations using Power BI and Tableau. I also validate my results to ensure accuracy and reliability.",

philosophy:
"I believe curiosity drives innovation and continuous learning creates progress. My goal is to transform complex data into clear insights and build practical solutions that create real value.",

photo: "/face-photo.png",

interests: [
"Data Analysis",
"Data Visualization",
"Business Intelligence",
"Python Programming",
"SQL & Databases",
"Power BI",
"Microsoft Excel",
"Tableau",
"Machine Learning",
"Software Development",
],
};
export const contact = {
  email: "234anas234@gmail.com",
  linkedin: "https://www.linkedin.com/in/anas-elkhamisy",
  github: "https://github.com/ELKHOMS",
  cv: "https://drive.google.com/file/d/1GMB41EojyZdtaxLPuiUfe4FdPhvoCKmJ/view?usp=drive_link",
  phone: "+201063641615"
};
export type Skill = { name: string; description: string; projects: string[]; level?: string };
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Data Analysis",
    skills: [
      { name: "Python", description: "Cleaning, exploring and aggregating data with pandas, and building small machine-learning apps.", projects: ["Cairo Metro Data Analysis", "Crop Yield Prediction"] },
      { name: "SQL", description: "Writing queries with joins, aggregations and CTEs to answer business questions.", projects: ["Cairo Metro Data Analysis"] },
      { name: "Microsoft Excel", description: "Pivot tables, KPI summaries and interactive dashboards.", projects: ["Netflix Data Analysis", "Airline Data Analysis", "Cairo Metro Data Analysis"] },
      { name: "Power BI", description: "Building interactive multi-page dashboards with filters and drill-downs.", projects: ["Cairo Metro Data Analysis", "Airline Data Analysis", "Bike Shop Sales Analysis"] },
      { name: "Tableau", description: "Visual exploration and storytelling with data.", projects: [] },
    ],
  },
  {
    title: "Programming & Databases",
    skills: [
      { name: "Python Programming", description: "Scripting and problem solving, from CS50x exercises to data pipelines.", projects: [] },
      { name: "SQL Server", description: "Working with Microsoft SQL Server databases.", projects: [] },
      { name: "Database Fundamentals", description: "Data modelling, keys and normalisation.", projects: [] },
    ],
  },
  {
    title: "Additional Interests",
    skills: [
      { name: "Software Development", description: "Building small web and mobile apps with HTML, CSS, JavaScript and Flutter.", projects: [] },
      { name: "Data Storytelling", description: "Explaining findings clearly to any audience.", projects: [] },
      { name: "Business Intelligence", description: "Turning data into decisions with KPIs and dashboards.", projects: [] },
    ],
  },
];

export type Project = {
  title: string; category: string; cover: string; screenshots: string[];
  summary: string; problem: string; solution: string; tools: string[];
  findings: string; github: string; demo: string; video: string; placeholder?: boolean;
};
export const projects: Project[] = [
  {
    title: "Cairo Metro Data Analysis", category: "Data Analysis · Team project", cover: "/projects/metro-cover.png", screenshots: ["/projects/metro-1.png", "/projects/metro-2.png"],
    summary: "Analysing a full year of Cairo Metro trips to understand ridership, revenue and delays across the network.",
    problem: "How busy is the Cairo Metro, where do delays happen, and how do ridership and revenue change through 2024? The goal was one clear view of the network by line, station and month.",
    solution: "With my team, I answered ten business questions in SQL, built aggregation tables in Python (pandas), summarised monthly KPIs in Excel and built a five-page Power BI dashboard: Overview, Station Map, Time Intelligence, Revenue Analysis and Service Reliability.",
    findings: "The 2024 data covers 862,573 trips, 22.4M passengers and 276.9M EGP in revenue, with an average ticket of 12.37 EGP. Ridership swings from month to month, with the sharpest drop in June (−22.1%).",
    tools: ["SQL", "Python", "Pandas", "Excel", "Power BI"],
    github: "https://github.com/zainabgamal501-sys/Deep-analysis-of-Cairo-metro", demo: "", video: "",
  },
  {
    title: "Netflix Data Analysis", category: "Data Analysis", cover: "/projects/netflix-1.png", screenshots: ["/projects/netflix-1.png", "/projects/netflix-2.png", "/projects/netflix-3.png", "/projects/netflix-4.png"],
    summary: "Exploring the Netflix catalogue in an interactive Excel dashboard.",
    problem: "Netflix has thousands of titles. The goal was to see what kind of content it offers, where it comes from and how the catalogue grew over the years.",
    solution: "Built an interactive Excel dashboard on the Netflix titles dataset, with year slicers, KPI cards and separate pages for TV shows, movies and reports.",
    findings: "The catalogue holds 8,805 titles across 36 genres, and about 70% of them are movies. The United States produces the most titles by far (3,688), new additions grew fast from 2015 to a peak around 2019, and dramas, comedies and action & adventure are the largest genres.",
    tools: ["Excel"],
    github: "", demo: "", video: "",
  },
  {
    title: "Airline Data Analysis", category: "Business Intelligence", cover: "/projects/airline-powerbi-1.png", screenshots: ["/projects/airline-powerbi-1.png", "/projects/airline-powerbi-2.png", "/projects/airline-powerbi-3.png", "/projects/airline-excel-1.png", "/projects/airline-excel-2.png"],
    summary: "Finding what drives flight ticket prices, with Excel and Power BI dashboards.",
    problem: "Flight prices vary a lot. The goal was to find what drives them: the airline, the class, the number of stops and how early the ticket is booked.",
    solution: "Explored the data in Excel, then built a Power BI report with filters for airline, route, class and stops, and pages for an overview and price & booking analysis.",
    findings: "The data covers about 300K flights with an average price of 20.9K. Vistara and Air India are the most expensive airlines, about 69% of seats are economy and most flights have one stop. Prices are highest in the last days before a flight and drop sharply for tickets booked a few weeks ahead.",
    tools: ["Excel", "Power BI"],
    github: "", demo: "", video: "",
  },
  {
    title: "Bike Shop Sales Analysis", category: "Business Intelligence", cover: "/projects/bike-1.png", screenshots: ["/projects/bike-1.png", "/projects/bike-2.png", "/projects/bike-3.png"],
    summary: "Analysing sales of a bicycle and accessories shop to find the best-selling products and trends.",
    problem: "A bike and accessories shop needed to know which products, categories and regions bring in the most sales, and how sales move through the year.",
    solution: "Built a three-page Power BI dashboard (Overview, Product Performance, Operations & Shipping) with filters for year, month, product category and territory.",
    findings: "Sales reached $30.09M from about 23.6K orders. Bikes bring in $24.23M, about 80% of the total, Canada is the top territory ($10.6M) and Mountain-200 models lead the top-10 products.",
    tools: ["Excel", "Power BI"],
    github: "", demo: "", video: "",
  },
];

// ─────────────────────────────────────────────────────────────
// PROJECTS BUILT FROM SCRATCH (code on GitHub).
// To add one: copy a block below, put its images in public/projects/gh/,
// and leave demo as "" if it has no live demo.
// group decides which filter button shows it.
// ─────────────────────────────────────────────────────────────
export type GithubProjectGroup = "Machine Learning" | "Data Apps" | "Full-Stack" | "SQL & Excel" | "Web";
export const githubProjectGroups: GithubProjectGroup[] = ["Machine Learning", "Data Apps", "Full-Stack", "SQL & Excel", "Web"];
export type GithubProject = {
  title: string; group: GithubProjectGroup; cover: string; screenshots: string[];
  summary: string; result: string; highlights: string[]; tools: string[];
  github: string; demo: string; demoLabel?: string; dataNote?: string;
};
export const githubProjects: GithubProject[] = [
  {
    title: "AI Data Analyst Agent", group: "Data Apps",
    cover: "/projects/gh/ai-analyst-1.webp", screenshots: ["/projects/gh/ai-analyst-1.webp", "/projects/gh/ai-analyst-2.webp", "/projects/gh/ai-analyst-3.webp", "/projects/gh/ai-analyst-4.webp"],
    summary: "Upload a CSV, Excel or JSON file and get a full first-pass analysis, then ask questions in plain English.",
    result: "Every answer comes with its chart and the exact SQL behind it, so each number can be checked. 52 automated tests.",
    highlights: ["Data quality score (0-100) and a logged cleaning pipeline", "Automatic charts, trends with p-values and anomaly detection", "Plain-English questions turned into read-only DuckDB SQL", "Exports: cleaned data, Excel workbook and an HTML report"],
    tools: ["Python", "Pandas", "DuckDB", "Streamlit", "Plotly", "scikit-learn"],
    github: "https://github.com/ELKHOMS/ai-data-analyst-agent", demo: "https://elkhoms-ai-data-analyst.streamlit.app",
  },
  {
    title: "Fraud Detection & Financial Security", group: "Machine Learning",
    cover: "/projects/gh/fraud-1.webp", screenshots: ["/projects/gh/fraud-1.webp", "/projects/gh/fraud-2.webp", "/projects/gh/fraud-3.webp", "/projects/gh/fraud-4.webp"],
    summary: "A fraud-detection platform for card transactions: model comparison, a 0-100 risk score, explanations and an alert queue.",
    result: "On held-out data (284,807 real transactions, 0.17% fraud) it caught 57 of 75 frauds with 88% precision. PR-AUC 0.791.",
    highlights: ["5 models compared on a time-based split; threshold chosen by money saved", "SHAP explanation for every score", "Alert queue with a status workflow for analysts", "FastAPI REST API, Streamlit dashboard and a CLI"],
    tools: ["Python", "XGBoost", "scikit-learn", "SHAP", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/fraud-detection-financial-security", demo: "https://elkhoms-fraud-detection.streamlit.app",
  },
  {
    title: "Customer Churn Prediction", group: "Machine Learning",
    cover: "/projects/gh/churn-1.webp", screenshots: ["/projects/gh/churn-1.webp", "/projects/gh/churn-2.webp", "/projects/gh/churn-3.webp", "/projects/gh/churn-4.webp"],
    summary: "Predicts which telecom customers are likely to leave, explains why for each one, and suggests a retention action.",
    result: "ROC-AUC 0.846 on a held-out test set; it finds 74% of the customers who churn (IBM Telco data, 7,043 customers).",
    highlights: ["4 models compared with 5-fold cross-validation", "Per-customer reasons with SHAP", "Decision threshold chosen from a profit calculator", "Interactive Streamlit app"],
    tools: ["Python", "scikit-learn", "XGBoost", "SHAP", "Streamlit"],
    github: "https://github.com/ELKHOMS/customer-churn-prediction", demo: "https://elkhoms-churn-prediction.streamlit.app",
  },
  {
    title: "Egypt Job Market Intelligence", group: "Data Apps",
    cover: "/projects/gh/egypt-jobs-1.webp", screenshots: ["/projects/gh/egypt-jobs-1.webp", "/projects/gh/egypt-jobs-2.webp", "/projects/gh/egypt-jobs-3.webp", "/projects/gh/egypt-jobs-4.webp"],
    summary: "Turns raw job postings into structured data and answers: which skills are in demand, for which roles, where and at what salary.",
    result: "Skill taxonomy of 75+ skills, salaries in EGP per month by role and level, and a career advisor. 73 tests on SQLite and PostgreSQL.",
    highlights: ["Parses role, skills, experience, salary, location (incl. Arabic names) and work mode", "Relational database with SQLAlchemy", "Streamlit dashboard, FastAPI API and a CLI", "Imports the public WUZZUF postings export"],
    tools: ["Python", "PostgreSQL", "SQLAlchemy", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/egypt-job-market-intelligence", demo: "https://elkhoms-egypt-jobs.streamlit.app",
    dataNote: "The demo opens on a clearly labelled synthetic sample.",
  },
  {
    title: "YouTube Analytics Platform", group: "Data Apps",
    cover: "/projects/gh/youtube-1.webp", screenshots: ["/projects/gh/youtube-1.webp", "/projects/gh/youtube-2.webp", "/projects/gh/youtube-3.webp", "/projects/gh/youtube-4.webp"],
    summary: "Shows creators which videos over-perform and why, which titles and formats work, when to publish and how fast the channel grows.",
    result: "Every finding comes with the number of videos behind it and a significance test, so a real pattern can be told from luck.",
    highlights: ["Works with the YouTube Data API, a YouTube Studio export or CSV/Excel", "Fair comparison of videos of different ages", "Growth from saved snapshots and a 30-day projection", "View forecast for a planned video, with its measured error"],
    tools: ["Python", "Pandas", "SciPy", "Streamlit", "FastAPI", "YouTube API"],
    github: "https://github.com/ELKHOMS/youtube-analytics-platform", demo: "https://elkhoms-youtube-analytics.streamlit.app",
    dataNote: "The demo opens on a synthetic sample channel.",
  },
  {
    title: "Smart Business Analytics SaaS", group: "Full-Stack",
    cover: "/projects/gh/saas-1.webp", screenshots: ["/projects/gh/saas-1.webp", "/projects/gh/saas-2.webp", "/projects/gh/saas-3.webp", "/projects/gh/saas-4.webp"],
    summary: "A multi-company analytics web app: a business imports its sales file and gets KPIs, a monthly P&L, product and customer analysis and a forecast.",
    result: "6-month Holt-Winters revenue forecast with an honest back-test (4.3% error on the demo company). 39 backend and frontend tests.",
    highlights: ["Company data isolated, with admin, analyst and viewer roles", "RFM customer segments and product status (star, loss-making, declining)", "Rule-based recommendations that quote their numbers", "Excel import with validation and Excel report export"],
    tools: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Pandas", "Recharts"],
    github: "https://github.com/ELKHOMS/smart-business-analytics-saas", demo: "https://elkhoms-business-analytics.pages.dev",
    dataNote: "The demo company's orders are synthetic. The demo runs the real backend in your browser, so the first visit takes about a minute to load.",
  },
  {
    title: "University Management System", group: "Full-Stack",
    cover: "/projects/gh/university-1.webp", screenshots: ["/projects/gh/university-1.webp", "/projects/gh/university-2.webp"],
    summary: "A university portal where students, instructors and admins each get their own dashboard.",
    result: "Real registrar rules in one tested service layer: prerequisites, seat limits, timetable clashes, credit limits, GPA. 47 tests.",
    highlights: ["Course registration with live rule checks", "Weighted grading, GPA and PDF transcripts", "Attendance and Excel reports", "Audit log and sign-in lockout"],
    tools: ["Django", "PostgreSQL", "Python", "Bootstrap"],
    github: "https://github.com/ELKHOMS/university-management-system", demo: "https://elkhoms-university.pages.dev",
    dataNote: "All people and marks in the demo are synthetic. The Django app runs in your browser, so the first visit takes about a minute to load.",
  },
  {
    title: "LearnPath: AI Learning Platform", group: "Full-Stack",
    cover: "/projects/gh/learnpath-1.webp", screenshots: ["/projects/gh/learnpath-1.webp", "/projects/gh/learnpath-2.webp"],
    summary: "A learning platform that adapts to the learner: right-difficulty quizzes, spaced repetition, weak-topic detection and a weekly planner.",
    result: "28 lessons, 70 questions and 3 auto-graded SQL assignments across Data Analyst, ML and Software paths. 35 tests.",
    highlights: ["Adaptive quizzes that target about 70% success", "SM-2 spaced repetition of missed questions", "Certificates with a public verification link", "Offline study assistant, optional AI tutor"],
    tools: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Python", "Bootstrap"],
    github: "https://github.com/ELKHOMS/ai-learning-platform", demo: "https://elkhoms-learnpath.pages.dev",
    dataNote: "The app runs in your browser, so the first visit takes about a minute to load.",
  },
  {
    title: "SQL Sales Case Study", group: "SQL & Excel",
    cover: "/projects/gh/sql-1.webp", screenshots: ["/projects/gh/sql-1.webp", "/projects/gh/sql-2.webp", "/projects/gh/sql-3.webp"],
    summary: "14 business questions about a digital music store, each answered with one SQL query.",
    result: "Found that 4 countries bring 52.1% of revenue and 43% of tracks never sold. Every number is checked by tests.",
    highlights: ["CTEs and window functions: LAG, RANK, NTILE, running totals", "Cohort retention and RFM segments in SQL", "Pareto analysis by country", "Live SQL playground: edit and run the queries in your browser"],
    tools: ["SQL", "SQLite", "Python"],
    github: "https://github.com/ELKHOMS/sql-sales-case-study", demo: "https://elkhoms-sql-case-study.pages.dev",
  },
  {
    title: "MENA Electricity Excel Dashboard", group: "SQL & Excel",
    cover: "/projects/gh/mena-1.webp", screenshots: ["/projects/gh/mena-1.webp"],
    summary: "An interactive Excel dashboard on how 12 Middle East and North Africa countries make their electricity, 2000-2024.",
    result: "Pick a country and two years and every tile and chart recalculates: formulas only, no macros. Egypt: 81% gas, 11.2% renewables in 2024.",
    highlights: ["Real public data from Our World in Data", "KPI tiles, generation-mix table and 4 linked charts", "SUMIFS, INDEX/MATCH, data validation, conditional formatting", "Web version with the same formulas, plus the .xlsx to download"],
    tools: ["Excel", "Python"],
    github: "https://github.com/ELKHOMS/mena-electricity-excel-dashboard", demo: "https://elkhoms-mena-electricity.pages.dev",
  },
  {
    title: "Smart Supply Chain & Inventory Optimization", group: "Data Apps",
    cover: "/projects/gh/supply-1.webp", screenshots: ["/projects/gh/supply-1.webp", "/projects/gh/supply-2.webp", "/projects/gh/supply-3.webp", "/projects/gh/supply-4.webp"],
    summary: "An inventory and purchasing platform: what will sell, what will run out, what to order, from whom, and what waste costs.",
    result: "Replaying 12 months of demand, the optimised ordering policy cut stockouts by 55% and total cost by 69% against the simple rule.",
    highlights: ["Demand forecast per product", "Safety stock, reorder points and order quantities from standard formulas", "Supplier scores from delivery history", "Waste cost of expired stock"],
    tools: ["Python", "Pandas", "SQLAlchemy", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/smart-supply-chain-optimization", demo: "https://elkhoms-supply-chain.streamlit.app",
    dataNote: "The demo describes a fictional grocery distributor; the data is synthetic.",
  },
  {
    title: "Egypt Real Estate Intelligence", group: "Machine Learning",
    cover: "/projects/gh/estate-1.webp", screenshots: ["/projects/gh/estate-1.webp", "/projects/gh/estate-2.webp", "/projects/gh/estate-3.webp", "/projects/gh/estate-4.webp"],
    summary: "Price per m² by area and type, area comparisons, rental yields, trends, a map and a price estimator for property listings.",
    result: "The price estimator's median error is 13.7% against 32.6% for the area-average baseline, with a calibrated 80% price range.",
    highlights: ["Cleans listings in Arabic and English", "Area comparisons with a significance test", "Comparable listings for every estimate", "Excel and HTML reports"],
    tools: ["Python", "scikit-learn", "Pandas", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/egypt-real-estate-intelligence", demo: "https://elkhoms-egypt-real-estate.streamlit.app",
    dataNote: "The demo listings are synthetic and say nothing about real market prices.",
  },
  {
    title: "Smart Transportation & Traffic Analytics", group: "Machine Learning",
    cover: "/projects/gh/traffic-1.webp", screenshots: ["/projects/gh/traffic-1.webp", "/projects/gh/traffic-2.webp", "/projects/gh/traffic-3.webp", "/projects/gh/traffic-4.webp"],
    summary: "Turns hourly traffic counts and travel times into answers: peaks, weather and holiday effects, next week's traffic and the fastest route.",
    result: "The 7-day hourly forecast is off by 5.6% (WAPE) on real highway counts, better than the 8.8% of a same-hour-last-week baseline.",
    highlights: ["Real UCI I-94 traffic data, 2012-2018", "Peak hours, weather and holiday effects", "Congestion map and route planner", "FastAPI, SQL layer and Streamlit dashboard"],
    tools: ["Python", "scikit-learn", "Pandas", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/smart-transportation-analytics", demo: "https://elkhoms-traffic.streamlit.app",
    dataNote: "Traffic volumes are real historical data; the city road network is synthetic.",
  },
  {
    title: "Renewable Energy Intelligence", group: "Machine Learning",
    cover: "/projects/gh/energy-1.webp", screenshots: ["/projects/gh/energy-1.webp", "/projects/gh/energy-2.webp", "/projects/gh/energy-3.webp", "/projects/gh/energy-4.webp"],
    summary: "Analytics for solar and wind plants: performance, weather effects, fault detection, next-day forecasts and national trends.",
    result: "The fault detector found 8 of 10 and 11 of 12 faults on the two wind plants; day-ahead forecasts beat the persistence baseline at every station.",
    highlights: ["Real NREL weather and manufacturer turbine curves", "Production faults found from expected output", "Day-ahead forecast with a back-test", "Country solar and wind trends from Our World in Data"],
    tools: ["Python", "scikit-learn", "Pandas", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/renewable-energy-intelligence", demo: "https://elkhoms-energy.streamlit.app",
    dataNote: "Weather and country data are real; the four plants and their readings are simulated.",
  },
  {
    title: "AI Recommendation Engine", group: "Machine Learning",
    cover: "/projects/gh/recommender-1.webp", screenshots: ["/projects/gh/recommender-1.webp", "/projects/gh/recommender-2.webp", "/projects/gh/recommender-3.webp", "/projects/gh/recommender-4.webp"],
    summary: "Suggests books, courses or products from someone's history and says why each one was suggested.",
    result: "On 483,096 real book ratings the hybrid model scores 87% higher NDCG@10 than \"most popular\" and covers 29 times more of the catalog.",
    highlights: ["Content-based, item k-NN and EASE models plus a tuned hybrid", "Cold-start path for new visitors", "Similar-item search and variety control", "Honest offline evaluation"],
    tools: ["Python", "scikit-learn", "NumPy", "FastAPI", "Streamlit"],
    github: "https://github.com/ELKHOMS/ai-recommendation-engine", demo: "https://elkhoms-recommender.streamlit.app",
    dataNote: "Books are real goodbooks-10k ratings; the course and product catalogs are synthetic.",
  },
  {
    title: "AI Document Intelligence", group: "Machine Learning",
    cover: "/projects/gh/docintel-1.webp", screenshots: ["/projects/gh/docintel-1.webp", "/projects/gh/docintel-2.webp", "/projects/gh/docintel-3.webp", "/projects/gh/docintel-4.webp"],
    summary: "Reads invoices, receipts, purchase orders and contracts from PDFs or photos, pulls out the key fields and checks the numbers add up.",
    result: "100% of document types right, 95.2% of fields right on scanned copies, with a confidence score for every field.",
    highlights: ["Local, free OCR for scans", "Review queue for uncertain fields, with an audit trail", "Searchable document database", "CSV and Excel export"],
    tools: ["Python", "OCR", "scikit-learn", "SQLAlchemy", "Streamlit"],
    github: "https://github.com/ELKHOMS/ai-document-intelligence", demo: "https://elkhoms-docintel.streamlit.app",
    dataNote: "The test documents are synthetic, from invented companies.",
  },
  {
    title: "Tilawa: Quran Listening Site", group: "Web",
    cover: "/projects/gh/tilawa-1.webp", screenshots: ["/projects/gh/tilawa-1.webp", "/projects/gh/tilawa-2.webp", "/projects/gh/tilawa-3.webp", "/projects/gh/tilawa-4.webp"],
    summary: "A site for listening to the whole Quran by over 200 reciters, with the Mushaf text, adhkar and live radio.",
    result: "Live on GitHub Pages: search finds any surah or reciter in one box.",
    highlights: ["Recitations and reciter list from public Quran audio APIs", "Mushaf text alongside the audio", "Installable on the phone (web app manifest)", "Plain HTML, CSS and JavaScript, no build step"],
    tools: ["JavaScript", "HTML", "CSS", "REST APIs"],
    github: "https://github.com/ELKHOMS/tilawa", demo: "https://elkhoms.github.io/tilawa/",
  },
];

export type Certificate = { name: string; issuer: string; date: string; skills: string[]; image: string; url: string; placeholder?: boolean; extra?: { label: string; image: string }[] };export const certificates: Certificate[] = [
  { name: "Data Analysis Track – NTI Creativa", issuer: "NTI – Creativa Innovation Hubs", date: "Jul 2026 – Sep 2026", skills: ["Excel", "Power BI", "SQL", "Data Cleaning", "Data Visualization"], image: "/certs/nti-creativa.png", url: "" },
  { name: "Summer Internship", issuer: "General Authority for Investment and Free Zones (GAFI)", date: "Jul 2026 – Aug 2026", skills: ["Administrative Support", "Business Support", "Investment & Free Zones"], image: "/certs/gafi.png", url: "" },
  { name: "Summer Internships Program – Data Analysis", issuer: "NTI", date: "Aug 2026", skills: ["Excel", "Power BI", "Tableau", "Python", "SQL", "Machine Learning Fundamentals"], image: "/certs/nti-summer.png", url: "" },
  { name: "Computer & Networking Training", issuer: "Damietta Port", date: "Aug 2026", skills: ["Computer Hardware", "Networking Fundamentals", "Network Infrastructure"], image: "/certs/damietta-port.png", url: "" },
  { name: "Data Analysis Track – DEPI", issuer: "DEPI", date: "Dec 2025 – Aug 2026", skills: ["Python", "SQL", "Excel", "Power BI", "Data Cleaning", "Data Visualization"], image: "/certs/depi.png", extra: [{ label: "English Certificate", image: "/certs/depi-english.png" }, { label: "Team Leader Certificate", image: "/certs/depi-teamleader.png" }], url: "" },
  { name: "Flutter Trainee", issuer: "GDG", date: "Aug 2025 – Sep 2025", skills: ["Flutter", "Dart", "Mobile UI"], image: "/certs/gdg-flutter.png", url: "" },
  { name: "Front-End Trainee", issuer: "IEEE", date: "Jul 2025 – Aug 2025", skills: ["HTML", "CSS", "JavaScript", "Responsive Design"], image: "/certs/ieee.png", url: "" },
  { name: "UI/UX Trainee", issuer: "NTI", date: "Jun 2025 – Jul 2025", skills: ["Figma", "Wireframing", "Prototyping"], image: "/certs/nti-uiux.png", url: "" },
  { name: "CS50x Student", issuer: "ITI", date: "Jan 2025 – Mar 2025", skills: ["C", "Python", "Problem Solving", "Algorithms"], image: "/certs/cs50x.png", url: "" },
];
export type Milestone = {
  title: string;
  kind: string;
  date: string;
  description: string;
  placeholder?: boolean;
};

export const milestones: Milestone[] = [
  {
    title: "CS50x – First steps in programming",
    kind: "Academic",
    date: "Jan 2025 – Mar 2025",
    description:
      "Learned programming fundamentals, problem solving and algorithmic thinking with C and Python through CS50x at ITI.",
  },
  {
    title: "UI/UX Training at NTI",
    kind: "Training",
    date: "Jun 2025 – Jul 2025",
    description:
      "Learned design principles, wireframing and prototyping in Figma.",
  },
  {
    title: "Front-End Training at IEEE",
    kind: "Training",
    date: "Jul 2025 – Aug 2025",
    description:
      "Built responsive web pages with HTML, CSS and JavaScript.",
  },
  {
    title: "Flutter Training at GDG",
    kind: "Training",
    date: "Aug 2025 – Sep 2025",
    description:
      "Built mobile interfaces and simple apps using Flutter and Dart.",
  },
  {
    title: "DEPI Data Analysis Track",
    kind: "Training",
    date: "Dec 2025 – Aug 2026",
    description:
      "Learned data analysis using real-world datasets, Python, SQL, Excel and Power BI.",
  },
  {
    title: "My data projects",
    kind: "Project",
    date: "2026",
    description:
      "Worked on Cairo Metro, Netflix, Airline and Bike Shop data analysis projects.",
  },
  {
    title: "Summer internships",
    kind: "Internship",
    date: "Jul 2026 – Aug 2026",
    description:
      "Interned at GAFI and joined the NTI Summer Internships Program in Data Analysis.",
  },
  {
    title: "NTI Creativa Innovation Hubs",
    kind: "Training",
    date: "Jul 2026 – Sep 2026",
    description:
      "Studied data analysis with Excel, Power BI and SQL.",
  },
  {
title: "NTI Creativa Innovation Hubs – Ras El Bar",
kind: "Training",
date: "Sep 2026 – Present",
description:
"Continuing the Data Analysis track at NTI Creativa Innovation Hubs in Ras El Bar, developing practical skills in Excel, Power BI, SQL, data cleaning, analysis, and visualization.",
},
];export const education = {
  institution: "Damietta University",
  degree: "Bachelor's degree",
  field: "Computer Science and Artificial Intelligence",
  start: "2024",
  graduation: "2028",
  coursework: ["Data Structures", "Databases", "Statistics", "Machine Learning"],
  projects: ["Cairo Metro Data Analysis", "Netflix Data Analysis", "Airline Data Analysis", "Bike Shop Sales Analysis"],
};
export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  tools: string[];
  image: string; // صورة بتوضح الخدمة
};

export const services: Service[] = [
  {
    title: "Data Cleaning",
    description:
      "أحوّل البيانات الخام الفوضوية إلى بيانات نظيفة وجاهزة للتحليل.",
    deliverables: [
      "Handling missing values & duplicates",
      "Fixing data types & inconsistent formats",
      "Outlier detection",
      "Cleaned dataset + cleaning log",
    ],
    tools: ["Python", "Pandas", "Excel", "SQL"],
    image: "/services/data-cleaning.png",
  },
  {
    title: "Data Analysis",
    description:
      "أستكشف البيانات وأطلع منها الأنماط والتريندات والإجابات على أسئلة البزنس.",
    deliverables: [
      "Exploratory Data Analysis (EDA)",
      "KPIs & trend analysis",
      "Statistical summaries",
      "Insights report",
    ],
    tools: ["Python", "SQL", "Excel"],
    image: "/services/data-analysis.png",
  },
  {
    title: "Data Visualization",
    description:
      "أعمل رسومات واضحة بتحكي قصة البيانات بشكل سهل الفهم.",
    deliverables: [
      "Charts & visual reports",
      "Storytelling with data",
      "Clean, readable design",
    ],
    tools: ["Power BI", "Tableau", "Excel"],
    image: "/services/data-visualization.png",
  },
  {
    title: "Interactive Dashboards",
    description:
      "أبني داشبورد تفاعلي يخلّي صاحب القرار يشوف الأرقام المهمة ويفلتر بنفسه.",
    deliverables: [
      "Interactive Power BI / Tableau dashboards",
      "Filters, slicers & drill-down",
      "Executive summary view",
    ],
    tools: ["Power BI", "Tableau"],
    image: "/services/dashboards.png",
  },
  {
    title: "SQL Querying & Reporting",
    description:
      "أكتب استعلامات SQL لاستخراج وتجميع البيانات من قواعد البيانات.",
    deliverables: [
      "Joins, aggregations & CTEs",
      "Reusable queries",
      "Reports ready for BI tools",
    ],
    tools: ["SQL Server", "SQL"],
    image: "/services/sql-reporting.png",
  },
];