export type Project = {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  highlights: string[];
};

export type Achievement = {
  event: string;
  description: string;
  result: string;
  contribution: string;
  year: string;
};

export type Experience = {
  title: string;
  organization: string;
  period: string;
  details: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const projects: Project[] = [
  {
    slug: "agricare",
    title: "Agricare",
    description:
      "An IoT + analytics platform that helps farmers monitor crop and soil conditions, then make better decisions using actionable insights.",
    techStack: ["Next.js", "FastAPI", "PostgreSQL", "IoT Sensors", "Python"],
    githubUrl: "https://github.com/anjovillar/agricare",
    demoUrl: "https://agricare-demo.vercel.app",
    highlights: [
      "Built real-time sensor data pipelines for farm metrics.",
      "Designed dashboards that translate raw data into farm-level recommendations.",
      "Improved early detection for irrigation and nutrient issues.",
    ],
  },
  {
    slug: "smart-waste-classifier",
    title: "Smart Waste Classifier",
    description:
      "An ML-powered image classification system that identifies waste categories to support smarter segregation and collection workflows.",
    techStack: ["Python", "TensorFlow", "Flask", "OpenCV", "Docker"],
    githubUrl: "https://github.com/anjovillar/smart-waste-classifier",
    demoUrl: "https://smart-waste-classifier-demo.vercel.app",
    highlights: [
      "Trained a CNN model for recyclable, compostable, and residual waste classes.",
      "Integrated model inference into a lightweight web app for quick testing.",
      "Focused on practical deployment for campus and community use cases.",
    ],
  },
  {
    slug: "data-dashboard",
    title: "Data Dashboard",
    description:
      "A clean analytics dashboard that turns raw records into clear visual insights for trend analysis and decision-making.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Chart.js", "Tailwind CSS"],
    githubUrl: "https://github.com/anjovillar/data-dashboard",
    demoUrl: "https://data-dashboard-demo.vercel.app",
    highlights: [
      "Developed KPI widgets and filtering to accelerate insight discovery.",
      "Implemented reusable chart modules for rapid dashboard iteration.",
      "Delivered export-ready visuals for stakeholder reporting.",
    ],
  },
  {
    slug: "urban-demand-forecast",
    title: "Urban Demand Forecast",
    description:
      "A forecasting project that predicts monthly service demand using time-series features to support planning and resource allocation.",
    techStack: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    githubUrl: "https://github.com/anjovillar/urban-demand-forecast",
    highlights: [
      "Engineered seasonality-aware features to improve forecast stability.",
      "Compared baseline and ensemble models for model selection.",
      "Presented confidence intervals to communicate forecast risk.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    event: "L’Oréal Brandstorm 2026",
    description:
      "Global innovation competition focused on solving industry challenges with technology and business strategy.",
    result: "Top 24 Finalist",
    contribution:
      "Led analytics-driven validation of user insights and translated findings into a data-backed product proposal.",
    year: "2026",
  },
  {
    event: "AI Hackathon Participation",
    description:
      "Team-based hackathon centered on building practical AI solutions under tight timelines.",
    result: "Participant",
    contribution:
      "Built the model experimentation pipeline and supported end-to-end integration from prototype to pitch demo.",
    year: "2025",
  },
];

export const experiences: Experience[] = [
  {
    title: "Shell MSP Scholar",
    organization: "Shell Pilipinas Foundation",
    period: "2024 – Present",
    details:
      "Recognized for academic performance and leadership potential while pursuing impact-oriented technology projects.",
  },
  {
    title: "BS Computer Science",
    organization: "University Program",
    period: "2022 – Present",
    details:
      "Focused on software engineering, data analytics, and machine learning systems with applied project experience.",
  },
  {
    title: "Data & Software Intern",
    organization: "Internship Experience",
    period: "2025",
    details:
      "Supported internal analytics tooling, built automated data reports, and collaborated on API-backed dashboard features.",
  },
  {
    title: "Student Organization Contributor",
    organization: "Tech & Innovation Community",
    period: "2023 – Present",
    details:
      "Contributed to events, peer mentoring, and technical workshops around practical AI and data projects.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frameworks",
    skills: ["FastAPI", "Flask", "Next.js", "React"],
  },
  {
    category: "Tools",
    skills: ["Git", "PostgreSQL", "TensorFlow", "Docker"],
  },
];
