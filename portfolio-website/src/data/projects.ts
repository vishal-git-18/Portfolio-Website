export interface Project {
  year: number;
  title: string;
  type: string;
  techStack: string[];
  description: string[];
  keywords?: string[]; // phrases within the description to highlight
  link?: string;
}

export const projects: Project[] = [
  {
    year: 2026,
    title: "Automated Pull Request Reviewer",
    type: "Project",
    techStack: ["Python", "SQLAlchemy", "MySQL", "Docker", "GitHub API"],
    description: [
      "Built an automated code review service as a GitHub App that analyzes changed lines using static analysis and LLM-based review, then posts findings back to pull requests as Check Runs and inline comments.",
      "Designed a polling-only architecture with no webhooks, using ETag conditional requests, rate-limit handling, and retries with backoff, and stored PR and run state in MySQL with idempotent upserts.",
    ],
    keywords: ["GitHub App", "static analysis", "LLM-based review", "ETag", "MySQL"],
    link: "https://github.com/vishal-git-18/MergeReady",
  },
  {
    year: 2026,
    title: "Expense Tracking & Analytics Platform",
    type: "Project",
    techStack: ["Spring Boot", "Java", "React", "JavaScript", "MySQL"],
    description: [
      "Built a full-stack application enabling users to track expenses, set budgets, and visualize spending trends through interactive dashboards.",
      "Developed recurring expense tracking, budget alerts, category-wise spending analysis, and downloadable reports, giving users actionable insights to manage their finances effectively.",
    ],
    keywords: ["full-stack application", "interactive dashboards"],
  },
  {
    year: 2024,
    title: "Stock Market Strategy Prediction",
    type: "Project",
    techStack: ["Python", "Pandas", "NumPy"],
    description: [
      "Developed a stock market prediction system using ARIMAX for time series forecasting and XGBoost for investment strategy classification, achieving 85% prediction accuracy on test data.",
      "Implemented feature engineering and rolling statistics to enhance model performance and provide actionable investment recommendations.",
    ],
    keywords: ["ARIMAX", "XGBoost", "85%", "feature engineering", "rolling statistics"],
    link: "https://github.com/vishal-git-18/Stock-Market-Strategy-Prediction",
  },
  {
    year: 2024,
    title: "Boxing Psychological State Tracking System",
    type: "Project",
    techStack: ["Python", "YOLOv8", "SHAP", "LabelImg"],
    description: [
      "Built a system that assesses boxers' mental and physical states from fight footage, using a fine-tuned YOLOv8n model to detect punches, cuts, and knockdowns across 14 annotated action classes.",
      "Applied SHAP for model explainability and built a visualization interface showing momentum shifts and confidence changes after key moments, giving coaches and athletes actionable insights.",
    ],
    keywords: ["YOLOv8n", "SHAP"],
    link: "https://github.com/vishal-git-18/Boxing-Psychological-State-Tracking",
  },
  {
    year: 2025,
    title: "AI Personal Assistant",
    type: "Project",
    techStack: ["Python", "React", "JavaScript", "Flask"],
    description: [
      "Built proof-of-concept features for Ohai.ai, an AI household assistant that helps families manage calendars, tasks, and reminders in one place.",
      "Developed an AI Personal Assistant using OpenAI GPT models, integrating real-time weather updates and Google Calendar scheduling.",
    ],
    keywords: ["Ohai.ai", "OpenAI GPT models", "Google Calendar"],
  },
  {
    year: 2025,
    title: "Portfolio Website",
    type: "Project",
    techStack: ["React", "Tailwind", "JavaScript"],
    description: [
      "Built a responsive personal portfolio website showcasing projects and skills. Implemented interactive animations and dark mode toggle.",
    ],
    keywords: [],
    link: "https://github.com/vishal-git-18/Portfolio-Website",
  },
];
