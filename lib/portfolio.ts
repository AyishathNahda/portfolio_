export const email = "ayishathnahda.9i@gmail.com";
export const social = {
  GitHub: "https://github.com/AyishathNahda",
  LinkedIn: "https://www.linkedin.com/in/ayishath-nahda/",
  LeetCode: "https://leetcode.com/u/Nahda_16/",
};
export const certificates = {
  "Deloitte Australia · Data Analytics Job Simulation":
    "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_jrMtoQwJBuxKYJWsK_1751196068208_completion_certificate.pdf",
  "Docker Basics for DevOps":
    "https://www.coursera.org/account/accomplishments/verify/1V5H98BCFN83",
  "React Foundations for Next.js":
    "https://drive.google.com/file/d/1tHoEsVoweu8Q8u94DMwaWTBTEWs7Ye_4/view?usp=sharing",
  "Next.js App Router Fundamentals":
    "https://drive.google.com/file/d/11lqvr_Q4fN8y0An8yxRdTNBQxQtjBx3p/view?usp=sharing",
  "Foundations of User Experience (UX) Design":
    "https://www.coursera.org/account/accomplishments/verify/P56HBAS3KWK5",
  "Google Data Analysis with Python":
    "https://www.coursera.org/account/accomplishments/specialization/8Y2KCVDQ8HB3",
};

export const name = "Ayishath Nahda";
export const fullName = "Ayishath Nahda Abdul Razak";
export const role = "Software Engineer | AI, Data & Full-Stack Development";
export const bio =
  "I'm a Computer Science undergraduate who enjoys building intelligent applications, exploring data and understanding how systems work. My interests span software engineering, artificial intelligence, machine learning, cloud computing and cybersecurity.";
export const resumes = [
  {
    title: "Software Engineering",
    summary:
      "Backend services, full-stack applications and reliable task processing.",
    file: "Software_Engineering",
    available: true,
  },
  {
    title: "Generative AI & LLM Engineering",
    summary: "Multimodal extraction, retrieval and evidence-grounded AI.",
    file: "Generative_AI",
    available: true,
  },
  {
    title: "Data Science & Machine Learning",
    summary: "Statistical analysis, forecasting and model evaluation.",
    file: "Data_Science",
    available: true,
  },
];
export const categories = [
  "All",
  "Software Engineering",
  "AI & LLMs",
  "Data Science",
  "Cloud",
] as const;
const [, software, ai, data, cloud] = categories;
export type Project = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string;
  groups: string[];
  repo: string;
  demo?: string;
  result?: string;
  video?: string;
};
export const projects: Project[] = [
  {
    id: "winterguard",
    title: "WinterGuard AI",
    summary: "A winter outing planner that weighs weather and air quality.",
    problem:
      "The warmest hour may have poor air quality, and conditions can change during an outing.",
    solution:
      "I built a planner for AWS Winter Hacks with permission-based location and city search. RiskShield compares Open-Meteo weather and air-quality estimates across the entire outing, ranks times by the user’s priorities, and explains alternatives. It can withhold a suggestion when data is missing or conditions are unfavorable.",
    stack: "React · TypeScript · FastAPI · Python · AWS SAM Local · Docker",
    groups: [software, cloud],
    repo: social.GitHub + "/WinterGuard-AI",
    video: "https://youtu.be/MRmhv9quBUw",
    result:
      "Current project. The reproducible demo runs locally with synthetic data. It provides planning guidance only.",
  },
  {
    id: "docuintel",
    title: "DocuIntel AI",
    summary: "Structured JSON extraction from mixed financial documents.",
    problem:
      "Invoices, purchase orders, goods receipt notes and bills of exchange can arrive as digital, scanned or rotated pages.",
    solution:
      "I built page-level text, vision and hybrid pipelines. Gemini classifies each document and ChromaDB retrieves field definitions, aliases and table guidance. Pydantic validation, confidence scores and source-page references let reviewers check evidence before JSON export. The system declines unsupported values.",
    stack:
      "Python · FastAPI · Gemini · ChromaDB · PyMuPDF · Pillow · Pydantic · React · TypeScript",
    groups: [ai, software],
    repo: social.GitHub + "/DocuIntel-AI",
    result:
      "Across eight synthetic fixtures, evidence validation fixes improved exact matches from 100 to 207 of 217 expected present values (95.39%).",
  },
  {
    id: "jobfit",
    title: "JobFit-AI",
    summary: "Résumé analysis, job matching and interview preparation.",
    problem:
      "Generic interview questions often miss the gap between a résumé and a specific job description.",
    solution:
      "I built a retrieval-augmented generation pipeline that parses PDFs, splits text into chunks and retrieves relevant passages with ChromaDB embeddings. Gemini uses those passages to generate interview questions and cover letters. My weighted ATS score highlights missing skills.",
    stack: "React · FastAPI · Gemini · LangChain · ChromaDB · PyMuPDF",
    groups: [ai, software],
    repo: social.GitHub + "/JobFit-AI",
    demo: "https://job-fit-ai-tawny.vercel.app/",
  },
  {
    id: "scheduler",
    title: "ReachInbox",
    summary: "A distributed email scheduling engine.",
    problem:
      "Concurrent workers can send duplicate messages or exceed rate limits after a retry.",
    solution:
      "I built a four-stage worker validation pipeline with Redis and BullMQ. Redis Lua scripts and SQL compare-and-swap operations handle concurrent work. I tested idempotency, retries and worker crash recovery with integration and concurrency tests.",
    stack:
      "TypeScript · Node.js · Express.js · Next.js · MySQL · Redis · BullMQ · Lua",
    groups: [software],
    repo: social.GitHub + "/job_email_scheduler",
    demo: "https://job-email-scheduler-frontend.vercel.app/",
  },
  {
    id: "costlens",
    title: "CostLens AI",
    summary: "Cloud spending forecasts and anomaly analysis.",
    problem:
      "Billing records alone rarely explain which resource or team drove a cost spike.",
    solution:
      "I independently extended a team project with SQL ingestion and preprocessing to align billing, telemetry and synthetic ownership data. I compared XGBoost with polynomial regression using walk-forward validation, tested rolling Z-scores with injected anomalies and built Streamlit dashboards.",
    result:
      "Removing target leakage and refining validation reduced forecasting MAPE from 43.63% to 35.36%, about a 19% relative improvement.",
    stack:
      "Python · Pandas · NumPy · SQLite · XGBoost · scikit-learn · Streamlit",
    groups: [data, cloud],
    repo: social.GitHub + "/CostLens-AI",
    demo: "https://costlens-ai.streamlit.app/",
  },
  {
    id: "echoease",
    title: "EchoEase",
    summary: "Therapy goals, patient records and personalized activities.",
    problem:
      "Therapists and patients need different access to shared therapy plans.",
    solution:
      "I built role-specific workflows and REST APIs with JWT validation and bcrypt password hashing. The YouTube Data API supplies video recommendations aligned with therapy goals.",
    stack:
      "React · Tailwind CSS · Node.js · Express.js · MongoDB · JWT · bcrypt",
    groups: [software],
    repo: "https://github.com/kalviumcommunity/S69_Ayishath_Nahda_Capstone_EchoEase",
    demo: "https://echoease.netlify.app/",
  },
  {
    id: "stress",
    title: "Student Performance & Stress Analysis",
    summary: "An exploratory study of 2,000 student records.",
    problem:
      "How do study time, sleep and stress relate to academic performance?",
    solution:
      "I used Pandas for correlation analysis and visualized study habits, stress and GPA with regression plots, scatter plots and distributions.",
    result:
      "Study hours and GPA had a correlation of +0.73. Lower stress was associated with higher, more consistent grades. These associations do not establish causation.",
    stack: "Python · Pandas · Matplotlib · Seaborn · Jupyter Notebook",
    groups: [data],
    repo: social.GitHub + "/student-stress-analysis",
  },
  {
    id: "studybuddy",
    title: "StudyBuddy-AI",
    summary: "A learning assistant for personalized study practice.",
    problem:
      "Long reading assignments are difficult to turn into active practice.",
    solution:
      "I retrieved material from textbooks, notes and Wikipedia and used structured JSON to render explanations, flashcards and quizzes.",
    stack: "React · Next.js · TypeScript · Node.js · Clerk · RAG",
    groups: [ai, software],
    repo: "https://github.com/kalviumcommunity/StudyBuddy-AI",
    demo: "https://yourstudymateaai.netlify.app/",
  },
  {
    id: "shop",
    title: "E-Commerce Website",
    summary: "An online store with role-based dashboards.",
    problem: "Customer searches need to stay in sync with inventory.",
    solution:
      "I built admin and customer dashboards, synchronized inventory with search and filtering, and integrated PayPal checkout.",
    stack: "Role-based authentication · PayPal",
    groups: [software],
    repo: social.GitHub + "/E-commerce_Follow_Along",
  },
];
export const skills = {
  "Software engineering":
    "Python, Java, JavaScript, TypeScript, SQL, C++ fundamentals, Data structures and algorithms, Object-oriented programming, Debugging, Software development lifecycle",
  "Full-stack development":
    "React, Next.js, Tailwind CSS, Node.js, Express.js, FastAPI, REST APIs, React Native",
  "Generative AI & LLM engineering":
    "Large language models, Retrieval-augmented generation (RAG), LangChain, Gemini API, Vector embeddings, ChromaDB, Semantic search, Structured outputs, Multimodal document processing, Prompt engineering",
  "Data science & analytics":
    "Pandas, NumPy, Exploratory data analysis, Statistical analysis, Feature engineering, Data cleaning, Data preprocessing, Correlation analysis",
  "Machine learning":
    "scikit-learn, XGBoost, Regression, Time-series forecasting, Anomaly detection, Model evaluation, Walk-forward validation, Data leakage prevention",
  "Data visualization": "Power BI, Tableau, Matplotlib, Seaborn, Streamlit",
  "Cloud & DevOps":
    "AWS fundamentals, Cloud computing fundamentals, AWS SAM Local, Docker, GitHub Actions, CI/CD, Application deployment",
  "Cybersecurity fundamentals":
    "Authentication and authorization, JWT, Role-based access control, Password hashing, Web log analysis, Suspicious activity identification, Secure API fundamentals",
  Databases: "PostgreSQL, MySQL, MongoDB, SQLite, Firebase, Redis, ChromaDB",
  "Developer tools": "Git, GitHub, Postman, Jupyter Notebook, Docker",
};
export const examples: Record<string, string> = {
  "Retrieval-augmented generation (RAG)": "jobfit",
  "Gemini API": "docuintel",
  "Vector embeddings": "jobfit",
  "Semantic search": "jobfit",
  "Structured outputs": "docuintel",
  "Multimodal document processing": "docuintel",
  "Prompt engineering": "studybuddy",
  "Large language models": "jobfit",
  "Time-series forecasting": "costlens",
  "Data preprocessing": "costlens",
  "Anomaly detection": "costlens",
  Regression: "costlens",
  "Model evaluation": "costlens",
  "Walk-forward validation": "costlens",
  "Data leakage prevention": "costlens",
  "Statistical analysis": "stress",
  "Correlation analysis": "stress",
  "Exploratory data analysis": "stress",
  "Authentication and authorization": "echoease",
  "Role-based access control": "shop",
  "Password hashing": "echoease",
  "REST APIs": "echoease",
  SQL: "costlens",
};
export function exampleFor(skill: string) {
  return projects.find((p) =>
    examples[skill]
      ? p.id === examples[skill]
      : p.stack.split(" · ").includes(skill),
  );
}
