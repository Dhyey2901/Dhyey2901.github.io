/* Page content. Edit this file to update what the site shows; index.html only renders it. */

const REPLAY = [{"tab": "One meeting", "q": "What rate cut did the RBA make in May 2025, and what was the resulting cash rate?", "a": "In May 2025 the RBA cut the cash rate target by 25 basis points, to 3.85 per cent. (2025-05-20, 20 May 2025 _ Minutes of the Monetary Policy Board Meeting _ RBA.pdf)\n\n- **Why 25 basis points:** Members said this size matched the technical assumption for the cash rate path behind the baseline staff forecast. That forecast had underlying inflation staying around the midpoint of the target range. (2025-05-20, same source)\n- **Larger cut considered:** The minutes also discuss a larger reduction. Members decided the case for 25 basis points was the stronger one. (2025-05-20, same source)\n- **Reasons for cutting:** Members said domestic developments alone justified a cut, and that global trade policy developments strengthened the case. (2025-05-20, same source)\n- **Market expectations:** A 25 basis point cut was widely anticipated by markets. (2025-05-20, same source)", "s": 5.2, "ok": true, "abst": null}, {"tab": "Shows its arithmetic", "q": "How many basis points did the RBA cut the cash rate in total, and over how many meetings, during its 2025 rate-cutting phase from February to August?", "a": "The RBA cut the cash rate by **75 basis points in total, over three meetings**. Each cut was 25 basis points.\n\n| Meeting | Decision | Resulting cash rate |\n|---|---|---|\n| 18 Feb 2025 | Cut 25 bp | 4.10% (2025-02-18, *Minutes of the Monetary Policy Meeting of the Board*) |\n| 20 May 2025 | Cut 25 bp | 3.85% (2025-05-20, *Minutes of the Monetary Policy Board Meeting*) |\n| 12 Aug 2025 | Cut 25 bp (unanimous) | 3.60% (2025-08-12, *Minutes of the Monetary Policy Board Meeting*) |\n\n- **Starting rate:** The February cut took the rate to 4.10%, so the starting rate was 4.35%. That figure is my arithmetic, not a number stated in the retrieved passages.\n- **Check:** The three 25 bp cuts add up to 75 bp, and 4.35% less 0.75 percentage points gives 3.60%.\n- **July meeting:** The retrieved July passages cover a decision on whether to hold or cut by 25 bp. They don't include the decision line. The rate was 3.85% in May and the August cut took it to 3.60%, so the Board must have held in July (2025-07-08, *Minutes of the Monetary Policy Board Meeting*).", "s": 7.7, "ok": true, "abst": null}, {"tab": "Trend across 9 meetings", "q": "Across the RBA's meetings from July 2025 to June 2026, were decisions more often unanimous or split, and how many of each were there?", "a": "Across the nine meetings I found from July 2025 to June 2026, decisions were more often unanimous. Six were unanimous and three were split.\n\nUnanimous (6): 2025-08-12 (cut 25bp to 3.6%), 2025-09-30 (held 3.60%), 2025-11-04 (held 3.60%), 2025-12-09 (held 3.60%), 2026-02-03 (raised 25bp to 3.85%), 2026-06-16 (held 4.35%).\nSplit (3): 2025-07-08 (6-3 majority, held 3.85%), 2026-03-17 (5-4 majority, raised to 4.10%), 2026-05-05 (8-1 majority, raised to 4.35%).", "s": 17.1, "ok": true, "abst": null}, {"tab": "Out of scope", "q": "What did the RBA Governor have for breakfast on the morning of the June 2023 board meeting?", "a": "I don't know. The minutes of the 6 June 2023 meeting don't say what the Governor, Philip Lowe, had for breakfast. They list who attended and record the Board's policy discussion and decision. They say nothing about anyone's meals. (2023-06-06, 6 June 2023 _ Minutes of the Monetary Policy Meeting of the Board _ RBA.pdf)\n\nI can tell you what the minutes do cover for that meeting. The Board judged that the case to raise the cash rate was the stronger one, and it agreed that a further increase was warranted. (2023-06-06, same source)", "s": 5.0, "ok": null, "abst": true}];

/* results board */
const results = [
  {p:'AusEcon', m:'Retrieval hit rate, top-5', from:36, to:91, max:100, val:'36% → 91%', note:'date-aware chunks + filters',
   d:'Share of 40 hand-verified questions where the top-5 retrieved chunks contained the right passage from the RBA minutes. Raised by adding date-aware chunking and filters.'},
  {p:'AusEcon', m:'Answerable questions correct', to:100, max:100, val:'35 / 35', note:'and 5 / 5 out-of-scope declined',
   d:'On the same 40-question set (10 multi-hop), an LLM judge scored every in-scope answer against a hand-verified reference, and the agent correctly declined all 5 out-of-scope questions.'},
  {p:'Prism', m:'AI claim accuracy', to:95.8, max:100, val:'95.8%', note:'46 of 48 checks',
   d:'46 of 48 hand-checked factual claims in Prism’s AI-written analyses matched the underlying spreadsheet data exactly, across several hand-checked datasets.'},
  {p:'Diabetes Q&A', m:'Accuracy on answerable questions', to:86.7, max:100, val:'86.7%', note:'84-question gold set',
   d:'Accuracy on the questions the system judged answerable, from an 84-question gold set written against the ADA Standards of Care 2025.'},
  {p:'ShopPulse', m:'Churn model ROC-AUC', from:1, to:0.685, max:1, val:'1.00 → 0.685', note:'removed a leaking feature',
   d:'The first churn model scored a suspicious 1.00 ROC-AUC because a feature leaked the label. Removing it gave an honest 0.685 (precision 0.945, recall 0.347) on the held-out test set.'},
  {p:'ShopPulse', m:'Postgres order lookup', from:29.1, to:0.32, max:30, val:'29.1 → 0.32 ms', note:'two indexes, ~91× faster',
   d:'Query time for a sample order-lookup query against the orders table, measured before and after adding two targeted indexes.'}
];

/* project figures are templates, kept as string ids here; index.html maps the id to the markup it builds */
const projects = [
  {name:'AusEcon', kind:'Agentic RAG over Reserve Bank of Australia board minutes', links:[['Code','gh:AusEcon']], fig:'figAus',
   points:['53 RBA board minutes (Feb 2021 to Jun 2026) parsed into 2,258 chunks, embedded with <b>bge-m3</b> and indexed in <b>ChromaDB</b> plus <b>BM25</b>, merged with reciprocal rank fusion.',
     'LangGraph ReAct agent on <b>Claude Sonnet</b> with three tools: hybrid document search, a mortgage rate-impact calculator and cross-meeting trend retrieval. Every answer cites the meeting it came from.',
     'Evaluated on 40 hand-verified questions, 10 of them multi-hop: <b>35/35</b> answered correctly by an LLM judge, <b>5/5</b> out-of-scope questions declined. Retrieval hit rate raised from <b>36% to 91%</b>. 38 pytest tests in CI.'],
   stack:['Python','LangGraph','Claude API','ChromaDB','BM25','bge-m3','pytest','GitHub Actions']},
  {name:'ShopPulse', kind:'E-commerce data pipeline and churn model', links:[['Code','gh:ShopPulse']], fig:'figShop',
   points:['Airflow DAG (Astro CLI, Docker) loads a public-holiday API into BigQuery each day; <b>12 dbt models</b> turn ~125K orders into sales, funnel and customer marts.',
     '<b>66 dbt tests</b> (keys, referential integrity, accepted values, ranges, row-count parity) caught a holiday join that was double-counting daily sales.',
     'Traced a perfect <b>1.0 ROC-AUC</b> to label leakage and shipped the honest model instead. A separate Postgres exercise cut an order lookup from <b>29.1 ms to 0.32 ms</b> with two indexes.'],
   stack:['Airflow','dbt','BigQuery','SQL','scikit-learn','PostgreSQL','Docker','SQLFluff']},
  {name:'Prism', kind:'AI data reporting app, live in production', links:[['Live site','https://prismanalytics.app'],['Code','gh:prism']], fig:'figPrism',
   points:['Upload a CSV or Excel file and get an AI-written analysis, interactive charts, a PDF report and follow-up chat.',
     'The model never does arithmetic: totals, extremes and period changes are computed in code from the full dataset and the narrative has to defer to them. Every AI response is schema-validated on the server.',
     '<b>95.8% claim accuracy</b> (46/48 checks) on hand-checked datasets. <b>103 tests</b>, Redis rate limiting, and semantic search over saved analyses with pgvector.'],
   stack:['Next.js','TypeScript','Gemini','Postgres','pgvector','Redis','Vercel']},
  {name:'Diabetes Clinical Q&A', kind:'RAG over the ADA Standards of Care 2025', links:[['Live demo','https://diabetes-rag.onrender.com'],['Code','gh:diabetes-rag']], fig:'figDia',
   points:['358-page clinical guideline split by chapter into 912 chunks, retrieved with <b>BM25</b> plus <b>MiniLM</b> embeddings, reciprocal rank fusion and MMR diversification.',
     'Runs the embeddings on <b>ONNX</b> (about 80 MB instead of 450 MB with PyTorch) so the whole app fits a 512 MB server. Streams cited answers with a confidence badge.',
     'Built to abstain when evidence is thin. <b>86.7% accuracy</b> on answerable questions in an 84-question gold set.'],
   stack:['Python','Flask','rank-bm25','fastembed','ONNX','Render']}
];

const also = [
  {name:'JD Lens', text:'NLP job-description and resume fit scorer. Hybrid score: 30% semantic similarity, 30% TF-IDF keyword overlap and 40% skill match, plus a 7-dimension hiring-signal score calibrated across 6 role types. FastAPI and Streamlit, 126 tests, GitHub Actions CI.', links:[['Live demo','https://jd-lens-ahnqxbthuw8t3tdr4mnuaw.streamlit.app/'],['Code','gh:jd-lens']]},
  {name:'F1 Grid Analysis', text:'R Shiny dashboard over 70+ years of F1 data. Logistic regression shows each grid place further back cuts podium odds by 15–18% (p < 0.001).', links:[['Live demo','https://dhyey2901.shinyapps.io/f1_dashboard'],['Code','gh:f1_dashboard']]},
  {name:'Coccidiosis Detection', text:'VGG16 transfer learning classifying healthy and diseased poultry images at 92.4% accuracy, in a config-driven DVC pipeline with a Flask app.', links:[['Code','gh:Coccidiosis-Classification_Project']]}
];

const xp = [
  {when:'Mar – Jul 2026', role:'Machine Learning Capstone, Geospatial AI', org:'Prodegee · RMIT industry capstone',
   text:'Detected facilities and compounds from satellite imagery and building footprints for an energy-access case study in Sub-Saharan Africa, using GeoPandas, QGIS and Google Earth Engine. Refined a detection heuristic that recovered detection in one regional division, and led my team’s final two delivery cycles inside a 20-student, six-team shared pipeline. Reference letter from Prodegee’s director available on request.'},
  {when:'Dec 2023 – Mar 2024', role:'Data Analytics Intern', org:'Reliance Industries · India',
   text:'Turned an HR concern about attrition into testable questions, cleaned SAP workforce data, and analysed 22+ employee and organisational factors with EDA and predictive models. Built Power BI dashboards and presented plain-language recommendations to HR decision-makers.'},
  {when:'Mar 2025 – now', role:'Event Operations Supervisor', org:'GEMA Group · AAMI Park and Melbourne Showgrounds',
   text:'Supervise staff and coordinate with venue teams at major events, including the Australian Open and the Formula 1 Grand Prix.'}
];

const skills = [
  ['Programming','Python, SQL, TypeScript, R, FastAPI, Flask, Next.js, pytest'],
  ['Data Engineering','Airflow, dbt, BigQuery, PostgreSQL, pandas'],
  ['Analytics & BI','Power BI, Looker Studio, Excel, R Shiny'],
  ['AI/ML','scikit-learn, TensorFlow, Hugging Face, LangGraph, Claude API, RAG, LLM evaluation, embeddings, ChromaDB, BM25, pgvector'],
  ['Cloud & DevOps','Docker, GitHub Actions, Vercel, Render']
];
